// Deterministic mock states for README screenshots.
export const NOW = Date.UTC(2026, 1, 18, 12, 0, 0);
const st = (state, attrs = {}, ageMs = 0) => ({
  state: String(state),
  attributes: attrs,
  last_updated: new Date(NOW - ageMs).toISOString(),
  last_changed: new Date(NOW - ageMs).toISOString(),
});

export const states = {
  "sensor.freezer_temp": st(-18.6, { unit_of_measurement: "°C", device_class: "temperature" }),
  "binary_sensor.freezer_door": st("off", { device_class: "door" }),
  "sensor.freezer_power": st(48, { unit_of_measurement: "W", device_class: "power" }),
  "sensor.freezer_temp_warn": st(-13.8, { unit_of_measurement: "°C", device_class: "temperature" }),
  "binary_sensor.freezer_door_open": st("on", { device_class: "door" }, 45000),
  "sensor.freezer_temp_crit": st(-8.2, { unit_of_measurement: "°C", device_class: "temperature" }),
  "sensor.fridge_temp": st(4.2, { unit_of_measurement: "°C", device_class: "temperature" }),
  "binary_sensor.fridge_door": st("off", { device_class: "door" }),
  "sensor.fridge_power": st(32, { unit_of_measurement: "W", device_class: "power" }),
};

export const baseConfig = {
  name: "Freezer",
  temperature: "sensor.freezer_temp",
  door: "binary_sensor.freezer_door",
  power: "sensor.freezer_power",
};

export const openConfig = {
  name: "Chest freezer",
  freezer_type: "chest",
  temperature: "sensor.freezer_temp_warn",
  door: "binary_sensor.freezer_door_open",
};

export const critConfig = {
  name: "Freezer",
  temperature: "sensor.freezer_temp_crit",
  door: "binary_sensor.freezer_door_open",
};

export const fridgeConfig = {
  name: "Fridge",
  freezer_type: "fridge",
  temperature: "sensor.fridge_temp",
  door: "binary_sensor.fridge_door",
  power: "sensor.fridge_power",
};

export const fridgeOpenConfig = {
  name: "Fridge",
  freezer_type: "fridge",
  temperature: "sensor.fridge_temp",
  door: "binary_sensor.freezer_door_open",
  power: "sensor.fridge_power",
};

export const history = () => {
  const DAY = 86400000;
  const MIN = 60000;
  return {
    "sensor.freezer_temp": [
      { s: "-18.4", lu: Math.floor((NOW - 20 * DAY) / 1000) },
      { s: "-12.6", lu: Math.floor((NOW - 14 * DAY) / 1000) },
      { s: "-17.8", lu: Math.floor((NOW - 14 * DAY + 35 * MIN) / 1000) },
      { s: "-14.1", lu: Math.floor((NOW - 5 * DAY) / 1000) },
      { s: "-18.2", lu: Math.floor((NOW - 5 * DAY + 22 * MIN) / 1000) },
    ],
    "sensor.freezer_temp_warn": [
      { s: "-18.0", lu: Math.floor((NOW - 8 * DAY) / 1000) },
      { s: "-13.8", lu: Math.floor((NOW - 25 * MIN) / 1000) },
    ],
    "sensor.freezer_temp_crit": [
      { s: "-18.0", lu: Math.floor((NOW - 2 * DAY) / 1000) },
      { s: "-8.2", lu: Math.floor((NOW - 55 * MIN) / 1000) },
    ],
    "binary_sensor.freezer_door": [
      { s: "on", lu: Math.floor((NOW - 3 * 3600000) / 1000) },
      { s: "off", lu: Math.floor((NOW - 3 * 3600000 + 25000) / 1000) },
      { s: "on", lu: Math.floor((NOW - 3600000) / 1000) },
      { s: "off", lu: Math.floor((NOW - 3600000 + 18000) / 1000) },
    ],
    "binary_sensor.freezer_door_open": [
      { s: "on", lu: Math.floor((NOW - 45000) / 1000) },
    ],
    "sensor.fridge_temp": [
      { s: "4.0", lu: Math.floor((NOW - 16 * DAY) / 1000) },
      { s: "8.4", lu: Math.floor((NOW - 6 * DAY) / 1000) },
      { s: "4.1", lu: Math.floor((NOW - 6 * DAY + 20 * MIN) / 1000) },
    ],
    "binary_sensor.fridge_door": [
      { s: "on", lu: Math.floor((NOW - 4 * 3600000) / 1000) },
      { s: "off", lu: Math.floor((NOW - 4 * 3600000 + 20000) / 1000) },
      { s: "on", lu: Math.floor((NOW - 2 * 3600000) / 1000) },
      { s: "off", lu: Math.floor((NOW - 2 * 3600000 + 15000) / 1000) },
      { s: "on", lu: Math.floor((NOW - 1800000) / 1000) },
      { s: "off", lu: Math.floor((NOW - 1800000 + 12000) / 1000) },
    ],
  };
};
