import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { ClassLevelProgression } from '../../types/character'
import { formatModifier } from '../../types/character'
import { computeProficiencyBonusForLevel } from '../../domain/calculations'
import './steps.css'

const SPELL_CIRCLE_COUNT = 9

/** bare 1st-20th level range for non-caster classes, which only need level + features columns */
export const BARE_LEVEL_PROGRESSION: ClassLevelProgression[] = Array.from(
  { length: 20 },
  (_, i) => ({ level: i + 1 }),
)

/** feature keys are level-suffixed per occurrence (e.g. _8, _12) since they must be unique for i18n paths */
const ASI_KEY_PREFIX = 'incremento_no_valor_de_habilidade'

/** SRD level-1-20 class table (proficiency bonus + optional spellcasting progression), collapsed by default. */
export function ClassProgressionTable({
  rows,
  featuresByLevel,
}: {
  rows: ClassLevelProgression[]
  /** level -> feature key/translated-name pairs; omit to hide the "Características" column (e.g. subclass-only tables) */
  featuresByLevel?: Map<number, { key: string; name: string }[]>
}) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)

  if (!rows || rows.length === 0) return null

  const activeCircles = Array.from({ length: SPELL_CIRCLE_COUNT }, (_, i) => i).filter((i) =>
    rows.some((row) => (row.spellSlots?.[i] ?? 0) > 0),
  )
  const showCantripsKnown = rows.some((row) => row.cantripsKnown !== undefined)
  const showSpellsKnown = rows.some((row) => row.spellsKnown !== undefined)
  const showInvocationsKnown = rows.some((row) => row.invocationsKnown !== undefined)
  const showSorceryPoints = rows.some((row) => row.sorceryPoints !== undefined)
  const showRagesPerDay = rows.some((row) => row.ragesPerDay !== undefined)
  const showRageDamageBonus = rows.some((row) => row.rageDamageBonus !== undefined)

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
                {showRagesPerDay && <th>{t('wizard.classProgression.ragesPerDay')}</th>}
                {showRageDamageBonus && (
                  <th>{t('wizard.classProgression.rageDamageBonus')}</th>
                )}
                {showSorceryPoints && <th>{t('wizard.classProgression.sorceryPoints')}</th>}
                {showCantripsKnown && <th>{t('wizard.classProgression.cantripsKnown')}</th>}
                {showSpellsKnown && <th>{t('wizard.classProgression.spellsKnown')}</th>}
                {showInvocationsKnown && (
                  <th>{t('wizard.classProgression.invocationsKnown')}</th>
                )}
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
                  {showRagesPerDay && (
                    <td>
                      {row.ragesPerDay === 'unlimited'
                        ? t('wizard.classProgression.unlimited')
                        : (row.ragesPerDay ?? '—')}
                    </td>
                  )}
                  {showRageDamageBonus && (
                    <td>{row.rageDamageBonus != null ? formatModifier(row.rageDamageBonus) : '—'}</td>
                  )}
                  {showSorceryPoints && <td>{row.sorceryPoints ?? '—'}</td>}
                  {showCantripsKnown && <td>{row.cantripsKnown ?? '—'}</td>}
                  {showSpellsKnown && <td>{row.spellsKnown ?? '—'}</td>}
                  {showInvocationsKnown && <td>{row.invocationsKnown || '—'}</td>}
                  {activeCircles.map((circleIndex) => (
                    <td key={circleIndex}>{row.spellSlots?.[circleIndex] || '—'}</td>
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
