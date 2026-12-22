<?php
declare(strict_types=1);

namespace OCA\TravelMap\Tests\Listener;

use OCA\TravelMap\Db\CountryVisitMapper;
use OCA\TravelMap\Listener\UserDeletedListener;
use OCP\EventDispatcher\Event;
use OCP\IUser;
use OCP\User\Events\UserDeletedEvent;
use PHPUnit\Framework\TestCase;

class UserDeletedListenerTest extends TestCase {
    public function testDeletesVisitsOfDeletedUser(): void {
        $user = $this->createMock(IUser::class);
        $user->method('getUID')->willReturn('alice');
        $mapper = $this->createMock(CountryVisitMapper::class);
        $mapper->expects($this->once())->method('deleteAllByUser')->with('alice');

        (new UserDeletedListener($mapper))->handle(new UserDeletedEvent($user));
    }

    public function testIgnoresOtherEvents(): void {
        $mapper = $this->createMock(CountryVisitMapper::class);
        $mapper->expects($this->never())->method('deleteAllByUser');

        (new UserDeletedListener($mapper))->handle(new Event());
    }
}
