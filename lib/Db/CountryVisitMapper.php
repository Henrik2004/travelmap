<?php
declare(strict_types=1);

namespace OCA\TravelMap\Db;

use OCP\AppFramework\Db\DoesNotExistException;
use OCP\AppFramework\Db\MultipleObjectsReturnedException;
use OCP\AppFramework\Db\QBMapper;
use OCP\DB\QueryBuilder\IQueryBuilder;
use OCP\IDBConnection;

/**
 * @template-extends QBMapper<CountryVisit>
 */
class CountryVisitMapper extends QBMapper {
    public function __construct(IDBConnection $db) {
        parent::__construct($db, 'travelmap_countries', CountryVisit::class);
    }

    /**
     * @return CountryVisit[]
     */
    public function findAllByUser(string $userId): array {
        $qb = $this->db->getQueryBuilder();
        $qb->select('*')
            ->from($this->getTableName())
            ->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
            ->orderBy('country_code', 'ASC');

        return $this->findEntities($qb);
    }

    public function findByUserAndCode(string $userId, string $countryCode): ?CountryVisit {
        $qb = $this->db->getQueryBuilder();
        $qb->select('*')
            ->from($this->getTableName())
            ->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId)))
            ->andWhere($qb->expr()->eq('country_code', $qb->createNamedParameter($countryCode)));

        try {
            return $this->findEntity($qb);
        } catch (DoesNotExistException | MultipleObjectsReturnedException $e) {
            return null;
        }
    }

    public function deleteAllByUser(string $userId): void {
        $qb = $this->db->getQueryBuilder();
        $qb->delete($this->getTableName())
            ->where($qb->expr()->eq('user_id', $qb->createNamedParameter($userId, IQueryBuilder::PARAM_STR)));

        $qb->executeStatement();
    }
}
