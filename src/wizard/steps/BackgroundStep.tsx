import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BACKGROUNDS } from '../../data/backgrounds'
import { Modal } from '../../components/Modal'
import { useWizard } from '../WizardContext'
import { BackgroundDetails } from './BackgroundDetails'
import './steps.css'

export function BackgroundStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const [detailsKey, setDetailsKey] = useState<string | null>(null)
  const detailsBackground = BACKGROUNDS.find((b) => b.key === detailsKey) ?? null

  return (
    <div className="step">
      <h2>{t('wizard.steps.background')}</h2>
      <div className="selection-grid">
        {BACKGROUNDS.map((bg) => {
          const skills = bg.skillProficiencies.map((s) => t(`skill.${s}`)).join(', ')
          return (
            <div
              key={bg.key}
              className={
                'selection-card' + (character.backgroundKey === bg.key ? ' selection-card--selected' : '')
              }
            >
              <button
                type="button"
                className="selection-card__select-area"
                onClick={() => dispatch({ type: 'SET_BACKGROUND', backgroundKey: bg.key })}
              >
                <span className="selection-card__name">{t(`background.${bg.key}.name`)}</span>
                <p className="selection-card__description">
                  {t(`background.${bg.key}.description`)}
                </p>
                <span className="helper-text">{skills}</span>
                <span className="helper-text">
                  {t('wizard.equipment.gold')}: {bg.goldPieces} po
                </span>
              </button>
              <button
                type="button"
                className="selection-card__details-btn"
                onClick={() => setDetailsKey(bg.key)}
              >
                {t('wizard.classDetails.viewDetails')}
              </button>
            </div>
          )
        })}
      </div>

      {detailsBackground && (
        <Modal title={t(`background.${detailsBackground.key}.name`)} onClose={() => setDetailsKey(null)}>
          <BackgroundDetails background={detailsBackground} />
        </Modal>
      )}
    </div>
  )
}
