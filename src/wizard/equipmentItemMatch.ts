import type { TFunction } from 'i18next'
import { WEAPONS } from '../data/weapons'
import { ARMORS } from '../data/armor'
import { TOOLS } from '../data/tools'
import type {
  ToolCategoryKey,
  ToolDefinition,
  WeaponCategoryKey,
  WeaponDefinition,
} from '../types/character'

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

// Starting-equipment lists sometimes phrase a weapon differently than the
// weapon table itself (e.g. "machado de arremesso" for what the table calls
// "Machadinha") — extra search names layered on top of the real name, for
// matching purposes only.
const WEAPON_NAME_ALIASES: Record<string, string[]> = {
  machadinha: ['machado de arremesso', 'machados de arremesso'],
}

export function weaponMatchEntries(t: TFunction): { def: WeaponDefinition; name: string }[] {
  return WEAPONS.flatMap((w) => {
    const names = [t(`weapon.${w.key}.name`), ...(WEAPON_NAME_ALIASES[w.key] ?? [])]
    return names.map((name) => ({ def: w, name }))
  })
}

/**
 * Starting-equipment items are free text (e.g. "um martelo de guerra") with no
 * structured link to WEAPONS/ARMORS — this matches an item's display name against
 * the item text to recover its mechanical stats for display. Picks the longest
 * matching name so e.g. "Machado de Batalha" wins over a shorter "Machado" false
 * match; names under 3 chars are skipped to avoid spurious substring hits.
 */
export function matchEquipmentItem<T extends { key: string }>(
  itemText: string,
  entries: { def: T; name: string }[],
): T | null {
  const normalizedItem = normalize(itemText)
  let best: { def: T; length: number } | null = null
  for (const { def, name } of entries) {
    const normalizedName = normalize(name)
    if (normalizedName.length < 3 || !normalizedItem.includes(normalizedName)) continue
    if (!best || normalizedName.length > best.length) {
      best = { def, length: normalizedName.length }
    }
  }
  return best?.def ?? null
}

/** average damage of a dice string ("2d6" -> 7, "1" -> 1), for sorting weapons by damage */
export function averageDamage(weapon: WeaponDefinition): number {
  if (!weapon.damage) return 0
  const match = weapon.damage.dice.match(/^(\d+)d(\d+)$/)
  if (!match) return Number(weapon.damage.dice) || 0
  const [, count, sides] = match
  return (Number(count) * (Number(sides) + 1)) / 2
}

export function describeWeapon(weapon: WeaponDefinition, t: TFunction): string {
  const parts = [
    weapon.damage ? `${weapon.damage.dice} ${t(`damageType.${weapon.damage.type}`)}` : null,
    `${weapon.cost.value} ${weapon.cost.coin}`,
    `${weapon.weightKg} kg`,
  ].filter(Boolean)
  return parts.join(' · ')
}

export function describeTool(tool: ToolDefinition): string {
  const parts = [
    `${tool.cost.value} ${tool.cost.coin}`,
    tool.weightKg !== null ? `${tool.weightKg} kg` : null,
  ].filter(Boolean)
  return parts.join(' · ')
}

/**
 * Resolves an item's mechanical summary (damage/AC, cost, weight) so it can be
 * shown consistently wherever starting-equipment text is rendered.
 */
export function describeEquipmentItem(itemText: string, t: TFunction): string | null {
  const weapon = matchEquipmentItem(itemText, weaponMatchEntries(t))
  if (weapon) return describeWeapon(weapon, t)

  const armorEntries = ARMORS.map((a) => ({ def: a, name: t(`armor.${a.key}.name`) }))
  const armor = matchEquipmentItem(itemText, armorEntries)
  if (armor) {
    const acPart =
      armor.baseAC !== null
        ? `${t('wizard.finalSheet.ac')} ${armor.baseAC}${armor.addsDexModifier ? ' + DEX' : ''}`
        : armor.bonusAC !== null
          ? `+${armor.bonusAC} ${t('wizard.finalSheet.ac')}`
          : null
    const parts = [acPart, `${armor.cost.value} ${armor.cost.coin}`, `${armor.weightKg} kg`].filter(
      Boolean,
    )
    return parts.join(' · ')
  }

  const toolEntries = TOOLS.map((tool) => ({ def: tool, name: t(`tool.${tool.key}.name`) }))
  const tool = matchEquipmentItem(itemText, toolEntries)
  if (tool) return describeTool(tool)

  return null
}

export interface WeaponSlot {
  /** weapon categories eligible for this slot (both melee+ranged unless the text restricts to melee) */
  categories: WeaponCategoryKey[]
  /** how many separate weapons this item grants (e.g. "duas armas marciais") */
  count: number
}

const MARTIAL_RE = /armas? marcia(l|is)/i
const SIMPLE_RE = /armas? simples/i
const MELEE_ONLY_RE = /corpo-a-corpo/i
const TWO_RE = /^(duas|dois)\b/i

/**
 * Starting-equipment items are sometimes a generic weapon-category grant
 * (e.g. "qualquer arma marcial", "duas armas simples corpo-a-corpo") rather
 * than a specific weapon — this detects that pattern from the pt-BR display
 * text so the wizard can offer a concrete weapon picker instead of just
 * showing the unresolved category text.
 */
export function parseWeaponSlot(itemText: string): WeaponSlot | null {
  const isMartial = MARTIAL_RE.test(itemText)
  const isSimple = SIMPLE_RE.test(itemText)
  if (!isMartial && !isSimple) return null

  const meleeKey: WeaponCategoryKey = isMartial ? 'martialMelee' : 'simpleMelee'
  const rangedKey: WeaponCategoryKey = isMartial ? 'martialRanged' : 'simpleRanged'
  const categories = MELEE_ONLY_RE.test(itemText) ? [meleeKey] : [meleeKey, rangedKey]
  const count = TWO_RE.test(itemText.trim()) ? 2 : 1
  return { categories, count }
}

export interface ToolSlot {
  category: ToolCategoryKey
}

const ARTISAN_TOOL_RE = /ferramentas? de art[eê]s[aã]o/i
const MUSICAL_INSTRUMENT_RE = /instrumentos? musica(l|is)/i
const PLAYER_CHOICE_RE = /(qualquer|escolha)/i

/**
 * Same idea as parseWeaponSlot but for the "any artisan's tool"/"any musical
 * instrument" starting-equipment grants (e.g. "qualquer outro instrumento
 * musical", "um instrumento musical (à sua escolha)") — a named tool like
 * "ferramentas de ladrão" isn't a slot, it's matched directly via
 * matchEquipmentItem/describeEquipmentItem instead.
 */
export function parseToolSlot(itemText: string): ToolSlot | null {
  if (!PLAYER_CHOICE_RE.test(itemText)) return null
  if (ARTISAN_TOOL_RE.test(itemText)) return { category: 'artisan' }
  if (MUSICAL_INSTRUMENT_RE.test(itemText)) return { category: 'musicalInstrument' }
  return null
}
