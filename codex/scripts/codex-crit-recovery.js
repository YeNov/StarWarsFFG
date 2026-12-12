/**
 * The dice for a character's Resilience check to heal a Critical Injury.
 *
 * The check's difficulty is the injury's severity (one difficulty die per point).
 * The rest is the character's own Resilience pool: ability dice for the higher of
 * the characteristic and the skill rank, upgraded by the lower, plus what the skill
 * adds (boost, setback, symbols).
 *
 * Pure and dependency-free, so node tests can import it.
 *
 * @param {object} skill            actor.system.skills.Resilience
 * @param {object} characteristic   the characteristic the skill uses
 * @param {unknown} severity        the injury's system.severity
 * @returns {{dice: object, upgrades: number}} DicePoolFFG constructor data, and how many
 *   ability dice to upgrade afterwards
 */
export function resilienceCheckPool(skill, characteristic, severity) {
  const value = characteristic?.value ?? 0;
  const rank = skill?.rank ?? 0;
  return {
    dice: {
      ability: Math.max(value, rank),
      difficulty: severityDice(severity),
      boost: skill.boost, setback: skill.setback, remsetback: skill.remsetback,
      force: skill.force ?? 0, advantage: skill.advantage, dark: skill.dark, light: skill.light,
      failure: skill.failure, threat: skill.threat, success: skill.success,
      triumph: skill?.triumph ?? 0, despair: skill?.despair ?? 0,
    },
    upgrades: Math.min(value, rank),
  };
}

/** Difficulty dice for a severity; 1 (the data model's initial severity) when it is not a number. */
function severityDice(severity) {
  const n = severity === null || severity === "" ? NaN : Number(severity);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 1;
}
