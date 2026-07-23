// Transforms json-classes/*.json (pt-BR SRD reference data) into src/data/*.ts
// (structural facts) and src/i18n/locales/pt-BR.json (display text), per the
// data/i18n split documented in CLAUDE.md. Re-run after editing json-classes/.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const JSON_DIR = path.join(ROOT, 'json-classes')

const CLASS_IDS = [
  'barbaro', 'bardo', 'bruxo', 'clerigo', 'druida', 'feiticeiro',
  'guerreiro', 'ladino', 'mago', 'monge', 'paladino', 'patrulheiro',
]

const ABILITY_MAP = {
  'Força': 'str',
  'Destreza': 'dex',
  'Constituição': 'con',
  'Inteligência': 'int',
  'Sabedoria': 'wis',
  'Carisma': 'cha',
}

const SKILL_MAP = {
  'Acrobacia': 'acrobatics',
  'Adestrar Animais': 'animalHandling',
  'Arcanismo': 'arcana',
  'Atletismo': 'athletics',
  'Enganação': 'deception',
  'História': 'history',
  'Intuição': 'insight',
  'Intimidação': 'intimidation',
  'Investigação': 'investigation',
  'Medicina': 'medicine',
  'Natureza': 'nature',
  'Percepção': 'perception',
  'Atuação': 'performance',
  'Persuasão': 'persuasion',
  'Religião': 'religion',
  'Prestidigitação': 'sleightOfHand',
  'Furtividade': 'stealth',
  'Sobrevivência': 'survival',
}

const SCHOOL_MAP = {
  'Abjuração': 'abjuration',
  'Conjuração': 'conjuration',
  'Adivinhação': 'divination',
  'Encantamento': 'enchantment',
  'Evocação': 'evocation',
  'Ilusão': 'illusion',
  'Necromancia': 'necromancy',
  'Transmutação': 'transmutation',
}

const DAMAGE_TYPE_MAP = {
  'cortante': 'slashing',
  'perfurante': 'piercing',
  'concussão': 'bludgeoning',
}

const WEAPON_CATEGORY_MAP = {
  'Armas Simples Corpo-a-Corpo': 'simpleMelee',
  'Armas Simples à Distância': 'simpleRanged',
  'Armas Marciais Corpo-a-Corpo': 'martialMelee',
  'Armas Marciais à Distância': 'martialRanged',
}

const ARMOR_CATEGORY_MAP = {
  'Armadura Leve': 'light',
  'Armadura Média': 'medium',
  'Armadura Pesada': 'heavy',
  'Escudo': 'shield',
}

const TOOL_CATEGORY_MAP = {
  ferramentas_artesao: 'artisan',
  instrumento_musical: 'musicalInstrument',
  kit_de_jogo: 'gamingSet',
  kit: 'kit',
  ferramenta_especial: 'specialTool',
}

const RACE_SIZE_MAP = {
  'Pequeno': 'small',
  'Médio': 'medium',
}

// race traits that grant an unconditional skill proficiency (e.g. Elf's Keen
// Senses); most traits are flavor/not mechanically tracked by this wizard yet.
const RACE_SKILL_GRANTS = {
  'Sentidos Aguçados': 'perception',
  'Ameaçador': 'intimidation',
}

const PROPERTY_BASE_MAP = {
  'acuidade': 'finesse',
  'alcance': 'reach',
  'arremesso': 'thrown',
  'especial': 'special',
  'leve': 'light',
  'municao': 'ammunition',
  'pesada': 'heavy',
  'duas maos': 'twoHanded',
  'versatil': 'versatile',
  'recarga': 'reload',
}

