import type { Character } from '../types/character'
import { CLASSES } from '../data/classes'
import { RACES } from '../data/races'
import { computeFinalAbilityScores, computePreparedSpellCount } from '../domain/calculations'
import { MULTI_PICK_RESOURCE_COUNTS, SINGLE_PICK_RESOURCE_KEYS } from './resourcePickConfig'
import type { WizardStep } from './steps'

const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8]

export function isStepComplete(step: WizardStep, character: Character): boolean {
  switch (step) {
    case 'race':
      return character.raceKey !== null
    case 'class':
      return character.classKey !== null
    case 'subclass': {
      const classDef = CLASSES.find((c) => c.key === character.classKey)
      if (!classDef) return true
      if (classDef.subclasses.length > 0 && character.subclassKey === null) return false
      const singlePickResources = classDef.exclusiveResources.filter((r) =>
        SINGLE_PICK_RESOURCE_KEYS.includes(r.key),
      )
      const singleOk = singlePickResources.every(
        (r) => (character.resourceChoices[r.key]?.length ?? 0) === 1,
      )
      const multiPickResources = classDef.exclusiveResources.filter((r) => r.key in MULTI_PICK_RESOURCE_COUNTS)
      const multiOk = multiPickResources.every(
        (r) => (character.resourceChoices[r.key]?.length ?? 0) === MULTI_PICK_RESOURCE_COUNTS[r.key],
      )
      return singleOk && multiOk
    }
    case 'background':
      return character.backgroundKey !== null
    case 'abilityScores': {
      const values = Object.values(character.abilityScores).sort((a, b) => a - b)
      const expected = [...STANDARD_ARRAY].sort((a, b) => a - b)
      return values.every((v, i) => v === expected[i])
    }
    case 'skills': {
      const classDef = CLASSES.find((c) => c.key === character.classKey)
      if (!classDef) return false
      return character.skillProficiencies.length === classDef.skillChoices.count
    }
    case 'equipment': {
      const classDef = CLASSES.find((c) => c.key === character.classKey)
      if (!classDef) return false
      return classDef.startingEquipment.every(
        (group) => character.equipmentChoices[group.key] || group.optionKeys.length === 1,
      )
    }
    case 'spells': {
      const classDef = CLASSES.find((c) => c.key === character.classKey)
      if (!classDef?.spellcasting) return true
      const race = RACES.find((r) => r.key === character.raceKey)
      const finalScores = computeFinalAbilityScores(character.abilityScores, race?.abilityBonuses ?? {})
      const requiredLeveled =
        classDef.spellcasting.spellSelectionMode === 'preparedFromFull'
          ? computePreparedSpellCount(finalScores[classDef.spellcasting.ability], 1)
          : classDef.spellcasting.spellsKnownOrPreparedCount!
      return character.selectedSpells.length === classDef.spellcasting.cantripsKnown + requiredLeveled
    }
    case 'finalSheet':
      return true
    default:
      return false
  }
}

export { STANDARD_ARRAY }
