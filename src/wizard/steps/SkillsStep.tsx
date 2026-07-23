import { useTranslation } from 'react-i18next'
import { CLASSES } from '../../data/classes'
import { RACES } from '../../data/races'
import { BACKGROUNDS } from '../../data/backgrounds'
import { SKILLS, type SkillKey } from '../../types/character'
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
  const ungrantedElsewhere = [...grantedByRace, ...grantedByBackground].filter(
    (s) => !optionKeys.has(s),
  )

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

      {ungrantedElsewhere.length > 0 && (
        <ul className="tag-list">
          {ungrantedElsewhere.map((s) => (
            <li key={s}>
              {t(`skill.${s}`)} · {grantedReason(s)}
            </li>
          ))}
        </ul>
      )}

      <div className="skill-grid">
        {classDef.skillChoices.options.map((skill) => {
          const reason = grantedReason(skill)
          const alreadyHas = reason !== null
          const selected = character.skillProficiencies.includes(skill) || alreadyHas
          const disabled =
            alreadyHas || (!character.skillProficiencies.includes(skill) && limitReached)
          return (
            <label
              key={skill}
              className={
                'skill-option' +
                (selected ? ' skill-option--selected' : '') +
                (disabled ? ' skill-option--disabled' : '')
              }
            >
              <input
                type="checkbox"
                checked={selected}
                disabled={disabled}
                onChange={() => toggleSkill(skill)}
              />
              <span className="skill-option__body">
                <span>{t(`skill.${skill}`)}</span>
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
