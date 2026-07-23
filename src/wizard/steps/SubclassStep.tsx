import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Axe,
  BookOpen,
  Check,
  Info,
  Link,
  Shield,
  ShieldCheck,
  Sparkles,
  Sword,
  Swords,
  Target,
  type LucideIcon,
} from 'lucide-react'
import { CLASSES } from '../../data/classes'
import { Modal } from '../../components/Modal'
import { computeGrantedSpellKeys } from '../../domain/calculations'
import { useWizard } from '../WizardContext'
import { MULTI_PICK_RESOURCE_COUNTS, SINGLE_PICK_RESOURCE_KEYS } from '../resourcePickConfig'
import { BARE_LEVEL_PROGRESSION, ClassProgressionTable } from './ClassProgressionTable'
import { GrantedSpellList } from './GrantedSpellList'
import { SubclassDetails } from './SubclassDetails'
import './steps.css'

/** presentation-only icon lookup, matched by resource + option key (see resourcePickConfig.ts) */
const RESOURCE_OPTION_ICONS: Record<string, Record<string, LucideIcon>> = {
  estilos_de_luta: {
    arquearia: Target,
    combate_com_armas_grandes: Axe,
    combate_com_duas_armas: Swords,
    defesa: Shield,
    duelismo: Sword,
    protecao: ShieldCheck,
  },
  dadivas_do_pacto: {
    pacto_da_corrente: Link,
    pacto_da_lamina: Sword,
    pacto_do_tomo: BookOpen,
  },
}
const FALLBACK_RESOURCE_ICON = Sparkles

