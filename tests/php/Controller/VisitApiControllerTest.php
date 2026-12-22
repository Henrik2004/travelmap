<?php
declare(strict_types=1);

namespace OCA\TravelMap\Tests\Controller;

use OCA\TravelMap\Controller\VisitApiController;
use OCA\TravelMap\Db\CountryVisit;
use OCA\TravelMap\Db\CountryVisitMapper;
use OCP\AppFramework\Http;
use OCP\DB\Exception as DBException;
use OCP\IConfig;
use OCP\IDBConnection;
use OCP\IRequest;
use OCP\IUser;
use OCP\IUserSession;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\MockObject\MockObject;
use PHPUnit\Framework\TestCase;
use RuntimeException;

class VisitApiControllerTest extends TestCase {
    private IDBConnection&MockObject $db;
    private IConfig&MockObject $config;
    private CountryVisitMapper&MockObject $mapper;

    protected function setUp(): void {
        $this->db = $this->createMock(IDBConnection::class);
        $this->config = $this->createMock(IConfig::class);
        $this->mapper = $this->createMock(CountryVisitMapper::class);
        $this->mapper->method('insert')->willReturnArgument(0);
        $this->mapper->method('update')->willReturnArgument(0);
    }

    private function controller(array $params = [], ?string $userId = 'alice'): VisitApiController {
        $request = $this->createMock(IRequest::class);
        $request->method('getParam')->willReturnCallback(
            static fn (string $key, mixed $default = null): mixed => $params[$key] ?? $default,
        );

        $session = $this->createMock(IUserSession::class);
        if ($userId !== null) {
            $user = $this->createMock(IUser::class);
            $user->method('getUID')->willReturn($userId);
            $session->method('getUser')->willReturn($user);
        }

        return new VisitApiController($request, $this->db, $this->config, $session, $this->mapper);
    }

    public static function endpoints(): array {
        return [
            'index' => ['index', []],
            'upsert' => ['upsert', ['AT']],
            'destroy' => ['destroy', ['AT']],
            'import' => ['import', []],
            'export' => ['export', []],
            'reset' => ['reset', []],
            'settings' => ['settings', []],
        ];
    }

    #[DataProvider('endpoints')]
    public function testRequiresLogin(string $method, array $arguments): void {
        $this->mapper->expects($this->never())->method($this->anything());

        $response = $this->controller([], null)->$method(...$arguments);

        $this->assertSame(Http::STATUS_UNAUTHORIZED, $response->getStatus());
    }

    public function testUpsertCreatesVisitForCurrentUser(): void {
        $this->mapper->expects($this->once())->method('insert')
            ->with($this->callback(static fn (CountryVisit $v): bool => $v->getUserId() === 'alice'));

        $response = $this->controller([
            'status' => 'lived',
            'visitCount' => '3',
            'firstVisited' => '2019-07',
            'lastVisited' => '2024-02-29',
            'notes' => ' Wien ',
        ])->upsert('at');

        $visit = $response->getData()['visit'];
        $this->assertSame(Http::STATUS_OK, $response->getStatus());
        $this->assertSame('AT', $visit['countryCode']);
        $this->assertSame('lived', $visit['status']);
        $this->assertSame(3, $visit['visitCount']);
        $this->assertSame('2019-07', $visit['firstVisited']);
        $this->assertSame('2024-02-29', $visit['lastVisited']);
        $this->assertSame('Wien', $visit['notes']);
    }

    public function testUpsertUpdatesExistingVisit(): void {
        $existing = new CountryVisit();
        $existing->setUserId('alice');
        $existing->setCountryCode('AT');
        $this->mapper->method('findByUserAndCode')->with('alice', 'AT')->willReturn($existing);
        $this->mapper->expects($this->never())->method('insert');
        $this->mapper->expects($this->once())->method('update')->with($existing);

        $response = $this->controller(['status' => 'wishlist'])->upsert('AT');

        $this->assertSame('wishlist', $response->getData()['visit']['status']);
    }

    public function testUpsertUpdatesWhenAnotherRequestInsertedFirst(): void {
        $existing = new CountryVisit();
        $existing->setCountryCode('AT');
        $mapper = $this->createMock(CountryVisitMapper::class);
        $mapper->method('findByUserAndCode')->willReturnOnConsecutiveCalls(null, $existing);
        $mapper->method('insert')->willThrowException(new DBException('duplicate'));
        $mapper->expects($this->once())->method('update')->with($existing)->willReturnArgument(0);
        $this->mapper = $mapper;

        $this->assertSame(Http::STATUS_OK, $this->controller()->upsert('AT')->getStatus());
    }

