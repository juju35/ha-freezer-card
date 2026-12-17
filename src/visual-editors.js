// ---------------------------------------------------------------------------
// Visual editors (ha-form) with device entity auto-detection
// ---------------------------------------------------------------------------
import { LANGUAGES } from "./core.js";
import {
  DEFAULT_CRITICAL_TEMP,
  DEFAULT_DOOR_ALERT_SEC,
  DEFAULT_TARGET_TEMP,
  DEFAULT_WARNING_TEMP,
  detectFreezerDeviceEntities,
} from "./freezer-math.js";
import { lang, t } from "./helpers.js";

export class FreezerEditorBase extends HTMLElement {
  static defaults() {
    return {
      freezer_type: "upright",
      target_temp: DEFAULT_TARGET_TEMP,
      warning_temp: DEFAULT_WARNING_TEMP,
      critical_temp: DEFAULT_CRITICAL_TEMP,
      door_alert_sec: DEFAULT_DOOR_ALERT_SEC,
      show_history: true,
      animations: true,
      compact: false,
      illustration_theme: "auto",
      language: "",
    };
  }

  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  _tr(k) {
    return t(this._hass, this._config, k);
  }

  _flatten(config) {
    return { ...this.constructor.defaults(), ...config };
  }

  _unflatten(raw) {
    const defaults = this.constructor.defaults();
    const out = { ...raw };
    delete out.device_id;
    for (const [k, v] of Object.entries(out)) {
      if (v === "" || v === undefined || v === null || (k in defaults && v === defaults[k])) delete out[k];
    }
    return out;
  }

  _schema() {
    const tr = (k) => this._tr(k);
    return [
      { name: "name", selector: { text: {} } },
      { name: "device_id", selector: { device: {} } },
      { name: "temperature", selector: { entity: { domain: "sensor" } } },
      { name: "door", selector: { entity: { domain: "binary_sensor" } } },
      { name: "power", selector: { entity: { domain: "sensor" } } },
      {
        name: "freezer_type",
        selector: { select: { mode: "dropdown", options: ["upright", "chest"].map((v) => ({ value: v, label: tr(`type_${v}`) })) } },
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "target_temp", selector: { number: { min: -30, max: -5, step: 1, mode: "box" } } },
          { name: "warning_temp", selector: { number: { min: -25, max: 0, step: 0.5, mode: "box" } } },
          { name: "critical_temp", selector: { number: { min: -20, max: 10, step: 0.5, mode: "box" } } },
          { name: "door_alert_sec", selector: { number: { min: 15, max: 600, step: 15, mode: "box" } } },
        ],
      },
      {
        type: "expandable",
        name: "",
        flatten: true,
        title: tr("ed_appearance"),
        icon: "mdi:palette",
        schema: [
          { name: "icon", selector: { icon: {} } },
          ...this._extraAppearance(),
          { name: "illustration_theme", selector: { select: { mode: "dropdown", options: ["auto", "day", "night"].map((v) => ({ value: v, label: tr(`theme_${v}`) })) } } },
          {
            name: "language",
            selector: { select: { mode: "dropdown", options: [{ value: "", label: tr("lang_auto") }, ...LANGUAGES.map(([value, label]) => ({ value, label }))] } },
          },
        ],
      },
    ];
  }

  _extraAppearance() {
    return [
      {
        type: "grid",
        name: "",
        schema: ["show_history", "animations", "compact"].map((name) => ({ name, selector: { boolean: {} } })),
      },
    ];
  }

  _applyDeviceDetection(raw) {
    const devId = raw?.device_id;
    if (!devId || devId === this._lastDeviceId) return raw;
    this._lastDeviceId = devId;
    const detected = detectFreezerDeviceEntities(this._hass, devId);
    const merged = { ...raw };
    for (const [k, entityId] of Object.entries(detected)) {
      if (!merged[k]) merged[k] = entityId;
    }
    return merged;
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        const raw = this._applyDeviceDetection(ev.detail.value || {});
        const config = this._unflatten(raw);
        this._config = config;
        this._dataFor = config;
        this._form.data = this._flatten(config);
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    if (this._dataFor !== this._config) {
      this._dataFor = this._config;
      this._form.data = this._flatten(this._config);
    }
    const schema = this._schema();
    const key = JSON.stringify([lang(this._hass, this._config), schema]);
    if (this._schemaKey !== key) {
      this._schemaKey = key;
      this._form.computeLabel = (s) => (this._tr(`ed_${s.name}`) !== `ed_${s.name}` ? this._tr(`ed_${s.name}`) : this._tr(s.name));
      this._form.computeHelper = (s) => {
        const hk = `ed_${s.name}_helper`;
        const v = this._tr(hk);
        return v !== hk ? v : undefined;
      };
      this._form.schema = schema;
    }
  }
}

export class FreezerCardEditor extends FreezerEditorBase {}

export class FreezerMiniCardEditor extends FreezerEditorBase {
  static defaults() {
    return { ...FreezerEditorBase.defaults(), zoom: true };
  }

  _extraAppearance() {
    return [
      {
        type: "grid",
        name: "",
        schema: ["zoom", "show_history", "animations"].map((name) => ({ name, selector: { boolean: {} } })),
      },
    ];
  }
}
