import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CLASSES } from '../../data/classes'
import { RACES } from '../../data/races'
import { ABILITY_KEYS, abilityModifier, formatModifier, type AbilityKey } from '../../types/character'
import {
  computeFinalAbilityScores,
  computeSpellAttackBonus,
  computeSpellSaveDc,
} from '../../domain/calculations'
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

  const classDef = CLASSES.find((c) => c.key === character.classKey) ?? null
  const subclass = classDef?.subclasses.find((s) => s.key === character.subclassKey) ?? null
  const spellcasting = classDef?.spellcasting ?? subclass?.spellcasting ?? null
  const spellcastingAssigned = spellcasting
    ? character.abilityScores[spellcasting.ability] > 0
    : false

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

      {spellcasting && (
        <div className="spellcasting-summary">
          <span className="spellcasting-summary__item">
            <span className="spellcasting-summary__label">
              {t('wizard.abilityScores.spellcastingAbility')}
            </span>
            <span className="spellcasting-summary__value">
              {t(`ability.${spellcasting.ability}`)}
            </span>
          </span>
          <span className="spellcasting-summary__item">
            <span className="spellcasting-summary__label">{t('wizard.finalSheet.spellSaveDc')}</span>
            <span className="spellcasting-summary__value">
              {spellcastingAssigned ? computeSpellSaveDc(finalScores[spellcasting.ability]) : '—'}
            </span>
          </span>
          <span className="spellcasting-summary__item">
            <span className="spellcasting-summary__label">
              {t('wizard.finalSheet.spellAttackBonus')}
            </span>
            <span className="spellcasting-summary__value">
              {spellcastingAssigned
                ? formatModifier(computeSpellAttackBonus(finalScores[spellcasting.ability]))
                : '—'}
            </span>
          </span>
        </div>
      )}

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
