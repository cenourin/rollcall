import type { ClassDefinition, SubclassDefinition } from '../types/character'

export type SubclassSpellcastingSummary =
  | { kind: 'own'; level: number }
  | { kind: 'borrowed'; level: number; spellListClassKey: string }
  | { kind: 'bonus' }
  | { kind: 'classCasts' }
  | { kind: 'noneWithResource' }
  | { kind: 'none' }

/**
 * Classifies how a subclass relates to spellcasting so the UI can explain it accurately:
 * half-casters (Paladin oaths, Ranger conclaves) model their own delayed spellcasting via
 * `subclass.spellcasting` with `spellListClassKey` pointing back at their own class, while
 * third-casters (Eldritch Knight, Arcane Trickster) point at a different class's list. Full
 * casters (Cleric domains, Warlock patrons, etc.) have `hasSpellcasting` true with no
 * `spellcasting` object — they just add bonus spells on top of the class's own casting.
 * When a subclass adds nothing on top, whether it "doesn't cast" depends on the base class:
 * Wizard schools/Bard colleges/Druid circles/Sorcerer origins sit on an already-casting class
 * (`classDef.spellcasting`), while Fighter/Rogue/Monk/Barbarian archetypes (outside their
 * casting subclasses) genuinely add no spellcasting at all.
 */
export function classifySubclassSpellcasting(
  classDef: ClassDefinition,
  subclass: SubclassDefinition,
): SubclassSpellcastingSummary {
  if (subclass.spellcasting) {
    const { grantedAtLevel, spellListClassKey } = subclass.spellcasting
    return spellListClassKey === classDef.key
      ? { kind: 'own', level: grantedAtLevel }
      : { kind: 'borrowed', level: grantedAtLevel, spellListClassKey }
  }
  if (subclass.hasSpellcasting) {
    return { kind: 'bonus' }
  }
  if (classDef.spellcasting) {
    return { kind: 'classCasts' }
  }
  return classDef.exclusiveResources.length > 0 ? { kind: 'noneWithResource' } : { kind: 'none' }
}
