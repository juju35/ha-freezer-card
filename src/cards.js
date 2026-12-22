// ---------------------------------------------------------------------------
// Cards: FreezerCard and FreezerMiniCard
// ---------------------------------------------------------------------------
import { freezerArtSvg, ringGaugeSvg } from "./artwork.js";
import { fitScene, pantrySvg, sceneEdge } from "./scene.js";
import { fzPlacePill, ICONS } from "./core.js";
import { computeFreezerModel, DAY_MS, HISTORY_DAYS, isEntityId } from "./freezer-math.js";
import { esc, fmtDateShort, fmtDurationMin, fmtNum, intlLocale, lang, svgIcon, t } from "./helpers.js";
import { rcMorph } from "./in-place-redraw.js";
import { STYLE } from "./styles.js";

const DIALOG_TAGS = new Set(["HA-MORE-INFO-DIALOG", "HA-DIALOG", "DIALOG"]);
const HISTORY_TTL = 5 * 60 * 1000;

const watchOutside = (card, handler) => {
  let downOutside = false;
  const outside = (ev) => {
    const path = ev.composedPath();
    return !path.includes(card) && !path.some((n) => DIALOG_TAGS.has(n.tagName));
  };
  const onDown = (ev) => {
    downOutside = outside(ev);
  };
  const onUp = (ev) => {
    if (downOutside && outside(ev)) handler(ev);
    downOutside = false;
  };
  const onClick = (ev) => {
    if (ev.detail === 0 && outside(ev)) handler(ev);
  };
  const onKey = (ev) => {
    if (ev.key === "Escape") handler(ev);
  };
  return {
    on() {
      document.addEventListener("pointerdown", onDown, true);
      document.addEventListener("pointerup", onUp, true);
      document.addEventListener("click", onClick, true);
      document.addEventListener("keydown", onKey, true);
    },
    off() {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("pointerup", onUp, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey, true);
    },
  };
};

