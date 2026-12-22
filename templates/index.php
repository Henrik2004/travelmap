<?php
/** @var array $_ */
/** @var \OCP\IL10N $l */
?>
<div id="travelmap-app" class="travelmap-app">
    <div id="travelmap-sidebar" class="travelmap-sidebar">
        <nav class="travelmap-nav" aria-label="Travel Map">
            <ul class="travelmap-nav-list">
                <li>
                    <button type="button" class="travelmap-nav-btn is-active" data-view="map" aria-current="page">
                        <span class="travelmap-icon" data-icon="map" aria-hidden="true"></span>
                        <span class="travelmap-nav-label" data-i18n="navMap">Weltkarte</span>
                    </button>
                </li>
                <li>
                    <button type="button" class="travelmap-nav-btn" data-view="countries">
                        <span class="travelmap-icon" data-icon="list" aria-hidden="true"></span>
                        <span class="travelmap-nav-label" data-i18n="navCountries">Länderliste</span>
                    </button>
                </li>
                <li>
                    <button type="button" class="travelmap-nav-btn" data-view="stats">
                        <span class="travelmap-icon" data-icon="stats" aria-hidden="true"></span>
                        <span class="travelmap-nav-label" data-i18n="navStats">Statistiken</span>
                    </button>
                </li>
            </ul>
        </nav>

        <div class="travelmap-sidebar-section">
            <h2 class="travelmap-section-title" data-i18n="continents">Kontinente</h2>
            <div id="travelmap-sidebar-continents" class="travelmap-continent-mini-list"></div>
        </div>

        <div class="travelmap-sidebar-footer">
            <div class="travelmap-score" id="travelmap-sidebar-score">
                <span class="travelmap-icon" data-icon="earth" aria-hidden="true"></span>
                <div class="travelmap-score-body">
                    <div class="travelmap-score-top">
                        <span><span id="travelmap-sidebar-count">0</span> / <span id="travelmap-sidebar-total">195</span> <span data-i18n="countriesWord">Länder</span></span>
                        <span id="travelmap-sidebar-percent" class="travelmap-score-pct">0%</span>
                    </div>
                    <div class="travelmap-bar-track"><div class="travelmap-bar-fill" id="travelmap-sidebar-bar"></div></div>
                </div>
            </div>
            <label class="travelmap-toggle-row">
                <input type="checkbox" role="switch" class="travelmap-switch" id="travelmap-include-territories" />
                <span data-i18n="includeTerritories">Territorien einbeziehen</span>
            </label>
        </div>
    </div>

    <div id="travelmap-nav-scrim" class="travelmap-nav-scrim"></div>
    <button type="button" id="travelmap-nav-toggle" class="travelmap-icon-btn travelmap-nav-toggle" aria-controls="travelmap-sidebar" aria-expanded="true" data-i18n-label="toggleNav" aria-label="Navigation umschalten"><span class="travelmap-icon" data-icon="menu" aria-hidden="true"></span></button>

    <div id="travelmap-main" class="travelmap-main">
        <!-- MAP VIEW -->
        <section id="travelmap-view-map" class="travelmap-view is-active" aria-labelledby="travelmap-map-heading">
            <h1 id="travelmap-map-heading" class="travelmap-sr-only" data-i18n="navMap">Weltkarte</h1>

            <div class="travelmap-toolbar">
                <div class="travelmap-continent-pills" id="travelmap-continent-pills" role="region" tabindex="0" data-i18n-label="chooseContinent" aria-label="Kontinent wählen"></div>

                <div class="travelmap-toolbar-actions">
                    <div class="travelmap-mode-switch" role="group" data-i18n-label="clickMode" aria-label="Klickmodus">
                        <button type="button" class="travelmap-pill-btn is-active" id="travelmap-mode-toggle" data-mode="toggle" aria-pressed="true"><span data-i18n="modeQuick">Schnell-Klick</span></button>
                        <button type="button" class="travelmap-pill-btn" id="travelmap-mode-details" data-mode="details" aria-pressed="false"><span data-i18n="modeDetails">Details</span></button>
                    </div>
                    <button type="button" class="travelmap-tertiary-btn" id="travelmap-export-png"><span class="travelmap-icon" data-icon="download" aria-hidden="true"></span><span data-i18n="exportPng">PNG</span></button>
                    <button type="button" class="travelmap-tertiary-btn" id="travelmap-export-svg"><span class="travelmap-icon" data-icon="download" aria-hidden="true"></span><span data-i18n="exportSvg">SVG</span></button>
                </div>
            </div>

            <div class="travelmap-map-stage" id="travelmap-map-stage">
                <svg id="travelmap-world-svg" class="travelmap-world-svg" viewBox="0 0 1000 520" role="img" data-i18n-label="mapLabel" aria-label="Interaktive Weltkarte">
                    <rect class="travelmap-ocean" x="-500" y="-500" width="2000" height="1600" />
                    <g id="travelmap-map-countries"></g>
                    <g id="travelmap-map-markers"></g>
                </svg>

                <div class="travelmap-map-controls" role="group" data-i18n-label="mapZoom" aria-label="Karten-Zoom">
                    <button type="button" class="travelmap-icon-btn" id="travelmap-zoom-in" data-i18n-label="zoomIn" aria-label="Vergrößern" title="Vergrößern"><span class="travelmap-icon" data-icon="plus" aria-hidden="true"></span></button>
                    <button type="button" class="travelmap-icon-btn" id="travelmap-zoom-out" data-i18n-label="zoomOut" aria-label="Verkleinern" title="Verkleinern"><span class="travelmap-icon" data-icon="minus" aria-hidden="true"></span></button>
                    <button type="button" class="travelmap-icon-btn" id="travelmap-zoom-reset" data-i18n-label="zoomReset" aria-label="Ansicht zurücksetzen" title="Ansicht zurücksetzen"><span class="travelmap-icon" data-icon="reset" aria-hidden="true"></span></button>
                </div>

                <div class="travelmap-map-legend" id="travelmap-map-legend">
                    <span class="travelmap-legend-item"><span class="travelmap-dot travelmap-dot-visited"></span><span data-i18n="statusVisited">Besucht</span> <strong id="travelmap-legend-visited">0</strong></span>
                    <span class="travelmap-legend-item"><span class="travelmap-dot travelmap-dot-lived"></span><span data-i18n="statusLived">Gelebt</span> <strong id="travelmap-legend-lived">0</strong></span>
                    <span class="travelmap-legend-item"><span class="travelmap-dot travelmap-dot-wishlist"></span><span data-i18n="statusWishlist">Wunschliste</span> <strong id="travelmap-legend-wishlist">0</strong></span>
                </div>

                <div id="travelmap-map-tooltip" class="travelmap-tooltip" hidden aria-hidden="true"></div>
            </div>
        </section>

        <!-- COUNTRIES LIST VIEW -->
        <section id="travelmap-view-countries" class="travelmap-view" hidden aria-labelledby="travelmap-countries-heading">
            <div class="travelmap-view-header">
                <h1 id="travelmap-countries-heading" data-i18n="navCountries">Länderliste</h1>
                <div class="travelmap-filters">
                    <label class="travelmap-search-wrap">
                        <span class="travelmap-sr-only" data-i18n="searchPlaceholder">Land suchen</span>
                        <span class="travelmap-icon" data-icon="search" aria-hidden="true"></span>
                        <input type="search" id="travelmap-search-input" class="travelmap-search-input" placeholder="Land suchen…" />
                    </label>
                    <span class="travelmap-select-wrap"><select id="travelmap-filter-continent" class="travelmap-select" data-i18n-label="filterContinent" aria-label="Kontinent filtern"></select><span class="travelmap-icon" data-icon="chevron" aria-hidden="true"></span></span>
                    <span class="travelmap-select-wrap"><select id="travelmap-filter-status" class="travelmap-select" data-i18n-label="filterStatus" aria-label="Status filtern">
                        <option value="all" data-i18n="filterAll">Alle Länder</option>
                        <option value="visited_or_lived" data-i18n="filterBeen">Besucht &amp; Gelebt</option>
                        <option value="visited" data-i18n="statusVisited">Besucht</option>
                        <option value="lived" data-i18n="statusLived">Gelebt</option>
                        <option value="wishlist" data-i18n="statusWishlist">Wunschliste</option>
                        <option value="unvisited" data-i18n="filterUnvisited">Noch nicht besucht</option>
                    </select><span class="travelmap-icon" data-icon="chevron" aria-hidden="true"></span></span>
                </div>
            </div>
            <div id="travelmap-countries-list" class="travelmap-countries-list"></div>
        </section>

        <!-- STATISTICS VIEW -->
        <section id="travelmap-view-stats" class="travelmap-view" hidden aria-labelledby="travelmap-stats-heading">
            <div class="travelmap-view-header">
                <h1 id="travelmap-stats-heading" data-i18n="navStats">Statistiken</h1>
            </div>

            <div class="travelmap-stats-grid" id="travelmap-stats-cards"></div>

            <div class="travelmap-stats-panel">
                <h2 data-i18n="continentBreakdown">Fortschritt nach Kontinent</h2>
                <div id="travelmap-stats-continents" class="travelmap-stats-continents"></div>
            </div>

            <div class="travelmap-stats-panel">
                <h2 data-i18n="backupTitle">Import, Export &amp; Datensicherung</h2>
                <p class="travelmap-muted" data-i18n="backupHint">Exportiere deine besuchten Länder als JSON-Backup oder importiere eine vorhandene Datei.</p>
                <div class="travelmap-backup-actions">
                    <button type="button" class="travelmap-action-btn" id="travelmap-export-json"><span class="travelmap-icon" data-icon="download" aria-hidden="true"></span><span data-i18n="exportJson">JSON exportieren</span></button>
                    <label class="travelmap-action-btn travelmap-file-label">
                        <span class="travelmap-icon" data-icon="upload" aria-hidden="true"></span>
                        <span data-i18n="importJson">JSON importieren</span>
                        <input type="file" id="travelmap-import-file" class="travelmap-sr-only" accept="application/json,.json" />
                    </label>
                    <button type="button" class="travelmap-danger-btn" id="travelmap-reset-all"><span class="travelmap-icon" data-icon="trash" aria-hidden="true"></span><span data-i18n="resetAll">Alle Daten zurücksetzen</span></button>
                </div>
            </div>
        </section>
    </div>

    <!-- Country Detail Modal Dialog (native <dialog> with closedby="any" + fallback) -->
    <dialog id="travelmap-country-dialog" class="travelmap-dialog" closedby="any" aria-labelledby="travelmap-dialog-title">
        <form id="travelmap-country-form" method="dialog" class="travelmap-dialog-form">
            <header class="travelmap-dialog-header">
                <h1 id="travelmap-dialog-title" class="travelmap-dialog-title"></h1>
                <button type="submit" value="cancel" formnovalidate class="travelmap-icon-btn travelmap-dialog-close" data-i18n-label="close" aria-label="Schließen"><span class="travelmap-icon" data-icon="close" aria-hidden="true"></span></button>
            </header>

            <div class="travelmap-dialog-body">
                <fieldset class="travelmap-status-fieldset">
                    <legend data-i18n="fieldStatus">Status</legend>
                    <div class="travelmap-status-grid">
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="visited" />
                            <span class="travelmap-status-chip travelmap-chip-visited"><span class="travelmap-icon" data-icon="check" aria-hidden="true"></span><span data-i18n="statusVisited">Besucht</span></span>
                        </label>
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="lived" />
                            <span class="travelmap-status-chip travelmap-chip-lived"><span class="travelmap-icon" data-icon="home" aria-hidden="true"></span><span data-i18n="statusLived">Gelebt</span></span>
                        </label>
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="wishlist" />
                            <span class="travelmap-status-chip travelmap-chip-wishlist"><span class="travelmap-icon" data-icon="star" aria-hidden="true"></span><span data-i18n="statusWishlist">Wunschliste</span></span>
                        </label>
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="none" />
                            <span class="travelmap-status-chip travelmap-chip-none"><span class="travelmap-icon" data-icon="none" aria-hidden="true"></span><span data-i18n="statusNone">Nicht besucht</span></span>
                        </label>
                    </div>
                </fieldset>

                <div class="travelmap-form-row" id="travelmap-visit-details-fields">
                    <div class="travelmap-field">
                        <label for="travelmap-input-count" data-i18n="fieldVisitCount">Anzahl Besuche</label>
                        <input type="number" id="travelmap-input-count" name="visitCount" min="1" max="999" value="1" />
                    </div>
                    <div class="travelmap-field">
                        <label for="travelmap-input-first" data-i18n="fieldFirstVisited">Erster Besuch (Jahr/Datum)</label>
                        <input type="text" id="travelmap-input-first" name="firstVisited" placeholder="z.B. 2019 oder 2019-07-14" pattern="\d{4}(-\d{2}(-\d{2})?)?" />
                    </div>
                    <div class="travelmap-field">
                        <label for="travelmap-input-last" data-i18n="fieldLastVisited">Letzter Besuch (Jahr/Datum)</label>
                        <input type="text" id="travelmap-input-last" name="lastVisited" placeholder="z.B. 2025 oder 2025-08-20" pattern="\d{4}(-\d{2}(-\d{2})?)?" />
                    </div>
                </div>

                <div class="travelmap-field">
                    <label for="travelmap-input-notes" data-i18n="fieldNotes">Notizen &amp; besuchte Orte</label>
                    <textarea id="travelmap-input-notes" name="notes" rows="4" maxlength="2000" placeholder="Städte, Highlights, Erinnerungen…"></textarea>
                </div>
            </div>

            <footer class="travelmap-dialog-footer">
                <button type="submit" value="cancel" formnovalidate class="travelmap-action-btn" data-i18n="cancel">Abbrechen</button>
                <button type="submit" value="save" class="travelmap-primary-btn" autofocus data-i18n="save">Speichern</button>
            </footer>
        </form>
    </dialog>

    <!-- Confirm Reset Modal Dialog -->
    <dialog id="travelmap-confirm-dialog" class="travelmap-dialog travelmap-dialog-sm" closedby="any" aria-labelledby="travelmap-confirm-title">
        <form method="dialog" class="travelmap-dialog-form">
            <header class="travelmap-dialog-header">
                <h1 id="travelmap-confirm-title" class="travelmap-dialog-title" data-i18n="resetConfirmTitle">Alle Daten löschen?</h1>
                <button type="submit" value="cancel" formnovalidate class="travelmap-icon-btn travelmap-dialog-close" data-i18n-label="close" aria-label="Schließen"><span class="travelmap-icon" data-icon="close" aria-hidden="true"></span></button>
            </header>
            <div class="travelmap-dialog-body">
                <p id="travelmap-confirm-message" data-i18n="resetConfirmText">Möchtest du wirklich alle gespeicherten Länder, Besuche und Notizen unwiderruflich löschen?</p>
            </div>
            <footer class="travelmap-dialog-footer">
                <button type="submit" value="cancel" class="travelmap-action-btn" autofocus data-i18n="cancel">Abbrechen</button>
                <button type="submit" value="confirm" class="travelmap-danger-btn" data-i18n="confirmDelete">Endgültig löschen</button>
            </footer>
        </form>
    </dialog>

    <div id="travelmap-toast" class="travelmap-toast" role="status" aria-live="polite" hidden></div>
</div>
