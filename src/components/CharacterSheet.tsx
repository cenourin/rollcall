import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Check,
  ChevronDown,
  ChevronUp,
  Dices,
  Eye,
  Flame,
  Footprints,
  Heart,
  Pencil,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Zap,
} from 'lucide-react'
import { CLASSES } from '../data/classes'
import { RACES } from '../data/races'
import { BACKGROUNDS } from '../data/backgrounds'
import { SPELLS } from '../data/spells'
import { WEAPONS } from '../data/weapons'
import { TOOLS } from '../data/tools'
import {
  ABILITY_KEYS,
  SKILLS,
  UNARMED_STRIKE_WEAPON,
  abilityModifier,
  formatModifier,
  type Character,
} from '../types/character'
import {
  computeAllSkillProficiencies,
  computeArmorClass,
  computeFinalAbilityScores,
  computeInitiative,
  computeKnownSpellKeys,
  computeMaxHitPointsForLevel,
  computePassivePerception,
  computeProficiencyBonusForLevel,
  computeSavingThrowBonus,
  computeSkillBonus,
  computeSpellAttackBonus,
  computeSpellSaveDc,
  computeWeaponAttackBonus,
  computeWeaponDamageModifier,
} from '../domain/calculations'
import {
  describeEquipmentItem,
  matchEquipmentItem,
  parseToolSlot,
  parseWeaponSlot,
  weaponMatchEntries,
} from '../wizard/equipmentItemMatch'
import { Modal } from './Modal'
import '../wizard/steps/steps.css'
import './CharacterSheet.css'

const MAX_LEVEL = 20

interface StepperProps {
  value: number
  min: number
  max: number
  onIncrement: () => void
  onDecrement: () => void
  decreaseLabel: string
  increaseLabel: string
}

/** compact iOS/macOS-style up/down stepper (chevrons stacked in a bordered pill) */
function Stepper({ value, min, max, onIncrement, onDecrement, decreaseLabel, increaseLabel }: StepperProps) {
  return (
    <span className="ios-stepper__buttons">
      <button
        type="button"
        className="ios-stepper__btn"
        aria-label={increaseLabel}
        disabled={value >= max}
        onClick={onIncrement}
      >
        <ChevronUp size={14} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="ios-stepper__btn"
        aria-label={decreaseLabel}
        disabled={value <= min}
        onClick={onDecrement}
      >
        <ChevronDown size={14} aria-hidden="true" />
      </button>
    </span>
  )
}

interface CharacterSheetProps {
  character: Character
  /** enables inline editing of session counters (level/HP/temp HP/slots/rages) — only the shared character page passes this, the wizard preview stays read-only */
  editable?: boolean
  onFieldChange?: (patch: Partial<Character>) => void
  saveStatus?: 'idle' | 'saving' | 'saved' | 'error'
}

