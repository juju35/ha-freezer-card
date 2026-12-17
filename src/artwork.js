// ---------------------------------------------------------------------------
// SVG illustrations: upright & chest freezer with frost, temp badge & cold mist
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

export const freezerArtSvg = (model, { width = 114, height = 68, animate = true } = {}) => {
  const isCrit = model.status === "crit";
  const isWarn = model.status === "warn";
  const doorOpen = !!(model.doorOpenNow || model.status === "open");
  const mist = animate && (doorOpen || isWarn || isCrit);
  const tint = isCrit ? "var(--fz-crit)" : isWarn ? "var(--fz-warn)" : "var(--fz-frost)";
  const tempBadge = model.tempC !== null ? `${Math.round(model.tempC)}°` : "—";

  const mistSvg = mist
    ? `
      <g class="fz-mist">
        <path d="M 88 28 Q 95 26 98 31" fill="none" stroke="var(--fz-frost)" stroke-width="1.6" stroke-linecap="round" class="fz-m1"/>
        <path d="M 90 38 Q 99 36 102 42" fill="none" stroke="var(--fz-frost)" stroke-width="1.6" stroke-linecap="round" class="fz-m2"/>
        <path d="M 87 48 Q 96 47 99 52" fill="none" stroke="var(--fz-frost)" stroke-width="1.4" stroke-linecap="round" class="fz-m3"/>
      </g>
    `
    : "";

  if (model.freezerType === "chest") {
    const lidTransform = doorOpen ? ` transform="rotate(-14 26 26)"` : "";
    return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
      <!-- Chest freezer body -->
      <rect x="24" y="27" width="66" height="35" rx="4" fill="var(--fz-body)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
      <rect x="28" y="31" width="58" height="27" rx="2" fill="${tint}" opacity="0.2"/>
      <!-- Lid (tilts when open) -->
      <g${lidTransform}>
        <rect x="22" y="20" width="70" height="8" rx="3" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.4"/>
        <rect x="48" y="23" width="18" height="2.4" rx="1" fill="var(--fz-handle)"/>
      </g>
      <!-- Digital badge -->
      <rect x="33" y="40" width="24" height="12" rx="2.5" fill="var(--fz-screen)"/>
      <text x="45" y="49" text-anchor="middle" font-size="8" font-weight="700" fill="${tint}">${tempBadge}</text>
      ${mistSvg}
    </svg>`;
  }

  // Upright freezer with optional ajar door
  const doorOffset = doorOpen ? 6 : 0;
  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <!-- Freezer cabinet -->
    <rect x="34" y="6" width="46" height="57" rx="5" fill="var(--fz-body)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
    <!-- Interior frost glow -->
    <rect x="38" y="10" width="38" height="49" rx="3" fill="${tint}" opacity="0.25"/>
    <!-- Door panel (slides slightly ajar when open) -->
    <rect x="${34 + doorOffset}" y="6" width="46" height="57" rx="5" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.5" opacity="${doorOpen ? "0.92" : "1"}"/>
    <line x1="${36 + doorOffset}" y1="26" x2="${78 + doorOffset}" y2="26" stroke="var(--fz-stroke)" stroke-width="1" opacity="0.35"/>
    <!-- Handle -->
    <rect x="${40 + doorOffset}" y="13" width="3" height="9" rx="1.5" fill="var(--fz-handle)"/>
    <rect x="${40 + doorOffset}" y="31" width="3" height="16" rx="1.5" fill="var(--fz-handle)"/>
    <!-- Digital display -->
    <rect x="${50 + doorOffset}" y="12" width="24" height="11" rx="2.5" fill="var(--fz-screen)"/>
    <text x="${62 + doorOffset}" y="20.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="${tint}">${tempBadge}</text>
    <!-- Frost snowflake mark -->
    <path d="M ${57 + doorOffset} 38 v 10 M ${52.5 + doorOffset} 40.5 l 9 5 M ${61.5 + doorOffset} 40.5 l -9 5" stroke="${tint}" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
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
