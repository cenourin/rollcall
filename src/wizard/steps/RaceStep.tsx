import { useTranslation } from 'react-i18next'
import {
  Clock,
  Clover,
  Footprints,
  Moon,
  Mountain,
  Ruler,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  Star,
  Swords,
  Wind,
  type LucideIcon,
} from 'lucide-react'
import { RACES } from '../../data/races'
import { ABILITY_KEYS, formatModifier } from '../../types/character'
import { useWizard } from '../WizardContext'
import './steps.css'

/**
 * Presentation-only trait -> icon mapping, positional to each race's
 * race.<key>.traits translation array. Traits are freeform display text
 * (no structured key per trait), so icons are matched by order, not content.
 */
const TRAIT_ICONS: Record<string, LucideIcon[]> = {
  human: [Sparkles],
  elf: [Moon, Sparkles, Clock],
  dwarf: [Moon, ShieldPlus, Swords, Mountain],
  halfling: [Clover, ShieldCheck, Wind],
}
const FALLBACK_TRAIT_ICON = Star

export function RaceStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()

  return (
    <div className="step">
      <h2>{t('wizard.steps.race')}</h2>
      <div className="field-group">
        <label htmlFor="character-name">{t('wizard.characterName')}</label>
        <input
          id="character-name"
          type="text"
          value={character.name}
          onChange={(e) => dispatch({ type: 'SET_NAME', name: e.target.value })}
        />
      </div>
      <div className="selection-grid">
        {RACES.map((race) => {
          const traits = t(`race.${race.key}.traits`, { returnObjects: true }) as string[]
          const languages = t(`race.${race.key}.languages`, { returnObjects: true }) as string[]
          const bonuses = ABILITY_KEYS.filter((key) => race.abilityBonuses[key]).map(
            (key) => `${t(`ability.${key}`)} ${formatModifier(race.abilityBonuses[key]!)}`,
          )
          const traitIcons = TRAIT_ICONS[race.key] ?? []
          const selected = character.raceKey === race.key

          return (
            <button
              key={race.key}
              type="button"
              className={'selection-card' + (selected ? ' selection-card--selected' : '')}
              aria-pressed={selected}
              onClick={() => dispatch({ type: 'SET_RACE', raceKey: race.key })}
            >
              <div className="race-card__badges">
                {bonuses.map((bonus) => (
                  <span key={bonus} className="race-ability-badge">
                    {bonus}
                  </span>
                ))}
              </div>

              <span className="selection-card__name">{t(`race.${race.key}.name`)}</span>

              <ul className="race-card__stats">
                <li>
                  <Footprints size={16} aria-hidden="true" />
                  <span className="sr-only">{t('wizard.finalSheet.speed')}: </span>
                  {race.speed}m
                </li>
                <li>
                  <Ruler size={16} aria-hidden="true" />
                  <span className="sr-only">{t('wizard.race.size')}: </span>
                  {t(`size.${race.size}`)}
                </li>
                {traits.map((trait, index) => {
                  const Icon = traitIcons[index] ?? FALLBACK_TRAIT_ICON
                  return (
                    <li key={trait}>
                      <Icon size={16} aria-hidden="true" />
                      {trait}
                    </li>
                  )
                })}
              </ul>

              <ul className="race-card__languages">
                {languages.map((language) => (
                  <li key={language} className="language-chip">
                    {language}
                  </li>
                ))}
              </ul>
            </button>
          )
        })}
      </div>
    </div>
  )
}