export class FreezerBase extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._outside = watchOutside(this, () => this._onOutside());
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    this.shadowRoot.addEventListener("keydown", (ev) => this._onKeydown(ev));
    this._history = { rowsByEntity: null, fetchedAt: 0, key: null, stateSig: null, pending: false };
    this._expanded = false;
  }

  setConfig(config) {
    this._config = { ...(config || {}) };
    this._sig = undefined;
    this._history.key = null;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    const sig = this._signature();
    if (sig === this._sig) return;
    this._sig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  connectedCallback() {
    if (this._hass) this._render();
    if (typeof ResizeObserver !== "function") return;
    this._resize ??= new ResizeObserver((entries) => {
      const w = entries[entries.length - 1].contentRect.width;
      if (w === this._fitWidth) return;
      this._fitWidth = w;
      cancelAnimationFrame(this._fitFrame);
      this._fitFrame = requestAnimationFrame(() => this._fitPill());
    });
    this._resize.observe(this);
    document.fonts?.ready?.then(() => this.isConnected && this._fitPill());
  }

  disconnectedCallback() {
    this._outside.off();
    this._expanded = false;
    this._resize?.disconnect();
    this._fitWidth = undefined;
    if (this._fitFrame) cancelAnimationFrame(this._fitFrame);
  }

  _tr(k, vars) {
    return t(this._hass, this._config, k, vars);
  }

  _watchedIds() {
    const c = this._config || {};
    return [c.temperature, c.door, c.power].filter(isEntityId).map((s) => s.trim());
  }

  _signature() {
    const h = this._hass;
    const c = this._config || {};
    const states = this._watchedIds()
      .map((id) => {
        const s = h?.states?.[id];
        return s ? `${id}=${s.state}:${s.last_updated}` : `${id}=`;
      })
      .join("|");
    return `${lang(h, c)}|${h?.themes?.darkMode ? 1 : 0}|${states}`;
  }

  _maybeFetchHistory() {
    const entities = [this._config?.temperature, this._config?.door].filter(isEntityId).map((s) => s.trim());
    if (!entities.length || typeof this._hass?.callWS !== "function") return;
    const key = entities.join(",");
    const stateSig = entities.map((id) => this._hass?.states?.[id]?.last_updated || "").join("|");
    const stale = Date.now() - this._history.fetchedAt > HISTORY_TTL;
    const changed = this._history.key !== key || this._history.stateSig !== stateSig;
    if (this._history.pending || (!stale && !changed && this._history.rowsByEntity !== null)) return;

    this._history.pending = true;
    const now = Date.now();
    const start = new Date(now - HISTORY_DAYS * DAY_MS).toISOString();
    const end = new Date(now).toISOString();
    this._hass
      .callWS({
        type: "history/history_during_period",
        start_time: start,
        end_time: end,
        entity_ids: entities,
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      })
      .then((res) => {
        this._history = { rowsByEntity: res || {}, fetchedAt: Date.now(), key, stateSig, pending: false };
        this._render();
      })
      .catch(() => {
        this._history = { rowsByEntity: this._history.rowsByEntity || {}, fetchedAt: Date.now(), key, stateSig, pending: false };
      });
  }

  _isDark() {
    const mode = this._config?.illustration_theme || "auto";
    if (mode === "night") return true;
    if (mode === "day") return false;
    return !!this._hass?.themes?.darkMode;
  }

  _fitPill() {
    const heads = this.shadowRoot?.querySelectorAll(".hdr");
    if (!heads) return;
    for (const hdr of heads) {
      const head = hdr.querySelector(".head");
      const row = hdr.querySelector(".trow");
      const ground = hdr.querySelector(".ground");
      if (head && row) fzPlacePill(head, row, ground, sceneEdge(hdr));
    }
    fitScene(this.shadowRoot, ".titles :is(.name, .sub, .pill)", 1);
  }

  _onOutside() {
    if (this._expanded) {
      this._expanded = false;
      this._outside.off();
      this._render();
    }
  }

  _openMoreInfo(entityId) {
    if (!isEntityId(entityId)) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  _onKeydown(ev) {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const btn = ev.target?.closest?.("[data-act]");
    if (!btn || btn.tagName === "BUTTON") return;
    ev.preventDefault();
    this._handleAct(btn);
  }

  _onClick(ev) {
    const btn = ev.target?.closest?.("[data-act]");
    if (!btn) return;
    this._handleAct(btn);
  }

  _handleAct(btn) {
    const act = btn.getAttribute("data-act");
    if (act === "more-info") {
      this._openMoreInfo(btn.getAttribute("data-entity"));
    } else if (act === "zoom") {
      this._expanded = true;
      this._outside.on();
      this._render();
    } else if (act === "close") {
      this._expanded = false;
      this._outside.off();
      this._render();
    }
  }

  _badgeIconHtml(model) {
    if (model.customIcon) return `<ha-icon icon="${esc(model.customIcon)}"></ha-icon>`;
    return svgIcon(model.freezerType === "fridge" ? ICONS.fridge : ICONS.freezer);
  }

  _renderHeader(model, locale, closeBtn = false) {
    const night = this._isDark() ? " night" : "";
    const parts = [];
    if (model.tempC !== null) parts.push(`${fmtNum(model.tempC, 1, locale)} °C`);
    if (model.doorOpenNow) parts.push(this._tr("st_door_open"));
    else if (model.powerW !== null) parts.push(`${fmtNum(model.powerW, 0, locale)} W`);
    const sub = parts.length ? parts.join(" · ") : this._tr("st_no_data");
    const entityAttr = model.moreInfoEntity ? ` data-act="more-info" data-entity="${esc(model.moreInfoEntity)}" role="button" tabindex="0"` : "";
    const animate = this._config?.animations !== false;

    return `
      <div class="hdr${night}${closeBtn ? " has-btn" : ""}">
        ${pantrySvg(model, { animate, night: !!night })}
        <div class="scene${model.moreInfoEntity ? " clickable" : ""}"${entityAttr}>${freezerArtSvg(model, { animate })}</div>
        <div class="ground"></div>
        <div class="head">
          <div class="badge-icon${model.moreInfoEntity ? " clickable" : ""}"${entityAttr}>${this._badgeIconHtml(model)}</div>
          <div class="titles">
            <div class="trow">
              <div class="name">${esc(model.title)}</div>
              <div class="pill" data-rc-keep="data-wrap data-dot">
                <span class="dot"></span>
                <span class="ink">${esc(model.statusText)}</span>
              </div>
            </div>
            <div class="sub">${esc(sub)}</div>
          </div>
        </div>
        ${closeBtn ? `<button class="rbtn" data-act="close" aria-label="${esc(this._tr("close"))}">${svgIcon(ICONS.close)}</button>` : ""}
      </div>
    `;
  }

  _renderTiles(model, locale) {
    const tempVal = model.tempC !== null ? `${fmtNum(model.tempC, 1, locale)} °C` : "—";
    const tempNote = this._tr("target_note", { t: model.targetTemp });

    const doorVal = model.doorOpenNow
      ? `${this._tr("open_now")} (${model.doorOpenSec ?? 0}s)`
      : model.openingsToday > 0
        ? this._tr("openings_today", { n: model.openingsToday })
        : this._tr("closed");
    const doorNote =
      model.openings30d > 0
        ? this._tr("openings_30d", { n: model.openings30d })
        : model.lastOpeningMs
          ? fmtDateShort(model.lastOpeningMs, locale)
          : "—";

    const excVal = fmtNum(model.excursionCount, 0, locale);
    const excNote = model.longestMin > 0 ? this._tr("longest_note", { d: fmtDurationMin(model.longestMin) }) : this._tr("no_excursions");

    const peakVal = model.peakTemp !== null ? `${fmtNum(model.peakTemp, 1, locale)} °C` : "—";
    const peakNote = model.totalExcursionMin > 0 ? this._tr("total_dur", { d: fmtDurationMin(model.totalExcursionMin) }) : this._tr("within_limits");

    const hlTemp = model.status === "warn" || model.status === "crit" ? " hl" : "";
    const tempClick = model.moreInfoEntity ? ` data-act="more-info" data-entity="${esc(model.moreInfoEntity)}" role="button" tabindex="0"` : "";

    return `
      <div class="grid">
        <div class="tile${hlTemp}${model.moreInfoEntity ? " clickable" : ""}"${tempClick}>
          <div class="lbl">${esc(this._tr("temperature"))}</div>
          <div class="val">${esc(tempVal)}</div>
          <div class="note">${esc(tempNote)}</div>
        </div>
        <div class="tile">
          <div class="lbl">${esc(this._tr("door_activity"))}</div>
          <div class="val">${esc(doorVal)}</div>
          <div class="note">${esc(doorNote)}</div>
        </div>
        <div class="tile">
          <div class="lbl">${esc(this._tr("excursions_30d"))}</div>
          <div class="val">${esc(excVal)}</div>
          <div class="note">${esc(excNote)}</div>
        </div>
        <div class="tile">
          <div class="lbl">${esc(this._tr("peak_temp"))}</div>
          <div class="val">${esc(peakVal)}</div>
          <div class="note">${esc(peakNote)}</div>
        </div>
      </div>
    `;
  }

  _renderTimeline(model, locale) {
    if (this._config?.compact || this._config?.show_history === false) return "";
    const days = model.timeline30d || [];
    if (!days.length) return "";
    const countLabel = model.excursionCount > 0 ? this._tr("incidents_note", { n: model.excursionCount }) : this._tr("no_excursions");
    const dots = days
      .map((d) => {
        const cls = d.critical ? "day-dot crit" : d.incident ? "day-dot warn" : d.isToday ? "day-dot today" : "day-dot";
        const tip = `${fmtDateShort(d.dayStartMs, locale)}: ${d.incident ? this._tr("incident_day") : "OK"}`;
        return `<span class="${cls}" title="${esc(tip)}"></span>`;
      })
      .join("");

    return `
      <div class="strip">
        <div class="strip-head"><span>${esc(this._tr("history_30d"))}</span><strong>${esc(countLabel)}</strong></div>
        <div class="dots">${dots}</div>
        <div class="strip-ax"><span>${esc(this._tr("days_ago", { d: 30 }))}</span><span>${esc(this._tr("days_ago", { d: 15 }))}</span><span>${esc(this._tr("today"))}</span></div>
      </div>
    `;
  }

  _renderIncidents(model, locale) {
    if (this._config?.compact || !model.incidents.length) return "";
    const rows = model.incidents.slice(0, 3).map((inc) => {
      const cls = inc.critical ? "crit" : "warn";
      return `
        <div class="inc-row">
          <span class="inc-date">${esc(fmtDateShort(inc.startMs, locale))}</span>
          <span>${esc(fmtDurationMin(inc.durationMin))}</span>
          <span class="inc-peak ${cls}">${esc(`${fmtNum(inc.peakTemp, 1, locale)} °C`)}</span>
        </div>
      `;
    });
    return `
      <div class="list-box">
        <div class="sec-head"><span>${esc(this._tr("recent_incidents"))}</span><strong>${esc(this._tr("warn_above", { t: model.warningTemp }))}</strong></div>
        ${rows.join("")}
      </div>
    `;
  }

  _renderFullCard(model, locale, { closeBtn = false } = {}) {
    const noAnim = this._config?.animations === false ? " no-anim" : "";
    return `
      <ha-card class="full ${model.status}${noAnim}">
        ${this._renderHeader(model, locale, closeBtn)}
        <div class="body">
          ${this._renderTiles(model, locale)}
          ${this._renderTimeline(model, locale)}
          ${this._renderIncidents(model, locale)}
        </div>
      </ha-card>
    `;
  }

  _applyHtml(html) {
    rcMorph(this.shadowRoot, `<style>${STYLE}</style>${html}`);
    this._fitPill();
  }

  _render() {
    if (!this._config) return;
    this._maybeFetchHistory();
    const locale = intlLocale(this._hass, this._config);
    const model = computeFreezerModel(this._hass, this._config, this._history.rowsByEntity);
    this._applyHtml(this._view(model, locale));
  }
}

export class FreezerCard extends FreezerBase {
  static getConfigElement() {
    return document.createElement("freezer-card-editor");
  }

  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {});
    const temp = ids.find((id) => /(freezer|congel|cong|fridge|refrig|frigo).*temp/.test(id)) || ids.find((id) => /^sensor\..*temp/.test(id));
    const door = ids.find((id) => /^binary_sensor\..*(freezer|congel|fridge|refrig|frigo).*(door|porte)/.test(id));
    return {
      name: "Freezer",
      ...(temp ? { temperature: temp } : {}),
      ...(door ? { door } : {}),
    };
  }

  _view(model, locale) {
    return this._renderFullCard(model, locale);
  }
}

