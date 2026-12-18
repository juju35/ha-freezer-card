// ---------------------------------------------------------------------------
// Freezer temperature excursion, door openings & incident analytics
// ---------------------------------------------------------------------------
import { clamp, domainOf, num, t, toNum, valid } from "./helpers.js";

export const DAY_MS = 86400000;
export const HISTORY_DAYS = 30;
export const DEFAULT_TARGET_TEMP = -18;
export const DEFAULT_WARNING_TEMP = -15;
export const DEFAULT_CRITICAL_TEMP = -10;
export const DEFAULT_FRIDGE_TARGET_TEMP = 4;
export const DEFAULT_FRIDGE_WARNING_TEMP = 7;
export const DEFAULT_FRIDGE_CRITICAL_TEMP = 10;
export const DEFAULT_DOOR_ALERT_SEC = 120;

export const defaultTempsForType = (freezerType) =>
  freezerType === "fridge"
    ? { target: DEFAULT_FRIDGE_TARGET_TEMP, warning: DEFAULT_FRIDGE_WARNING_TEMP, critical: DEFAULT_FRIDGE_CRITICAL_TEMP }
    : { target: DEFAULT_TARGET_TEMP, warning: DEFAULT_WARNING_TEMP, critical: DEFAULT_CRITICAL_TEMP };

export const isEntityId = (v) => typeof v === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(v.trim());

const rowMs = (r) => {
  if (typeof r?.lu === "number") return r.lu * 1000;
  if (typeof r?.last_updated === "string") return Date.parse(r.last_updated);
  if (typeof r?.last_changed === "string") return Date.parse(r.last_changed);
  return NaN;
};

const isDoorOpenState = (val) => ["on", "open", "true", "1"].includes(String(val || "").toLowerCase());

export const detectFreezerDeviceEntities = (hass, deviceId) => {
  if (!deviceId || !hass?.entities) return {};
  const matches = Object.values(hass.entities).filter((e) => e?.device_id === deviceId && e?.entity_id);
  const out = {};
  for (const e of matches) {
    const id = e.entity_id;
    const s = hass.states?.[id];
    const dom = domainOf(id);
    const dc = s?.attributes?.device_class;
    if (dom === "sensor" && (dc === "temperature" || /temp/.test(id)) && !out.temperature) out.temperature = id;
    else if (dom === "binary_sensor" && (dc === "door" || dc === "opening" || /(door|porte|open)/.test(id)) && !out.door) out.door = id;
    else if (dom === "sensor" && (dc === "power" || /(power|watt)/.test(id)) && !out.power) out.power = id;
  }
  return out;
};

export const analyzeTemperatureExcursions = (rows, warningTemp, criticalTemp, nowMs = Date.now()) => {
  if (!Array.isArray(rows) || !rows.length) {
    return { incidents: [], totalMin: 0, longestMin: 0, peakTemp: null, incidentDayStarts: new Set(), critDayStarts: new Set() };
  }
  const pts = [];
  for (const r of rows) {
    const ms = rowMs(r);
    const v = toNum(r?.s ?? r?.state);
    if (Number.isFinite(ms) && v !== null) pts.push({ ms, v });
  }
  if (!pts.length) {
    return { incidents: [], totalMin: 0, longestMin: 0, peakTemp: null, incidentDayStarts: new Set(), critDayStarts: new Set() };
  }
  pts.sort((a, b) => a.ms - b.ms);

  const incidents = [];
  let cur = null;

  const closeIncident = (endMs) => {
    if (!cur) return;
    const durMin = Math.max(1, Math.round((endMs - cur.startMs) / 60000));
    incidents.push({
      startMs: cur.startMs,
      endMs,
      durationMin: durMin,
      peakTemp: Math.round(cur.peak * 10) / 10,
      critical: cur.peak >= criticalTemp,
    });
    cur = null;
  };

  for (const p of pts) {
    if (p.v > warningTemp) {
      if (!cur) cur = { startMs: p.ms, peak: p.v };
      else cur.peak = Math.max(cur.peak, p.v);
    } else if (cur) {
      closeIncident(p.ms);
    }
  }
  if (cur) closeIncident(nowMs);

  const incidentDayStarts = new Set();
  const critDayStarts = new Set();
  let totalMin = 0;
  let longestMin = 0;
  let peakTemp = null;
  for (const inc of incidents) {
    totalMin += inc.durationMin;
    longestMin = Math.max(longestMin, inc.durationMin);
    peakTemp = peakTemp === null ? inc.peakTemp : Math.max(peakTemp, inc.peakTemp);
    const d0 = new Date(inc.startMs);
    const dayKey = Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth(), d0.getUTCDate());
    incidentDayStarts.add(dayKey);
    if (inc.critical) critDayStarts.add(dayKey);
  }

  incidents.sort((a, b) => b.startMs - a.startMs);
  return { incidents, totalMin, longestMin, peakTemp, incidentDayStarts, critDayStarts };
};

