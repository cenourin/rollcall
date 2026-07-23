import { useTranslation } from 'react-i18next'
import type { RaceDefinition } from '../../types/character'
import { ABILITY_KEYS, formatModifier } from '../../types/character'

export function RaceDetails({ race }: { race: RaceDefinition }) {
  const { t } = useTranslation()

  const traits = t(`race.${race.key}.traits`, { returnObjects: true }) as {
    name: string
    description: string
  }[]
  const languages = t(`race.${race.key}.languages`, { returnObjects: true }) as string[]
  const bonuses = ABILITY_KEYS.filter((key) => race.abilityBonuses[key]).map(
    (key) => `${t(`ability.${key}`)} ${formatModifier(race.abilityBonuses[key]!)}`,
  )
  const skillProficiencies = (race.skillProficiencies ?? []).map((key) => t(`skill.${key}`))
  const armorProficiencies = race.hasArmorProficiencies
    ? (t(`race.${race.key}.armorProficiencies`, { returnObjects: true }) as string[])
    : []
  const weaponProficiencies = race.hasWeaponProficiencies
    ? (t(`race.${race.key}.weaponProficiencies`, { returnObjects: true }) as string[])
    : []

  return (
    <div className="class-details">
      <p>{t(`race.${race.key}.description`)}</p>

      <div className="class-details__meta">
        <span>
          <strong>{t('wizard.finalSheet.speed')}:</strong> {race.speed}m
        </span>
        <span>
          <strong>{t('wizard.race.size')}:</strong> {t(`size.${race.size}`)}
        </span>
        {bonuses.length > 0 && (
          <span>
            <strong>{t('wizard.classDetails.abilityBonuses')}:</strong> {bonuses.join(', ')}
          </span>
        )}
      </div>

      {skillProficiencies.length > 0 && (
        <section>
          <h3>{t('wizard.classDetails.skillProficiencies')}</h3>
          <ul className="tag-list">
            {skillProficiencies.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      )}

      {armorProficiencies.length > 0 && (
        <section>
          <h3>{t('wizard.classDetails.armorProficiencies')}</h3>
          <ul className="tag-list">
            {armorProficiencies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {weaponProficiencies.length > 0 && (
        <section>
          <h3>{t('wizard.classDetails.weaponProficiencies')}</h3>
          <ul className="tag-list">
            {weaponProficiencies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3>{t('wizard.classDetails.languages')}</h3>
        <ul className="tag-list">
          {languages.map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>{t('wizard.classDetails.traits')}</h3>
        <ul className="selection-card__list">
          {traits.map((trait) => (
            <li key={trait.name}>
              <strong>{trait.name}:</strong> {trait.description}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
