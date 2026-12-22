<?php
declare(strict_types=1);

return [
    'routes' => [
        ['name' => 'page#index', 'url' => '/', 'verb' => 'GET'],
        ['name' => 'visit_api#index', 'url' => '/api/v1/visits', 'verb' => 'GET'],
        ['name' => 'visit_api#upsert', 'url' => '/api/v1/visits/{countryCode}', 'verb' => 'PUT'],
        ['name' => 'visit_api#destroy', 'url' => '/api/v1/visits/{countryCode}', 'verb' => 'DELETE'],
        ['name' => 'visit_api#import', 'url' => '/api/v1/import', 'verb' => 'POST'],
        ['name' => 'visit_api#export', 'url' => '/api/v1/export', 'verb' => 'GET'],
        ['name' => 'visit_api#reset', 'url' => '/api/v1/reset', 'verb' => 'DELETE'],
        ['name' => 'visit_api#settings', 'url' => '/api/v1/settings', 'verb' => 'PUT'],
    ],
];
