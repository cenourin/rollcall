import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import type { AbilityKey, Character, SkillKey } from '../types/character'
import { CLASSES } from '../data/classes'
import { buildStepList, type WizardStep } from './steps'

const initialCharacter: Character = {
  name: '',
  raceKey: null,
  classKey: null,
  subclassKey: null,
  backgroundKey: null,
  // 0 is a sentinel for "not yet assigned" — real ability scores start at 8 (standard array minimum)
  abilityScores: { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 },
  skillProficiencies: [],
  equipmentChoices: {},
  weaponSlotChoices: {},
  toolSlotChoices: {},
  resourceChoices: {},
  selectedSpells: [],
  currentHp: null,
  tempHp: 0,
  spellSlotsUsedLevel1: 0,
  ragesUsed: 0,
  hpGains: [],
}

interface WizardState {
  character: Character
  currentStepIndex: number
}

type WizardAction =
  | { type: 'SET_NAME'; name: string }
  | { type: 'SET_RACE'; raceKey: string }
  | { type: 'SET_CLASS'; classKey: string }
  | { type: 'SET_SUBCLASS'; subclassKey: string }
  | { type: 'SET_BACKGROUND'; backgroundKey: string }
  | { type: 'SET_ABILITY_SCORE'; ability: AbilityKey; value: number }
  | { type: 'SET_CLASS_SKILLS'; skills: SkillKey[] }
  | { type: 'SET_EQUIPMENT_CHOICE'; groupKey: string; optionKey: string }
  | { type: 'SET_WEAPON_SLOT_CHOICE'; slotId: string; weaponKey: string | null }
  | { type: 'SET_TOOL_SLOT_CHOICE'; slotId: string; toolKey: string | null }
  | { type: 'SET_RESOURCE_CHOICE'; resourceKey: string; optionKey: string }
  | { type: 'TOGGLE_RESOURCE_CHOICE'; resourceKey: string; optionKey: string }
  | { type: 'TOGGLE_SPELL'; spellKey: string }
  | { type: 'GO_NEXT' }
  | { type: 'GO_BACK' }
  | { type: 'GO_TO_STEP'; index: number }

function reducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case 'SET_NAME':
      return { ...state, character: { ...state.character, name: action.name } }
    case 'SET_RACE':
      return { ...state, character: { ...state.character, raceKey: action.raceKey } }
    case 'SET_CLASS':
      return {
        ...state,
        character: {
          ...state.character,
          classKey: action.classKey,
          subclassKey: null,
          equipmentChoices: {},
          weaponSlotChoices: {},
          toolSlotChoices: {},
          resourceChoices: {},
          selectedSpells: [],
        },
      }
    case 'SET_SUBCLASS':
      return { ...state, character: { ...state.character, subclassKey: action.subclassKey } }
    case 'SET_BACKGROUND':
      return { ...state, character: { ...state.character, backgroundKey: action.backgroundKey } }
    case 'SET_ABILITY_SCORE':
      return {
        ...state,
        character: {
          ...state.character,
          abilityScores: { ...state.character.abilityScores, [action.ability]: action.value },
        },
      }
    case 'SET_CLASS_SKILLS':
      // holds only the class-chosen skills; race/background grants are derived
      // via computeAllSkillProficiencies rather than merged into this list
      return {
        ...state,
        character: { ...state.character, skillProficiencies: action.skills },
      }
    case 'SET_EQUIPMENT_CHOICE':
      return {
        ...state,
        character: {
          ...state.character,
          equipmentChoices: {
            ...state.character.equipmentChoices,
            [action.groupKey]: action.optionKey,
          },
        },
      }
    case 'SET_WEAPON_SLOT_CHOICE': {
      const next = { ...state.character.weaponSlotChoices }
      if (action.weaponKey === null) delete next[action.slotId]
      else next[action.slotId] = action.weaponKey
      return {
        ...state,
        character: { ...state.character, weaponSlotChoices: next },
      }
    }
    case 'SET_TOOL_SLOT_CHOICE': {
      const next = { ...state.character.toolSlotChoices }
      if (action.toolKey === null) delete next[action.slotId]
      else next[action.slotId] = action.toolKey
      return {
        ...state,
        character: { ...state.character, toolSlotChoices: next },
      }
    }
    case 'SET_RESOURCE_CHOICE':
      return {
        ...state,
        character: {
          ...state.character,
          resourceChoices: {
            ...state.character.resourceChoices,
            [action.resourceKey]: [action.optionKey],
          },
        },
      }
    case 'TOGGLE_RESOURCE_CHOICE': {
      const current = state.character.resourceChoices[action.resourceKey] ?? []
      const has = current.includes(action.optionKey)
      return {
        ...state,
        character: {
          ...state.character,
          resourceChoices: {
            ...state.character.resourceChoices,
            [action.resourceKey]: has
              ? current.filter((k) => k !== action.optionKey)
              : [...current, action.optionKey],
          },
        },
      }
    }
    case 'TOGGLE_SPELL': {
      const has = state.character.selectedSpells.includes(action.spellKey)
      return {
        ...state,
        character: {
          ...state.character,
          selectedSpells: has
            ? state.character.selectedSpells.filter((s) => s !== action.spellKey)
            : [...state.character.selectedSpells, action.spellKey],
        },
      }
    }
    case 'GO_NEXT':
      return { ...state, currentStepIndex: state.currentStepIndex + 1 }
    case 'GO_BACK':
      return { ...state, currentStepIndex: Math.max(0, state.currentStepIndex - 1) }
    case 'GO_TO_STEP':
      return { ...state, currentStepIndex: action.index }
    default:
      return state
  }
}

interface WizardContextValue {
  character: Character
  steps: WizardStep[]
  currentStepIndex: number
  currentStep: WizardStep
  dispatch: React.Dispatch<WizardAction>
}

const WizardContext = createContext<WizardContextValue | null>(null)

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    character: initialCharacter,
    currentStepIndex: 0,
  })

  const selectedClass = useMemo(
    () => CLASSES.find((c) => c.key === state.character.classKey) ?? null,
    [state.character.classKey],
  )
  const selectedSubclass = useMemo(
    () => selectedClass?.subclasses.find((s) => s.key === state.character.subclassKey) ?? null,
    [selectedClass, state.character.subclassKey],
  )
  const steps = useMemo(
    () => buildStepList(selectedClass, selectedSubclass),
    [selectedClass, selectedSubclass],
  )
  const currentStepIndex = Math.min(state.currentStepIndex, steps.length - 1)

  const value: WizardContextValue = {
    character: state.character,
    steps,
    currentStepIndex,
    currentStep: steps[currentStepIndex],
    dispatch,
  }

  return <WizardContext.Provider value={value}>{children}</WizardContext.Provider>
}

export function useWizard() {
  const ctx = useContext(WizardContext)
  if (!ctx) throw new Error('useWizard must be used within a WizardProvider')
  return ctx
}
