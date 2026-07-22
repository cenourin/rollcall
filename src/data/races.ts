import type { RaceDefinition } from '../types/character'

export const RACES: RaceDefinition[] = [
  {
    key: 'human',
    abilityBonuses: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
    speed: 9,
    size: 'medium',
  },
  {
    key: 'elf',
    abilityBonuses: { dex: 2 },
    speed: 9,
    size: 'medium',
    skillProficiencies: ['perception'],
  },
  {
    key: 'dwarf',
    abilityBonuses: { con: 2 },
    speed: 7.5,
    size: 'medium',
  },
  {
    key: 'halfling',
    abilityBonuses: { dex: 2 },
    speed: 7.5,
    size: 'small',
  },
]
