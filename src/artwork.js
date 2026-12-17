// ---------------------------------------------------------------------------
// SVG illustrations: upright & chest freezer with frost interior, ajar door & cold mist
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
        <path d="M 90 25 Q 98 23 102 28" fill="none" stroke="var(--fz-frost)" stroke-width="1.6" stroke-linecap="round" class="fz-m1"/>
        <path d="M 92 36 Q 102 34 106 40" fill="none" stroke="var(--fz-frost)" stroke-width="1.6" stroke-linecap="round" class="fz-m2"/>
        <path d="M 89 47 Q 98 46 102 52" fill="none" stroke="var(--fz-frost)" stroke-width="1.4" stroke-linecap="round" class="fz-m3"/>
      </g>
    `
    : "";

  if (model.freezerType === "chest") {
    const lidTransform = doorOpen ? ` transform="rotate(-18 22 25)"` : "";
    return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
      <!-- Inner rim & frozen basket when lid lifts -->
      ${
        doorOpen
          ? `<rect x="26" y="24" width="60" height="7" rx="1.5" fill="${tint}" opacity="0.45" stroke="var(--fz-stroke)" stroke-width="1"/>
             <rect x="29" y="25.5" width="22" height="4" rx="1" fill="var(--fz-door)" opacity="0.85"/>`
          : ""
      }
      <!-- Chest body & rubber feet flush on ground -->
      <rect x="22" y="28" width="68" height="36" rx="4" fill="var(--fz-body)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
      <rect x="26" y="32" width="60" height="28" rx="2" fill="${tint}" opacity="0.22"/>
      <rect x="27" y="64" width="7" height="4" rx="1" fill="var(--fz-stroke)"/>
      <rect x="78" y="64" width="7" height="4" rx="1" fill="var(--fz-stroke)"/>
      <!-- Hinged lid -->
      <g${lidTransform}>
        <rect x="20" y="20" width="72" height="8.5" rx="3" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.4"/>
        <rect x="47" y="23" width="18" height="2.4" rx="1" fill="var(--fz-handle)"/>
      </g>
      <!-- Digital LED badge -->
      <rect x="31" y="40" width="26" height="12.5" rx="2.5" fill="var(--fz-screen)"/>
      <text x="44" y="49" text-anchor="middle" font-size="8" font-weight="700" fill="${tint}">${tempBadge}</text>
      <!-- Snowflake mark -->
      <path d="M 73 41 v 10 M 68.5 43.5 l 9 5 M 77.5 43.5 l -9 5" stroke="${tint}" stroke-width="1.3" stroke-linecap="round" opacity="0.85"/>
      ${mistSvg}
    </svg>`;
  }

  // Upright freezer resting flush on feet (y=64..68)
  const closedDoor = `
    <rect x="32" y="7" width="48" height="57" rx="5" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
    <line x1="34" y1="26" x2="78" y2="26" stroke="var(--fz-stroke)" stroke-width="1" opacity="0.35"/>
    <rect x="37" y="13" width="3" height="9" rx="1.5" fill="var(--fz-handle)"/>
    <rect x="37" y="32" width="3" height="18" rx="1.5" fill="var(--fz-handle)"/>
    <rect x="49" y="12" width="25" height="11.5" rx="2.5" fill="var(--fz-screen)"/>
    <text x="61.5" y="20.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="${tint}">${tempBadge}</text>
    <path d="M 56 38 v 10 M 51.5 40.5 l 9 5 M 60.5 40.5 l -9 5" stroke="${tint}" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
  `;

  // When open: reveal frosty interior drawers inside cabinet + angled open door on the left
  const openDoor = `
    <rect x="36" y="11" width="40" height="13" rx="2" fill="var(--fz-door)" opacity="0.7" stroke="var(--fz-stroke)" stroke-width="0.9"/>
    <rect x="36" y="27" width="40" height="14" rx="2" fill="var(--fz-door)" opacity="0.7" stroke="var(--fz-stroke)" stroke-width="0.9"/>
    <rect x="36" y="44" width="40" height="15" rx="2" fill="var(--fz-door)" opacity="0.7" stroke="var(--fz-stroke)" stroke-width="0.9"/>
    <!-- Angled swung door -->
    <polygon points="32,7 16,11 16,60 32,64" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="19" y="28" width="2.5" height="14" rx="1" fill="var(--fz-handle)"/>
    <!-- Digital display on upper frame -->
    <rect x="49" y="12" width="24" height="11" rx="2.5" fill="var(--fz-screen)"/>
    <text x="61" y="20" text-anchor="middle" font-size="7.5" font-weight="700" fill="${tint}">${tempBadge}</text>
  `;

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <!-- Freezer cabinet & rubber feet -->
    <rect x="32" y="7" width="48" height="57" rx="5" fill="var(--fz-body)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
    <rect x="35" y="10" width="42" height="51" rx="3" fill="${tint}" opacity="0.24"/>
    <rect x="37" y="64" width="7" height="4" rx="1" fill="var(--fz-stroke)"/>
    <rect x="68" y="64" width="7" height="4" rx="1" fill="var(--fz-stroke)"/>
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