    #[DataProvider('invalidUpserts')]
    public function testUpsertRejectsInvalidInput(string $code, mixed $status): void {
        $this->mapper->expects($this->never())->method('insert');

        $response = $this->controller(['status' => $status])->upsert($code);

        $this->assertSame(Http::STATUS_BAD_REQUEST, $response->getStatus());
    }

    public static function invalidUpserts(): array {
        return [
            'unknown country' => ['XX', 'visited'],
            'malformed country' => ['AUT', 'visited'],
            'unknown status' => ['AT', 'planned'],
            'status is not a string' => ['AT', ['visited']],
        ];
    }

    #[DataProvider('invalidDates')]
    public function testUpsertDropsInvalidDates(string $date): void {
        $visit = $this->controller(['firstVisited' => $date])->upsert('AT')->getData()['visit'];

        $this->assertNull($visit['firstVisited']);
    }

    public static function invalidDates(): array {
        return [['2023-02-29'], ['2024-13'], ['1899'], ['2101'], ['01.02.2024'], ['']];
    }

    public function testUpsertLimitsCountAndNotes(): void {
        $visit = $this->controller(['visitCount' => 5000, 'notes' => str_repeat('ä', 2500)])
            ->upsert('AT')->getData()['visit'];

        $this->assertSame(999, $visit['visitCount']);
        $this->assertSame(2000, mb_strlen($visit['notes']));
    }

    public function testDestroyDeletesOnlyExistingVisit(): void {
        $existing = new CountryVisit();
        $this->mapper->method('findByUserAndCode')->willReturnMap([
            ['alice', 'AT', $existing],
            ['alice', 'FR', null],
        ]);
        $this->mapper->expects($this->once())->method('delete')->with($existing);

        $this->assertSame(Http::STATUS_OK, $this->controller()->destroy('AT')->getStatus());
        $this->assertSame(Http::STATUS_OK, $this->controller()->destroy('FR')->getStatus());
    }

    public function testImportSkipsInvalidAndDuplicateEntries(): void {
        $this->db->expects($this->once())->method('commit');
        $this->mapper->expects($this->never())->method('deleteAllByUser');
        $this->mapper->expects($this->exactly(2))->method('insert');

        $response = $this->controller(['visits' => [
            ['countryCode' => 'AT', 'status' => 'visited'],
            ['countryCode' => 'AT', 'status' => 'lived'],
            ['countryCode' => 'FR'],
            ['countryCode' => 'XX'],
            'invalid',
        ]])->import();

        $this->assertSame(2, $response->getData()['imported']);
    }

    public function testImportReplaceClearsExistingVisits(): void {
        $this->mapper->expects($this->once())->method('deleteAllByUser')->with('alice');

        $response = $this->controller(['mode' => 'replace', 'visits' => [['countryCode' => 'AT']]])->import();

        $this->assertSame(Http::STATUS_OK, $response->getStatus());
    }

    public function testImportRollsBackOnFailure(): void {
        $this->mapper->method('findByUserAndCode')->willThrowException(new RuntimeException('database is gone'));
        $this->db->expects($this->once())->method('rollBack');
        $this->db->expects($this->never())->method('commit');

        $response = $this->controller(['mode' => 'replace', 'visits' => [['countryCode' => 'AT']]])->import();

        $this->assertSame(Http::STATUS_INTERNAL_SERVER_ERROR, $response->getStatus());
    }

    #[DataProvider('invalidImports')]
    public function testImportRejectsInvalidPayload(array $params): void {
        $this->db->expects($this->never())->method('beginTransaction');

        $this->assertSame(Http::STATUS_BAD_REQUEST, $this->controller($params)->import()->getStatus());
    }

    public static function invalidImports(): array {
        return [
            'missing visits' => [[]],
            'broken JSON' => [['visits' => '{']],
            'no valid entry' => [['visits' => [['countryCode' => 'XX']]]],
            'too many entries' => [['visits' => array_fill(0, 501, ['countryCode' => 'AT'])]],
            'unknown mode' => [['mode' => 'append', 'visits' => [['countryCode' => 'AT']]]],
        ];
    }

    public function testResetDeletesVisitsOfCurrentUser(): void {
        $this->mapper->expects($this->once())->method('deleteAllByUser')->with('alice');

        $this->assertSame(Http::STATUS_OK, $this->controller()->reset()->getStatus());
    }

    public function testSettingsAreStoredPerUser(): void {
        $this->config->expects($this->once())->method('setUserValue')
            ->with('alice', 'travelmap', 'include_territories', '1');

        $response = $this->controller(['includeTerritories' => true])->settings();

        $this->assertTrue($response->getData()['includeTerritories']);
    }
}
