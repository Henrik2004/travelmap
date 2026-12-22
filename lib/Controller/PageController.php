<?php
declare(strict_types=1);

namespace OCA\TravelMap\Controller;

use OCA\TravelMap\AppInfo\Application;
use OCA\TravelMap\Db\CountryVisitMapper;
use OCP\AppFramework\Controller;
use OCP\AppFramework\Http\Attribute\NoAdminRequired;
use OCP\AppFramework\Http\Attribute\NoCSRFRequired;
use OCP\AppFramework\Http\ContentSecurityPolicy;
use OCP\AppFramework\Http\TemplateResponse;
use OCP\AppFramework\Services\IInitialState;
use OCP\IConfig;
use OCP\IL10N;
use OCP\IRequest;
use OCP\IURLGenerator;
use OCP\IUserSession;
use OCP\Util;

class PageController extends Controller {
    private IInitialState $initialState;
    private IConfig $config;
    private IUserSession $userSession;
    private IL10N $l10n;
    private IURLGenerator $urlGenerator;
    private CountryVisitMapper $mapper;

    public function __construct(
        IRequest $request,
        IInitialState $initialState,
        IConfig $config,
        IUserSession $userSession,
        IL10N $l10n,
        IURLGenerator $urlGenerator,
        CountryVisitMapper $mapper,
    ) {
        parent::__construct(Application::APP_ID, $request);
        $this->initialState = $initialState;
        $this->config = $config;
        $this->userSession = $userSession;
        $this->l10n = $l10n;
        $this->urlGenerator = $urlGenerator;
        $this->mapper = $mapper;
    }

    #[NoAdminRequired]
    #[NoCSRFRequired]
    public function index(): TemplateResponse {
        Util::addScript(Application::APP_ID, 'world-data');
        Util::addScript(Application::APP_ID, 'travelmap-app');
        Util::addStyle(Application::APP_ID, 'travelmap');

        $user = $this->userSession->getUser();
        $userId = $user !== null ? $user->getUID() : '';
        $visits = $userId !== '' ? $this->mapper->findAllByUser($userId) : [];
        $includeTerritories = $userId !== ''
            && $this->config->getUserValue($userId, Application::APP_ID, 'include_territories', '0') === '1';

        $this->initialState->provideInitialState(
            'initial-data',
            [
                'visits' => array_map(static fn ($v) => $v->jsonSerialize(), $visits),
                'includeTerritories' => $includeTerritories,
                'language' => $this->l10n->getLanguageCode(),
                'apiBase' => $this->urlGenerator->linkToRoute(Application::APP_ID . '.visit_api.index'),
                'importUrl' => $this->urlGenerator->linkToRoute(Application::APP_ID . '.visit_api.import'),
                'exportUrl' => $this->urlGenerator->linkToRoute(Application::APP_ID . '.visit_api.export'),
                'resetUrl' => $this->urlGenerator->linkToRoute(Application::APP_ID . '.visit_api.reset'),
                'settingsUrl' => $this->urlGenerator->linkToRoute(Application::APP_ID . '.visit_api.settings'),
            ],
        );

        $response = new TemplateResponse(Application::APP_ID, 'index');
        $csp = new ContentSecurityPolicy();
        $csp->addAllowedImageDomain('blob:');
        $csp->addAllowedImageDomain('data:');
        $response->setContentSecurityPolicy($csp);

        return $response;
    }
}
