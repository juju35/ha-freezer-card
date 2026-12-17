// ---------------------------------------------------------------------------
// SVG illustrations: realistic brushed-steel/enamel upright & chest freezer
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
        <path d="M 97 25 Q 108 21 113 28" fill="none" stroke="url(#fz-mist-g)" stroke-width="2" stroke-linecap="round" class="fz-m1"/>
        <path d="M 99 38 Q 112 34 117 42" fill="none" stroke="url(#fz-mist-g)" stroke-width="2" stroke-linecap="round" class="fz-m2"/>
        <path d="M 96 51 Q 108 48 113 55" fill="none" stroke="url(#fz-mist-g)" stroke-width="1.6" stroke-linecap="round" class="fz-m3"/>
      </g>
    `
    : "";

  const defs = `
    <defs>
      <linearGradient id="fz-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="var(--fz-door)"/>
        <stop offset="65%" stop-color="var(--fz-body)"/>
        <stop offset="100%" stop-color="var(--fz-wall-b)"/>
      </linearGradient>
      <linearGradient id="fz-handle-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#94a3b8"/>
        <stop offset="50%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <radialGradient id="fz-cold-in" cx="50%" cy="25%" r="70%">
        <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/>
        <stop offset="60%" stop-color="${tint}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="var(--fz-body)" stop-opacity="0.9"/>
      </radialGradient>
      <linearGradient id="fz-mist-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--fz-frost)" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="var(--fz-frost)" stop-opacity="0.1"/>
      </linearGradient>
    </defs>
  `;

  if (model.freezerType === "chest") {
    const lidTransform = doorOpen ? ` transform="rotate(-19 22 25)"` : "";
    return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
      ${defs}
      ${
        doorOpen
          ? `<rect x="26" y="23.5" width="68" height="8" rx="1.5" fill="url(#fz-cold-in)" stroke="var(--fz-stroke)" stroke-width="0.9"/>
             <rect x="29" y="25" width="24" height="5" rx="1" fill="#f8fafc" stroke="var(--fz-stroke)" stroke-width="0.6" opacity="0.9"/>
             <rect x="56" y="25.5" width="16" height="4.5" rx="1" fill="#7dd3fc" opacity="0.75"/>
             <rect x="74" y="25.5" width="15" height="4.5" rx="1" fill="#bae6fd" opacity="0.85"/>`
          : ""
      }
      <!-- Chest cabinet with 3D right bevel, bottom vent grille & rubber feet -->
      <rect x="22" y="28.5" width="76" height="40.5" rx="4" fill="url(#fz-metal)" stroke="var(--fz-stroke)" stroke-width="1.3"/>
      <rect x="93" y="30" width="4" height="37.5" rx="1.5" fill="#000000" opacity="0.09"/>
      <rect x="72" y="59" width="18" height="5" rx="1" fill="var(--fz-stroke)" opacity="0.35"/>
      <rect x="27" y="69" width="8" height="5" rx="1.2" fill="var(--fz-stroke)"/>
      <rect x="85" y="69" width="8" height="5" rx="1.2" fill="var(--fz-stroke)"/>
      <!-- Heavy insulated lid with rubber gasket & chrome handle -->
      <g${lidTransform}>
        <rect x="20" y="19.5" width="80" height="9.5" rx="3" fill="var(--fz-door)" stroke="var(--fz-stroke)" stroke-width="1.3"/>
        <line x1="22" y1="27.8" x2="98" y2="27.8" stroke="var(--fz-stroke)" stroke-width="1.1" opacity="0.5"/>
        <rect x="49" y="22.5" width="22" height="3" rx="1.3" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.5"/>
      </g>
      <!-- Dark-glass OLED readout panel -->
      <rect x="30" y="39" width="30" height="14.5" rx="3" fill="#0f172a" stroke="var(--fz-stroke)" stroke-width="0.8"/>
      <circle cx="35.5" cy="46.2" r="1.6" fill="${tint}"/>
      <text x="48.5" y="49.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="${tint}">${tempBadge}</text>
      <!-- Crystal frost mark -->
      <path d="M 79 39 v 12 M 73.8 42 l 10.4 6 M 84.2 42 l -10.4 6" stroke="${tint}" stroke-width="1.5" stroke-linecap="round" opacity="0.88"/>
      ${mistSvg}
    </svg>`;
  }

  const closedDoor = `
    <rect x="33" y="6" width="54" height="62.5" rx="5" fill="url(#fz-metal)" stroke="var(--fz-stroke)" stroke-width="1.3"/>
    <!-- 3D right bevel & glossy reflection -->
    <rect x="82.5" y="8" width="3.5" height="58.5" rx="1.5" fill="#000000" opacity="0.08"/>
    <polygon points="39,8 54,8 44,66 37,66" fill="#ffffff" opacity="0.22"/>
    <!-- Compartment seam & recessed bottom vent -->
    <line x1="35" y1="26.5" x2="85" y2="26.5" stroke="var(--fz-stroke)" stroke-width="0.9" opacity="0.32"/>
    <line x1="40" y1="66" x2="80" y2="66" stroke="var(--fz-stroke)" stroke-width="1.2" opacity="0.3" stroke-dasharray="2.5 1.5"/>
    <!-- Tubular stainless steel handles -->
    <rect x="38" y="12.5" width="3.4" height="10.5" rx="1.5" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.5"/>
    <rect x="38" y="32" width="3.4" height="22" rx="1.5" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.5"/>
    <!-- Dark-glass OLED control panel -->
    <rect x="52" y="11.5" width="28" height="12.5" rx="2.8" fill="#0f172a" stroke="var(--fz-stroke)" stroke-width="0.8"/>
    <circle cx="56.8" cy="17.8" r="1.5" fill="${tint}"/>
    <text x="69" y="21" text-anchor="middle" font-size="8" font-weight="700" fill="${tint}">${tempBadge}</text>
    <!-- Crystal snowflake -->
    <path d="M 60 39 v 13 M 54.4 42.2 l 11.2 6.5 M 65.6 42.2 l -11.2 6.5" stroke="${tint}" stroke-width="1.5" stroke-linecap="round" opacity="0.88"/>
  `;

  const openDoor = `
    <!-- Illuminated interior LED bar -->
    <rect x="42" y="8.5" width="36" height="2" rx="1" fill="#ffffff" opacity="0.9"/>
    <!-- 3 translucent acrylic freezer drawers with frozen food packs inside -->
    <rect x="37" y="12" width="46" height="14.5" rx="2" fill="#e0f2fe" opacity="0.55" stroke="var(--fz-stroke)" stroke-width="0.8"/>
    <rect x="41" y="16" width="14" height="7" rx="1" fill="#bae6fd" opacity="0.85"/>
    <rect x="58" y="15" width="18" height="8" rx="1" fill="#fef3c7" opacity="0.78"/>
    <rect x="53" y="17.5" width="14" height="2.4" rx="1" fill="var(--fz-handle)"/>
    <rect x="37" y="29" width="46" height="16" rx="2" fill="#e0f2fe" opacity="0.55" stroke="var(--fz-stroke)" stroke-width="0.8"/>
    <rect x="42" y="34" width="18" height="8" rx="1" fill="#fed7aa" opacity="0.72"/>
    <rect x="63" y="33" width="15" height="9" rx="1" fill="#bbf7d0" opacity="0.7"/>
    <rect x="53" y="35.5" width="14" height="2.4" rx="1" fill="var(--fz-handle)"/>
    <rect x="37" y="48" width="46" height="17" rx="2" fill="#e0f2fe" opacity="0.55" stroke="var(--fz-stroke)" stroke-width="0.8"/>
    <rect x="41" y="53" width="22" height="9" rx="1" fill="#93c5fd" opacity="0.7"/>
    <rect x="53" y="55" width="14" height="2.4" rx="1" fill="var(--fz-handle)"/>
    <!-- 3D swung-open door on left hinges with door balconies -->
    <polygon points="33,6 13,11 13,64 33,68.5" fill="url(#fz-metal)" stroke="var(--fz-stroke)" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M16 26 L30 23.5 V27 L16 29.5 Z M16 45 L30 43.5 V47 L16 48.5 Z" fill="#e0f2fe" opacity="0.75" stroke="var(--fz-stroke)" stroke-width="0.6"/>
    <rect x="16" y="30" width="2.6" height="14" rx="1.2" fill="url(#fz-handle-g)"/>
    <!-- Digital display -->
    <rect x="53" y="12" width="26" height="11" rx="2.5" fill="#0f172a"/>
    <text x="66" y="20" text-anchor="middle" font-size="7.5" font-weight="700" fill="${tint}">${tempBadge}</text>
  `;

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    ${defs}
    <!-- Cabinet & rubber leveling feet flush on floor -->
    <rect x="33" y="6" width="54" height="62.5" rx="5" fill="var(--fz-body)" stroke="var(--fz-stroke)" stroke-width="1.3"/>
    <rect x="35.5" y="8.5" width="49" height="57.5" rx="3" fill="url(#fz-cold-in)"/>
    <rect x="38" y="68.5" width="8" height="5.5" rx="1.2" fill="var(--fz-stroke)"/>
    <rect x="74" y="68.5" width="8" height="5.5" rx="1.2" fill="var(--fz-stroke)"/>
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
