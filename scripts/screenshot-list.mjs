// README screenshots (PNG) and animations (GIF) rendered by scripts/screenshots.mjs into screenshots/.
import { baseConfig, critConfig, fridgeConfig, fridgeOpenConfig, openConfig } from "./mock-states.mjs";

const pair = (base, other = "dark") => [
  { ...base, theme: other === "dark" ? "light" : "dark" },
  { ...base, file: `${base.file}-${other}`, theme: other === "dark" ? "dark" : "light" },
];

export const shots = [
  ...pair({ file: "card", type: "freezer-card", width: 460, config: baseConfig }),
  ...pair({ file: "card-open", type: "freezer-card", width: 460, config: openConfig }),
  ...pair({ file: "card-crit", type: "freezer-card", width: 460, config: critConfig }),
  ...pair({ file: "card-fridge", type: "freezer-card", width: 460, config: fridgeConfig }),
  ...pair({ file: "card-narrow", type: "freezer-card", width: 238, config: openConfig }),
  ...pair({ file: "mini-card", type: "freezer-mini-card", width: 380, config: baseConfig }),
  ...pair({ file: "mini-card-zoom", type: "freezer-mini-card", width: 460, config: openConfig, clicks: ["[data-zoom]"] }),
];

export const gifs = [
  ...pair({ file: "door-open", type: "freezer-card", width: 460, config: openConfig, scene: true }),
  ...pair({ file: "fridge-open", type: "freezer-card", width: 460, config: fridgeOpenConfig, scene: true }),
];
