export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha'

export type AbilityScores = Record<AbilityKey, number>

export type SkillKey =
  | 'acrobatics'
  | 'animalHandling'
  | 'arcana'
  | 'athletics'
  | 'deception'
  | 'history'
  | 'insight'
  | 'intimidation'
  | 'investigation'
  | 'medicine'
  | 'nature'
  | 'perception'
  | 'performance'
  | 'persuasion'
  | 'religion'
  | 'sleightOfHand'
  | 'stealth'
  | 'survival'

export interface SkillDefinition {
  key: SkillKey
  ability: AbilityKey
}

export type SizeKey = 'small' | 'medium'

export interface RaceDefinition {
  key: string
  abilityBonuses: Partial<AbilityScores>
  /** speed in meters, following the pt-BR SRD conversion (9m/7.5m) */
  speed: number
  size: SizeKey
  skillProficiencies?: SkillKey[]
  /** whether to render race.<key>.armorProficiencies (list lives in i18n only) */
  hasArmorProficiencies?: boolean
  /** whether to render race.<key>.weaponProficiencies (list lives in i18n only) */
  hasWeaponProficiencies?: boolean
}

export interface ClassSpellcasting {
  ability: AbilityKey
  cantripsKnown: number
  /** 1st-level spell slots at level 1 */
  spellSlotsLevel1: number
  /** how many 1st-level spells go into the spellbook/known list (e.g. Wizard) vs prepared from full list (e.g. Cleric) */
  spellSelectionMode: 'known' | 'preparedFromFull'
  /** fixed count for 'known' casters; ignored for 'preparedFromFull' (computed from ability mod + level) */
  spellsKnownOrPreparedCount?: number
  /** full 1st-20th level table (PHB class table), reference-only — this app only builds level-1 characters */
  levelProgression?: ClassLevelProgression[]
}

export interface ClassLevelProgression {
  level: number
  /** absent for non-caster classes (e.g. Fighter without a caster subclass), which only need level + features */
  cantripsKnown?: number
  /** spell slots by spell level, index 0 = 1st circle through index 8 = 9th circle */
  spellSlots?: number[]
  /** only present for 'known' casters, whose known-spell count varies per level (PHB table column); 'preparedFromFull' casters compute this instead */
  spellsKnown?: number
  /** Warlock-only: Eldritch Invocations known at this level */
  invocationsKnown?: number
  /** Sorcerer-only: Sorcery Points available at this level */
  sorceryPoints?: number
  /** Barbarian-only: Rages available per day at this level; 'unlimited' at level 20 */
  ragesPerDay?: number | 'unlimited'
  /** Barbarian-only: bonus damage added while raging at this level */
  rageDamageBonus?: number
}

/** level-gated feature reference; text lives at class.<classKey>.features.<key>.{name,description} */
export interface ClassFeature {
  key: string
  level: number
}

/** one pick within a class's exclusive-resource pool (fighting style option, maneuver, invocation, ...) */
export interface ExclusiveResourceOption {
  key: string
  /** minimum class/subclass level to pick this option, when the source data specifies one */
  levelMin: number | null
}

/** a pool of choices unique to a class, e.g. estilos_de_luta, manobras, invocacoes_misticas */
export interface ExclusiveResource {
  key: string
  options: ExclusiveResourceOption[]
}

/**
 * spellcasting granted by a "third-caster" subclass (Eldritch Knight, Arcane
 * Trickster) rather than by the base class itself. RollCall lets these be
 * planned from level 1 even though `grantedAtLevel` (3 in the SRD) means they
 * aren't actually usable yet — see `isStepComplete` in wizard/validation.ts,
 * which treats this spell selection as optional rather than required.
 */
export interface SubclassSpellcasting extends ClassSpellcasting {
  grantedAtLevel: number
  /** class whose spell list this subclass draws from, e.g. 'mago' for Eldritch Knight */
  spellListClassKey: string
  /** restricts the level 1+ spell list to these schools; cantrips are unrestricted per SRD */
  restrictedSchools: SpellSchoolKey[]
}

