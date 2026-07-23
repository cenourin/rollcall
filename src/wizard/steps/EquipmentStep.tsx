import { useTranslation } from 'react-i18next'
import { CLASSES } from '../../data/classes'
import { BACKGROUNDS } from '../../data/backgrounds'
import { WEAPONS } from '../../data/weapons'
import { ARMORS } from '../../data/armor'
import { useWizard } from '../WizardContext'
import { matchEquipmentItem } from '../equipmentItemMatch'
import './steps.css'

export function EquipmentStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const classDef = CLASSES.find((c) => c.key === character.classKey)
  const background = BACKGROUNDS.find((b) => b.key === character.backgroundKey)

  if (!classDef) return null

  const weaponEntries = WEAPONS.map((w) => ({ def: w, name: t(`weapon.${w.key}.name`) }))
  const armorEntries = ARMORS.map((a) => ({ def: a, name: t(`armor.${a.key}.name`) }))

  function describeItem(itemText: string): string | null {
    const weapon = matchEquipmentItem(itemText, weaponEntries)
    if (weapon) {
      const parts = [
        weapon.damage ? `${weapon.damage.dice} ${t(`damageType.${weapon.damage.type}`)}` : null,
        `${weapon.cost.value} ${weapon.cost.coin}`,
        `${weapon.weightKg} kg`,
      ].filter(Boolean)
      return parts.join(' · ')
    }
    const armor = matchEquipmentItem(itemText, armorEntries)
    if (armor) {
      const acPart =
        armor.baseAC !== null
          ? `${t('wizard.finalSheet.ac')} ${armor.baseAC}${armor.addsDexModifier ? ' + DEX' : ''}`
          : armor.bonusAC !== null
            ? `+${armor.bonusAC} ${t('wizard.finalSheet.ac')}`
            : null
      const parts = [acPart, `${armor.cost.value} ${armor.cost.coin}`, `${armor.weightKg} kg`].filter(
        Boolean,
      )
      return parts.join(' · ')
    }
    return null
  }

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
                    const itemList = (
                      <span className="equipment-option__items" key={optionKey}>
                        {items.map((item, index) => {
                          const meta = describeItem(item)
                          return (
                            <span className="equipment-option__item" key={index}>
                              <span className="equipment-option__text">{item}</span>
                              {meta && <span className="equipment-option__meta">{meta}</span>}
                            </span>
                          )
                        })}
                      </span>
                    )
                    if (isFixed) {
                      return itemList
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
                        {itemList}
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
