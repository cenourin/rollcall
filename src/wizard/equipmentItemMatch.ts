function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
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
