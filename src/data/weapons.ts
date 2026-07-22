// Auto-generated from json-classes/ by scripts/generate-srd-data.mjs — do not hand-edit.
import type { WeaponDefinition } from '../types/character'

export const WEAPONS: WeaponDefinition[] = [
  {
    "key": "adaga",
    "category": "simpleMelee",
    "cost": {
      "value": 2,
      "coin": "po"
    },
    "damage": {
      "dice": "1d4",
      "type": "piercing"
    },
    "weightKg": 0.5,
    "properties": [
      {
        "key": "finesse"
      },
      {
        "key": "light"
      },
      {
        "key": "thrown",
        "detail": "6/18"
      }
    ]
  },
  {
    "key": "azagaia",
    "category": "simpleMelee",
    "cost": {
      "value": 5,
      "coin": "pp"
    },
    "damage": {
      "dice": "1d6",
      "type": "piercing"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "thrown",
        "detail": "9/36"
      }
    ]
  },
  {
    "key": "bordao",
    "category": "simpleMelee",
    "cost": {
      "value": 2,
      "coin": "pp"
    },
    "damage": {
      "dice": "1d6",
      "type": "bludgeoning"
    },
    "weightKg": 2,
    "properties": [
      {
        "key": "versatile",
        "detail": "1d8"
      }
    ]
  },
  {
    "key": "clava_grande",
    "category": "simpleMelee",
    "cost": {
      "value": 2,
      "coin": "pp"
    },
    "damage": {
      "dice": "1d8",
      "type": "bludgeoning"
    },
    "weightKg": 5,
    "properties": [
      {
        "key": "heavy"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "foice_curta",
    "category": "simpleMelee",
    "cost": {
      "value": 1,
      "coin": "po"
    },
    "damage": {
      "dice": "1d4",
      "type": "slashing"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "light"
      }
    ]
  },
  {
    "key": "lanca",
    "category": "simpleMelee",
    "cost": {
      "value": 1,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "piercing"
    },
    "weightKg": 1.5,
    "properties": [
      {
        "key": "thrown",
        "detail": "6/18"
      },
      {
        "key": "versatile",
        "detail": "1d8"
      }
    ]
  },
  {
    "key": "maca",
    "category": "simpleMelee",
    "cost": {
      "value": 5,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "bludgeoning"
    },
    "weightKg": 2,
    "properties": []
  },
  {
    "key": "machadinha",
    "category": "simpleMelee",
    "cost": {
      "value": 5,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "slashing"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "light"
      },
      {
        "key": "thrown",
        "detail": "6/18"
      }
    ]
  },
  {
    "key": "martelo_leve",
    "category": "simpleMelee",
    "cost": {
      "value": 2,
      "coin": "po"
    },
    "damage": {
      "dice": "1d4",
      "type": "bludgeoning"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "light"
      },
      {
        "key": "thrown",
        "detail": "6/18"
      }
    ]
  },
  {
    "key": "porrete",
    "category": "simpleMelee",
    "cost": {
      "value": 1,
      "coin": "pp"
    },
    "damage": {
      "dice": "1d4",
      "type": "bludgeoning"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "light"
      }
    ]
  },
  {
    "key": "arco_curto",
    "category": "simpleRanged",
    "cost": {
      "value": 25,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "piercing"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "ammunition",
        "detail": "24/96"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "besta_leve",
    "category": "simpleRanged",
    "cost": {
      "value": 25,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "piercing"
    },
    "weightKg": 2.5,
    "properties": [
      {
        "key": "ammunition",
        "detail": "24/96"
      },
      {
        "key": "reload"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "dardo",
    "category": "simpleRanged",
    "cost": {
      "value": 5,
      "coin": "pc"
    },
    "damage": {
      "dice": "1d4",
      "type": "piercing"
    },
    "weightKg": 0.1,
    "properties": [
      {
        "key": "finesse"
      },
      {
        "key": "thrown",
        "detail": "6/18"
      }
    ]
  },
  {
    "key": "funda",
    "category": "simpleRanged",
    "cost": {
      "value": 1,
      "coin": "pp"
    },
    "damage": {
      "dice": "1d4",
      "type": "bludgeoning"
    },
    "weightKg": 0,
    "properties": [
      {
        "key": "ammunition",
        "detail": "9/36"
      }
    ]
  },
  {
    "key": "alabarda",
    "category": "martialMelee",
    "cost": {
      "value": 20,
      "coin": "po"
    },
    "damage": {
      "dice": "1d10",
      "type": "slashing"
    },
    "weightKg": 3,
    "properties": [
      {
        "key": "heavy"
      },
      {
        "key": "reach"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "cimitarra",
    "category": "martialMelee",
    "cost": {
      "value": 25,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "slashing"
    },
    "weightKg": 1.5,
    "properties": [
      {
        "key": "finesse"
      },
      {
        "key": "light"
      }
    ]
  },
  {
    "key": "chicote",
    "category": "martialMelee",
    "cost": {
      "value": 2,
      "coin": "po"
    },
    "damage": {
      "dice": "1d4",
      "type": "slashing"
    },
    "weightKg": 1.5,
    "properties": [
      {
        "key": "finesse"
      },
      {
        "key": "reach"
      }
    ]
  },
  {
    "key": "espada_curta",
    "category": "martialMelee",
    "cost": {
      "value": 10,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "piercing"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "finesse"
      },
      {
        "key": "light"
      }
    ]
  },
  {
    "key": "espada_grande",
    "category": "martialMelee",
    "cost": {
      "value": 50,
      "coin": "po"
    },
    "damage": {
      "dice": "2d6",
      "type": "slashing"
    },
    "weightKg": 3,
    "properties": [
      {
        "key": "heavy"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "espada_longa",
    "category": "martialMelee",
    "cost": {
      "value": 15,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "slashing"
    },
    "weightKg": 1.5,
    "properties": [
      {
        "key": "versatile",
        "detail": "1d10"
      }
    ]
  },
  {
    "key": "glaive",
    "category": "martialMelee",
    "cost": {
      "value": 20,
      "coin": "po"
    },
    "damage": {
      "dice": "1d10",
      "type": "slashing"
    },
    "weightKg": 3,
    "properties": [
      {
        "key": "heavy"
      },
      {
        "key": "reach"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "lanca_de_montaria",
    "category": "martialMelee",
    "cost": {
      "value": 10,
      "coin": "po"
    },
    "damage": {
      "dice": "1d12",
      "type": "piercing"
    },
    "weightKg": 3,
    "properties": [
      {
        "key": "reach"
      },
      {
        "key": "special"
      }
    ]
  },
  {
    "key": "lanca_longa",
    "category": "martialMelee",
    "cost": {
      "value": 5,
      "coin": "po"
    },
    "damage": {
      "dice": "1d10",
      "type": "piercing"
    },
    "weightKg": 4,
    "properties": [
      {
        "key": "heavy"
      },
      {
        "key": "reach"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "maca_estrela",
    "category": "martialMelee",
    "cost": {
      "value": 15,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "piercing"
    },
    "weightKg": 2,
    "properties": []
  },
  {
    "key": "machado_grande",
    "category": "martialMelee",
    "cost": {
      "value": 30,
      "coin": "po"
    },
    "damage": {
      "dice": "1d12",
      "type": "slashing"
    },
    "weightKg": 3.5,
    "properties": [
      {
        "key": "heavy"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "machado_de_batalha",
    "category": "martialMelee",
    "cost": {
      "value": 10,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "slashing"
    },
    "weightKg": 2,
    "properties": [
      {
        "key": "versatile",
        "detail": "1d10"
      }
    ]
  },
  {
    "key": "malho",
    "category": "martialMelee",
    "cost": {
      "value": 10,
      "coin": "po"
    },
    "damage": {
      "dice": "2d6",
      "type": "bludgeoning"
    },
    "weightKg": 5,
    "properties": [
      {
        "key": "heavy"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "mangual",
    "category": "martialMelee",
    "cost": {
      "value": 10,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "bludgeoning"
    },
    "weightKg": 1,
    "properties": []
  },
  {
    "key": "martelo_de_guerra",
    "category": "martialMelee",
    "cost": {
      "value": 15,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "bludgeoning"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "versatile",
        "detail": "1d10"
      }
    ]
  },
  {
    "key": "picareta_de_guerra",
    "category": "martialMelee",
    "cost": {
      "value": 5,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "piercing"
    },
    "weightKg": 1,
    "properties": []
  },
  {
    "key": "rapieira",
    "category": "martialMelee",
    "cost": {
      "value": 25,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "piercing"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "finesse"
      }
    ]
  },
  {
    "key": "tridente",
    "category": "martialMelee",
    "cost": {
      "value": 5,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "piercing"
    },
    "weightKg": 2,
    "properties": [
      {
        "key": "thrown",
        "detail": "6/18"
      },
      {
        "key": "versatile",
        "detail": "1d8"
      }
    ]
  },
  {
    "key": "arco_longo",
    "category": "martialRanged",
    "cost": {
      "value": 50,
      "coin": "po"
    },
    "damage": {
      "dice": "1d8",
      "type": "piercing"
    },
    "weightKg": 1,
    "properties": [
      {
        "key": "ammunition",
        "detail": "45/180"
      },
      {
        "key": "heavy"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "besta_de_mao",
    "category": "martialRanged",
    "cost": {
      "value": 75,
      "coin": "po"
    },
    "damage": {
      "dice": "1d6",
      "type": "piercing"
    },
    "weightKg": 1.5,
    "properties": [
      {
        "key": "ammunition",
        "detail": "9/36"
      },
      {
        "key": "light"
      },
      {
        "key": "reload"
      }
    ]
  },
  {
    "key": "besta_pesada",
    "category": "martialRanged",
    "cost": {
      "value": 50,
      "coin": "po"
    },
    "damage": {
      "dice": "1d10",
      "type": "piercing"
    },
    "weightKg": 4.5,
    "properties": [
      {
        "key": "ammunition",
        "detail": "30/120"
      },
      {
        "key": "heavy"
      },
      {
        "key": "reload"
      },
      {
        "key": "twoHanded"
      }
    ]
  },
  {
    "key": "rede",
    "category": "martialRanged",
    "cost": {
      "value": 1,
      "coin": "po"
    },
    "damage": null,
    "weightKg": 1.5,
    "properties": [
      {
        "key": "special"
      },
      {
        "key": "thrown",
        "detail": "1,5/4,5"
      }
    ]
  },
  {
    "key": "zarabatana",
    "category": "martialRanged",
    "cost": {
      "value": 10,
      "coin": "po"
    },
    "damage": {
      "dice": "1",
      "type": "piercing"
    },
    "weightKg": 0.5,
    "properties": [
      {
        "key": "ammunition",
        "detail": "7,5/30"
      },
      {
        "key": "reload"
      }
    ]
  }
]
