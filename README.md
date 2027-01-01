# ha-freezer-card

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-freezer-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-freezer-card/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-freezer-card/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-freezer-card/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-freezer-card/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-freezer-card/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-freezer-card)](https://github.com/juju35/ha-freezer-card/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-freezer-card/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/images/icon.svg" alt="Freezer & Fridge Card" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-freezer-card">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

Illustrated Lovelace cards for Home Assistant **freezers and refrigerators**: monitor temperature, track daily and 30-day door openings, measure the duration and peak temperature of warm excursions, and inspect a 30-day incident timeline.

The cards work **autonomously** from Home Assistant history — give them a `temperature` sensor (and optionally a `door` contact sensor and smart-plug `power`), and they extract every excursion above `warning_temp`, measure incident durations, count door openings and build the 30-day incident strip automatically.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-freezer-card&category=plugin)

| Card | Type | What it shows |
|---|---|---|
| [Freezer](#freezer) | `custom:freezer-card` | Illustrated upright freezer, chest freezer or fridge header, temperature, door openings, excursion count & longest duration, peak temp, 30-day strip and recent incidents. |
| [Freezer mini](#freezer-mini) | `custom:freezer-mini-card` | Two lines with a circular thermal safety ring, temperature readout, excursion count, daily openings and zoom to the full card. |

| Freezer Card | Freezer Mini Card |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card.png" alt="freezer card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card.png" alt="freezer mini card" width="380"><br><img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card-zoom.png" alt="freezer mini card expanded" width="400"> |

## Features

- Two cards: **Freezer** (`custom:freezer-card`) and **Freezer mini** (`custom:freezer-mini-card`), the mini card opening the full card in place
- **Illustrated 90 px header**, set in a pantry (preserves, flour, crates of vegetables): upright freezer, chest freezer or refrigerator (`freezer_type: upright | chest | fridge`) with digital temperature display, frost sparkles, ajar/tilted door and animated cold mist wisps while the door is open; follows Home Assistant's light and dark themes (`illustration_theme` forces day or night), and tapping the scene opens Home Assistant's `more-info` dialog
- **Door-opening tracking**: counts openings today and over 30 days, shows live open duration, and raises a **Door left open** warning after `door_alert_sec` (`120 s` by default)
- **Temperature excursion analytics**: scans 30 days of temperature history for episodes above `warning_temp` (`-15 °C`) and `critical_temp` (`-10 °C`), reporting total excursion time, longest duration and peak temperature
- **30-day incident strip & log**: dot-matrix timeline coloring warning and critical excursion days plus a recent incident list (date, duration, peak °C)
- Visual editor for both cards with device entity auto-detection, compact mode (`compact: true` or `freezer-mini-card`), 22 languages (see [Translations](#translations)), single bundle with no external dependency

## Supported integrations

The cards work with any standard Home Assistant temperature, door contact and smart-plug sensors:

| Integration | What the cards use |
|---|---|
| [Sensor](https://www.home-assistant.io/integrations/sensor/) (built in) | Freezer `temperature` probe (°C) and optional smart-plug `power` (W) |
| [Binary sensor](https://www.home-assistant.io/integrations/binary_sensor/) (built in) | Optional `door` contact sensor (`on` = open) for live open alerts and daily opening counts |
| [History](https://www.home-assistant.io/integrations/history/) / [Recorder](https://www.home-assistant.io/integrations/recorder/) (built in) | 30-day history (`history/history_during_period`) of `temperature` and `door` for excursion durations, peak temperatures and the 30-day incident strip |

## Prerequisites

Home Assistant 2024.8 or later, a freezer `temperature` sensor (plus an optional `door` binary sensor), and the built-in [Recorder](https://www.home-assistant.io/integrations/recorder/) / [History](https://www.home-assistant.io/integrations/history/) integration for 30-day excursion and opening analytics.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-freezer-card&category=plugin)

Then click **Install**, and reload your browser when the Marketplace asks you to.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-freezer-card` — Type: **Dashboard**
3. Open **Freezer & Fridge Card** and click **Install**
4. Clear your browser cache and refresh

The Marketplace registers `/local/community/ha-freezer-card/freezer-card.js` for you.

### Manual

1. Download `freezer-card.js` and the `freezer-card.i18n.*.js` translation files from the [latest release](https://github.com/juju35/ha-freezer-card/releases/latest)
2. Copy them all to `/config/www/` (without the translation files, the cards show in English)
3. Go to **Settings → Dashboards → Resources** → Add resource:
   - URL: `/local/freezer-card.js`
   - Type: **JavaScript Module**
4. Clear your browser cache and refresh
<!-- ha-marketplace:exclude-end -->

## Configuration

Every option is available in the visual editor, including device entity auto-detection. The mini card exposes the same options because its zoom view opens the full card.

```yaml
# Minimal
type: custom:freezer-card
name: Freezer
temperature: sensor.freezer_temp
```

```yaml
# Full example (chest freezer with door contact and smart plug)
type: custom:freezer-card
name: Chest freezer
freezer_type: chest
temperature: sensor.freezer_temp
door: binary_sensor.freezer_door
power: sensor.freezer_power
target_temp: -18
warning_temp: -15
critical_temp: -10
door_alert_sec: 120
```

```yaml
# Fridge example (positive temperature defaults: target 4 °C, warning 7 °C, critical 10 °C)
type: custom:freezer-card
name: Kitchen fridge
freezer_type: fridge
temperature: sensor.fridge_temp
door: binary_sensor.fridge_door
```

### Freezer

| Option | Default | Description |
|---|---|---|
| `name` | `"Freezer"` / `"Fridge"` | Both: card title |
| `temperature` | — | Both: temperature `sensor` (°C) |
| `door` | — | Both: optional door `binary_sensor` (`on` = open) |
| `power` | — | Both: optional smart-plug power `sensor` (W) |
| `freezer_type` | `upright` | Both: `upright`, `chest`, or `fridge` illustration style |
| `target_temp` | `-18` (`4` for `fridge`) | Both: target setpoint (°C) |
| `warning_temp` | `-15` (`7` for `fridge`) | Both: excursion warning threshold (°C) |
| `critical_temp` | `-10` (`10` for `fridge`) | Both: critical food-safety threshold (°C) |
| `door_alert_sec` | `120` | Both: seconds before an open door triggers a warning |
| `icon` | Snowflake | Both: custom MDI icon (e.g. `mdi:fridge-industrial`) |
| `show_history` | `true` | Both: show the 30-day incident dot-strip timeline |
| `animations` | `true` | Both: animate escaping cold mist when door is open or in excursion. `false` stops everything that moves in this card, its transitions too |
| `compact` | `false` | Full card: hide the 30-day strip and recent incident list |
| `illustration_theme` | `auto` | Both: `auto` (follow Home Assistant's theme), `day` or `night` |
| `language` | Home Assistant's | Both: override the card language (22 languages) |

### Freezer mini

`custom:freezer-mini-card` accepts all options above plus:

| Option | Default | Description |
|---|---|---|
| `zoom` | `true` | Show the expand button in the top right to open the full card in place |

## Screenshots

### Animations

| State | Light | Dark |
|---|---|---|
| Door open — kitchen worktop with steaming kettle, twinkling frost sparkles, cold underflow, evaporator fan and escaping mist | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/door-open.gif" alt="door open animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/door-open-dark.gif" alt="door open animation, dark" width="400"> |
| Fridge door open — illuminated shelves, crisper drawer, cascading cool air, frost sparkles and escaping mist | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/fridge-open.gif" alt="fridge door open animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/fridge-open-dark.gif" alt="fridge door open animation, dark" width="400"> |

### Freezer

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card.png" alt="freezer card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-dark.png" alt="freezer card, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-open.png" alt="freezer card door open" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-open-dark.png" alt="freezer card door open, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-crit.png" alt="freezer card critical" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-crit-dark.png" alt="freezer card critical, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-fridge.png" alt="fridge card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-fridge-dark.png" alt="fridge card, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-narrow.png" alt="narrow card" width="240"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/card-narrow-dark.png" alt="narrow card, dark" width="240"> |

### Freezer mini

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card.png" alt="mini card" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card-dark.png" alt="mini card, dark" width="380"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card-zoom.png" alt="mini card expanded" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-freezer-card/main/screenshots/mini-card-zoom-dark.png" alt="mini card expanded, dark" width="400"> |

## How it works

- **Excursion detection**: scans 30 days of `temperature` history (`history/history_during_period`, cached 5 minutes) for contiguous episodes above `warning_temp`. Each episode records start time, duration (up to now if ongoing) and peak temperature, marking critical days whenever `peakTemp ≥ critical_temp`.
- **Door activity**: counts rising edges (`off` → `on`) over the last 30 days and today, and computes how long the door has stayed open using its latest change timestamp.
- **More-info**: tapping the illustrated freezer, header badge or temperature tile opens Home Assistant's `more-info` dialog for the freezer entity.

## Development

```bash
npm install
npm run build        # bundles src/ into dist/freezer-card.js (+ one translation file per language)
npm run check        # builds and checks the card (run in CI)
npm test             # unit tests (node --test)
npm run screenshots  # renders the cards (and GIF animations, needs ffmpeg) with mock data into screenshots/
```

The source is split into ES modules under `src/` (entry `src/index.js`); `npm run build` assembles them (`scripts/bundle.mjs`) into the single file the Marketplace serves.

`dist/` is not committed: `npm run build` creates it locally, CI builds it on every push, and the release workflow attaches the built files to the release, which is where the Marketplace installs it from. The screenshots are rendered by the **Screenshots** workflow on pull requests and committed to the pull request's branch as `juju35-screenshots[bot]`: do not edit or commit them by hand.

### Releasing

1. Bump `version` in `package.json` (and `package-lock.json`, with `npm install`)
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-freezer-card/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it builds the card, creates the tag and the GitHub release with the changelog sections as notes, and attaches `freezer-card.js` and its translation files

## Translations

The cards auto-detect the language from your Home Assistant settings: the full locale when translated (`sr-Latn`), otherwise its base language (`fr-FR` → `fr`, `pt-BR` → `pt`, European Portuguese), otherwise English. Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (European; also used for `pt-BR`) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

To force a specific language:

```yaml
type: custom:freezer-card
temperature: sensor.freezer_temp
language: fr
```

Contributions for additional languages are welcome!

## Credits

Icons from [Material Design Icons](https://pictogrammers.com/library/mdi/).

## License

[MIT](https://github.com/juju35/ha-freezer-card/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
