// ---------------------------------------------------------------------------
// Registration
// ---------------------------------------------------------------------------
import { pickerDefine } from "./card-picker.js";
import { FreezerCard, FreezerMiniCard } from "./cards.js";
import { VERSION } from "./core.js";
import { FreezerCardEditor, FreezerMiniCardEditor } from "./visual-editors.js";

export const define = (name, cls) => {
  if (!customElements.get(name)) pickerDefine(name, cls);
};

define("freezer-card", FreezerCard);
define("freezer-mini-card", FreezerMiniCard);
define("freezer-card-editor", FreezerCardEditor);
define("freezer-mini-card-editor", FreezerMiniCardEditor);

window.customCards = window.customCards || [];
for (const card of [
  {
    type: "freezer-card",
    name: "Freezer & Fridge Card",
    description: "Illustrated freezer and fridge card tracking temperature, door openings, excursion durations and 30-day incident history.",
  },
  {
    type: "freezer-mini-card",
    name: "Freezer & Fridge Mini Card",
    description: "Compact freezer and fridge temperature ring, incident count and zoom to the full card.",
  },
]) {
  if (!window.customCards.some((c) => c.type === card.type)) {
    window.customCards.push({ ...card, preview: true, documentationURL: "https://github.com/juju35/ha-freezer-card" });
  }
}

console.info(`%c FREEZER-CARD %c v${VERSION} `, "color: white; background: #0284c7; font-weight: 700;", "color: #0284c7; background: white; font-weight: 700;");
