import { useTranslation } from 'react-i18next'
import type { BackgroundDefinition } from '../../types/character'

export function BackgroundDetails({ background }: { background: BackgroundDefinition }) {
  const { t } = useTranslation()

  const equipment = t(`background.${background.key}.equipment`, {
    returnObjects: true,
  }) as string[]
  const toolProficiencies = background.hasToolProficiencies
    ? (t(`background.${background.key}.toolProficiencies`, { returnObjects: true }) as string[])
    : []

  return (
    <div className="background-details">
      <p>{t(`background.${background.key}.description`)}</p>

      <div className="class-details__meta">
        <span className="gold-badge">
          {t('wizard.equipment.gold')}: {background.goldPieces} po
          {background.languages > 0 && (
            <>
              ,{' '}
              <span className="gold-badge__highlight">
                {t('wizard.backgroundDetails.languages', { count: background.languages })}
              </span>
            </>
          )}
        </span>
      </div>

      <section>
        <h3>{t('wizard.equipment.backgroundEquipment')}</h3>
        <ul className="selection-card__list">
          {equipment.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {toolProficiencies.length > 0 && (
        <section>
          <h3>{t('wizard.classDetails.toolProficiencies')}</h3>
          <ul className="tag-list">
            {toolProficiencies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <p>
        <strong>{t(`background.${background.key}.feature.name`)}:</strong>{' '}
        {t(`background.${background.key}.feature.description`)}
      </p>
    </div>
  )
}
