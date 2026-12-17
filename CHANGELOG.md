# Changelog

## 1.0.1 - 2026-12-17

### Fixes

- Replace the README header icon with the official tinted MDI badge (`mdi:fridge`) matching the card family.
- Document all animated freezer door and alarm states under **Screenshots -> Animations** in `README.md`.

## 1.0.0 - 2026-12-17

### Features

- First release: the **Freezer Card** (`custom:freezer-card`) and **Freezer Mini Card** (`custom:freezer-mini-card`)
- Illustrated 90 px upright or chest freezer header with frost crystals, digital temperature readout, animated escaping cold mist when the door is open, and day/night theme adaptation
- Temperature excursion analytics from 30-day Home Assistant history: counts excursion episodes above warning/critical thresholds, measures excursion duration, tracks peak temperature and lists recent incidents
- Door-opening tracking: daily and 30-day opening counts, live open-door indicator and open-too-long warning
- 30-day incident dot-strip timeline and smart-plug compressor power monitoring
- Visual editor for both cards with device auto-detection, compact mode, 22 languages, zero external runtime dependencies