/** text lives at class.<classKey>.subclasses.<key>.{name,description} and ...features.<featureKey>.* */
export interface SubclassDefinition {
  key: string
  hasSpellcasting: boolean
  spellcasting?: SubclassSpellcasting
  features: ClassFeature[]
  /** spell keys (into SPELLS) granted automatically at the given class level — always
   * known/prepared, don't count against the class's normal spell limits, and may fall
   * outside the class's normal spell list (e.g. a Cleric domain granting a Wizard spell) */
  grantedSpellsByLevel: Record<number, string[]>
}

/**
 * one independent starting-equipment choice (e.g. "armor" or "secondary weapon");
 * text lives at class.<classKey>.equipment.<groupKey>.<optionKey>.{label,items}
 */
export interface EquipmentChoiceGroup {
  key: string
  optionKeys: string[]
}

export interface ClassDefinition {
  key: string
  hitDie: number
  /** key ability score(s) recommended for this class (PHB class table) — distinct from savingThrows */
  primaryAbilities: AbilityKey[]
  savingThrows: AbilityKey[]
  /** count of translated proficiency-list entries at class.<key>.armorProficiencies etc, for display only */
  skillChoices: {
    count: number
    options: SkillKey[]
  }
  startingEquipment: EquipmentChoiceGroup[]
  spellcasting?: ClassSpellcasting
  /** per-level non-spellcasting resource progression (e.g. Barbarian's Rage count/damage); spellcasting classes use ClassSpellcasting.levelProgression instead */
  levelProgression?: ClassLevelProgression[]
  features: ClassFeature[]
  exclusiveResources: ExclusiveResource[]
  subclasses: SubclassDefinition[]
}

export interface BackgroundDefinition {
  key: string
  skillProficiencies: SkillKey[]
  /** number of extra languages granted, chosen freely by the player */
  languages: number
  goldPieces: number
  /** whether to render background.<key>.toolProficiencies (list lives in i18n only) */
  hasToolProficiencies: boolean
}

export type SpellSchoolKey =
  | 'abjuration'
  | 'conjuration'
  | 'divination'
  | 'enchantment'
  | 'evocation'
  | 'illusion'
  | 'necromancy'
  | 'transmutation'

export type CastingTimeCategory = 'action' | 'bonusAction' | 'reaction' | 'other'

export interface SpellDefinition {
  key: string
  level: number
  school: SpellSchoolKey
  ritual: boolean
  concentration: boolean
  /** bucketed from the free-text casting time (spell.<key>.castingTime in i18n) for filtering */
  castingTimeCategory: CastingTimeCategory
  classes: string[]
  components: {
    verbal: boolean
    somatic: boolean
    /** whether a material component is required; the description text lives at spell.<key>.materialComponent */
    material: boolean
  }
}

export type CoinKey = 'pc' | 'ps' | 'pe' | 'po' | 'pp'

export interface Cost {
  value: number
  coin: CoinKey
}

export type WeaponCategoryKey = 'simpleMelee' | 'simpleRanged' | 'martialMelee' | 'martialRanged'

export type DamageTypeKey = 'bludgeoning' | 'piercing' | 'slashing'

export type WeaponPropertyKey =
  | 'finesse'
  | 'light'
  | 'heavy'
  | 'twoHanded'
  | 'versatile'
  | 'thrown'
  | 'ammunition'
  | 'reach'
  | 'reload'
  | 'special'

export interface WeaponProperty {
  key: WeaponPropertyKey
  /** raw numeric fragment from the source data (range, versatile die, ...), untranslated */
  detail?: string
}

export interface WeaponDefinition {
  key: string
  category: WeaponCategoryKey
  cost: Cost
  damage: { dice: string; type: DamageTypeKey } | null
  weightKg: number
  properties: WeaponProperty[]
}

