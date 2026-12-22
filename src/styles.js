// ---------------------------------------------------------------------------
// Styles (ha-* family charter: 90px illustrated header, tinted tiles, incident timeline)
// ---------------------------------------------------------------------------

export const STYLE = `
  :host {
    --fz-accent: #0284c7;
    --fz-ok: var(--success-color, #2e9e5b);
    --fz-warn: var(--warning-color, #d97706);
    --fz-crit: var(--error-color, #dc2626);
    --fz-open: #0ea5e9;
    --fz-idle: var(--secondary-text-color, #9e9e9e);
    --fz-tile: var(--secondary-background-color, rgba(127,127,127,.08));
    --fz-track: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    --fz-wall: #e8f1f7;
    --fz-wall-b: #c9dce9;
    --fz-floor: #9fb8c9;
    --fz-body: #e2e8f0;
    --fz-door: #ffffff;
    --fz-handle: #64748b;
    --fz-screen: #0f172a;
    --fz-stroke: #475569;
    --fz-cab: #e3ebf0;
    --fz-cab-b: #cdd8df;
    --fz-win: #bfe0f7;
    --fz-sky-orb: #ffd65a;
    --fz-hill: #8ccb6d;
    --fz-steel-a: #e3e7ec;
    --fz-steel-b: #ffffff;
    --fz-steel-c: #d1d8e0;
    --fz-frost: #38bdf8;
    display: block;
    min-width: 0;
  }
  ha-card { overflow: hidden; container-type: inline-size; container-name: fz-card; position: relative; }
  .icon { width: 18px; height: 18px; fill: currentColor; flex: none; }
  button:focus-visible, [role="button"]:focus-visible { outline: 2px solid var(--primary-color, var(--fz-accent)); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }
  .no-anim *, .no-anim *::before, .no-anim *::after { transition: none !important; animation: none !important; }

  .ok { --c: var(--fz-ok); }
  .open { --c: var(--fz-open); }
  .warn { --c: var(--fz-warn); }
  .crit { --c: var(--fz-crit); }
  .no_data { --c: var(--fz-idle); }
  .ink { color: color-mix(in srgb, var(--c) 68%, var(--primary-text-color)); }

  .hdr { position: relative; height: 90px; overflow: hidden; background: linear-gradient(180deg, var(--fz-wall) 0%, var(--fz-wall-b) 100%); }
  .hdr::before {
    content: ""; position: absolute; inset: 0 0 8px 38%; pointer-events: none;
    background: repeating-linear-gradient(90deg, transparent 0 18px, color-mix(in srgb, var(--fz-stroke) 8%, transparent) 18px 19px),
                repeating-linear-gradient(180deg, transparent 0 18px, color-mix(in srgb, var(--fz-stroke) 8%, transparent) 18px 19px);
    -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 30%);
    mask-image: linear-gradient(90deg, transparent 0, #000 30%);
  }
  .hdr.night {
    --fz-wall: #1f2d3b;
    --fz-wall-b: #2d3f51;
    --fz-floor: #2c3c4c;
    --fz-body: #1f2937;
    --fz-door: #2b3847;
    --fz-handle: #94a3b8;
    --fz-stroke: #64748b;
    --fz-cab: #283442;
    --fz-cab-b: #344354;
    --fz-win: #1b2f52;
    --fz-sky-orb: #f3eed2;
    --fz-hill: #1f4a3a;
    --fz-steel-a: #2d3947;
    --fz-steel-b: #435266;
    --fz-steel-c: #222b36;
    --fz-halo: rgba(0,0,0,.65);
  }
  /* The pantry fades in right of the text (see fitScene). */
  .hdr .bg { position: absolute; left: 0; top: 0; width: 100%; height: 82px;
             -webkit-mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); mask-image: linear-gradient(90deg, transparent var(--sf0, 0px), #000 var(--sf1, 34px)); }
  .hdr.has-btn .bg { left: -40px; }
  .hdr .ground {
    position: absolute; left: 0; right: 0; bottom: 0; height: 8px;
    background: repeating-linear-gradient(90deg, var(--fz-floor) 0 20px, color-mix(in srgb, var(--fz-stroke) 22%, var(--fz-floor)) 20px 21px);
    box-shadow: inset 0 1.5px 0 rgba(255,255,255,.32);
  }
  .hdr .scene { position: absolute; right: 8px; bottom: 8px; filter: drop-shadow(0 2px 4px rgba(0,0,0,.2)); }
  .hdr .scene.clickable { cursor: pointer; }
  .hdr .art-svg { display: block; }
  .hdr .head { position: absolute; left: 14px; top: 10px; right: 144px; display: flex; align-items: flex-start; gap: 12px; min-width: 0; pointer-events: none; }
  .hdr.has-btn .scene { right: 48px; }
  .hdr.has-btn .head { right: 184px; }
  .hdr .head > .badge-icon { margin-top: 4px; pointer-events: auto; }
  .hdr .titles { flex: 1 1 auto; padding-top: 4px; }
  @container fz-card (max-width: 280px) { .hdr .bg { display: none; } .hdr .scene { opacity: .35; right: -16px; } .hdr .head { right: 14px; } }

  .badge-icon {
    width: 40px; height: 40px; border-radius: 50%; flex: none; display: grid; place-items: center;
    background: color-mix(in srgb, var(--c) 18%, var(--card-background-color, #fff));
    transition: transform .18s ease, box-shadow .18s ease;
  }
  .open .badge-icon, .warn .badge-icon, .crit .badge-icon { animation: fz-badge-pulse 2s ease-in-out infinite; }
  .badge-icon.clickable { cursor: pointer; }
  .badge-icon.clickable:hover, .hdr .scene.clickable:hover { transform: scale(1.04); }
  .hdr .scene { transition: transform .18s ease; }
  .badge-icon .icon { width: 22px; height: 22px; fill: color-mix(in srgb, var(--c) 75%, var(--primary-text-color)); }
  .badge-icon ha-icon { --mdc-icon-size: 22px; color: color-mix(in srgb, var(--c) 75%, var(--primary-text-color)); }
  .titles { min-width: 0; display: flex; flex-direction: column; }
  .name { font-size: 16px; font-weight: 700; line-height: 20px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 0 6px var(--fz-halo, rgba(255,255,255,.75)); }
  .sub { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 0 6px var(--fz-halo, rgba(255,255,255,.75)); }

  .pill {
    flex: none; margin-left: auto; display: inline-flex; align-items: center; gap: 6px;
    padding: 3px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; line-height: 16px;
    background: color-mix(in srgb, var(--c) 15%, var(--card-background-color, #fff));
    border: 1px solid color-mix(in srgb, var(--c) 28%, transparent); white-space: nowrap;
  }
  .pill .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
  .crit .pill .dot, .warn .pill .dot, .open .pill .dot { animation: fz-blink 2s ease-in-out infinite; }
  .trow { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
  .trow > .name { flex: 0 1 auto; min-width: 0; }
  .trow > .pill { margin-top: -2px; }
  .pill .ink { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  [data-wrap] .trow { display: contents; }
  [data-wrap] .trow > .pill { order: 9; align-self: flex-start; max-width: 100%; box-sizing: border-box; margin: 3px 0 0; }
  [data-dot] .pill .ink { display: none; }
  [data-dot] .pill { padding: 4px 6px; }
  @container fz-card (max-width: 200px) { .pill .ink { display: none; } .pill { padding: 4px 6px; } }

  .rbtn {
    position: absolute; top: 8px; right: 10px; width: 34px; height: 34px; border-radius: 50%;
    border: 1px solid var(--divider-color, rgba(127,127,127,.3));
    background: color-mix(in srgb, var(--card-background-color, #fff) 72%, transparent);
    color: var(--secondary-text-color); display: grid; place-items: center; cursor: pointer; padding: 0;
  }
  .rbtn .icon { width: 17px; height: 17px; }
  .rbtn:hover { color: var(--primary-text-color); }

  .fz-m1 { animation: fz-drift 2s ease-out infinite; }
  .fz-m2 { animation: fz-drift 2s ease-out -.65s infinite; }
  .fz-m3 { animation: fz-drift 2s ease-out -1.3s infinite; }
  .fz-puff { transform-box: fill-box; transform-origin: center; }
  .fz-frost path { transform-box: fill-box; transform-origin: center; animation: fz-twinkle 2s ease-in-out infinite; }
  .fz-frost path:nth-child(2) { animation-delay: -.65s; }
  .fz-frost path:nth-child(3) { animation-delay: -1.3s; }
  .fz-cold { transform-box: view-box; animation: fz-wave 2s ease-in-out infinite; }
  .fz-cascade path { animation: fz-cascade 2s linear infinite; }
  .fz-cascade path:nth-child(2) { animation-delay: -1s; }
  .fz-fan { transform-box: fill-box; transform-origin: center; animation: fz-spin 1s linear infinite; }
  .fz-flake { transform-box: fill-box; transform-origin: center; animation: fz-fall 2s ease-in-out infinite; }
  .fz-led { animation: fz-blink 2s ease-in-out infinite; }
  .fz-cold-glow { animation: fz-glow 2s ease-in-out infinite; }
  .fz-light-bar { animation: fz-glow 1s ease-in-out infinite; }
  .fz-gleam { animation: fz-gleam 2s ease-in-out infinite; }
  .fz-orb { animation: fz-glow 2s ease-in-out infinite; }
  .fz-hum { animation: fz-hum .5s ease-in-out infinite; }
  .fz-steam { animation: fz-steam 2s ease-out infinite; }
  @keyframes fz-steam { 0% { opacity: 0; transform: translateY(3px); } 40% { opacity: .9; } 100% { opacity: 0; transform: translateY(-5px); } }
  .fz-drip { animation: fz-drip 1s ease-in infinite; }
  .fz-drip.q1 { animation-delay: -.33s; }
  .fz-drip.q2 { animation-delay: -.67s; }
  @keyframes fz-drip { 0% { opacity: 0; transform: translateY(0); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(10px); } }
  .fz-alert-ring { animation: fz-alert-ring 2s ease-in-out infinite; }
  @keyframes fz-drift { 0% { opacity: 0; transform: translate(0, -1px); } 35% { opacity: .95; } 100% { opacity: 0; transform: translate(10px, 3px); } }
  @keyframes fz-twinkle { 0%, 100% { opacity: .28; transform: scale(.45) rotate(0deg); } 50% { opacity: 1; transform: scale(1.2) rotate(45deg); } }
  @keyframes fz-wave { 0%, 100% { opacity: .45; transform: translateX(-5px); } 50% { opacity: .98; transform: translateX(5px); } }
  @keyframes fz-cascade { 0% { opacity: .15; stroke-dashoffset: 14; } 50% { opacity: .65; } 100% { opacity: .15; stroke-dashoffset: 0; } }
  @keyframes fz-spin { to { transform: rotate(360deg); } }
  @keyframes fz-fall { 0%, 100% { opacity: .4; transform: translateY(-2px) rotate(0deg); } 50% { opacity: 1; transform: translateY(4px) rotate(35deg); } }
  @keyframes fz-glow { 0%, 100% { opacity: .68; } 50% { opacity: 1; } }
  @keyframes fz-gleam { 0%, 100% { stroke-opacity: .3; } 50% { stroke-opacity: .75; } }
  @keyframes fz-hum { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-.35px); } }
  @keyframes fz-alert-ring { 0%, 100% { opacity: .25; } 50% { opacity: .95; } }
  @keyframes fz-badge-pulse { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--c) 35%, transparent); } 50% { box-shadow: 0 0 0 5px color-mix(in srgb, var(--c) 0%, transparent); } }
  @keyframes fz-blink { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }

  .body { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 10px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  @container fz-card (max-width: 300px) { .grid { grid-template-columns: 1fr; } }

  .tile { padding: 10px 12px; border-radius: 10px; background: var(--fz-tile); min-width: 0; display: flex; flex-direction: column; gap: 2px; transition: transform .18s ease, background-color .18s ease; }
  .tile.clickable { cursor: pointer; }
  .tile.clickable:hover { transform: translateY(-1px); }
  .tile.hl { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--c) 45%, transparent); }
  .tile .lbl { font-size: 11px; font-weight: 600; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tile.hl .lbl { color: var(--ink, color-mix(in srgb, var(--c) 72%, var(--primary-text-color))); }
  .tile .val { font-size: 18px; font-weight: 700; line-height: 22px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tile .note { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .strip { padding: 10px 12px; border-radius: 10px; background: var(--fz-tile); }
  .strip-head { display: flex; justify-content: space-between; gap: 8px; font-size: 11px; font-weight: 600; color: var(--secondary-text-color); margin-bottom: 8px; }
  .strip-head strong { color: var(--primary-text-color); }
  .dots { display: grid; grid-template-columns: repeat(30, minmax(0, 1fr)); gap: 3px; align-items: center; justify-items: center; height: 16px; }
  .day-dot { width: 100%; max-width: 9px; aspect-ratio: 1; border-radius: 50%; background: var(--fz-track); }
  .day-dot.warn { background: var(--fz-warn); transform: scale(1.25); }
  .day-dot.crit { background: var(--fz-crit); transform: scale(1.35); }
  .day-dot.today:not(.warn):not(.crit) { background: color-mix(in srgb, var(--primary-text-color) 28%, transparent); }
  .day-dot.today.warn, .day-dot.today.crit { animation: fz-glow 2s ease-in-out infinite; }
  .strip-ax { display: flex; justify-content: space-between; font-size: 10px; color: var(--secondary-text-color); margin-top: 6px; }

  .list-box { padding: 10px 12px; border-radius: 10px; background: var(--fz-tile); display: flex; flex-direction: column; gap: 6px; }
  .sec-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11px; font-weight: 600; color: var(--secondary-text-color); }
  .sec-head strong { color: var(--primary-text-color); }
  .inc-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; }
  .inc-date { font-weight: 600; }
  .inc-peak.crit { color: var(--fz-crit); font-weight: 700; }
  .inc-peak.warn { color: var(--fz-warn); font-weight: 700; }

  .mini-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; min-width: 0; }
  .ring-wrap { position: relative; width: 40px; height: 40px; flex: none; display: grid; place-items: center; }
  .ring-wrap.clickable { cursor: pointer; }
  .ring-svg { transform: rotate(-90deg); display: block; }
  .ring-track { fill: none; stroke: var(--fz-track); stroke-width: 4; }
  .ring-val { fill: none; stroke: var(--c); stroke-width: 4; stroke-linecap: round; transition: stroke-dasharray .3s ease; }
  .mini.warn .ring-val, .mini.crit .ring-val { animation: fz-glow 2s ease-in-out infinite; }
  .ring-pct { position: absolute; font-size: 10px; font-weight: 700; }
  .mini-info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .mini-top { display: flex; align-items: center; gap: 6px; min-width: 0; }
  .mini-name { font-size: 14px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mini-sub { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .mini-acts { display: flex; align-items: center; gap: 6px; flex: none; }
  .mini-acts .rbtn { position: static; width: 32px; height: 32px; flex: none; }

  .stack { display: grid; grid-template-rows: minmax(0, 1fr); }
  .stack > * { grid-area: 1 / 1; min-width: 0; }
  .veil { position: relative; background: color-mix(in srgb, var(--card-background-color, #fff) 55%, transparent); z-index: 2; }
  .popup { position: relative; align-self: start; z-index: 3; background: var(--card-background-color, #fff); border-radius: 12px; box-shadow: 0 8px 28px rgba(0,0,0,.18); overflow: hidden; }
`;
