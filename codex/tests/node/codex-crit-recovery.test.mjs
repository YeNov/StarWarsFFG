/**
 * The Codex "Roll Resilience" button on a Critical Injury rolls the character's
 * Resilience check to heal it. Its difficulty is the injury's severity, as the
 * rules for recovering from Critical Injuries set it.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

import { resilienceCheckPool } from "../../scripts/codex-crit-recovery.js";

const read = (path) => fs.readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

const skill = { characteristic: "Brawn", rank: 1, boost: 0, setback: 0, remsetback: 0, advantage: 0,
  dark: 0, light: 0, failure: 0, threat: 0, success: 0 };
const brawn = { value: 3 };

test("the Resilience check rolls as many difficulty dice as the injury's severity", () => {
  for (const severity of [1, 2, 3, 4]) {
    assert.equal(resilienceCheckPool(skill, brawn, severity).dice.difficulty, severity);
  }
});

test("the Resilience check keeps the character's own pool", () => {
  const { dice, upgrades } = resilienceCheckPool({ ...skill, boost: 1, advantage: 2 }, brawn, 2);
  assert.equal(dice.ability, 3);
  assert.equal(upgrades, 1);
  assert.equal(dice.boost, 1);
  assert.equal(dice.advantage, 2);
  assert.equal(dice.force, 0);
  assert.equal(dice.triumph, 0);
  assert.equal(dice.despair, 0);
});

test("a missing or unreadable severity falls back to one difficulty die", () => {
  // CriticalInjuryDataModel's initial severity is 1.
  for (const severity of [undefined, null, "", "abc"]) {
    assert.equal(resilienceCheckPool(skill, brawn, severity).dice.difficulty, 1);
  }
  assert.equal(resilienceCheckPool(skill, brawn, "3").dice.difficulty, 3);
  assert.equal(resilienceCheckPool(skill, brawn, -2).dice.difficulty, 0);
});

test("the Roll Resilience button builds its pool from the injury's severity", () => {
  const source = read("scripts/codex-sheets.js");
  const start = source.indexOf('root.querySelectorAll(".cdx-inj-resilience")');
  assert.ok(start >= 0, "the Roll Resilience handler is bound");
  const body = source.slice(start, source.indexOf('root.querySelectorAll(".cdx-inj-medfail")', start));
  assert.match(body, /resilienceCheckPool\(skill, characteristic, item\.system\?\.severity\)/);
  assert.match(body, /new DicePoolFFG\(dice\)/);
});