export class FreezerMiniCard extends FreezerBase {
  static getConfigElement() {
    return document.createElement("freezer-mini-card-editor");
  }

  static getStubConfig(hass) {
    return FreezerCard.getStubConfig(hass);
  }

  _view(model, locale) {
    const ringText = model.tempC !== null ? `${Math.round(model.tempC)}°` : "—";
    const badgeText = model.doorOpenNow ? this._tr("st_door_open") : model.statusText;
    const subParts = [];
    if (model.excursionCount > 0) subParts.push(this._tr("incidents_note", { n: model.excursionCount }));
    else subParts.push(this._tr("no_excursions"));
    if (model.openingsToday > 0) subParts.push(this._tr("openings_today", { n: model.openingsToday }));

    const showZoom = this._config?.zoom !== false;
    const noAnim = this._config?.animations === false ? " no-anim" : "";
    const ringAttr = model.moreInfoEntity ? ` data-act="more-info" data-entity="${esc(model.moreInfoEntity)}" role="button" tabindex="0"` : "";

    const miniCard = `
      <ha-card class="mini ${model.status}${noAnim}">
        <div class="mini-row">
          <div class="ring-wrap${model.moreInfoEntity ? " clickable" : ""}"${ringAttr}>
            ${ringGaugeSvg(model.safetyPct)}
            <span class="ring-pct">${esc(ringText)}</span>
          </div>
          <div class="mini-info">
            <div class="mini-top">
              <span class="mini-name">${esc(model.title)}</span>
              <span class="pill"><span class="dot"></span><span class="ink">${esc(badgeText)}</span></span>
            </div>
            <div class="mini-sub">${esc(subParts.join(" · "))}</div>
          </div>
          <div class="mini-acts">
            ${showZoom ? `<button class="rbtn" data-act="zoom" data-zoom aria-label="${esc(this._tr("expand"))}">${svgIcon(ICONS.expand)}</button>` : ""}
          </div>
        </div>
      </ha-card>
    `;

    if (!this._expanded) return miniCard;
    return `
      <div class="stack">
        ${miniCard}
        <div class="veil" data-act="close"></div>
        <div class="popup">${this._renderFullCard(model, locale, { closeBtn: true })}</div>
      </div>
    `;
  }
}
