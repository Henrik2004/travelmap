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
                        <span class="travelmap-nav-label" data-i18n="navMap">World Map</span>
                    </button>
                </li>
                <li>
                    <button type="button" class="travelmap-nav-btn" data-view="countries">
                        <span class="travelmap-icon" data-icon="list" aria-hidden="true"></span>
                        <span class="travelmap-nav-label" data-i18n="navCountries">Countries</span>
                    </button>
                </li>
                <li>
                    <button type="button" class="travelmap-nav-btn" data-view="stats">
                        <span class="travelmap-icon" data-icon="stats" aria-hidden="true"></span>
                        <span class="travelmap-nav-label" data-i18n="navStats">Statistics</span>
                    </button>
                </li>
            </ul>
        </nav>

        <div class="travelmap-sidebar-section">
            <h2 class="travelmap-section-title" data-i18n="continents">Continents</h2>
            <div id="travelmap-sidebar-continents" class="travelmap-continent-mini-list"></div>
        </div>

        <div class="travelmap-sidebar-footer">
            <div class="travelmap-score" id="travelmap-sidebar-score">
                <span class="travelmap-icon" data-icon="earth" aria-hidden="true"></span>
                <div class="travelmap-score-body">
                    <div class="travelmap-score-top">
                        <span><span id="travelmap-sidebar-count">0</span> / <span id="travelmap-sidebar-total">195</span> <span data-i18n="countriesWord">countries</span></span>
                        <span id="travelmap-sidebar-percent" class="travelmap-score-pct">0%</span>
                    </div>
                    <div class="travelmap-bar-track"><div class="travelmap-bar-fill" id="travelmap-sidebar-bar"></div></div>
                </div>
            </div>
            <label class="travelmap-toggle-row">
                <input type="checkbox" role="switch" class="travelmap-switch" id="travelmap-include-territories" />
                <span data-i18n="includeTerritories">Include territories</span>
            </label>
        </div>
    </div>

    <div id="travelmap-nav-scrim" class="travelmap-nav-scrim"></div>
    <button type="button" id="travelmap-nav-toggle" class="travelmap-icon-btn travelmap-nav-toggle" aria-controls="travelmap-sidebar" aria-expanded="true" data-i18n-label="toggleNav" aria-label="Toggle navigation"><span class="travelmap-icon" data-icon="menu" aria-hidden="true"></span></button>

    <div id="travelmap-main" class="travelmap-main">
        <!-- MAP VIEW -->
        <section id="travelmap-view-map" class="travelmap-view is-active" aria-labelledby="travelmap-map-heading">
            <h1 id="travelmap-map-heading" class="travelmap-sr-only" data-i18n="navMap">World Map</h1>

            <div class="travelmap-toolbar">
                <div class="travelmap-continent-pills" id="travelmap-continent-pills" role="region" tabindex="0" data-i18n-label="chooseContinent" aria-label="Choose continent"></div>

                <div class="travelmap-toolbar-actions">
                    <div class="travelmap-mode-switch" role="group" data-i18n-label="clickMode" aria-label="Click mode">
                        <button type="button" class="travelmap-pill-btn is-active" id="travelmap-mode-toggle" data-mode="toggle" aria-pressed="true"><span data-i18n="modeQuick">Quick Click</span></button>
                        <button type="button" class="travelmap-pill-btn" id="travelmap-mode-details" data-mode="details" aria-pressed="false"><span data-i18n="modeDetails">Details</span></button>
                    </div>
                    <button type="button" class="travelmap-tertiary-btn" id="travelmap-export-png"><span class="travelmap-icon" data-icon="download" aria-hidden="true"></span><span data-i18n="exportPng">PNG</span></button>
                    <button type="button" class="travelmap-tertiary-btn" id="travelmap-export-svg"><span class="travelmap-icon" data-icon="download" aria-hidden="true"></span><span data-i18n="exportSvg">SVG</span></button>
                </div>
            </div>

            <div class="travelmap-map-stage" id="travelmap-map-stage">
                <svg id="travelmap-world-svg" class="travelmap-world-svg" viewBox="0 0 1000 520" role="img" data-i18n-label="mapLabel" aria-label="Interactive world map">
                    <rect class="travelmap-ocean" x="-500" y="-500" width="2000" height="1600" />
                    <g id="travelmap-map-countries"></g>
                    <g id="travelmap-map-markers"></g>
                </svg>

                <div class="travelmap-map-controls" role="group" data-i18n-label="mapZoom" aria-label="Map zoom">
                    <button type="button" class="travelmap-icon-btn" id="travelmap-zoom-in" data-i18n-label="zoomIn" aria-label="Zoom in" title="Zoom in"><span class="travelmap-icon" data-icon="plus" aria-hidden="true"></span></button>
                    <button type="button" class="travelmap-icon-btn" id="travelmap-zoom-out" data-i18n-label="zoomOut" aria-label="Zoom out" title="Zoom out"><span class="travelmap-icon" data-icon="minus" aria-hidden="true"></span></button>
                    <button type="button" class="travelmap-icon-btn" id="travelmap-zoom-reset" data-i18n-label="zoomReset" aria-label="Reset view" title="Reset view"><span class="travelmap-icon" data-icon="reset" aria-hidden="true"></span></button>
                </div>

                <div class="travelmap-map-legend" id="travelmap-map-legend">
                    <span class="travelmap-legend-item"><span class="travelmap-dot travelmap-dot-visited"></span><span data-i18n="statusVisited">Visited</span> <strong id="travelmap-legend-visited">0</strong></span>
                    <span class="travelmap-legend-item"><span class="travelmap-dot travelmap-dot-lived"></span><span data-i18n="statusLived">Lived</span> <strong id="travelmap-legend-lived">0</strong></span>
                    <span class="travelmap-legend-item"><span class="travelmap-dot travelmap-dot-wishlist"></span><span data-i18n="statusWishlist">Wishlist</span> <strong id="travelmap-legend-wishlist">0</strong></span>
                </div>

                <div id="travelmap-map-tooltip" class="travelmap-tooltip" hidden aria-hidden="true"></div>
            </div>
        </section>

        <!-- COUNTRIES LIST VIEW -->
        <section id="travelmap-view-countries" class="travelmap-view" hidden aria-labelledby="travelmap-countries-heading">
            <div class="travelmap-view-header">
                <h1 id="travelmap-countries-heading" data-i18n="navCountries">Countries</h1>
                <div class="travelmap-filters">
                    <label class="travelmap-search-wrap">
                        <span class="travelmap-sr-only" data-i18n="searchPlaceholder">Search country…</span>
                        <span class="travelmap-icon" data-icon="search" aria-hidden="true"></span>
                        <input type="search" id="travelmap-search-input" class="travelmap-search-input" data-i18n-placeholder="searchPlaceholder" placeholder="Search country…" />
                    </label>
                    <span class="travelmap-select-wrap"><select id="travelmap-filter-continent" class="travelmap-select" data-i18n-label="filterContinent" aria-label="Filter by continent"></select><span class="travelmap-icon" data-icon="chevron" aria-hidden="true"></span></span>
                    <span class="travelmap-select-wrap"><select id="travelmap-filter-status" class="travelmap-select" data-i18n-label="filterStatus" aria-label="Filter by status">
                        <option value="all" data-i18n="filterAll">All countries</option>
                        <option value="visited_or_lived" data-i18n="filterBeen">Visited &amp; Lived</option>
                        <option value="visited" data-i18n="statusVisited">Visited</option>
                        <option value="lived" data-i18n="statusLived">Lived</option>
                        <option value="wishlist" data-i18n="statusWishlist">Wishlist</option>
                        <option value="unvisited" data-i18n="filterUnvisited">Not yet visited</option>
                    </select><span class="travelmap-icon" data-icon="chevron" aria-hidden="true"></span></span>
                </div>
            </div>
            <div id="travelmap-countries-list" class="travelmap-countries-list"></div>
        </section>

        <!-- STATISTICS VIEW -->
        <section id="travelmap-view-stats" class="travelmap-view" hidden aria-labelledby="travelmap-stats-heading">
            <div class="travelmap-view-header">
                <h1 id="travelmap-stats-heading" data-i18n="navStats">Statistics</h1>
            </div>

            <div class="travelmap-stats-grid" id="travelmap-stats-cards"></div>

            <div class="travelmap-stats-panel">
                <h2 data-i18n="continentBreakdown">Progress by Continent</h2>
                <div id="travelmap-stats-continents" class="travelmap-stats-continents"></div>
            </div>

            <div class="travelmap-stats-panel">
                <h2 data-i18n="backupTitle">Import, Export &amp; Backup</h2>
                <p class="travelmap-muted" data-i18n="backupHint">Export your visited countries as a JSON backup or import an existing file.</p>
                <div class="travelmap-backup-actions">
                    <button type="button" class="travelmap-action-btn" id="travelmap-export-json"><span class="travelmap-icon" data-icon="download" aria-hidden="true"></span><span data-i18n="exportJson">Export JSON</span></button>
                    <label class="travelmap-action-btn travelmap-file-label">
                        <span class="travelmap-icon" data-icon="upload" aria-hidden="true"></span>
                        <span data-i18n="importJson">Import JSON</span>
                        <input type="file" id="travelmap-import-file" class="travelmap-sr-only" accept="application/json,.json" />
                    </label>
                    <button type="button" class="travelmap-danger-btn" id="travelmap-reset-all"><span class="travelmap-icon" data-icon="trash" aria-hidden="true"></span><span data-i18n="resetAll">Reset all data</span></button>
                </div>
            </div>
        </section>
    </div>

    <!-- Country Detail Modal Dialog (native <dialog> with closedby="any" + fallback) -->
    <dialog id="travelmap-country-dialog" class="travelmap-dialog" closedby="any" aria-labelledby="travelmap-dialog-title">
        <form id="travelmap-country-form" method="dialog" class="travelmap-dialog-form">
            <header class="travelmap-dialog-header">
                <h1 id="travelmap-dialog-title" class="travelmap-dialog-title"></h1>
                <button type="submit" value="cancel" formnovalidate class="travelmap-icon-btn travelmap-dialog-close" data-i18n-label="close" aria-label="Close"><span class="travelmap-icon" data-icon="close" aria-hidden="true"></span></button>
            </header>

            <div class="travelmap-dialog-body">
                <fieldset class="travelmap-status-fieldset">
                    <legend data-i18n="fieldStatus">Status</legend>
                    <div class="travelmap-status-grid">
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="visited" />
                            <span class="travelmap-status-chip travelmap-chip-visited"><span class="travelmap-icon" data-icon="check" aria-hidden="true"></span><span data-i18n="statusVisited">Visited</span></span>
                        </label>
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="lived" />
                            <span class="travelmap-status-chip travelmap-chip-lived"><span class="travelmap-icon" data-icon="home" aria-hidden="true"></span><span data-i18n="statusLived">Lived</span></span>
                        </label>
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="wishlist" />
                            <span class="travelmap-status-chip travelmap-chip-wishlist"><span class="travelmap-icon" data-icon="star" aria-hidden="true"></span><span data-i18n="statusWishlist">Wishlist</span></span>
                        </label>
                        <label class="travelmap-status-option">
                            <input type="radio" name="status" value="none" />
                            <span class="travelmap-status-chip travelmap-chip-none"><span class="travelmap-icon" data-icon="none" aria-hidden="true"></span><span data-i18n="statusNone">Not visited</span></span>
                        </label>
                    </div>
                </fieldset>

                <div class="travelmap-form-row" id="travelmap-visit-details-fields">
                    <div class="travelmap-field">
                        <label for="travelmap-input-count" data-i18n="fieldVisitCount">Number of visits</label>
                        <input type="number" id="travelmap-input-count" name="visitCount" min="1" max="999" value="1" />
                    </div>
                    <div class="travelmap-field">
                        <label for="travelmap-input-first" data-i18n="fieldFirstVisited">First visit (year/date)</label>
                        <input type="text" id="travelmap-input-first" name="firstVisited" data-i18n-placeholder="placeholderFirstVisited" placeholder="e.g. 2019 or 2019-07-14" pattern="\d{4}(-\d{2}(-\d{2})?)?" />
                    </div>
                    <div class="travelmap-field">
                        <label for="travelmap-input-last" data-i18n="fieldLastVisited">Last visit (year/date)</label>
                        <input type="text" id="travelmap-input-last" name="lastVisited" data-i18n-placeholder="placeholderLastVisited" placeholder="e.g. 2025 or 2025-08-20" pattern="\d{4}(-\d{2}(-\d{2})?)?" />
                    </div>
                </div>

                <div class="travelmap-field">
                    <label for="travelmap-input-notes" data-i18n="fieldNotes">Notes &amp; places visited</label>
                    <textarea id="travelmap-input-notes" name="notes" rows="4" maxlength="2000" data-i18n-placeholder="placeholderNotes" placeholder="Cities, highlights, memories…"></textarea>
                </div>
            </div>

            <footer class="travelmap-dialog-footer">
                <button type="submit" value="cancel" formnovalidate class="travelmap-action-btn" data-i18n="cancel">Cancel</button>
                <button type="submit" value="save" class="travelmap-primary-btn" autofocus data-i18n="save">Save</button>
            </footer>
        </form>
    </dialog>

    <!-- Confirm Reset Modal Dialog -->
    <dialog id="travelmap-confirm-dialog" class="travelmap-dialog travelmap-dialog-sm" closedby="any" aria-labelledby="travelmap-confirm-title">
        <form method="dialog" class="travelmap-dialog-form">
            <header class="travelmap-dialog-header">
                <h1 id="travelmap-confirm-title" class="travelmap-dialog-title" data-i18n="resetConfirmTitle">Delete all data?</h1>
                <button type="submit" value="cancel" formnovalidate class="travelmap-icon-btn travelmap-dialog-close" data-i18n-label="close" aria-label="Close"><span class="travelmap-icon" data-icon="close" aria-hidden="true"></span></button>
            </header>
            <div class="travelmap-dialog-body">
                <p id="travelmap-confirm-message" data-i18n="resetConfirmText">Do you really want to permanently delete all saved countries, visits, and notes?</p>
            </div>
            <footer class="travelmap-dialog-footer">
                <button type="submit" value="cancel" class="travelmap-action-btn" autofocus data-i18n="cancel">Cancel</button>
                <button type="submit" value="confirm" class="travelmap-danger-btn" data-i18n="confirmDelete">Delete permanently</button>
            </footer>
        </form>
    </dialog>

    <div id="travelmap-toast" class="travelmap-toast" role="status" aria-live="polite" hidden></div>
</div>
