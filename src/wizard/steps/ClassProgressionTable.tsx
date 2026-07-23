import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { ClassSpellcasting } from '../../types/character'
import { formatModifier } from '../../types/character'
import { computeProficiencyBonusForLevel } from '../../domain/calculations'
import './steps.css'

const SPELL_CIRCLE_COUNT = 9

/** feature keys are level-suffixed per occurrence (e.g. _8, _12) since they must be unique for i18n paths */
const ASI_KEY_PREFIX = 'incremento_no_valor_de_habilidade'

/** SRD level-1-20 class table (proficiency bonus + spellcasting progression), collapsed by default. */
export function ClassProgressionTable({
  spellcasting,
  featuresByLevel,
}: {
  spellcasting: ClassSpellcasting
  /** level -> feature key/translated-name pairs; omit to hide the "Características" column (e.g. subclass-only tables) */
  featuresByLevel?: Map<number, { key: string; name: string }[]>
}) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const rows = spellcasting.levelProgression

  if (!rows || rows.length === 0) return null

  const activeCircles = Array.from({ length: SPELL_CIRCLE_COUNT }, (_, i) => i).filter((i) =>
    rows.some((row) => (row.spellSlots[i] ?? 0) > 0),
  )
  const showSpellsKnown = rows.some((row) => row.spellsKnown !== undefined)

  return (
    <div className="class-progression">
      <button
        type="button"
        className="class-progression__toggle"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        {expanded ? (
          <ChevronUp size={16} aria-hidden="true" />
        ) : (
          <ChevronDown size={16} aria-hidden="true" />
        )}
        {t('wizard.classProgression.toggle')}
      </button>

      {expanded && (
        <div className="class-progression__scroll">
          <table className="class-progression__table">
            <thead>
              <tr>
                <th>{t('wizard.classProgression.level')}</th>
                <th>{t('wizard.finalSheet.proficiencyBonus')}</th>
                {featuresByLevel && <th>{t('wizard.classDetails.features')}</th>}
                <th>{t('wizard.classProgression.cantripsKnown')}</th>
                {showSpellsKnown && <th>{t('wizard.classProgression.spellsKnown')}</th>}
                {activeCircles.map((circleIndex) => (
                  <th key={circleIndex}>
                    {t(`wizard.classProgression.circleAbbr.${circleIndex + 1}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.level}>
                  <td>{row.level}</td>
                  <td>{formatModifier(computeProficiencyBonusForLevel(row.level))}</td>
                  {featuresByLevel && (
                    <td>
                      {(() => {
                        const features = featuresByLevel.get(row.level) ?? []
                        if (features.length === 0) return '—'
                        return features.map((feature, i) => (
                          <span key={feature.key}>
                            {feature.key.startsWith(ASI_KEY_PREFIX) ? (
                              <span className="feature-badge">{feature.name}</span>
                            ) : (
                              feature.name
                            )}
                            {i < features.length - 1 && ', '}
                          </span>
                        ))
                      })()}
                    </td>
                  )}
                  <td>{row.cantripsKnown}</td>
                  {showSpellsKnown && <td>{row.spellsKnown ?? '—'}</td>}
                  {activeCircles.map((circleIndex) => (
                    <td key={circleIndex}>{row.spellSlots[circleIndex] || '—'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
