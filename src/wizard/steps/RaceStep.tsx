import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Footprints, Info, Ruler, Shield, Star, Swords } from 'lucide-react'
import { RACES } from '../../data/races'
import { Modal } from '../../components/Modal'
import { FilterChipGroup } from '../../components/FilterChipGroup'
import { ABILITY_KEYS, formatModifier, type AbilityKey, type SizeKey } from '../../types/character'
import { useWizard } from '../WizardContext'
import { RaceDetails } from './RaceDetails'
import './steps.css'

const TRAIT_ICON = Star
const SIZE_KEYS: SizeKey[] = ['small', 'medium']

export function RaceStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const [detailsKey, setDetailsKey] = useState<string | null>(null)
  const [abilityFilter, setAbilityFilter] = useState<AbilityKey | null>(null)
  const [sizeFilter, setSizeFilter] = useState<SizeKey | null>(null)
  const detailsRace = RACES.find((r) => r.key === detailsKey) ?? null

  const filteredRaces = RACES.filter((race) => {
    if (abilityFilter && !race.abilityBonuses[abilityFilter]) return false
    if (sizeFilter && race.size !== sizeFilter) return false
    return true
  })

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

      <div className="filter-bar">
        <FilterChipGroup
          label={t('wizard.race.filterByAbility')}
          value={abilityFilter}
          onChange={setAbilityFilter}
          options={ABILITY_KEYS.map((key) => ({ key, label: t(`ability.${key}`) }))}
        />
        <FilterChipGroup
          label={t('wizard.race.filterBySize')}
          value={sizeFilter}
          onChange={setSizeFilter}
          options={SIZE_KEYS.map((key) => ({ key, label: t(`size.${key}`) }))}
        />
        {(abilityFilter || sizeFilter) && (
          <button
            type="button"
            className="filter-bar__clear"
            onClick={() => {
              setAbilityFilter(null)
              setSizeFilter(null)
            }}
          >
            {t('wizard.filters.clear')}
          </button>
        )}
      </div>

      {filteredRaces.length === 0 && <p className="filter-no-results">{t('wizard.filters.noResults')}</p>}

      <div className="selection-grid">
        {filteredRaces.map((race) => {
          const traits = t(`race.${race.key}.traits`, { returnObjects: true }) as {
            name: string
            description: string
          }[]
          const languages = t(`race.${race.key}.languages`, { returnObjects: true }) as string[]
          const bonuses = ABILITY_KEYS.filter((key) => race.abilityBonuses[key]).map(
            (key) => `${t(`ability.${key}`)} ${formatModifier(race.abilityBonuses[key]!)}`,
          )
          const proficiencies = (race.skillProficiencies ?? []).map((key) => t(`skill.${key}`))
          const armorProficiencies = race.hasArmorProficiencies
            ? (t(`race.${race.key}.armorProficiencies`, { returnObjects: true }) as string[])
            : []
          const weaponProficiencies = race.hasWeaponProficiencies
            ? (t(`race.${race.key}.weaponProficiencies`, { returnObjects: true }) as string[])
            : []
          const selected = character.raceKey === race.key

          return (
            <div
              key={race.key}
              className={'selection-card' + (selected ? ' selection-card--selected' : '')}
            >
              <button
                type="button"
                className="selection-card__select-area"
                aria-pressed={selected}
                onClick={() => dispatch({ type: 'SET_RACE', raceKey: race.key })}
              >
                <div className="race-card__badges">
                  {bonuses.map((bonus) => (
                    <span key={bonus} className="race-ability-badge">
                      {bonus}
                    </span>
                  ))}
                  {proficiencies.map((proficiency) => (
                    <span key={proficiency} className="race-ability-badge">
                      {proficiency}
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
                  {armorProficiencies.length > 0 && (
                    <li>
                      <Shield size={16} aria-hidden="true" />
                      <span className="sr-only">{t('wizard.classDetails.armorProficiencies')}: </span>
                      {armorProficiencies.join(', ')}
                    </li>
                  )}
                  {weaponProficiencies.length > 0 && (
                    <li>
                      <Swords size={16} aria-hidden="true" />
                      <span className="sr-only">{t('wizard.classDetails.weaponProficiencies')}: </span>
                      {weaponProficiencies.join(', ')}
                    </li>
                  )}
                  {traits.map((trait) => (
                    <li key={trait.name} title={trait.description}>
                      <TRAIT_ICON size={16} aria-hidden="true" />
                      {trait.name}
                    </li>
                  ))}
                </ul>

                <ul className="race-card__languages">
                  {languages.map((language) => (
                    <li key={language} className="language-chip">
                      {language}
                    </li>
                  ))}
                </ul>
              </button>
              <button
                type="button"
                className="selection-card__details-btn"
                onClick={() => setDetailsKey(race.key)}
              >
                <Info size={14} aria-hidden="true" />
                {t('wizard.classDetails.viewDetails')}
              </button>
            </div>
          )
        })}
      </div>

      {detailsRace && (
        <Modal title={t(`race.${detailsRace.key}.name`)} onClose={() => setDetailsKey(null)}>
          <RaceDetails race={detailsRace} />
        </Modal>
      )}
    </div>
  )
}
