// ---------------------------------------------------------------------------
// SVG illustrations: Nordic steel upright & chest freezer in a tiled kitchen
// (inspired by ha-smart-appliance-card: kitchen backdrop, sparkles & cold flow)
// ---------------------------------------------------------------------------
import { clamp } from "./helpers.js";

const sparklePath = (cx, cy, r = 2.6) => {
  const i = (r * 0.28).toFixed(2);
  return `<path d="M${cx} ${cy - r} L${(cx + Number(i)).toFixed(2)} ${(cy - Number(i)).toFixed(2)} L${cx + r} ${cy} L${(cx + Number(i)).toFixed(2)} ${(cy + Number(i)).toFixed(2)} L${cx} ${cy + r} L${(cx - Number(i)).toFixed(2)} ${(cy + Number(i)).toFixed(2)} L${cx - r} ${cy} L${(cx - Number(i)).toFixed(2)} ${(cy - Number(i)).toFixed(2)} Z"/>`;
};

const oledPanel = (x, y, w, h, tint, tempBadge, anim, alert = false) => `
  ${alert && anim ? `<rect x="${x - 1}" y="${y - 1}" width="${w + 2}" height="${h + 2}" rx="3" fill="none" stroke="${tint}" stroke-width="1.2" class="fz-alert-ring"/>` : ""}
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.4" fill="#1d2632" stroke="var(--fz-stroke)" stroke-width="0.65"/>
  <circle cx="${x + 4.8}" cy="${y + h / 2}" r="1.45" fill="${tint}" class="${anim ? "fz-led" : ""}"/>
  <text x="${x + w * 0.62}" y="${y + h * 0.73}" text-anchor="middle" font-size="7.3" font-weight="700" fill="${tint}">${tempBadge}</text>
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
  return `<g class="fz-flake"><path d="M${cx} ${cy - s} v${s * 2} M${xL} ${yU} l${spanX} ${spanY} M${xR} ${yU} l-${spanX} ${spanY}" stroke="${tint}" stroke-width="1.35" stroke-linecap="round" opacity="0.78"/></g>`;
};

const renderDrawer = (y, h, packs) => {
  const items = packs
    .map(([px, pw, ph, pcol]) => `<rect x="${px}" y="${y + h - ph - 1.4}" width="${pw}" height="${ph}" rx="1" fill="${pcol}" opacity="0.9"/>`)
    .join("");
  return `
    <rect x="44.5" y="${y}" width="45" height="${h}" rx="1.6" fill="#e0f2fe" opacity="0.58" stroke="var(--fz-stroke)" stroke-width="0.65"/>
    ${items}
    <rect x="45" y="${y}" width="44" height="1.8" rx="0.6" fill="#ffffff" opacity="0.6"/>
    <rect x="59" y="${y + 4}" width="16" height="2" rx="1" fill="var(--fz-handle)" opacity="0.85"/>
  `;
};

const kitchenBackdrop = (animate = true) => `
  <!-- Kitchen wall cupboards & window with sun/moon orb behind the appliance -->
  <g opacity="0.88">
    <rect x="1" y="2" width="16" height="16" rx="1.5" fill="var(--fz-cab)" stroke="var(--fz-cab-b)" stroke-width="0.7"/>
    <rect x="19" y="2" width="16" height="16" rx="1.5" fill="var(--fz-cab)" stroke="var(--fz-cab-b)" stroke-width="0.7"/>
    <rect x="97" y="3" width="27" height="20" rx="1.6" fill="var(--fz-win)" stroke="#ffffff" stroke-width="1.2" opacity="0.92"/>
    <circle cx="115" cy="9.5" r="2.5" fill="var(--fz-sky-orb)" class="${animate ? "fz-orb" : ""}"/>
    <line x1="110.5" y1="3" x2="110.5" y2="23" stroke="#ffffff" stroke-width="1" opacity="0.75"/>
  </g>
