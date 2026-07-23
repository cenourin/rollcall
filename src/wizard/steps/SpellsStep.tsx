import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { CLASSES } from '../../data/classes'
import { RACES } from '../../data/races'
import { SPELLS } from '../../data/spells'
import {
  computeFinalAbilityScores,
  computeGrantedSpellKeys,
  computePreparedSpellCount,
} from '../../domain/calculations'
import {
  abilityModifier,
  formatModifier,
  type CastingTimeCategory,
  type SpellSchoolKey,
} from '../../types/character'
import { useWizard } from '../WizardContext'
import { FilterChipGroup } from '../../components/FilterChipGroup'
import './steps.css'

const FILTERABLE_CASTING_TIMES: CastingTimeCategory[] = ['action', 'bonusAction', 'reaction']

export function SpellsStep() {
  const { t } = useTranslation()
  const { character, dispatch } = useWizard()
  const [expandedSpells, setExpandedSpells] = useState<Set<string>>(new Set())
  const [schoolFilter, setSchoolFilter] = useState<SpellSchoolKey | null>(null)
  const [castingTimeFilter, setCastingTimeFilter] = useState<CastingTimeCategory | null>(null)
  const [ritualOnly, setRitualOnly] = useState(false)
  const [concentrationOnly, setConcentrationOnly] = useState(false)

  function toggleExpanded(spellKey: string, event: React.MouseEvent) {
    event.preventDefault()
    event.stopPropagation()
    setExpandedSpells((prev) => {
      const next = new Set(prev)
      if (next.has(spellKey)) next.delete(spellKey)
      else next.add(spellKey)
      return next
    })
  }
  const classDef = CLASSES.find((c) => c.key === character.classKey)
  const race = RACES.find((r) => r.key === character.raceKey)
  const subclass = classDef?.subclasses.find((s) => s.key === character.subclassKey) ?? null
  const spellcasting = classDef?.spellcasting ?? subclass?.spellcasting
  const fromSubclass = !classDef?.spellcasting && !!subclass?.spellcasting

  if (!classDef || !spellcasting) return null

  const spellListClassKey = fromSubclass ? subclass!.spellcasting!.spellListClassKey : classDef.key
  const restrictedSchools = fromSubclass ? subclass!.spellcasting!.restrictedSchools : []

  const grantedKeys = new Set([
    ...computeGrantedSpellKeys(subclass, 0),
    ...computeGrantedSpellKeys(subclass, 1),
  ])
  const grantedSpellName = subclass
    ? t(`class.${classDef.key}.subclasses.${subclass.key}.name`)
    : ''

  // per SRD, third-caster subclasses (Eldritch Knight, Arcane Trickster) restrict which
  // schools their known LEVELED spells can come from, but not their cantrips
  const cantrips = SPELLS.filter(
    (s) => s.level === 0 && (s.classes.includes(spellListClassKey) || grantedKeys.has(s.key)),
  )
  const level1Spells = SPELLS.filter(
    (s) =>
      s.level === 1 &&
      (grantedKeys.has(s.key) ||
        (s.classes.includes(spellListClassKey) &&
          (restrictedSchools.length === 0 || restrictedSchools.includes(s.school)))),
  )
  const selectedCantrips = character.selectedSpells.filter((key) =>
    cantrips.some((c) => c.key === key),
  )
  const selectedLevel1 = character.selectedSpells.filter((key) =>
    level1Spells.some((s) => s.key === key),
  )

  const availableSchools = [...new Set([...cantrips, ...level1Spells].map((s) => s.school))].sort()
  const availableCastingTimes = FILTERABLE_CASTING_TIMES.filter((category) =>
    [...cantrips, ...level1Spells].some((s) => s.castingTimeCategory === category),
  )
  const hasActiveFilters =
    schoolFilter !== null || castingTimeFilter !== null || ritualOnly || concentrationOnly

  function matchesFilters(spell: (typeof cantrips)[number]) {
    return (
      (!schoolFilter || spell.school === schoolFilter) &&
      (!castingTimeFilter || spell.castingTimeCategory === castingTimeFilter) &&
      (!ritualOnly || spell.ritual) &&
      (!concentrationOnly || spell.concentration)
    )
  }

  const filteredCantrips = cantrips.filter((s) => grantedKeys.has(s.key) || matchesFilters(s))
  const filteredLevel1Spells = level1Spells.filter((s) => grantedKeys.has(s.key) || matchesFilters(s))

  function clearFilters() {
    setSchoolFilter(null)
    setCastingTimeFilter(null)
    setRitualOnly(false)
    setConcentrationOnly(false)
  }

  const finalScores = computeFinalAbilityScores(character.abilityScores, race?.abilityBonuses ?? {})
  const isPreparedFromFull = spellcasting.spellSelectionMode === 'preparedFromFull'

  const level1Limit = isPreparedFromFull
    ? computePreparedSpellCount(finalScores[spellcasting.ability], 1)
    : spellcasting.spellsKnownOrPreparedCount!

  const level1Formula = isPreparedFromFull
    ? t('wizard.spells.preparedFormula', {
        ability: t(`ability.${spellcasting.ability}`),
        modifier: formatModifier(abilityModifier(finalScores[spellcasting.ability])),
        className: t(`class.${classDef.key}.name`),
      })
    : undefined

  function toggle(spellKey: string, group: 'cantrip' | 'level1') {
    const isSelected = character.selectedSpells.includes(spellKey)
    if (isSelected) {
      dispatch({ type: 'TOGGLE_SPELL', spellKey })
      return
    }
    const limit = group === 'cantrip' ? spellcasting!.cantripsKnown : level1Limit
    const currentCount = group === 'cantrip' ? selectedCantrips.length : selectedLevel1.length
    if (currentCount >= limit) return
    dispatch({ type: 'TOGGLE_SPELL', spellKey })
  }

  function renderSpellGroup(
    spells: typeof cantrips,
    group: 'cantrip' | 'level1',
    titleKey: string,
    instructionsKey: string,
    limit: number,
    selectedCount: number,
    formula?: string,
  ) {
    const limitReached = selectedCount >= limit
    const hasGranted = spells.some((s) => grantedKeys.has(s.key))
    return (
      <div>
        <div className="spell-group__header">
          <h3>{t(titleKey)}</h3>
          <span
            className={'spell-count-badge' + (limitReached ? ' spell-count-badge--full' : '')}
          >
            {t('wizard.spells.selected', { selected: selectedCount, limit })}
          </span>
        </div>
        <p className="helper-text">{t(instructionsKey, { count: limit })}</p>
        {formula && <p className="helper-text">{formula}</p>}
        {hasGranted && (
          <p className="helper-text">
            {t('wizard.spells.grantedNotice', { subclass: grantedSpellName })}
          </p>
        )}
        {spells.length === 0 && <p className="filter-no-results">{t('wizard.filters.noResults')}</p>}
        <div className="spell-list">
          {spells.map((spell) => {
            const granted = grantedKeys.has(spell.key)
            const selected = granted || character.selectedSpells.includes(spell.key)
            const disabled = granted || (!selected && limitReached)
            const metaParts = [
              t(`spellSchool.${spell.school}`),
              t(`spell.${spell.key}.castingTime`),
              t(`spell.${spell.key}.range`),
            ].filter(Boolean)
            return (
              <label
                key={spell.key}
                className={
                  'spell-option' +
                  (selected ? ' spell-option--selected' : '') +
                  (disabled ? ' spell-option--disabled' : '')
                }
              >
                <input
                  type="checkbox"
                  checked={selected}
                  disabled={disabled}
                  onChange={() => toggle(spell.key, group)}
                />
                <span className="spell-option__body">
                  <span className="spell-option__title">
                    <strong>{t(`spell.${spell.key}.name`)}</strong>
                    {granted && (
                      <span className="spell-tag">
                        {t('wizard.spells.grantedBySubclass', { subclass: grantedSpellName })}
                      </span>
                    )}
                    {spell.ritual && <span className="spell-tag">{t('wizard.spells.ritual')}</span>}
                    {spell.concentration && (
                      <span className="spell-tag">{t('wizard.spells.concentration')}</span>
                    )}
                    {spell.components.verbal && (
                      <span className="spell-tag">{t('wizard.spells.componentVerbal')}</span>
                    )}
                    {spell.components.somatic && (
                      <span className="spell-tag">{t('wizard.spells.componentSomatic')}</span>
                    )}
                    {spell.components.material && (
                      <span className="spell-tag">{t('wizard.spells.componentMaterial')}</span>
                    )}
                  </span>
                  <span className="spell-option__meta">{metaParts.join(' · ')}</span>
                  <button
                    type="button"
                    className="spell-option__toggle"
                    onClick={(e) => toggleExpanded(spell.key, e)}
                  >
                    {expandedSpells.has(spell.key) ? (
                      <ChevronUp size={14} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={14} aria-hidden="true" />
                    )}
                    {t(
                      expandedSpells.has(spell.key)
                        ? 'wizard.spells.hideDescription'
                        : 'wizard.spells.showDescription',
                    )}
                  </button>
                  {expandedSpells.has(spell.key) && (
                    <span className="spell-option__description">
                      {t(`spell.${spell.key}.description`)}
                    </span>
                  )}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="step">
      <h2>{t('wizard.steps.spells')}</h2>

      {fromSubclass && (
        <p className="helper-text">
          {t('wizard.spells.availableFromLevel', {
            level: subclass!.spellcasting!.grantedAtLevel,
            subclass: grantedSpellName,
          })}
        </p>
      )}

      <div className="filter-bar">
        <FilterChipGroup
          label={t('wizard.spells.filterBySchool')}
          value={schoolFilter}
          onChange={setSchoolFilter}
          options={availableSchools.map((school) => ({
            key: school,
            label: t(`spellSchool.${school}`),
          }))}
        />
        <FilterChipGroup
          label={t('wizard.spells.filterByCastingTime')}
          value={castingTimeFilter}
          onChange={setCastingTimeFilter}
          options={availableCastingTimes.map((category) => ({
            key: category,
            label: t(`wizard.spells.castingTimeCategory.${category}`),
          }))}
        />
        <div className="filter-bar__group">
          <span className="filter-bar__label">{t('wizard.spells.filterByProperties')}</span>
          <button
            type="button"
            className={'filter-chip' + (ritualOnly ? ' filter-chip--active' : '')}
            aria-pressed={ritualOnly}
            onClick={() => setRitualOnly((v) => !v)}
          >
            {t('wizard.spells.ritual')}
          </button>
          <button
            type="button"
            className={'filter-chip' + (concentrationOnly ? ' filter-chip--active' : '')}
            aria-pressed={concentrationOnly}
            onClick={() => setConcentrationOnly((v) => !v)}
          >
            {t('wizard.spells.concentration')}
          </button>
        </div>
        {hasActiveFilters && (
          <button type="button" className="filter-bar__clear" onClick={clearFilters}>
            {t('wizard.filters.clear')}
          </button>
        )}
      </div>

      {renderSpellGroup(
        filteredCantrips,
        'cantrip',
        'wizard.spells.cantrips',
        'wizard.spells.chooseCantrips',
        spellcasting.cantripsKnown,
        selectedCantrips.length,
      )}

      {renderSpellGroup(
        filteredLevel1Spells,
        'level1',
        'wizard.spells.level1',
        'wizard.spells.chooseLevel1',
        level1Limit,
        selectedLevel1.length,
        level1Formula,
      )}
    </div>
  )
}
