<?php
declare(strict_types=1);

namespace OCA\TravelMap\Listener;

use OCA\TravelMap\Db\CountryVisitMapper;
use OCP\EventDispatcher\Event;
use OCP\EventDispatcher\IEventListener;
use OCP\User\Events\UserDeletedEvent;

/**
 * Deletes all stored country visits and notes when a Nextcloud user is deleted
 * (GDPR / tenant isolation compliance).
 *
 * @template-implements IEventListener<UserDeletedEvent>
 */
class UserDeletedListener implements IEventListener {
    private CountryVisitMapper $mapper;

    public function __construct(CountryVisitMapper $mapper) {
        $this->mapper = $mapper;
    }

    public function handle(Event $event): void {
        if (!$event instanceof UserDeletedEvent) {
            return;
        }

        $uid = $event->getUser()->getUID();
        if ($uid !== '') {
            $this->mapper->deleteAllByUser($uid);
        }
    }
}