`;

export const freezerArtSvg = (model, { width = 128, height = 74, animate = true } = {}) => {
  const isCrit = model.status === "crit";
  const isWarn = model.status === "warn";
  const isAlert = isWarn || isCrit;
  const doorOpen = !!(model.doorOpenNow || model.status === "open");
  const cooling = animate && model.powerW !== null && model.powerW > 10;
  const mist = animate && (doorOpen || isAlert);
  const tint = isCrit ? "var(--fz-crit)" : isWarn ? "var(--fz-warn)" : "var(--fz-frost)";
  const tempBadge = model.tempC !== null ? `${Math.round(model.tempC)}°` : "—";

  const coldUnderflow = animate
    ? `<g class="fz-cold" fill="none" stroke="${tint}" stroke-width="1.35" stroke-linecap="round" opacity="0.7">
         <path d="M44 72.4q3.5-2.2 7 0t7 0"/>
         <path d="M68 72.4q3.5-2.2 7 0t7 0"/>
       </g>`
    : "";

  const mistSvg = mist
    ? `<g class="fz-mist">
         <path d="M 99 24 Q 110 20 115 28" fill="none" stroke="url(#fz-mist-g)" stroke-width="1.9" stroke-linecap="round" class="fz-m1"/>
         <path d="M 102 38 Q 114 34 119 42" fill="none" stroke="url(#fz-mist-g)" stroke-width="1.9" stroke-linecap="round" class="fz-m2"/>
         <path d="M 99 52 Q 110 49 115 56" fill="none" stroke="url(#fz-mist-g)" stroke-width="1.5" stroke-linecap="round" class="fz-m3"/>
         <circle cx="105" cy="31" r="1.4" fill="${tint}" class="fz-puff fz-m1"/>
         <circle cx="107" cy="46" r="1.2" fill="${tint}" class="fz-puff fz-m2"/>
       </g>`
    : "";

  const frostSparkles = (coords) =>
    `<g class="${animate ? "fz-frost" : ""}" fill="${tint}">
       ${coords.map(([sx, sy, sr]) => sparklePath(sx, sy, sr)).join("")}
     </g>`;

  const defs = `
    <defs>
      <linearGradient id="fz-steel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--fz-steel-a)"/>
        <stop offset="48%" stop-color="var(--fz-steel-b)"/>
        <stop offset="100%" stop-color="var(--fz-steel-c)"/>
      </linearGradient>
      <linearGradient id="fz-handle-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#94a3b8"/>
        <stop offset="50%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#64748b"/>
      </linearGradient>
      <radialGradient id="fz-cold-in" cx="50%" cy="22%" r="72%">
        <stop offset="0%" stop-color="#f0f9ff" stop-opacity="0.96"/>
        <stop offset="55%" stop-color="${tint}" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="var(--fz-steel-c)" stop-opacity="0.95"/>
      </radialGradient>
      <linearGradient id="fz-mist-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${tint}" stop-opacity="0.88"/>
        <stop offset="100%" stop-color="${tint}" stop-opacity="0.08"/>
      </linearGradient>
    </defs>
  `;

  if (model.freezerType === "chest") {
    const chestOpenInterior = doorOpen
      ? `
        <polygon points="24,26.5 33,8.5 97,8.5 92,26.5" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.15" stroke-linejoin="round"/>
        <polygon points="27,24.5 34.5,11 93.5,11 89.5,24.5" fill="#f8fafc" stroke="var(--fz-stroke)" stroke-width="0.65" opacity="0.92"/>
        <rect x="44" y="12.2" width="38" height="1.8" rx="0.9" fill="#bae6fd" class="${animate ? "fz-cold-glow" : ""}"/>
        <rect x="33" y="25.5" width="4" height="3.5" rx="0.6" fill="#64748b"/>
        <rect x="81" y="25.5" width="4" height="3.5" rx="0.6" fill="#64748b"/>
        <polygon points="24,29 29,23.5 90,23.5 95,29" fill="url(#fz-cold-in)" stroke="var(--fz-stroke)" stroke-width="0.9" stroke-linejoin="round"/>
        <rect x="31" y="24.6" width="25" height="4.2" rx="0.9" fill="#f8fafc" stroke="var(--fz-stroke)" stroke-width="0.5"/>
        <rect x="59" y="24.8" width="15" height="4" rx="0.9" fill="#7dd3fc" stroke="var(--fz-stroke)" stroke-width="0.45"/>
        <rect x="76" y="24.8" width="12" height="4" rx="0.9" fill="#fed7aa" stroke="var(--fz-stroke)" stroke-width="0.45"/>
      `
      : `
        <rect x="22" y="20" width="75" height="9.2" rx="3.2" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.15"/>
        <line x1="24" y1="28" x2="95" y2="28" stroke="var(--fz-stroke)" stroke-width="0.9" opacity="0.45"/>
        <rect x="49" y="23" width="21" height="2.6" rx="1.2" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.45"/>
      `;

    return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
      ${defs}
      ${kitchenBackdrop(animate)}
      <ellipse cx="59.5" cy="73.2" rx="39" ry="1.8" fill="#000000" opacity="0.16"/>
      ${coldUnderflow}
      <g class="${cooling ? "fz-hum" : ""}">
        ${chestOpenInterior}
        <rect x="24" y="29" width="71" height="40" rx="4.2" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.15"/>
        <path d="M 30 33 h 24" stroke="#ffffff" stroke-width="2.6" stroke-opacity="0.45" stroke-linecap="round" class="${animate ? "fz-gleam" : ""}"/>
        <path d="M 70 58.5 H 88 M 70 61 H 88 M 70 63.5 H 88" stroke="var(--fz-stroke)" stroke-width="1.05" stroke-linecap="round" opacity="0.45"/>
        <rect x="29" y="69" width="7.5" height="4.8" rx="1.1" fill="var(--fz-stroke)"/>
        <rect x="82.5" y="69" width="7.5" height="4.8" rx="1.1" fill="var(--fz-stroke)"/>
        ${oledPanel(31, 39.5, 30, 13.5, tint, tempBadge, animate, isAlert)}
        ${crystalGlyph(77, 46, 5, tint)}
        ${frostSparkles([
          [86, 38, 2.2],
          [66, 52, 2],
          [85, 53, 1.8],
        ])}
      </g>
      ${mistSvg}
    </svg>`;
  }

  const openInteriorShell = `
    <rect x="42.5" y="16.5" width="49" height="50.5" rx="2.5" fill="url(#fz-cold-in)" stroke="var(--fz-stroke)" stroke-width="0.8" class="${animate ? "fz-cold-glow" : ""}"/>
    <rect x="49" y="17.2" width="36" height="1.8" rx="0.9" fill="#ffffff" opacity="0.92" class="${animate ? "fz-light-bar" : ""}"/>
    <g class="${animate ? "fz-fan" : ""}" fill="${tint}" opacity="0.75">
      <ellipse cx="67" cy="18" rx="2.6" ry="0.7"/>
      <ellipse cx="67" cy="18" rx="0.7" ry="2.6"/>
    </g>
  `;

  const coldCascade = animate
    ? `<g class="fz-cascade" fill="none" stroke="${tint}" stroke-width="1.1" stroke-linecap="round" opacity="0.5">
         <path d="M51 22 q2 5 0 10 t0 10" stroke-dasharray="4 3"/>
         <path d="M83 24 q-2 5 0 10 t0 10" stroke-dasharray="4 3"/>
       </g>`
    : "";

  const openDoorWing = (sparkles) => `
    ${coldCascade}
    <polygon points="40.5,16 20.5,19 20.5,65 40.5,69" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.15" stroke-linejoin="round"/>
    <line x1="39" y1="16.8" x2="39" y2="68" stroke="#94a3b8" stroke-width="1.3"/>
    <path d="M23.5 28 L37 26 V29.5 L23.5 31.5 Z M23.5 47 L37 45.5 V49 L23.5 50.5 Z" fill="#e0f2fe" opacity="0.82" stroke="var(--fz-stroke)" stroke-width="0.55"/>
    <rect x="18.7" y="29" width="2.2" height="18" rx="1" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.45"/>
    ${frostSparkles(sparkles)}
  `;

  const renderShelf = (y, items) => `
    ${items}
    <rect x="44" y="${y}" width="46" height="1.6" rx="0.6" fill="#ffffff" opacity="0.86" stroke="var(--fz-stroke)" stroke-width="0.4"/>
  `;

  const closedDoor =
    model.freezerType === "fridge"
      ? `
        <rect x="40.5" y="16" width="53" height="53" rx="4.5" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.15"/>
        <!-- Two-compartment split & twin handles inspired by ha-smart-appliance-card -->
        <line x1="41" y1="47.5" x2="93" y2="47.5" stroke="var(--fz-stroke)" stroke-width="1.1"/>
        <line x1="41.5" y1="48.6" x2="92.5" y2="48.6" stroke="#ffffff" stroke-opacity="0.45" stroke-width="0.7"/>
        <path d="M 52 19 v 25 M 52 51 v 15" stroke="#ffffff" stroke-width="3.2" stroke-opacity="0.45" stroke-linecap="round" class="${animate ? "fz-gleam" : ""}"/>
        <rect x="44.5" y="20" width="2.8" height="23" rx="1.4" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.45"/>
        <rect x="44.5" y="51.5" width="2.8" height="13.5" rx="1.4" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.45"/>
        ${frostSparkles([
          [70, 27, 2.5],
          [81, 36, 2],
          [74, 58, 2.4],
        ])}
      `
      : `
        <rect x="40.5" y="16" width="53" height="53" rx="4.5" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.15"/>
        <!-- Signature vertical frosted glass gleam from ha-smart-appliance-card -->
        <path d="M 52 19 v 46" stroke="#ffffff" stroke-width="3.2" stroke-opacity="0.45" stroke-linecap="round" class="${animate ? "fz-gleam" : ""}"/>
        <!-- Brushed stainless vertical pull handle -->
        <rect x="44.5" y="21" width="2.8" height="35" rx="1.4" fill="url(#fz-handle-g)" stroke="var(--fz-stroke)" stroke-width="0.45"/>
        ${crystalGlyph(69, 34, 5.2, tint)}
        ${frostSparkles([
          [78, 43, 2.4],
          [63, 52, 2.7],
          [76, 61, 2.1],
        ])}
        <line x1="47" y1="66.2" x2="87" y2="66.2" stroke="var(--fz-stroke)" stroke-width="1.1" stroke-dasharray="2.4 1.4" opacity="0.32"/>
      `;

  const openDoor =
    model.freezerType === "fridge"
      ? `
        ${openInteriorShell}
        ${renderShelf(
          30,
          `<rect x="47.5" y="20.5" width="8.5" height="9.5" rx="1" fill="#f8fafc" stroke="var(--fz-stroke)" stroke-width="0.45"/>
           <rect x="49.5" y="19" width="4" height="1.6" rx="0.5" fill="#38bdf8"/>
           <rect x="48" y="23.5" width="7.5" height="3" fill="#bae6fd"/>
           <rect x="59.5" y="19.8" width="5.5" height="10.2" rx="1.8" fill="#6ee7b7" stroke="var(--fz-stroke)" stroke-width="0.45"/>
           <rect x="68.5" y="23.5" width="8" height="6.5" rx="1.2" fill="#fef3c7" stroke="var(--fz-stroke)" stroke-width="0.45"/>
           <rect x="79.5" y="24.5" width="8" height="5.5" rx="1" fill="#bfdbfe" stroke="var(--fz-stroke)" stroke-width="0.45"/>`,
        )}
        ${renderShelf(
          44,
          `<rect x="48" y="33.5" width="7" height="10.5" rx="1.2" fill="#fed7aa" stroke="var(--fz-stroke)" stroke-width="0.45"/>
           <rect x="58.5" y="36.5" width="8.5" height="7.5" rx="1.4" fill="#fbcfe8" stroke="var(--fz-stroke)" stroke-width="0.45"/>
           <rect x="70.5" y="38" width="16" height="6" rx="2" fill="#e0e7ff" stroke="var(--fz-stroke)" stroke-width="0.45"/>`,
        )}
        <rect x="44.5" y="48" width="45" height="17.2" rx="1.8" fill="#dcfce7" opacity="0.62" stroke="var(--fz-stroke)" stroke-width="0.65"/>
        <circle cx="53.5" cy="59.2" r="4.1" fill="#4ade80" opacity="0.9"/>
        <circle cx="59.5" cy="58.5" r="3.5" fill="#22c55e" opacity="0.9"/>
        <circle cx="70.5" cy="59.5" r="3.4" fill="#fb923c" opacity="0.9"/>
        <circle cx="80" cy="59.8" r="3.1" fill="#f87171" opacity="0.9"/>
        <rect x="45" y="48" width="44" height="1.8" rx="0.6" fill="#ffffff" opacity="0.65"/>
        <rect x="59" y="51.2" width="16" height="2" rx="1" fill="var(--fz-handle)" opacity="0.85"/>
        ${openDoorWing([
          [84, 23, 2],
          [80, 36, 2.2],
          [84, 54, 1.8],
        ])}
      `
      : `
        ${openInteriorShell}
        ${renderDrawer(20.5, 14, [
          [48, 13, 7.5, "#bae6fd"],
          [64, 16, 8, "#fef3c7"],
          [82, 5, 6.5, "#fbcfe8"],
        ])}
        ${renderDrawer(36, 14.5, [
          [49, 17, 8, "#fed7aa"],
          [69, 15, 8.5, "#bbf7d0"],
        ])}
        ${renderDrawer(52, 13.8, [
          [48, 20, 7.8, "#93c5fd"],
          [71, 14, 7, "#e9d5ff"],
        ])}
        ${openDoorWing([
          [84, 24, 2],
          [79, 44, 2.2],
          [83, 58, 1.8],
        ])}
      `;

  return `<svg class="art-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    ${defs}
    ${kitchenBackdrop(animate)}
    <ellipse cx="67" cy="73.2" rx="28" ry="1.8" fill="#000000" opacity="0.15"/>
    ${coldUnderflow}
    <g class="${cooling ? "fz-hum" : ""}">
      <!-- Appliance shell & leveling feet flush on tiled strip -->
      <rect x="40.5" y="5" width="53" height="64" rx="5" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.15"/>
      <rect x="45.5" y="69" width="7" height="4.8" rx="1.1" fill="var(--fz-stroke)"/>
      <rect x="81.5" y="69" width="7" height="4.8" rx="1.1" fill="var(--fz-stroke)"/>
      <!-- Permanent upper control fascia so temperature readout stays mounted even when door opens -->
      <rect x="40.5" y="5" width="53" height="11" rx="4" fill="url(#fz-steel)" stroke="var(--fz-stroke)" stroke-width="1.1"/>
      ${oledPanel(53.5, 6.8, 27, 7.6, tint, tempBadge, animate, isAlert)}
      ${doorOpen ? openDoor : closedDoor}
    </g>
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

// Full-width kitchen behind the title: a worktop run with base units, a shelf of jars and a
// pendant lamp. A failing freezer (critical) leaves a meltwater puddle with falling drips.
export const kitchenWallSvg = (model, { animate = true } = {}) => {
  const melting = model.status === "crit";
  const jars = [
    [268, 8, "#f4c27a"],
    [280, 10, "#a7d3a0"],
    [294, 7, "#f2a7a0"],
  ]
    .map(([x, h, c]) => `<rect x="${x}" y="${64 - h}" width="8" height="${h}" rx="2" fill="${c}" opacity=".6"/><rect x="${x + 1}" y="${63 - h}" width="6" height="2" rx=".8" fill="var(--fz-cab-b)"/>`)
    .join("");
  const puddle = melting
    ? `<ellipse cx="530" cy="80.6" rx="40" ry="2.2" fill="#38bdf8" opacity=".5"/>
       <g fill="#7dd3fc">${[0, 1, 2]
         .map((i) => `<circle class="${animate ? `fz-drip q${i}` : ""}" cx="${514 + i * 14}" cy="70" r="1.1"/>`)
         .join("")}</g>`
    : "";
  return `<svg class="bg" viewBox="0 0 600 82" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    ${jars}
    <g class="${animate ? "fz-steam" : ""}" fill="none" stroke="var(--fz-cab-b)" stroke-width="1.2" stroke-linecap="round"><path d="M392 48q-2-3 0-6M398 48q-2-3 0-6"/></g>
    <path d="M384 64v-9q0-4 4-4h10q4 0 4 4v9Z" fill="var(--fz-cab-b)"/><path d="M402 55q5 0 5 4" fill="none" stroke="var(--fz-cab-b)" stroke-width="1.6"/>
    <g fill="var(--fz-cab)" stroke="var(--fz-cab-b)" stroke-width=".8">
      <rect x="250" y="66" width="56" height="16" rx="1.5"/><rect x="308" y="66" width="56" height="16" rx="1.5"/><rect x="366" y="66" width="56" height="16" rx="1.5"/>
    </g>
    <path d="M246 64h180v3H246z" fill="var(--fz-cab-b)"/>
    <g stroke="var(--fz-handle)" stroke-width="1.4" stroke-linecap="round" opacity=".6"><path d="M272 71h12M330 71h12M388 71h12"/></g>
    ${puddle}
  </svg>`;
};
