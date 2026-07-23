import { useTranslation } from 'react-i18next'
import { Check } from 'lucide-react'
import { CLASSES } from '../../data/classes'
import { RACES } from '../../data/races'
import { BACKGROUNDS } from '../../data/backgrounds'
import { PROFICIENCY_BONUS_LEVEL_1, SKILLS, formatModifier, type SkillKey } from '../../types/character'
import { computeAllSkillProficiencies, computeFinalAbilityScores, computeSkillBonus } from '../../domain/calculations'
import { useWizard } from '../WizardContext'
import './steps.css'

const SKILL_ABILITY = new Map(SKILLS.map((s) => [s.key, s.ability]))

export function SkillsStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const classDef = CLASSES.find((c) => c.key === character.classKey)
  const race = RACES.find((r) => r.key === character.raceKey)
  const background = BACKGROUNDS.find((b) => b.key === character.backgroundKey)

  if (!classDef) return null

  const grantedByRace = new Set(race?.skillProficiencies ?? [])
  const grantedByBackground = new Set(background?.skillProficiencies ?? [])
  const optionKeys = new Set(classDef.skillChoices.options)

  const finalScores = computeFinalAbilityScores(character.abilityScores, race?.abilityBonuses ?? {})
  const allProficiencies = computeAllSkillProficiencies(character.skillProficiencies, race ?? null, background ?? null)

  const limit = classDef.skillChoices.count
  const selectedCount = character.skillProficiencies.length
  const limitReached = selectedCount >= limit

  function grantedReason(skill: SkillKey) {
    if (grantedByRace.has(skill)) return t('wizard.skills.grantedByRace')
    if (grantedByBackground.has(skill)) return t('wizard.skills.grantedByBackground')
    return null
  }

  function toggleSkill(skill: SkillKey) {
    const isSelected = character.skillProficiencies.includes(skill)
    if (isSelected) {
      dispatch({
        type: 'SET_CLASS_SKILLS',
        skills: character.skillProficiencies.filter((s) => s !== skill),
      })
      return
    }
    if (limitReached) return
    dispatch({ type: 'SET_CLASS_SKILLS', skills: [...character.skillProficiencies, skill] })
  }

  return (
    <div className="step">
      <div className="spell-group__header">
        <h2>{t('wizard.steps.skills')}</h2>
        <span className={'spell-count-badge' + (limitReached ? ' spell-count-badge--full' : '')}>
          {t('wizard.skills.selected', { selected: selectedCount, limit })}
        </span>
      </div>
      <p className="helper-text">
        {t('wizard.skills.instructions', {
          count: limit,
          className: t(`class.${classDef.key}.name`),
        })}
      </p>

      <p className="helper-text">{t('wizard.skills.fullListHint')}</p>

      <div className="skill-grid">
        {SKILLS.map(({ key: skill }) => {
          const isPickable = optionKeys.has(skill)
          const reason = grantedReason(skill)
          const isGrantedElsewhere = reason !== null
          const isChosen = character.skillProficiencies.includes(skill)
          const selected = isChosen || isGrantedElsewhere
          const interactive = isPickable && !isGrantedElsewhere
          const interactionDisabled = !interactive || (!isChosen && limitReached)
          // dim only skills the character has no way to be proficient in, or that are
          // pickable-but-unavailable right now because the choice limit is full — never dim
          // ones already granted, so "what you have" always reads at full brightness
          const dimmed = !selected && (!isPickable || limitReached)
          const bonus = computeSkillBonus(skill, finalScores, allProficiencies, PROFICIENCY_BONUS_LEVEL_1)
          return (
            <label
              key={skill}
              className={
                'skill-option' +
                (selected ? ' skill-option--selected' : '') +
                (dimmed ? ' skill-option--disabled' : '') +
                (!isPickable && !isGrantedElsewhere ? ' skill-option--unavailable' : '') +
                (!interactive ? ' skill-option--locked' : '')
              }
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={selected}
                disabled={interactionDisabled}
                onChange={() => toggleSkill(skill)}
              />
              <span className="skill-option__check" aria-hidden="true">
                {selected && <Check size={13} strokeWidth={3} />}
              </span>
              <span className="skill-option__body">
                <span className="skill-option__name">
                  {t(`skill.${skill}`)}
                  <span className="skill-option__bonus">{formatModifier(bonus)}</span>
                </span>
                <span className="skill-option__ability">{t(`ability.${SKILL_ABILITY.get(skill)}`)}</span>
                {reason && <span className="skill-option__reason">{reason}</span>}
              </span>
            </label>
          )
        })}
      </div>
    </div>
  )
}
