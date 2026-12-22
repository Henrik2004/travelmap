<?php
declare(strict_types=1);

namespace OCA\TravelMap\Controller;

use OCA\TravelMap\AppInfo\Application;
use OCA\TravelMap\Db\CountryVisit;
use OCA\TravelMap\Db\CountryVisitMapper;
use OCA\TravelMap\Service\CountryCatalog;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\DataResponse;
use OCP\DB\Exception as DBException;
use OCP\IConfig;
use OCP\IDBConnection;
use OCP\IRequest;
use OCP\IUserSession;
use Throwable;

class VisitApiController extends Controller {
    private const ALLOWED_STATUSES = ['visited', 'lived', 'wishlist'];
    private const ALLOWED_IMPORT_MODES = ['merge', 'replace'];
    private const MAX_NOTES_LENGTH = 2000;
    private const MAX_IMPORT_ITEMS = 500;
    private const MAX_IMPORT_RAW_BYTES = 1048576; // 1 MiB
    private const MIN_YEAR = 1900;
    private const MAX_YEAR = 2100;

    private IDBConnection $db;
    private IConfig $config;
    private IUserSession $userSession;
    private CountryVisitMapper $mapper;

    public function __construct(
        IRequest $request,
        IDBConnection $db,
        IConfig $config,
        IUserSession $userSession,
        CountryVisitMapper $mapper,
    ) {
        parent::__construct(Application::APP_ID, $request);
        $this->db = $db;
        $this->config = $config;
        $this->userSession = $userSession;
        $this->mapper = $mapper;
    }

    #[NoAdminRequired]
    public function index(): DataResponse {
        $userId = $this->getCurrentUserId();
        if ($userId === null) {
            return new DataResponse(['error' => 'Unauthorized'], Http::STATUS_UNAUTHORIZED);
        }

        $visits = $this->mapper->findAllByUser($userId);

        return new DataResponse([
            'visits' => array_map(static fn (CountryVisit $v): array => $v->jsonSerialize(), $visits),
        ]);
    }

    #[NoAdminRequired]
    public function upsert(string $countryCode): DataResponse {
        $userId = $this->getCurrentUserId();
        if ($userId === null) {
            return new DataResponse(['error' => 'Unauthorized'], Http::STATUS_UNAUTHORIZED);
        }

        $code = $this->normalizeCountryCode($countryCode);
        if ($code === null) {
            return new DataResponse(['error' => 'Invalid country code'], Http::STATUS_BAD_REQUEST);
        }

        $status = $this->normalizeStatus($this->request->getParam('status', 'visited'));
        if ($status === null) {
            return new DataResponse(['error' => 'Invalid status'], Http::STATUS_BAD_REQUEST);
        }

        $visitCount = $this->normalizeVisitCount($this->request->getParam('visitCount', 1));
        $firstVisited = $this->normalizeDate($this->request->getParam('firstVisited'));
        $lastVisited = $this->normalizeDate($this->request->getParam('lastVisited'));
        $notes = $this->normalizeNotes($this->request->getParam('notes', ''));

        $entity = $this->saveVisit($userId, $code, $status, $visitCount, $firstVisited, $lastVisited, $notes);

        return new DataResponse(['visit' => $entity->jsonSerialize()]);
    }

    #[NoAdminRequired]
    public function destroy(string $countryCode): DataResponse {
        $userId = $this->getCurrentUserId();
        if ($userId === null) {
            return new DataResponse(['error' => 'Unauthorized'], Http::STATUS_UNAUTHORIZED);
        }

        $code = $this->normalizeCountryCode($countryCode);
        if ($code === null) {
            return new DataResponse(['error' => 'Invalid country code'], Http::STATUS_BAD_REQUEST);
        }

        $existing = $this->mapper->findByUserAndCode($userId, $code);
        if ($existing !== null) {
            $this->mapper->delete($existing);
        }

        return new DataResponse([
            'deleted' => true,
            'countryCode' => $code,
        ]);
    }

