import { useTranslation } from 'react-i18next'
import { CLASSES } from '../../data/classes'
import { BACKGROUNDS } from '../../data/backgrounds'
import { useWizard } from '../WizardContext'
import './steps.css'

export function EquipmentStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const classDef = CLASSES.find((c) => c.key === character.classKey)
  const background = BACKGROUNDS.find((b) => b.key === character.backgroundKey)

  if (!classDef) return null

  let choiceNumber = 0

  return (
    <div className="step">
      <h2>{t('wizard.steps.equipment')}</h2>

      <div>
        <h3>{t('wizard.equipment.classEquipment')}</h3>
        <div className="equipment-groups">
          {classDef.startingEquipment.map((group) => {
            const isFixed = group.optionKeys.length === 1
            if (!isFixed) choiceNumber += 1

            return (
              <div
                className={'equipment-group' + (isFixed ? ' equipment-group--fixed' : '')}
                key={group.key}
              >
                <p className="equipment-group__label">
                  {isFixed
                    ? t('wizard.equipment.granted')
                    : t('wizard.equipment.choice', { n: choiceNumber })}
                </p>
                <div className="equipment-options">
                  {group.optionKeys.map((optionKey) => {
                    const items = t(
                      `class.${classDef.key}.equipment.${group.key}.${optionKey}.items`,
                      { returnObjects: true },
                    ) as string[]
                    const text = items.join(', ')
                    if (isFixed) {
                      return (
                        <p className="equipment-option__text" key={optionKey}>
                          {text}
                        </p>
                      )
                    }
                    const selected = character.equipmentChoices[group.key] === optionKey
                    return (
                      <label
                        key={optionKey}
                        className={'equipment-option' + (selected ? ' equipment-option--selected' : '')}
                      >
                        <input
                          type="radio"
                          name={`equipment-${group.key}`}
                          checked={selected}
                          onChange={() =>
                            dispatch({ type: 'SET_EQUIPMENT_CHOICE', groupKey: group.key, optionKey })
                          }
                        />
                        <span className="equipment-option__text">{text}</span>
                      </label>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {background && (
        <div>
          <h3>{t('wizard.equipment.backgroundEquipment')}</h3>
          <ul className="tag-list">
            {(
              t(`background.${background.key}.equipment`, { returnObjects: true }) as string[]
            ).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="gold-badge">
            {t('wizard.equipment.gold')}: {background.goldPieces} po
          </p>
        </div>
      )}
    </div>
  )
}
