<?php
declare(strict_types=1);

namespace OCA\TravelMap\AppInfo;

use OCA\TravelMap\Listener\UserDeletedListener;
use OCP\AppFramework\App;
use OCP\AppFramework\Bootstrap\IBootContext;
use OCP\AppFramework\Bootstrap\IBootstrap;
use OCP\AppFramework\Bootstrap\IRegistrationContext;
use OCP\INavigationManager;
use OCP\IURLGenerator;
use OCP\L10N\IFactory;
use OCP\User\Events\UserDeletedEvent;

class Application extends App implements IBootstrap {
    public const APP_ID = 'travelmap';

    public function __construct(array $urlParams = []) {
        parent::__construct(self::APP_ID, $urlParams);
    }

    public function register(IRegistrationContext $context): void {
        $context->registerEventListener(UserDeletedEvent::class, UserDeletedListener::class);
    }

    public function boot(IBootContext $context): void {
        $server = $context->getServerContainer();
        /** @var INavigationManager $navigationManager */
        $navigationManager = $server->get(INavigationManager::class);

        $navigationManager->add(static function () use ($server): array {
            /** @var IURLGenerator $urlGenerator */
            $urlGenerator = $server->get(IURLGenerator::class);
            /** @var IFactory $l10nFactory */
            $l10nFactory = $server->get(IFactory::class);
            $l10n = $l10nFactory->get(self::APP_ID);

            return [
                'id' => self::APP_ID,
                'order' => 50,
                'href' => $urlGenerator->linkToRoute(self::APP_ID . '.page.index'),
                'icon' => $urlGenerator->imagePath(self::APP_ID, 'app.svg'),
                'name' => $l10n->t('Travel Map'),
            ];
        });
    }
}
