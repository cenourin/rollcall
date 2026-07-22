import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Dumbbell, Heart, ShieldCheck, Swords } from 'lucide-react'
import { CLASSES } from '../../data/classes'
import { Modal } from '../../components/Modal'
import { useWizard } from '../WizardContext'
import { ClassDetails } from './ClassDetails'
import './steps.css'

// Standard PHB convention: Fighter's key abilities are "either/or" (str OR
// dex), every other multi-ability class is "both matter" (and) — the source
// data has no and/or flag, so this is hardcoded the same way other
// PHB-table-only facts are elsewhere in this layer.
const PRIMARY_ABILITY_JOINERS: Record<string, string> = { guerreiro: 'or' }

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
          const savingThrows = classDef.savingThrows.map((a) => t(`ability.${a}`)).join(' & ')
          const joinerKey = PRIMARY_ABILITY_JOINERS[classDef.key] ?? 'and'
          const primaryAbilities = classDef.primaryAbilities
            .map((a) => t(`ability.${a}`))
            .join(` ${t(`wizard.classDetails.joiner.${joinerKey}`)} `)
          const armorAndWeapons = [
            ...(t(`class.${classDef.key}.armorProficiencies`, { returnObjects: true }) as string[]),
            ...(t(`class.${classDef.key}.weaponProficiencies`, { returnObjects: true }) as string[]),
          ].join(', ')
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
                <p className="selection-card__description">
                  {t(`class.${classDef.key}.description`)}
                </p>
                <ul className="class-card__stats">
                  <li>
                    <Heart size={16} aria-hidden="true" />
                    {t('wizard.classDetails.hitDie')}: d{classDef.hitDie}
                  </li>
                  <li>
                    <Dumbbell size={16} aria-hidden="true" />
                    {t('wizard.classDetails.primaryAbilities')}: {primaryAbilities}
                  </li>
                  <li>
                    <ShieldCheck size={16} aria-hidden="true" />
                    {t('wizard.classDetails.savingThrows')}: {savingThrows}
                  </li>
                  <li>
                    <Swords size={16} aria-hidden="true" />
                    {t('wizard.classDetails.armorAndWeapons')}: {armorAndWeapons}
                  </li>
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
