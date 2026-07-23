import { useTranslation } from 'react-i18next'
import { TOOLS } from '../../data/tools'
import { Modal } from '../../components/Modal'
import { describeTool } from '../equipmentItemMatch'
import type { ToolCategoryKey } from '../../types/character'
import './steps.css'

interface ToolSlotModalProps {
  category: ToolCategoryKey
  selectedKey: string | null
  onChoose: (toolKey: string | null) => void
  onClose: () => void
}

export function ToolSlotModal({ category, selectedKey, onChoose, onClose }: ToolSlotModalProps) {
  const { t } = useTranslation()

  const options = TOOLS.filter((tool) => tool.category === category).sort((a, b) =>
    t(`tool.${a.key}.name`).localeCompare(t(`tool.${b.key}.name`)),
  )

  return (
    <Modal
      title={t('wizard.equipment.toolPicker.title', { category: t(`toolCategory.${category}.name`) })}
      onClose={onClose}
    >
      <div className="slot-picker-modal">
        <div className="slot-picker-modal__list">
          {options.map((tool) => (
            <button
              key={tool.key}
              type="button"
              className={
                'spell-option slot-picker-modal__item' +
                (selectedKey === tool.key ? ' spell-option--selected' : '')
              }
              onClick={() => onChoose(tool.key)}
            >
              <span className="spell-option__body">
                <span className="spell-option__title">
                  <strong>{t(`tool.${tool.key}.name`)}</strong>
                </span>
                <span className="spell-option__meta">{describeTool(tool)}</span>
              </span>
            </button>
          ))}
        </div>
        <button type="button" className="slot-picker-modal__skip" onClick={() => onChoose(null)}>
          {t('wizard.equipment.toolPicker.skip')}
        </button>
      </div>
    </Modal>
  )
}
