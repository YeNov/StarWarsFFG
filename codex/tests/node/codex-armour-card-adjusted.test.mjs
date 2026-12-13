import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

// Paths are relative to the Codex package root (codex/ here, the module repository later).
const read = (path) => fs.readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

const combatTemplate = read("templates/parts/cdx-combat.html");

/** The text of the armour card's stat column whose label is `label`. */
function armourStatColumn(label) {
  const armourSection = combatTemplate.slice(combatTemplate.indexOf("item.type '==' 'armour'"));
  const column = armourSection.match(new RegExp(`<span class="cdx-sc-k">${label}</span><span class="cdx-sc-v">(.*?)</span></div>`));
  assert.ok(column, `armour card has a ${label} column`);
  return column[1];
}

// Qualities, attachments and their modifications add to an armour's soak and defence through
// `system.<stat>.adjusted` (item-adjustments.js). The card printed only `.value`, so a Defence
// (or Soak) modification on an attachment never showed in the inventory.
for (const [label, stat] of [["SOAK", "soak"], ["DEF", "defence"]]) {
  test(`Codex armour card shows the adjusted ${stat} beside the base value`, () => {
    const column = armourStatColumn(label);
    assert.match(column, new RegExp(`^\\{\\{item\\.system\\.${stat}\\.value\\}\\}`));
    assert.match(column, new RegExp(`\\(\\{\\{item\\.system\\.${stat}\\.adjusted\\}\\}\\)`));
    assert.match(column, new RegExp(`ne item\\.system\\.${stat}\\.value item\\.system\\.${stat}\\.adjusted`));
  });
}
