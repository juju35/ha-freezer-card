# Changelog

## 1.3.1 - 2027-01-01

### Fixes
- **`animations: false`** stops everything that moves in the card: its transitions too, and what still moved outside the illustrated header. Its states and its buttons stay.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.3.0 - 2026-12-22

### Features
- The illustrated header moves from a kitchen to a pantry: shelves of preserves, flour and apples, crates of carrots and potatoes. The three appliances keep their drawing, states and animations, as do the meltwater puddle and the steaming teapot.
- The pantry fades in right of the text, so a long title stays readable.
- The status pill takes its own line under the subtitle when it would cover the pantry.

## 1.2.0 - 2026-12-19

### Features

- Illustrated header kitchen extended across the card: worktop with base units, storage jars and a steaming kettle; a critical (warm) freezer now leaves a meltwater puddle with falling drips.
- Header animations loop seamlessly over 4 s (negative delays, periods dividing 4 s); README GIFs now cover the full loop.

## 1.1.1 - 2026-12-18

### Fixes

- Update displayed card name and descriptions (`Freezer & Fridge Card`, `Freezer & Fridge Mini Card`) in `window.customCards`, `hacs.json`, `package.json`, and `README.md` while keeping existing custom element tags and bundle filename for backwards compatibility.

## 1.1.0 - 2026-12-18

### Features

- Add `fridge` (`freezer_type: fridge`) support for normal refrigerators with positive temperature defaults (`target_temp: 4`, `warning_temp: 7`, `critical_temp: 10`), `mdi:fridge` badge icon, and generalized mini-card thermal safety ring calculation.
- Add refrigerator SVG illustration inspired by `ha-smart-appliance-card` (two-compartment split door, twin brushed steel handles, frost sparkles, and open-door shelves with fresh produce crisper drawer).
- Enhance animations across both freezers and fridges: frosted gleam shimmer, open-door cascading cool air and light bar pulse, compressor cooling micro-hum when power > 10 W, OLED alert ring during excursions, badge pulse, and `no-anim` disabling when `animations: false`.
- Widen visual editor temperature limits (`target_temp` up to `15 °C`, `warning_temp` up to `20 °C`, `critical_temp` up to `25 °C`) and auto-switch default thresholds when toggling between freezer and fridge styles.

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
