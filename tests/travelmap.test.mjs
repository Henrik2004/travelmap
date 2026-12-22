import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadAppBundle() {
  const sandbox = {
    globalThis: {},
    atob: (b64) => Buffer.from(b64, 'base64').toString('binary'),
    TextDecoder,
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  const worldSrc = fs.readFileSync(path.join(rootDir, 'js', 'world-data.js'), 'utf8');
  const appSrc = fs.readFileSync(path.join(rootDir, 'js', 'travelmap-app.js'), 'utf8');
  vm.runInContext(worldSrc, sandbox);
  vm.runInContext(appSrc, sandbox);

  return sandbox.TravelMap;
}

test('world-data contains all 195 UN countries with valid geometry or markers', () => {
  const app = loadAppBundle();
  const data = app.WORLD_DATA;

  assert.ok(data, 'WORLD_DATA should exist');
  assert.equal(data.unTotal, 195);

  const unCountries = data.countries.filter((c) => c.un);
  assert.equal(unCountries.length, 195, 'Should contain exactly 195 UN countries');

  const codes = new Set();
  for (const c of data.countries) {
    assert.match(c.code, /^[A-Z]{2}$/, `Invalid ISO code: ${c.code}`);
    assert.ok(!codes.has(c.code), `Duplicate code: ${c.code}`);
    codes.add(c.code);
    assert.ok(c.de && c.en, `Missing localized names for ${c.code}`);
    assert.ok(c.path || c.marker, `Country ${c.code} must have SVG path or marker`);
  }

  // Spot check key countries & microstates
  for (const code of ['DE', 'AT', 'CH', 'JP', 'US', 'BR', 'ZA', 'AU', 'VA', 'MC', 'SG', 'MV', 'PS', 'TW', 'XK']) {
    assert.ok(codes.has(code), `Missing expected country ${code}`);
  }
});

test('countryCodeToFlag produces accurate regional indicator emojis', () => {
  const { countryCodeToFlag } = loadAppBundle().core;
  assert.equal(countryCodeToFlag('DE'), '🇩🇪');
  assert.equal(countryCodeToFlag('jp'), '🇯🇵');
  assert.equal(countryCodeToFlag('US'), '🇺🇸');
  assert.equal(countryCodeToFlag('invalid'), '🏳️');
});

test('computeStats accurately computes UN vs territory totals and continent percentages', () => {
  const app = loadAppBundle();
  const { computeStats } = app.core;

  const visits = {
    DE: { countryCode: 'DE', status: 'lived', visitCount: 1 },
    FR: { countryCode: 'FR', status: 'visited', visitCount: 4 },
    JP: { countryCode: 'JP', status: 'wishlist', visitCount: 1 },
    TW: { countryCode: 'TW', status: 'visited', visitCount: 2 }, // non-UN territory
  };

  // UN-only mode: DE (lived) + FR (visited) = 2 been; JP is wishlist; TW excluded from UN scope
  const unStats = computeStats(app.WORLD_DATA.countries, visits, false);
  assert.equal(unStats.total, 195);
  assert.equal(unStats.beenCount, 2);
  assert.equal(unStats.visitedCount, 1);
  assert.equal(unStats.livedCount, 1);
  assert.equal(unStats.wishlistCount, 1);
  assert.equal(unStats.totalTrips, 5);
  assert.equal(unStats.percent, 1.0);

  // Including territories: TW counts as well -> 3 been
  const allStats = computeStats(app.WORLD_DATA.countries, visits, true);
  assert.ok(allStats.total > 195);
  assert.equal(allStats.beenCount, 3);
  assert.equal(allStats.visitedCount, 2);
  assert.equal(allStats.totalTrips, 7);
});

test('parseImportPayload handles full backup JSON and simple ISO code arrays', () => {
  const { parseImportPayload } = loadAppBundle().core;

  const fromBackup = parseImportPayload(
    JSON.stringify({
      app: 'nextcloud-been',
      visits: [
        { countryCode: 'de', status: 'lived', visitCount: 3, firstVisited: '2010', notes: 'Heimat' },
        { countryCode: 'INVALID', status: 'visited' },
      ],
    }),
  );
  assert.equal(fromBackup.length, 1);
  assert.equal(fromBackup[0].countryCode, 'DE');
  assert.equal(fromBackup[0].status, 'lived');
  assert.equal(fromBackup[0].visitCount, 3);

  const fromSimpleList = parseImportPayload(JSON.stringify(['it', 'es', 'PT']));
  assert.deepEqual(
    Array.from(fromSimpleList, (v) => v.countryCode),
    ['IT', 'ES', 'PT'],
  );
});

test('decodeBase64Utf8 preserves German umlauts and emojis', () => {
  const { decodeBase64Utf8 } = loadAppBundle().core;
  const original = JSON.stringify({ note: 'Österreich, München & Zürich 🏔️' });
  const encoded = Buffer.from(original, 'utf8').toString('base64');
  assert.equal(decodeBase64Utf8(encoded), original);
});

test('Nextcloud app structure and XML/PHP files are complete and well-formed', () => {
  const requiredFiles = [
    'appinfo/info.xml',
    'appinfo/routes.php',
    'lib/AppInfo/Application.php',
    'lib/Listener/UserDeletedListener.php',
    'lib/Service/CountryCatalog.php',
    'lib/Migration/Version010000Date20261221000000.php',
    'lib/Db/CountryVisit.php',
    'lib/Db/CountryVisitMapper.php',
    'lib/Controller/PageController.php',
    'lib/Controller/VisitApiController.php',
    'templates/index.php',
    'css/travelmap.css',
    'js/world-data.js',
    'js/travelmap-app.js',
    'img/app.svg',
    'img/app-dark.svg',
    'l10n/de.json',
    'l10n/de.js',
  ];

  for (const rel of requiredFiles) {
    const full = path.join(rootDir, rel);
    assert.ok(fs.existsSync(full), `Missing required app file: ${rel}`);
    assert.ok(fs.statSync(full).size > 0, `Empty app file: ${rel}`);
  }

  // Verify info.xml has matching id and namespace
  const infoXml = fs.readFileSync(path.join(rootDir, 'appinfo/info.xml'), 'utf8');
  assert.match(infoXml, /<id>travelmap<\/id>/);
  assert.match(infoXml, /<namespace>TravelMap<\/namespace>/);

  // Verify routes map cleanly to controllers
  const routesPhp = fs.readFileSync(path.join(rootDir, 'appinfo/routes.php'), 'utf8');
  assert.match(routesPhp, /page#index/);
  assert.match(routesPhp, /visit_api#upsert/);
  assert.match(routesPhp, /visit_api#destroy/);
  assert.match(routesPhp, /visit_api#settings/);

  // Verify GDPR user deletion listener is registered and IFactory is used in ServerContainer
  const appPhp = fs.readFileSync(path.join(rootDir, 'lib/AppInfo/Application.php'), 'utf8');
  assert.match(appPhp, /registerEventListener\(UserDeletedEvent::class,\s*UserDeletedListener::class\)/);
  assert.match(appPhp, /IFactory::class/);

  // Verify PageController uses 2-arg provideInitialState('initial-data', [...])
  const pagePhp = fs.readFileSync(path.join(rootDir, 'lib/Controller/PageController.php'), 'utf8');
  assert.match(pagePhp, /provideInitialState\(\s*'initial-data'/);

  // Verify VisitApiController enforces allowlist, calendar date check, transactions, and insert race handling
  const apiPhp = fs.readFileSync(path.join(rootDir, 'lib/Controller/VisitApiController.php'), 'utf8');
  assert.match(apiPhp, /CountryCatalog::isValidCode/);
  assert.match(apiPhp, /checkdate\(/);
  assert.match(apiPhp, /beginTransaction\(\)/);
  assert.match(apiPhp, /rollBack\(\)/);
  assert.match(apiPhp, /catch \(DBException/);

  // Verify no inline JS handlers, <script> tags, or Nextcloud-colliding #app-navigation/#app-content IDs exist in templates/index.php
  const tpl = fs.readFileSync(path.join(rootDir, 'templates/index.php'), 'utf8');
  assert.doesNotMatch(tpl, /<script/i, 'Template must not include inline <script> tags');
  assert.doesNotMatch(tpl, /\sonclick=/i, 'Template must not include inline event handlers');
  assert.doesNotMatch(tpl, /id="app-navigation"/, 'Template must avoid colliding Nextcloud core #app-navigation ID');
  assert.doesNotMatch(tpl, /id="app-content"/, 'Template must avoid colliding Nextcloud core #app-content ID');

  // Verify CSS guards closed <dialog> against Nextcloud core reset overriding display
  const css = fs.readFileSync(path.join(rootDir, 'css/travelmap.css'), 'utf8');
  assert.match(css, /dialog\.travelmap-dialog:not\(\[open\]\)\s*\{\s*display:\s*none;/);
});

test('version is the same in info.xml, package.json and CHANGELOG.md', () => {
  const infoXml = fs.readFileSync(path.join(rootDir, 'appinfo/info.xml'), 'utf8');
  const { version } = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
  const changelog = fs.readFileSync(path.join(rootDir, 'CHANGELOG.md'), 'utf8');
  assert.equal(infoXml.match(/<version>(.+)<\/version>/)[1], version);
  assert.ok(changelog.includes(`## ${version} `), `CHANGELOG.md has no section for ${version}`);
});

test('dev/preview.html uses the same markup as the app template', () => {
  const template = fs.readFileSync(path.join(rootDir, 'templates/index.php'), 'utf8').replace(/^<\?php[\s\S]*?\?>\n/, '').trim();
  const preview = fs.readFileSync(path.join(rootDir, 'dev/preview.html'), 'utf8');
  assert.ok(preview.includes(template), 'Copy the changed markup from templates/index.php to dev/preview.html');
});

test('all template texts are available in English and German', () => {
  const { strings } = loadAppBundle().core;
  assert.deepEqual(Object.keys(strings.en).sort(), Object.keys(strings.de).sort());

  const template = fs.readFileSync(path.join(rootDir, 'templates/index.php'), 'utf8');
  for (const [, key] of template.matchAll(/data-i18n(?:-label|-placeholder)?="(\w+)"/g)) {
    assert.ok(strings.en[key], `Missing translation: ${key}`);
  }
  for (const [tag] of template.matchAll(/<[^>]*\splaceholder="[^>]*>/g)) {
    assert.match(tag, /data-i18n-placeholder=/, `Placeholder is not translated: ${tag}`);
  }
});

test('PHP CountryCatalog allowlist matches JS world-data 1:1', () => {
  const app = loadAppBundle();
  const phpSrc = fs.readFileSync(path.join(rootDir, 'lib/Service/CountryCatalog.php'), 'utf8');
  const phpMatches = Array.from(phpSrc.matchAll(/'([A-Z]{2})'\s*=>\s*true/g), (m) => m[1]).sort();
  const jsCodes = Array.from(app.WORLD_DATA.countries, (c) => c.code).sort();
  assert.deepEqual(phpMatches, jsCodes);
});
