// ---------------------------------------------------------------------------
// SVG illustrations: sculpted upright & chest freezer with frost drawers & mist
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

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
        <path d="M 96 26 Q 106 23 111 29" fill="none" stroke="var(--fz-frost)" stroke-width="1.8" stroke-linecap="round" class="fz-m1"/>
        <path d="M 98 38 Q 109 35 115 42" fill="none" stroke="var(--fz-frost)" stroke-width="1.8" stroke-linecap="round" class="fz-m2"/>
        <path d="M 95 50 Q 106 48 111 54" fill="none" stroke="var(--fz-frost)" stroke-width="1.5" stroke-linecap="round" class="fz-m3"/>
      </g>
    `
    : "";

  if (model.freezerType === "chest") {
    const lidTransform = doorOpen ? ` transform="rotate(-18 23 26)"` : "";
    return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
      <defs>
        <linearGradient id="fz-chest-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="var(--fz-door)"/>
          <stop offset="100%" stop-color="var(--fz-body)"/>
        </linearGradient>
      </defs>
      ${
        doorOpen
          ? `<rect x="27" y="24" width="66" height="8" rx="1.5" fill="${tint}" opacity="0.4" stroke="var(--fz-stroke)" stroke-width="1"/>
             <rect x="30" y="25.5" width="24" height="5" rx="1" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="0.7" opacity="0.9"/>
             <rect x="57" y="25.5" width="20" height="5" rx="1" fill="#bae6fd" opacity="0.6"/>`
          : ""
      }
      <!-- Chest body & feet flush on floor -->
      <rect x="23" y="29" width="74" height="40" rx="4.5" fill="url(#fz-chest-g)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
      <rect x="27" y="33" width="66" height="32" rx="2.5" fill="${tint}" opacity="0.16"/>
      <rect x="28" y="69" width="8" height="5" rx="1.2" fill="var(--fz-stroke)"/>
      <rect x="84" y="69" width="8" height="5" rx="1.2" fill="var(--fz-stroke)"/>
      <!-- Hinged lid with gasket -->
      <g${lidTransform}>
        <rect x="21" y="20" width="78" height="9.5" rx="3" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
        <line x1="23" y1="28" x2="97" y2="28" stroke="var(--fz-stroke)" stroke-width="1" opacity="0.45"/>
        <rect x="50" y="23.2" width="20" height="2.6" rx="1.2" fill="var(--fz-handle)"/>
      </g>
      <!-- Digital control panel -->
      <rect x="32" y="42" width="28" height="14" rx="3" fill="var(--fz-screen)" stroke="var(--fz-stroke)" stroke-width="0.8"/>
      <circle cx="37" cy="49" r="1.5" fill="${tint}"/>
      <text x="49" y="52" text-anchor="middle" font-size="8" font-weight="700" fill="${tint}">${tempBadge}</text>
      <!-- Crystal snowflake emblem -->
      <path d="M 79 42 v 12 M 73.8 45 l 10.4 6 M 84.2 45 l -10.4 6" stroke="${tint}" stroke-width="1.5" stroke-linecap="round" opacity="0.88"/>
      ${mistSvg}
    </svg>`;
  }

  const closedDoor = `
    <rect x="34" y="6" width="52" height="63" rx="5.5" fill="url(#fz-up-g)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
    <!-- Subtle specular sheen -->
    <polygon points="39,9 51,9 43,66 37,66" fill="#ffffff" opacity="0.16"/>
    <!-- Upper/lower compartment seam -->
    <line x1="36" y1="27" x2="84" y2="27" stroke="var(--fz-stroke)" stroke-width="1" opacity="0.35"/>
    <!-- Brushed metallic handles -->
    <rect x="39" y="13" width="3.2" height="10" rx="1.5" fill="var(--fz-handle)"/>
    <rect x="39" y="33" width="3.2" height="20" rx="1.5" fill="var(--fz-handle)"/>
    <!-- Digital LED readout -->
    <rect x="52" y="12" width="27" height="12" rx="2.8" fill="var(--fz-screen)" stroke="var(--fz-stroke)" stroke-width="0.8"/>
    <circle cx="56.5" cy="18" r="1.4" fill="${tint}"/>
    <text x="68" y="21" text-anchor="middle" font-size="7.8" font-weight="700" fill="${tint}">${tempBadge}</text>
    <!-- Snowflake emblem -->
    <path d="M 60 40 v 12 M 54.8 43 l 10.4 6 M 65.2 43 l -10.4 6" stroke="${tint}" stroke-width="1.5" stroke-linecap="round" opacity="0.88"/>
  `;

  const openDoor = `
    <!-- Three translucent frosted drawers inside illuminated cabinet -->
    <rect x="38" y="11" width="44" height="15" rx="2.2" fill="var(--fz-door)" opacity="0.78" stroke="var(--fz-stroke)" stroke-width="0.9"/>
    <rect x="53" y="16.5" width="14" height="2.4" rx="1" fill="var(--fz-handle)" opacity="0.65"/>
    <rect x="38" y="29" width="44" height="16" rx="2.2" fill="var(--fz-door)" opacity="0.78" stroke="var(--fz-stroke)" stroke-width="0.9"/>
    <rect x="53" y="35" width="14" height="2.4" rx="1" fill="var(--fz-handle)" opacity="0.65"/>
    <rect x="38" y="48" width="44" height="17" rx="2.2" fill="var(--fz-door)" opacity="0.78" stroke="var(--fz-stroke)" stroke-width="0.9"/>
    <rect x="53" y="54.5" width="14" height="2.4" rx="1" fill="var(--fz-handle)" opacity="0.65"/>
    <!-- 3D swung-open door on left hinges with door racks -->
    <polygon points="34,6 15,11 15,64 34,69" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.5" stroke-linejoin="round"/>
    <line x1="18" y1="26" x2="31" y2="24" stroke="var(--fz-stroke)" stroke-width="1.2" opacity="0.45"/>
    <line x1="18" y1="45" x2="31" y2="44" stroke="var(--fz-stroke)" stroke-width="1.2" opacity="0.45"/>
    <rect x="17.5" y="29" width="2.5" height="15" rx="1.2" fill="var(--fz-handle)"/>
    <!-- Digital display -->
    <rect x="52" y="12.5" width="26" height="11" rx="2.5" fill="var(--fz-screen)"/>
    <text x="65" y="20.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="${tint}">${tempBadge}</text>
  `;

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <defs>
      <linearGradient id="fz-up-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--fz-door)"/>
        <stop offset="100%" stop-color="var(--fz-body)"/>
      </linearGradient>
    </defs>
    <!-- Cabinet & rubber feet flush on ground -->
    <rect x="34" y="6" width="52" height="63" rx="5.5" fill="var(--fz-body)" stroke="var(--fz-stroke)" stroke-width="1.5"/>
    <rect x="37" y="9.5" width="46" height="56.5" rx="3" fill="${tint}" opacity="0.22"/>
    <rect x="39" y="69" width="8" height="5" rx="1.2" fill="var(--fz-stroke)"/>
    <rect x="73" y="69" width="8" height="5" rx="1.2" fill="var(--fz-stroke)"/>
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
