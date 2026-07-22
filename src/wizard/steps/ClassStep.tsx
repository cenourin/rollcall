import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Heart, ShieldCheck } from 'lucide-react'
import { CLASSES } from '../../data/classes'
import { Modal } from '../../components/Modal'
import { useWizard } from '../WizardContext'
import { ClassDetails } from './ClassDetails'
import './steps.css'

export function ClassStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const [detailsKey, setDetailsKey] = useState<string | null>(null)
  const detailsClass = CLASSES.find((c) => c.key === detailsKey) ?? null

  return (
    <div className="step">
      <h2>{t('wizard.steps.class')}</h2>
      <div className="selection-grid">
        {CLASSES.map((classDef) => {
          const level1Features = classDef.features.filter((f) => f.level === 1)
          const savingThrows = classDef.savingThrows.map((a) => t(`ability.${a}`)).join(', ')
          return (
            <div
              key={classDef.key}
              className={
                'selection-card' +
                (character.classKey === classDef.key ? ' selection-card--selected' : '')
              }
            >
              <button
                type="button"
                className="selection-card__select-area"
                onClick={() => dispatch({ type: 'SET_CLASS', classKey: classDef.key })}
              >
                <span className="selection-card__name">{t(`class.${classDef.key}.name`)}</span>
                <ul className="class-card__stats">
                  <li>
                    <Heart size={16} aria-hidden="true" />
                    {t('wizard.classDetails.hitDie')}: d{classDef.hitDie}
                  </li>
                  <li>
                    <ShieldCheck size={16} aria-hidden="true" />
                    {t('wizard.classDetails.savingThrows')}: {savingThrows}
                  </li>
                </ul>
                <ul className="selection-card__list">
                  {level1Features.map((feature) => (
                    <li key={feature.key}>
                      {t(`class.${classDef.key}.features.${feature.key}.name`)}
                    </li>
                  ))}
                </ul>
              </button>
              <button
                type="button"
                className="selection-card__details-btn"
                onClick={() => setDetailsKey(classDef.key)}
              >
                {t('wizard.classDetails.viewDetails')}
              </button>
            </div>
          )
        })}
      </div>

      {detailsClass && (
        <Modal title={t(`class.${detailsClass.key}.name`)} onClose={() => setDetailsKey(null)}>
          <ClassDetails classDef={detailsClass} />
        </Modal>
      )}
    </div>
  )
}