// level-1 first-level spell slots aren't in the source data; half-casters
// (paladino, patrulheiro) get none until level 2 per standard 5e rules, so
// they're omitted from the wizard's spellcasting step entirely.
const CLASS_SPELL_SLOTS_LVL1 = {
  mago: 2, clerigo: 2, druida: 2, bardo: 2, feiticeiro: 2, bruxo: 1, paladino: 0, patrulheiro: 0,
}
const CLASS_SPELL_SELECTION_MODE = {
  bardo: 'known', bruxo: 'known', feiticeiro: 'known', mago: 'known',
  clerigo: 'preparedFromFull', druida: 'preparedFromFull',
}
// Spellcasting that only kicks in later than character level 1 is modeled on the
// *subclass* (via SubclassSpellcasting's grantedAtLevel), not the class, so the
// wizard can show its "planning ahead, not immediate use" notice. Covers two
// distinct SRD cases, neither present structurally in the source JSON (prose
// only), so both are hardcoded here the same way CLASS_SPELL_SLOTS_LVL1 is:
//  - "Third-casters" (Eldritch Knight, Arcane Trickster): SRD level 3, spells
//    drawn from the Wizard list and restricted to specific schools.
//  - Half-casters (Paladin, Ranger): SRD level 2, spells drawn from the class's
//    own full list (no school restriction). All oaths/conclaves within a class
//    share identical numbers since it's a base-class feature, not archetype-specific.
const PALADIN_SPELLCASTING = {
  ability: 'cha', grantedAtLevel: 2, cantripsKnown: 0, spellSlotsLevel1: 2,
  spellSelectionMode: 'preparedFromFull',
  spellListClassKey: 'paladino', restrictedSchools: [],
}
const RANGER_SPELLCASTING = {
  ability: 'wis', grantedAtLevel: 2, cantripsKnown: 0, spellSlotsLevel1: 2,
  spellSelectionMode: 'known', spellsKnownOrPreparedCount: 2,
  spellListClassKey: 'patrulheiro', restrictedSchools: [],
}
// Eldritch Knight's SRD level table (Fighter level -> cantrips/spells known/slots).
// Levels 1-2 are omitted: the table only starts where spellcasting is actually granted.
const CAVALEIRO_ARCANO_PROGRESSION = [
  { level: 3, cantripsKnown: 2, spellsKnown: 3, spellSlots: [2, 0, 0, 0] },
  { level: 4, cantripsKnown: 2, spellsKnown: 4, spellSlots: [3, 0, 0, 0] },
  { level: 5, cantripsKnown: 2, spellsKnown: 4, spellSlots: [3, 0, 0, 0] },
  { level: 6, cantripsKnown: 2, spellsKnown: 4, spellSlots: [3, 0, 0, 0] },
  { level: 7, cantripsKnown: 2, spellsKnown: 5, spellSlots: [4, 2, 0, 0] },
  { level: 8, cantripsKnown: 2, spellsKnown: 6, spellSlots: [4, 2, 0, 0] },
  { level: 9, cantripsKnown: 2, spellsKnown: 6, spellSlots: [4, 2, 0, 0] },
  { level: 10, cantripsKnown: 3, spellsKnown: 7, spellSlots: [4, 3, 0, 0] },
  { level: 11, cantripsKnown: 3, spellsKnown: 8, spellSlots: [4, 3, 0, 0] },
  { level: 12, cantripsKnown: 3, spellsKnown: 8, spellSlots: [4, 3, 0, 0] },
  { level: 13, cantripsKnown: 3, spellsKnown: 9, spellSlots: [4, 3, 2, 0] },
  { level: 14, cantripsKnown: 3, spellsKnown: 10, spellSlots: [4, 3, 2, 0] },
  { level: 15, cantripsKnown: 3, spellsKnown: 10, spellSlots: [4, 3, 2, 0] },
  { level: 16, cantripsKnown: 3, spellsKnown: 11, spellSlots: [4, 3, 3, 0] },
  { level: 17, cantripsKnown: 3, spellsKnown: 11, spellSlots: [4, 3, 3, 0] },
  { level: 18, cantripsKnown: 3, spellsKnown: 11, spellSlots: [4, 3, 3, 0] },
  { level: 19, cantripsKnown: 3, spellsKnown: 12, spellSlots: [4, 3, 3, 1] },
  { level: 20, cantripsKnown: 3, spellsKnown: 13, spellSlots: [4, 3, 3, 1] },
]
// Arcane Trickster's SRD level table — same shape as Eldritch Knight's, just a
// point higher on cantrips known at every step (base class table difference).
const TRAPACEIRO_ARCANO_PROGRESSION = [
  { level: 3, cantripsKnown: 3, spellsKnown: 3, spellSlots: [2, 0, 0, 0] },
  { level: 4, cantripsKnown: 3, spellsKnown: 4, spellSlots: [3, 0, 0, 0] },
  { level: 5, cantripsKnown: 3, spellsKnown: 4, spellSlots: [3, 0, 0, 0] },
  { level: 6, cantripsKnown: 3, spellsKnown: 4, spellSlots: [3, 0, 0, 0] },
  { level: 7, cantripsKnown: 3, spellsKnown: 5, spellSlots: [4, 2, 0, 0] },
  { level: 8, cantripsKnown: 3, spellsKnown: 6, spellSlots: [4, 2, 0, 0] },
  { level: 9, cantripsKnown: 3, spellsKnown: 6, spellSlots: [4, 2, 0, 0] },
  { level: 10, cantripsKnown: 4, spellsKnown: 7, spellSlots: [4, 3, 0, 0] },
  { level: 11, cantripsKnown: 4, spellsKnown: 8, spellSlots: [4, 3, 0, 0] },
  { level: 12, cantripsKnown: 4, spellsKnown: 8, spellSlots: [4, 3, 0, 0] },
  { level: 13, cantripsKnown: 4, spellsKnown: 9, spellSlots: [4, 3, 2, 0] },
  { level: 14, cantripsKnown: 4, spellsKnown: 10, spellSlots: [4, 3, 2, 0] },
  { level: 15, cantripsKnown: 4, spellsKnown: 10, spellSlots: [4, 3, 2, 0] },
  { level: 16, cantripsKnown: 4, spellsKnown: 11, spellSlots: [4, 3, 3, 0] },
  { level: 17, cantripsKnown: 4, spellsKnown: 11, spellSlots: [4, 3, 3, 0] },
  { level: 18, cantripsKnown: 4, spellsKnown: 11, spellSlots: [4, 3, 3, 0] },
  { level: 19, cantripsKnown: 4, spellsKnown: 12, spellSlots: [4, 3, 3, 1] },
  { level: 20, cantripsKnown: 4, spellsKnown: 13, spellSlots: [4, 3, 3, 1] },
]
const SUBCLASS_SPELLCASTING_OVERRIDES = {
  cavaleiro_arcano: {
    ability: 'int', grantedAtLevel: 3, cantripsKnown: 2, spellSlotsLevel1: 2,
    spellSelectionMode: 'known', spellsKnownOrPreparedCount: 3,
    spellListClassKey: 'mago', restrictedSchools: ['abjuration', 'evocation'],
    levelProgression: CAVALEIRO_ARCANO_PROGRESSION,
  },
  trapaceiro_arcano: {
    ability: 'int', grantedAtLevel: 3, cantripsKnown: 3, spellSlotsLevel1: 2,
    spellSelectionMode: 'known', spellsKnownOrPreparedCount: 3,
    spellListClassKey: 'mago', restrictedSchools: ['enchantment', 'illusion'],
    levelProgression: TRAPACEIRO_ARCANO_PROGRESSION,
  },
  juramento_de_devocao: PALADIN_SPELLCASTING,
  juramento_dos_ancioes: PALADIN_SPELLCASTING,
  juramento_de_vinganca: PALADIN_SPELLCASTING,
  conclave_da_besta: RANGER_SPELLCASTING,
  conclave_do_cacador: RANGER_SPELLCASTING,
  conclave_do_rastreador_subterraneo: RANGER_SPELLCASTING,
}
const SPELL_CLASS_NAME_TO_KEY = {
  'Bárbaro': 'barbaro', 'Bardo': 'bardo', 'Bruxo': 'bruxo', 'Clérigo': 'clerigo',
  'Druida': 'druida', 'Feiticeiro': 'feiticeiro', 'Guerreiro': 'guerreiro',
  'Ladino': 'ladino', 'Mago': 'mago', 'Monge': 'monge', 'Paladino': 'paladino',
  'Patrulheiro': 'patrulheiro',
}

