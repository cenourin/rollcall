import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { CLASSES } from '../../data/classes'
import { BACKGROUNDS } from '../../data/backgrounds'
import { useWizard } from '../WizardContext'
import { describeEquipmentItem, parseToolSlot, parseWeaponSlot } from '../equipmentItemMatch'
import { WeaponSlotModal } from './WeaponSlotModal'
import { ToolSlotModal } from './ToolSlotModal'
import type { Character, ToolCategoryKey, WeaponCategoryKey } from '../../types/character'
import './steps.css'

type ActiveWeaponSlot = { kind: 'weapon'; slotId: string; categories: WeaponCategoryKey[] }
type ActiveToolSlot = { kind: 'tool'; slotId: string; category: ToolCategoryKey }

function renderEquipmentItem(
  item: string,
  slotPrefix: string,
  index: number,
  character: Character,
  t: TFunction,
  onSelectSlot: (slot: ActiveWeaponSlot | ActiveToolSlot) => void,
) {
  const weaponSlot = parseWeaponSlot(item)
  if (weaponSlot) {
    return (
      <span className="equipment-option__item" key={index}>
        <span className="equipment-option__text">{item}</span>
        {Array.from({ length: weaponSlot.count }).map((_, pick) => {
          const slotId = `${slotPrefix}:${index}` + (weaponSlot.count > 1 ? `#${pick}` : '')
          const chosenKey = character.weaponSlotChoices[slotId] ?? null
          return (
            <button
              key={pick}
              type="button"
              className={
                'equipment-option__slot-trigger' +
                (chosenKey ? ' equipment-option__slot-trigger--chosen' : '')
              }
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onSelectSlot({ kind: 'weapon', slotId, categories: weaponSlot.categories })
              }}
            >
              {chosenKey ? t(`weapon.${chosenKey}.name`) : t('wizard.equipment.weaponPicker.choose')}
            </button>
          )
        })}
      </span>
    )
  }

  const toolSlot = parseToolSlot(item)
  if (toolSlot) {
    const slotId = `${slotPrefix}:${index}`
    const chosenKey = character.toolSlotChoices[slotId] ?? null
    return (
      <span className="equipment-option__item" key={index}>
        <span className="equipment-option__text">{item}</span>
        <button
          type="button"
          className={
            'equipment-option__slot-trigger' +
            (chosenKey ? ' equipment-option__slot-trigger--chosen' : '')
          }
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onSelectSlot({ kind: 'tool', slotId, category: toolSlot.category })
          }}
        >
          {chosenKey ? t(`tool.${chosenKey}.name`) : t('wizard.equipment.toolPicker.choose')}
        </button>
      </span>
    )
  }

  const meta = describeEquipmentItem(item, t)
  return (
    <span className="equipment-option__item" key={index}>
      <span className="equipment-option__text">{item}</span>
      {meta && <span className="equipment-option__meta">{meta}</span>}
    </span>
  )
}

export function EquipmentStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const classDef = CLASSES.find((c) => c.key === character.classKey)
  const background = BACKGROUNDS.find((b) => b.key === character.backgroundKey)
  const [activeSlot, setActiveSlot] = useState<ActiveWeaponSlot | ActiveToolSlot | null>(null)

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
                    const itemList = (
                      <span className="equipment-option__items" key={optionKey}>
                        {items.map((item, index) =>
                          renderEquipmentItem(
                            item,
                            `${group.key}:${optionKey}`,
                            index,
                            character,
                            t,
                            (slot) => {
                              if (!isFixed) {
                                dispatch({ type: 'SET_EQUIPMENT_CHOICE', groupKey: group.key, optionKey })
                              }
                              setActiveSlot(slot)
                            },
                          ),
                        )}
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
            ).map((item, index) => (
              <li key={item}>
                {renderEquipmentItem(item, 'background', index, character, t, setActiveSlot)}
              </li>
            ))}
          </ul>
          <p className="gold-badge">
            {t('wizard.equipment.gold')}: {background.goldPieces} po
          </p>
        </div>
      )}

      {activeSlot?.kind === 'weapon' && (
        <WeaponSlotModal
          categories={activeSlot.categories}
          selectedKey={character.weaponSlotChoices[activeSlot.slotId] ?? null}
          onChoose={(weaponKey) => {
            dispatch({ type: 'SET_WEAPON_SLOT_CHOICE', slotId: activeSlot.slotId, weaponKey })
            setActiveSlot(null)
          }}
          onClose={() => setActiveSlot(null)}
        />
      )}

      {activeSlot?.kind === 'tool' && (
        <ToolSlotModal
          category={activeSlot.category}
          selectedKey={character.toolSlotChoices[activeSlot.slotId] ?? null}
          onChoose={(toolKey) => {
            dispatch({ type: 'SET_TOOL_SLOT_CHOICE', slotId: activeSlot.slotId, toolKey })
            setActiveSlot(null)
          }}
          onClose={() => setActiveSlot(null)}
        />
      )}
    </div>
  )
}
