// ---------------------------------------------------------------------------
// SVG illustrations: precision brushed-steel upright & chest freezer scenes
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

const oledPanel = (x, y, w, h, tint, tempBadge) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.4" fill="#0f172a" stroke="var(--fz-stroke)" stroke-width="0.75"/>
  <circle cx="${x + 4.8}" cy="${y + h / 2}" r="1.4" fill="${tint}"/>
  <text x="${x + w * 0.62}" y="${y + h * 0.72}" text-anchor="middle" font-size="7.4" font-weight="700" fill="${tint}">${tempBadge}</text>
`;

const crystalGlyph = (cx, cy, size, tint) => {
  const s = Number(size);
  const dx = Number((s * 0.86).toFixed(1));
  const dy = Number((s * 0.5).toFixed(1));
  const xL = (cx - dx).toFixed(1);
  const yU = (cy - dy).toFixed(1);
  const xR = (cx + dx).toFixed(1);
  const spanX = (dx * 2).toFixed(1);
  const spanY = (dy * 2).toFixed(1);
  return `<path d="M${cx} ${cy - s} v${s * 2} M${xL} ${yU} l${spanX} ${spanY} M${xR} ${yU} l-${spanX} ${spanY}" stroke="${tint}" stroke-width="1.35" stroke-linecap="round" opacity="0.82"/>`;
};

const renderDrawer = (y, h, packs) => {
  const items = packs
    .map(([px, pw, ph, pcol]) => `<rect x="${px}" y="${y + h - ph - 1.5}" width="${pw}" height="${ph}" rx="1" fill="${pcol}" opacity="0.88"/>`)
    .join("");
  return `
    <rect x="36.5" y="${y}" width="47" height="${h}" rx="1.6" fill="#e0f2fe" opacity="0.58" stroke="var(--fz-stroke)" stroke-width="0.7"/>
    ${items}
    <rect x="37" y="${y}" width="46" height="2" rx="0.6" fill="#ffffff" opacity="0.55"/>
    <rect x="52" y="${y + 4.2}" width="16" height="2.2" rx="1" fill="var(--fz-handle)" opacity="0.85"/>
  `;
};

export const freezerArtSvg = (model, { width = 128, height = 74, animate = true } = {}) => {
  const isCrit = model.status === "crit";
  const isWarn = model.status === "warn";
  const doorOpen = !!(model.doorOpenNow || model.status === "open");
  const mist = animate && (doorOpen || isWarn || isCrit);
  const tint = isCrit ? "var(--fz-crit)" : isWarn ? "var(--fz-warn)" : "var(--fz-frost)";
  const tempBadge = model.tempC !== null ? `${Math.round(model.tempC)}°` : "—";

  const mistSvg = mist
    ? `
      <g class="fz-mist">
        <path d="M 96 24 Q 108 20 113 28" fill="none" stroke="url(#fz-mist-g)" stroke-width="1.9" stroke-linecap="round" class="fz-m1"/>
        <path d="M 99 38 Q 112 34 117 42" fill="none" stroke="url(#fz-mist-g)" stroke-width="1.9" stroke-linecap="round" class="fz-m2"/>
        <path d="M 96 52 Q 108 49 113 56" fill="none" stroke="url(#fz-mist-g)" stroke-width="1.5" stroke-linecap="round" class="fz-m3"/>
      </g>
    `
    : "";

  const defs = `
    <defs>
      <linearGradient id="fz-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--fz-door)"/>
        <stop offset="68%" stop-color="var(--fz-body)"/>
        <stop offset="100%" stop-color="var(--fz-wall-b)"/>
      </linearGradient>
      <linearGradient id="fz-handle-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#94a3b8"/>
        <stop offset="50%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <radialGradient id="fz-cold-in" cx="50%" cy="22%" r="72%">
        <stop offset="0%" stop-color="#f0f9ff" stop-opacity="0.96"/>
        <stop offset="55%" stop-color="${tint}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="var(--fz-body)" stop-opacity="0.95"/>
      </radialGradient>
      <linearGradient id="fz-mist-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--fz-frost)" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="var(--fz-frost)" stop-opacity="0.08"/>
      </linearGradient>
    </defs>
  `;

  if (model.freezerType === "chest") {
    const chestOpenInterior = doorOpen
      ? `
        <!-- Tilted open insulated chest lid with inner white liner, rubber gasket & rear hinges -->
        <polygon points="21,26.5 31,7.5 99,7.5 94,26.5" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.2" stroke-linejoin="round"/>
        <polygon points="24,24.5 32.5,10 95.5,10 91.5,24.5" fill="#f8fafc" stroke="var(--fz-stroke)" stroke-width="0.7" opacity="0.9"/>
        <rect x="44" y="11.2" width="38" height="1.8" rx="0.9" fill="#bae6fd" opacity="0.95"/>
        <rect x="30" y="25.5" width="4" height="3.5" rx="0.6" fill="#64748b"/>
        <rect x="82" y="25.5" width="4" height="3.5" rx="0.6" fill="#64748b"/>
        <!-- Open freezer well rim & wire storage baskets -->
        <polygon points="21,29 26,23.5 91,23.5 96,29" fill="url(#fz-cold-in)" stroke="var(--fz-stroke)" stroke-width="0.95" stroke-linejoin="round"/>
        <rect x="28" y="24.6" width="26" height="4.2" rx="0.9" fill="#f8fafc" stroke="var(--fz-stroke)" stroke-width="0.55"/>
        <rect x="57" y="24.8" width="16" height="4" rx="0.9" fill="#7dd3fc" stroke="var(--fz-stroke)" stroke-width="0.45"/>
        <rect x="75" y="24.8" width="13" height="4" rx="0.9" fill="#fed7aa" stroke="var(--fz-stroke)" stroke-width="0.45"/>
      `
      : `
        <!-- Closed insulated chest lid with gasket seal & recessed pull handle -->
        <rect x="19" y="20" width="78" height="9.2" rx="3" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.25"/>
        <line x1="21" y1="28" x2="95" y2="28" stroke="var(--fz-stroke)" stroke-width="1" opacity="0.48"/>
        <rect x="47" y="23" width="22" height="2.8" rx="1.2" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.5"/>
      `;

    return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
      ${defs}
      <ellipse cx="58" cy="73.2" rx="41" ry="1.8" fill="#000000" opacity="0.16"/>
      ${chestOpenInterior}
      <!-- Chest cabinet body with 3D right depth, compressor vent grille & feet -->
      <rect x="21" y="29" width="74" height="40" rx="3.8" fill="url(#fz-metal)" stroke="var(--fz-stroke)" stroke-width="1.25"/>
      <rect x="90.5" y="30.5" width="3.5" height="37" rx="1.2" fill="#000000" opacity="0.09"/>
      <path d="M 71 58.5 H 89 M 71 61 H 89 M 71 63.5 H 89" stroke="var(--fz-stroke)" stroke-width="1.1" stroke-linecap="round" opacity="0.48"/>
      <rect x="26" y="69" width="8" height="5" rx="1.1" fill="var(--fz-stroke)"/>
      <rect x="82" y="69" width="8" height="5" rx="1.1" fill="var(--fz-stroke)"/>
      ${oledPanel(29, 39.5, 31, 14, tint, tempBadge)}
      ${crystalGlyph(78, 46.5, 5.2, tint)}
      ${mistSvg}
    </svg>`;
  }

  const closedDoor = `
    <!-- Full stainless/enamel door below top control fascia -->
    <rect x="32.5" y="16" width="55" height="52.5" rx="3.8" fill="url(#fz-metal)" stroke="var(--fz-stroke)" stroke-width="1.25"/>
    <rect x="83" y="17.5" width="3.5" height="49.5" rx="1.2" fill="#000000" opacity="0.09"/>
    <polygon points="41,18 55,18 45,66.5 39,66.5" fill="#ffffff" opacity="0.1"/>
    <!-- Single tubular stainless handle with cylindrical mounting standoffs -->
    <rect x="36.5" y="23.5" width="4.2" height="2" rx="0.6" fill="#64748b"/>
    <rect x="36.5" y="52.5" width="4.2" height="2" rx="0.6" fill="#64748b"/>
    <rect x="37" y="20.5" width="3.2" height="37" rx="1.5" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.5"/>
    <!-- Recessed bottom plinth vent slats -->
    <line x1="39" y1="66" x2="81" y2="66" stroke="var(--fz-stroke)" stroke-width="1.2" stroke-dasharray="2.5 1.5" opacity="0.34"/>
    ${crystalGlyph(62, 41.5, 5.5, tint)}
  `;

  const openDoor = `
    <!-- Cold-lit interior freezer liner & magnetic rubber gasket -->
    <rect x="34.5" y="16.5" width="51" height="50" rx="2.5" fill="url(#fz-cold-in)" stroke="var(--fz-stroke)" stroke-width="0.8"/>
    <rect x="42" y="17" width="36" height="1.8" rx="0.9" fill="#ffffff" opacity="0.92"/>
    ${renderDrawer(20, 14, [
      [40, 14, 7.5, "#bae6fd"],
      [57, 17, 8, "#fef3c7"],
      [76, 5, 6.5, "#fbcfe8"],
    ])}
    ${renderDrawer(35.5, 14.5, [
      [41, 18, 8, "#fed7aa"],
      [62, 16, 8.5, "#bbf7d0"],
    ])}
    ${renderDrawer(51.5, 14, [
      [40, 21, 8, "#93c5fd"],
      [64, 15, 7, "#e9d5ff"],
    ])}
    <!-- 3D swung-open door on left hinges with white gasket rim & angled balconies -->
    <polygon points="32.5,16 12,19 12,65 32.5,68.5" fill="url(#fz-metal)" stroke="var(--fz-stroke)" stroke-width="1.2" stroke-linejoin="round"/>
    <line x1="31" y1="16.8" x2="31" y2="67.7" stroke="#94a3b8" stroke-width="1.4"/>
    <path d="M15 28 L29 26 V29.5 L15 31.5 Z M15 47 L29 45.5 V49 L15 50.5 Z" fill="#e0f2fe" opacity="0.82" stroke="var(--fz-stroke)" stroke-width="0.6"/>
    <rect x="10.2" y="29" width="2.2" height="18" rx="1" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.45"/>
    <rect x="31" y="18.5" width="2.6" height="2.4" rx="0.5" fill="#64748b"/>
    <rect x="31" y="61" width="2.6" height="2.4" rx="0.5" fill="#64748b"/>
  `;

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    ${defs}
    <ellipse cx="60" cy="73.2" rx="30" ry="1.8" fill="#000000" opacity="0.16"/>
    <!-- Upright insulated cabinet body & leveling feet flush on floor -->
    <rect x="32.5" y="5" width="55" height="63.5" rx="4.2" fill="var(--fz-body)" stroke="var(--fz-stroke)" stroke-width="1.25"/>
    <rect x="37" y="68.5" width="8" height="5.5" rx="1.1" fill="var(--fz-stroke)"/>
    <rect x="75" y="68.5" width="8" height="5.5" rx="1.1" fill="var(--fz-stroke)"/>
    <!-- Permanent top electronic fascia bezel keeping OLED visible when door opens -->
    <rect x="32.5" y="5" width="55" height="11" rx="3.5" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.2"/>
    ${oledPanel(46, 6.8, 28, 7.6, tint, tempBadge)}
    ${doorOpen ? openDoor : closedDoor}
    ${mistSvg}
  </svg>`;
};

export const ringGaugeSvg = (pct) => {
  const r = 15;
  const circ = 2 * Math.PI * r;
  const val = pct === null ? 0 : clamp(pct, 0, 100);
  const dash = (val / 100) * circ;
  return `<svg width="40" height="40" viewBox="0 0 40 40" class="ring-svg" aria-hidden="true">
    <circle cx="20" cy="20" r="${r}" class="ring-track"/>
    <circle cx="20" cy="20" r="${r}" class="ring-val" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}"/>
  </svg>`;
};