export const analyzeDoorOpenings = (rows, nowMs = Date.now()) => {
  if (!Array.isArray(rows) || !rows.length) {
    return { openings30d: 0, openingsToday: 0, lastOpeningMs: null, openSinceMs: null };
  }
  const pts = [];
  for (const r of rows) {
    const ms = rowMs(r);
    if (Number.isFinite(ms)) pts.push({ ms, open: isDoorOpenState(r?.s ?? r?.state) });
  }
  pts.sort((a, b) => a.ms - b.ms);

  const todayStart = Date.UTC(new Date(nowMs).getUTCFullYear(), new Date(nowMs).getUTCMonth(), new Date(nowMs).getUTCDate());
  let openings30d = 0;
  let openingsToday = 0;
  let lastOpeningMs = null;
  let prevOpen = false;
  let openSinceMs = null;

  for (const p of pts) {
    if (p.open && !prevOpen) {
      openings30d += 1;
      if (p.ms >= todayStart) openingsToday += 1;
      lastOpeningMs = p.ms;
      openSinceMs = p.ms;
    } else if (!p.open) {
      openSinceMs = null;
    }
    prevOpen = p.open;
  }

  return { openings30d, openingsToday, lastOpeningMs, openSinceMs };
};

export const computeFreezerModel = (hass, config = {}, rowsByEntity = null, nowMs = Date.now()) => {
  const c = config || {};
  const states = hass?.states || {};
  const freezerType = c.freezer_type === "chest" ? "chest" : c.freezer_type === "fridge" ? "fridge" : "upright";
  const defaults = defaultTempsForType(freezerType);
  const targetTemp = toNum(c.target_temp) ?? defaults.target;
  const warningTemp = toNum(c.warning_temp) ?? defaults.warning;
  const criticalTemp = toNum(c.critical_temp) ?? defaults.critical;
  const doorAlertSec = toNum(c.door_alert_sec) ?? DEFAULT_DOOR_ALERT_SEC;

  const tempId = isEntityId(c.temperature) ? c.temperature.trim() : null;
  const doorId = isEntityId(c.door) ? c.door.trim() : null;
  const powerId = isEntityId(c.power) ? c.power.trim() : null;

  const tempState = tempId ? states[tempId] : null;
  const doorState = doorId ? states[doorId] : null;
  const powerState = powerId ? states[powerId] : null;

  const tempC = num(tempState);
  const powerW = num(powerState);
  const doorOpenNow = valid(doorState) ? isDoorOpenState(doorState.state) : false;

  const exc = analyzeTemperatureExcursions(tempId ? rowsByEntity?.[tempId] : null, warningTemp, criticalTemp, nowMs);
  const doorStats = analyzeDoorOpenings(doorId ? rowsByEntity?.[doorId] : null, nowMs);

  let doorOpenSec = null;
  if (doorOpenNow) {
    const since = doorStats.openSinceMs ?? (doorState?.last_changed ? Date.parse(doorState.last_changed) : NaN);
    doorOpenSec = Number.isFinite(since) ? Math.max(0, Math.round((nowMs - since) / 1000)) : 0;
  }

  const doorOverdue = doorOpenNow && doorOpenSec !== null && doorOpenSec >= doorAlertSec;

  let status = "no_data";
  if (tempC !== null || valid(doorState)) {
    if (tempC !== null && tempC >= criticalTemp) status = "crit";
    else if ((tempC !== null && tempC > warningTemp) || doorOverdue) status = "warn";
    else if (doorOpenNow) status = "open";
    else status = "ok";
  }

  const statusText =
    status === "crit"
      ? t(hass, c, "st_critical")
      : status === "warn"
        ? doorOverdue
          ? t(hass, c, "st_door_alert")
          : t(hass, c, "st_excursion")
        : status === "open"
          ? t(hass, c, "st_door_open")
          : status === "ok"
            ? t(hass, c, "st_ok")
            : t(hass, c, "st_no_data");

  // Thermal safety margin gauge (100% at <= targetTemp, 0% at warm ceiling >= 0 °C for freezers or ambient for fridges)
  const warmCeiling =
    targetTemp < 0 ? Math.max(0, criticalTemp) : Math.max(criticalTemp + Math.max(4, criticalTemp - targetTemp), targetTemp + 12);
  const safetySpan = Math.max(1, warmCeiling - targetTemp);
  const safetyPct = tempC !== null ? clamp(Math.round(((warmCeiling - tempC) / safetySpan) * 100), 0, 100) : null;

  const todayUtc = Date.UTC(new Date(nowMs).getUTCFullYear(), new Date(nowMs).getUTCMonth(), new Date(nowMs).getUTCDate());
  const timeline30d = [];
  for (let i = HISTORY_DAYS - 1; i >= 0; i--) {
    const dayStartMs = todayUtc - i * DAY_MS;
    timeline30d.push({
      dayStartMs,
      incident: exc.incidentDayStarts.has(dayStartMs),
      critical: exc.critDayStarts.has(dayStartMs),
      isToday: i === 0,
    });
  }

  return {
    title: c.name || t(hass, c, freezerType === "fridge" ? "type_fridge" : "default_title"),
    customIcon: c.icon || "",
    freezerType,
    targetTemp,
    warningTemp,
    criticalTemp,
    tempC,
    powerW,
    doorOpenNow,
    doorOpenSec,
    doorOverdue,
    openingsToday: doorStats.openingsToday,
    openings30d: doorStats.openings30d,
    lastOpeningMs: doorStats.lastOpeningMs,
    incidents: exc.incidents,
    excursionCount: exc.incidents.length,
    longestMin: exc.longestMin,
    totalExcursionMin: exc.totalMin,
    peakTemp: exc.peakTemp,
    safetyPct,
    status,
    statusText,
    timeline30d,
    moreInfoEntity: tempId || doorId || powerId || null,
  };
};