/** every creature is proficient with its own unarmed strikes (PHB rule) — not SRD equipment, so it lives here rather than in the generated WEAPONS list */
export const UNARMED_STRIKE_WEAPON: WeaponDefinition = {
  key: 'ataque_desarmado',
  category: 'simpleMelee',
  cost: { value: 0, coin: 'pc' },
  damage: { dice: '1', type: 'bludgeoning' },
  weightKg: 0,
  properties: [],
}

export type ArmorCategoryKey = 'light' | 'medium' | 'heavy' | 'shield'

export interface ArmorDefinition {
  key: string
  category: ArmorCategoryKey
  cost: Cost
  baseAC: number | null
  bonusAC: number | null
  addsDexModifier: boolean
  maxDexBonus: number | null
  strengthRequirement: number | null
  stealthDisadvantage: boolean
  weightKg: number
}

/** artisan/specialTool cover several distinct named tools that each need a separate proficiency; kit is a catch-all for standalone proficiency kits with no shared category rule text */
export type ToolCategoryKey = 'artisan' | 'musicalInstrument' | 'gamingSet' | 'kit' | 'specialTool'

export interface ToolDefinition {
  key: string
  category: ToolCategoryKey
  cost: Cost
  /** null for negligible-weight items (e.g. a deck of cards) */
  weightKg: number | null
}

export interface Character {
  name: string
  raceKey: string | null
  classKey: string | null
  subclassKey: string | null
  backgroundKey: string | null
  abilityScores: AbilityScores
  skillProficiencies: SkillKey[]
  /** equipment-group key -> chosen option key */
  equipmentChoices: Record<string, string>
  /** weapon-slot id (group:option:itemIndex[#pick]) -> chosen WeaponDefinition key, for generic "any simple/martial weapon" starting-equipment items */
  weaponSlotChoices: Record<string, string>
  /** tool-slot id (group:option:itemIndex, or background:itemIndex) -> chosen ToolDefinition key, for generic "any artisan's tool/musical instrument" starting-equipment items */
  toolSlotChoices: Record<string, string>
  /** exclusive-resource key (e.g. estilos_de_luta) -> chosen option key(s); single-pick resources hold exactly one */
  resourceChoices: Record<string, string[]>
  selectedSpells: string[]
  currentHp: number | null
  /** session-tracked counters, editable post-save on the shared character page */
  tempHp: number
  spellSlotsUsedLevel1: number
  ragesUsed: number
  /** hit-die value gained at each level above 1 (rolled or averaged, player's choice at level-up) — character level is derived as hpGains.length + 1 */
  hpGains: number[]
}

export const ABILITY_KEYS: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha']

export const SKILLS: SkillDefinition[] = [
  { key: 'acrobatics', ability: 'dex' },
  { key: 'animalHandling', ability: 'wis' },
  { key: 'arcana', ability: 'int' },
  { key: 'athletics', ability: 'str' },
  { key: 'deception', ability: 'cha' },
  { key: 'history', ability: 'int' },
  { key: 'insight', ability: 'wis' },
  { key: 'intimidation', ability: 'cha' },
  { key: 'investigation', ability: 'int' },
  { key: 'medicine', ability: 'wis' },
  { key: 'nature', ability: 'int' },
  { key: 'perception', ability: 'wis' },
  { key: 'performance', ability: 'cha' },
  { key: 'persuasion', ability: 'cha' },
  { key: 'religion', ability: 'int' },
  { key: 'sleightOfHand', ability: 'dex' },
  { key: 'stealth', ability: 'dex' },
  { key: 'survival', ability: 'wis' },
]

export function abilityModifier(score: number): number {
  return Math.floor((score - 10) / 2)
}

export function formatModifier(mod: number): string {
  return mod >= 0 ? `+${mod}` : `${mod}`
}

export const PROFICIENCY_BONUS_LEVEL_1 = 2