export function SubclassStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const [detailsKey, setDetailsKey] = useState<string | null>(null)
  const classDef = CLASSES.find((c) => c.key === character.classKey)

  if (!classDef) return null

  const detailsSubclass = classDef.subclasses.find((s) => s.key === detailsKey) ?? null

  const classFeaturesByLevel = new Map<number, { key: string; name: string }[]>()
  for (const feature of classDef.features) {
    const name = t(`class.${classDef.key}.features.${feature.key}.name`)
    classFeaturesByLevel.set(feature.level, [
      ...(classFeaturesByLevel.get(feature.level) ?? []),
      { key: feature.key, name },
    ])
  }

  const singlePickResources = classDef.exclusiveResources.filter((r) =>
    SINGLE_PICK_RESOURCE_KEYS.includes(r.key),
  )
  const multiPickResources = classDef.exclusiveResources.filter((r) => r.key in MULTI_PICK_RESOURCE_COUNTS)
  const hasResourceSections = singlePickResources.length > 0 || multiPickResources.length > 0

  return (
    <div className="step">
      <h2>{t('wizard.steps.subclass')}</h2>

      <ClassProgressionTable
        rows={classDef.spellcasting?.levelProgression ?? classDef.levelProgression ?? BARE_LEVEL_PROGRESSION}
        featuresByLevel={classFeaturesByLevel}
      />

      {singlePickResources.map((resource) => (
        <div key={resource.key} className="equipment-group">
          <p className="equipment-group__label">
            {t('wizard.subclass.classSectionLabel')} -{' '}
            {t(`class.${classDef.key}.resources.${resource.key}.name`)}
          </p>
          <p className="helper-text">
            {t(`class.${classDef.key}.resources.${resource.key}.description`)}
          </p>
          <div className="equipment-options">
            {resource.options.map((option) => {
              const selected = (character.resourceChoices[resource.key] ?? []).includes(option.key)
              const Icon = RESOURCE_OPTION_ICONS[resource.key]?.[option.key] ?? FALLBACK_RESOURCE_ICON
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={selected}
                  className={'equipment-option' + (selected ? ' equipment-option--selected' : '')}
                  onClick={() =>
                    dispatch({
                      type: 'SET_RESOURCE_CHOICE',
                      resourceKey: resource.key,
                      optionKey: option.key,
                    })
                  }
                >
                  <Icon size={18} aria-hidden="true" className="equipment-option__icon" />
                  <span className="equipment-option__text">
                    <span className="equipment-option__name">
                      {t(`class.${classDef.key}.resources.${resource.key}.options.${option.key}.name`)}
                    </span>
                    <span className="equipment-option__description">
                      {t(
                        `class.${classDef.key}.resources.${resource.key}.options.${option.key}.description`,
                      )}
                    </span>
                  </span>
                  <span className="equipment-option__check" aria-hidden="true">
                    <Check size={14} strokeWidth={3} />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {multiPickResources.map((resource) => {
        const limit = MULTI_PICK_RESOURCE_COUNTS[resource.key]
        const chosen = character.resourceChoices[resource.key] ?? []
        const limitReached = chosen.length >= limit
        return (
          <div key={resource.key} className="equipment-group">
            <div className="spell-group__header">
              <p className="equipment-group__label">
                {t('wizard.subclass.classSectionLabel')} -{' '}
                {t(`class.${classDef.key}.resources.${resource.key}.name`)}
              </p>
              <span className={'spell-count-badge' + (limitReached ? ' spell-count-badge--full' : '')}>
                {t('wizard.spells.selected', { selected: chosen.length, limit })}
              </span>
            </div>
            <p className="helper-text">
              {t(`class.${classDef.key}.resources.${resource.key}.description`)}
            </p>
            <div className="equipment-options">
              {resource.options.map((option) => {
                const selected = chosen.includes(option.key)
                const disabled = !selected && limitReached
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={selected}
                    disabled={disabled}
                    className={
                      'equipment-option' +
                      (selected ? ' equipment-option--selected' : '') +
                      (disabled ? ' equipment-option--disabled' : '')
                    }
                    onClick={() =>
                      dispatch({
                        type: 'TOGGLE_RESOURCE_CHOICE',
                        resourceKey: resource.key,
                        optionKey: option.key,
                      })
                    }
                  >
                    <span className="equipment-option__text">
                      <span className="equipment-option__name">
                        {t(
                          `class.${classDef.key}.resources.${resource.key}.options.${option.key}.name`,
                        )}
                      </span>
                      <span className="equipment-option__description">
                        {t(
                          `class.${classDef.key}.resources.${resource.key}.options.${option.key}.description`,
                        )}
                      </span>
                    </span>
                    <span className="equipment-option__check" aria-hidden="true">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}

      {classDef.subclasses.length > 0 && (
        <div>
          {hasResourceSections && <h3>{t('wizard.steps.subclass')}</h3>}
          <p className="helper-text subclass-instructions">
            {t('wizard.subclass.instructions', { className: t(`class.${classDef.key}.name`) })}
          </p>
          <div className="selection-grid">
            {classDef.subclasses.map((subclass) => {
              const selected = character.subclassKey === subclass.key
              const grantedCantrips = computeGrantedSpellKeys(subclass, 0)
              const grantedAtLevel1 = computeGrantedSpellKeys(subclass, 1)
              return (
                <div
                  key={subclass.key}
                  className={'selection-card' + (selected ? ' selection-card--selected' : '')}
                >
                  <button
                    type="button"
                    className="selection-card__select-area"
                    onClick={() => dispatch({ type: 'SET_SUBCLASS', subclassKey: subclass.key })}
                  >
                    <span className="selection-card__name">
                      {t(`class.${classDef.key}.subclasses.${subclass.key}.name`)}
                    </span>
                    {subclass.hasSpellcasting && (
                      <span className="spell-tag">{t('wizard.subclass.spellcasting')}</span>
                    )}
                    {subclass.spellcasting && (
                      <span className="spell-tag">
                        {t('wizard.subclass.cantripsBadge', {
                          count: subclass.spellcasting.cantripsKnown,
                        })}
                      </span>
                    )}
                    <p className="selection-card__description">
                      {t(`class.${classDef.key}.subclasses.${subclass.key}.description`)}
                    </p>
                    {grantedCantrips.length > 0 && (
                      <p className="helper-text">
                        {t('wizard.subclass.grantedCantripLabel')}{' '}
                        <GrantedSpellList spellKeys={grantedCantrips} />
                      </p>
                    )}
                    {grantedAtLevel1.length > 0 && (
                      <p className="helper-text">
                        {t('wizard.subclass.grantedAtLevel1Label')}{' '}
                        <GrantedSpellList spellKeys={grantedAtLevel1} />
                      </p>
                    )}
                  </button>
                  <button
                    type="button"
                    className="selection-card__details-btn"
                    onClick={() => setDetailsKey(subclass.key)}
                  >
                    <Info size={14} aria-hidden="true" />
                    {t('wizard.classDetails.viewDetails')}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {detailsSubclass && (
        <Modal
          title={t(`class.${classDef.key}.subclasses.${detailsSubclass.key}.name`)}
          onClose={() => setDetailsKey(null)}
        >
          <SubclassDetails classDef={classDef} subclass={detailsSubclass} />
        </Modal>
      )}
    </div>
  )
}
