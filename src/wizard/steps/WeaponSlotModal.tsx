import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { WEAPONS } from '../../data/weapons'
import { Modal } from '../../components/Modal'
import { FilterChipGroup } from '../../components/FilterChipGroup'
import { averageDamage, describeWeapon } from '../equipmentItemMatch'
import type { WeaponCategoryKey } from '../../types/character'
import './steps.css'

interface WeaponSlotModalProps {
  categories: WeaponCategoryKey[]
  selectedKey: string | null
  onChoose: (weaponKey: string | null) => void
  onClose: () => void
}

type SortKey = 'name' | 'damage' | 'damageType'

export function WeaponSlotModal({ categories, selectedKey, onChoose, onClose }: WeaponSlotModalProps) {
  const { t } = useTranslation()
  const [sortBy, setSortBy] = useState<SortKey>('name')

  const options = WEAPONS.filter((w) => categories.includes(w.category)).sort((a, b) => {
    const nameA = t(`weapon.${a.key}.name`)
    const nameB = t(`weapon.${b.key}.name`)
    if (sortBy === 'damage') {
      const diff = averageDamage(b) - averageDamage(a)
      if (diff !== 0) return diff
    }
    if (sortBy === 'damageType') {
      const typeA = a.damage ? t(`damageType.${a.damage.type}`) : ''
      const typeB = b.damage ? t(`damageType.${b.damage.type}`) : ''
      const diff = typeA.localeCompare(typeB)
      if (diff !== 0) return diff
    }
    return nameA.localeCompare(nameB)
  })

  return (
    <Modal title={t('wizard.equipment.weaponPicker.title')} onClose={onClose}>
      <div className="slot-picker-modal">
        <div className="filter-bar">
          <FilterChipGroup
            label={t('wizard.equipment.weaponPicker.sortBy')}
            value={sortBy}
            onChange={(value) => setSortBy(value ?? 'name')}
            options={[
              { key: 'name', label: t('wizard.equipment.weaponPicker.sortByName') },
              { key: 'damage', label: t('wizard.equipment.weaponPicker.sortByDamage') },
              { key: 'damageType', label: t('wizard.equipment.weaponPicker.sortByDamageType') },
            ]}
          />
        </div>
        <div className="slot-picker-modal__list">
          {options.map((weapon) => (
            <button
              key={weapon.key}
              type="button"
              className={
                'spell-option slot-picker-modal__item' +
                (selectedKey === weapon.key ? ' spell-option--selected' : '')
              }
              onClick={() => onChoose(weapon.key)}
            >
              <span className="spell-option__body">
                <span className="spell-option__title">
                  <strong>{t(`weapon.${weapon.key}.name`)}</strong>
                </span>
                <span className="spell-option__meta">{describeWeapon(weapon, t)}</span>
              </span>
            </button>
          ))}
        </div>
        <button type="button" className="slot-picker-modal__skip" onClick={() => onChoose(null)}>
          {t('wizard.equipment.weaponPicker.skip')}
        </button>
      </div>
    </Modal>
  )
}
