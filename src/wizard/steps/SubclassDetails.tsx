import { useTranslation } from 'react-i18next'
import type { ClassDefinition, SubclassDefinition } from '../../types/character'

export function SubclassDetails({
  classDef,
  subclass,
}: {
  classDef: ClassDefinition
  subclass: SubclassDefinition
}) {
  const { t } = useTranslation()

  const featuresByLevel = new Map<number, typeof subclass.features>()
  for (const feature of subclass.features) {
    const list = featuresByLevel.get(feature.level) ?? []
    list.push(feature)
    featuresByLevel.set(feature.level, list)
  }
  const levels = [...featuresByLevel.keys()].sort((a, b) => a - b)

  return (
    <div className="class-details">
      <p>{t(`class.${classDef.key}.subclasses.${subclass.key}.description`)}</p>

      {subclass.hasSpellcasting && (
        <span className="spell-tag">{t('wizard.subclass.spellcasting')}</span>
      )}

      <section>
        <h3>{t('wizard.classDetails.features')}</h3>
        {levels.map((level) => (
          <div key={level} className="class-details__level">
            <p className="class-details__level-label">{t('wizard.classDetails.level', { level })}</p>
            <ul className="selection-card__list">
              {featuresByLevel.get(level)!.map((feature) => (
                <li key={feature.key}>
                  <strong>
                    {t(`class.${classDef.key}.subclasses.${subclass.key}.features.${feature.key}.name`)}:
                  </strong>{' '}
                  {t(
                    `class.${classDef.key}.subclasses.${subclass.key}.features.${feature.key}.description`,
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  )
}
