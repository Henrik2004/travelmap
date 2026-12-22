<?php
declare(strict_types=1);

namespace OCA\TravelMap\Db;

use JsonSerializable;
use OCP\AppFramework\Db\Entity;

/**
 * @method int|null getId()
 * @method void setId(int $id)
 * @method string getUserId()
 * @method void setUserId(string $userId)
 * @method string getCountryCode()
 * @method void setCountryCode(string $countryCode)
 * @method string getStatus()
 * @method void setStatus(string $status)
 * @method int getVisitCount()
 * @method void setVisitCount(int $visitCount)
 * @method string|null getFirstVisited()
 * @method void setFirstVisited(?string $firstVisited)
 * @method string|null getLastVisited()
 * @method void setLastVisited(?string $lastVisited)
 * @method string|null getNotes()
 * @method void setNotes(?string $notes)
 * @method int getUpdatedAt()
 * @method void setUpdatedAt(int $updatedAt)
 */
class CountryVisit extends Entity implements JsonSerializable {
    protected $userId;
    protected $countryCode;
    protected $status;
    protected $visitCount;
    protected $firstVisited;
    protected $lastVisited;
    protected $notes;
    protected $updatedAt;

    public function __construct() {
        $this->addType('id', 'integer');
        $this->addType('visitCount', 'integer');
        $this->addType('updatedAt', 'integer');
    }

    public function jsonSerialize(): array {
        return [
            'countryCode' => (string)$this->countryCode,
            'status' => (string)($this->status ?? 'visited'),
            'visitCount' => (int)($this->visitCount ?? 1),
            'firstVisited' => $this->firstVisited !== null && $this->firstVisited !== '' ? (string)$this->firstVisited : null,
            'lastVisited' => $this->lastVisited !== null && $this->lastVisited !== '' ? (string)$this->lastVisited : null,
            'notes' => $this->notes !== null ? (string)$this->notes : '',
            'updatedAt' => (int)($this->updatedAt ?? 0),
        ];
    }
}
