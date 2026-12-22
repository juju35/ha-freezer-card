// ---------------------------------------------------------------------------
// The room of the illustrated header: a pantry
// ---------------------------------------------------------------------------

const sceneR = (x, y, w, h, fill, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${r ? ` rx="${r}"` : ""} ${extra}/>`;
const sceneP = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const sceneL = (d, stroke, w = 1, extra = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const sceneO = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const sceneSeq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

// Behind the title, up to the appliance (drawn apart, 128 px at the right end): shelves of preserves with a teapot, bags
// of flour and apples, crates of vegetables on the floor. A failing freezer (critical) leaves a meltwater puddle with
// falling drips.
export const pantrySvg = (model, { animate = true, night = false } = {}) => {
  const k = (day, dark) => (night ? dark : day);
  const shelf = k("#c99a68", "#7a5a40");
  const jar = ([color, x]) => sceneR(x, 6, 10, 14, k("#fff", "#93a5b5"), 2, 'opacity=".75"') + sceneR(x, 9.5, 10, 10.5, color, 2) + sceneR(x + 0.5, 4, 9, 3, "#c9a227", 0.8);
  const bag = ([x, color]) => sceneP(`M${x} 44V34l2 -3h7l2 3v10Z`, color, 'stroke="#b9a37c" stroke-width=".7"') + sceneL(`M${x + 3} 38h5`, "#a58a5c", 0.9);
  const crate = (x, inside) => inside + sceneR(x, 60, 43, 22, k("#d9a86a", "#7a5a40"), 1) + sceneL(`M${x} 67h43M${x} 74h43`, k("#a57a4e", "#4a3524"), 1.2);
  const carrots = sceneSeq(6, (i) => sceneP(`M${370 + i * 6.3} 62l2.5 -11h2.5l2 11Z`, "#ff8a2b") + sceneL(`M${373.7 + i * 6.3} 51l-2 -5M${373.7 + i * 6.3} 51l2 -5`, "#4aa564", 1.3));
  const potatoes = sceneSeq(6, (i) => sceneO(420 + i * 6.3, 60 - (i % 2) * 2, 4.3, k("#e9d6a0", "#b8a474"), 'stroke="#c4a860" stroke-width=".6"'));
  const puddle =
    model.status === "crit"
      ? `<ellipse cx="530" cy="80.6" rx="40" ry="2.2" fill="#38bdf8" opacity=".6"/>
       <g fill="#7dd3fc">${sceneSeq(3, (i) => `<circle class="${animate ? `fz-drip q${i}` : ""}" cx="${514 + i * 14}" cy="70" r="1.1"/>`)}</g>`
      : "";
  return `<svg class="bg" viewBox="0 0 600 82" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    ${sceneR(366, 20, 94, 3.5, shelf, 1)}${sceneR(366, 44, 94, 3.5, shelf, 1)}
    ${[["#e2574c", 370], ["#f2b03d", 383], ["#6bb04f", 396], ["#8f4b6b", 409], ["#e8890c", 422]].map(jar).join("")}
    ${sceneP("M439 20v-7q0 -4 4 -4h8q4 0 4 4v7Z", k("#5f8fb8", "#4a6f92"))}${sceneL("M455 12q4 0 4 4", k("#5f8fb8", "#4a6f92"), 1.6)}${sceneL("M439 14l-3 -3M445 8h4", k("#5f8fb8", "#4a6f92"), 1.6)}
    <g class="${animate ? "fz-steam" : ""}">${sceneL("M445 6q-2 -2 0 -4M450 6q-2 -2 0 -4", k("#9fb8c9", "#8b98a8"), 1.2)}</g>
    ${[[370, k("#fff3dc", "#a89c84")], [384, k("#f3d9b8", "#9c8a70")], [398, k("#dfeccb", "#8f9c7c")]].map(bag).join("")}
    ${[[418, 0], [426, 2], [434, 1], [442, 2], [450, 0]].map(([x, c]) => sceneO(x, 39.5, 4.5, ["#d9402f", "#6bb04f", "#f0a030"][c])).join("")}
    ${crate(368, carrots)}${crate(415, potatoes)}
    ${puddle}
  </svg>`;
};

// Where the picture starts, on the screen: a pill going past it on the title row takes its own line instead of covering
// the shelves. Infinity without a picture (hidden on a narrow card).
export const sceneEdge = (hdr) => {
  const box = hdr.querySelector(".bg")?.getBoundingClientRect?.();
  if (!box?.width) return Infinity;
  return box.right - 234 * Math.max(box.width / 600, 1);
};

// The picture fades in right of the header's text, whatever its length and the card's width: --sf0 and --sf1 are where
// the fade starts and ends in the picture. `limit`: the share of the picture the text may cover at most.
export const fitScene = (root, text, limit) => {
  const banner = root?.querySelector?.(".hdr");
  const box = banner?.querySelector?.(".bg")?.getBoundingClientRect?.();
  if (!box?.width || !banner.style?.setProperty) return;
  let end = 0;
  for (const n of banner.querySelectorAll(text)) {
    const range = document.createRange();
    range.selectNodeContents(n);
    end = Math.max(end, Math.min(n.getBoundingClientRect().right, range.getBoundingClientRect().right));
  }
  const from = Math.round(Math.min(Math.max(end - box.left - 4, 0), box.width * limit));
  banner.style.setProperty("--sf0", `${from}px`);
  banner.style.setProperty("--sf1", `${from + Math.round(box.width * 0.15)}px`);
};