// Casting time is otherwise free text (e.g. "1 reação, que você realiza quando
// vê uma criatura..."), which isn't filterable/sortable — this buckets it into
// the three tactically-relevant categories, falling back to 'other' for
// longer casting times (rituals, minutes/hours) that don't fit any of them.
function mapCastingTimeCategory(text) {
  const norm = stripAccents(text).toLowerCase()
  if (norm.startsWith('1 acao bonus')) return 'bonusAction'
  if (norm.startsWith('1 acao')) return 'action'
  if (norm.startsWith('1 reacao')) return 'reaction'
  return 'other'
}

function readJSON(relPath) {
  return JSON.parse(fs.readFileSync(path.join(JSON_DIR, relPath), 'utf8'))
}

function stripAccents(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '')
}

function slugify(name) {
  return stripAccents(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function mapAbility(name) {
  const key = ABILITY_MAP[name]
  if (!key) throw new Error(`Unknown ability name: ${name}`)
  return key
}

function mapSkill(name) {
  const key = SKILL_MAP[name]
  if (!key) throw new Error(`Unknown skill name: ${name}`)
  return key
}

function mapSchool(name) {
  const key = SCHOOL_MAP[name]
  if (!key) throw new Error(`Unknown school name: ${name}`)
  return key
}

function mapDamageType(name) {
  const key = DAMAGE_TYPE_MAP[name]
  if (!key) throw new Error(`Unknown damage type: ${name}`)
  return key
}

function mapWeaponCategory(name) {
  const key = WEAPON_CATEGORY_MAP[name]
  if (!key) throw new Error(`Unknown weapon category: ${name}`)
  return key
}

function mapArmorCategory(name) {
  const key = ARMOR_CATEGORY_MAP[name]
  if (!key) throw new Error(`Unknown armor category: ${name}`)
  return key
}

function mapToolCategory(name) {
  const key = TOOL_CATEGORY_MAP[name]
  if (!key) throw new Error(`Unknown tool category: ${name}`)
  return key
}

function parseWeaponProperty(raw) {
  const m = raw.match(/^(.*?)\s*\(([^)]*)\)\s*$/)
  const basePart = (m ? m[1] : raw).trim()
  const baseNorm = stripAccents(basePart).toLowerCase()
  const key = PROPERTY_BASE_MAP[baseNorm]
  if (!key) throw new Error(`Unknown weapon property: ${raw}`)
  if (!m) return { key }
  const detail = m[2].trim().replace(/^dist[aâ]ncia\s*/i, '').trim()
  return { key, detail }
}

function splitItems(text) {
  return text
    .replace(/,?\s+e\s+/g, ', ')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function parseLanguageCount(text) {
  if (!text) return 0
  const norm = stripAccents(text).toLowerCase()
  if (norm.startsWith('dois')) return 2
  if (norm.startsWith('um')) return 1
  return 0
}

function extractGold(items) {
  for (let i = 0; i < items.length; i++) {
    const m = items[i].match(/(\d+)\s*po\b/i)
    if (m) return { gold: parseInt(m[1], 10), items: items.filter((_, j) => j !== i) }
  }
  return { gold: 0, items }
}

function uniqueKey(name, level, seen) {
  const base = slugify(name)
  let candidate = base
  if (seen.has(candidate)) candidate = `${base}_${level}`
  let n = 2
  while (seen.has(candidate)) candidate = `${base}_${level}_${n++}`
  seen.add(candidate)
  return candidate
}

let invocationsBySlug
function lookupInvocation(name) {
  if (!invocationsBySlug) {
    const raw = readJSON('invocacoes.json')
    invocationsBySlug = new Map(Object.values(raw.invocacoes).map((v) => [slugify(v.nome), v]))
  }
  const found = invocationsBySlug.get(slugify(name))
  if (!found) throw new Error(`Unknown invocation: ${name}`)
  return found
}

let spellKeyByName
function lookupSpellKey(name) {
  if (!spellKeyByName) {
    const files = fs.readdirSync(JSON_DIR).filter((f) => /^magias_descricoes_[a-z]\.json$/.test(f))
    const merged = {}
    for (const f of files) Object.assign(merged, readJSON(f))
    spellKeyByName = new Map(Object.entries(merged).map(([slug, v]) => [slugify(v.nome), slug]))
  }
  const found = spellKeyByName.get(slugify(name))
  if (!found) throw new Error(`Unknown spell name: ${name}`)
  return found
}

function buildClass(raw) {
  const key = raw.id
  const rawSkillOptions = raw.proficiencias.pericias.opcoes
  const skillOptions = rawSkillOptions.includes('Qualquer perícia')
    ? [...new Set(Object.values(SKILL_MAP))]
    : rawSkillOptions.map(mapSkill)

  const startingEquipment = []
  const equipmentI18n = {}
  raw.equipamento_inicial.forEach((group, gi) => {
    const groupKey = `group${gi + 1}`
    const optionKeys = []
    const optionsI18n = {}
    for (const opt of group.opcoes) {
      // group.escolha === false means there's nothing to pick, just a fixed grant;
      // synthesize option key 'a' since the source leaves letra null in that case
      const letter = opt.letra ?? 'a'
      optionKeys.push(letter)
      optionsI18n[letter] = { items: splitItems(opt.descricao) }
    }
    startingEquipment.push({ key: groupKey, optionKeys })
    equipmentI18n[groupKey] = optionsI18n
  })

  const seenFeatures = new Set()
  const features = raw.caracteristicas_de_classe.map((f) => ({
    key: uniqueKey(f.nome, f.nivel, seenFeatures),
    level: f.nivel,
  }))
  const featuresI18n = {}
  raw.caracteristicas_de_classe.forEach((f, i) => {
    featuresI18n[features[i].key] = { name: f.nome, description: f.descricao }
  })

  // some resources (e.g. bruxo's invocacoes_misticas) list options as plain
  // name strings instead of {nome, nivel_minimo, requisito_extra, descricao};
  // resolve those against the standalone invocacoes.json detail file.
  const resolveOption = (o) => (typeof o === 'string' ? lookupInvocation(o) : o)

  const exclusiveResources = raw.recursos_exclusivos.map((r) => ({
    key: r.id_recurso,
    options: r.opcoes.map((rawOpt) => {
      const o = resolveOption(rawOpt)
      return { key: slugify(o.nome), levelMin: o.nivel_minimo }
    }),
  }))
  const resourcesI18n = {}
  for (const r of raw.recursos_exclusivos) {
    const optsI18n = {}
    for (const rawOpt of r.opcoes) {
      const o = resolveOption(rawOpt)
      optsI18n[slugify(o.nome)] = {
        name: o.nome,
        description: o.descricao,
        ...(o.requisito_extra ? { requirement: o.requisito_extra } : {}),
      }
    }
    resourcesI18n[r.id_recurso] = { name: r.nome, description: r.descricao, options: optsI18n }
  }

  const subclasses = raw.subclasses.map((s) => {
    const grantedSpellsByLevel = Object.fromEntries(
      Object.entries(s.magias_de_subclasse.lista_por_nivel ?? {}).map(([level, names]) => [
        level,
        names.map(lookupSpellKey),
      ]),
    )
    return {
      key: s.id,
      // derived from actual generated content rather than the source's
      // `magias_de_subclasse.possui` flag, which is also true for subclasses
      // that grant spell-like *resources* rather than real spellcasting (e.g.
      // Monk's Way of Four Elements elemental disciplines) — see disciplinas_elementais
      hasSpellcasting:
        !!SUBCLASS_SPELLCASTING_OVERRIDES[s.id] || Object.keys(grantedSpellsByLevel).length > 0,
      ...(SUBCLASS_SPELLCASTING_OVERRIDES[s.id]
        ? { spellcasting: SUBCLASS_SPELLCASTING_OVERRIDES[s.id] }
        : {}),
      grantedSpellsByLevel,
      features: (() => {
        const seen = new Set()
        return s.caracteristicas.map((f) => ({ key: uniqueKey(f.nome, f.nivel, seen), level: f.nivel }))
      })(),
    }
  })
  const subclassesI18n = {}
  raw.subclasses.forEach((s, si) => {
    const featI18n = {}
    s.caracteristicas.forEach((f, fi) => {
      featI18n[subclasses[si].features[fi].key] = { name: f.nome, description: f.descricao }
    })
    subclassesI18n[s.id] = { name: s.nome, description: s.descricao, features: featI18n }
  })

  let spellcasting
  const slots = CLASS_SPELL_SLOTS_LVL1[key] ?? 0
  if (raw.conjuracao.possui_magia && slots > 0) {
    const mode = CLASS_SPELL_SELECTION_MODE[key]
    const levelProgression = raw.conjuracao.progressao_por_nivel?.map((row) => ({
      level: row.nivel,
      cantripsKnown: row.truques,
      // most casters give an "espacos" array (slots per circle, index 0 = 1st);
      // Warlock's Pact Magic instead gives a single slot count at a single
      // circle ("espacos_pacto"/"circulo_pacto"), so build the equivalent array
      spellSlots:
        row.espacos ??
        Array.from({ length: 9 }, (_, i) => (i === row.circulo_pacto - 1 ? row.espacos_pacto : 0)),
      ...(row.magias_conhecidas != null ? { spellsKnown: row.magias_conhecidas } : {}),
      ...(row.invocacoes != null ? { invocationsKnown: row.invocacoes } : {}),
      ...(row.pontos_feiticaria != null ? { sorceryPoints: row.pontos_feiticaria } : {}),
    }))
    spellcasting = {
      ability: mapAbility(raw.conjuracao.atributo_conjuracao),
      cantripsKnown: raw.conjuracao.truques_iniciais,
      spellSlotsLevel1: slots,
      spellSelectionMode: mode,
      ...(mode === 'known' ? { spellsKnownOrPreparedCount: raw.conjuracao.magias_iniciais } : {}),
      ...(levelProgression ? { levelProgression } : {}),
    }
  }

  // non-caster per-level resource progression (currently just Barbarian's Rage
  // count/damage), kept separate from `spellcasting` since these classes have none
  const levelProgression = raw.progressao_recursos?.map((row) => ({
    level: row.nivel,
    ...(row.furias != null
      ? { ragesPerDay: row.furias === 'ilimitado' ? 'unlimited' : row.furias }
      : {}),
    ...(row.dano_furia != null ? { rageDamageBonus: row.dano_furia } : {}),
  }))

  const classDef = {
    key,
    hitDie: raw.dado_de_vida,
    primaryAbilities: raw.habilidades_primarias.map(mapAbility),
    savingThrows: raw.testes_de_resistencia.map(mapAbility),
    skillChoices: { count: raw.proficiencias.pericias.escolhas, options: skillOptions },
    startingEquipment,
    ...(spellcasting ? { spellcasting } : {}),
    ...(levelProgression ? { levelProgression } : {}),
    features,
    exclusiveResources,
    subclasses,
  }

  const i18n = {
    name: raw.nome,
    description: raw.descricao,
    armorProficiencies: raw.proficiencias.armaduras,
    weaponProficiencies: raw.proficiencias.armas,
    toolProficiencies: raw.proficiencias.ferramentas,
    equipment: equipmentI18n,
    features: featuresI18n,
    resources: resourcesI18n,
    subclasses: subclassesI18n,
  }

  return { classDef, i18n }
}

function buildSpells() {
  const files = fs.readdirSync(JSON_DIR).filter((f) => /^magias_descricoes_[a-z]\.json$/.test(f))
  const merged = {}
  for (const f of files) Object.assign(merged, readJSON(f))

  const spells = []
  const i18n = {}
  for (const [slug, v] of Object.entries(merged)) {
    const classes = (v.classes || []).map((c) => {
      const key = SPELL_CLASS_NAME_TO_KEY[c]
      if (!key) throw new Error(`Unknown spell class name: ${c}`)
      return key
    })
    const comps = v.componentes || {}
    spells.push({
      key: slug,
      level: v.nivel,
      school: mapSchool(v.escola),
      ritual: !!v.ritual,
      concentration: !!v.concentracao,
      castingTimeCategory: mapCastingTimeCategory(v.tempo_conjuracao),
      classes,
      components: {
        verbal: !!comps.verbal,
        somatic: !!comps.somatico,
        material: comps.material != null,
      },
    })
    i18n[slug] = {
      name: v.nome,
      description: v.descricao,
      castingTime: v.tempo_conjuracao,
      range: v.alcance,
      duration: v.duracao,
      ...(comps.material ? { materialComponent: comps.material } : {}),
    }
  }
  spells.sort((a, b) => a.level - b.level || a.key.localeCompare(b.key))
  return { spells, i18n }
}

function buildBackgrounds() {
  const raw = readJSON('antecedentes.json')
  const backgrounds = []
  const i18n = {}
  for (const [key, v] of Object.entries(raw)) {
    const skillProficiencies = (v.pericias || []).map(mapSkill)
    const { gold, items } = extractGold(v.equipamento || [])
    const hasToolProficiencies = !!(v.ferramentas && v.ferramentas.length)
    backgrounds.push({
      key,
      skillProficiencies,
      languages: parseLanguageCount(v.idiomas),
      goldPieces: gold,
      hasToolProficiencies,
    })
    i18n[key] = {
      name: v.nome,
      description: v.descricao,
      equipment: items,
      ...(hasToolProficiencies ? { toolProficiencies: v.ferramentas } : {}),
      feature: { name: v.caracteristica.nome, description: v.caracteristica.descricao },
    }
  }
  return { backgrounds, i18n }
}

function buildWeapons() {
  const raw = readJSON('armas.json')
  const weapons = []
  const i18n = {}
  for (const w of raw) {
    weapons.push({
      key: w.id,
      category: mapWeaponCategory(w.categoria),
      cost: { value: w.preco.valor, coin: w.preco.moeda },
      damage: w.dano && w.dano.tipo ? { dice: w.dano.dado, type: mapDamageType(w.dano.tipo) } : null,
      weightKg: w.peso_kg,
      properties: (w.propriedades || []).map(parseWeaponProperty),
    })
    i18n[w.id] = {
      name: w.nome,
      ...(w.regras_especiais ? { specialRules: w.regras_especiais } : {}),
    }
  }
  // UNARMED_STRIKE_WEAPON (src/types/character.ts) isn't SRD equipment, so it
  // isn't in armas.json — its translation is injected here instead so it
  // survives regeneration rather than needing a hand-edit of the locale file.
  i18n.ataque_desarmado = { name: 'Ataque Desarmado' }
  return { weapons, i18n }
}

function buildArmor() {
  const raw = readJSON('armaduras.json')
  const armors = []
  const i18n = {}
  for (const a of raw) {
    armors.push({
      key: a.id,
      category: mapArmorCategory(a.categoria),
      cost: { value: a.preco.valor, coin: a.preco.moeda },
      baseAC: a.classe_de_armadura.base,
      bonusAC: a.classe_de_armadura.bonus,
      addsDexModifier: !!a.classe_de_armadura.adiciona_destreza,
      maxDexBonus: a.classe_de_armadura.limite_destreza,
      strengthRequirement: a.forca_minima,
      stealthDisadvantage: !!a.desvantagem_furtividade,
      weightKg: a.peso_kg,
    })
    i18n[a.id] = { name: a.nome, description: a.descricao }
  }
  return { armors, i18n }
}

function buildTools() {
  const raw = readJSON('ferramentas.json')
  const tools = []
  const i18n = {}
  for (const item of raw.itens) {
    tools.push({
      key: item.id,
      category: mapToolCategory(item.categoria),
      cost: { value: item.preco.valor, coin: item.preco.moeda },
      weightKg: item.peso_kg,
    })
    i18n[item.id] = {
      name: item.nome,
      ...(item.descricao ? { description: item.descricao } : {}),
    }
  }

  const categoryI18n = {}
  for (const [rawKey, v] of Object.entries(raw.categorias)) {
    categoryI18n[TOOL_CATEGORY_MAP[rawKey]] = {
      name: v.nome,
      ...(v.descricao ? { description: v.descricao } : {}),
    }
  }

  return { tools, i18n, categoryI18n }
}

function mapRaceSize(categoria) {
  const key = RACE_SIZE_MAP[categoria]
  if (!key) throw new Error(`Unknown race size category: ${categoria}`)
  return key
}

// sums named ability increases into a bonus map; "Todos os atributos" (Human)
// applies to every ability, and player-chosen entries (e.g. Half-Elf's "two
// abilities of your choice") are left for the player to apply manually since
// this wizard has no free-choice ability picker yet.
function buildRaceAbilityBonuses(increases) {
  const bonuses = {}
  for (const inc of increases) {
    if (inc.atributo === 'Todos os atributos') {
      for (const key of Object.values(ABILITY_MAP)) bonuses[key] = (bonuses[key] ?? 0) + inc.valor
      continue
    }
    const key = ABILITY_MAP[inc.atributo]
    if (key) bonuses[key] = (bonuses[key] ?? 0) + inc.valor
  }
  return bonuses
}

function mergeAbilityBonuses(base, extra) {
  const merged = { ...base }
  for (const [key, value] of Object.entries(extra)) merged[key] = (merged[key] ?? 0) + value
  return merged
}

function firstSentence(text) {
  const m = text.match(/^.*?[.!?](?=\s|$)/)
  return (m ? m[0] : text).trim()
}

function raceTraitLine(trait) {
  return { name: trait.nome, description: firstSentence(trait.descricao) }
}

function raceSkillGrants(tracos) {
  return tracos.map((t) => RACE_SKILL_GRANTS[t.nome]).filter(Boolean)
}

// weapon/armor training traits carry a structured `detalhes.proficiencias_*` list
// (unlike skill grants, which are only name-matched via RACE_SKILL_GRANTS above)
function raceProficiencyGrants(tracos, detailKey) {
  return [...new Set(tracos.flatMap((t) => t.detalhes?.[detailKey] ?? []))]
}

function raceLanguages(raw) {
  const langs = [...raw.idiomas.fala]
  for (let i = 0; i < raw.idiomas.escolhas; i++) langs.push('Um idioma adicional à sua escolha')
  return langs
}

// subrace names already read naturally on their own for most races ("Alto
// Elfo", "Anão da Colina"); only Halfling's subrace names ("Pés-Leves") need
// the race name prefixed to read as a full race name.
function raceDisplayName(raceName, subraceName) {
  return subraceName.toLowerCase().includes(raceName.toLowerCase())
    ? subraceName
    : `${raceName} ${subraceName}`
}

// most subrace ids already embed the race id (anao_da_colina, alto_elfo);
// only Halfling's ("pes_leves", "robusto") need it prefixed to stay unique
// and self-describing as a standalone key.
function raceEntryKey(raceId, subraceId) {
  return subraceId.includes(raceId) ? subraceId : `${raceId}_${subraceId}`
}

function buildRaces() {
  const raw = readJSON('racas.json')
  const races = []
  const i18n = {}

  for (const race of raw) {
    const baseAbilityBonuses = buildRaceAbilityBonuses(race.aumento_valor_habilidade)
    const size = mapRaceSize(race.tamanho.categoria)
    const languages = raceLanguages(race)
    const baseTraits = race.tracos_raciais.map(raceTraitLine)
    const skillProficiencies = raceSkillGrants(race.tracos_raciais)

    const entries =
      race.subracas.length === 0
        ? [
            {
              key: race.id,
              name: race.nome,
              abilityBonuses: baseAbilityBonuses,
              speed: race.deslocamento,
              rawTraits: race.tracos_raciais,
              traits: baseTraits,
              description: race.descricao,
            },
          ]
        : race.subracas.map((sub) => {
            const speedOverride = sub.tracos.find((t) => t.detalhes?.deslocamento)?.detalhes
              ?.deslocamento
            return {
              key: raceEntryKey(race.id, sub.id),
              name: raceDisplayName(race.nome, sub.nome),
              abilityBonuses: mergeAbilityBonuses(
                baseAbilityBonuses,
                buildRaceAbilityBonuses(sub.aumento_valor_habilidade),
              ),
              speed: speedOverride ?? race.deslocamento,
              rawTraits: [...race.tracos_raciais, ...sub.tracos],
              traits: [...baseTraits, ...sub.tracos.map(raceTraitLine)],
              description: sub.descricao ? `${race.descricao} ${sub.descricao}` : race.descricao,
            }
          })

    for (const entry of entries) {
      const armorProficiencies = raceProficiencyGrants(entry.rawTraits, 'proficiencias_armaduras')
      const weaponProficiencies = raceProficiencyGrants(entry.rawTraits, 'proficiencias_armas')
      races.push({
        key: entry.key,
        abilityBonuses: entry.abilityBonuses,
        speed: entry.speed,
        size,
        ...(skillProficiencies.length ? { skillProficiencies } : {}),
        ...(armorProficiencies.length ? { hasArmorProficiencies: true } : {}),
        ...(weaponProficiencies.length ? { hasWeaponProficiencies: true } : {}),
      })
      i18n[entry.key] = {
        name: entry.name,
        description: entry.description,
        traits: entry.traits,
        languages,
        ...(armorProficiencies.length ? { armorProficiencies } : {}),
        ...(weaponProficiencies.length ? { weaponProficiencies } : {}),
      }
    }
  }

  return { races, i18n }
}

function writeDataFile(fileName, typeName, constName, data) {
  const body =
    `// Auto-generated from json-classes/ by scripts/generate-srd-data.mjs — do not hand-edit.\n` +
    `import type { ${typeName} } from '../types/character'\n\n` +
    `export const ${constName}: ${typeName}[] = ${JSON.stringify(data, null, 2)}\n`
  fs.writeFileSync(path.join(ROOT, 'src/data', fileName), body)
}

function main() {
  const classes = []
  const classI18n = {}
  for (const id of CLASS_IDS) {
    const { classDef, i18n } = buildClass(readJSON(`${id}.json`))
    classes.push(classDef)
    classI18n[id] = i18n
  }

  const { spells, i18n: spellI18n } = buildSpells()
  const { backgrounds, i18n: backgroundI18n } = buildBackgrounds()
  const { weapons, i18n: weaponI18n } = buildWeapons()
  const { armors, i18n: armorI18n } = buildArmor()
  const { races, i18n: raceI18n } = buildRaces()
  const { tools, i18n: toolI18n, categoryI18n: toolCategoryI18n } = buildTools()

  writeDataFile('classes.ts', 'ClassDefinition', 'CLASSES', classes)
  writeDataFile('spells.ts', 'SpellDefinition', 'SPELLS', spells)
  writeDataFile('backgrounds.ts', 'BackgroundDefinition', 'BACKGROUNDS', backgrounds)
  writeDataFile('weapons.ts', 'WeaponDefinition', 'WEAPONS', weapons)
  writeDataFile('armor.ts', 'ArmorDefinition', 'ARMORS', armors)
  writeDataFile('races.ts', 'RaceDefinition', 'RACES', races)
  writeDataFile('tools.ts', 'ToolDefinition', 'TOOLS', tools)

  const localePath = path.join(ROOT, 'src/i18n/locales/pt-BR.json')
  const locale = JSON.parse(fs.readFileSync(localePath, 'utf8'))
  locale.class = classI18n
  locale.background = backgroundI18n
  locale.spell = spellI18n
  locale.weapon = weaponI18n
  locale.armor = armorI18n
  locale.race = raceI18n
  locale.tool = toolI18n
  locale.toolCategory = toolCategoryI18n
  locale.spellSchool = {
    abjuration: 'Abjuração', conjuration: 'Conjuração', divination: 'Adivinhação',
    enchantment: 'Encantamento', evocation: 'Evocação', illusion: 'Ilusão',
    necromancy: 'Necromancia', transmutation: 'Transmutação',
  }
  locale.damageType = { bludgeoning: 'Concussão', piercing: 'Perfurante', slashing: 'Cortante' }
  locale.weaponProperty = {
    finesse: 'Acuidade', light: 'Leve', heavy: 'Pesada', twoHanded: 'Duas mãos',
    versatile: 'Versátil', thrown: 'Arremesso', ammunition: 'Munição', reach: 'Alcance',
    reload: 'Recarga', special: 'Especial',
  }
  locale.weaponCategory = {
    simpleMelee: 'Arma simples corpo a corpo', simpleRanged: 'Arma simples à distância',
    martialMelee: 'Arma marcial corpo a corpo', martialRanged: 'Arma marcial à distância',
  }
  locale.armorCategory = {
    light: 'Armadura leve', medium: 'Armadura média', heavy: 'Armadura pesada', shield: 'Escudo',
  }
  locale.coin = { pc: 'peças de cobre', ps: 'peças de prata', pe: 'peças de electro', po: 'peças de ouro', pp: 'peças de platina' }
  fs.writeFileSync(localePath, JSON.stringify(locale, null, 2) + '\n')

  console.log(`classes: ${classes.length}, spells: ${spells.length}, backgrounds: ${backgrounds.length}, weapons: ${weapons.length}, armor: ${armors.length}, races: ${races.length}, tools: ${tools.length}`)
}

main()
