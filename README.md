# ha-freezer-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-freezer-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-freezer-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-freezer-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-freezer-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-freezer-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-freezer-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-freezer-card)](https://github.com/juju35/ha-freezer-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-freezer-card/blob/main/LICENSE)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/images/icon.svg" alt="Freezer Card" width="120"></p>

Illustrated Lovelace cards for Home Assistant **freezers**: monitor freezer temperature, track door openings, measure the duration and peak temperature of warm excursions, and inspect a 30-day incident log.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-freezer-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Freezer](#freezer) | `custom:freezer-card` | Illustrated upright or chest freezer header, temperature, door openings, excursion count & longest duration, peak temp, 30-day incident strip and recent incidents. |
| [Freezer mini](#freezer-mini) | `custom:freezer-mini-card` | Compact temperature safety ring, incident count, daily openings and zoom to the full card. |

| Freezer Card | Freezer Mini Card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card.png" alt="freezer card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card.png" alt="freezer mini card" width="380"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card-zoom.png" alt="freezer mini card expanded" width="400"> |

## Features

- Two cards: **Freezer** (`custom:freezer-card`) and **Freezer mini** (`custom:freezer-mini-card`) with in-place zoom
- **Temperature excursion analytics**: scans 30 days of Home Assistant history to detect episodes above `warning_temp` (`-15 °C`) and `critical_temp` (`-10 °C`), recording duration, total excursion time and peak temperature
- **Door-opening tracking**: counts openings today and over 30 days, shows live open duration and alerts when left open past `door_alert_sec` (`120 s`)
- **Illustrated 90 px header**: upright or chest freezer (`freezer_type: upright | chest`) with digital temperature display and animated cold mist when the door is open, adapting to day and night themes
- **Visual editor with device auto-detection**, compact mode, 22 languages, zero external dependencies

## Configuration

```yaml
type: custom:freezer-card
name: Freezer
temperature: sensor.freezer_temp
door: binary_sensor.freezer_door
power: sensor.freezer_power
freezer_type: upright
```

## Screenshots

| Door open (light / dark) | Critical (light / dark) | Narrow |
|---|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-open.png" alt="card open" width="300"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-open-dark.png" alt="card open dark" width="300"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-crit.png" alt="card crit" width="300"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-crit-dark.png" alt="card crit dark" width="300"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-narrow.png" alt="card narrow" width="220"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-narrow-dark.png" alt="card narrow dark" width="220"> |

| Dark card & mini | Door open animation |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-dark.png" alt="card dark" width="340"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card-dark.png" alt="mini card dark" width="340"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card zoom dark" width="340"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/door-open.gif" alt="door open animation" width="340"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/door-open-dark.gif" alt="door open animation dark" width="340"> |

<!-- ha-marketplace:exclude-start -->
## Installation

1. Open **Settings → Marketplace → Add from link**
2. Add `https://github.com/juju35/ha-freezer-card` — Type: **Dashboard**
3. Open **Freezer Card** and click **Install**
<!-- ha-marketplace:exclude-end -->

## License

MIT — see [LICENSE](LICENSE).
