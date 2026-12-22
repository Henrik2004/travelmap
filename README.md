# Travel Map for Nextcloud

[![CI](https://github.com/Henrik2004/travelmap/actions/workflows/ci.yml/badge.svg)](https://github.com/Henrik2004/travelmap/actions/workflows/ci.yml)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue)](LICENSE)

Keep track of the countries you have visited, on your own Nextcloud.

![World map with visited countries](docs/screenshots/map.png)

- **Interactive world map** with zoom, pan and continent views
- **195 UN member and observer states**, plus popular territories
- **Visited, lived or wishlist**, with visit count, dates and notes for each country
- **Statistics** for the world and each continent
- **Export** as PNG or SVG, backup and import as JSON
- **Private**: map data is bundled, nothing is loaded from other servers
- Follows your Nextcloud theme, including dark mode; English and German

| Countries | Statistics | Dark mode |
| --- | --- | --- |
| ![Country list](docs/screenshots/countries.png) | ![Statistics](docs/screenshots/statistics.png) | ![Dark mode](docs/screenshots/dark.png) |

## Installation

Requires Nextcloud 33 to 35 and PHP 8.2 or newer.

Download `travelmap.tar.gz` from the [latest release](https://github.com/Henrik2004/travelmap/releases/latest), then extract and enable it:

```bash
tar -xzf travelmap.tar.gz -C /var/www/nextcloud/custom_apps/
chown -R www-data:www-data /var/www/nextcloud/custom_apps/travelmap
sudo -u www-data php /var/www/nextcloud/occ app:enable travelmap
```

With Docker:

```bash
docker exec -i <container> tar -xzf - -C /var/www/html/custom_apps/ < travelmap.tar.gz
docker exec <container> chown -R www-data:www-data /var/www/html/custom_apps/travelmap
docker exec -u www-data <container> php occ app:enable travelmap
```

To update, extract the new version the same way and run `occ upgrade`.

## Usage

Click a country to mark it as visited, click again to remove it. Right-click it, or switch to **Details**, to set the status, dates and notes. Backups are under **Statistics**.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security problems as described in [SECURITY.md](SECURITY.md).

## License

[AGPL-3.0-or-later](LICENSE). Map data comes from [Natural Earth](https://www.naturalearthdata.com/) (public domain), icons from [Material Design Icons](https://pictogrammers.com/library/mdi/) ([Apache-2.0](LICENSES/Apache-2.0.txt)).

This is a community project and not affiliated with Nextcloud GmbH.
