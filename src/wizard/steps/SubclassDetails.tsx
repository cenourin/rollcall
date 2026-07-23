import { useTranslation } from 'react-i18next'
import type { ClassDefinition, SubclassDefinition } from '../../types/character'
import { useSubclassSpellcastingText } from '../useSubclassSpellcastingText'
import { ClassProgressionTable } from './ClassProgressionTable'
import { GrantedSpellList } from './GrantedSpellList'

export function SubclassDetails({
  classDef,
  subclass,
}: {
  classDef: ClassDefinition
  subclass: SubclassDefinition
}) {
  const { t } = useTranslation()
  const { badge: spellcastingBadge, detail: spellcastingDetail } = useSubclassSpellcastingText()(
    classDef,
    subclass,
  )

  const featuresByLevel = new Map<number, typeof subclass.features>()
  for (const feature of subclass.features) {
    const list = featuresByLevel.get(feature.level) ?? []
    list.push(feature)
    featuresByLevel.set(feature.level, list)
  }
  const levels = [...featuresByLevel.keys()].sort((a, b) => a - b)

  const grantedSpellLevels = Object.keys(subclass.grantedSpellsByLevel)
    .map(Number)
    .sort((a, b) => a - b)

  return (
    <div className="class-details">
      {spellcastingBadge && <span className="spell-tag">{spellcastingBadge}</span>}
      {subclass.spellcasting && (
        <span className="spell-tag">
          {t('wizard.subclass.cantripsBadge', { count: subclass.spellcasting.cantripsKnown })}
        </span>
      )}
      <p>{t(`class.${classDef.key}.subclasses.${subclass.key}.description`)}</p>

      <p className="helper-text">{spellcastingDetail}</p>

      {subclass.spellcasting?.levelProgression && (
        <ClassProgressionTable rows={subclass.spellcasting.levelProgression} />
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

      {grantedSpellLevels.length > 0 && (
        <section>
          <h3>{t('wizard.classDetails.grantedSpells')}</h3>
          <ul className="selection-card__list">
            {grantedSpellLevels.map((level) => {
              const remainingCantrips =
                level === 0 && subclass.spellcasting
                  ? subclass.spellcasting.cantripsKnown - subclass.grantedSpellsByLevel[0].length
                  : 0
              return (
                <li key={level}>
                  <strong>
                    {level === 0
                      ? t('wizard.spells.cantrips')
                      : t('wizard.classDetails.level', { level })}
                    :
                  </strong>{' '}
                  <GrantedSpellList spellKeys={subclass.grantedSpellsByLevel[level]} />
                  {remainingCantrips > 0 && (
                    <span className="spell-tag spell-tag--note">
                      {t('wizard.subclass.remainingCantripsBadge', {
                        count: remainingCantrips,
                        className: t(`class.${subclass.spellcasting!.spellListClassKey}.name`),
                      })}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}
