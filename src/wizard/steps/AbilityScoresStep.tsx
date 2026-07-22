import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RACES } from '../../data/races'
import { ABILITY_KEYS, abilityModifier, formatModifier, type AbilityKey } from '../../types/character'
import { computeFinalAbilityScores } from '../../domain/calculations'
import { useWizard } from '../WizardContext'
import { STANDARD_ARRAY } from '../validation'
import './steps.css'

export function AbilityScoresStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const [armedValue, setArmedValue] = useState<number | null>(null)
  const race = RACES.find((r) => r.key === character.raceKey) ?? null
  const finalScores = race
    ? computeFinalAbilityScores(character.abilityScores, race.abilityBonuses)
    : character.abilityScores

  const usedValues = Object.values(character.abilityScores).filter((v) => v > 0)

  function handleChipClick(value: number) {
    setArmedValue(armedValue === value ? null : value)
  }

  function handleSlotClick(ability: AbilityKey, currentValue: number) {
    if (armedValue !== null) {
      dispatch({ type: 'SET_ABILITY_SCORE', ability, value: armedValue })
      setArmedValue(null)
      return
    }
    if (currentValue > 0) {
      dispatch({ type: 'SET_ABILITY_SCORE', ability, value: 0 })
    }
  }

  return (
    <div className="step">
      <h2>{t('wizard.steps.abilityScores')}</h2>
      <p className="helper-text">{t('wizard.abilityScores.instructions')}</p>

      <div className="ability-pool">
        {STANDARD_ARRAY.map((value) => {
          const isUsed = usedValues.includes(value)
          const isArmed = armedValue === value
          return (
            <button
              key={value}
              type="button"
              className={
                'ability-chip' +
                (isUsed ? ' ability-chip--used' : '') +
                (isArmed ? ' ability-chip--armed' : '')
              }
              disabled={isUsed}
              onClick={() => handleChipClick(value)}
            >
              {value}
            </button>
          )
        })}
      </div>

      <div className="selection-grid">
        {ABILITY_KEYS.map((ability) => {
          const currentValue = character.abilityScores[ability]
          const bonus = race?.abilityBonuses[ability] ?? 0
          const hasValue = currentValue > 0
          return (
            <button
              key={ability}
              type="button"
              className={
                'ability-slot' +
                (hasValue ? ' ability-slot--filled' : '') +
                (armedValue !== null && !hasValue ? ' ability-slot--droppable' : '')
              }
              onClick={() => handleSlotClick(ability, currentValue)}
            >
              <span className="ability-slot__name">{t(`ability.${ability}`)}</span>
              <span className="ability-slot__value">{hasValue ? currentValue : '—'}</span>
              {hasValue && (
                <span className="helper-text">
                  {bonus !== 0 ? `${formatModifier(bonus)} racial → ` : ''}
                  {finalScores[ability]} ({formatModifier(abilityModifier(finalScores[ability]))})
                </span>
              )}
              <span className="ability-slot__hint">{t(`abilityHint.${ability}`)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
