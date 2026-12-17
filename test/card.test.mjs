import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const {
  STRINGS,
  LANGUAGES,
  computeFreezerModel,
  analyzeTemperatureExcursions,
  analyzeDoorOpenings,
  detectFreezerDeviceEntities,
  freezerArtSvg,
  ringGaugeSvg,
  FreezerCard,
  FreezerMiniCard,
  FreezerCardEditor,
  FreezerMiniCardEditor,
} = load();

const MIN = 60000;
const DAY = 86400000;
const NOW = Date.UTC(2026, 1, 18, 12, 0, 0);
const st = (state, attrs = {}, ageMs = 0) => ({
  state: String(state),
  attributes: attrs,
  last_updated: new Date(NOW - ageMs).toISOString(),
  last_changed: new Date(NOW - ageMs).toISOString(),
});
const hassOf = (states = {}, extra = {}) => ({
  states,
  language: "en",
  locale: { language: "en" },
  config: { currency: "€" },
  themes: { darkMode: false },
  ...extra,
});
const plain = (v) => JSON.parse(JSON.stringify(v));
const placeholders = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test("all 22 languages are present with identical keys and placeholders", () => {
  const langs = LANGUAGES.map(([code]) => code);
  assert.equal(langs.length, 22);
  const enKeys = Object.keys(STRINGS.en).sort();
  for (const code of langs) {
    assert.ok(STRINGS[code], `missing language ${code}`);
    assert.deepEqual(Object.keys(STRINGS[code]).sort(), enKeys, `key mismatch in ${code}`);
    for (const k of enKeys) {
      assert.deepEqual(placeholders(STRINGS[code][k]), placeholders(STRINGS.en[k]), `placeholder mismatch in ${code}.${k}`);
    }
  }
});

test("tracks excursion incidents, durations, peak temp and door openings from history", () => {
  const tempRows = [
    { s: "-18.5", lu: Math.floor((NOW - 10 * DAY) / 1000) },
    { s: "-12.2", lu: Math.floor((NOW - 10 * DAY + 10 * MIN) / 1000) },
    { s: "-9.4", lu: Math.floor((NOW - 10 * DAY + 35 * MIN) / 1000) },
    { s: "-17.2", lu: Math.floor((NOW - 10 * DAY + 55 * MIN) / 1000) },
    { s: "-14.0", lu: Math.floor((NOW - 2 * DAY) / 1000) },
    { s: "-16.5", lu: Math.floor((NOW - 2 * DAY + 20 * MIN) / 1000) },
  ];
  const doorRows = [
    { s: "on", lu: Math.floor((NOW - 3 * 3600000) / 1000) },
    { s: "off", lu: Math.floor((NOW - 3 * 3600000 + 20000) / 1000) },
    { s: "on", lu: Math.floor((NOW - 3600000) / 1000) },
    { s: "off", lu: Math.floor((NOW - 3600000 + 15000) / 1000) },
  ];

  const exc = analyzeTemperatureExcursions(tempRows, -15, -10, NOW);
  assert.equal(exc.incidents.length, 2);
  assert.equal(exc.longestMin, 45);
  assert.equal(exc.totalMin, 65);
  assert.equal(exc.peakTemp, -9.4);
  assert.equal(exc.incidents[1].critical, true);

  const doorStats = analyzeDoorOpenings(doorRows, NOW);
  assert.equal(doorStats.openingsToday, 2);
  assert.equal(doorStats.openings30d, 2);

  const model = computeFreezerModel(
    hassOf({ "sensor.f_temp": st(-18.2), "binary_sensor.f_door": st("off") }),
    { temperature: "sensor.f_temp", door: "binary_sensor.f_door" },
    { "sensor.f_temp": tempRows, "binary_sensor.f_door": doorRows },
    NOW,
  );
  assert.equal(model.status, "ok");
  assert.equal(model.excursionCount, 2);
  assert.equal(model.openingsToday, 2);
});

test("flags open door, open-too-long warning and critical temperature", () => {
  const openModel = computeFreezerModel(
    hassOf({ "sensor.t": st(-18), "binary_sensor.d": st("on", {}, 30000) }),
    { temperature: "sensor.t", door: "binary_sensor.d", door_alert_sec: 120 },
    null,
    NOW,
  );
  assert.equal(openModel.status, "open");

  const overdueModel = computeFreezerModel(
    hassOf({ "sensor.t": st(-18), "binary_sensor.d": st("on", {}, 180000) }),
    { temperature: "sensor.t", door: "binary_sensor.d", door_alert_sec: 120 },
    null,
    NOW,
  );
  assert.equal(overdueModel.status, "warn");
  assert.equal(overdueModel.doorOverdue, true);

  const critModel = computeFreezerModel(
    hassOf({ "sensor.t": st(-8.5) }),
    { temperature: "sensor.t" },
    null,
    NOW,
  );
  assert.equal(critModel.status, "crit");
});

test("detects device entities, renders upright/chest SVG, mini zoom and editors", () => {
  const hass = hassOf(
    {
      "sensor.freezer_temp": st(-18, { device_class: "temperature" }),
      "binary_sensor.freezer_door": st("on", { device_class: "door" }, 15000),
      "sensor.freezer_power": st(45, { device_class: "power" }),
    },
    {
      entities: {
        "sensor.freezer_temp": { entity_id: "sensor.freezer_temp", device_id: "dev1" },
        "binary_sensor.freezer_door": { entity_id: "binary_sensor.freezer_door", device_id: "dev1" },
        "sensor.freezer_power": { entity_id: "sensor.freezer_power", device_id: "dev1" },
      },
    },
  );
  assert.deepEqual(plain(detectFreezerDeviceEntities(hass, "dev1")), {
    temperature: "sensor.freezer_temp",
    door: "binary_sensor.freezer_door",
    power: "sensor.freezer_power",
  });

  for (const freezer_type of ["upright", "chest"]) {
    const m = computeFreezerModel(hass, { temperature: "sensor.freezer_temp", door: "binary_sensor.freezer_door", freezer_type }, null, NOW);
    const svg = freezerArtSvg(m);
    assert.match(svg, /^<svg class="art-svg"/);
    assert.match(svg, /fz-mist/);
  }
  assert.match(ringGaugeSvg(90), /stroke-dasharray="/);

  const mini = new FreezerMiniCard();
  mini.setConfig({ temperature: "sensor.freezer_temp", door: "binary_sensor.freezer_door" });
  mini.hass = hass;
  mini._handleAct({ getAttribute: (k) => (k === "data-act" ? "zoom" : null) });
  assert.match(mini.shadowRoot.innerHTML, /class="popup"/);

  const ed = new FreezerCardEditor();
  ed.setConfig({ name: "Garage freezer", freezer_type: "upright", warning_temp: -14 });
  assert.deepEqual(plain(ed._unflatten(ed._flatten(ed._config))), { name: "Garage freezer", warning_temp: -14 });
  assert.equal(FreezerMiniCardEditor.defaults().zoom, true);
});
