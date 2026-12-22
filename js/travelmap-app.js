/* Travel Map – interactive map of visited countries for Nextcloud
 * Zero external runtime dependencies, 100% Nextcloud CSP-compliant.
 */
(function (root) {
  'use strict';

  var ns = root.TravelMap || (root.TravelMap = {});

  var STRINGS = {
    de: {
      countriesVisited: 'Besuchte Länder',
      navMap: 'Weltkarte',
      navCountries: 'Länderliste',
      navStats: 'Statistiken',
      continents: 'Kontinente',
      includeTerritories: 'Territorien einbeziehen',
      modeQuick: 'Schnell-Klick',
      modeDetails: 'Details',
      exportPng: 'PNG',
      exportSvg: 'SVG',
      statusVisited: 'Besucht',
      statusLived: 'Gelebt',
      statusWishlist: 'Wunschliste',
      statusNone: 'Nicht besucht',
      searchPlaceholder: 'Land suchen…',
      filterAll: 'Alle Länder',
      filterBeen: 'Besucht & Gelebt',
      filterUnvisited: 'Noch nicht besucht',
      allContinents: 'Alle Kontinente',
      continentBreakdown: 'Fortschritt nach Kontinent',
      backupTitle: 'Import, Export & Datensicherung',
      backupHint: 'Exportiere deine besuchten Länder als JSON-Backup oder importiere eine vorhandene Datei.',
      exportJson: 'JSON exportieren',
      importJson: 'JSON importieren',
      resetAll: 'Alle Daten zurücksetzen',
      fieldStatus: 'Status',
      fieldVisitCount: 'Anzahl Besuche',
      fieldFirstVisited: 'Erster Besuch (Jahr/Datum)',
      fieldLastVisited: 'Letzter Besuch (Jahr/Datum)',
      fieldNotes: 'Notizen & besuchte Orte',
      cancel: 'Abbrechen',
      save: 'Speichern',
      resetConfirmTitle: 'Alle Daten löschen?',
      resetConfirmText: 'Möchtest du wirklich alle gespeicherten Länder, Besuche und Notizen unwiderruflich löschen?',
      confirmDelete: 'Endgültig löschen',
      editBtn: 'Details',
      territoryTag: 'Territorium',
      tooltipHintQuick: 'Klick: Umschalten · Rechtsklick: Details',
      tooltipHintDetails: 'Klick: Details bearbeiten',
      visitsSuffix: '× besucht',
      statWorld: 'Welt entdeckt',
      statVisited: 'Besucht',
      statLived: 'Gelebt',
      statWishlist: 'Wunschliste',
      statTrips: 'Gesamte Besuche',
      emptySearch: 'Keine Länder für diesen Filter gefunden.',
      toastSaved: 'Gespeichert',
      toastRemoved: 'Entfernt',
      toastError: 'Fehler beim Speichern – Änderung rückgängig gemacht.',
      toastExported: 'Export heruntergeladen',
      toastImported: 'Import abgeschlossen',
      toastImportInvalid: 'Ungültige JSON-Datei.',
      toastReset: 'Alle Daten wurden zurückgesetzt.',
      mapTitlePrefix: 'Reisekarte',
      countriesWord: 'Länder',
      toggleNav: 'Navigation umschalten',
      chooseContinent: 'Kontinent wählen',
      clickMode: 'Klickmodus',
      mapLabel: 'Interaktive Weltkarte',
      mapZoom: 'Karten-Zoom',
      zoomIn: 'Vergrößern',
      zoomOut: 'Verkleinern',
      zoomReset: 'Ansicht zurücksetzen',
      filterContinent: 'Kontinent filtern',
      filterStatus: 'Status filtern',
      close: 'Schließen',
      noteTag: 'Notiz',
      placeholderFirstVisited: 'z.B. 2019 oder 2019-07-14',
      placeholderLastVisited: 'z.B. 2025 oder 2025-08-20',
      placeholderNotes: 'Städte, Highlights, Erinnerungen…',
    },
    en: {
      countriesVisited: 'Countries visited',
      navMap: 'World Map',
      navCountries: 'Countries',
      navStats: 'Statistics',
      continents: 'Continents',
      includeTerritories: 'Include territories',
      modeQuick: 'Quick Click',
      modeDetails: 'Details',
      exportPng: 'PNG',
      exportSvg: 'SVG',
      statusVisited: 'Visited',
      statusLived: 'Lived',
      statusWishlist: 'Wishlist',
      statusNone: 'Not visited',
      searchPlaceholder: 'Search country…',
      filterAll: 'All countries',
      filterBeen: 'Visited & Lived',
      filterUnvisited: 'Not yet visited',
      allContinents: 'All continents',
      continentBreakdown: 'Progress by Continent',
      backupTitle: 'Import, Export & Backup',
      backupHint: 'Export your visited countries as a JSON backup or import an existing file.',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      resetAll: 'Reset all data',
      fieldStatus: 'Status',
      fieldVisitCount: 'Number of visits',
      fieldFirstVisited: 'First visit (year/date)',
      fieldLastVisited: 'Last visit (year/date)',
      fieldNotes: 'Notes & places visited',
      cancel: 'Cancel',
      save: 'Save',
      resetConfirmTitle: 'Delete all data?',
      resetConfirmText: 'Do you really want to permanently delete all saved countries, visits, and notes?',
      confirmDelete: 'Delete permanently',
      editBtn: 'Details',
      territoryTag: 'Territory',
      tooltipHintQuick: 'Click: Toggle · Right-click: Details',
      tooltipHintDetails: 'Click: Edit details',
      visitsSuffix: '× visited',
      statWorld: 'World explored',
      statVisited: 'Visited',
      statLived: 'Lived',
      statWishlist: 'Wishlist',
      statTrips: 'Total visits',
      emptySearch: 'No countries match the current filter.',
      toastSaved: 'Saved',
      toastRemoved: 'Removed',
      toastError: 'Failed to save – change reverted.',
      toastExported: 'Export downloaded',
      toastImported: 'Import complete',
      toastImportInvalid: 'Invalid JSON file.',
      toastReset: 'All data has been reset.',
      mapTitlePrefix: 'Travel Map',
      countriesWord: 'countries',
      toggleNav: 'Toggle navigation',
      chooseContinent: 'Choose continent',
      clickMode: 'Click mode',
      mapLabel: 'Interactive world map',
      mapZoom: 'Map zoom',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      zoomReset: 'Reset view',
      filterContinent: 'Filter by continent',
      filterStatus: 'Filter by status',
      close: 'Close',
      noteTag: 'Note',
      placeholderFirstVisited: 'e.g. 2019 or 2019-07-14',
      placeholderLastVisited: 'e.g. 2025 or 2025-08-20',
      placeholderNotes: 'Cities, highlights, memories…',
    },
  };

  // Material Design Icons (Apache-2.0), the icon set used across Nextcloud
  var ICONS = {
    map: 'M20.5,3L20.34,3.03L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21L3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19.03 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3M10,5.47L14,6.87V18.53L10,17.13V5.47M5,6.46L8,5.45V17.15L5,18.31V6.46M19,17.54L16,18.55V6.86L19,5.7V17.54Z',
    list: 'M7,5H21V7H7V5M7,13V11H21V13H7M4,4.5A1.5,1.5 0 0,1 5.5,6A1.5,1.5 0 0,1 4,7.5A1.5,1.5 0 0,1 2.5,6A1.5,1.5 0 0,1 4,4.5M4,10.5A1.5,1.5 0 0,1 5.5,12A1.5,1.5 0 0,1 4,13.5A1.5,1.5 0 0,1 2.5,12A1.5,1.5 0 0,1 4,10.5M7,19V17H21V19H7M4,16.5A1.5,1.5 0 0,1 5.5,18A1.5,1.5 0 0,1 4,19.5A1.5,1.5 0 0,1 2.5,18A1.5,1.5 0 0,1 4,16.5Z',
    stats: 'M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z',
    menu: 'M20 4H4A2 2 0 0 0 2 6V18A2 2 0 0 0 4 20H20A2 2 0 0 0 22 18V6A2 2 0 0 0 20 4M20 18H9V6H20Z',
    download: 'M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 15L17.55 9.54L16.13 8.13L13 11.25V2H11V11.25L7.88 8.13L6.46 9.55L12 15Z',
    upload: 'M2 12H4V17H20V12H22V17C22 18.11 21.11 19 20 19H4C2.9 19 2 18.11 2 17V12M12 2L6.46 7.46L7.88 8.88L11 5.75V15H13V5.75L16.13 8.88L17.55 7.45L12 2Z',
    plus: 'M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z',
    minus: 'M19,13H5V11H19V13Z',
    reset: 'M17 4H20C21.1 4 22 4.9 22 6V8H20V6H17V4M4 8V6H7V4H4C2.9 4 2 4.9 2 6V8H4M20 16V18H17V20H20C21.1 20 22 19.1 22 18V16H20M7 18H4V16H2V18C2 19.1 2.9 20 4 20H7V18M16 10V14H8V10H16M18 8H6V16H18V8Z',
    close: 'M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z',
    check: 'M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z',
    home: 'M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z',
    star: 'M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z',
    none: 'M22.11 21.46L2.39 1.73L1.11 3L4.06 5.95C2.78 7.63 2 9.72 2 12C2 17.5 6.5 22 12 22C14.28 22 16.37 21.23 18.05 19.94L20.84 22.73L22.11 21.46M12 20C7.58 20 4 16.42 4 12C4 10.27 4.56 8.68 5.5 7.38L16.62 18.5C15.32 19.45 13.73 20 12 20M8.17 4.97L6.72 3.5C8.25 2.56 10.06 2 12 2C17.5 2 22 6.5 22 12C22 13.94 21.44 15.75 20.5 17.28L19.03 15.83C19.65 14.69 20 13.39 20 12C20 7.58 16.42 4 12 4C10.61 4 9.31 4.35 8.17 4.97Z',
    edit: 'M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z',
    chevron: 'M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z',
    trash: 'M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z',
    earth: 'M17.9,17.39C17.64,16.59 16.89,16 16,16H15V13A1,1 0 0,0 14,12H8V10H10A1,1 0 0,0 11,9V7H13A2,2 0 0,0 15,5V4.59C17.93,5.77 20,8.64 20,12C20,14.08 19.2,15.97 17.9,17.39M11,19.93C7.05,19.44 4,16.08 4,12C4,11.38 4.08,10.78 4.21,10.21L9,15V16A2,2 0 0,0 11,18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z',
    trips: 'M20.56 3.91C21.15 4.5 21.15 5.45 20.56 6.03L16.67 9.92L18.79 19.11L17.38 20.53L13.5 13.1L9.6 17L9.96 19.47L8.89 20.53L7.13 17.35L3.94 15.58L5 14.5L7.5 14.87L11.37 11L3.94 7.09L5.36 5.68L14.55 7.8L18.44 3.91C19 3.33 20 3.33 20.56 3.91Z',
    click: 'M11.5,11L17.88,16.37L17,16.55L16.36,16.67C15.73,16.8 15.37,17.5 15.65,18.07L15.92,18.65L17.28,21.59L15.86,22.25L14.5,19.32L14.24,18.74C13.97,18.15 13.22,17.97 12.72,18.38L12.21,18.78L11.5,19.35V11M10.76,8.69A0.76,0.76 0 0,0 10,9.45V20.9C10,21.32 10.34,21.66 10.76,21.66C10.95,21.66 11.11,21.6 11.24,21.5L13.15,19.95L14.81,23.57C14.94,23.84 15.21,24 15.5,24C15.61,24 15.72,24 15.83,23.92L18.59,22.64C18.97,22.46 19.15,22 18.95,21.63L17.28,18L19.69,17.55C19.85,17.5 20,17.43 20.12,17.29C20.39,16.97 20.35,16.5 20,16.21L11.26,8.86L11.25,8.87C11.12,8.76 10.95,8.69 10.76,8.69M15,10V8H20V10H15M13.83,4.76L16.66,1.93L18.07,3.34L15.24,6.17L13.83,4.76M10,0H12V5H10V0M3.93,14.66L6.76,11.83L8.17,13.24L5.34,16.07L3.93,14.66M3.93,3.34L5.34,1.93L8.17,4.76L6.76,6.17L3.93,3.34M7,10H2V8H7V10',
    search: 'M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z',
  };

  var STATUS_ICONS = { visited: 'check', lived: 'home', wishlist: 'star' };

  var CONTINENT_ORDER = ['EU', 'AS', 'AF', 'NA', 'SA', 'OC', 'AN'];

  // === PURE HELPERS (exported for unit tests) ===
  function countryCodeToFlag(code) {
    if (!code || code.length !== 2) return '🏳️';
    var upper = code.toUpperCase();
    var a = upper.charCodeAt(0);
    var b = upper.charCodeAt(1);
    if (a < 65 || a > 90 || b < 65 || b > 90) return '🏳️';
    return String.fromCodePoint(0x1f1e6 + (a - 65), 0x1f1e6 + (b - 65));
  }

  function decodeBase64Utf8(base64Str) {
    var binary = atob(base64Str);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    if (typeof TextDecoder !== 'undefined') {
      return new TextDecoder('utf-8').decode(bytes);
    }
    return decodeURIComponent(escape(binary));
  }

  function computeStats(countries, visitsMap, includeTerritories) {
    var scoped = countries.filter(function (c) {
      return includeTerritories || c.un;
    });

    var total = scoped.length;
    var beenCount = 0;
    var visitedCount = 0;
    var livedCount = 0;
    var wishlistCount = 0;
    var totalTrips = 0;

    var byContinent = {};
    CONTINENT_ORDER.forEach(function (cid) {
      byContinent[cid] = { id: cid, total: 0, been: 0, visited: 0, lived: 0, wishlist: 0, percent: 0 };
    });

    scoped.forEach(function (c) {
      var bucket = byContinent[c.continent];
      if (bucket) bucket.total++;

      var v = visitsMap[c.code];
      if (!v) return;

      if (v.status === 'visited') {
        visitedCount++;
        beenCount++;
        totalTrips += Math.max(1, Number(v.visitCount) || 1);
        if (bucket) {
          bucket.visited++;
          bucket.been++;
        }
      } else if (v.status === 'lived') {
        livedCount++;
        beenCount++;
        totalTrips += Math.max(1, Number(v.visitCount) || 1);
        if (bucket) {
          bucket.lived++;
          bucket.been++;
        }
      } else if (v.status === 'wishlist') {
        wishlistCount++;
        if (bucket) bucket.wishlist++;
      }
    });

    var continentList = [];
    CONTINENT_ORDER.forEach(function (cid) {
      var b = byContinent[cid];
      if (b.total > 0) {
        b.percent = b.total > 0 ? Math.round((b.been / b.total) * 1000) / 10 : 0;
        continentList.push(b);
      }
    });

    var percent = total > 0 ? Math.round((beenCount / total) * 1000) / 10 : 0;

    return {
      total: total,
      beenCount: beenCount,
      visitedCount: visitedCount,
      livedCount: livedCount,
      wishlistCount: wishlistCount,
      totalTrips: totalTrips,
      percent: percent,
      continents: continentList,
    };
  }

  function parseImportPayload(rawJson) {
    var parsed = typeof rawJson === 'string' ? JSON.parse(rawJson) : rawJson;
    var items = [];
    if (Array.isArray(parsed)) {
      items = parsed;
    } else if (parsed && Array.isArray(parsed.visits)) {
      items = parsed.visits;
    } else if (parsed && Array.isArray(parsed.countries)) {
      items = parsed.countries;
    } else {
      throw new Error('Invalid format');
    }

    var normalized = [];
    items.forEach(function (entry) {
      if (typeof entry === 'string') {
        var c = entry.trim().toUpperCase();
        if (/^[A-Z]{2}$/.test(c)) {
          normalized.push({ countryCode: c, status: 'visited', visitCount: 1, firstVisited: null, lastVisited: null, notes: '' });
        }
      } else if (entry && typeof entry === 'object') {
        var code = String(entry.countryCode || entry.code || '').trim().toUpperCase();
        if (!/^[A-Z]{2}$/.test(code)) return;
        var st = String(entry.status || 'visited').toLowerCase();
        if (st !== 'visited' && st !== 'lived' && st !== 'wishlist') st = 'visited';
        normalized.push({
          countryCode: code,
          status: st,
          visitCount: Math.max(1, Math.min(999, parseInt(entry.visitCount, 10) || 1)),
          firstVisited: entry.firstVisited ? String(entry.firstVisited).trim() : null,
          lastVisited: entry.lastVisited ? String(entry.lastVisited).trim() : null,
          notes: entry.notes ? String(entry.notes).slice(0, 2000) : '',
        });
      }
    });
    return normalized;
  }

  ns.core = {
    strings: STRINGS,
    countryCodeToFlag: countryCodeToFlag,
    computeStats: computeStats,
    parseImportPayload: parseImportPayload,
    decodeBase64Utf8: decodeBase64Utf8,
  };

  // === BROWSER APPLICATION ===
  if (typeof document === 'undefined') {
    return;
  }

  function loadInitialState() {
    var el = document.getElementById('initial-state-travelmap-initial-data');
    if (el && el.value) {
      try {
        return JSON.parse(decodeBase64Utf8(el.value));
      } catch (e) {
        try {
          return JSON.parse(el.value);
        } catch (err) {
          console.error('Travel Map: failed to parse initial state', err);
        }
      }
    }
    // Standalone preview fallback (outside Nextcloud)
    var saved = [];
    var prefs = {};
    try {
      var raw = localStorage.getItem('travelmap-preview');
      if (raw) saved = JSON.parse(raw);
      var rawPrefs = localStorage.getItem('travelmap-prefs');
      if (rawPrefs) prefs = JSON.parse(rawPrefs) || {};
    } catch (e) {
      saved = [];
      prefs = {};
    }
    return {
      visits: Array.isArray(saved) ? saved : [],
      includeTerritories: Boolean(prefs.includeTerritories),
      language: (document.documentElement.lang || navigator.language || 'en'),
      standalone: true,
    };
  }

  function createApi(config) {
    if (config.standalone) {
      var persist = function (map) {
        try {
          localStorage.setItem('travelmap-preview', JSON.stringify(Object.values(map)));
        } catch (e) {
          // ignore storage quota issues in preview
        }
      };
      return {
        upsert: function (code, payload, stateMap) {
          var record = Object.assign({ countryCode: code, updatedAt: Math.floor(Date.now() / 1000) }, payload);
          stateMap[code] = record;
          persist(stateMap);
          return Promise.resolve({ visit: record });
        },
        remove: function (code, stateMap) {
          delete stateMap[code];
          persist(stateMap);
          return Promise.resolve({ deleted: true });
        },
        importVisits: function (visits, stateMap) {
          visits.forEach(function (v) {
            stateMap[v.countryCode] = v;
          });
          persist(stateMap);
          return Promise.resolve({ imported: visits.length, visits: Object.values(stateMap) });
        },
        reset: function (stateMap) {
          Object.keys(stateMap).forEach(function (k) { delete stateMap[k]; });
          persist(stateMap);
          return Promise.resolve({ reset: true });
        },
        saveSettings: function (settings) {
          try {
            localStorage.setItem('travelmap-prefs', JSON.stringify(settings));
          } catch (e) {
            // ignore storage quota issues in preview
          }
          return Promise.resolve(settings);
        },
      };
    }

    var getHeaders = function () {
      var headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      };
      var token =
        (typeof document !== 'undefined' && document.head && document.head.getAttribute('data-requesttoken')) ||
        (root.OC && root.OC.requestToken) ||
        '';
      if (token) {
        headers.requesttoken = token;
      }
      return headers;
    };

    var request = function (url, method, body) {
      return fetch(url, {
        method: method,
        credentials: 'same-origin',
        headers: getHeaders(),
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }).then(function (res) {
        if (!res.ok) {
          throw new Error('HTTP ' + res.status);
        }
        return res.json();
      });
    };

    var base = String(config.apiBase || '').replace(/\/+$/, '');
    return {
      upsert: function (code, payload) {
        return request(base + '/' + encodeURIComponent(code), 'PUT', payload);
      },
      remove: function (code) {
        return request(base + '/' + encodeURIComponent(code), 'DELETE');
      },
      importVisits: function (visits) {
        return request(config.importUrl, 'POST', { visits: visits, mode: 'merge' });
      },
      reset: function () {
        return request(config.resetUrl, 'DELETE');
      },
      saveSettings: function (settings) {
        if (!config.settingsUrl) return Promise.resolve(settings);
        return request(config.settingsUrl, 'PUT', settings);
      },
    };
  }

  function renderIcon(el, name) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', ICONS[name] || '');
    svg.appendChild(path);
    el.textContent = '';
    el.appendChild(svg);
  }

  function createIcon(name) {
    var el = document.createElement('span');
    el.className = 'travelmap-icon';
    el.setAttribute('aria-hidden', 'true');
    renderIcon(el, name);
    return el;
  }

  function setupDialogLightDismissFallback() {
    if (typeof HTMLDialogElement === 'undefined' || 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    var isOutside = function (e, dlg) {
      var r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach(function (dlg) {
      var pressedOutside = false;
      dlg.addEventListener('pointerdown', function (e) {
        pressedOutside = isOutside(e, dlg);
      });
      dlg.addEventListener('pointerup', function (e) {
        if (pressedOutside && isOutside(e, dlg)) {
          dlg.close('');
        }
        pressedOutside = false;
      });
    });
  }

  function init() {
    var rootEl = document.getElementById('travelmap-app');
    if (!rootEl || !ns.WORLD_DATA) return;

    var initial = loadInitialState();
    var world = ns.WORLD_DATA;
    var lang = String(initial.language || 'en').toLowerCase().startsWith('de') ? 'de' : 'en';
    var t = function (key) {
      return (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
    };
    var countryName = function (country) {
      return lang === 'de' ? country.de : country.en;
    };
    var continentName = function (cid) {
      var info = world.continents[cid];
      return info ? (lang === 'de' ? info.de : info.en) : cid;
    };

    var api = createApi(initial);

    // State
    var visitsMap = {};
    (initial.visits || []).forEach(function (v) {
      if (v && v.countryCode) {
        visitsMap[String(v.countryCode).toUpperCase()] = v;
      }
    });

    var countryByCode = {};
    world.countries.forEach(function (c) {
      countryByCode[c.code] = c;
    });

    var state = {
      view: 'map',
      mode: 'toggle', // 'toggle' | 'details'
      includeTerritories: Boolean(initial.includeTerritories),
      activeContinent: 'WORLD',
      search: '',
      filterContinent: 'ALL',
      filterStatus: 'all',
      editingCode: null,
      viewBox: world.continents.WORLD.viewBox.slice(),
    };

    // Apply i18n strings to static DOM
    rootEl.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    rootEl.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    rootEl.querySelectorAll('[data-i18n-label]').forEach(function (el) {
      var label = t(el.getAttribute('data-i18n-label'));
      el.setAttribute('aria-label', label);
      if (el.hasAttribute('title')) el.title = label;
    });
    rootEl.querySelectorAll('[data-icon]').forEach(function (el) {
      renderIcon(el, el.getAttribute('data-icon'));
    });
    var searchInput = document.getElementById('travelmap-search-input');

    // Setup light-dismiss fallback for browsers lacking closedby
    setupDialogLightDismissFallback();

    // Nextcloud core cancels the Escape keydown, which stops the browser from closing the dialog itself
    rootEl.querySelectorAll('dialog').forEach(function (dlg) {
      dlg.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || e.isComposing) return;
        e.preventDefault();
        dlg.close('');
      });
    });

    // DOM references
    var svgEl = document.getElementById('travelmap-world-svg');
    var countriesLayer = document.getElementById('travelmap-map-countries');
    var markersLayer = document.getElementById('travelmap-map-markers');
    var mapStage = document.getElementById('travelmap-map-stage');
    var tooltipEl = document.getElementById('travelmap-map-tooltip');
    var toastEl = document.getElementById('travelmap-toast');
    var countryDialog = document.getElementById('travelmap-country-dialog');
    var countryForm = document.getElementById('travelmap-country-form');
    var confirmDialog = document.getElementById('travelmap-confirm-dialog');

    var toastTimer = null;
    var nativeToast = null;
    function showToast(msg, isError) {
      // Prefer Nextcloud's own toasts; the local element only serves the standalone preview
      var ncToast = root.OCP && root.OCP.Toast;
      if (ncToast && ncToast.success && ncToast.error) {
        if (nativeToast && nativeToast.hideToast) nativeToast.hideToast();
        nativeToast = ncToast[isError ? 'error' : 'success'](msg, { timeout: isError ? 7000 : 2500 });
        return;
      }
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.hidden = true;
      }, 2400);
    }

    // === SVG VIEWBOX & ZOOM/PAN ===
    var animFrame = null;
    function applyViewBox(vb) {
      state.viewBox = vb;
      svgEl.setAttribute('viewBox', vb.map(function (n) { return Math.round(n * 100) / 100; }).join(' '));
      var zoomRatio = world.width / vb[2];
      var strokeW = Math.max(0.18, Math.min(0.7, 0.55 / Math.sqrt(zoomRatio)));
      var markerR = Math.max(1.3, Math.min(3.6, 3.2 / Math.pow(zoomRatio, 0.45)));
      countriesLayer.style.strokeWidth = strokeW + 'px';
      markersLayer.querySelectorAll('circle').forEach(function (circle) {
        circle.setAttribute('r', markerR.toFixed(2));
        circle.style.strokeWidth = (strokeW * 1.1) + 'px';
      });
    }

    function clampViewBox(vb) {
      var w = Math.max(70, Math.min(world.width * 1.2, vb[2]));
      var h = (w / world.width) * world.height;
      var x = Math.max(-world.width * 0.2, Math.min(world.width * 1.2 - w, vb[0]));
      var y = Math.max(-world.height * 0.2, Math.min(world.height * 1.2 - h, vb[1]));
      return [x, y, w, h];
    }

    function animateViewBox(target) {
      var reducedMotion = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        applyViewBox(target);
        return;
      }
      if (animFrame) cancelAnimationFrame(animFrame);
      var start = state.viewBox.slice();
      var startTime = performance.now();
      var duration = 280;

      function step(now) {
        var p = Math.min(1, (now - startTime) / duration);
        var ease = 1 - Math.pow(1 - p, 3);
        var next = [
          start[0] + (target[0] - start[0]) * ease,
          start[1] + (target[1] - start[1]) * ease,
          start[2] + (target[2] - start[2]) * ease,
          start[3] + (target[3] - start[3]) * ease,
        ];
        applyViewBox(next);
        if (p < 1) {
          animFrame = requestAnimationFrame(step);
        }
      }
      animFrame = requestAnimationFrame(step);
    }

    function zoomBy(factor, clientX, clientY) {
      var rect = svgEl.getBoundingClientRect();
      var rx = clientX !== undefined ? (clientX - rect.left) / rect.width : 0.5;
      var ry = clientY !== undefined ? (clientY - rect.top) / rect.height : 0.5;
      var vb = state.viewBox;
      var newW = vb[2] * factor;
      var newH = vb[3] * factor;
      var newX = vb[0] + (vb[2] - newW) * rx;
      var newY = vb[1] + (vb[3] - newH) * ry;
      applyViewBox(clampViewBox([newX, newY, newW, newH]));
    }

    // Panning & 2-finger pinch-to-zoom via Pointer Events (distinguishes tap/click from drag/pinch)
    var activePointers = new Map();
    var panState = { active: false, moved: false, startX: 0, startY: 0, startVb: null };
    var pinchState = { active: false, startDist: 0, startMidX: 0, startMidY: 0, startVb: null };

    function getPinchMetrics() {
      var pts = Array.from(activePointers.values());
      var dx = pts[1].x - pts[0].x;
      var dy = pts[1].y - pts[0].y;
      return {
        dist: Math.hypot(dx, dy) || 1,
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
      };
    }

    svgEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        var m = getPinchMetrics();
        pinchState = {
          active: true,
          startDist: m.dist,
          startMidX: m.midX,
          startMidY: m.midY,
          startVb: state.viewBox.slice(),
        };
        panState.active = false;
        panState.moved = true;
        hideTooltip();
        return;
      }

      if (activePointers.size === 1) {
        panState = {
          active: true,
          moved: false,
          startX: e.clientX,
          startY: e.clientY,
          startVb: state.viewBox.slice(),
        };
      }
    });

    root.addEventListener('pointermove', function (e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pinchState.active && activePointers.size >= 2) {
        var m = getPinchMetrics();
        var rect = svgEl.getBoundingClientRect();
        var factor = pinchState.startDist / m.dist;
        var vb = pinchState.startVb;
        var rx = (pinchState.startMidX - rect.left) / rect.width;
        var ry = (pinchState.startMidY - rect.top) / rect.height;
        var newW = vb[2] * factor;
        var newH = vb[3] * factor;
        var unitsPerPxPinch = Math.max(newW / rect.width, newH / rect.height);
        var panDx = (m.midX - pinchState.startMidX) * unitsPerPxPinch;
        var panDy = (m.midY - pinchState.startMidY) * unitsPerPxPinch;
        var newX = vb[0] + (vb[2] - newW) * rx - panDx;
        var newY = vb[1] + (vb[3] - newH) * ry - panDy;
        applyViewBox(clampViewBox([newX, newY, newW, newH]));
        return;
      }

      if (!panState.active) return;
      var dx = e.clientX - panState.startX;
      var dy = e.clientY - panState.startY;
      if (!panState.moved && Math.hypot(dx, dy) > 5) {
        panState.moved = true;
        svgEl.classList.add('is-panning');
        hideTooltip();
      }
      if (!panState.moved) return;

      var panRect = svgEl.getBoundingClientRect();
      var unitsPerPx = Math.max(panState.startVb[2] / panRect.width, panState.startVb[3] / panRect.height);
      applyViewBox(
        clampViewBox([
          panState.startVb[0] - dx * unitsPerPx,
          panState.startVb[1] - dy * unitsPerPx,
          panState.startVb[2],
          panState.startVb[3],
        ]),
      );
    });

    function endPointer(e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);

      if (pinchState.active && activePointers.size < 2) {
        pinchState.active = false;
        if (activePointers.size === 1) {
          var remaining = activePointers.values().next().value;
          panState = {
            active: true,
            moved: true,
            startX: remaining.x,
            startY: remaining.y,
            startVb: state.viewBox.slice(),
          };
          return;
        }
      }

      if (activePointers.size === 0) {
        panState.active = false;
        svgEl.classList.remove('is-panning');
        if (panState.moved) {
          setTimeout(function () {
            panState.moved = false;
          }, 0);
        }
      }
    }

    root.addEventListener('pointerup', endPointer);
    root.addEventListener('pointercancel', endPointer);

    svgEl.addEventListener(
      'wheel',
      function (e) {
        e.preventDefault();
        var factor = e.deltaY > 0 ? 1.18 : 0.85;
        zoomBy(factor, e.clientX, e.clientY);
      },
      { passive: false },
    );

    // === BUILD SVG MAP ELEMENTS ===
    var SVG_NS = 'http://www.w3.org/2000/svg';
    var countryElements = {};

    function registerCountryEl(code, el) {
      if (!countryElements[code]) countryElements[code] = [];
      countryElements[code].push(el);
    }

    function buildMap() {
      countriesLayer.innerHTML = '';
      markersLayer.innerHTML = '';
      countryElements = {};

      world.countries.forEach(function (country) {
        if (country.path) {
          var pathEl = document.createElementNS(SVG_NS, 'path');
          pathEl.setAttribute('d', country.path);
          pathEl.setAttribute('class', 'travelmap-country');
          pathEl.setAttribute('data-code', country.code);
          pathEl.setAttribute('tabindex', '0');
          pathEl.setAttribute('role', 'button');
          pathEl.setAttribute('aria-label', countryName(country));
          countriesLayer.appendChild(pathEl);
          registerCountryEl(country.code, pathEl);
        }
        if (country.marker) {
          var circleEl = document.createElementNS(SVG_NS, 'circle');
          circleEl.setAttribute('cx', String(country.marker[0]));
          circleEl.setAttribute('cy', String(country.marker[1]));
          circleEl.setAttribute('r', '3.2');
          circleEl.setAttribute('class', 'travelmap-country-marker');
          circleEl.setAttribute('data-code', country.code);
          circleEl.setAttribute('tabindex', '0');
          circleEl.setAttribute('role', 'button');
          circleEl.setAttribute('aria-label', countryName(country));
          markersLayer.appendChild(circleEl);
          registerCountryEl(country.code, circleEl);
        }
      });

      applyViewBox(state.viewBox);
    }

    function updateMapVisuals() {
      world.countries.forEach(function (country) {
        var els = countryElements[country.code] || [];
        var visit = visitsMap[country.code];
        var status = visit ? visit.status : '';
        var visible = state.includeTerritories || country.un || Boolean(visit);
        els.forEach(function (el) {
          if (status) {
            el.setAttribute('data-status', status);
          } else {
            el.removeAttribute('data-status');
          }
          if (!country.un) {
            el.style.display = visible ? '' : 'none';
          }
        });
      });
    }

    // === TOOLTIP ===
    function showTooltip(code, clientX, clientY) {
      var country = countryByCode[code];
      if (!country || !tooltipEl) return;
      var visit = visitsMap[code];
      var statusText = visit ? t('status' + visit.status.charAt(0).toUpperCase() + visit.status.slice(1)) : t('statusNone');
      var extra = '';
      if (visit && (visit.status === 'visited' || visit.status === 'lived') && visit.visitCount > 1) {
        extra = ' · ' + visit.visitCount + t('visitsSuffix');
      }
      if (visit && visit.lastVisited) {
        extra += ' · ' + visit.lastVisited;
      }

      tooltipEl.innerHTML = '';
      var titleEl = document.createElement('div');
      titleEl.className = 'travelmap-tooltip-title';
      titleEl.textContent = countryCodeToFlag(code) + ' ' + countryName(country);

      var metaEl = document.createElement('div');
      metaEl.className = 'travelmap-tooltip-meta';
      metaEl.textContent = continentName(country.continent) + ' · ' + statusText + extra;

      var hintEl = document.createElement('div');
      hintEl.className = 'travelmap-tooltip-hint';
      hintEl.textContent = state.mode === 'toggle' ? t('tooltipHintQuick') : t('tooltipHintDetails');

      tooltipEl.appendChild(titleEl);
      tooltipEl.appendChild(metaEl);
      tooltipEl.appendChild(hintEl);
      tooltipEl.hidden = false;

      var stageRect = mapStage.getBoundingClientRect();
      var x = clientX - stageRect.left + 14;
      var y = clientY - stageRect.top + 14;
      var tipW = tooltipEl.offsetWidth || 200;
      var tipH = tooltipEl.offsetHeight || 72;
      if (x + tipW > stageRect.width - 10) x = clientX - stageRect.left - tipW - 14;
      if (y + tipH > stageRect.height - 10) y = clientY - stageRect.top - tipH - 14;
      tooltipEl.style.left = Math.max(8, x) + 'px';
      tooltipEl.style.top = Math.max(8, y) + 'px';
    }

    function hideTooltip() {
      if (tooltipEl) tooltipEl.hidden = true;
    }

    svgEl.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || panState.moved || pinchState.active) return;
      var code = e.target && e.target.getAttribute && e.target.getAttribute('data-code');
      if (code) {
        showTooltip(code, e.clientX, e.clientY);
      } else {
        hideTooltip();
      }
    });

    svgEl.addEventListener('pointerleave', hideTooltip);

    // Map click / right-click / keyboard interaction
    function handleCountryAction(code, forceDetails) {
      if (!countryByCode[code]) return;
      if (forceDetails || state.mode === 'details') {
        openCountryDialog(code);
        return;
      }
      quickToggleCountry(code);
    }

    svgEl.addEventListener('click', function (e) {
      if (panState.moved) return;
      var code = e.target && e.target.getAttribute && e.target.getAttribute('data-code');
      if (!code) return;
      handleCountryAction(code, e.shiftKey);
    });

    svgEl.addEventListener('contextmenu', function (e) {
      var code = e.target && e.target.getAttribute && e.target.getAttribute('data-code');
      if (!code) return;
      e.preventDefault();
      var pointerStillDown = activePointers.size > 0;
      activePointers.clear();
      panState.active = false;
      panState.moved = true;
      pinchState.active = false;
      svgEl.classList.remove('is-panning');
      setTimeout(function () {
        panState.moved = false;
      }, 400);
      openCountryDialog(code, { suppressInitialBackdropDismiss: true, waitForRelease: pointerStillDown });
    });

    svgEl.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var code = e.target && e.target.getAttribute && e.target.getAttribute('data-code');
      if (!code) return;
      e.preventDefault();
      handleCountryAction(code, e.shiftKey);
    });

    // === PERSISTENCE ACTIONS ===
    function quickToggleCountry(code) {
      var previous = visitsMap[code] ? Object.assign({}, visitsMap[code]) : null;
      if (previous) {
        delete visitsMap[code];
        renderAll();
        api
          .remove(code, visitsMap)
          .then(function () {
            showToast(countryCodeToFlag(code) + ' ' + countryName(countryByCode[code]) + ' – ' + t('toastRemoved'));
          })
          .catch(function () {
            visitsMap[code] = previous;
            renderAll();
            showToast(t('toastError'), true);
          });
      } else {
        var payload = { status: 'visited', visitCount: 1, firstVisited: null, lastVisited: null, notes: '' };
        visitsMap[code] = Object.assign({ countryCode: code }, payload);
        renderAll();
        api
          .upsert(code, payload, visitsMap)
          .then(function (res) {
            if (res && res.visit) visitsMap[code] = res.visit;
            renderAll();
            showToast(countryCodeToFlag(code) + ' ' + countryName(countryByCode[code]) + ' – ' + t('statusVisited'));
          })
          .catch(function () {
            delete visitsMap[code];
            renderAll();
            showToast(t('toastError'), true);
          });
      }
    }

    function saveCountryFromDialog(code, formValues) {
      var previous = visitsMap[code] ? Object.assign({}, visitsMap[code]) : null;
      if (formValues.status === 'none') {
        delete visitsMap[code];
        renderAll();
        api
          .remove(code, visitsMap)
          .then(function () {
            showToast(t('toastRemoved'));
          })
          .catch(function () {
            if (previous) visitsMap[code] = previous;
            renderAll();
            showToast(t('toastError'), true);
          });
        return;
      }

      var payload = {
        status: formValues.status,
        visitCount: Math.max(1, Math.min(999, parseInt(formValues.visitCount, 10) || 1)),
        firstVisited: formValues.firstVisited || null,
        lastVisited: formValues.lastVisited || null,
        notes: formValues.notes || '',
      };

      visitsMap[code] = Object.assign({ countryCode: code }, payload);
      renderAll();
      api
        .upsert(code, payload, visitsMap)
        .then(function (res) {
          if (res && res.visit) visitsMap[code] = res.visit;
          renderAll();
          showToast(t('toastSaved'));
        })
        .catch(function () {
          if (previous) visitsMap[code] = previous;
          else delete visitsMap[code];
          renderAll();
          showToast(t('toastError'), true);
        });
    }

    // === COUNTRY DETAIL DIALOG ===
    var restoreClosedByTimer = null;
    var releaseCleanup = null;

    function disarmLongPressGuard() {
      clearTimeout(restoreClosedByTimer);
      if (releaseCleanup) {
        releaseCleanup();
        releaseCleanup = null;
      }
      if (countryDialog) {
        countryDialog.setAttribute('closedby', 'any');
      }
    }

    function guardDialogAgainstLongPressRelease(waitForRelease) {
      if (!countryDialog) return;
      disarmLongPressGuard();
      countryDialog.setAttribute('closedby', 'closerequest');

      var scheduleRestore = function () {
        if (releaseCleanup) {
          releaseCleanup();
          releaseCleanup = null;
        }
        clearTimeout(restoreClosedByTimer);
        restoreClosedByTimer = setTimeout(function () {
          countryDialog.setAttribute('closedby', 'any');
        }, 350);
      };

      if (waitForRelease) {
        root.addEventListener('pointerup', scheduleRestore, true);
        root.addEventListener('pointercancel', scheduleRestore, true);
        root.addEventListener('touchend', scheduleRestore, true);
        releaseCleanup = function () {
          root.removeEventListener('pointerup', scheduleRestore, true);
          root.removeEventListener('pointercancel', scheduleRestore, true);
          root.removeEventListener('touchend', scheduleRestore, true);
        };
      } else {
        scheduleRestore();
      }
    }

    function openCountryDialog(code, options) {
      var country = countryByCode[code];
      if (!country || !countryDialog) return;
      state.editingCode = code;

      var titleEl = document.getElementById('travelmap-dialog-title');
      titleEl.textContent = countryCodeToFlag(code) + ' ' + countryName(country);

      var visit = visitsMap[code];
      var status = visit ? visit.status : 'visited';
      var radio = countryForm.querySelector('input[name="status"][value="' + status + '"]');
      if (radio) radio.checked = true;

      document.getElementById('travelmap-input-count').value = visit ? String(visit.visitCount || 1) : '1';
      document.getElementById('travelmap-input-first').value = visit && visit.firstVisited ? visit.firstVisited : '';
      document.getElementById('travelmap-input-last').value = visit && visit.lastVisited ? visit.lastVisited : '';
      document.getElementById('travelmap-input-notes').value = visit && visit.notes ? visit.notes : '';

      updateDialogDetailsVisibility(status);
      if (options && options.suppressInitialBackdropDismiss) {
        guardDialogAgainstLongPressRelease(Boolean(options.waitForRelease));
      } else {
        disarmLongPressGuard();
      }
      countryDialog.showModal();
    }

    function updateDialogDetailsVisibility(status) {
      var fields = document.getElementById('travelmap-visit-details-fields');
      if (!fields) return;
      var disabled = status === 'none' || status === 'wishlist';
      fields.style.opacity = disabled ? '0.45' : '1';
      fields.querySelectorAll('input').forEach(function (inp) {
        inp.disabled = disabled;
      });
    }

    countryForm.addEventListener('change', function (e) {
      if (e.target && e.target.name === 'status') {
        updateDialogDetailsVisibility(e.target.value);
      }
    });

    countryDialog.addEventListener('close', function () {
      disarmLongPressGuard();
      var action = countryDialog.returnValue;
      countryDialog.returnValue = ''; // Reset per Modern Web Guidance
      if (action === 'save' && state.editingCode) {
        var selected = countryForm.querySelector('input[name="status"]:checked');
        saveCountryFromDialog(state.editingCode, {
          status: selected ? selected.value : 'visited',
          visitCount: document.getElementById('travelmap-input-count').value,
          firstVisited: document.getElementById('travelmap-input-first').value.trim(),
          lastVisited: document.getElementById('travelmap-input-last').value.trim(),
          notes: document.getElementById('travelmap-input-notes').value.trim(),
        });
      }
      state.editingCode = null;
    });

    // === CONFIRM RESET DIALOG ===
    confirmDialog.addEventListener('close', function () {
      var action = confirmDialog.returnValue;
      confirmDialog.returnValue = ''; // Reset per Modern Web Guidance
      if (action === 'confirm') {
        var backup = Object.assign({}, visitsMap);
        visitsMap = {};
        renderAll();
        api
          .reset(visitsMap)
          .then(function () {
            showToast(t('toastReset'));
          })
          .catch(function () {
            visitsMap = backup;
            renderAll();
            showToast(t('toastError'), true);
          });
      }
    });

    // === RENDER CONTINENT PILLS & FILTER SELECT ===
    function buildContinentControls() {
      var pillsEl = document.getElementById('travelmap-continent-pills');
      var filterSelect = document.getElementById('travelmap-filter-continent');
      pillsEl.innerHTML = '';
      filterSelect.innerHTML = '';

      var allOpt = document.createElement('option');
      allOpt.value = 'ALL';
      allOpt.textContent = t('allContinents');
      filterSelect.appendChild(allOpt);

      ['WORLD'].concat(CONTINENT_ORDER).forEach(function (cid) {
        if (cid === 'AN' && !state.includeTerritories) return;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'travelmap-pill-btn' + (state.activeContinent === cid ? ' is-active' : '');
        btn.setAttribute('data-continent', cid);
        btn.setAttribute('aria-pressed', String(state.activeContinent === cid));
        btn.textContent = continentName(cid);
        btn.addEventListener('click', function () {
          state.activeContinent = cid;
          pillsEl.querySelectorAll('.travelmap-pill-btn').forEach(function (b) {
            var active = b.getAttribute('data-continent') === cid;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          animateViewBox(world.continents[cid].viewBox.slice());
        });
        pillsEl.appendChild(btn);

        if (cid !== 'WORLD') {
          var opt = document.createElement('option');
          opt.value = cid;
          opt.textContent = continentName(cid);
          filterSelect.appendChild(opt);
        }
      });

      filterSelect.value = state.filterContinent;
    }

    // === RENDER SIDEBAR & STATS ===
    function renderSidebarAndStats() {
      var stats = computeStats(world.countries, visitsMap, state.includeTerritories);

      document.getElementById('travelmap-sidebar-bar').style.width = stats.percent + '%';
      document.getElementById('travelmap-sidebar-percent').textContent = stats.percent.toFixed(stats.percent % 1 === 0 ? 0 : 1) + '%';
      document.getElementById('travelmap-sidebar-count').textContent = String(stats.beenCount);
      document.getElementById('travelmap-sidebar-total').textContent = String(stats.total);

      // Map legend counts
      document.getElementById('travelmap-legend-visited').textContent = String(stats.visitedCount);
      document.getElementById('travelmap-legend-lived').textContent = String(stats.livedCount);
      document.getElementById('travelmap-legend-wishlist').textContent = String(stats.wishlistCount);

      // Sidebar continent mini bars
      var miniList = document.getElementById('travelmap-sidebar-continents');
      miniList.innerHTML = '';
      stats.continents.forEach(function (c) {
        var row = document.createElement('button');
        row.type = 'button';
        row.className = 'travelmap-mini-row';
        row.addEventListener('click', function () {
          switchView('map');
          closeNavOnMobile();
          state.activeContinent = c.id;
          buildContinentControls();
          animateViewBox(world.continents[c.id].viewBox.slice());
        });

        var top = document.createElement('div');
        top.className = 'travelmap-mini-row-top';
        var label = document.createElement('span');
        label.textContent = continentName(c.id);
        var count = document.createElement('span');
        count.className = 'travelmap-mini-row-count';
        count.textContent = c.been + '/' + c.total;
        top.appendChild(label);
        top.appendChild(count);

        var track = document.createElement('div');
        track.className = 'travelmap-bar-track';
        var fill = document.createElement('div');
        fill.className = 'travelmap-bar-fill';
        fill.style.width = c.percent + '%';
        track.appendChild(fill);

        row.appendChild(top);
        row.appendChild(track);
        miniList.appendChild(row);
      });

      // Stats cards
      var cardsEl = document.getElementById('travelmap-stats-cards');
      cardsEl.innerHTML = '';
      var cardDefs = [
        { val: stats.percent + '%', label: t('statWorld'), cls: '', icon: 'earth' },
        { val: String(stats.visitedCount), label: t('statVisited'), cls: 'is-visited', icon: STATUS_ICONS.visited },
        { val: String(stats.livedCount), label: t('statLived'), cls: 'is-lived', icon: STATUS_ICONS.lived },
        { val: String(stats.wishlistCount), label: t('statWishlist'), cls: 'is-wishlist', icon: STATUS_ICONS.wishlist },
        { val: String(stats.totalTrips), label: t('statTrips'), cls: '', icon: 'trips' },
      ];
      cardDefs.forEach(function (cd) {
        var card = document.createElement('div');
        card.className = 'travelmap-stat-card ' + cd.cls;
        card.appendChild(createIcon(cd.icon));
        var val = document.createElement('div');
        val.className = 'travelmap-stat-value';
        val.textContent = cd.val;
        var lbl = document.createElement('div');
        lbl.className = 'travelmap-stat-label';
        lbl.textContent = cd.label;
        card.appendChild(val);
        card.appendChild(lbl);
        cardsEl.appendChild(card);
      });

      // Stats continents breakdown
      var statsContEl = document.getElementById('travelmap-stats-continents');
      statsContEl.innerHTML = '';
      stats.continents.forEach(function (c) {
        var item = document.createElement('div');
        item.className = 'travelmap-stat-continent-row';
        var top = document.createElement('div');
        top.className = 'travelmap-stat-continent-top';
        var name = document.createElement('span');
        name.textContent = continentName(c.id);
        var meta = document.createElement('span');
        meta.textContent = c.been + ' / ' + c.total + ' (' + c.percent + '%)';
        top.appendChild(name);
        top.appendChild(meta);

        var track = document.createElement('div');
        track.className = 'travelmap-stat-bar-track';
        var fill = document.createElement('div');
        fill.className = 'travelmap-stat-bar-fill';
        fill.style.width = c.percent + '%';
        track.appendChild(fill);

        item.appendChild(top);
        item.appendChild(track);
        statsContEl.appendChild(item);
      });
    }

    // === RENDER COUNTRIES LIST ===
    function renderCountriesList() {
      var listEl = document.getElementById('travelmap-countries-list');
      listEl.innerHTML = '';

      var q = state.search.trim().toLowerCase();
      var grouped = {};
      CONTINENT_ORDER.forEach(function (cid) { grouped[cid] = []; });

      world.countries.forEach(function (country) {
        if (!state.includeTerritories && !country.un) return;
        if (state.filterContinent !== 'ALL' && country.continent !== state.filterContinent) return;

        var visit = visitsMap[country.code];
        var st = visit ? visit.status : 'unvisited';
        if (state.filterStatus === 'visited_or_lived' && st !== 'visited' && st !== 'lived') return;
        if (state.filterStatus === 'visited' && st !== 'visited') return;
        if (state.filterStatus === 'lived' && st !== 'lived') return;
        if (state.filterStatus === 'wishlist' && st !== 'wishlist') return;
        if (state.filterStatus === 'unvisited' && st !== 'unvisited') return;

        if (q) {
          var matches =
            country.de.toLowerCase().indexOf(q) !== -1 ||
            country.en.toLowerCase().indexOf(q) !== -1 ||
            country.code.toLowerCase() === q;
          if (!matches) return;
        }

        if (grouped[country.continent]) {
          grouped[country.continent].push(country);
        }
      });

      var totalRendered = 0;
      CONTINENT_ORDER.forEach(function (cid) {
        var items = grouped[cid];
        if (!items || items.length === 0) return;

        items.sort(function (a, b) {
          return countryName(a).localeCompare(countryName(b), lang);
        });

        var groupEl = document.createElement('div');
        groupEl.className = 'travelmap-continent-group';

        var beenInGroup = items.filter(function (c) {
          var v = visitsMap[c.code];
          return v && (v.status === 'visited' || v.status === 'lived');
        }).length;

        var headerEl = document.createElement('h2');
        headerEl.className = 'travelmap-continent-group-header';
        var hTitle = document.createElement('span');
        hTitle.textContent = continentName(cid);
        var hMeta = document.createElement('span');
        hMeta.className = 'travelmap-continent-group-count';
        hMeta.textContent = beenInGroup + ' / ' + items.length;
        headerEl.appendChild(hTitle);
        headerEl.appendChild(hMeta);
        groupEl.appendChild(headerEl);

        var gridEl = document.createElement('div');
        gridEl.className = 'travelmap-continent-group-grid';

        items.forEach(function (country) {
          totalRendered++;
          var visit = visitsMap[country.code];
          var row = document.createElement('div');
          row.className = 'travelmap-country-row';

          var toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.className = 'travelmap-country-toggle';
          toggleBtn.setAttribute('aria-pressed', String(Boolean(visit)));
          toggleBtn.addEventListener('click', function () {
            quickToggleCountry(country.code);
          });

          var box = document.createElement('span');
          box.className = 'travelmap-check-box';
          if (visit) {
            box.setAttribute('data-status', visit.status);
            box.appendChild(createIcon(STATUS_ICONS[visit.status] || 'check'));
          }

          var flag = document.createElement('span');
          flag.className = 'travelmap-flag';
          flag.textContent = countryCodeToFlag(country.code);

          var nameWrap = document.createElement('span');
          nameWrap.className = 'travelmap-country-name-wrap';
          var nameSpan = document.createElement('span');
          nameSpan.className = 'travelmap-country-name';
          nameSpan.textContent = countryName(country);
          nameWrap.appendChild(nameSpan);

          var subParts = [];
          if (!country.un) subParts.push(t('territoryTag'));
          if (visit) {
            subParts.push(t('status' + visit.status.charAt(0).toUpperCase() + visit.status.slice(1)));
            if (visit.visitCount > 1) subParts.push(visit.visitCount + '×');
            if (visit.lastVisited) subParts.push(visit.lastVisited);
            if (visit.notes) subParts.push(t('noteTag'));
          }
          if (subParts.length > 0) {
            var sub = document.createElement('span');
            sub.className = 'travelmap-country-sub';
            sub.textContent = subParts.join(' · ');
            nameWrap.appendChild(sub);
          }

          toggleBtn.appendChild(box);
          toggleBtn.appendChild(flag);
          toggleBtn.appendChild(nameWrap);

          var editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'travelmap-icon-btn travelmap-row-edit-btn';
          editBtn.title = t('editBtn');
          editBtn.setAttribute('aria-label', t('editBtn') + ': ' + countryName(country));
          editBtn.appendChild(createIcon('edit'));
          editBtn.addEventListener('click', function () {
            openCountryDialog(country.code);
          });

          row.appendChild(toggleBtn);
          row.appendChild(editBtn);
          gridEl.appendChild(row);
        });

        groupEl.appendChild(gridEl);
        listEl.appendChild(groupEl);
      });

      if (totalRendered === 0) {
        var empty = document.createElement('div');
        empty.className = 'travelmap-empty-state';
        empty.textContent = t('emptySearch');
        listEl.appendChild(empty);
      }
    }

    function renderAll() {
      updateMapVisuals();
      renderSidebarAndStats();
      if (state.view === 'countries') {
        renderCountriesList();
      }
    }

    // === EXPORT MAP (SVG / PNG) & JSON ===
    function escapeXml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    // Theme colors may be color-mix() expressions, so flatten them to plain rgb() for exported files
    function resolveColor(name, fallback) {
      var probe = document.createElement('span');
      probe.style.color = 'var(' + name + ')';
      rootEl.appendChild(probe);
      var ctx = document.createElement('canvas').getContext('2d');
      ctx.fillStyle = fallback;
      ctx.fillStyle = getComputedStyle(probe).color;
      rootEl.removeChild(probe);
      ctx.fillRect(0, 0, 1, 1);
      var px = ctx.getImageData(0, 0, 1, 1).data;
      return 'rgb(' + px[0] + ',' + px[1] + ',' + px[2] + ')';
    }

    function buildExportSvgString() {
      var ocean = resolveColor('--travelmap-ocean', '#ffffff');
      var land = resolveColor('--travelmap-land', '#dbdbdb');
      var stroke = resolveColor('--travelmap-stroke', '#ffffff');
      var visited = resolveColor('--travelmap-visited', '#00679e');
      var lived = resolveColor('--travelmap-lived', '#099f05');
      var wishlist = resolveColor('--travelmap-wishlist', '#bf7900');
      var textCol = resolveColor('--travelmap-text', '#222222');
      var stats = computeStats(world.countries, visitsMap, state.includeTerritories);

      var colorFor = function (code) {
        var v = visitsMap[code];
        if (!v) return land;
        if (v.status === 'visited') return visited;
        if (v.status === 'lived') return lived;
        if (v.status === 'wishlist') return wishlist;
        return land;
      };

      var titleText = escapeXml(
        t('mapTitlePrefix') + ' — ' + stats.beenCount + ' / ' + stats.total + ' ' + t('countriesWord') + ' (' + stats.percent + '%)',
      );

      var parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 580" width="2000" height="1160">',
        '<rect x="0" y="0" width="1000" height="580" fill="' + ocean + '"/>',
        '<g transform="translate(0, 44)">',
      ];
      world.countries.forEach(function (c) {
        if (!state.includeTerritories && !c.un && !visitsMap[c.code]) return;
        var fill = colorFor(c.code);
        if (c.path) {
          parts.push('<path d="' + c.path + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.55" stroke-linejoin="round"/>');
        }
        if (c.marker) {
          parts.push('<circle cx="' + c.marker[0] + '" cy="' + c.marker[1] + '" r="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.6"/>');
        }
      });
      parts.push('</g>');
      parts.push(
        '<text x="24" y="34" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="20" font-weight="700" fill="' +
          textCol +
          '">' +
          titleText +
          '</text>',
      );
      parts.push('</svg>');
      return parts.join('');
    }

    function downloadBlob(blob, filename) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    function exportSvg() {
      var svgStr = buildExportSvgString();
      downloadBlob(new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' }), 'travelmap-world-map.svg');
      showToast(t('toastExported'));
    }

    function exportPng() {
      var svgStr = buildExportSvgString();
      var svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(svgBlob);
      var img = new Image();
      img.onload = function () {
        var canvas = document.createElement('canvas');
        canvas.width = 2000;
        canvas.height = 1160;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 2000, 1160);
        URL.revokeObjectURL(url);
        canvas.toBlob(function (pngBlob) {
          if (pngBlob) {
            downloadBlob(pngBlob, 'travelmap-world-map.png');
            showToast(t('toastExported'));
          }
        }, 'image/png');
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        showToast(t('toastError'), true);
      };
      img.src = url;
    }

    function exportJson() {
      var payload = {
        app: 'travelmap',
        version: '1.0.0',
        exportedAt: new Date().toISOString(),
        visits: Object.values(visitsMap),
      };
      var dateStr = new Date().toISOString().slice(0, 10);
      downloadBlob(
        new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }),
        'travelmap-backup-' + dateStr + '.json',
      );
      showToast(t('toastExported'));
    }

    // === COLLAPSIBLE NAVIGATION ===
    // Same breakpoint as Nextcloud's own app navigation
    var mobileQuery = root.matchMedia('(max-width: 1023px)');
    var navToggle = document.getElementById('travelmap-nav-toggle');

    function setNavOpen(open) {
      rootEl.classList.toggle('is-nav-closed', !open);
      navToggle.setAttribute('aria-expanded', String(open));
    }

    function closeNavOnMobile() {
      if (!mobileQuery.matches || rootEl.classList.contains('is-nav-closed')) return;
      setNavOpen(false);
      navToggle.focus();
    }

    navToggle.addEventListener('click', function () {
      setNavOpen(rootEl.classList.contains('is-nav-closed'));
    });
    document.getElementById('travelmap-nav-scrim').addEventListener('click', closeNavOnMobile);
    document.getElementById('travelmap-sidebar').addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNavOnMobile();
    });
    mobileQuery.addEventListener('change', function (e) {
      setNavOpen(!e.matches);
    });
    setNavOpen(!mobileQuery.matches);

    // === VIEW SWITCHING & EVENT LISTENERS ===
    function switchView(viewName) {
      state.view = viewName;
      rootEl.querySelectorAll('.travelmap-nav-btn').forEach(function (btn) {
        var active = btn.getAttribute('data-view') === viewName;
        btn.classList.toggle('is-active', active);
        if (active) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });
      ['map', 'countries', 'stats'].forEach(function (v) {
        var sec = document.getElementById('travelmap-view-' + v);
        if (sec) sec.hidden = v !== viewName;
      });
      if (viewName === 'countries') {
        renderCountriesList();
      }
    }

    rootEl.querySelectorAll('.travelmap-nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.getAttribute('data-view'));
        closeNavOnMobile();
      });
    });

    rootEl.querySelectorAll('.travelmap-mode-switch .travelmap-pill-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-mode');
        rootEl.querySelectorAll('.travelmap-mode-switch .travelmap-pill-btn').forEach(function (b) {
          var active = b.getAttribute('data-mode') === state.mode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      });
    });

    document.getElementById('travelmap-zoom-in').addEventListener('click', function () { zoomBy(0.75); });
    document.getElementById('travelmap-zoom-out').addEventListener('click', function () { zoomBy(1.33); });
    document.getElementById('travelmap-zoom-reset').addEventListener('click', function () {
      state.activeContinent = 'WORLD';
      buildContinentControls();
      animateViewBox(world.continents.WORLD.viewBox.slice());
    });

    document.getElementById('travelmap-export-svg').addEventListener('click', exportSvg);
    document.getElementById('travelmap-export-png').addEventListener('click', exportPng);
    document.getElementById('travelmap-export-json').addEventListener('click', exportJson);

    var territoriesCheckbox = document.getElementById('travelmap-include-territories');
    territoriesCheckbox.checked = state.includeTerritories;
    territoriesCheckbox.addEventListener('change', function (e) {
      var prev = state.includeTerritories;
      state.includeTerritories = Boolean(e.target.checked);
      if (!state.includeTerritories && state.activeContinent === 'AN') {
        state.activeContinent = 'WORLD';
        animateViewBox(world.continents.WORLD.viewBox.slice());
      }
      buildContinentControls();
      renderAll();
      api.saveSettings({ includeTerritories: state.includeTerritories }).catch(function () {
        state.includeTerritories = prev;
        territoriesCheckbox.checked = prev;
        buildContinentControls();
        renderAll();
        showToast(t('toastError'), true);
      });
    });

    searchInput.addEventListener('input', function (e) {
      state.search = e.target.value;
      renderCountriesList();
    });

    document.getElementById('travelmap-filter-continent').addEventListener('change', function (e) {
      state.filterContinent = e.target.value;
      renderCountriesList();
    });

    document.getElementById('travelmap-filter-status').addEventListener('change', function (e) {
      state.filterStatus = e.target.value;
      renderCountriesList();
    });

    document.getElementById('travelmap-import-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = parseImportPayload(String(reader.result || ''));
          if (parsed.length === 0) {
            showToast(t('toastImportInvalid'), true);
            return;
          }
          api
            .importVisits(parsed, visitsMap)
            .then(function (res) {
              if (res && Array.isArray(res.visits)) {
                visitsMap = {};
                res.visits.forEach(function (v) {
                  visitsMap[v.countryCode] = v;
                });
              }
              renderAll();
              showToast(t('toastImported') + ' (' + parsed.length + ')');
            })
            .catch(function () {
              showToast(t('toastError'), true);
            });
        } catch (err) {
          showToast(t('toastImportInvalid'), true);
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('travelmap-reset-all').addEventListener('click', function () {
      confirmDialog.showModal();
    });

    // Initial render
    buildMap();
    buildContinentControls();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
