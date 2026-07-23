// Auto-generated from json-classes/ by scripts/generate-srd-data.mjs — do not hand-edit.
import type { ClassDefinition } from '../types/character'

export const CLASSES: ClassDefinition[] = [
  {
    "key": "barbaro",
    "hitDie": 12,
    "primaryAbilities": [
      "str",
      "con"
    ],
    "savingThrows": [
      "str",
      "con"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "animalHandling",
        "athletics",
        "intimidation",
        "nature",
        "perception",
        "survival"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "levelProgression": [
      {
        "level": 1,
        "ragesPerDay": 2,
        "rageDamageBonus": 2
      },
      {
        "level": 2,
        "ragesPerDay": 2,
        "rageDamageBonus": 2
      },
      {
        "level": 3,
        "ragesPerDay": 3,
        "rageDamageBonus": 2
      },
      {
        "level": 4,
        "ragesPerDay": 3,
        "rageDamageBonus": 2
      },
      {
        "level": 5,
        "ragesPerDay": 3,
        "rageDamageBonus": 2
      },
      {
        "level": 6,
        "ragesPerDay": 4,
        "rageDamageBonus": 2
      },
      {
        "level": 7,
        "ragesPerDay": 4,
        "rageDamageBonus": 2
      },
      {
        "level": 8,
        "ragesPerDay": 4,
        "rageDamageBonus": 2
      },
      {
        "level": 9,
        "ragesPerDay": 4,
        "rageDamageBonus": 3
      },
      {
        "level": 10,
        "ragesPerDay": 4,
        "rageDamageBonus": 3
      },
      {
        "level": 11,
        "ragesPerDay": 4,
        "rageDamageBonus": 3
      },
      {
        "level": 12,
        "ragesPerDay": 5,
        "rageDamageBonus": 3
      },
      {
        "level": 13,
        "ragesPerDay": 5,
        "rageDamageBonus": 3
      },
      {
        "level": 14,
        "ragesPerDay": 5,
        "rageDamageBonus": 3
      },
      {
        "level": 15,
        "ragesPerDay": 5,
        "rageDamageBonus": 4
      },
      {
        "level": 16,
        "ragesPerDay": 5,
        "rageDamageBonus": 4
      },
      {
        "level": 17,
        "ragesPerDay": 6,
        "rageDamageBonus": 4
      },
      {
        "level": 18,
        "ragesPerDay": 6,
        "rageDamageBonus": 4
      },
      {
        "level": 19,
        "ragesPerDay": 6,
        "rageDamageBonus": 4
      },
      {
        "level": 20,
        "ragesPerDay": "unlimited",
        "rageDamageBonus": 4
      }
    ],
    "features": [
      {
        "key": "furia",
        "level": 1
      },
      {
        "key": "defesa_sem_armadura",
        "level": 1
      },
      {
        "key": "ataque_descuidado",
        "level": 2
      },
      {
        "key": "sentido_de_perigo",
        "level": 2
      },
      {
        "key": "ataque_extra",
        "level": 5
      },
      {
        "key": "movimento_rapido",
        "level": 5
      },
      {
        "key": "instinto_selvagem",
        "level": 7
      },
      {
        "key": "critico_brutal",
        "level": 9
      },
      {
        "key": "furia_implacavel",
        "level": 11
      },
      {
        "key": "furia_persistente",
        "level": 15
      },
      {
        "key": "forca_indomavel",
        "level": 18
      },
      {
        "key": "campeao_primitivo",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [],
    "subclasses": [
      {
        "key": "caminho_do_furioso",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "frenesi",
            "level": 3
          },
          {
            "key": "furia_inconsciente",
            "level": 6
          },
          {
            "key": "presenca_intimidante",
            "level": 10
          },
          {
            "key": "retaliacao",
            "level": 14
          }
        ]
      },
      {
        "key": "caminho_do_guerreiro_totemico",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "conselheiro_espiritual",
            "level": 3
          },
          {
            "key": "totem_espiritual",
            "level": 3
          },
          {
            "key": "aspecto_da_besta",
            "level": 6
          },
          {
            "key": "andarilho_espiritual",
            "level": 10
          },
          {
            "key": "sintonia_totemica",
            "level": 14
          }
        ]
      }
    ]
  },
  {
    "key": "bardo",
    "hitDie": 8,
    "primaryAbilities": [
      "cha",
      "dex"
    ],
    "savingThrows": [
      "dex",
      "cha"
    ],
    "skillChoices": {
      "count": 3,
      "options": [
        "acrobatics",
        "animalHandling",
        "arcana",
        "athletics",
        "deception",
        "history",
        "insight",
        "intimidation",
        "investigation",
        "medicine",
        "nature",
        "perception",
        "performance",
        "persuasion",
        "religion",
        "sleightOfHand",
        "stealth",
        "survival"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b",
          "c"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "spellcasting": {
      "ability": "cha",
      "cantripsKnown": 2,
      "spellSlotsLevel1": 2,
      "spellSelectionMode": "known",
      "spellsKnownOrPreparedCount": 4,
      "levelProgression": [
        {
          "level": 1,
          "cantripsKnown": 2,
          "spellSlots": [
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 4
        },
        {
          "level": 2,
          "cantripsKnown": 2,
          "spellSlots": [
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 5
        },
        {
          "level": 3,
          "cantripsKnown": 2,
          "spellSlots": [
            4,
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 6
        },
        {
          "level": 4,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 7
        },
        {
          "level": 5,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            2,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 8
        },
        {
          "level": 6,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 9
        },
        {
          "level": 7,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            1,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 10
        },
        {
          "level": 8,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            2,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 11
        },
        {
          "level": 9,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            3,
            1,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 12
        },
        {
          "level": 10,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 14
        },
        {
          "level": 11,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ],
          "spellsKnown": 15
        },
        {
          "level": 12,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ],
          "spellsKnown": 15
        },
        {
          "level": 13,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ],
          "spellsKnown": 16
        },
        {
          "level": 14,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ],
          "spellsKnown": 18
        },
        {
          "level": 15,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ],
          "spellsKnown": 19
        },
        {
          "level": 16,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ],
          "spellsKnown": 19
        },
        {
          "level": 17,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            1
          ],
          "spellsKnown": 20
        },
        {
          "level": 18,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            1,
            1,
            1,
            1
          ],
          "spellsKnown": 22
        },
        {
          "level": 19,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            1,
            1,
            1
          ],
          "spellsKnown": 22
        },
        {
          "level": 20,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            2,
            1,
            1
          ],
          "spellsKnown": 22
        }
      ]
    },
    "features": [
      {
        "key": "conjuracao",
        "level": 1
      },
      {
        "key": "inspiracao_de_bardo",
        "level": 1
      },
      {
        "key": "versatilidade",
        "level": 2
      },
      {
        "key": "cancao_de_descanso",
        "level": 2
      },
      {
        "key": "aptidao",
        "level": 3
      },
      {
        "key": "fonte_de_inspiracao",
        "level": 5
      },
      {
        "key": "cancao_de_protecao",
        "level": 6
      },
      {
        "key": "segredos_magicos",
        "level": 10
      },
      {
        "key": "inspiracao_superior",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [],
    "subclasses": [
      {
        "key": "colegio_do_conhecimento",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "proficiencia_adicional",
            "level": 3
          },
          {
            "key": "palavras_de_interrupcao",
            "level": 3
          },
          {
            "key": "segredos_magicos_adicionais",
            "level": 6
          },
          {
            "key": "pericia_inigualavel",
            "level": 14
          }
        ]
      },
      {
        "key": "colegio_da_bravura",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "proficiencia_adicional",
            "level": 3
          },
          {
            "key": "inspiracao_em_combate",
            "level": 3
          },
          {
            "key": "ataque_extra",
            "level": 6
          },
          {
            "key": "magia_de_batalha",
            "level": 14
          }
        ]
      }
    ]
  },
  {
    "key": "bruxo",
    "hitDie": 8,
    "primaryAbilities": [
      "cha"
    ],
    "savingThrows": [
      "wis",
      "cha"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "arcana",
        "deception",
        "history",
        "intimidation",
        "investigation",
        "nature",
        "religion"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "spellcasting": {
      "ability": "cha",
      "cantripsKnown": 2,
      "spellSlotsLevel1": 1,
      "spellSelectionMode": "known",
      "spellsKnownOrPreparedCount": 2,
      "levelProgression": [
        {
          "level": 1,
          "cantripsKnown": 2,
          "spellSlots": [
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 2,
          "invocationsKnown": 0
        },
        {
          "level": 2,
          "cantripsKnown": 2,
          "spellSlots": [
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 3,
          "invocationsKnown": 2
        },
        {
          "level": 3,
          "cantripsKnown": 2,
          "spellSlots": [
            0,
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 4,
          "invocationsKnown": 2
        },
        {
          "level": 4,
          "cantripsKnown": 3,
          "spellSlots": [
            0,
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 5,
          "invocationsKnown": 3
        },
        {
          "level": 5,
          "cantripsKnown": 3,
          "spellSlots": [
            0,
            0,
            2,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 6,
          "invocationsKnown": 3
        },
        {
          "level": 6,
          "cantripsKnown": 3,
          "spellSlots": [
            0,
            0,
            2,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 7,
          "invocationsKnown": 4
        },
        {
          "level": 7,
          "cantripsKnown": 3,
          "spellSlots": [
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 8,
          "invocationsKnown": 4
        },
        {
          "level": 8,
          "cantripsKnown": 3,
          "spellSlots": [
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 9,
          "invocationsKnown": 4
        },
        {
          "level": 9,
          "cantripsKnown": 3,
          "spellSlots": [
            0,
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 10,
          "invocationsKnown": 5
        },
        {
          "level": 10,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 10,
          "invocationsKnown": 5
        },
        {
          "level": 11,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            3,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 11,
          "invocationsKnown": 5
        },
        {
          "level": 12,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            3,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 11,
          "invocationsKnown": 6
        },
        {
          "level": 13,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            3,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 12,
          "invocationsKnown": 6
        },
        {
          "level": 14,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            3,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 12,
          "invocationsKnown": 6
        },
        {
          "level": 15,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            3,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 13,
          "invocationsKnown": 7
        },
        {
          "level": 16,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            3,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 13,
          "invocationsKnown": 7
        },
        {
          "level": 17,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            4,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 14,
          "invocationsKnown": 7
        },
        {
          "level": 18,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            4,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 14,
          "invocationsKnown": 8
        },
        {
          "level": 19,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            4,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 15,
          "invocationsKnown": 8
        },
        {
          "level": 20,
          "cantripsKnown": 4,
          "spellSlots": [
            0,
            0,
            0,
            0,
            4,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 15,
          "invocationsKnown": 8
        }
      ]
    },
    "features": [
      {
        "key": "patrono_transcendental",
        "level": 1
      },
      {
        "key": "magia_de_pacto",
        "level": 1
      },
      {
        "key": "invocacoes_misticas",
        "level": 2
      },
      {
        "key": "dadiva_do_pacto",
        "level": 3
      },
      {
        "key": "arcana_mistica",
        "level": 11
      },
      {
        "key": "mestre_mistico",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [
      {
        "key": "dadivas_do_pacto",
        "options": [
          {
            "key": "pacto_da_corrente",
            "levelMin": null
          },
          {
            "key": "pacto_da_lamina",
            "levelMin": null
          },
          {
            "key": "pacto_do_tomo",
            "levelMin": null
          }
        ]
      },
      {
        "key": "invocacoes_misticas",
        "options": [
          {
            "key": "armadura_de_sombras",
            "levelMin": null
          },
          {
            "key": "correntes_de_carceri",
            "levelMin": 15
          },
          {
            "key": "encharcar_a_mente",
            "levelMin": 5
          },
          {
            "key": "escultor_de_carne",
            "levelMin": 7
          },
          {
            "key": "explosao_agonizante",
            "levelMin": null
          },
          {
            "key": "explosao_repulsiva",
            "levelMin": null
          },
          {
            "key": "idioma_bestial",
            "levelMin": null
          },
          {
            "key": "influencia_enganadora",
            "levelMin": null
          },
          {
            "key": "lacaios_do_caos",
            "levelMin": 9
          },
          {
            "key": "lamina_sedenta",
            "levelMin": 5
          },
          {
            "key": "lanca_mistica",
            "levelMin": null
          },
          {
            "key": "larapio_dos_cinco_destinos",
            "levelMin": null
          },
          {
            "key": "livro_de_segredos_antigos",
            "levelMin": null
          },
          {
            "key": "mascara_das_muitas_faces",
            "levelMin": null
          },
          {
            "key": "mestre_das_infindaveis_formas",
            "levelMin": 15
          },
          {
            "key": "olhar_de_duas_mentes",
            "levelMin": null
          },
          {
            "key": "olhos_do_guardiao_das_runas",
            "levelMin": null
          },
          {
            "key": "palavra_terrivel",
            "levelMin": 7
          },
          {
            "key": "passo_ascendente",
            "levelMin": 9
          },
          {
            "key": "salto_transcendental",
            "levelMin": 9
          },
          {
            "key": "sinal_de_mau_agouro",
            "levelMin": 5
          },
          {
            "key": "sorvedor_de_vida",
            "levelMin": 12
          },
          {
            "key": "sussurros_da_sepultura",
            "levelMin": 9
          },
          {
            "key": "sussurros_sedutores",
            "levelMin": 7
          },
          {
            "key": "uno_com_as_sombras",
            "levelMin": 5
          },
          {
            "key": "vigor_abissal",
            "levelMin": null
          },
          {
            "key": "visao_da_bruxa",
            "levelMin": 15
          },
          {
            "key": "visao_diabolica",
            "levelMin": null
          },
          {
            "key": "visao_mistica",
            "levelMin": null
          },
          {
            "key": "visoes_de_reinos_distantes",
            "levelMin": 15
          },
          {
            "key": "visoes_nas_brumas",
            "levelMin": null
          },
          {
            "key": "voz_do_mestre_das_correntes",
            "levelMin": null
          }
        ]
      }
    ],
    "subclasses": [
      {
        "key": "arquifada",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "fogo_das_fadas",
            "sono"
          ],
          "2": [
            "acalmar_emocoes",
            "forca_fantasmagorica"
          ],
          "3": [
            "piscar",
            "ampliar_plantas"
          ],
          "4": [
            "dominar_besta",
            "invisibilidade_maior"
          ],
          "5": [
            "dominar_pessoa",
            "similaridade"
          ]
        },
        "features": [
          {
            "key": "presenca_feerica",
            "level": 1
          },
          {
            "key": "nevoa_de_fuga",
            "level": 6
          },
          {
            "key": "defesa_sedutora",
            "level": 10
          },
          {
            "key": "delirio_sombrio",
            "level": 14
          }
        ]
      },
      {
        "key": "corruptor",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "maos_flamejantes",
            "comando"
          ],
          "2": [
            "cegueira_surdez",
            "raio_ardente"
          ],
          "3": [
            "bola_de_fogo",
            "nevoa_fetida"
          ],
          "4": [
            "escudo_de_fogo",
            "muralha_de_fogo"
          ],
          "5": [
            "coluna_de_chamas",
            "consagrar"
          ]
        },
        "features": [
          {
            "key": "bencao_do_obscuro",
            "level": 1
          },
          {
            "key": "sorte_do_proprio_obscuro",
            "level": 6
          },
          {
            "key": "resistencia_demoniaca",
            "level": 10
          },
          {
            "key": "lancar_no_inferno",
            "level": 14
          }
        ]
      },
      {
        "key": "grande_antigo",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "sussurros_dissonantes",
            "riso_histerico_de_tasha"
          ],
          "2": [
            "detectar_pensamentos",
            "forca_fantasmagorica"
          ],
          "3": [
            "clarividencia",
            "enviar_mensagem"
          ],
          "4": [
            "dominar_besta",
            "tentaculos_negros_de_evard"
          ],
          "5": [
            "dominar_pessoa",
            "telecinesia"
          ]
        },
        "features": [
          {
            "key": "despertar_a_mente",
            "level": 1
          },
          {
            "key": "protecao_entropica",
            "level": 6
          },
          {
            "key": "escudo_de_pensamentos",
            "level": 10
          },
          {
            "key": "criar_lacaio",
            "level": 14
          }
        ]
      }
    ]
  },
  {
    "key": "clerigo",
    "hitDie": 8,
    "primaryAbilities": [
      "wis"
    ],
    "savingThrows": [
      "wis",
      "cha"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "history",
        "insight",
        "medicine",
        "persuasion",
        "religion"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b",
          "c"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group5",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "spellcasting": {
      "ability": "wis",
      "cantripsKnown": 3,
      "spellSlotsLevel1": 2,
      "spellSelectionMode": "preparedFromFull",
      "levelProgression": [
        {
          "level": 1,
          "cantripsKnown": 3,
          "spellSlots": [
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 2,
          "cantripsKnown": 3,
          "spellSlots": [
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 3,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 4,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 5,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            2,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 6,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 7,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            1,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 8,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            2,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 9,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            1,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 10,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 11,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ]
        },
        {
          "level": 12,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ]
        },
        {
          "level": 13,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ]
        },
        {
          "level": 14,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ]
        },
        {
          "level": 15,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ]
        },
        {
          "level": 16,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ]
        },
        {
          "level": 17,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            1
          ]
        },
        {
          "level": 18,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            1,
            1,
            1,
            1
          ]
        },
        {
          "level": 19,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            1,
            1,
            1
          ]
        },
        {
          "level": 20,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            2,
            1,
            1
          ]
        }
      ]
    },
    "features": [
      {
        "key": "conjuracao",
        "level": 1
      },
      {
        "key": "dominio_divino",
        "level": 1
      },
      {
        "key": "canalizar_divindade",
        "level": 2
      },
      {
        "key": "canalizar_divindade_expulsar_mortos_vivos",
        "level": 2
      },
      {
        "key": "destruir_mortos_vivos",
        "level": 5
      },
      {
        "key": "intervencao_divina",
        "level": 10
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [],
    "subclasses": [
      {
        "key": "dominio_do_conhecimento",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "comando",
            "identificacao"
          ],
          "3": [
            "augurio",
            "sugestao"
          ],
          "5": [
            "dificultar_deteccao",
            "falar_com_os_mortos"
          ],
          "7": [
            "olho_arcano",
            "confusao"
          ],
          "9": [
            "conhecimento_lendario",
            "videncia"
          ]
        },
        "features": [
          {
            "key": "bencaos_do_conhecimento",
            "level": 1
          },
          {
            "key": "canalizar_divindade_conhecimento_das_eras",
            "level": 2
          },
          {
            "key": "canalizar_divindade_ler_pensamentos",
            "level": 6
          },
          {
            "key": "conjuracao_poderosa",
            "level": 8
          },
          {
            "key": "visoes_do_passado",
            "level": 17
          }
        ]
      },
      {
        "key": "dominio_da_enganacao",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "enfeiticar_pessoa",
            "disfarcar_se"
          ],
          "3": [
            "reflexos",
            "passos_sem_pegadas"
          ],
          "5": [
            "piscar",
            "dissipar_magia"
          ],
          "7": [
            "porta_dimensional",
            "metamorfose"
          ],
          "9": [
            "dominar_pessoa",
            "modificar_memoria"
          ]
        },
        "features": [
          {
            "key": "bencao_do_trapaceiro",
            "level": 1
          },
          {
            "key": "canalizar_divindade_invocar_duplicidade",
            "level": 2
          },
          {
            "key": "canalizar_divindade_manto_de_sombras",
            "level": 6
          },
          {
            "key": "golpe_divino",
            "level": 8
          },
          {
            "key": "duplicidade_aprimorada",
            "level": 17
          }
        ]
      },
      {
        "key": "dominio_da_guerra",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "auxilio_divino",
            "escudo_da_fe"
          ],
          "3": [
            "arma_magica",
            "arma_espiritual"
          ],
          "5": [
            "manto_do_cruzado",
            "espiritos_guardioes"
          ],
          "7": [
            "movimentacao_livre",
            "pele_de_pedra"
          ],
          "9": [
            "coluna_de_chamas",
            "imobilizar_monstro"
          ]
        },
        "features": [
          {
            "key": "proficiencia_adicional",
            "level": 1
          },
          {
            "key": "sacerdote_da_guerra",
            "level": 1
          },
          {
            "key": "canalizar_divindade_ataque_dirigido",
            "level": 2
          },
          {
            "key": "canalizar_divindade_bencao_do_deus_da_guerra",
            "level": 6
          },
          {
            "key": "golpe_divino",
            "level": 8
          },
          {
            "key": "avatar_da_batalha",
            "level": 17
          }
        ]
      },
      {
        "key": "dominio_da_luz",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "luz",
            "maos_flamejantes",
            "fogo_das_fadas"
          ],
          "3": [
            "esfera_flamejante",
            "raio_ardente"
          ],
          "5": [
            "luz_do_dia",
            "bola_de_fogo"
          ],
          "7": [
            "guardiao_da_fe",
            "muralha_de_fogo"
          ],
          "9": [
            "coluna_de_chamas",
            "videncia"
          ]
        },
        "features": [
          {
            "key": "truque_adicional",
            "level": 1
          },
          {
            "key": "labareda_protetora",
            "level": 1
          },
          {
            "key": "canalizar_divindade_radiacao_do_amanhecer",
            "level": 2
          },
          {
            "key": "labareda_aprimorada",
            "level": 6
          },
          {
            "key": "conjuracao_poderosa",
            "level": 8
          },
          {
            "key": "coroa_de_luz",
            "level": 17
          }
        ]
      },
      {
        "key": "dominio_da_natureza",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "amizade_animal",
            "falar_com_animais"
          ],
          "3": [
            "pele_de_arvore",
            "crescer_espinhos"
          ],
          "5": [
            "ampliar_plantas",
            "muralha_de_vento"
          ],
          "7": [
            "dominar_besta",
            "vinha_esmagadora"
          ],
          "9": [
            "praga_de_insetos",
            "caminhar_em_arvores"
          ]
        },
        "features": [
          {
            "key": "acolito_da_natureza",
            "level": 1
          },
          {
            "key": "proficiencia_adicional",
            "level": 1
          },
          {
            "key": "canalizar_divindade_enfeiticar_animais_e_plantas",
            "level": 2
          },
          {
            "key": "amortecer_elementos",
            "level": 6
          },
          {
            "key": "golpe_divino",
            "level": 8
          },
          {
            "key": "senhor_da_natureza",
            "level": 17
          }
        ]
      },
      {
        "key": "dominio_da_tempestade",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "nevoa_obscurecente",
            "onda_trovejante"
          ],
          "3": [
            "lufada_de_vento",
            "despedacar"
          ],
          "5": [
            "convocar_relampagos",
            "nevasca"
          ],
          "7": [
            "controlar_a_agua",
            "tempestade_de_gelo"
          ],
          "9": [
            "onda_destrutiva",
            "praga_de_insetos"
          ]
        },
        "features": [
          {
            "key": "proficiencia_adicional",
            "level": 1
          },
          {
            "key": "ira_da_tormenta",
            "level": 1
          },
          {
            "key": "canalizar_divindade_ira_destruidora",
            "level": 2
          },
          {
            "key": "golpe_de_relampago",
            "level": 6
          },
          {
            "key": "golpe_divino",
            "level": 8
          },
          {
            "key": "filho_da_tormenta",
            "level": 17
          }
        ]
      },
      {
        "key": "dominio_da_vida",
        "hasSpellcasting": true,
        "grantedSpellsByLevel": {
          "1": [
            "bencao",
            "curar_ferimentos"
          ],
          "3": [
            "restauracao_menor",
            "arma_espiritual"
          ],
          "5": [
            "sinal_de_esperanca",
            "revivificar"
          ],
          "7": [
            "protecao_contra_a_morte",
            "guardiao_da_fe"
          ],
          "9": [
            "curar_ferimentos_em_massa",
            "reviver_os_mortos"
          ]
        },
        "features": [
          {
            "key": "proficiencia_adicional",
            "level": 1
          },
          {
            "key": "discipulo_da_vida",
            "level": 1
          },
          {
            "key": "canalizar_divindade_preservar_a_vida",
            "level": 2
          },
          {
            "key": "curandeiro_abencoado",
            "level": 6
          },
          {
            "key": "golpe_divino",
            "level": 8
          },
          {
            "key": "cura_suprema",
            "level": 17
          }
        ]
      }
    ]
  },
  {
    "key": "druida",
    "hitDie": 8,
    "primaryAbilities": [
      "wis"
    ],
    "savingThrows": [
      "int",
      "wis"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "arcana",
        "animalHandling",
        "insight",
        "medicine",
        "nature",
        "perception",
        "religion",
        "survival"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "spellcasting": {
      "ability": "wis",
      "cantripsKnown": 2,
      "spellSlotsLevel1": 2,
      "spellSelectionMode": "preparedFromFull",
      "levelProgression": [
        {
          "level": 1,
          "cantripsKnown": 2,
          "spellSlots": [
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 2,
          "cantripsKnown": 2,
          "spellSlots": [
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 3,
          "cantripsKnown": 2,
          "spellSlots": [
            4,
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 4,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 5,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            2,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 6,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            0,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 7,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            1,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 8,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            2,
            0,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 9,
          "cantripsKnown": 3,
          "spellSlots": [
            4,
            3,
            3,
            3,
            1,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 10,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            0,
            0,
            0,
            0
          ]
        },
        {
          "level": 11,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ]
        },
        {
          "level": 12,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ]
        },
        {
          "level": 13,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ]
        },
        {
          "level": 14,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ]
        },
        {
          "level": 15,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ]
        },
        {
          "level": 16,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ]
        },
        {
          "level": 17,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            1
          ]
        },
        {
          "level": 18,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            1,
            1,
            1,
            1
          ]
        },
        {
          "level": 19,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            1,
            1,
            1
          ]
        },
        {
          "level": 20,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            2,
            1,
            1
          ]
        }
      ]
    },
    "features": [
      {
        "key": "druidico",
        "level": 1
      },
      {
        "key": "conjuracao",
        "level": 1
      },
      {
        "key": "forma_selvagem",
        "level": 2
      },
      {
        "key": "circulo_druidico",
        "level": 2
      },
      {
        "key": "aprimoramento_de_forma_selvagem",
        "level": 4
      },
      {
        "key": "corpo_atemporal",
        "level": 18
      },
      {
        "key": "magias_da_besta",
        "level": 18
      },
      {
        "key": "arquidruida",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [],
    "subclasses": [
      {
        "key": "circulo_da_terra",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "truque_adicional",
            "level": 2
          },
          {
            "key": "recuperacao_natural",
            "level": 2
          },
          {
            "key": "magias_de_circulo",
            "level": 3
          },
          {
            "key": "caminho_da_floresta",
            "level": 6
          },
          {
            "key": "protecao_natural",
            "level": 10
          },
          {
            "key": "santuario_natural",
            "level": 14
          }
        ]
      },
      {
        "key": "circulo_da_lua",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "forma_selvagem_de_combate",
            "level": 2
          },
          {
            "key": "formas_de_circulo",
            "level": 2
          },
          {
            "key": "ataque_primordial",
            "level": 6
          },
          {
            "key": "forma_selvagem_de_elemental",
            "level": 10
          },
          {
            "key": "mil_formas",
            "level": 14
          }
        ]
      }
    ]
  },
  {
    "key": "feiticeiro",
    "hitDie": 6,
    "primaryAbilities": [
      "cha"
    ],
    "savingThrows": [
      "con",
      "cha"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "arcana",
        "deception",
        "intimidation",
        "insight",
        "persuasion",
        "religion"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      }
    ],
    "spellcasting": {
      "ability": "cha",
      "cantripsKnown": 4,
      "spellSlotsLevel1": 2,
      "spellSelectionMode": "known",
      "spellsKnownOrPreparedCount": 2,
      "levelProgression": [
        {
          "level": 1,
          "cantripsKnown": 4,
          "spellSlots": [
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 2
        },
        {
          "level": 2,
          "cantripsKnown": 4,
          "spellSlots": [
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 3,
          "sorceryPoints": 2
        },
        {
          "level": 3,
          "cantripsKnown": 4,
          "spellSlots": [
            4,
            2,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 4,
          "sorceryPoints": 3
        },
        {
          "level": 4,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 5,
          "sorceryPoints": 4
        },
        {
          "level": 5,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            2,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 6,
          "sorceryPoints": 5
        },
        {
          "level": 6,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 7,
          "sorceryPoints": 6
        },
        {
          "level": 7,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            1,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 8,
          "sorceryPoints": 7
        },
        {
          "level": 8,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            2,
            0,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 9,
          "sorceryPoints": 8
        },
        {
          "level": 9,
          "cantripsKnown": 5,
          "spellSlots": [
            4,
            3,
            3,
            3,
            1,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 10,
          "sorceryPoints": 9
        },
        {
          "level": 10,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            0,
            0,
            0,
            0
          ],
          "spellsKnown": 11,
          "sorceryPoints": 10
        },
        {
          "level": 11,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ],
          "spellsKnown": 12,
          "sorceryPoints": 11
        },
        {
          "level": 12,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            0,
            0,
            0
          ],
          "spellsKnown": 12,
          "sorceryPoints": 12
        },
        {
          "level": 13,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ],
          "spellsKnown": 13,
          "sorceryPoints": 13
        },
        {
          "level": 14,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            0,
            0
          ],
          "spellsKnown": 13,
          "sorceryPoints": 14
        },
        {
          "level": 15,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ],
          "spellsKnown": 14,
          "sorceryPoints": 15
        },
        {
          "level": 16,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            0
          ],
          "spellsKnown": 14,
          "sorceryPoints": 16
        },
        {
          "level": 17,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            2,
            1,
            1,
            1,
            1
          ],
          "spellsKnown": 15,
          "sorceryPoints": 17
        },
        {
          "level": 18,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            1,
            1,
            1,
            1
          ],
          "spellsKnown": 15,
          "sorceryPoints": 18
        },
        {
          "level": 19,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            1,
            1,
            1
          ],
          "spellsKnown": 15,
          "sorceryPoints": 19
        },
        {
          "level": 20,
          "cantripsKnown": 6,
          "spellSlots": [
            4,
            3,
            3,
            3,
            3,
            2,
            2,
            1,
            1
          ],
          "spellsKnown": 15,
          "sorceryPoints": 20
        }
      ]
    },
    "features": [
      {
        "key": "conjuracao",
        "level": 1
      },
      {
        "key": "origem_de_feiticaria",
        "level": 1
      },
      {
        "key": "fonte_de_magia",
        "level": 2
      },
      {
        "key": "metamagica",
        "level": 3
      },
      {
        "key": "restauracao_mistica",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [
      {
        "key": "opcoes_de_metamagica",
        "options": [
          {
            "key": "magia_acelerada",
            "levelMin": null
          },
          {
            "key": "magia_aumentada",
            "levelMin": null
          },
          {
            "key": "magia_cuidadosa",
            "levelMin": null
          },
          {
            "key": "magia_distante",
            "levelMin": null
          },
          {
            "key": "magia_duplicada",
            "levelMin": null
          },
          {
            "key": "magia_estendida",
            "levelMin": null
          },
          {
            "key": "magia_potencializada",
            "levelMin": null
          },
          {
            "key": "magia_sutil",
            "levelMin": null
          }
        ]
      }
    ],
    "subclasses": [
      {
        "key": "linhagem_draconica",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "ancestral_draconico",
            "level": 1
          },
          {
            "key": "resiliencia_draconica",
            "level": 1
          },
          {
            "key": "afinidade_elemental",
            "level": 6
          },
          {
            "key": "asas_de_dragao",
            "level": 14
          },
          {
            "key": "presenca_draconica",
            "level": 18
          }
        ]
      },
      {
        "key": "magia_selvagem",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "surto_de_magia_selvagem",
            "level": 1
          },
          {
            "key": "mares_de_caos",
            "level": 1
          },
          {
            "key": "dobrar_a_sorte",
            "level": 6
          },
          {
            "key": "caos_controlado",
            "level": 14
          },
          {
            "key": "bombardeio_de_magia",
            "level": 18
          }
        ]
      }
    ]
  },
  {
    "key": "guerreiro",
    "hitDie": 10,
    "primaryAbilities": [
      "str",
      "dex"
    ],
    "savingThrows": [
      "str",
      "con"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "acrobatics",
        "animalHandling",
        "athletics",
        "history",
        "intimidation",
        "insight",
        "perception",
        "survival"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a",
          "b"
        ]
      }
    ],
    "features": [
      {
        "key": "estilo_de_luta",
        "level": 1
      },
      {
        "key": "retomar_o_folego",
        "level": 1
      },
      {
        "key": "surto_de_acao",
        "level": 2
      },
      {
        "key": "arquetipo_marcial",
        "level": 3
      },
      {
        "key": "ataque_extra",
        "level": 5
      },
      {
        "key": "indomavel",
        "level": 9
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_6",
        "level": 6
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_14",
        "level": 14
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [
      {
        "key": "estilos_de_luta",
        "options": [
          {
            "key": "arquearia",
            "levelMin": null
          },
          {
            "key": "combate_com_armas_grandes",
            "levelMin": null
          },
          {
            "key": "combate_com_duas_armas",
            "levelMin": null
          },
          {
            "key": "defesa",
            "levelMin": null
          },
          {
            "key": "duelismo",
            "levelMin": null
          },
          {
            "key": "protecao",
            "levelMin": null
          }
        ]
      },
      {
        "key": "manobras_mestre_de_batalha",
        "options": [
          {
            "key": "aparar",
            "levelMin": null
          },
          {
            "key": "ataque_ameacador",
            "levelMin": null
          },
          {
            "key": "ataque_de_encontrao",
            "levelMin": null
          },
          {
            "key": "ataque_de_finta",
            "levelMin": null
          },
          {
            "key": "ataque_de_manobra",
            "levelMin": null
          },
          {
            "key": "ataque_de_precisao",
            "levelMin": null
          },
          {
            "key": "ataque_desarmante",
            "levelMin": null
          },
          {
            "key": "ataque_estendido",
            "levelMin": null
          },
          {
            "key": "ataque_provocante",
            "levelMin": null
          },
          {
            "key": "ataque_trespassante",
            "levelMin": null
          },
          {
            "key": "contra_atacar",
            "levelMin": null
          },
          {
            "key": "derrubar",
            "levelMin": null
          },
          {
            "key": "golpe_distrativo",
            "levelMin": null
          },
          {
            "key": "golpe_do_comandante",
            "levelMin": null
          },
          {
            "key": "inspirar",
            "levelMin": null
          },
          {
            "key": "passo_evasivo",
            "levelMin": null
          }
        ]
      }
    ],
    "subclasses": [
      {
        "key": "campeao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "critico_aprimorado",
            "level": 3
          },
          {
            "key": "atletismo_extraordinario",
            "level": 7
          },
          {
            "key": "estilo_de_luta_adicional",
            "level": 10
          },
          {
            "key": "critico_superior",
            "level": 15
          },
          {
            "key": "sobrevivente",
            "level": 18
          }
        ]
      },
      {
        "key": "cavaleiro_arcano",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "int",
          "grantedAtLevel": 3,
          "cantripsKnown": 2,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "known",
          "spellsKnownOrPreparedCount": 3,
          "spellListClassKey": "mago",
          "restrictedSchools": [
            "abjuration",
            "evocation"
          ],
          "levelProgression": [
            {
              "level": 3,
              "cantripsKnown": 2,
              "spellsKnown": 3,
              "spellSlots": [
                2,
                0,
                0,
                0
              ]
            },
            {
              "level": 4,
              "cantripsKnown": 2,
              "spellsKnown": 4,
              "spellSlots": [
                3,
                0,
                0,
                0
              ]
            },
            {
              "level": 5,
              "cantripsKnown": 2,
              "spellsKnown": 4,
              "spellSlots": [
                3,
                0,
                0,
                0
              ]
            },
            {
              "level": 6,
              "cantripsKnown": 2,
              "spellsKnown": 4,
              "spellSlots": [
                3,
                0,
                0,
                0
              ]
            },
            {
              "level": 7,
              "cantripsKnown": 2,
              "spellsKnown": 5,
              "spellSlots": [
                4,
                2,
                0,
                0
              ]
            },
            {
              "level": 8,
              "cantripsKnown": 2,
              "spellsKnown": 6,
              "spellSlots": [
                4,
                2,
                0,
                0
              ]
            },
            {
              "level": 9,
              "cantripsKnown": 2,
              "spellsKnown": 6,
              "spellSlots": [
                4,
                2,
                0,
                0
              ]
            },
            {
              "level": 10,
              "cantripsKnown": 3,
              "spellsKnown": 7,
              "spellSlots": [
                4,
                3,
                0,
                0
              ]
            },
            {
              "level": 11,
              "cantripsKnown": 3,
              "spellsKnown": 8,
              "spellSlots": [
                4,
                3,
                0,
                0
              ]
            },
            {
              "level": 12,
              "cantripsKnown": 3,
              "spellsKnown": 8,
              "spellSlots": [
                4,
                3,
                0,
                0
              ]
            },
            {
              "level": 13,
              "cantripsKnown": 3,
              "spellsKnown": 9,
              "spellSlots": [
                4,
                3,
                2,
                0
              ]
            },
            {
              "level": 14,
              "cantripsKnown": 3,
              "spellsKnown": 10,
              "spellSlots": [
                4,
                3,
                2,
                0
              ]
            },
            {
              "level": 15,
              "cantripsKnown": 3,
              "spellsKnown": 10,
              "spellSlots": [
                4,
                3,
                2,
                0
              ]
            },
            {
              "level": 16,
              "cantripsKnown": 3,
              "spellsKnown": 11,
              "spellSlots": [
                4,
                3,
                3,
                0
              ]
            },
            {
              "level": 17,
              "cantripsKnown": 3,
              "spellsKnown": 11,
              "spellSlots": [
                4,
                3,
                3,
                0
              ]
            },
            {
              "level": 18,
              "cantripsKnown": 3,
              "spellsKnown": 11,
              "spellSlots": [
                4,
                3,
                3,
                0
              ]
            },
            {
              "level": 19,
              "cantripsKnown": 3,
              "spellsKnown": 12,
              "spellSlots": [
                4,
                3,
                3,
                1
              ]
            },
            {
              "level": 20,
              "cantripsKnown": 3,
              "spellsKnown": 13,
              "spellSlots": [
                4,
                3,
                3,
                1
              ]
            }
          ]
        },
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "conjuracao_cavaleiro_arcano",
            "level": 3
          },
          {
            "key": "truques",
            "level": 3
          },
          {
            "key": "vinculo_com_arma",
            "level": 3
          },
          {
            "key": "magia_de_guerra",
            "level": 7
          },
          {
            "key": "golpe_mistico",
            "level": 10
          },
          {
            "key": "investida_arcana",
            "level": 15
          },
          {
            "key": "magia_de_guerra_aprimorada",
            "level": 18
          }
        ]
      },
      {
        "key": "mestre_de_batalha",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "superioridade_em_combate",
            "level": 3
          },
          {
            "key": "estudioso_da_guerra",
            "level": 3
          },
          {
            "key": "conheca_seu_inimigo",
            "level": 7
          },
          {
            "key": "superioridade_em_combate_aprimorada",
            "level": 10
          },
          {
            "key": "implacavel",
            "level": 15
          }
        ]
      }
    ]
  },
  {
    "key": "ladino",
    "hitDie": 8,
    "primaryAbilities": [
      "dex"
    ],
    "savingThrows": [
      "dex",
      "int"
    ],
    "skillChoices": {
      "count": 4,
      "options": [
        "acrobatics",
        "athletics",
        "performance",
        "deception",
        "stealth",
        "intimidation",
        "insight",
        "investigation",
        "perception",
        "persuasion",
        "sleightOfHand"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b",
          "c"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "features": [
      {
        "key": "especializacao",
        "level": 1
      },
      {
        "key": "ataque_furtivo",
        "level": 1
      },
      {
        "key": "giria_de_ladrao",
        "level": 1
      },
      {
        "key": "acao_ardilosa",
        "level": 2
      },
      {
        "key": "arquetipo_de_ladino",
        "level": 3
      },
      {
        "key": "esquiva_sobrenatural",
        "level": 5
      },
      {
        "key": "evasao",
        "level": 7
      },
      {
        "key": "talento_confiavel",
        "level": 11
      },
      {
        "key": "sentido_cego",
        "level": 14
      },
      {
        "key": "mente_escorregadia",
        "level": 15
      },
      {
        "key": "elusivo",
        "level": 18
      },
      {
        "key": "golpe_de_sorte",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_10",
        "level": 10
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [],
    "subclasses": [
      {
        "key": "assassino",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "proficiencia_adicional",
            "level": 3
          },
          {
            "key": "assassinar",
            "level": 3
          },
          {
            "key": "especializacao_em_infiltracao",
            "level": 9
          },
          {
            "key": "impostor",
            "level": 13
          },
          {
            "key": "golpe_letal",
            "level": 17
          }
        ]
      },
      {
        "key": "ladrao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "maos_rapidas",
            "level": 3
          },
          {
            "key": "andarilho_de_telhados",
            "level": 3
          },
          {
            "key": "furtividade_suprema",
            "level": 9
          },
          {
            "key": "usar_instrumento_magico",
            "level": 13
          },
          {
            "key": "reflexos_de_ladrao",
            "level": 17
          }
        ]
      },
      {
        "key": "trapaceiro_arcano",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "int",
          "grantedAtLevel": 3,
          "cantripsKnown": 3,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "known",
          "spellsKnownOrPreparedCount": 3,
          "spellListClassKey": "mago",
          "restrictedSchools": [
            "enchantment",
            "illusion"
          ],
          "levelProgression": [
            {
              "level": 3,
              "cantripsKnown": 3,
              "spellsKnown": 3,
              "spellSlots": [
                2,
                0,
                0,
                0
              ]
            },
            {
              "level": 4,
              "cantripsKnown": 3,
              "spellsKnown": 4,
              "spellSlots": [
                3,
                0,
                0,
                0
              ]
            },
            {
              "level": 5,
              "cantripsKnown": 3,
              "spellsKnown": 4,
              "spellSlots": [
                3,
                0,
                0,
                0
              ]
            },
            {
              "level": 6,
              "cantripsKnown": 3,
              "spellsKnown": 4,
              "spellSlots": [
                3,
                0,
                0,
                0
              ]
            },
            {
              "level": 7,
              "cantripsKnown": 3,
              "spellsKnown": 5,
              "spellSlots": [
                4,
                2,
                0,
                0
              ]
            },
            {
              "level": 8,
              "cantripsKnown": 3,
              "spellsKnown": 6,
              "spellSlots": [
                4,
                2,
                0,
                0
              ]
            },
            {
              "level": 9,
              "cantripsKnown": 3,
              "spellsKnown": 6,
              "spellSlots": [
                4,
                2,
                0,
                0
              ]
            },
            {
              "level": 10,
              "cantripsKnown": 4,
              "spellsKnown": 7,
              "spellSlots": [
                4,
                3,
                0,
                0
              ]
            },
            {
              "level": 11,
              "cantripsKnown": 4,
              "spellsKnown": 8,
              "spellSlots": [
                4,
                3,
                0,
                0
              ]
            },
            {
              "level": 12,
              "cantripsKnown": 4,
              "spellsKnown": 8,
              "spellSlots": [
                4,
                3,
                0,
                0
              ]
            },
            {
              "level": 13,
              "cantripsKnown": 4,
              "spellsKnown": 9,
              "spellSlots": [
                4,
                3,
                2,
                0
              ]
            },
            {
              "level": 14,
              "cantripsKnown": 4,
              "spellsKnown": 10,
              "spellSlots": [
                4,
                3,
                2,
                0
              ]
            },
            {
              "level": 15,
              "cantripsKnown": 4,
              "spellsKnown": 10,
              "spellSlots": [
                4,
                3,
                2,
                0
              ]
            },
            {
              "level": 16,
              "cantripsKnown": 4,
              "spellsKnown": 11,
              "spellSlots": [
                4,
                3,
                3,
                0
              ]
            },
            {
              "level": 17,
              "cantripsKnown": 4,
              "spellsKnown": 11,
              "spellSlots": [
                4,
                3,
                3,
                0
              ]
            },
            {
              "level": 18,
              "cantripsKnown": 4,
              "spellsKnown": 11,
              "spellSlots": [
                4,
                3,
                3,
                0
              ]
            },
            {
              "level": 19,
              "cantripsKnown": 4,
              "spellsKnown": 12,
              "spellSlots": [
                4,
                3,
                3,
                1
              ]
            },
            {
              "level": 20,
              "cantripsKnown": 4,
              "spellsKnown": 13,
              "spellSlots": [
                4,
                3,
                3,
                1
              ]
            }
          ]
        },
        "grantedSpellsByLevel": {
          "0": [
            "maos_magicas"
          ]
        },
        "features": [
          {
            "key": "conjuracao",
            "level": 3
          },
          {
            "key": "truques",
            "level": 3
          },
          {
            "key": "maos_magicas_malabaristas",
            "level": 3
          },
          {
            "key": "emboscada_magica",
            "level": 9
          },
          {
            "key": "trapaceiro_versatil",
            "level": 13
          },
          {
            "key": "ladrao_de_magia",
            "level": 17
          }
        ]
      }
    ]
  },
  {
    "key": "mago",
    "hitDie": 6,
    "primaryAbilities": [
      "int"
    ],
    "savingThrows": [
      "int",
      "wis"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "arcana",
        "history",
        "insight",
        "investigation",
        "medicine",
        "religion"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "spellcasting": {
      "ability": "int",
      "cantripsKnown": 3,
      "spellSlotsLevel1": 2,
      "spellSelectionMode": "known",
      "spellsKnownOrPreparedCount": 6
    },
    "features": [
      {
        "key": "conjuracao",
        "level": 1
      },
      {
        "key": "recuperacao_arcana",
        "level": 1
      },
      {
        "key": "tradicao_arcana",
        "level": 2
      },
      {
        "key": "dominar_magia",
        "level": 18
      },
      {
        "key": "assinatura_magica",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [],
    "subclasses": [
      {
        "key": "escola_de_abjuracao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "abjuracao_instruida",
            "level": 2
          },
          {
            "key": "protecao_arcana",
            "level": 2
          },
          {
            "key": "protecao_projetada",
            "level": 6
          },
          {
            "key": "abjuracao_aprimorada",
            "level": 10
          },
          {
            "key": "resistencia_a_magia",
            "level": 14
          }
        ]
      },
      {
        "key": "escola_de_adivinhacao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "adivinhacao_instruida",
            "level": 2
          },
          {
            "key": "prodigio",
            "level": 2
          },
          {
            "key": "especialista_em_adivinhacao",
            "level": 6
          },
          {
            "key": "o_terceiro_olho",
            "level": 10
          },
          {
            "key": "prodigio_maior",
            "level": 14
          }
        ]
      },
      {
        "key": "escola_de_conjuracao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "conjuracao_instruida",
            "level": 2
          },
          {
            "key": "conjuracao_menor",
            "level": 2
          },
          {
            "key": "transposicao_benigna",
            "level": 6
          },
          {
            "key": "conjuracao_focada",
            "level": 10
          },
          {
            "key": "invocacoes_resistentes",
            "level": 14
          }
        ]
      },
      {
        "key": "escola_de_encantamento",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "encantamento_instruido",
            "level": 2
          },
          {
            "key": "olhar_hipnotizante",
            "level": 2
          },
          {
            "key": "encanto_instintivo",
            "level": 6
          },
          {
            "key": "dividir_encantamento",
            "level": 10
          },
          {
            "key": "alterar_memorias",
            "level": 14
          }
        ]
      },
      {
        "key": "escola_de_evocacao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "evocacao_instruida",
            "level": 2
          },
          {
            "key": "esculpir_magias",
            "level": 2
          },
          {
            "key": "truque_potente",
            "level": 6
          },
          {
            "key": "evocacao_potencializada",
            "level": 10
          },
          {
            "key": "sobrecarga",
            "level": 14
          }
        ]
      },
      {
        "key": "escola_de_ilusao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "ilusao_instruida",
            "level": 2
          },
          {
            "key": "ilusao_menor_aprimorada",
            "level": 2
          },
          {
            "key": "ilusoes_moldaveis",
            "level": 6
          },
          {
            "key": "eu_ilusorio",
            "level": 10
          },
          {
            "key": "realidade_ilusoria",
            "level": 14
          }
        ]
      },
      {
        "key": "escola_de_necromancia",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "necromancia_instruida",
            "level": 2
          },
          {
            "key": "colheita_sinistra",
            "level": 2
          },
          {
            "key": "escravos_mortos_vivos",
            "level": 6
          },
          {
            "key": "acostumado_a_morte_vida",
            "level": 10
          },
          {
            "key": "comandar_mortos_vivos",
            "level": 14
          }
        ]
      },
      {
        "key": "escola_de_transmutacao",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "transmutacao_instruida",
            "level": 2
          },
          {
            "key": "alquimia_menor",
            "level": 2
          },
          {
            "key": "pedra_de_transmutador",
            "level": 6
          },
          {
            "key": "metamorfo",
            "level": 10
          },
          {
            "key": "mestre_transmutador",
            "level": 14
          }
        ]
      }
    ]
  },
  {
    "key": "monge",
    "hitDie": 8,
    "primaryAbilities": [
      "dex",
      "wis"
    ],
    "savingThrows": [
      "str",
      "dex"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "acrobatics",
        "athletics",
        "stealth",
        "history",
        "insight",
        "religion"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "features": [
      {
        "key": "defesa_sem_armadura",
        "level": 1
      },
      {
        "key": "artes_marciais",
        "level": 1
      },
      {
        "key": "chi",
        "level": 2
      },
      {
        "key": "movimento_sem_armadura",
        "level": 2
      },
      {
        "key": "tradicao_monastica",
        "level": 3
      },
      {
        "key": "defletir_projeteis",
        "level": 3
      },
      {
        "key": "queda_lenta",
        "level": 4
      },
      {
        "key": "ataque_extra",
        "level": 5
      },
      {
        "key": "ataque_atordoante",
        "level": 5
      },
      {
        "key": "golpes_de_chi",
        "level": 6
      },
      {
        "key": "evasao",
        "level": 7
      },
      {
        "key": "mente_tranquila",
        "level": 7
      },
      {
        "key": "pureza_corporal",
        "level": 10
      },
      {
        "key": "idiomas_do_sol_e_da_lua",
        "level": 13
      },
      {
        "key": "alma_de_diamante",
        "level": 14
      },
      {
        "key": "corpo_atemporal",
        "level": 15
      },
      {
        "key": "corpo_vazio",
        "level": 18
      },
      {
        "key": "auto_aperfeicoamento",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [
      {
        "key": "disciplinas_elementais",
        "options": [
          {
            "key": "cavalgar_o_vento",
            "levelMin": 11
          },
          {
            "key": "chamas_da_fenix",
            "levelMin": 11
          },
          {
            "key": "chicote_de_agua",
            "levelMin": null
          },
          {
            "key": "defesa_eterna_da_montanha",
            "levelMin": 17
          },
          {
            "key": "golpe_de_varredura_cauterizante",
            "levelMin": null
          },
          {
            "key": "gongo_do_pico",
            "levelMin": 6
          },
          {
            "key": "investida_dos_espiritos_da_ventania",
            "levelMin": null
          },
          {
            "key": "moldar_o_rio_corrente",
            "levelMin": null
          },
          {
            "key": "onda_de_pedras_rolantes",
            "levelMin": 17
          },
          {
            "key": "postura_da_neblina",
            "levelMin": 11
          },
          {
            "key": "presas_da_serpente_de_fogo",
            "levelMin": null
          },
          {
            "key": "punho_do_ar_continuo",
            "levelMin": null
          },
          {
            "key": "punho_dos_quatro_trovoes",
            "levelMin": null
          },
          {
            "key": "rio_de_chamas_famintas",
            "levelMin": 17
          },
          {
            "key": "serragem_do_vento_do_norte",
            "levelMin": 6
          },
          {
            "key": "sintonia_elemental",
            "levelMin": null
          },
          {
            "key": "sopro_do_inverno",
            "levelMin": 17
          }
        ]
      }
    ],
    "subclasses": [
      {
        "key": "caminho_da_mao_aberta",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "tecnica_da_mao_aberta",
            "level": 3
          },
          {
            "key": "integridade_corporal",
            "level": 6
          },
          {
            "key": "tranquilidade",
            "level": 11
          },
          {
            "key": "palma_vibrante",
            "level": 17
          }
        ]
      },
      {
        "key": "caminho_da_sombra",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "artes_sombrias",
            "level": 3
          },
          {
            "key": "passo_das_sombras",
            "level": 6
          },
          {
            "key": "manto_de_sombras",
            "level": 11
          },
          {
            "key": "oportunista",
            "level": 17
          }
        ]
      },
      {
        "key": "caminho_dos_quatro_elementos",
        "hasSpellcasting": false,
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "discipulo_dos_elementos",
            "level": 3
          }
        ]
      }
    ]
  },
  {
    "key": "paladino",
    "hitDie": 10,
    "primaryAbilities": [
      "str",
      "cha"
    ],
    "savingThrows": [
      "wis",
      "cha"
    ],
    "skillChoices": {
      "count": 2,
      "options": [
        "athletics",
        "intimidation",
        "insight",
        "medicine",
        "persuasion",
        "religion"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "features": [
      {
        "key": "sentido_divino",
        "level": 1
      },
      {
        "key": "cura_pelas_maos",
        "level": 1
      },
      {
        "key": "estilo_de_luta",
        "level": 2
      },
      {
        "key": "conjuracao",
        "level": 2
      },
      {
        "key": "destruicao_divina",
        "level": 2
      },
      {
        "key": "saude_divina",
        "level": 3
      },
      {
        "key": "juramento_sagrado",
        "level": 3
      },
      {
        "key": "ataque_extra",
        "level": 5
      },
      {
        "key": "aura_de_protecao",
        "level": 6
      },
      {
        "key": "aura_de_coragem",
        "level": 10
      },
      {
        "key": "destruicao_divina_aprimorada",
        "level": 11
      },
      {
        "key": "toque_purificador",
        "level": 14
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [
      {
        "key": "estilos_de_luta",
        "options": [
          {
            "key": "combate_com_armas_grandes",
            "levelMin": null
          },
          {
            "key": "defesa",
            "levelMin": null
          },
          {
            "key": "duelismo",
            "levelMin": null
          },
          {
            "key": "protecao",
            "levelMin": null
          }
        ]
      }
    ],
    "subclasses": [
      {
        "key": "juramento_de_devocao",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "cha",
          "grantedAtLevel": 2,
          "cantripsKnown": 0,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "preparedFromFull",
          "spellListClassKey": "paladino",
          "restrictedSchools": []
        },
        "grantedSpellsByLevel": {
          "3": [
            "protecao_contra_o_bem_e_mal",
            "santuario"
          ],
          "5": [
            "restauracao_menor",
            "zona_da_verdade"
          ],
          "9": [
            "sinal_de_esperanca",
            "dissipar_magia"
          ],
          "13": [
            "movimentacao_livre",
            "guardiao_da_fe"
          ],
          "17": [
            "comunhao",
            "coluna_de_chamas"
          ]
        },
        "features": [
          {
            "key": "canalizar_divindade_arma_sagrada",
            "level": 3
          },
          {
            "key": "canalizar_divindade_expulsar_o_profano",
            "level": 3
          },
          {
            "key": "aura_de_devocao",
            "level": 7
          },
          {
            "key": "pureza_de_espirito",
            "level": 15
          },
          {
            "key": "halo_sagrado",
            "level": 20
          }
        ]
      },
      {
        "key": "juramento_dos_ancioes",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "cha",
          "grantedAtLevel": 2,
          "cantripsKnown": 0,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "preparedFromFull",
          "spellListClassKey": "paladino",
          "restrictedSchools": []
        },
        "grantedSpellsByLevel": {
          "3": [
            "golpe_constritor",
            "falar_com_animais"
          ],
          "5": [
            "raio_lunar",
            "passo_nebuloso"
          ],
          "9": [
            "ampliar_plantas",
            "protecao_contra_energia"
          ],
          "13": [
            "tempestade_de_gelo",
            "pele_de_pedra"
          ],
          "17": [
            "comunhao_com_a_natureza",
            "caminhar_em_arvores"
          ]
        },
        "features": [
          {
            "key": "canalizar_divindade_furia_da_natureza",
            "level": 3
          },
          {
            "key": "canalizar_divindade_expulsar_os_infieis",
            "level": 3
          },
          {
            "key": "aura_de_vigilancia",
            "level": 7
          },
          {
            "key": "sentinela_imortal",
            "level": 15
          },
          {
            "key": "campeao_dos_ancioes",
            "level": 20
          }
        ]
      },
      {
        "key": "juramento_de_vinganca",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "cha",
          "grantedAtLevel": 2,
          "cantripsKnown": 0,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "preparedFromFull",
          "spellListClassKey": "paladino",
          "restrictedSchools": []
        },
        "grantedSpellsByLevel": {
          "3": [
            "perdicao",
            "marca_do_cacador"
          ],
          "5": [
            "imobilizar_pessoa",
            "passo_nebuloso"
          ],
          "9": [
            "velocidade",
            "protecao_contra_energia"
          ],
          "13": [
            "banimento",
            "porta_dimensional"
          ],
          "17": [
            "imobilizar_monstro",
            "videncia"
          ]
        },
        "features": [
          {
            "key": "canalizar_divindade_abjurar_inimigo",
            "level": 3
          },
          {
            "key": "canalizar_divindade_voto_de_inimizade",
            "level": 3
          },
          {
            "key": "vingador_implacavel",
            "level": 7
          },
          {
            "key": "alma_de_vinganca",
            "level": 15
          },
          {
            "key": "anjo_vingador",
            "level": 20
          }
        ]
      }
    ]
  },
  {
    "key": "patrulheiro",
    "hitDie": 10,
    "primaryAbilities": [
      "dex",
      "wis"
    ],
    "savingThrows": [
      "str",
      "dex"
    ],
    "skillChoices": {
      "count": 3,
      "options": [
        "animalHandling",
        "athletics",
        "stealth",
        "insight",
        "investigation",
        "nature",
        "perception",
        "survival"
      ]
    },
    "startingEquipment": [
      {
        "key": "group1",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group2",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group3",
        "optionKeys": [
          "a",
          "b"
        ]
      },
      {
        "key": "group4",
        "optionKeys": [
          "a"
        ]
      }
    ],
    "features": [
      {
        "key": "inimigo_favorito",
        "level": 1
      },
      {
        "key": "explorador_natural",
        "level": 1
      },
      {
        "key": "estilo_de_luta",
        "level": 2
      },
      {
        "key": "conjuracao",
        "level": 2
      },
      {
        "key": "conclave_de_patrulheiro",
        "level": 3
      },
      {
        "key": "consciencia_primitiva",
        "level": 3
      },
      {
        "key": "inimigo_favorito_maior",
        "level": 6
      },
      {
        "key": "pes_rapidos",
        "level": 8
      },
      {
        "key": "mimetismo",
        "level": 10
      },
      {
        "key": "desaparecer",
        "level": 14
      },
      {
        "key": "sentidos_selvagens",
        "level": 18
      },
      {
        "key": "matador_de_inimigos",
        "level": 20
      },
      {
        "key": "incremento_no_valor_de_habilidade",
        "level": 4
      },
      {
        "key": "incremento_no_valor_de_habilidade_8",
        "level": 8
      },
      {
        "key": "incremento_no_valor_de_habilidade_12",
        "level": 12
      },
      {
        "key": "incremento_no_valor_de_habilidade_16",
        "level": 16
      },
      {
        "key": "incremento_no_valor_de_habilidade_19",
        "level": 19
      }
    ],
    "exclusiveResources": [
      {
        "key": "estilos_de_luta",
        "options": [
          {
            "key": "arquearia",
            "levelMin": null
          },
          {
            "key": "combate_com_duas_armas",
            "levelMin": null
          },
          {
            "key": "defesa",
            "levelMin": null
          },
          {
            "key": "duelismo",
            "levelMin": null
          }
        ]
      }
    ],
    "subclasses": [
      {
        "key": "conclave_da_besta",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "wis",
          "grantedAtLevel": 2,
          "cantripsKnown": 0,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "known",
          "spellsKnownOrPreparedCount": 2,
          "spellListClassKey": "patrulheiro",
          "restrictedSchools": []
        },
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "companheiro_animal",
            "level": 3
          },
          {
            "key": "vinculo_com_o_companheiro",
            "level": 3
          },
          {
            "key": "ataque_coordenado",
            "level": 5
          },
          {
            "key": "defesa_da_besta",
            "level": 7
          },
          {
            "key": "tempestade_de_garras_e_presas",
            "level": 11
          },
          {
            "key": "defesa_da_besta_superior",
            "level": 15
          }
        ]
      },
      {
        "key": "conclave_do_cacador",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "wis",
          "grantedAtLevel": 2,
          "cantripsKnown": 0,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "known",
          "spellsKnownOrPreparedCount": 2,
          "spellListClassKey": "patrulheiro",
          "restrictedSchools": []
        },
        "grantedSpellsByLevel": {},
        "features": [
          {
            "key": "presa_do_cacador",
            "level": 3
          },
          {
            "key": "ataque_extra",
            "level": 5
          },
          {
            "key": "taticas_defensivas",
            "level": 7
          },
          {
            "key": "ataque_multiplo",
            "level": 11
          },
          {
            "key": "defesa_de_cacador_superior",
            "level": 15
          }
        ]
      },
      {
        "key": "conclave_do_rastreador_subterraneo",
        "hasSpellcasting": true,
        "spellcasting": {
          "ability": "wis",
          "grantedAtLevel": 2,
          "cantripsKnown": 0,
          "spellSlotsLevel1": 2,
          "spellSelectionMode": "known",
          "spellsKnownOrPreparedCount": 2,
          "spellListClassKey": "patrulheiro",
          "restrictedSchools": []
        },
        "grantedSpellsByLevel": {
          "3": [
            "disfarcar_se"
          ],
          "5": [
            "truque_de_corda"
          ],
          "9": [
            "glifo_de_vigilancia"
          ],
          "13": [
            "invisibilidade_maior"
          ],
          "17": [
            "similaridade"
          ]
        },
        "features": [
          {
            "key": "batedor_do_subterraneo",
            "level": 3
          },
          {
            "key": "magia_do_rastreador_subterraneo",
            "level": 3
          },
          {
            "key": "ataque_extra",
            "level": 5
          },
          {
            "key": "mente_de_aco",
            "level": 7
          },
          {
            "key": "rajada_do_rastreador",
            "level": 11
          },
          {
            "key": "esquiva_do_rastreador",
            "level": 15
          }
        ]
      }
    ]
  }
]
