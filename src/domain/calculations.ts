import {
  SKILLS,
  abilityModifier,
  type AbilityKey,
  type AbilityScores,
  type SkillKey,
} from '../types/character'
import type {
  ClassDefinition,
  RaceDefinition,
  BackgroundDefinition,
  SubclassDefinition,
  WeaponDefinition,
} from '../types/character'

/** Pure D&D 5e level-1 derived-stat rules. No UI or i18n concerns belong here. */

export function computeFinalAbilityScores(
  baseScores: AbilityScores,
  raceBonuses: Partial<AbilityScores>,
): AbilityScores {
  const result = { ...baseScores }
  for (const key of Object.keys(raceBonuses) as AbilityKey[]) {
    result[key] = baseScores[key] + (raceBonuses[key] ?? 0)
  }
  return result
}

export function computeHitPoints(hitDie: number, conScore: number): number {
  return hitDie + abilityModifier(conScore)
}

/**
 * Total max HP through the character's current level: the level-1 max plus,
 * for each level gained above 1, a hit-die value (rolled or averaged — chosen
 * by the player at level-up time and stored in `hpGains`) plus CON mod.
 */
export function computeMaxHitPointsForLevel(
  hitDie: number,
  conScore: number,
  hpGains: number[],
): number {
  const conMod = abilityModifier(conScore)
  return computeHitPoints(hitDie, conScore) + hpGains.reduce((sum, gain) => sum + gain + conMod, 0)
}

export function computeArmorClass(dexScore: number): number {
  return 10 + abilityModifier(dexScore)
}

export function computeInitiative(dexScore: number): number {
  return abilityModifier(dexScore)
}

export function computeSkillBonus(
  skillKey: SkillKey,
  abilityScores: AbilityScores,
  proficientSkills: SkillKey[],
  proficiencyBonus: number,
): number {
  const skill = SKILLS.find((s) => s.key === skillKey)
  if (!skill) return 0
  const base = abilityModifier(abilityScores[skill.ability])
  const isProficient = proficientSkills.includes(skillKey)
  return isProficient ? base + proficiencyBonus : base
}

export function computePassivePerception(
  abilityScores: AbilityScores,
  proficientSkills: SkillKey[],
  proficiencyBonus: number,
): number {
  return 10 + computeSkillBonus('perception', abilityScores, proficientSkills, proficiencyBonus)
}

export function computeSavingThrowBonus(
  ability: AbilityKey,
  abilityScores: AbilityScores,
  classDefinition: ClassDefinition | null,
  proficiencyBonus: number,
): number {
  const base = abilityModifier(abilityScores[ability])
  const isProficient = classDefinition?.savingThrows.includes(ability) ?? false
  return isProficient ? base + proficiencyBonus : base
}

export function computeSpellSaveDc(spellcastingAbilityScore: number, proficiencyBonus: number): number {
  return 8 + proficiencyBonus + abilityModifier(spellcastingAbilityScore)
}

export function computeSpellAttackBonus(spellcastingAbilityScore: number, proficiencyBonus: number): number {
  return proficiencyBonus + abilityModifier(spellcastingAbilityScore)
}

/** prepared-spell count for 'preparedFromFull' casters (cleric, druid): ability mod + level, minimum 1 */
export function computePreparedSpellCount(spellcastingAbilityScore: number, level: number): number {
  return Math.max(1, abilityModifier(spellcastingAbilityScore) + level)
}

/**
 * Merges the fixed skill proficiencies granted by race/background with the
 * player-chosen class skills. `classChosenSkills` must hold only the skills
 * picked in the Skills step, not the full final list — race/background
 * grants are derived here instead of being duplicated into wizard state.
 */
export function computeAllSkillProficiencies(
  classChosenSkills: SkillKey[],
  race: RaceDefinition | null,
  background: BackgroundDefinition | null,
): SkillKey[] {
  const granted = new Set<SkillKey>([
    ...(race?.skillProficiencies ?? []),
    ...(background?.skillProficiencies ?? []),
    ...classChosenSkills,
  ])
  return [...granted]
}

/**
 * Spell keys granted automatically by the chosen subclass at character level
 * (e.g. a Cleric domain's bonus cantrip and always-prepared domain spells).
 * These may fall outside the class's normal spell list and don't count
 * against its known/prepared limits.
 */
export function computeGrantedSpellKeys(
  subclass: SubclassDefinition | null,
  level = 1,
): string[] {
  return subclass?.grantedSpellsByLevel[level] ?? []
}

/**
 * Merges the player-chosen spells with the ones granted automatically by the
 * subclass, for display on the final character sheet.
 */
export function computeKnownSpellKeys(
  selectedSpells: string[],
  subclass: SubclassDefinition | null,
): string[] {
  return [
    ...new Set([
      ...selectedSpells,
      ...computeGrantedSpellKeys(subclass, 0),
      ...computeGrantedSpellKeys(subclass, 1),
    ]),
  ]
}

/** universal 5e proficiency bonus progression — same formula for every class */
export function computeProficiencyBonusForLevel(level: number): number {
  return 2 + Math.floor((level - 1) / 4)
}

/**
 * STR for melee, DEX for ranged, higher of the two for finesse weapons.
 * Weapon proficiency is assumed: starting equipment only ever offers weapons
 * a class is already proficient with, so every equipped weapon gets the
 * proficiency bonus in computeWeaponAttackBonus below.
 */
function resolveWeaponAbilityModifier(weapon: WeaponDefinition, abilityScores: AbilityScores): number {
  const strMod = abilityModifier(abilityScores.str)
  const dexMod = abilityModifier(abilityScores.dex)
  const isRanged = weapon.category === 'simpleRanged' || weapon.category === 'martialRanged'
  if (isRanged) return dexMod
  const hasFinesse = weapon.properties.some((p) => p.key === 'finesse')
  return hasFinesse ? Math.max(strMod, dexMod) : strMod
}

export function computeWeaponAttackBonus(
  weapon: WeaponDefinition,
  abilityScores: AbilityScores,
  proficiencyBonus: number,
): number {
  return proficiencyBonus + resolveWeaponAbilityModifier(weapon, abilityScores)
}

export function computeWeaponDamageModifier(weapon: WeaponDefinition, abilityScores: AbilityScores): number {
  return resolveWeaponAbilityModifier(weapon, abilityScores)
}
