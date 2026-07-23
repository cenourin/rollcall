import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  Footprints,
  Heart,
  Shield,
  TrendingUp,
  Zap,
} from 'lucide-react'
import { CLASSES } from '../data/classes'
import { RACES } from '../data/races'
import { BACKGROUNDS } from '../data/backgrounds'
import { SPELLS } from '../data/spells'
import {
  ABILITY_KEYS,
  PROFICIENCY_BONUS_LEVEL_1,
  SKILLS,
  abilityModifier,
  formatModifier,
  type Character,
} from '../types/character'
import {
  computeAllSkillProficiencies,
  computeArmorClass,
  computeFinalAbilityScores,
  computeHitPoints,
  computeInitiative,
  computeKnownSpellKeys,
  computePassivePerception,
  computeSavingThrowBonus,
  computeSkillBonus,
  computeSpellAttackBonus,
  computeSpellSaveDc,
} from '../domain/calculations'
import '../wizard/steps/steps.css'
import './CharacterSheet.css'

export function CharacterSheet({ character }: { character: Character }) {
  const { t } = useTranslation()
  const [expandedSpells, setExpandedSpells] = useState<Set<string>>(new Set())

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
  const hp = computeHitPoints(classDef.hitDie, finalScores.con)
  const ac = computeArmorClass(finalScores.dex)
  const initiative = computeInitiative(finalScores.dex)
  const passivePerception = computePassivePerception(finalScores, allSkills)

  const traits = t(`race.${race.key}.traits`, { returnObjects: true }) as {
    name: string
    description: string
  }[]
  const subclass = classDef.subclasses.find((s) => s.key === character.subclassKey)
  const level1Features = classDef.features.filter((f) => f.level === 1)
  const chosenResources = classDef.exclusiveResources.flatMap((resource) => {
    const chosenKeys = character.resourceChoices[resource.key] ?? []
    return resource.options
      .filter((option) => chosenKeys.includes(option.key))
      .map((option) => ({ resource, option }))
  })
  const classEquipment = classDef.startingEquipment.flatMap((group) => {
    const chosenOption =
      character.equipmentChoices[group.key] ??
      (group.optionKeys.length === 1 ? group.optionKeys[0] : undefined)
    if (!chosenOption) return []
    return t(`class.${classDef.key}.equipment.${group.key}.${chosenOption}.items`, {
      returnObjects: true,
    }) as string[]
  })
  const backgroundEquipment = t(`background.${background.key}.equipment`, {
    returnObjects: true,
  }) as string[]

  const spellcasting = classDef.spellcasting ?? subclass?.spellcasting
  const knownSpellKeys = computeKnownSpellKeys(character.selectedSpells, subclass ?? null)
  const knownSpells = SPELLS.filter((s) => knownSpellKeys.includes(s.key))
  const knownCantrips = knownSpells.filter((s) => s.level === 0)
  const knownLeveledSpells = knownSpells.filter((s) => s.level > 0)

  return (
    <div className="step character-sheet">
      <header className="character-sheet__header">
        <h2>{character.name || t('wizard.characterName')}</h2>
        <p className="helper-text">
          {t(`race.${race.key}.name`)} · {t(`class.${classDef.key}.name`)}
          {subclass && ` (${t(`class.${classDef.key}.subclasses.${subclass.key}.name`)})`} ·{' '}
          {t('wizard.finalSheet.level')} 1 · {t(`background.${background.key}.name`)}
        </p>
      </header>

      <div className="character-sheet__stats">
        <div className="stat-tile">
          <Heart size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label">{t('wizard.finalSheet.hp')}</span>
          <span className="stat-tile__value">{hp}</span>
        </div>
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
          <span className="stat-tile__value">{formatModifier(PROFICIENCY_BONUS_LEVEL_1)}</span>
        </div>
        <div className="stat-tile">
          <Eye size={18} aria-hidden="true" className="stat-tile__icon" />
          <span className="stat-tile__label">{t('wizard.finalSheet.passivePerception')}</span>
          <span className="stat-tile__value">{passivePerception}</span>
        </div>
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
                    {formatModifier(computeSavingThrowBonus(ability, finalScores, classDef))}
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
                    {formatModifier(computeSkillBonus(skill.key, finalScores, allSkills))}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <div className="character-sheet__columns">
        <section>
          <h3>{t('wizard.finalSheet.traits')}</h3>
          <ul className="selection-card__list">
            {traits.map((trait) => (
              <li key={trait.name}>
                <strong>{trait.name}:</strong> {trait.description}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>{t('wizard.finalSheet.features')}</h3>
          <ul className="selection-card__list">
            {level1Features.map((feature) => (
              <li key={feature.key}>
                <strong>{t(`class.${classDef.key}.features.${feature.key}.name`)}:</strong>{' '}
                {t(`class.${classDef.key}.features.${feature.key}.description`)}
              </li>
            ))}
            {chosenResources.map(({ resource, option }) => (
              <li key={`${resource.key}-${option.key}`}>
                <strong>
                  {t(`class.${classDef.key}.resources.${resource.key}.options.${option.key}.name`)}
                </strong>{' '}
                ({t(`class.${classDef.key}.resources.${resource.key}.name`)}):{' '}
                {t(`class.${classDef.key}.resources.${resource.key}.options.${option.key}.description`)}
              </li>
            ))}
            <li>
              <strong>{t(`background.${background.key}.feature.name`)}:</strong>{' '}
              {t(`background.${background.key}.feature.description`)}
            </li>
          </ul>
        </section>
      </div>

      <section>
        <h3>{t('wizard.finalSheet.equipment')}</h3>
        <ul className="tag-list">
          {[...new Set([...classEquipment, ...backgroundEquipment])].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {spellcasting && knownSpells.length > 0 && (
        <section className="character-sheet__spells">
          <h3>{t('wizard.finalSheet.spells')}</h3>
          <p className="helper-text">
            {t('wizard.finalSheet.spellSaveDc')}: {computeSpellSaveDc(finalScores[spellcasting.ability])} ·{' '}
            {t('wizard.finalSheet.spellAttackBonus')}:{' '}
            {formatModifier(computeSpellAttackBonus(finalScores[spellcasting.ability]))}
          </p>
          <p className="helper-text character-sheet__spell-formula">
            {t('wizard.finalSheet.spellSaveDcFormula', {
              ability: t(`ability.${spellcasting.ability}`),
            })}
            <br />
            {t('wizard.finalSheet.spellAttackBonusFormula', {
              ability: t(`ability.${spellcasting.ability}`),
            })}
          </p>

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
    </div>
  )
}