    #[NoAdminRequired]
    public function import(): DataResponse {
        $userId = $this->getCurrentUserId();
        if ($userId === null) {
            return new DataResponse(['error' => 'Unauthorized'], Http::STATUS_UNAUTHORIZED);
        }

        $rawVisits = $this->request->getParam('visits');
        if (is_string($rawVisits)) {
            if (strlen($rawVisits) > self::MAX_IMPORT_RAW_BYTES) {
                return new DataResponse(['error' => 'Import payload too large'], Http::STATUS_BAD_REQUEST);
            }
            $decoded = json_decode($rawVisits, true);
            $rawVisits = is_array($decoded) ? $decoded : null;
        }

        if (!is_array($rawVisits)) {
            return new DataResponse(['error' => 'Invalid visits payload'], Http::STATUS_BAD_REQUEST);
        }

        if (count($rawVisits) > self::MAX_IMPORT_ITEMS) {
            return new DataResponse(['error' => 'Too many entries'], Http::STATUS_BAD_REQUEST);
        }

        $mode = strtolower(trim((string)$this->request->getParam('mode', 'merge')));
        if (!in_array($mode, self::ALLOWED_IMPORT_MODES, true)) {
            return new DataResponse(['error' => 'Invalid import mode'], Http::STATUS_BAD_REQUEST);
        }

        // Pre-validate and deduplicate all entries before modifying database state
        /** @var array<string, array{code: string, status: string, visitCount: int, firstVisited: ?string, lastVisited: ?string, notes: string}> $validated */
        $validated = [];
        foreach ($rawVisits as $item) {
            if (!is_array($item)) {
                continue;
            }
            $code = $this->normalizeCountryCode((string)($item['countryCode'] ?? ''));
            if ($code === null) {
                continue;
            }
            $validated[$code] = [
                'code' => $code,
                'status' => $this->normalizeStatus($item['status'] ?? 'visited') ?? 'visited',
                'visitCount' => $this->normalizeVisitCount($item['visitCount'] ?? 1),
                'firstVisited' => $this->normalizeDate($item['firstVisited'] ?? null),
                'lastVisited' => $this->normalizeDate($item['lastVisited'] ?? null),
                'notes' => $this->normalizeNotes($item['notes'] ?? ''),
            ];
        }

        if (count($validated) === 0) {
            return new DataResponse(['error' => 'No valid country entries found'], Http::STATUS_BAD_REQUEST);
        }

        // Apply atomically so partial failures never wipe or corrupt existing user data
        $this->db->beginTransaction();
        try {
            if ($mode === 'replace') {
                $this->mapper->deleteAllByUser($userId);
            }

            foreach ($validated as $entry) {
                $this->saveVisit(
                    $userId,
                    $entry['code'],
                    $entry['status'],
                    $entry['visitCount'],
                    $entry['firstVisited'],
                    $entry['lastVisited'],
                    $entry['notes'],
                );
            }

            $this->db->commit();
        } catch (Throwable $e) {
            $this->db->rollBack();
            return new DataResponse(['error' => 'Import failed'], Http::STATUS_INTERNAL_SERVER_ERROR);
        }

        $all = $this->mapper->findAllByUser($userId);

        return new DataResponse([
            'imported' => count($validated),
            'visits' => array_map(static fn (CountryVisit $v): array => $v->jsonSerialize(), $all),
        ]);
    }

    #[NoAdminRequired]
    public function export(): DataResponse {
        $userId = $this->getCurrentUserId();
        if ($userId === null) {
            return new DataResponse(['error' => 'Unauthorized'], Http::STATUS_UNAUTHORIZED);
        }

        $visits = $this->mapper->findAllByUser($userId);

        return new DataResponse([
            'app' => 'travelmap',
            'version' => '1.0.0',
            'exportedAt' => gmdate('c'),
            'visits' => array_map(static fn (CountryVisit $v): array => $v->jsonSerialize(), $visits),
        ]);
    }

    #[NoAdminRequired]
    public function reset(): DataResponse {
        $userId = $this->getCurrentUserId();
        if ($userId === null) {
            return new DataResponse(['error' => 'Unauthorized'], Http::STATUS_UNAUTHORIZED);
        }

        $this->mapper->deleteAllByUser($userId);

        return new DataResponse(['reset' => true]);
    }

    #[NoAdminRequired]
    public function settings(): DataResponse {
        $userId = $this->getCurrentUserId();
        if ($userId === null) {
            return new DataResponse(['error' => 'Unauthorized'], Http::STATUS_UNAUTHORIZED);
        }

        $raw = $this->request->getParam('includeTerritories');
        $includeTerritories = filter_var($raw, FILTER_VALIDATE_BOOLEAN);
        $this->config->setUserValue(
            $userId,
            Application::APP_ID,
            'include_territories',
            $includeTerritories ? '1' : '0',
        );

        return new DataResponse([
            'includeTerritories' => $includeTerritories,
        ]);
    }

