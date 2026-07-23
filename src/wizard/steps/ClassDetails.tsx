import { useTranslation } from 'react-i18next'
import type { ClassDefinition } from '../../types/character'
import { useSubclassSpellcastingText } from '../useSubclassSpellcastingText'

export function ClassDetails({ classDef }: { classDef: ClassDefinition }) {
  const { t } = useTranslation()
  const subclassSpellcastingText = useSubclassSpellcastingText()

  const featuresByLevel = new Map<number, typeof classDef.features>()
  for (const feature of classDef.features) {
    const list = featuresByLevel.get(feature.level) ?? []
    list.push(feature)
    featuresByLevel.set(feature.level, list)
  }
  const levels = [...featuresByLevel.keys()].sort((a, b) => a - b)

  return (
    <div className="class-details">
      <p>{t(`class.${classDef.key}.description`)}</p>

      <div className="class-details__meta">
        <span>
          <strong>{t('wizard.classDetails.hitDie')}:</strong> d{classDef.hitDie}
        </span>
        <span>
          <strong>{t('wizard.classDetails.savingThrows')}:</strong>{' '}
          {classDef.savingThrows.map((a) => t(`ability.${a}`)).join(', ')}
        </span>
      </div>

      <section>
        <h3>{t('wizard.classDetails.skillChoices', { count: classDef.skillChoices.count })}</h3>
        <ul className="tag-list">
          {classDef.skillChoices.options.map((skill) => (
            <li key={skill}>{t(`skill.${skill}`)}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>{t('wizard.classDetails.armorProficiencies')}</h3>
        <ul className="tag-list">
          {(t(`class.${classDef.key}.armorProficiencies`, { returnObjects: true }) as string[]).map(
            (item) => (
              <li key={item}>{item}</li>
            ),
          )}
        </ul>
      </section>

      <section>
        <h3>{t('wizard.classDetails.weaponProficiencies')}</h3>
        <ul className="tag-list">
          {(t(`class.${classDef.key}.weaponProficiencies`, { returnObjects: true }) as string[]).map(
            (item) => (
              <li key={item}>{item}</li>
            ),
          )}
        </ul>
      </section>

      <section>
        <h3>{t('wizard.classDetails.features')}</h3>
        {levels.map((level) => (
          <div key={level} className="class-details__level">
            <p className="class-details__level-label">{t('wizard.classDetails.level', { level })}</p>
            <ul className="selection-card__list">
              {featuresByLevel.get(level)!.map((feature) => (
                <li key={feature.key}>
                  <strong>{t(`class.${classDef.key}.features.${feature.key}.name`)}:</strong>{' '}
                  {t(`class.${classDef.key}.features.${feature.key}.description`)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {classDef.exclusiveResources.length > 0 && (
        <section>
          <h3>{t('wizard.classDetails.resources')}</h3>
          {classDef.exclusiveResources.map((resource) => (
            <div key={resource.key} className="class-details__resource">
              <p className="class-details__resource-name">
                {t(`class.${classDef.key}.resources.${resource.key}.name`)}
              </p>
              <p className="helper-text">
                {t(`class.${classDef.key}.resources.${resource.key}.description`)}
              </p>
              <ul className="selection-card__list">
                {resource.options.map((option) => (
                  <li key={option.key}>
                    <strong>
                      {t(`class.${classDef.key}.resources.${resource.key}.options.${option.key}.name`)}
                    </strong>
                    {option.levelMin !== null && (
                      <span className="helper-text">
                        {' '}
                        ({t('wizard.classDetails.minLevel', { level: option.levelMin })})
                      </span>
                    )}
                    {' — '}
                    {t(`class.${classDef.key}.resources.${resource.key}.options.${option.key}.description`)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {classDef.subclasses.length > 0 && (
        <section>
          <h3>{t('wizard.classDetails.subclasses')}</h3>
          <ul className="selection-card__list">
            {classDef.subclasses.map((subclass) => {
              const { badge, detail } = subclassSpellcastingText(classDef, subclass)
              return (
                <li key={subclass.key}>
                  <strong>{t(`class.${classDef.key}.subclasses.${subclass.key}.name`)}:</strong>{' '}
                  {badge && <span className="spell-tag">{badge}</span>}{' '}
                  {t(`class.${classDef.key}.subclasses.${subclass.key}.description`)}
                  <br />
                  <span className="helper-text">{detail}</span>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
