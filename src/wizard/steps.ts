import type { ClassDefinition, SubclassDefinition } from '../types/character'
import { MULTI_PICK_RESOURCE_COUNTS, SINGLE_PICK_RESOURCE_KEYS } from './resourcePickConfig'

export type WizardStep =
  | 'race'
  | 'class'
  | 'subclass'
  | 'background'
  | 'abilityScores'
  | 'skills'
  | 'equipment'
  | 'spells'
  | 'finalSheet'

export function buildStepList(
  selectedClass: ClassDefinition | null,
  selectedSubclass: SubclassDefinition | null,
): WizardStep[] {
  const steps: WizardStep[] = ['race', 'class']
  const hasPickableResource = selectedClass?.exclusiveResources.some(
    (r) => SINGLE_PICK_RESOURCE_KEYS.includes(r.key) || r.key in MULTI_PICK_RESOURCE_COUNTS,
  )
  if (selectedClass && (selectedClass.subclasses.length > 0 || hasPickableResource)) {
    steps.push('subclass')
  }
  steps.push('background', 'abilityScores', 'skills', 'equipment')
  if (selectedClass?.spellcasting || selectedSubclass?.spellcasting) {
    steps.push('spells')
  }
  steps.push('finalSheet')
  return steps
}