    private function saveVisit(
        string $userId,
        string $code,
        string $status,
        int $visitCount,
        ?string $firstVisited,
        ?string $lastVisited,
        string $notes,
    ): CountryVisit {
        $existing = $this->mapper->findByUserAndCode($userId, $code);
        $now = time();

        if ($existing !== null) {
            return $this->updateExisting($existing, $status, $visitCount, $firstVisited, $lastVisited, $notes, $now);
        }

        $entity = new CountryVisit();
        $entity->setUserId($userId);
        $entity->setCountryCode($code);
        $entity->setStatus($status);
        $entity->setVisitCount($visitCount);
        $entity->setFirstVisited($firstVisited);
        $entity->setLastVisited($lastVisited);
        $entity->setNotes($notes);
        $entity->setUpdatedAt($now);

        try {
            /** @var CountryVisit $inserted */
            $inserted = $this->mapper->insert($entity);
            return $inserted;
        } catch (DBException $e) {
            // Handle concurrent insert race on unique (user_id, country_code) constraint
            $retryExisting = $this->mapper->findByUserAndCode($userId, $code);
            if ($retryExisting !== null) {
                return $this->updateExisting($retryExisting, $status, $visitCount, $firstVisited, $lastVisited, $notes, $now);
            }
            throw $e;
        }
    }

    private function updateExisting(
        CountryVisit $existing,
        string $status,
        int $visitCount,
        ?string $firstVisited,
        ?string $lastVisited,
        string $notes,
        int $now,
    ): CountryVisit {
        $existing->setStatus($status);
        $existing->setVisitCount($visitCount);
        $existing->setFirstVisited($firstVisited);
        $existing->setLastVisited($lastVisited);
        $existing->setNotes($notes);
        $existing->setUpdatedAt($now);

        /** @var CountryVisit $updated */
        $updated = $this->mapper->update($existing);
        return $updated;
    }

    private function getCurrentUserId(): ?string {
        $user = $this->userSession->getUser();
        if ($user === null) {
            return null;
        }
        $uid = $user->getUID();
        return $uid !== '' ? $uid : null;
    }

    private function normalizeCountryCode(string $raw): ?string {
        $code = strtoupper(trim($raw));
        if (preg_match('/^[A-Z]{2}$/', $code) !== 1) {
            return null;
        }
        if (!CountryCatalog::isValidCode($code)) {
            return null;
        }
        return $code;
    }

    private function normalizeStatus(mixed $raw): ?string {
        if (!is_string($raw)) {
            return null;
        }
        $status = strtolower(trim($raw));
        return in_array($status, self::ALLOWED_STATUSES, true) ? $status : null;
    }

    private function normalizeVisitCount(mixed $raw): int {
        if (!is_numeric($raw)) {
            return 1;
        }
        $val = (int)$raw;
        return max(1, min(999, $val));
    }

    private function normalizeDate(mixed $raw): ?string {
        if (!is_string($raw)) {
            return null;
        }
        $value = trim($raw);
        if ($value === '') {
            return null;
        }

        // Accept YYYY, YYYY-MM, or YYYY-MM-DD with real calendar validation
        if (preg_match('/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/', $value, $m) !== 1) {
            return null;
        }

        $year = (int)$m[1];
        if ($year < self::MIN_YEAR || $year > self::MAX_YEAR) {
            return null;
        }

        if (isset($m[2]) && $m[2] !== '') {
            $month = (int)$m[2];
            if ($month < 1 || $month > 12) {
                return null;
            }
            if (isset($m[3]) && $m[3] !== '') {
                $day = (int)$m[3];
                if (!checkdate($month, $day, $year)) {
                    return null;
                }
            }
        }

        return $value;
    }

    private function normalizeNotes(mixed $raw): string {
        if (!is_string($raw)) {
            return '';
        }
        $trimmed = trim($raw);
        if (function_exists('mb_substr')) {
            return mb_substr($trimmed, 0, self::MAX_NOTES_LENGTH);
        }
        return substr($trimmed, 0, self::MAX_NOTES_LENGTH);
    }
}
