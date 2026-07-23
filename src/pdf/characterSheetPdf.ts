import { PDFDocument, type PDFForm } from 'pdf-lib'
import i18n from '../i18n'
import { RACES } from '../data/races'
import { CLASSES } from '../data/classes'
import { BACKGROUNDS } from '../data/backgrounds'
import {
  ABILITY_KEYS,
  PROFICIENCY_BONUS_LEVEL_1,
  SKILLS,
  abilityModifier,
  formatModifier,
  type AbilityKey,
  type Character,
  type SkillKey,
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

// Field names below match the official WotC fillable PDF (public/character-sheet-5e.pdf),
// discovered via form.getFields() — they don't follow a consistent naming convention and
// several carry stray trailing spaces, so they're pinned here exactly rather than derived.
const TEMPLATE_URL = '/character-sheet-5e.pdf'

const ABILITY_SCORE_FIELDS: Record<AbilityKey, string> = {
  str: 'STR',
  dex: 'DEX',
  con: 'CON',
  int: 'INT',
  wis: 'WIS',
  cha: 'CHA',
}

const ABILITY_MOD_FIELDS: Record<AbilityKey, string> = {
  str: 'STRmod',
  dex: 'DEXmod ',
  con: 'CONmod',
  int: 'INTmod',
  wis: 'WISmod',
  cha: 'CHamod',
}

const SAVE_TEXT_FIELDS: Record<AbilityKey, string> = {
  str: 'ST Strength',
  dex: 'ST Dexterity',
  con: 'ST Constitution',
  int: 'ST Intelligence',
  wis: 'ST Wisdom',
  cha: 'ST Charisma',
}

const SAVE_CHECKBOX_FIELDS: Record<AbilityKey, string> = {
  str: 'Check Box 11',
  dex: 'Check Box 18',
  con: 'Check Box 19',
  int: 'Check Box 20',
  wis: 'Check Box 21',
  cha: 'Check Box 22',
}

const SKILL_TEXT_FIELDS: Record<SkillKey, string> = {
  acrobatics: 'Acrobatics',
  animalHandling: 'Animal',
  arcana: 'Arcana',
  athletics: 'Athletics',
  deception: 'Deception ',
  history: 'History ',
  insight: 'Insight',
  intimidation: 'Intimidation',
  investigation: 'Investigation ',
  medicine: 'Medicine',
  nature: 'Nature',
  perception: 'Perception ',
  performance: 'Performance',
  persuasion: 'Persuasion',
  religion: 'Religion',
  sleightOfHand: 'SleightofHand',
  stealth: 'Stealth ',
  survival: 'Survival',
}

const SKILL_CHECKBOX_FIELDS: Record<SkillKey, string> = {
  acrobatics: 'Check Box 23',
  animalHandling: 'Check Box 24',
  arcana: 'Check Box 25',
  athletics: 'Check Box 26',
  deception: 'Check Box 27',
  history: 'Check Box 28',
  insight: 'Check Box 29',
  intimidation: 'Check Box 30',
  investigation: 'Check Box 31',
  medicine: 'Check Box 32',
  nature: 'Check Box 33',
  perception: 'Check Box 34',
  performance: 'Check Box 35',
  persuasion: 'Check Box 36',
  religion: 'Check Box 37',
  sleightOfHand: 'Check Box 38',
  stealth: 'Check Box 39',
  survival: 'Check Box 40',
}

function setText(form: PDFForm, field: string, value: string) {
  if (!value) return
  form.getTextField(field).setText(value)
}

/** Builds the filled PDF bytes for a completed level-1 character. */
export async function buildCharacterSheetPdf(character: Character): Promise<Uint8Array> {
  const race = RACES.find((r) => r.key === character.raceKey)
  const classDef = CLASSES.find((c) => c.key === character.classKey)
  const background = BACKGROUNDS.find((b) => b.key === character.backgroundKey)
  if (!race || !classDef || !background) {
    throw new Error('Character is missing race, class, or background')
  }

  const t = i18n.t.bind(i18n)
  const subclass = classDef.subclasses.find((s) => s.key === character.subclassKey)

  const finalScores = computeFinalAbilityScores(character.abilityScores, race.abilityBonuses)
  const allSkills = computeAllSkillProficiencies(character.skillProficiencies, race, background)
  const hp = computeHitPoints(classDef.hitDie, finalScores.con)
  const ac = computeArmorClass(finalScores.dex)
  const initiative = computeInitiative(finalScores.dex)
  const passivePerception = computePassivePerception(finalScores, allSkills, PROFICIENCY_BONUS_LEVEL_1)

  const templateBytes = await fetch(TEMPLATE_URL).then((res) => res.arrayBuffer())
  const pdfDoc = await PDFDocument.load(templateBytes)
  const form = pdfDoc.getForm()

  setText(form, 'CharacterName', character.name)
  setText(form, 'CharacterName 2', character.name)

  const subclassName = subclass
    ? ` (${t(`class.${classDef.key}.subclasses.${subclass.key}.name`)})`
    : ''
  setText(form, 'ClassLevel', `${t(`class.${classDef.key}.name`)}${subclassName} 1`)
  setText(form, 'Background', t(`background.${background.key}.name`))
  setText(form, 'Race ', t(`race.${race.key}.name`))

  setText(form, 'ProfBonus', formatModifier(PROFICIENCY_BONUS_LEVEL_1))
  setText(form, 'AC', String(ac))
  setText(form, 'Initiative', formatModifier(initiative))
  setText(form, 'Speed', `${race.speed}m`)
  setText(form, 'HPMax', String(hp))
  setText(form, 'HD', `d${classDef.hitDie}`)
  setText(form, 'HDTotal', '1')
  setText(form, 'Passive', String(passivePerception))

  for (const ability of ABILITY_KEYS) {
    setText(form, ABILITY_SCORE_FIELDS[ability], String(finalScores[ability]))
    setText(form, ABILITY_MOD_FIELDS[ability], formatModifier(abilityModifier(finalScores[ability])))
    setText(
      form,
      SAVE_TEXT_FIELDS[ability],
      formatModifier(computeSavingThrowBonus(ability, finalScores, classDef, PROFICIENCY_BONUS_LEVEL_1)),
    )
    if (classDef.savingThrows.includes(ability)) {
      form.getCheckBox(SAVE_CHECKBOX_FIELDS[ability]).check()
    }
  }

  for (const skill of SKILLS) {
    setText(
      form,
      SKILL_TEXT_FIELDS[skill.key],
      formatModifier(computeSkillBonus(skill.key, finalScores, allSkills, PROFICIENCY_BONUS_LEVEL_1)),
    )
    if (allSkills.includes(skill.key)) {
      form.getCheckBox(SKILL_CHECKBOX_FIELDS[skill.key]).check()
    }
  }

  const languages = t(`race.${race.key}.languages`, { returnObjects: true }) as string[]
  const armorAndWeapons = [
    ...(t(`class.${classDef.key}.armorProficiencies`, { returnObjects: true }) as string[]),
    ...(t(`class.${classDef.key}.weaponProficiencies`, { returnObjects: true }) as string[]),
  ]
  const toolProficiencies = background.hasToolProficiencies
    ? (t(`background.${background.key}.toolProficiencies`, { returnObjects: true }) as string[])
    : []

  const proficienciesLines = [
    `${t('wizard.finalSheet.languages')}: ${languages.join(', ')}`,
    `${t('wizard.classDetails.armorAndWeapons')}: ${armorAndWeapons.length ? armorAndWeapons.join(', ') : '—'}`,
    ...(toolProficiencies.length
      ? [`${t('wizard.classDetails.toolProficiencies')}: ${toolProficiencies.join(', ')}`]
      : []),
  ]
  setText(form, 'ProficienciesLang', proficienciesLines.join('\n'))

  const traits = t(`race.${race.key}.traits`, { returnObjects: true }) as {
    name: string
    description: string
  }[]
  const level1Features = classDef.features.filter((f) => f.level === 1)
  const chosenResources = classDef.exclusiveResources.flatMap((resource) => {
    const chosenKeys = character.resourceChoices[resource.key] ?? []
    return resource.options
      .filter((option) => chosenKeys.includes(option.key))
      .map((option) => ({ resource, option }))
  })

  const featuresAndTraitsLines = [
    ...traits.map((trait) => `${trait.name}: ${trait.description}`),
    ...level1Features.map(
      (feature) =>
        `${t(`class.${classDef.key}.features.${feature.key}.name`)}: ${t(
          `class.${classDef.key}.features.${feature.key}.description`,
        )}`,
    ),
    ...chosenResources.map(
      ({ resource, option }) =>
        `${t(`class.${classDef.key}.resources.${resource.key}.options.${option.key}.name`)}: ${t(
          `class.${classDef.key}.resources.${resource.key}.options.${option.key}.description`,
        )}`,
    ),
    `${t(`background.${background.key}.feature.name`)}: ${t(
      `background.${background.key}.feature.description`,
    )}`,
  ]
  setText(form, 'Features and Traits', featuresAndTraitsLines.join('\n\n'))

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
  setText(form, 'Equipment', [...new Set([...classEquipment, ...backgroundEquipment])].join('\n'))

  const spellcasting = classDef.spellcasting ?? subclass?.spellcasting
  if (spellcasting) {
    const knownSpellKeys = computeKnownSpellKeys(character.selectedSpells, subclass ?? null)
    const spellNames = knownSpellKeys.map((key) => t(`spell.${key}.name`))
    const spellSummary = [
      `${t('wizard.finalSheet.spellSaveDc')}: ${computeSpellSaveDc(finalScores[spellcasting.ability], PROFICIENCY_BONUS_LEVEL_1)}`,
      `${t('wizard.finalSheet.spellAttackBonus')}: ${formatModifier(computeSpellAttackBonus(finalScores[spellcasting.ability], PROFICIENCY_BONUS_LEVEL_1))}`,
      `${t('wizard.finalSheet.spells')}: ${spellNames.join(', ')}`,
    ]
    setText(form, 'AttacksSpellcasting', spellSummary.join('\n'))
  }

  return pdfDoc.save()
}

/** Generates and triggers a browser download of the filled character sheet PDF. */
export async function downloadCharacterSheetPdf(character: Character): Promise<void> {
  const pdfBytes = await buildCharacterSheetPdf(character)
  const blob = new Blob([pdfBytes as BlobPart], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${character.name || 'personagem'}.pdf`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
