/**
 * Exclusive-resource keys that represent a one-time, permanent pick among a
 * fixed set of options (fighting style, pact boon) — as opposed to a pool
 * that grows over a career. Not derivable from the SRD source data, so kept
 * as a small presentation-layer allowlist instead of a structural data field.
 */
export const SINGLE_PICK_RESOURCE_KEYS = ['estilos_de_luta', 'dadivas_do_pacto']

/**
 * Exclusive-resource keys that grant several picks (fixed count for now,
 * matching what's known at level 1-3; the real count grows with level, which
 * this level-1 wizard doesn't model yet). Prerequisites on individual
 * options (level, pact, subclass) are intentionally not enforced here — the
 * whole list is shown as early planning, same as the subclass step itself.
 */
export const MULTI_PICK_RESOURCE_COUNTS: Record<string, number> = {
  opcoes_de_metamagica: 2,
  invocacoes_misticas: 2,
}