export function CharacterSheet({
  character,
  editable = false,
  onFieldChange,
  saveStatus,
}: CharacterSheetProps) {
  const { t } = useTranslation()
  const [editingName, setEditingName] = useState(false)
  const [expandedSpells, setExpandedSpells] = useState<Set<string>>(new Set())
  const [traitsExpanded, setTraitsExpanded] = useState(true)
  const [featuresExpanded, setFeaturesExpanded] = useState(true)
  const [collapsedResources, setCollapsedResources] = useState<Set<string>>(new Set())
  const [rollResult, setRollResult] = useState<{ gain: number; maxHp: number } | null>(null)

  function toggleResource(resourceKey: string) {
    setCollapsedResources((prev) => {
      const next = new Set(prev)
      if (next.has(resourceKey)) next.delete(resourceKey)
      else next.add(resourceKey)
      return next
    })
  }

  function toggleExpanded(spellKey: string) {
    setExpandedSpells((prev) => {
      const next = new Set(prev)
      if (next.has(spellKey)) next.delete(spellKey)
      else next.add(spellKey)
      return next
    })
  }

  const race = RACES.find((r) => r.key === character.raceKey)
  const classDef = CLASSES.find((c) => c.key === character.classKey)
  const background = BACKGROUNDS.find((b) => b.key === character.backgroundKey)

  if (!race || !classDef || !background) return null

  const finalScores = computeFinalAbilityScores(character.abilityScores, race.abilityBonuses)
  const allSkills = computeAllSkillProficiencies(character.skillProficiencies, race, background)
  const level = character.hpGains.length + 1
  const proficiencyBonus = computeProficiencyBonusForLevel(level)
  const hp = computeMaxHitPointsForLevel(classDef.hitDie, finalScores.con, character.hpGains)
  const ac = computeArmorClass(finalScores.dex)
  const initiative = computeInitiative(finalScores.dex)
  const passivePerception = computePassivePerception(finalScores, allSkills, proficiencyBonus)

  const traits = t(`race.${race.key}.traits`, { returnObjects: true }) as {
    name: string
    description: string
  }[]
  const languages = t(`race.${race.key}.languages`, { returnObjects: true }) as string[]
  const subclass = classDef.subclasses.find((s) => s.key === character.subclassKey)
  const level1Features = classDef.features.filter((f) => f.level === 1)
  const resourceGroups = classDef.exclusiveResources
    .map((resource) => {
      const chosenKeys = character.resourceChoices[resource.key] ?? []
      return { resource, options: resource.options.filter((option) => chosenKeys.includes(option.key)) }
    })
    .filter((group) => group.options.length > 0)
  type EquipmentSlotRef = { kind: 'weapon' | 'tool'; id: string }
  type EquipmentEntry = { text: string; slots: EquipmentSlotRef[] }

  // A weapon/tool-slot item resolves to the chosen item's own name+meta (so
  // it shows up like any other named item — and for weapons, matchEquipmentItem
  // /attacks below pick it up automatically since the text is now its real name).
  function expandItem(item: string, slotPrefix: string, index: number): EquipmentEntry[] {
    const weaponSlot = parseWeaponSlot(item)
    if (weaponSlot) {
      return Array.from({ length: weaponSlot.count }, (_, pick) => {
        const slotId = `${slotPrefix}:${index}` + (weaponSlot.count > 1 ? `#${pick}` : '')
        const chosenKey = character.weaponSlotChoices[slotId]
        const weapon = chosenKey ? WEAPONS.find((w) => w.key === chosenKey) : undefined
        return weapon
          ? { text: t(`weapon.${weapon.key}.name`), slots: [] }
          : { text: item, slots: [{ kind: 'weapon' as const, id: slotId }] }
      })
    }
    const toolSlot = parseToolSlot(item)
    if (toolSlot) {
      const slotId = `${slotPrefix}:${index}`
      const chosenKey = character.toolSlotChoices[slotId]
      const tool = chosenKey ? TOOLS.find((tl) => tl.key === chosenKey) : undefined
      return [
        tool
          ? { text: t(`tool.${tool.key}.name`), slots: [] }
          : { text: item, slots: [{ kind: 'tool' as const, id: slotId }] },
      ]
    }
    return [{ text: item, slots: [] }]
  }

  const classEquipmentEntries = classDef.startingEquipment.flatMap((group) => {
    const chosenOption =
      character.equipmentChoices[group.key] ??
      (group.optionKeys.length === 1 ? group.optionKeys[0] : undefined)
    if (!chosenOption) return []
    const items = t(`class.${classDef.key}.equipment.${group.key}.${chosenOption}.items`, {
      returnObjects: true,
    }) as string[]
    return items.flatMap((item, index) => expandItem(item, `${group.key}:${chosenOption}`, index))
  })
  const classEquipment = classEquipmentEntries.map((entry) => entry.text)
  const backgroundEquipment = t(`background.${background.key}.equipment`, {
    returnObjects: true,
  }) as string[]
  const backgroundEquipmentEntries = backgroundEquipment.flatMap((item, index) =>
    expandItem(item, 'background', index),
  )
  const equipmentEntries = Array.from(
    new Map(
      [...classEquipmentEntries, ...backgroundEquipmentEntries].map((entry) => [entry.text, entry]),
    ).values(),
  )

  const matchedWeapons = [...new Set([...classEquipment, ...backgroundEquipment])]
    .map((item) => matchEquipmentItem(item, weaponMatchEntries(t)))
    .filter((weapon): weapon is (typeof WEAPONS)[number] => weapon !== null && weapon.damage !== null)
  const attacks = [UNARMED_STRIKE_WEAPON, ...matchedWeapons]

  const spellcasting = classDef.spellcasting ?? subclass?.spellcasting
  const knownSpellKeys = computeKnownSpellKeys(character.selectedSpells, subclass ?? null)
  const knownSpells = SPELLS.filter((s) => knownSpellKeys.includes(s.key))
  const knownCantrips = knownSpells.filter((s) => s.level === 0)
  const knownLeveledSpells = knownSpells.filter((s) => s.level > 0)

  const maxSpellSlotsLevel1 = classDef.spellcasting?.spellSlotsLevel1 ?? 0
  const level1Progression = classDef.levelProgression?.find((p) => p.level === 1)
  const maxRages = typeof level1Progression?.ragesPerDay === 'number' ? level1Progression.ragesPerDay : 0

  function clamp(value: number, max: number) {
    return Math.min(max, Math.max(0, value || 0))
  }

  const hitDie = classDef.hitDie

  function levelUp(method: 'average' | 'roll') {
    const gain = method === 'average' ? Math.floor(hitDie / 2) + 1 : 1 + Math.floor(Math.random() * hitDie)
    const newHpGains = [...character.hpGains, gain]
    onFieldChange?.({ hpGains: newHpGains })
    if (method === 'roll') {
      setRollResult({
        gain,
        maxHp: computeMaxHitPointsForLevel(hitDie, finalScores.con, newHpGains),
      })
    }
  }

  function levelDown() {
    onFieldChange?.({ hpGains: character.hpGains.slice(0, -1) })
  }

  return (
    <div className="step character-sheet">
      <header className="character-sheet__header">
        <div className="character-sheet__header-row">
          {editingName ? (
            <input
              type="text"
              className="character-sheet__name-input"
              autoFocus
              value={character.name}
              onChange={(e) => onFieldChange?.({ name: e.target.value })}
              onBlur={() => setEditingName(false)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setEditingName(false)
              }}
            />
          ) : (
            <span className="character-sheet__name">
              <h2>{character.name || t('wizard.characterName')}</h2>
              {editable && (
                <button
                  type="button"
                  className="character-sheet__name-edit"
                  aria-label={t('characterPage.editName')}
                  onClick={() => setEditingName(true)}
                >
                  <Pencil size={15} aria-hidden="true" />
                </button>
              )}
            </span>
          )}
          <span className="character-sheet__header-badges">
            <span className="level-badge">
              <Star size={14} aria-hidden="true" />
              {t('wizard.finalSheet.level')} {level}
              {editable && (
                <span className="level-badge__controls">
                  <button
                    type="button"
                    className="level-badge__btn"
                    aria-label={t('characterPage.levelDown')}
                    disabled={level <= 1}
                    onClick={levelDown}
                  >
                    <ChevronDown size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="level-badge__btn"
                    aria-label={t('characterPage.levelUpAverage')}
                    disabled={level >= MAX_LEVEL}
                    onClick={() => levelUp('average')}
                  >
                    <ChevronUp size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="level-badge__btn"
                    aria-label={t('characterPage.levelUpRoll')}
                    disabled={level >= MAX_LEVEL}
                    onClick={() => levelUp('roll')}
                  >
                    <Dices size={13} aria-hidden="true" />
                  </button>
                </span>
              )}
            </span>
            {editable && saveStatus && saveStatus !== 'idle' && (
              <span className={`character-sheet__save-status character-sheet__save-status--${saveStatus}`}>
                {saveStatus === 'saving' && t('characterPage.saving')}
                {saveStatus === 'saved' && (
                  <>
                    <Check size={12} aria-hidden="true" />
                    {t('characterPage.saved')}
                  </>
                )}
                {saveStatus === 'error' && t('characterPage.saveError')}
              </span>
            )}
          </span>
        </div>
        <p className="helper-text">
          {t(`race.${race.key}.name`)} · {t(`class.${classDef.key}.name`)}
          {subclass && ` (${t(`class.${classDef.key}.subclasses.${subclass.key}.name`)})`} ·{' '}
          {t(`background.${background.key}.name`)}
        </p>
        {editable && (
          <p className="helper-text character-sheet__level-hint">
            {t('characterPage.levelUpHint', { hitDie, avg: Math.floor(hitDie / 2) + 1 })}
            <br />
            {t('characterPage.levelUpHintCon')}
          </p>
        )}
      </header>

      <div className="character-sheet__stats">
        <div className="stat-tile">
          <Heart size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label">{t('wizard.finalSheet.hp')}</span>
          <span className="stat-tile__value stat-tile__value--editable">
            <span>
              {character.currentHp ?? hp} / {hp}
            </span>
            {editable && (
              <Stepper
                value={character.currentHp ?? hp}
                min={0}
                max={hp}
                decreaseLabel={t('characterPage.decrease', { field: t('characterPage.currentHp') })}
                increaseLabel={t('characterPage.increase', { field: t('characterPage.currentHp') })}
                onIncrement={() =>
                  onFieldChange?.({ currentHp: clamp((character.currentHp ?? hp) + 1, hp) })
                }
                onDecrement={() =>
                  onFieldChange?.({ currentHp: clamp((character.currentHp ?? hp) - 1, hp) })
                }
              />
            )}
          </span>
        </div>
        {(editable || character.tempHp > 0) && (
          <div className="stat-tile">
            <Heart size={18} aria-hidden="true" className="stat-tile__icon" />
            <span className="stat-tile__label">{t('characterPage.tempHp')}</span>
            <span className="stat-tile__value stat-tile__value--editable">
              <span>{character.tempHp}</span>
              {editable && (
                <Stepper
                  value={character.tempHp}
                  min={0}
                  max={999}
                  decreaseLabel={t('characterPage.decrease', { field: t('characterPage.tempHp') })}
                  increaseLabel={t('characterPage.increase', { field: t('characterPage.tempHp') })}
                  onIncrement={() => onFieldChange?.({ tempHp: character.tempHp + 1 })}
                  onDecrement={() => onFieldChange?.({ tempHp: Math.max(0, character.tempHp - 1) })}
                />
              )}
            </span>
          </div>
        )}
        <div className="stat-tile">
          <Shield size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label">{t('wizard.finalSheet.ac')}</span>
          <span className="stat-tile__value">{ac}</span>
        </div>
        <div className="stat-tile">
          <Zap size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label">{t('wizard.finalSheet.initiative')}</span>
          <span className="stat-tile__value">{formatModifier(initiative)}</span>
        </div>
        <div className="stat-tile">
          <Footprints size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label">{t('wizard.finalSheet.speed')}</span>
          <span className="stat-tile__value">{race.speed}m</span>
        </div>
        <div className="stat-tile">
          <TrendingUp size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label">{t('wizard.finalSheet.proficiencyBonus')}</span>
          <span className="stat-tile__value">{formatModifier(proficiencyBonus)}</span>
        </div>
        <div className="stat-tile">
          <Eye size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label stat-tile__label--wrap">
            {t('wizard.finalSheet.passivePerception')}
          </span>
          <span className="stat-tile__value">{passivePerception}</span>
        </div>
        {maxSpellSlotsLevel1 > 0 && (
          <div className="stat-tile">
            <Sparkles size={18} aria-hidden="true" className="stat-tile__icon" />
            <span className="stat-tile__label">{t('characterPage.spellSlotsUsed')}</span>
            <span className="stat-tile__value stat-tile__value--editable">
              <span>
                {character.spellSlotsUsedLevel1} / {maxSpellSlotsLevel1}
              </span>
              {editable && (
                <Stepper
                  value={character.spellSlotsUsedLevel1}
                  min={0}
                  max={maxSpellSlotsLevel1}
                  decreaseLabel={t('characterPage.decrease', {
                    field: t('characterPage.spellSlotsUsed'),
                  })}
                  increaseLabel={t('characterPage.increase', {
                    field: t('characterPage.spellSlotsUsed'),
                  })}
                  onIncrement={() =>
                    onFieldChange?.({
                      spellSlotsUsedLevel1: clamp(character.spellSlotsUsedLevel1 + 1, maxSpellSlotsLevel1),
                    })
                  }
                  onDecrement={() =>
                    onFieldChange?.({
                      spellSlotsUsedLevel1: clamp(character.spellSlotsUsedLevel1 - 1, maxSpellSlotsLevel1),
                    })
                  }
                />
              )}
            </span>
          </div>
        )}
        {maxRages > 0 && (
          <div className="stat-tile">
            <Flame size={18} aria-hidden="true" className="stat-tile__icon" />
            <span className="stat-tile__label">{t('characterPage.ragesUsed')}</span>
            <span className="stat-tile__value stat-tile__value--editable">
              <span>
                {character.ragesUsed} / {maxRages}
              </span>
              {editable && (
                <Stepper
                  value={character.ragesUsed}
                  min={0}
                  max={maxRages}
                  decreaseLabel={t('characterPage.decrease', { field: t('characterPage.ragesUsed') })}
                  increaseLabel={t('characterPage.increase', { field: t('characterPage.ragesUsed') })}
                  onIncrement={() =>
                    onFieldChange?.({ ragesUsed: clamp(character.ragesUsed + 1, maxRages) })
                  }
                  onDecrement={() =>
                    onFieldChange?.({ ragesUsed: clamp(character.ragesUsed - 1, maxRages) })
                  }
                />
              )}
            </span>
          </div>
        )}
      </div>

      <div className="character-sheet__abilities">
        {ABILITY_KEYS.map((ability) => (
          <div key={ability} className="stat-tile">
            <span className="stat-tile__label">{t(`ability.${ability}`)}</span>
            <span className="stat-tile__value">{finalScores[ability]}</span>
            <span className="helper-text">{formatModifier(abilityModifier(finalScores[ability]))}</span>
          </div>
        ))}
      </div>

      <div className="character-sheet__columns">
        <section>
          <h3>{t('wizard.finalSheet.savingThrows')}</h3>
          <ul className="proficiency-list">
            {ABILITY_KEYS.map((ability) => {
              const proficient = classDef.savingThrows.includes(ability)
              return (
                <li
                  key={ability}
                  className={'proficiency-row' + (proficient ? ' proficiency-row--proficient' : '')}
                >
                  <span className="proficiency-row__name">
                    <span className="proficiency-row__icon-slot">
                      {proficient && (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span className="sr-only">{t('wizard.finalSheet.proficient')}</span>
                        </>
                      )}
                    </span>
                    {t(`ability.${ability}`)}
                  </span>
                  <span className="proficiency-row__value">
                    {formatModifier(
                      computeSavingThrowBonus(ability, finalScores, classDef, proficiencyBonus),
                    )}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>

        <section>
          <h3>{t('wizard.finalSheet.skills')}</h3>
          <ul className="proficiency-list">
            {SKILLS.map((skill) => {
              const proficient = allSkills.includes(skill.key)
              return (
                <li
                  key={skill.key}
                  className={'proficiency-row' + (proficient ? ' proficiency-row--proficient' : '')}
                >
                  <span className="proficiency-row__name">
                    <span className="proficiency-row__icon-slot">
                      {proficient && (
                        <>
                          <Check size={14} aria-hidden="true" />
                          <span className="sr-only">{t('wizard.finalSheet.proficient')}</span>
                        </>
                      )}
                    </span>
                    {t(`skill.${skill.key}`)}
                  </span>
                  <span className="proficiency-row__value">
                    {formatModifier(
                      computeSkillBonus(skill.key, finalScores, allSkills, proficiencyBonus),
                    )}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <div className="character-sheet__columns">
        <section>
          <h3>
            <button
              type="button"
              className="character-sheet__section-toggle"
              onClick={() => setTraitsExpanded((v) => !v)}
              aria-expanded={traitsExpanded}
            >
              {traitsExpanded ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
              {t('wizard.finalSheet.traits')}
            </button>
          </h3>
          {traitsExpanded && (
            <ul className="selection-card__list">
              {traits.map((trait) => (
                <li key={trait.name}>
                  <strong>{trait.name}:</strong> {trait.description}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h3>
            <button
              type="button"
              className="character-sheet__section-toggle"
              onClick={() => setFeaturesExpanded((v) => !v)}
              aria-expanded={featuresExpanded}
            >
              {featuresExpanded ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
              {t('wizard.finalSheet.features')}
            </button>
          </h3>
          {featuresExpanded && (
            <ul className="selection-card__list">
              {level1Features.map((feature) => (
                <li key={feature.key}>
                  <strong>{t(`class.${classDef.key}.features.${feature.key}.name`)}:</strong>{' '}
                  {t(`class.${classDef.key}.features.${feature.key}.description`)}
                </li>
              ))}
              <li>
                <strong>{t(`background.${background.key}.feature.name`)}:</strong>{' '}
                {t(`background.${background.key}.feature.description`)}
              </li>
            </ul>
          )}
        </section>
      </div>

      {resourceGroups.map(({ resource, options }) => {
        const expanded = !collapsedResources.has(resource.key)
        return (
          <section key={resource.key}>
            <h3>
              <button
                type="button"
                className="character-sheet__section-toggle"
                onClick={() => toggleResource(resource.key)}
                aria-expanded={expanded}
              >
                {expanded ? (
                  <ChevronUp size={16} aria-hidden="true" />
                ) : (
                  <ChevronDown size={16} aria-hidden="true" />
                )}
                {t(`class.${classDef.key}.resources.${resource.key}.name`)}
              </button>
            </h3>
            {expanded && (
              <ul className="selection-card__list">
                {options.map((option) => (
                  <li key={option.key}>
                    <strong>
                      {t(`class.${classDef.key}.resources.${resource.key}.options.${option.key}.name`)}
                    </strong>
                    :{' '}
                    {t(
                      `class.${classDef.key}.resources.${resource.key}.options.${option.key}.description`,
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )
      })}

      <section>
        <h3>{t('wizard.finalSheet.languages')}</h3>
        <ul className="tag-list">
          {languages.map((language) => (
            <li key={language}>{language}</li>
          ))}
          {background.languages > 0 && (
            <li>{t('wizard.backgroundDetails.languages', { count: background.languages })}</li>
          )}
        </ul>
      </section>

      <section>
        <h3>{t('wizard.finalSheet.equipment')}</h3>
        <ul className="tag-list">
          {equipmentEntries.map(({ text: item, slots }) => {
            const meta = describeEquipmentItem(item, t)
            const unresolved = slots.some((slot) =>
              slot.kind === 'weapon'
                ? !character.weaponSlotChoices[slot.id]
                : !character.toolSlotChoices[slot.id],
            )
            return (
              <li key={item} className={unresolved ? 'tag-list__item--unresolved' : undefined}>
                <span>{item}</span>
                {meta && <span className="equipment-option__meta">{meta}</span>}
              </li>
            )
          })}
        </ul>
      </section>

      <section>
        <h3>{t('wizard.finalSheet.attacks')}</h3>
        <ul className="tag-list">
          {attacks.map((weapon) => {
            const attackBonus = computeWeaponAttackBonus(weapon, finalScores, proficiencyBonus)
            const damageModifier = computeWeaponDamageModifier(weapon, finalScores)
            const damage = weapon.damage
              ? `${weapon.damage.dice}${damageModifier >= 0 ? '+' : ''}${damageModifier} ${t(`damageType.${weapon.damage.type}`)}`
              : null
            return (
              <li key={weapon.key}>
                <span>{t(`weapon.${weapon.key}.name`)}</span>
                <span className="equipment-option__meta">
                  {[`${t('wizard.finalSheet.attackBonus')} ${formatModifier(attackBonus)}`, damage]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      {spellcasting && knownSpells.length > 0 && (
        <section className="character-sheet__spells">
          <h3>{t('wizard.finalSheet.spells')}</h3>
          <div
            className="spellcasting-summary"
            title={[
              t('wizard.finalSheet.spellSaveDcFormula', {
                ability: t(`ability.${spellcasting.ability}`),
              }),
              t('wizard.finalSheet.spellAttackBonusFormula', {
                ability: t(`ability.${spellcasting.ability}`),
              }),
            ].join('\n')}
          >
            <span className="spellcasting-summary__item">
              <span className="spellcasting-summary__label">
                {t('wizard.abilityScores.spellcastingAbility')}
              </span>
              <span className="spellcasting-summary__value">
                {t(`ability.${spellcasting.ability}`)}
              </span>
            </span>
            <span className="spellcasting-summary__item">
              <span className="spellcasting-summary__label">{t('wizard.finalSheet.spellSaveDc')}</span>
              <span className="spellcasting-summary__value">
                {computeSpellSaveDc(finalScores[spellcasting.ability], proficiencyBonus)}
              </span>
            </span>
            <span className="spellcasting-summary__item">
              <span className="spellcasting-summary__label">
                {t('wizard.finalSheet.spellAttackBonus')}
              </span>
              <span className="spellcasting-summary__value">
                {formatModifier(computeSpellAttackBonus(finalScores[spellcasting.ability], proficiencyBonus))}
              </span>
            </span>
          </div>

          {[
            { label: t('wizard.spells.cantrips'), spells: knownCantrips },
            { label: t('wizard.spells.level1'), spells: knownLeveledSpells },
          ]
            .filter((group) => group.spells.length > 0)
            .map((group) => (
              <div key={group.label} className="character-sheet__spell-group">
                <p className="class-details__level-label">{group.label}</p>
                <div className="spell-list">
                  {group.spells.map((spell) => (
                    <div key={spell.key} className="spell-option spell-option--static">
                      <span className="spell-option__body">
                        <span className="spell-option__title">
                          <strong>{t(`spell.${spell.key}.name`)}</strong>
                          {spell.ritual && (
                            <span className="spell-tag">{t('wizard.spells.ritual')}</span>
                          )}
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
                        <span className="spell-option__meta">
                          {[
                            t(`spellSchool.${spell.school}`),
                            t(`spell.${spell.key}.castingTime`),
                            t(`spell.${spell.key}.range`),
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                        <button
                          type="button"
                          className="spell-option__toggle"
                          onClick={() => toggleExpanded(spell.key)}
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
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </section>
      )}

      {rollResult && (
        <Modal title={t('characterPage.rollResultTitle')} onClose={() => setRollResult(null)}>
          <p>
            {t('characterPage.rollResultBody', {
              gain: rollResult.gain,
              hitDie,
              maxHp: rollResult.maxHp,
            })}
          </p>
        </Modal>
      )}
    </div>
  )
}
