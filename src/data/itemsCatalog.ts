// Complete FFXIII-2 Item, Weapon, Accessory, Material, Component, Key Item, Adornment & Shop Encyclopedia
// Cross-checked against Gamer Corner FFXIII-2 tables, Final Fantasy Wiki API tables, Krystal109 GameFAQs inventory, and JP Kouryakutsushin tables.

export type ItemAvailability = 'all' | 'included-dlc' | 'console-dlc' | 'xbox-exclusive' | 'jp-promo';

export interface ShopOfferEntry {
  category: string;
  triggerEra: string;
  exclusiveEra?: string;
}

export interface EnemyDropLink {
  enemyId: string;
  enemyName: string;
  slot: 'Common' | 'Rare';
  rate?: string;
}

export interface Ff132WeaponEntry {
  id: string;
  name: string;
  character: string;
  strength: string;
  magic: string;
  passiveAbility: string;
  bonusAbility: string;
  price: string;
  components: string;
  sellValue: string;
  availability: ItemAvailability;
  shopOffers?: ShopOfferEntry[];
  droppedBy?: EnemyDropLink[];
  note?: string;
}

export interface Ff132AccessoryEntry {
  id: string;
  name: string;
  equipCost: string;
  passiveAbilities: string[];
  bonusAbility: string;
  price: string;
  components: string;
  sellValue: string;
  availability: ItemAvailability;
  shopOffers?: ShopOfferEntry[];
  droppedBy?: EnemyDropLink[];
  note?: string;
}

export interface Ff132ItemEntry {
  id: string;
  name: string;
  type: string;
  price: string;
  sellValue: string;
  effect?: string;
  removedStatus?: string;
  grantedStatus?: string;
  availability: ItemAvailability;
  shopOffers?: ShopOfferEntry[];
  droppedBy?: EnemyDropLink[];
  note?: string;
}

export const FF132_WEAPONS: Ff132WeaponEntry[] = [
  {
    "id": "wpn-starseeker-001",
    "name": "Starseeker",
    "character": "Serah",
    "strength": "4",
    "magic": "4",
    "passiveAbility": "—",
    "bonusAbility": "High HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "0",
    "availability": "all",
    "note": "Serah’s starting weapon."
  },
  {
    "id": "wpn-meteorblaze-002",
    "name": "Meteorblaze",
    "character": "Serah",
    "strength": "13",
    "magic": "16",
    "passiveAbility": "—",
    "bonusAbility": "Buff: Duration",
    "price": "960 gil",
    "components": "",
    "sellValue": "480 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "wpn-lunar-stinger-003",
    "name": "Lunar Stinger",
    "character": "Serah",
    "strength": "23",
    "magic": "34",
    "passiveAbility": "—",
    "bonusAbility": "Siphon Damage",
    "price": "2,000 gil",
    "components": "",
    "sellValue": "1,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "wpn-raging-arc-004",
    "name": "Raging Arc",
    "character": "Serah",
    "strength": "45",
    "magic": "63",
    "passiveAbility": "—",
    "bonusAbility": "Improved Raise",
    "price": "4,500 gil",
    "components": "",
    "sellValue": "2,250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "wpn-izanami-005",
    "name": "Izanami",
    "character": "Serah",
    "strength": "88",
    "magic": "110",
    "passiveAbility": "—",
    "bonusAbility": "High HP: Power Surge",
    "price": "12,000 gil",
    "components": "",
    "sellValue": "6,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "wpn-amazon-bow-006",
    "name": "Amazon Bow",
    "character": "Serah",
    "strength": "15",
    "magic": "20",
    "passiveAbility": "Chain Bonus Lv. 1",
    "bonusAbility": "Vampiric Strike",
    "price": "780 gil",
    "components": "Shattered Bone x2",
    "sellValue": "390 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "wpn-fellowship-arc-007",
    "name": "Fellowship Arc",
    "character": "Serah",
    "strength": "26",
    "magic": "40",
    "passiveAbility": "Chain Bonus Lv. 2",
    "bonusAbility": "Damage Wall",
    "price": "1,520 gil",
    "components": "Begrimed Claw x3, Abominable Wing",
    "sellValue": "760 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "wpn-trollspike-008",
    "name": "Trollspike",
    "character": "Serah",
    "strength": "35",
    "magic": "54",
    "passiveAbility": "Chain Bonus Lv. 3",
    "bonusAbility": "Improved Cure",
    "price": "2,280 gil",
    "components": "Mutant Extract x3",
    "sellValue": "1,140 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "A Dying World -700 AF-"
      }
    ]
  },
  {
    "id": "wpn-fatal-barb-009",
    "name": "Fatal Barb",
    "character": "Serah",
    "strength": "54",
    "magic": "76",
    "passiveAbility": "Chain Bonus Lv. 4",
    "bonusAbility": "Vampiric Strike",
    "price": "5,200 gil",
    "components": "Spined Horn x3, Superconductor x2",
    "sellValue": "2,600 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "wpn-gandiva-010",
    "name": "Gandiva",
    "character": "Serah",
    "strength": "72",
    "magic": "120",
    "passiveAbility": "Chain Bonus Lv. 5",
    "bonusAbility": "Siphon Damage",
    "price": "Not sold",
    "components": "",
    "sellValue": "25,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-103",
        "enemyName": "Ochu",
        "slot": "Rare",
        "rate": "5%"
      }
    ],
    "note": "Rare drop from Ochu (Archylte Steppe — Rainy)."
  },
  {
    "id": "wpn-faerie-s-bow-011",
    "name": "Faerie's Bow",
    "character": "Serah",
    "strength": "12",
    "magic": "15",
    "passiveAbility": "ATB Rate: +25%",
    "bonusAbility": "Buff Duration",
    "price": "780 gil",
    "components": "Moistened Scale x2",
    "sellValue": "390 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "wpn-rune-feather-012",
    "name": "Rune Feather",
    "character": "Serah",
    "strength": "23",
    "magic": "32",
    "passiveAbility": "ATB Rate: +30%",
    "bonusAbility": "Strength + Magic",
    "price": "1,520 gil",
    "components": "Abominable Wing, Tear of Woe x3",
    "sellValue": "760 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "wpn-angel-s-bow-013",
    "name": "Angel's Bow",
    "character": "Serah",
    "strength": "26",
    "magic": "40",
    "passiveAbility": "ATB Rate: +35%",
    "bonusAbility": "Low HP: Power Surge",
    "price": "2,280 gil",
    "components": "Segmented Carapace x3",
    "sellValue": "1,140 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "A Dying World -700 AF-"
      }
    ]
  },
  {
    "id": "wpn-eurytos-s-bow-014",
    "name": "Eurytos's Bow",
    "character": "Serah",
    "strength": "40",
    "magic": "60",
    "passiveAbility": "ATB Rate: +40%",
    "bonusAbility": "Buff: Duration",
    "price": "5,200 gil",
    "components": "Starblossom Seed x2, Superconductor x2",
    "sellValue": "2,600 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "wpn-indrajit-015",
    "name": "Indrajit",
    "character": "Serah",
    "strength": "64",
    "magic": "80",
    "passiveAbility": "ATB Rate: +50%",
    "bonusAbility": "Buff Duration",
    "price": "Not sold",
    "components": "",
    "sellValue": "25,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-158",
        "enemyName": "Immortal",
        "slot": "Common",
        "rate": "10%"
      }
    ],
    "note": "Common drop from Immortal (Archylte Steppe — Cloudy)."
  },
  {
    "id": "wpn-butterfly-bow-016",
    "name": "Butterfly Bow",
    "character": "Serah",
    "strength": "40",
    "magic": "40",
    "passiveAbility": "Attack: ATB Charge II",
    "bonusAbility": "Buff: Duration",
    "price": "Not sold",
    "components": "",
    "sellValue": "1,000 gil",
    "availability": "all",
    "note": "Treasure sphere in Bresha Ruins 005 AF."
  },
  {
    "id": "wpn-wild-chorus-017",
    "name": "Wild Chorus",
    "character": "Serah",
    "strength": "1",
    "magic": "1",
    "passiveAbility": "Strength: +35%",
    "bonusAbility": "High HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "2,000 gil",
    "availability": "all",
    "note": "Treasure sphere in Sunleth Waterscape 300 AF."
  },
  {
    "id": "wpn-chrysalis-arc-018",
    "name": "Chrysalis Arc",
    "character": "Serah",
    "strength": "50",
    "magic": "50",
    "passiveAbility": "Quick Stagger",
    "bonusAbility": "Improved Raise",
    "price": "Not sold",
    "components": "",
    "sellValue": "3,000 gil",
    "availability": "all",
    "note": "Treasure sphere in Academia 4XX AF."
  },
  {
    "id": "wpn-nagaraja-019",
    "name": "Nagaraja",
    "character": "Serah",
    "strength": "1",
    "magic": "1",
    "passiveAbility": "Mana Link",
    "bonusAbility": "Low HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "note": "First-place prize in the Kalavinka Classic chocobo race (Serendipity)."
  },
  {
    "id": "wpn-sagittarius-020",
    "name": "Sagittarius",
    "character": "Serah",
    "strength": "115",
    "magic": "160",
    "passiveAbility": "ATB Gauge: +1",
    "bonusAbility": "Improved Cure",
    "price": "80,000 gil",
    "components": "Phoenix Blood, Trapezohedron x2, Izanami",
    "sellValue": "40,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Valhalla -Year Unknown-"
      }
    ],
    "note": "Unlocks globally at Chocolina on clear data (80,000 gil + Izanami + 2× Trapezohedron + 1× Phoenix Blood)."
  },
  {
    "id": "wpn-arcus-chronica-021",
    "name": "Arcus Chronica",
    "character": "Serah",
    "strength": "140",
    "magic": "200",
    "passiveAbility": "—",
    "bonusAbility": "Improved Stagger",
    "price": "150,000 gil",
    "components": "Adamantite x2, Gandiva, Indrajit",
    "sellValue": "75,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Valhalla -Year Unknown-"
      }
    ],
    "note": "Unlocks globally at Chocolina on clear data (150,000 gil + Grasitha + Indrajit + 2× Adamantite)."
  },
  {
    "id": "wpn-odinbolt-022",
    "name": "Odinbolt",
    "character": "Serah",
    "strength": "40 → 220 (scales w/ Fragments)",
    "magic": "40 → 220 (scales w/ Fragments)",
    "passiveAbility": "Fragment Energy",
    "bonusAbility": "Debuff: Duration",
    "price": "Free choice / 1,000 coins",
    "components": "",
    "sellValue": "0",
    "availability": "all",
    "note": "Bring Chaos Crystal to Hope in Academia 4XX AF to choose Odinbolt or Odinblade free; the unchosen weapon unlocks at Serendipity Prize Exchange for 1,000 coins (750 with Bargain Hunter). Stats scale from 40/40 up to 220/220 at 160/160 Fragments."
  },
  {
    "id": "wpn-seraphic-wing-023",
    "name": "Seraphic Wing",
    "character": "Serah",
    "strength": "25",
    "magic": "25",
    "passiveAbility": "Vampiric Strike: 3%",
    "bonusAbility": "Improved Raise",
    "price": "400 gil",
    "components": "",
    "sellValue": "200 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-seraphic-wing-024",
    "name": "Seraphic Wing: Σ",
    "character": "Serah",
    "strength": "37",
    "magic": "37",
    "passiveAbility": "Vampiric Strike: 3%",
    "bonusAbility": "Improved Raise",
    "price": "640 gil",
    "components": "Pot Shard, Seraphic Wing",
    "sellValue": "320 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-seraphic-wing-025",
    "name": "Seraphic Wing: Ω",
    "character": "Serah",
    "strength": "55",
    "magic": "55",
    "passiveAbility": "Vampiric Strike: 3%",
    "bonusAbility": "Improved Raise",
    "price": "1,200 gil",
    "components": "Transparent Ooze, Seraphic Wing: Σ",
    "sellValue": "600 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-seraphic-wing-026",
    "name": "Seraphic Wing: ∞",
    "character": "Serah",
    "strength": "85",
    "magic": "85",
    "passiveAbility": "Vampiric Strike: 3%",
    "bonusAbility": "Improved Raise",
    "price": "3,800 gil",
    "components": "Fractal Pot, Seraphic Wing: Ω",
    "sellValue": "1,900 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-genji-bow-027",
    "name": "Genji Bow",
    "character": "Serah",
    "strength": "22",
    "magic": "18",
    "passiveAbility": "ATB Rate: +25%",
    "bonusAbility": "Strength + Magic",
    "price": "400 gil",
    "components": "",
    "sellValue": "200 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-genji-bow-kiku-028",
    "name": "Genji Bow: Kiku",
    "character": "Serah",
    "strength": "40",
    "magic": "25",
    "passiveAbility": "ATB Rate: +30%",
    "bonusAbility": "Strength + Magic",
    "price": "1,200 gil",
    "components": "Iron Shell x2, Genji Bow",
    "sellValue": "600 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-genji-bow-sakura-029",
    "name": "Genji Bow: Sakura",
    "character": "Serah",
    "strength": "50",
    "magic": "30",
    "passiveAbility": "ATB Rate: +35%",
    "bonusAbility": "Strength + Magic",
    "price": "1,800 gil",
    "components": "Mutant Extract, Genji Bow: Kiku",
    "sellValue": "900 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-true-genji-bow-030",
    "name": "True Genji Bow",
    "character": "Serah",
    "strength": "70",
    "magic": "35",
    "passiveAbility": "ATB Rate: +40%",
    "bonusAbility": "Strength + Magic",
    "price": "3,800 gil",
    "components": "Starblossom Seed, Genji Bow: Sakura",
    "sellValue": "1,900 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-flame-fossil-031",
    "name": "Flame Fossil",
    "character": "Noel",
    "strength": "4",
    "magic": "4",
    "passiveAbility": "—",
    "bonusAbility": "High HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "0",
    "availability": "all",
    "note": "Noel’s starting weapon."
  },
  {
    "id": "wpn-howling-soul-032",
    "name": "Howling Soul",
    "character": "Noel",
    "strength": "16",
    "magic": "13",
    "passiveAbility": "—",
    "bonusAbility": "Siphon Damage",
    "price": "960 gil",
    "components": "",
    "sellValue": "480 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "wpn-volatile-spark-033",
    "name": "Volatile Spark",
    "character": "Noel",
    "strength": "34",
    "magic": "23",
    "passiveAbility": "—",
    "bonusAbility": "Buff: Duration",
    "price": "2,000 gil",
    "components": "",
    "sellValue": "1,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "wpn-blazing-spirit-034",
    "name": "Blazing Spirit",
    "character": "Noel",
    "strength": "63",
    "magic": "45",
    "passiveAbility": "—",
    "bonusAbility": "Improved Cure",
    "price": "4,500 gil",
    "components": "",
    "sellValue": "2,250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "wpn-vajradanda-035",
    "name": "Vajradanda",
    "character": "Noel",
    "strength": "110",
    "magic": "88",
    "passiveAbility": "—",
    "bonusAbility": "Improved Raise",
    "price": "12,000 gil",
    "components": "",
    "sellValue": "6,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "wpn-survivor-s-edge-036",
    "name": "Survivor's Edge",
    "character": "Noel",
    "strength": "20",
    "magic": "15",
    "passiveAbility": "Chain Bonus Lv. 1",
    "bonusAbility": "Vampiric Strike",
    "price": "780 gil",
    "components": "Shattered Bone x2",
    "sellValue": "390 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "wpn-avenger-s-edge-037",
    "name": "Avenger's Edge",
    "character": "Noel",
    "strength": "40",
    "magic": "26",
    "passiveAbility": "Chain Bonus Lv. 2",
    "bonusAbility": "Strength + Magic",
    "price": "1,520 gil",
    "components": "Begrimed Claw x3, Abominable Wing",
    "sellValue": "760 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "wpn-shellbreaker-038",
    "name": "Shellbreaker",
    "character": "Noel",
    "strength": "54",
    "magic": "35",
    "passiveAbility": "Chain Bonus Lv. 3",
    "bonusAbility": "Low HP: Power Surge",
    "price": "2,280 gil",
    "components": "Mutant Extract x3",
    "sellValue": "1,140 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "A Dying World -700 AF-"
      }
    ]
  },
  {
    "id": "wpn-fragarach-039",
    "name": "Fragarach",
    "character": "Noel",
    "strength": "76",
    "magic": "54",
    "passiveAbility": "Chain Bonus Lv. 4",
    "bonusAbility": "Siphon Damage",
    "price": "5,200 gil",
    "components": "Spined Horn x3, Superconductor x2",
    "sellValue": "2,600 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "wpn-grasitha-040",
    "name": "Grasitha",
    "character": "Noel",
    "strength": "120",
    "magic": "72",
    "passiveAbility": "Chain Bonus Lv. 5",
    "bonusAbility": "Vampiric Strike",
    "price": "Not sold",
    "components": "",
    "sellValue": "25,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-103",
        "enemyName": "Ochu",
        "slot": "Common",
        "rate": "10%"
      }
    ],
    "note": "Common drop from Ochu (Archylte Steppe — Rainy)."
  },
  {
    "id": "wpn-rune-tooth-041",
    "name": "Rune Tooth",
    "character": "Noel",
    "strength": "15",
    "magic": "12",
    "passiveAbility": "ATB Rate: +25%",
    "bonusAbility": "Buff Duration",
    "price": "780 gil",
    "components": "Moistened Scale x2",
    "sellValue": "390 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "wpn-sargatanas-042",
    "name": "Sargatanas",
    "character": "Noel",
    "strength": "32",
    "magic": "23",
    "passiveAbility": "ATB Rate: +30%",
    "bonusAbility": "Damage Wall",
    "price": "1,520 gil",
    "components": "Abominable Wing, Tear of Woe x3",
    "sellValue": "760 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "wpn-nomad-s-machete-043",
    "name": "Nomad's Machete",
    "character": "Noel",
    "strength": "40",
    "magic": "26",
    "passiveAbility": "ATB Rate: +35%",
    "bonusAbility": "Improved Raise",
    "price": "2,280 gil",
    "components": "Segmented Carapace x3",
    "sellValue": "1,140 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "A Dying World -700 AF-"
      }
    ]
  },
  {
    "id": "wpn-orochi-044",
    "name": "Orochi",
    "character": "Noel",
    "strength": "60",
    "magic": "40",
    "passiveAbility": "ATB Rate: +40%",
    "bonusAbility": "Buff Duration",
    "price": "5,200 gil",
    "components": "Starblossom Seed x2, Superconductor x2",
    "sellValue": "2,600 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "wpn-romulus-remus-045",
    "name": "Romulus & Remus",
    "character": "Noel",
    "strength": "80",
    "magic": "64",
    "passiveAbility": "ATB Rate: +50%",
    "bonusAbility": "Buff: Duration",
    "price": "Not sold",
    "components": "",
    "sellValue": "25,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-158",
        "enemyName": "Immortal",
        "slot": "Rare",
        "rate": "5%"
      }
    ],
    "note": "Rare drop from Immortal (Archylte Steppe — Cloudy)."
  },
  {
    "id": "wpn-guardian-s-edge-046",
    "name": "Guardian's Edge",
    "character": "Noel",
    "strength": "40",
    "magic": "40",
    "passiveAbility": "Critical: Weak Shield",
    "bonusAbility": "High HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "1,000 gil",
    "availability": "all",
    "note": "Treasure sphere in Yaschas Massif 010 AF."
  },
  {
    "id": "wpn-blessed-blade-047",
    "name": "Blessed Blade",
    "character": "Noel",
    "strength": "1",
    "magic": "1",
    "passiveAbility": "Magic: +35%",
    "bonusAbility": "Siphon Damage",
    "price": "Not sold",
    "components": "",
    "sellValue": "2,000 gil",
    "availability": "all",
    "note": "Treasure sphere in Archylte Steppe ??? AF."
  },
  {
    "id": "wpn-sacred-cross-048",
    "name": "Sacred Cross",
    "character": "Noel",
    "strength": "50",
    "magic": "50",
    "passiveAbility": "Ally KO: Power Surge II",
    "bonusAbility": "Improved Cure",
    "price": "Not sold",
    "components": "",
    "sellValue": "3,000 gil",
    "availability": "all",
    "note": "Treasure sphere in Academia 400 AF."
  },
  {
    "id": "wpn-the-tower-049",
    "name": "The Tower",
    "character": "Noel",
    "strength": "1",
    "magic": "1",
    "passiveAbility": "Power Link",
    "bonusAbility": "Low HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "note": "First-place prize in the Proudclad Classic chocobo race (Serendipity)."
  },
  {
    "id": "wpn-mac-an-luin-050",
    "name": "Mac an Luin",
    "character": "Noel",
    "strength": "160",
    "magic": "115",
    "passiveAbility": "ATB Gauge: +1",
    "bonusAbility": "High HP: Power Surge",
    "price": "80,000 gil",
    "components": "Phoenix Blood, Trapezohedron x2, Vajradanda",
    "sellValue": "40,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Valhalla -Year Unknown-"
      }
    ],
    "note": "Unlocks globally at Chocolina on clear data (80,000 gil + Vajradanda + 2× Trapezohedron + 1× Phoenix Blood)."
  },
  {
    "id": "wpn-in-paradisum-051",
    "name": "In Paradisum",
    "character": "Noel",
    "strength": "200",
    "magic": "140",
    "passiveAbility": "—",
    "bonusAbility": "Improved Stagger",
    "price": "150,000 gil",
    "components": "Adamantite x2, Grasitha, Romulus & Remus",
    "sellValue": "75,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Weapons",
        "triggerEra": "Valhalla -Year Unknown-"
      }
    ],
    "note": "Unlocks globally at Chocolina on clear data (150,000 gil + Gandiva + Romulus & Remus + 2× Adamantite)."
  },
  {
    "id": "wpn-odinblade-052",
    "name": "Odinblade",
    "character": "Noel",
    "strength": "40 → 220 (scales w/ Fragments)",
    "magic": "40 → 220 (scales w/ Fragments)",
    "passiveAbility": "Fragment Energy",
    "bonusAbility": "Debuff: Duration",
    "price": "Free choice / 1,000 coins",
    "components": "",
    "sellValue": "0",
    "availability": "all",
    "note": "Bring Chaos Crystal to Hope in Academia 4XX AF to choose Odinbolt or Odinblade free; the unchosen weapon unlocks at Serendipity Prize Exchange for 1,000 coins (750 with Bargain Hunter). Stats scale from 40/40 up to 220/220 at 160/160 Fragments."
  },
  {
    "id": "wpn-catastrophe-blade-053",
    "name": "Catastrophe Blade",
    "character": "Noel",
    "strength": "18",
    "magic": "22",
    "passiveAbility": "ATB Rate: +25%",
    "bonusAbility": "Damage Wall",
    "price": "400 gil",
    "components": "",
    "sellValue": "200 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC); first unit granted free with replacement stock at Chocolina."
  },
  {
    "id": "wpn-catastrophe-blade-054",
    "name": "Catastrophe Blade: Σ",
    "character": "Noel",
    "strength": "25",
    "magic": "40",
    "passiveAbility": "ATB Rate: +30%",
    "bonusAbility": "Damage Wall",
    "price": "1,200 gil",
    "components": "Analog Circuit, Catastrophe Blade",
    "sellValue": "600 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC); first unit granted free with replacement stock at Chocolina."
  },
  {
    "id": "wpn-catastrophe-blade-055",
    "name": "Catastrophe Blade: Ω",
    "character": "Noel",
    "strength": "30",
    "magic": "50",
    "passiveAbility": "ATB Rate: +35%",
    "bonusAbility": "Damage Wall",
    "price": "1,800 gil",
    "components": "Mutant Extract, Catastrophe Blade: Σ",
    "sellValue": "900 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC); first unit granted free with replacement stock at Chocolina."
  },
  {
    "id": "wpn-catastrophe-blade-056",
    "name": "Catastrophe Blade: ∞",
    "character": "Noel",
    "strength": "40",
    "magic": "70",
    "passiveAbility": "ATB Rate: +40%",
    "bonusAbility": "Damage Wall",
    "price": "3,800 gil",
    "components": "Superconductor x2, Catastrophe Blade: Ω",
    "sellValue": "1,900 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC); first unit granted free with replacement stock at Chocolina."
  },
  {
    "id": "wpn-muramasa-057",
    "name": "Muramasa",
    "character": "Noel",
    "strength": "20",
    "magic": "25",
    "passiveAbility": "Chain Bonus Lv. 1",
    "bonusAbility": "Damage Wall",
    "price": "400 gil",
    "components": "",
    "sellValue": "200 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-muramasa-kiku-058",
    "name": "Muramasa: Kiku",
    "character": "Noel",
    "strength": "30",
    "magic": "47",
    "passiveAbility": "Chain Bonus Lv. 2",
    "bonusAbility": "Damage Wall",
    "price": "1,200 gil",
    "components": "Iron Shell x2, Muramasa",
    "sellValue": "600 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-muramasa-sakura-059",
    "name": "Muramasa: Sakura",
    "character": "Noel",
    "strength": "35",
    "magic": "60",
    "passiveAbility": "Chain Bonus Lv. 3",
    "bonusAbility": "Damage Wall",
    "price": "1,800 gil",
    "components": "Mutant Extract, Muramasa: Kiku",
    "sellValue": "900 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-true-muramasa-060",
    "name": "True Muramasa",
    "character": "Noel",
    "strength": "45",
    "magic": "80",
    "passiveAbility": "Chain Bonus Lv. 4",
    "bonusAbility": "Damage Wall",
    "price": "3,800 gil",
    "components": "Starblossom Seed, Muramasa: Sakura",
    "sellValue": "1,900 gil",
    "availability": "console-dlc",
    "note": "Console-only weapon DLC (excluded from stock PC releases)."
  },
  {
    "id": "wpn-azrael-061",
    "name": "Azrael",
    "character": "Serah",
    "strength": "25",
    "magic": "25",
    "passiveAbility": "Chain Bonus Boost Lv. 2",
    "bonusAbility": "—",
    "price": "Xbox 360 DLC (Chocolina)",
    "components": "",
    "sellValue": "—",
    "availability": "xbox-exclusive",
    "note": "Xbox 360-exclusive promotional weapon DLC (excluded from PS3, stock PC, and standard DLC Bundle Pack)."
  },
  {
    "id": "wpn-azrael-062",
    "name": "Azrael: Σ",
    "character": "Serah",
    "strength": "40",
    "magic": "40",
    "passiveAbility": "Chain Bonus Boost Lv. 3",
    "bonusAbility": "—",
    "price": "Xbox 360 DLC (Chocolina)",
    "components": "Azrael",
    "sellValue": "—",
    "availability": "xbox-exclusive",
    "note": "Xbox 360-exclusive promotional weapon DLC (excluded from PS3, stock PC, and standard DLC Bundle Pack)."
  },
  {
    "id": "wpn-azrael-063",
    "name": "Azrael: Ω",
    "character": "Serah",
    "strength": "65",
    "magic": "65",
    "passiveAbility": "Chain Bonus Boost Lv. 4",
    "bonusAbility": "—",
    "price": "Xbox 360 DLC (Chocolina)",
    "components": "Azrael: Σ",
    "sellValue": "—",
    "availability": "xbox-exclusive",
    "note": "Xbox 360-exclusive promotional weapon DLC (excluded from PS3, stock PC, and standard DLC Bundle Pack)."
  },
  {
    "id": "wpn-azrael-064",
    "name": "Azrael: ∞",
    "character": "Serah",
    "strength": "85",
    "magic": "85",
    "passiveAbility": "Chain Bonus Boost Lv. 5",
    "bonusAbility": "—",
    "price": "Xbox 360 DLC (Chocolina)",
    "components": "Azrael: Ω",
    "sellValue": "—",
    "availability": "xbox-exclusive",
    "note": "Xbox 360-exclusive promotional weapon DLC (excluded from PS3, stock PC, and standard DLC Bundle Pack)."
  }
];

export const FF132_ACCESSORIES: Ff132AccessoryEntry[] = [
  {
    "id": "acc-iron-bangle-001",
    "name": "Iron Bangle",
    "equipCost": "30",
    "passiveAbilities": [
      "HP: +10%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "300 gil",
    "components": "",
    "sellValue": "150 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-152",
        "enemyName": "Pulsework Soldier",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-delicate-iron-bangle-002",
    "name": "Delicate Iron Bangle",
    "equipCost": "25",
    "passiveAbilities": [
      "HP: +8%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "450 gil",
    "components": "Cie'th Tear x2, Iron Bangle",
    "sellValue": "225 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-iron-bangle-003",
    "name": "Durable Iron Bangle",
    "equipCost": "35",
    "passiveAbilities": [
      "HP: +12%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "150 gil",
    "components": "Molted Tail x2, Iron Bangle",
    "sellValue": "75 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-silver-bangle-004",
    "name": "Silver Bangle",
    "equipCost": "45",
    "passiveAbilities": [
      "HP: +16%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "500 gil",
    "components": "Molted Tail",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Yaschas Massif -010 AF-",
        "exclusiveEra": "Yaschas Massif -010 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Yaschas Massif -01X AF-",
        "exclusiveEra": "Yaschas Massif -01X AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-151",
        "enemyName": "Atlas (Weakened)",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-delicate-silver-bangle-005",
    "name": "Delicate Silver Bangle",
    "equipCost": "40",
    "passiveAbilities": [
      "HP: +13%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "750 gil",
    "components": "Cie'th Tear x2, Silver Bangle",
    "sellValue": "375 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-silver-bangle-006",
    "name": "Durable Silver Bangle",
    "equipCost": "50",
    "passiveAbilities": [
      "HP: +19%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "250 gil",
    "components": "Monstrous Fang x2, Silver Bangle",
    "sellValue": "125 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -400 AF-"
      }
    ]
  },
  {
    "id": "acc-gold-bangle-007",
    "name": "Gold Bangle",
    "equipCost": "60",
    "passiveAbilities": [
      "HP: +25%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "2,100 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-065",
        "enemyName": "Deathgaze",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-150",
        "enemyName": "Atlas (Full power)",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-173",
        "enemyName": "Geiseric",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-delicate-gold-bangle-008",
    "name": "Delicate Gold Bangle",
    "equipCost": "55",
    "passiveAbilities": [
      "HP: +23%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "6,300 gil",
    "components": "Tear of Woe, Gold Bangle",
    "sellValue": "3,150 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-gold-bangle-009",
    "name": "Durable Gold Bangle",
    "equipCost": "65",
    "passiveAbilities": [
      "HP: +30%"
    ],
    "bonusAbility": "High HP: Power Surge",
    "price": "2,100 gil",
    "components": "Abyssal Scale x2, Gold Bangle",
    "sellValue": "1,050 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-power-wristband-010",
    "name": "Power Wristband",
    "equipCost": "30",
    "passiveAbilities": [
      "Strength: +10%"
    ],
    "bonusAbility": "Vampiric Strike",
    "price": "1,000 gil",
    "components": "",
    "sellValue": "500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-007",
        "enemyName": "Gogmagog (First battle)",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-008",
        "enemyName": "Gogmagog (Second battle)",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-014",
        "enemyName": "Gorgonopsid",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-delicate-power-wristband-011",
    "name": "Delicate Power Wristband",
    "equipCost": "25",
    "passiveAbilities": [
      "Strength: +8%"
    ],
    "bonusAbility": "Vampiric Strike",
    "price": "1,500 gil",
    "components": "Cie'th Tear x2, Power Wristband",
    "sellValue": "750 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-power-wristband-012",
    "name": "Durable Power Wristband",
    "equipCost": "35",
    "passiveAbilities": [
      "Strength: +12%"
    ],
    "bonusAbility": "Vampiric Strike",
    "price": "500 gil",
    "components": "Begrimed Claw x2, Power Wristband",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-brawler-s-wristband-013",
    "name": "Brawler's Wristband",
    "equipCost": "45",
    "passiveAbilities": [
      "Strength: +16%"
    ],
    "bonusAbility": "Vampiric Strike",
    "price": "4,000 gil",
    "components": "Spined Horn",
    "sellValue": "2,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "Yaschas Massif -01X AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-brawler-s-wristband-014",
    "name": "Delicate Brawler's Wristband",
    "equipCost": "40",
    "passiveAbilities": [
      "Strength: +14%"
    ],
    "bonusAbility": "Vampiric Strike",
    "price": "6,000 gil",
    "components": "Tear of Woe, Brawler's Wristband",
    "sellValue": "3,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-brawler-s-wristband-015",
    "name": "Durable Brawler's Wristband",
    "equipCost": "50",
    "passiveAbilities": [
      "Strength: +20%"
    ],
    "bonusAbility": "Vampiric Strike",
    "price": "2,000 gil",
    "components": "Sinister Fang x2, Brawler's Wristband",
    "sellValue": "1,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-kaiser-knuckles-016",
    "name": "Kaiser Knuckles",
    "equipCost": "75",
    "passiveAbilities": [
      "ATB Rate: +5%",
      "Chain Bonus Lv. 1",
      "Strength: +40"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "6,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-145",
        "enemyName": "Proto-behemoth",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-dlc-15",
        "enemyName": "Omega",
        "slot": "Rare",
        "rate": "8% (reported)"
      }
    ]
  },
  {
    "id": "acc-durable-kaiser-knuckles-017",
    "name": "Durable Kaiser Knuckles",
    "equipCost": "100",
    "passiveAbilities": [
      "ATB Rate: +8%",
      "Chain Bonus Lv. 1",
      "Strength: +60"
    ],
    "bonusAbility": "—",
    "price": "18,000 gil",
    "components": "Sinister Fang x5, Kaiser Knuckles",
    "sellValue": "9,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "Yaschas Massif -01X AF-"
      }
    ]
  },
  {
    "id": "acc-magician-s-mark-018",
    "name": "Magician's Mark",
    "equipCost": "30",
    "passiveAbilities": [
      "Magic: +10%"
    ],
    "bonusAbility": "Buff Duration",
    "price": "1,000 gil",
    "components": "",
    "sellValue": "500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-149",
        "enemyName": "Paradox Alpha",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-delicate-magician-s-mark-019",
    "name": "Delicate Magician's Mark",
    "equipCost": "25",
    "passiveAbilities": [
      "Magic: +8%"
    ],
    "bonusAbility": "Buff Duration",
    "price": "1,500 gil",
    "components": "Cie'th Tear x2, Magician's Mark",
    "sellValue": "750 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-magician-s-mark-020",
    "name": "Durable Magician's Mark",
    "equipCost": "35",
    "passiveAbilities": [
      "Magic: +12%"
    ],
    "bonusAbility": "Buff Duration",
    "price": "500 gil",
    "components": "Tear of Woe, Magician's Mark",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-shaman-s-mark-021",
    "name": "Shaman's Mark",
    "equipCost": "45",
    "passiveAbilities": [
      "Magic: +16%"
    ],
    "bonusAbility": "Buff Duration",
    "price": "4,000 gil",
    "components": "Starblossom Seed",
    "sellValue": "2,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "Yaschas Massif -01X AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-shaman-s-mark-022",
    "name": "Delicate Shaman's Mark",
    "equipCost": "40",
    "passiveAbilities": [
      "Magic: +14%"
    ],
    "bonusAbility": "Buff Duration",
    "price": "6,000 gil",
    "components": "Cie'th Tear x2, Shaman's Mark",
    "sellValue": "3,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-shaman-s-mark-023",
    "name": "Durable Shaman's Mark",
    "equipCost": "50",
    "passiveAbilities": [
      "Magic: +20%"
    ],
    "bonusAbility": "Buff Duration",
    "price": "2,000 gil",
    "components": "Fractal Pot x2, Shaman's Mark",
    "sellValue": "1,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-magistral-crest-024",
    "name": "Magistral Crest",
    "equipCost": "75",
    "passiveAbilities": [
      "ATB Rate: +10%",
      "Chain Bonus Lv. 1",
      "Magic: +40"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "6,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-101",
        "enemyName": "Apkallu",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-durable-magistral-crest-025",
    "name": "Durable Magistral Crest",
    "equipCost": "100",
    "passiveAbilities": [
      "ATB Rate: +15%",
      "Chain Bonus Lv. 1",
      "Magic: +60"
    ],
    "bonusAbility": "—",
    "price": "18,000 gil",
    "components": "Fractal Pot x5, Magistral Crest",
    "sellValue": "9,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "Yaschas Massif -01X AF-"
      }
    ]
  },
  {
    "id": "acc-black-belt-026",
    "name": "Black Belt",
    "equipCost": "40",
    "passiveAbilities": [
      "Resist Physical: +15%"
    ],
    "bonusAbility": "Siphon Damage",
    "price": "500 gil",
    "components": "",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-black-belt-027",
    "name": "Delicate Black Belt",
    "equipCost": "30",
    "passiveAbilities": [
      "Resist Physical: +11%"
    ],
    "bonusAbility": "Siphon Damage",
    "price": "750 gil",
    "components": "Cie'th Tear x2, Black Belt",
    "sellValue": "375 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-black-belt-028",
    "name": "Durable Black Belt",
    "equipCost": "45",
    "passiveAbilities": [
      "Resist Physical: +19%"
    ],
    "bonusAbility": "Siphon Damage",
    "price": "250 gil",
    "components": "Shattered Bone x2, Black Belt",
    "sellValue": "125 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-general-s-belt-029",
    "name": "General's Belt",
    "equipCost": "60",
    "passiveAbilities": [
      "Resist Physical: +26%"
    ],
    "bonusAbility": "Siphon Damage",
    "price": "1,800 gil",
    "components": "Thickened Hide x2, Radial Bearing x2, Durable Black Belt",
    "sellValue": "900 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-general-s-belt-030",
    "name": "Delicate General's Belt",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Physical: +21%"
    ],
    "bonusAbility": "Siphon Damage",
    "price": "2,700 gil",
    "components": "Tear of Woe x2, General's Belt",
    "sellValue": "1,350 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-general-s-belt-031",
    "name": "Durable General's Belt",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Physical: +36%"
    ],
    "bonusAbility": "Siphon Damage",
    "price": "900 gil",
    "components": "Spined Horn x2, General's Belt",
    "sellValue": "450 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-rune-bracelet-032",
    "name": "Rune Bracelet",
    "equipCost": "40",
    "passiveAbilities": [
      "Resist Magic: +15%"
    ],
    "bonusAbility": "Buff: Duration",
    "price": "500 gil",
    "components": "",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-rune-bracelet-033",
    "name": "Delicate Rune Bracelet",
    "equipCost": "30",
    "passiveAbilities": [
      "Resist Magic: +11%"
    ],
    "bonusAbility": "Buff: Duration",
    "price": "750 gil",
    "components": "Cie'th Tear x2, Rune Bracelet",
    "sellValue": "375 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-rune-bracelet-034",
    "name": "Durable Rune Bracelet",
    "equipCost": "45",
    "passiveAbilities": [
      "Resist Magic: +19%"
    ],
    "bonusAbility": "Buff: Duration",
    "price": "250 gil",
    "components": "Moistened Scale x2, Rune Bracelet",
    "sellValue": "125 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-witch-s-bracelet-035",
    "name": "Witch's Bracelet",
    "equipCost": "60",
    "passiveAbilities": [
      "Resist Magic: +26%"
    ],
    "bonusAbility": "Buff: Duration",
    "price": "1,800 gil",
    "components": "Thickened Hide x2, Pot Shard x2, Durable Rune Bracelet",
    "sellValue": "900 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-witch-s-bracelet-036",
    "name": "Delicate Witch's Bracelet",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Magic: +21%"
    ],
    "bonusAbility": "Buff: Duration",
    "price": "2,700 gil",
    "components": "Tear of Woe x2, Witch's Bracelet",
    "sellValue": "1,350 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-witch-s-bracelet-037",
    "name": "Durable Witch's Bracelet",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Magic: +36%"
    ],
    "bonusAbility": "Buff: Duration",
    "price": "900 gil",
    "components": "Starblossom Seed x2, Witch's Bracelet",
    "sellValue": "450 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-royal-armlet-038",
    "name": "Royal Armlet",
    "equipCost": "65",
    "passiveAbilities": [
      "Enervation 10%",
      "Resist Damage: +15%"
    ],
    "bonusAbility": "Improved Raise",
    "price": "Not sold",
    "components": "",
    "sellValue": "2,500 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-094",
        "enemyName": "Major Moblin",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-187",
        "enemyName": "Raspatil",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-delicate-royal-armlet-039",
    "name": "Delicate Royal Armlet",
    "equipCost": "50",
    "passiveAbilities": [
      "Enervation 7%",
      "Resist Damage: +10%"
    ],
    "bonusAbility": "Improved Raise",
    "price": "2,500 gil",
    "components": "Tear of Woe x2, Royal Armlet",
    "sellValue": "1,250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-royal-armlet-040",
    "name": "Durable Royal Armlet",
    "equipCost": "75",
    "passiveAbilities": [
      "Enervation 13%",
      "Resist Damage: +20%"
    ],
    "bonusAbility": "Improved Raise",
    "price": "7,500 gil",
    "components": "Abyssal Scale x4, Royal Armlet",
    "sellValue": "3,750 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-ember-ring-041",
    "name": "Ember Ring",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Fire: +33%"
    ],
    "bonusAbility": "Ice Damage",
    "price": "1,000 gil",
    "components": "",
    "sellValue": "500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-ember-ring-042",
    "name": "Delicate Ember Ring",
    "equipCost": "50",
    "passiveAbilities": [
      "Resist Fire: +29%"
    ],
    "bonusAbility": "Ice Damage",
    "price": "1,500 gil",
    "components": "Cie'th Tear x2, Ember Ring",
    "sellValue": "750 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-durable-ember-ring-043",
    "name": "Durable Ember Ring",
    "equipCost": "60",
    "passiveAbilities": [
      "Resist Fire: +39%"
    ],
    "bonusAbility": "Ice Damage",
    "price": "500 gil",
    "components": "Enigmatic Fluid x2, Ember Ring",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-blaze-ring-044",
    "name": "Blaze Ring",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Fire: +45%"
    ],
    "bonusAbility": "Ice Damage",
    "price": "4,200 gil",
    "components": "Scaled Wing, Chronomist, Durable Ember Ring",
    "sellValue": "2,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-blaze-ring-045",
    "name": "Delicate Blaze Ring",
    "equipCost": "65",
    "passiveAbilities": [
      "Resist Fire: +40%"
    ],
    "bonusAbility": "Ice Damage",
    "price": "6,300 gil",
    "components": "Tear of Woe x2, Blaze Ring",
    "sellValue": "3,150 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-blaze-ring-046",
    "name": "Durable Blaze Ring",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Fire: +53%"
    ],
    "bonusAbility": "Ice Damage",
    "price": "2,100 gil",
    "components": "Thrust Bearing x2, Blaze Ring",
    "sellValue": "1,050 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-frost-ring-047",
    "name": "Frost Ring",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Ice: +33%"
    ],
    "bonusAbility": "Fire Damage",
    "price": "1,000 gil",
    "components": "",
    "sellValue": "500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-frost-ring-048",
    "name": "Delicate Frost Ring",
    "equipCost": "50",
    "passiveAbilities": [
      "Resist Ice: +29%"
    ],
    "bonusAbility": "Fire Damage",
    "price": "1,500 gil",
    "components": "Cie'th Tear x2, Frost Ring",
    "sellValue": "750 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-durable-frost-ring-049",
    "name": "Durable Frost Ring",
    "equipCost": "60",
    "passiveAbilities": [
      "Resist Ice: +39%"
    ],
    "bonusAbility": "Fire Damage",
    "price": "500 gil",
    "components": "Enigmatic Fluid x2, Frost Ring",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-icicle-ring-050",
    "name": "Icicle Ring",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Ice: +45%"
    ],
    "bonusAbility": "Fire Damage",
    "price": "4,200 gil",
    "components": "Scaled Wing, Chronomist, Durable Frost Ring",
    "sellValue": "2,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-icicle-ring-051",
    "name": "Delicate Icicle Ring",
    "equipCost": "65",
    "passiveAbilities": [
      "Resist Ice: +40%"
    ],
    "bonusAbility": "Fire Damage",
    "price": "6,300 gil",
    "components": "Tear of Woe, Icicle Ring",
    "sellValue": "3,150 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-icicle-ring-052",
    "name": "Durable Icicle Ring",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Ice: +53%"
    ],
    "bonusAbility": "Fire Damage",
    "price": "2,100 gil",
    "components": "Thrust Bearing x2, Icicle Ring",
    "sellValue": "1,050 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-spark-ring-053",
    "name": "Spark Ring",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Lightning: +33%"
    ],
    "bonusAbility": "Wind Damage",
    "price": "1,000 gil",
    "components": "",
    "sellValue": "500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-spark-ring-054",
    "name": "Delicate Spark Ring",
    "equipCost": "50",
    "passiveAbilities": [
      "Resist Lightning: +29%"
    ],
    "bonusAbility": "Wind Damage",
    "price": "1,500 gil",
    "components": "Cie'th Tear x2, Spark Ring",
    "sellValue": "750 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-spark-ring-055",
    "name": "Durable Spark Ring",
    "equipCost": "60",
    "passiveAbilities": [
      "Resist Lightning: +39%"
    ],
    "bonusAbility": "Wind Damage",
    "price": "500 gil",
    "components": "Enigmatic Fluid x2, Spark Ring",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-fulmen-ring-056",
    "name": "Fulmen Ring",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Lightning: +45%"
    ],
    "bonusAbility": "Wind Damage",
    "price": "4,200 gil",
    "components": "Scaled Wing, Chronomist, Durable Spark Ring",
    "sellValue": "2,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-fulmen-ring-057",
    "name": "Delicate Fulmen Ring",
    "equipCost": "65",
    "passiveAbilities": [
      "Resist Lightning: +40%"
    ],
    "bonusAbility": "Wind Damage",
    "price": "6,300 gil",
    "components": "Tear of Woe, Fulmen Ring",
    "sellValue": "3,150 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-fulmen-ring-058",
    "name": "Durable Fulmen Ring",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Lightning: +53%"
    ],
    "bonusAbility": "Wind Damage",
    "price": "2,100 gil",
    "components": "Thrust Bearing x2, Fulmen Ring",
    "sellValue": "1,050 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-zephyr-ring-059",
    "name": "Zephyr Ring",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Wind: +33%"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "1,000 gil",
    "components": "",
    "sellValue": "500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-zephyr-ring-060",
    "name": "Delicate Zephyr Ring",
    "equipCost": "50",
    "passiveAbilities": [
      "Resist Wind: +29%"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "1,500 gil",
    "components": "Cie'th Tear x2, Zephyr Ring",
    "sellValue": "750 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-zephyr-ring-061",
    "name": "Durable Zephyr Ring",
    "equipCost": "60",
    "passiveAbilities": [
      "Resist Wind: +39%"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "500 gil",
    "components": "Enigmatic Fluid x2, Zephyr Ring",
    "sellValue": "250 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-gale-ring-062",
    "name": "Gale Ring",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Wind: +45%"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "4,200 gil",
    "components": "Scaled Wing, Chronomist, Durable Zephyr Ring",
    "sellValue": "2,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-gale-ring-063",
    "name": "Delicate Gale Ring",
    "equipCost": "65",
    "passiveAbilities": [
      "Resist Wind: +40%"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "6,300 gil",
    "components": "Tear of Woe x2, Gale Ring",
    "sellValue": "3,150 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-gale-ring-064",
    "name": "Durable Gale Ring",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Wind: +53%"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "2,100 gil",
    "components": "Thrust Bearing x2, Gale Ring",
    "sellValue": "1,050 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-fire-aegis-065",
    "name": "Fire Aegis",
    "equipCost": "100",
    "passiveAbilities": [
      "ATB Rate Reduced",
      "Nullify Fire"
    ],
    "bonusAbility": "Ice Damage",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-160",
        "enemyName": "Bomb",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-delicate-fire-aegis-066",
    "name": "Delicate Fire Aegis",
    "equipCost": "50",
    "passiveAbilities": [
      "Random: Nullify Fire"
    ],
    "bonusAbility": "Ice Damage",
    "price": "5,000 gil",
    "components": "Tear of Woe, Fire Aegis",
    "sellValue": "2,500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-ice-aegis-067",
    "name": "Ice Aegis",
    "equipCost": "100",
    "passiveAbilities": [
      "ATB Rate Reduced",
      "Nullify Ice"
    ],
    "bonusAbility": "Fire Damage",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-162",
        "enemyName": "Cryohedron",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-delicate-ice-aegis-068",
    "name": "Delicate Ice Aegis",
    "equipCost": "50",
    "passiveAbilities": [
      "Random: Nullify Ice"
    ],
    "bonusAbility": "Fire Damage",
    "price": "5,000 gil",
    "components": "Tear of Woe, Ice Aegis",
    "sellValue": "2,500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-lightning-aegis-069",
    "name": "Lightning Aegis",
    "equipCost": "100",
    "passiveAbilities": [
      "ATB Rate Reduced",
      "Nullify Lightning"
    ],
    "bonusAbility": "Wind Damage",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-161",
        "enemyName": "Circuitron",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-delicate-lightning-aegis-070",
    "name": "Delicate Lightning Aegis",
    "equipCost": "50",
    "passiveAbilities": [
      "Random: Nullify Lightning"
    ],
    "bonusAbility": "Wind Damage",
    "price": "5,000 gil",
    "components": "Tear of Woe, Lightning Aegis",
    "sellValue": "2,500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-wind-aegis-071",
    "name": "Wind Aegis",
    "equipCost": "100",
    "passiveAbilities": [
      "ATB Rate Reduced",
      "Nullify Wind"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-164",
        "enemyName": "Tempest",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-delicate-wind-aegis-072",
    "name": "Delicate Wind Aegis",
    "equipCost": "50",
    "passiveAbilities": [
      "Random: Nullify Wind"
    ],
    "bonusAbility": "Lightning Damage",
    "price": "5,000 gil",
    "components": "Tear of Woe, Wind Aegis",
    "sellValue": "2,500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "acc-entite-ring-073",
    "name": "Entite Ring",
    "equipCost": "65",
    "passiveAbilities": [
      "Enervation 10%",
      "Resist Elements: +20%"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "3,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-098",
        "enemyName": "Gancanagh Ace",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-delicate-entite-ring-074",
    "name": "Delicate Entite Ring",
    "equipCost": "50",
    "passiveAbilities": [
      "Enervation 7%",
      "Resist Elements: +13%"
    ],
    "bonusAbility": "—",
    "price": "6,000 gil",
    "components": "Tear of Woe, Entite Ring",
    "sellValue": "3,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-entite-ring-075",
    "name": "Durable Entite Ring",
    "equipCost": "75",
    "passiveAbilities": [
      "Enervation 13%",
      "Resist Elements: +27%"
    ],
    "bonusAbility": "—",
    "price": "6,000 gil",
    "components": "Thrust Bearing x4, Entite Ring",
    "sellValue": "3,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-metal-armband-076",
    "name": "Metal Armband",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Deprotect: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-metal-armband-077",
    "name": "Delicate Metal Armband",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Deprotect: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, Metal Armband",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-metal-armband-078",
    "name": "Durable Metal Armband",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Deprotect: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, Metal Armband",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Yaschas Massif -01X AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-serenity-sachet-079",
    "name": "Serenity Sachet",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Deshell: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-serenity-sachet-080",
    "name": "Delicate Serenity Sachet",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Deshell: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, Serenity Sachet",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-serenity-sachet-081",
    "name": "Durable Serenity Sachet",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Deshell: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, Serenity Sachet",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Yaschas Massif -01X AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-star-pendant-082",
    "name": "Star Pendant",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Poison: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-062",
        "enemyName": "Svarog",
        "slot": "Rare",
        "rate": "3%"
      }
    ]
  },
  {
    "id": "acc-delicate-star-pendant-083",
    "name": "Delicate Star Pendant",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Poison: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, Star Pendant",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-star-pendant-084",
    "name": "Durable Star Pendant",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Poison: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, Star Pendant",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "The Archylte Steppe -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-pearl-necklace-085",
    "name": "Pearl Necklace",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Imperil: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-pearl-necklace-086",
    "name": "Delicate Pearl Necklace",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Imperil: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, Pearl Necklace",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-pearl-necklace-087",
    "name": "Durable Pearl Necklace",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Imperil: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, Pearl Necklace",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "The Archylte Steppe -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-warding-talisman-088",
    "name": "Warding Talisman",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Curse: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-warding-talisman-089",
    "name": "Delicate Warding Talisman",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Curse: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, Warding Talisman",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-warding-talisman-090",
    "name": "Durable Warding Talisman",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Curse: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, Warding Talisman",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "The Archylte Steppe -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-pain-dampener-091",
    "name": "Pain Dampener",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Pain: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "A Dying World -700 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-pain-dampener-092",
    "name": "Delicate Pain Dampener",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Pain: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, Pain Dampener",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-pain-dampener-093",
    "name": "Durable Pain Dampener",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Pain: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, Pain Dampener",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-white-cape-094",
    "name": "White Cape",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Fog: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "A Dying World -700 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-white-cape-095",
    "name": "Delicate White Cape",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Fog: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, White Cape",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-white-cape-096",
    "name": "Durable White Cape",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Fog: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, White Cape",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-obsidian-choker-097",
    "name": "Obsidian Choker",
    "equipCost": "55",
    "passiveAbilities": [
      "Resist Dispel: +66%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "650 gil",
    "components": "",
    "sellValue": "325 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "A Dying World -700 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-obsidian-choker-098",
    "name": "Delicate Obsidian Choker",
    "equipCost": "35",
    "passiveAbilities": [
      "Resist Dispel: +33%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "325 gil",
    "components": "Chocobo Plume x2, Tear of Remorse, Obsidian Choker",
    "sellValue": "162 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-obsidian-choker-099",
    "name": "Durable Obsidian Choker",
    "equipCost": "75",
    "passiveAbilities": [
      "Resist Dispel: +100%"
    ],
    "bonusAbility": "Debuff: Duration",
    "price": "1,300 gil",
    "components": "Millerite, Obsidian Choker",
    "sellValue": "650 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-ribbon-100",
    "name": "Ribbon",
    "equipCost": "100",
    "passiveAbilities": [
      "Resilience: +40%"
    ],
    "bonusAbility": "—",
    "price": "10,000 coins",
    "components": "",
    "sellValue": "10,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-054",
        "enemyName": "Navidon",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-070",
        "enemyName": "Long Gui",
        "slot": "Common",
        "rate": "10%"
      }
    ]
  },
  {
    "id": "acc-delicate-ribbon-101",
    "name": "Delicate Ribbon",
    "equipCost": "70",
    "passiveAbilities": [
      "Resilience: +20%"
    ],
    "bonusAbility": "—",
    "price": "10,000 gil",
    "components": "Tear of Woe, Ribbon",
    "sellValue": "5,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-guardian-amulet-102",
    "name": "Guardian Amulet",
    "equipCost": "30",
    "passiveAbilities": [
      "Critical: Protect"
    ],
    "bonusAbility": "Improved Cure",
    "price": "2,200 gil",
    "components": "Iron Shell, Transparent Ooze",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-guardian-amulet-103",
    "name": "Delicate Guardian Amulet",
    "equipCost": "25",
    "passiveAbilities": [
      "Critical: Weak Protect"
    ],
    "bonusAbility": "Improved Cure",
    "price": "1,100 gil",
    "components": "Tear of Remorse, Guardian Amulet",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-guardian-amulet-104",
    "name": "Durable Guardian Amulet",
    "equipCost": "65",
    "passiveAbilities": [
      "Auto-Protect",
      "Critical: Protect"
    ],
    "bonusAbility": "Improved Cure",
    "price": "4,400 gil",
    "components": "Cobaltite x3, Guardian Amulet",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-auric-amulet-105",
    "name": "Auric Amulet",
    "equipCost": "30",
    "passiveAbilities": [
      "Critical: Shell"
    ],
    "bonusAbility": "Improved Cure",
    "price": "2,200 gil",
    "components": "Iron Shell, Transparent Ooze x2",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-auric-amulet-106",
    "name": "Delicate Auric Amulet",
    "equipCost": "25",
    "passiveAbilities": [
      "Critical: Weak Shell"
    ],
    "bonusAbility": "Improved Cure",
    "price": "1,100 gil",
    "components": "Tear of Remorse, Auric Amulet",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-auric-amulet-107",
    "name": "Durable Auric Amulet",
    "equipCost": "65",
    "passiveAbilities": [
      "Auto-Shell",
      "Critical: Shell"
    ],
    "bonusAbility": "Improved Cure",
    "price": "4,400 gil",
    "components": "Cobaltite x3, Auric Amulet",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-watchman-s-amulet-108",
    "name": "Watchman's Amulet",
    "equipCost": "30",
    "passiveAbilities": [
      "Critical: Veil"
    ],
    "bonusAbility": "Improved Cure",
    "price": "2,200 gil",
    "components": "Iron Shell, Transparent Ooze x2",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-watchman-s-amulet-109",
    "name": "Delicate Watchman's Amulet",
    "equipCost": "25",
    "passiveAbilities": [
      "Critical: Weak Veil"
    ],
    "bonusAbility": "Improved Cure",
    "price": "1,100 gil",
    "components": "Tear of Remorse, Watchman's Amulet",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-watchman-s-amulet-110",
    "name": "Durable Watchman's Amulet",
    "equipCost": "65",
    "passiveAbilities": [
      "Auto-Veil",
      "Critical: Veil"
    ],
    "bonusAbility": "Improved Cure",
    "price": "4,400 gil",
    "components": "Cobaltite x3, Watchman's Amulet",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-hero-s-amulet-111",
    "name": "Hero's Amulet",
    "equipCost": "30",
    "passiveAbilities": [
      "Critical: Bravery"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "2,200 gil",
    "components": "Iron Shell, Analog Circuit x2",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-hero-s-amulet-112",
    "name": "Delicate Hero's Amulet",
    "equipCost": "25",
    "passiveAbilities": [
      "Critical: Weak Bravery"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "1,100 gil",
    "components": "Tear of Remorse, Hero's Amulet",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-hero-s-amulet-113",
    "name": "Durable Hero's Amulet",
    "equipCost": "65",
    "passiveAbilities": [
      "Auto-Bravery",
      "Critical: Bravery"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "4,400 gil",
    "components": "Scarletite x2, Hero's Amulet",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-saint-s-amulet-114",
    "name": "Saint's Amulet",
    "equipCost": "30",
    "passiveAbilities": [
      "Critical: Faith"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "2,200 gil",
    "components": "Iron Shell, Analog Circuit x2",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-saint-s-amulet-115",
    "name": "Delicate Saint's Amulet",
    "equipCost": "25",
    "passiveAbilities": [
      "Critical: Weak Faith"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "1,100 gil",
    "components": "Tear of Remorse, Saint's Amulet",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-saint-s-amulet-116",
    "name": "Durable Saint's Amulet",
    "equipCost": "65",
    "passiveAbilities": [
      "Auto-Faith",
      "Critical: Faith"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "4,400 gil",
    "components": "Scarletite x2, Saint's Amulet",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-zealot-s-amulet-117",
    "name": "Zealot's Amulet",
    "equipCost": "30",
    "passiveAbilities": [
      "Critical: Vigilance"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "2,200 gil",
    "components": "Iron Shell, Analog Circuit x2",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-zealot-s-amulet-118",
    "name": "Delicate Zealot's Amulet",
    "equipCost": "25",
    "passiveAbilities": [
      "Critical: Weak Vigilance"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "1,100 gil",
    "components": "Tear of Remorse, Zealot's Amulet",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -400 AF-",
        "exclusiveEra": "Academia -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "acc-durable-zealot-s-amulet-119",
    "name": "Durable Zealot's Amulet",
    "equipCost": "65",
    "passiveAbilities": [
      "Auto-Vigilance",
      "Critical: Vigilance"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "4,400 gil",
    "components": "Scarletite x2, Zealot's Amulet",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-hermes-sandals-120",
    "name": "Hermes Sandals",
    "equipCost": "30",
    "passiveAbilities": [
      "Critical: Haste"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "Not sold",
    "components": "",
    "sellValue": "10,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-107",
        "enemyName": "Metallicactuar",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-111",
        "enemyName": "Metal Gigantuar",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-112",
        "enemyName": "Tonberry",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-113",
        "enemyName": "Don Tonberry",
        "slot": "Rare",
        "rate": "3%"
      }
    ]
  },
  {
    "id": "acc-delicate-hermes-sandals-121",
    "name": "Delicate Hermes Sandals",
    "equipCost": "25",
    "passiveAbilities": [
      "Critical: Weak Haste"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "10,000 gil",
    "components": "Tear of Woe, Hermes Sandals",
    "sellValue": "5,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-durable-hermes-sandals-122",
    "name": "Durable Hermes Sandals",
    "equipCost": "75",
    "passiveAbilities": [
      "Auto-Haste",
      "Critical: Haste"
    ],
    "bonusAbility": "Low HP: Power Surge",
    "price": "40,000 gil",
    "components": "Sunpetal x2, Trapezohedron, Hermes Sandals",
    "sellValue": "20,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-collector-catalog-123",
    "name": "Collector Catalog",
    "equipCost": "75",
    "passiveAbilities": [
      "Gilfinder II",
      "Item Scavenger II"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "10,000 gil",
    "availability": "all"
  },
  {
    "id": "acc-delicate-collector-catalog-124",
    "name": "Delicate Collector Catalog",
    "equipCost": "50",
    "passiveAbilities": [
      "Gilfinder",
      "Item Scavenger"
    ],
    "bonusAbility": "—",
    "price": "20,000 gil",
    "components": "Tear of Woe, Collector Catalog",
    "sellValue": "10,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-durable-collector-catalog-125",
    "name": "Durable Collector Catalog",
    "equipCost": "100",
    "passiveAbilities": [
      "Gilfinder MAX",
      "Item Collector",
      "Item Scavenger MAX"
    ],
    "bonusAbility": "—",
    "price": "40,000 gil",
    "components": "Phoenix Blood x2, Sunpetal x2, Collector Catalog",
    "sellValue": "20,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-sniper-s-eye-126",
    "name": "Sniper's Eye",
    "equipCost": "55",
    "passiveAbilities": [
      "Pressure II"
    ],
    "bonusAbility": "Strength + Magic",
    "price": "2,200 gil",
    "components": "Transparent Ooze, Analog Circuit x2",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-sniper-s-eye-127",
    "name": "Delicate Sniper's Eye",
    "equipCost": "30",
    "passiveAbilities": [
      "Pressure"
    ],
    "bonusAbility": "Strength + Magic",
    "price": "1,100 gil",
    "components": "Tear of Remorse x2, Sniper's Eye",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-sniper-s-eye-128",
    "name": "Durable Sniper's Eye",
    "equipCost": "75",
    "passiveAbilities": [
      "Pressure MAX"
    ],
    "bonusAbility": "Strength + Magic",
    "price": "4,400 gil",
    "components": "Rhodochrosite x2, Sniper's Eye",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-twist-headband-129",
    "name": "Twist Headband",
    "equipCost": "55",
    "passiveAbilities": [
      "Immovable II"
    ],
    "bonusAbility": "Damage Wall",
    "price": "2,200 gil",
    "components": "Transparent Ooze, Analog Circuit x3",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-twist-headband-130",
    "name": "Delicate Twist Headband",
    "equipCost": "30",
    "passiveAbilities": [
      "Immovable"
    ],
    "bonusAbility": "Damage Wall",
    "price": "1,100 gil",
    "components": "Tear of Remorse x2, Twist Headband",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-twist-headband-131",
    "name": "Durable Twist Headband",
    "equipCost": "75",
    "passiveAbilities": [
      "Immovable MAX"
    ],
    "bonusAbility": "Damage Wall",
    "price": "4,400 gil",
    "components": "Rhodochrosite x2, Twist Headband",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-bloodguard-132",
    "name": "Bloodguard",
    "equipCost": "50",
    "passiveAbilities": [
      "Woundward II"
    ],
    "bonusAbility": "Improved Raise",
    "price": "2,200 gil",
    "components": "Transparent Ooze, Analog Circuit x3",
    "sellValue": "1,100 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-bloodguard-133",
    "name": "Delicate Bloodguard",
    "equipCost": "30",
    "passiveAbilities": [
      "Woundward"
    ],
    "bonusAbility": "Improved Raise",
    "price": "1,100 gil",
    "components": "Tear of Remorse x2, Bloodguard",
    "sellValue": "550 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Augusta Tower -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-bloodguard-134",
    "name": "Durable Bloodguard",
    "equipCost": "75",
    "passiveAbilities": [
      "Woundward MAX"
    ],
    "bonusAbility": "Improved Raise",
    "price": "4,400 gil",
    "components": "Rhodochrosite x2, Bloodguard",
    "sellValue": "2,200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-hypnocrown-135",
    "name": "Hypnocrown",
    "equipCost": "40",
    "passiveAbilities": [
      "Feral Speed II"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "4,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-064",
        "enemyName": "Kanna Kamuy",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "acc-delicate-hypnocrown-136",
    "name": "Delicate Hypnocrown",
    "equipCost": "25",
    "passiveAbilities": [
      "Feral Speed"
    ],
    "bonusAbility": "—",
    "price": "4,000 gil",
    "components": "Tear of Remorse x2, Hypnocrown",
    "sellValue": "2,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "acc-durable-hypnocrown-137",
    "name": "Durable Hypnocrown",
    "equipCost": "65",
    "passiveAbilities": [
      "Feral MAX",
      "Victory: Feral Boost"
    ],
    "bonusAbility": "—",
    "price": "16,000 gil",
    "components": "Moonblossom Seed x2, Hypnocrown",
    "sellValue": "8,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "The Archylte Steppe -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-grimoire-hat-138",
    "name": "Grimoire Hat",
    "equipCost": "25",
    "passiveAbilities": [
      "Improved Potions",
      "Kill: Libra"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-146",
        "enemyName": "Garuda",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "acc-durable-grimoire-hat-139",
    "name": "Durable Grimoire Hat",
    "equipCost": "45",
    "passiveAbilities": [
      "Improved Potions",
      "Kill: Libra",
      "Weak Spot"
    ],
    "bonusAbility": "—",
    "price": "20,000 gil",
    "components": "Enigmatic Fluid x2, Grimoire Hat",
    "sellValue": "10,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "The Archylte Steppe -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "acc-martyr-s-badge-140",
    "name": "Martyr's Badge",
    "equipCost": "100",
    "passiveAbilities": [
      "Debilitation",
      "Perpetual Poison",
      "Resist Physical: +75%"
    ],
    "bonusAbility": "Improved Stagger",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-082",
        "enemyName": "Royal Ripeness (First battle (Initial Story))",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-083",
        "enemyName": "Royal Ripeness (Full Power (Unweakened / Paradox #3))",
        "slot": "Rare",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-209",
        "enemyName": "Twilight Odin (Vile Peaks 010 / 200 AF)",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "acc-martyr-s-emblem-141",
    "name": "Martyr's Emblem",
    "equipCost": "100",
    "passiveAbilities": [
      "Debilitation",
      "Perpetual Poison",
      "Resist Magic: +75%"
    ],
    "bonusAbility": "Improved Stagger",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-066",
        "enemyName": "Illuyankas",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-087",
        "enemyName": "Zaghnal",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-190",
        "enemyName": "Caius Ballad (Dying World (Noel Solo — 5,000 HP))",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "acc-berserker-s-ruby-142",
    "name": "Berserker's Ruby",
    "equipCost": "35",
    "passiveAbilities": [
      "Enhanced Commando"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-176",
        "enemyName": "Malebranche",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-blaster-s-sapphire-143",
    "name": "Blaster's Sapphire",
    "equipCost": "35",
    "passiveAbilities": [
      "Enhanced Ravager"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-181",
        "enemyName": "Ispusteke",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-defender-s-topaz-144",
    "name": "Defender's Topaz",
    "equipCost": "35",
    "passiveAbilities": [
      "Enhanced Sentinel"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-174",
        "enemyName": "Fomoire",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-impeder-s-opal-145",
    "name": "Impeder's Opal",
    "equipCost": "35",
    "passiveAbilities": [
      "Enhanced Saboteur"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-172",
        "enemyName": "Vampire",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-supporter-s-amethyst-146",
    "name": "Supporter's Amethyst",
    "equipCost": "35",
    "passiveAbilities": [
      "Enhanced Synergist"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-175",
        "enemyName": "Wladislaus",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-healer-s-emerald-147",
    "name": "Healer's Emerald",
    "equipCost": "35",
    "passiveAbilities": [
      "Enhanced Medic"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-178",
        "enemyName": "Varcolaci",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "acc-genji-glove-148",
    "name": "Genji Glove",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Damage: +12%"
    ],
    "bonusAbility": "Warrior Wisdom",
    "price": "10,000 gil",
    "components": "Scarletite x2, Dark Matter",
    "sellValue": "5,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-16",
        "enemyName": "Gilgamesh",
        "slot": "Rare"
      }
    ],
    "note": "Available via Chocolina patch recipe (clear data) or rare drop from Gilgamesh (Coliseum DLC)."
  },
  {
    "id": "acc-delicate-genji-glove-149",
    "name": "Delicate Genji Glove",
    "equipCost": "30",
    "passiveAbilities": [
      "Resist Damage: +6%"
    ],
    "bonusAbility": "Warrior Wisdom",
    "price": "5,000 gil",
    "components": "Succulent Fruit x10, Malodorous Fruit x5, Genji Glove",
    "sellValue": "2,500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "note": "Crafted at Chocolina; required fruit components can be obtained via Improved Moogle Throw or Ultros DLC."
  },
  {
    "id": "acc-genji-shield-150",
    "name": "Genji Shield",
    "equipCost": "70",
    "passiveAbilities": [
      "Resist Elements: +16%"
    ],
    "bonusAbility": "Warrior Wisdom",
    "price": "10,000 gil",
    "components": "Scarletite x2, Dark Matter",
    "sellValue": "5,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-genji-shield-151",
    "name": "Delicate Genji Shield",
    "equipCost": "30",
    "passiveAbilities": [
      "Resist Elements: +4%"
    ],
    "bonusAbility": "Warrior Wisdom",
    "price": "5,000 gil",
    "components": "Succulent Fruit x10, Malodorous Fruit x5, Genji Shield",
    "sellValue": "2,500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "note": "Crafted at Chocolina; required fruit components can be obtained via Improved Moogle Throw or Ultros DLC."
  },
  {
    "id": "acc-genji-helm-152",
    "name": "Genji Helm",
    "equipCost": "70",
    "passiveAbilities": [
      "Strength + Magic: +12%"
    ],
    "bonusAbility": "Warrior Wisdom",
    "price": "10,000 gil",
    "components": "Scarletite x2, Dark Matter",
    "sellValue": "5,000 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-delicate-genji-helm-153",
    "name": "Delicate Genji Helm",
    "equipCost": "30",
    "passiveAbilities": [
      "Strength + Magic: +5%"
    ],
    "bonusAbility": "Warrior Wisdom",
    "price": "5,000 gil",
    "components": "Succulent Fruit x10, Malodorous Fruit x5, Genji Helm",
    "sellValue": "2,500 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "note": "Crafted at Chocolina; required fruit components can be obtained via Improved Moogle Throw or Ultros DLC."
  },
  {
    "id": "acc-lightning-cross-154",
    "name": "Lightning Cross",
    "equipCost": "100",
    "passiveAbilities": [
      "Debilitation",
      "Magic: +66%",
      "Perpetual Poison"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5 gil",
    "availability": "included-dlc",
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-21",
        "enemyName": "Lightning",
        "slot": "Rare"
      }
    ],
    "note": "Included Coliseum/Story DLC reward (unlocks on clear data on PC; Episode 2 Crux on console)."
  },
  {
    "id": "acc-sergeant-s-badge-155",
    "name": "Sergeant's Badge",
    "equipCost": "100",
    "passiveAbilities": [
      "Debilitation",
      "Perpetual Poison",
      "Strength: +66%"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5 gil",
    "availability": "included-dlc",
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-20",
        "enemyName": "Lieutenant Amodar",
        "slot": "Rare"
      }
    ],
    "note": "Included Coliseum/Story DLC reward (unlocks on clear data on PC; Episode 2 Crux on console)."
  },
  {
    "id": "acc-colonel-s-glasses-156",
    "name": "Colonel's Glasses",
    "equipCost": "45",
    "passiveAbilities": [
      "Debuff Duration: -33%"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5 gil",
    "availability": "included-dlc",
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-19",
        "enemyName": "Nabaat",
        "slot": "Rare"
      }
    ],
    "note": "Included Coliseum/Story DLC reward (unlocks on clear data on PC; Episode 2 Crux on console)."
  },
  {
    "id": "acc-snow-s-bandanna-157",
    "name": "Snow's Bandanna",
    "equipCost": "45",
    "passiveAbilities": [
      "Debilitation Duration: -33%"
    ],
    "bonusAbility": "—",
    "price": "Not sold",
    "components": "",
    "sellValue": "5 gil",
    "availability": "included-dlc",
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-22",
        "enemyName": "Snow",
        "slot": "Rare",
        "rate": "10% (reported; one guide lists 3%)"
      }
    ],
    "note": "Included Coliseum/Story DLC reward (unlocks on clear data on PC; Episode 2 Crux on console)."
  },
  {
    "id": "acc-bloody-medallion-158",
    "name": "Bloody Medallion",
    "equipCost": "10",
    "passiveAbilities": [
      "Exsanguination"
    ],
    "bonusAbility": "—",
    "price": "10 gil",
    "components": "",
    "sellValue": "5 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Accessories",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "acc-goddess-s-bangle-159",
    "name": "Goddess’s Bangle",
    "equipCost": "100",
    "passiveAbilities": [
      "HP: +20%",
      "Auto-Vigilance"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-delicate-goddess-s-bangle-160",
    "name": "Delicate Goddess’s Bangle",
    "equipCost": "95",
    "passiveAbilities": [
      "HP: +16%",
      "Auto-Vigilance"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-goddess-s-earring-161",
    "name": "Goddess’s Earring",
    "equipCost": "100",
    "passiveAbilities": [
      "Magic: +20%",
      "Auto-Faith"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-delicate-goddess-s-earring-162",
    "name": "Delicate Goddess’s Earring",
    "equipCost": "95",
    "passiveAbilities": [
      "Magic: +16%",
      "Auto-Faith"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-diva-s-microphone-163",
    "name": "Diva’s Microphone",
    "equipCost": "45",
    "passiveAbilities": [
      "HP: +10%",
      "Gilfinder"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-delicate-diva-s-microphone-164",
    "name": "Delicate Diva’s Microphone",
    "equipCost": "40",
    "passiveAbilities": [
      "HP: +8%",
      "Gilfinder"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-diva-s-headphones-165",
    "name": "Diva’s Headphones",
    "equipCost": "45",
    "passiveAbilities": [
      "Magic: +10%",
      "Item Collector"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-delicate-diva-s-headphones-166",
    "name": "Delicate Diva’s Headphones",
    "equipCost": "40",
    "passiveAbilities": [
      "Magic: +8%",
      "Item Collector"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-stiltzkin-s-diary-167",
    "name": "Stiltzkin’s Diary",
    "equipCost": "50",
    "passiveAbilities": [
      "CP: +15%"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  },
  {
    "id": "acc-durable-stiltzkin-s-diary-168",
    "name": "Durable Stiltzkin’s Diary",
    "equipCost": "55",
    "passiveAbilities": [
      "CP: +15%"
    ],
    "bonusAbility": "—",
    "price": "JP Promo DLC",
    "components": "",
    "sellValue": "—",
    "availability": "jp-promo",
    "note": "Japanese CD / Famitsu promotional accessory DLC (excluded from Western console and stock PC releases)."
  }
];

export const FF132_ITEMS: Ff132ItemEntry[] = [
  {
    "id": "itm-wild-artefact-001",
    "name": "Wild Artefact",
    "type": "Key Item",
    "price": "10,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-giant-s-artefact-002",
    "name": "Giant's Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-eclipse-artefact-003",
    "name": "Eclipse Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-reunion-artefact-004",
    "name": "Reunion Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-hollow-artefact-005",
    "name": "Hollow Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-artefact-of-origins-006",
    "name": "Artefact of Origins",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-thundering-artefact-007",
    "name": "Thundering Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-combat-artefact-008",
    "name": "Combat Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-illusionary-artefact-009",
    "name": "Illusionary Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-restoration-artefact-010",
    "name": "Restoration Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-tower-artefact-011",
    "name": "Tower Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-artefact-of-rebirth-012",
    "name": "Artefact of Rebirth",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-vagabond-artefact-013",
    "name": "Vagabond Artefact",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-artefact-of-the-ark-014",
    "name": "Artefact of the Ark",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-mysterious-artefact-yaschas",
    "name": "Mysterious Artefact (Yaschas Massif 01X AF)",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "note": "Revealed with Moogle Hunt in Yaschas Massif 01X AF (converts to Illusionary Artefact at the southern Time Gate)."
  },
  {
    "id": "itm-mysterious-artefact-sunleth",
    "name": "Mysterious Artefact (Sunleth Waterscape 300 AF)",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "note": "Retrieved with Moogle Throw in Sunleth Waterscape 300 AF (converts to Thundering Artefact at the eastern Time Gate)."
  },
  {
    "id": "itm-map-of-new-bodhum-016",
    "name": "Map of New Bodhum",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-the-bresha-ruins-017",
    "name": "Map of the Bresha Ruins",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-the-yaschas-massif-018",
    "name": "Map of the Yaschas Massif",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-oerba-019",
    "name": "Map of Oerba",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-sunleth-waterscape-020",
    "name": "Map of Sunleth Waterscape",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-the-steppe-021",
    "name": "Map of the Steppe",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-the-coliseum-022",
    "name": "Map of the Coliseum",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-serendipity-023",
    "name": "Map of Serendipity",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-academia-024",
    "name": "Map of Academia",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-augusta-tower-025",
    "name": "Map of Augusta Tower",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-the-vile-peaks-026",
    "name": "Map of the Vile Peaks",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-a-dying-world-027",
    "name": "Map of a Dying World",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-new-bodhum-700-af-028",
    "name": "Map of New Bodhum 700 AF",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-academia-500-af-029",
    "name": "Map of Academia 500 AF",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-map-of-the-void-beyond-030",
    "name": "Map of the Void Beyond",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-eternal-crystal-031",
    "name": "Eternal Crystal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-lightning-s-knife-032",
    "name": "Lightning's Knife",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-snow-s-necklace-033",
    "name": "Snow's Necklace",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-medical-kit-034",
    "name": "Medical Kit",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-academy-communicator-035",
    "name": "Academy Communicator",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-capsule-036",
    "name": "Capsule",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-personal-notes-037",
    "name": "Personal Notes",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-army-comm-device-038",
    "name": "Army Comm Device",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-holding-cell-key-039",
    "name": "Holding Cell Key",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-monster-analysis-report-040",
    "name": "Monster Analysis Report",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-weapon-material-041",
    "name": "Weapon Material",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-old-device-042",
    "name": "Old Device",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-my-buddy-s-message-043",
    "name": "My Buddy's Message",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-recording-device-044",
    "name": "Recording Device",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-commander-s-report-045",
    "name": "Commander's Report",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-thorne-s-information-046",
    "name": "Thorne's Information",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silver-petal-047",
    "name": "Silver Petal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-toilet-paper-coupon-048",
    "name": "Toilet Paper Coupon",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-behemoth-fang-049",
    "name": "Behemoth Fang",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-outdoor-watch-050",
    "name": "Outdoor Watch",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-old-battery-051",
    "name": "Old Battery",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-tablet-of-paddra-052",
    "name": "Tablet of Paddra",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-onyx-crystal-053",
    "name": "Onyx Crystal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-ivory-crystal-054",
    "name": "Ivory Crystal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-emerald-crystal-055",
    "name": "Emerald Crystal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-fruit-of-fenrir-056",
    "name": "Fruit of Fenrir",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-wedding-jewelry-057",
    "name": "Wedding Jewelry",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-terrorists-mark-058",
    "name": "Terrorists' Mark",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-comm-device-059",
    "name": "Comm Device",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-picture-frame-060",
    "name": "Picture Frame",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-bulb-of-hope-061",
    "name": "Bulb of Hope",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-sealed-tablet-062",
    "name": "Sealed Tablet",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-service-manual-063",
    "name": "Service Manual",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-technician-s-note-064",
    "name": "Technician's Note",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-rough-wool-065",
    "name": "Rough Wool",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-thick-wool-066",
    "name": "Thick Wool",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-fluffy-wool-067",
    "name": "Fluffy Wool",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-access-key-13-068",
    "name": "Access Key 13",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-access-key-50-069",
    "name": "Access Key 50",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-access-key-52-070",
    "name": "Access Key 52",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-top-floor-access-key-071",
    "name": "Top Floor Access Key",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-paradox-agent-type-a-072",
    "name": "Paradox Agent Type A",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-paradox-agent-type-b-073",
    "name": "Paradox Agent Type B",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-paradox-agent-type-c-074",
    "name": "Paradox Agent Type C",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-supply-sphere-access-code-075",
    "name": "Supply Sphere Access Code",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-just-1-gil-076",
    "name": "Just 1 gil!",
    "type": "Key Item",
    "price": "9,800 coins",
    "sellValue": "—",
    "availability": "all",
    "note": "Serendipity Prize Exchange (7,350 coins with Bargain Hunter); awards the Priceless Gift Fragment."
  },
  {
    "id": "itm-setzer-s-dice-077",
    "name": "Setzer's Dice",
    "type": "Key Item",
    "price": "10,000 coins",
    "sellValue": "—",
    "availability": "all",
    "note": "Serendipity Prize Exchange (7,500 coins with Bargain Hunter)."
  },
  {
    "id": "itm-chaos-crystal-078",
    "name": "Chaos Crystal",
    "type": "Key Item",
    "price": "10,000 coins",
    "sellValue": "—",
    "availability": "all",
    "note": "Serendipity Prize Exchange (7,500 coins with Bargain Hunter); give to Hope in Academia 4XX AF to unlock Odinbolt / Odinblade."
  },
  {
    "id": "itm-leaving-gate-seal-079",
    "name": "'Leaving' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-scars-gate-seal-080",
    "name": "'Scars' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-visions-gate-seal-081",
    "name": "'Visions' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-the-fall-gate-seal-082",
    "name": "'The Fall' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-encounters-gate-seal-083",
    "name": "'Encounters' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-farewells-gate-seal-084",
    "name": "'Farewells' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-the-calm-gate-seal-085",
    "name": "'The Calm' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-prediction-gate-seal-086",
    "name": "'Prediction' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-flight-gate-seal-087",
    "name": "'Flight' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-promises-gate-seal-088",
    "name": "'Promises' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-facts-gate-seal-089",
    "name": "'Facts' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silence-gate-seal-090",
    "name": "'Silence' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-determination-gate-seal-091",
    "name": "'Determination' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-sisters-gate-seal-092",
    "name": "'Sisters' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-disaster-gate-seal-093",
    "name": "'Disaster' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-labyrinth-gate-seal-094",
    "name": "'Labyrinth' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-reminiscence-gate-seal-095",
    "name": "'Reminiscence' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-maleficence-gate-seal-096",
    "name": "'Maleficence' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-how-things-were-gate-seal-097",
    "name": "'How Things Were' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-hometown-gate-seal-098",
    "name": "'Hometown' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-thunderstruck-gate-seal-099",
    "name": "'Thunderstruck' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-afterimage-gate-seal-100",
    "name": "'Afterimage' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-return-gate-seal-101",
    "name": "'Return' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-eternity-gate-seal-102",
    "name": "'Eternity' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-final-battle-gate-seal-103",
    "name": "'Final Battle' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-hope-gate-seal-104",
    "name": "'Hope' Gate Seal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-fortune-medal-105",
    "name": "Fortune Medal",
    "type": "Key Item",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "included-dlc",
    "note": "Earned in the Sazh: Heads or Tails? casino DLC (included on PC after story clear)."
  },
  {
    "id": "itm-potion-106",
    "name": "Potion",
    "type": "Item",
    "price": "160 gil",
    "sellValue": "80 gil",
    "effect": "Restores a small amount of HP to the entire party (boosted by Doctor’s Code / Grimoire Hat).",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-001",
        "enemyName": "Nekton",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-004",
        "enemyName": "Meonekton",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-014",
        "enemyName": "Gorgonopsid",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-025",
        "enemyName": "Spiceacilian",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-025",
        "enemyName": "Spiceacilian",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-026",
        "enemyName": "Tabasco Toad",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-152",
        "enemyName": "Pulsework Soldier",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-169",
        "enemyName": "Ghast",
        "slot": "Common",
        "rate": "13%"
      }
    ]
  },
  {
    "id": "itm-phoenix-down-107",
    "name": "Phoenix Down",
    "type": "Item",
    "price": "1,600 gil / 400 coins",
    "sellValue": "500 gil",
    "effect": "Revives one KO’d ally with partial HP.",
    "removedStatus": "KO",
    "grantedStatus": "Protect, Shell",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-001",
        "enemyName": "Nekton",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-004",
        "enemyName": "Meonekton",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-007",
        "enemyName": "Gogmagog (First battle)",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-008",
        "enemyName": "Gogmagog (Second battle)",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-018",
        "enemyName": "Albino Lobo",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-026",
        "enemyName": "Tabasco Toad",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-058",
        "enemyName": "Caterchipillar",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-059",
        "enemyName": "Sarracenia",
        "slot": "Common",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-059",
        "enemyName": "Sarracenia",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-149",
        "enemyName": "Paradox Alpha",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-196",
        "enemyName": "Proto fal'Cie Adam (First battle)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-197",
        "enemyName": "Right Manipulator (First battle)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-198",
        "enemyName": "Left Manipulator (First battle)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-202",
        "enemyName": "Proto fal'Cie Adam (Odd battles)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-203",
        "enemyName": "Right Manipulator (Odd battles)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-204",
        "enemyName": "Left Manipulator (Odd battles)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-208",
        "enemyName": "Chaos Bahamut (Academia 500 AF)",
        "slot": "Common",
        "rate": "50%"
      }
    ],
    "note": "Sold by Chocolina (1,600 gil) and Serendipity Prize Exchange (400 coins; 25% off with Bargain Hunter)."
  },
  {
    "id": "itm-wound-potion-108",
    "name": "Wound Potion",
    "type": "Item",
    "price": "300 gil",
    "sellValue": "150 gil",
    "effect": "Restores party HP and recovers wound-reduced maximum HP.",
    "removedStatus": "Wound",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "itm-remedy-109",
    "name": "Remedy",
    "type": "Item",
    "price": "250 gil",
    "sellValue": "125 gil",
    "effect": "Cures recently inflicted status ailments on one ally.",
    "removedStatus": "Poison, Pain, Fog, Curse, Deprotect, Deshell, Imperil, Debrave, Defaith, Slow, Daze, Doom, Dispel, Wound",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-015",
        "enemyName": "Uridimmu",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-052",
        "enemyName": "Mandrake",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-089",
        "enemyName": "Goblin",
        "slot": "Common",
        "rate": "60%"
      }
    ]
  },
  {
    "id": "itm-librascope-110",
    "name": "Librascope",
    "type": "Item",
    "price": "4,000 coins",
    "sellValue": "500 gil",
    "effect": "Immediately reveals complete Enemy Report intel (HP, affinities, resistances, drops) for all foes in battle.",
    "availability": "all"
  },
  {
    "id": "itm-antidote-111",
    "name": "Antidote",
    "type": "Item",
    "price": "100 gil",
    "sellValue": "50 gil",
    "effect": "Cures Poison on one ally.",
    "removedStatus": "Poison",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-051",
        "enemyName": "Dendrobium",
        "slot": "Common",
        "rate": "15%"
      }
    ]
  },
  {
    "id": "itm-holy-water-112",
    "name": "Holy Water",
    "type": "Item",
    "price": "100 gil",
    "sellValue": "50 gil",
    "effect": "Cures Curse on one ally.",
    "removedStatus": "Curse",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-182",
        "enemyName": "Seeker",
        "slot": "Common",
        "rate": "13%"
      }
    ]
  },
  {
    "id": "itm-wax-113",
    "name": "Wax",
    "type": "Item",
    "price": "100 gil",
    "sellValue": "50 gil",
    "removedStatus": "Imperil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "itm-painkiller-114",
    "name": "Painkiller",
    "type": "Item",
    "price": "100 gil",
    "sellValue": "50 gil",
    "effect": "Cures Pain on one ally.",
    "removedStatus": "Pain",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-179",
        "enemyName": "Chonchon",
        "slot": "Common",
        "rate": "13%"
      }
    ]
  },
  {
    "id": "itm-mallet-115",
    "name": "Mallet",
    "type": "Item",
    "price": "100 gil",
    "sellValue": "50 gil",
    "effect": "Cures Daze on one ally.",
    "removedStatus": "Fog",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Items",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "itm-unicorn-horn-116",
    "name": "Unicorn Horn",
    "type": "Item",
    "price": "1,600 coins",
    "sellValue": "1,600 gil",
    "effect": "Removes all negative status ailments from the entire party.",
    "removedStatus": "All dispellable effects",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-069",
        "enemyName": "Tezcatlipoca",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "itm-phoenix-blood-117",
    "name": "Phoenix Blood",
    "type": "Item",
    "price": "1,600 coins",
    "sellValue": "1,600 gil",
    "effect": "Revives one KO’d ally with full HP and grants Bravery, Faith, Protect, Shell, Vigilance, and Veil.",
    "removedStatus": "KO",
    "grantedStatus": "Haste",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-006",
        "enemyName": "Pantopoda",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-208",
        "enemyName": "Chaos Bahamut (Academia 500 AF)",
        "slot": "Rare",
        "rate": "10%"
      }
    ]
  },
  {
    "id": "itm-elixir-118",
    "name": "Elixir",
    "type": "Item",
    "price": "30,000 coins",
    "sellValue": "—",
    "effect": "Revives and fully restores HP/Wound HP for the entire party and fills the Feral Link gauge.",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-17",
        "enemyName": "PuPu",
        "slot": "Rare"
      }
    ]
  },
  {
    "id": "itm-gysahl-greens-119",
    "name": "Gysahl Greens",
    "type": "Specialty Item",
    "price": "300 gil",
    "sellValue": "1 gil",
    "effect": "Chocobo racing boost item (temporary speed/stamina boost in Serendipity races).",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Bresha Ruins -005 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Bresha Ruins -300 AF-",
        "exclusiveEra": "Bresha Ruins -300 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Yaschas Massif -110 AF-",
        "exclusiveEra": "Yaschas Massif -110 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -300 AF-",
        "exclusiveEra": "Augusta Tower -300 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Yaschas Massif -100 AF-",
        "exclusiveEra": "Yaschas Massif -100 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Bresha Ruins -100 AF-",
        "exclusiveEra": "Bresha Ruins -100 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Oerba -300 AF-",
        "exclusiveEra": "Oerba -300 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Oerba -400 AF-",
        "exclusiveEra": "Oerba -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "Sunleth Waterscape -400 AF-",
        "exclusiveEra": "Sunleth Waterscape -400 AF-"
      },
      {
        "category": "Special",
        "triggerEra": "The Archylte Steppe -Year Unknown-",
        "exclusiveEra": "The Archylte Steppe -Year Unknown-"
      }
    ]
  },
  {
    "id": "itm-casino-ticket-120",
    "name": "Casino Ticket",
    "type": "Specialty Item",
    "price": "Not sold",
    "sellValue": "1 gil",
    "availability": "all"
  },
  {
    "id": "itm-gold-casino-ticket-121",
    "name": "Gold Casino Ticket",
    "type": "Specialty Item",
    "price": "Not sold",
    "sellValue": "1 gil",
    "effect": "Redeem at Serendipity prize counter for 100 Casino Coins (separate from gil resale value).",
    "availability": "all"
  },
  {
    "id": "itm-platinum-casino-ticket-122",
    "name": "Platinum Casino Ticket",
    "type": "Specialty Item",
    "price": "Not sold",
    "sellValue": "1 gil",
    "effect": "Redeem at Serendipity prize counter for 500 Casino Coins (separate from gil resale value).",
    "availability": "all"
  },
  {
    "id": "itm-shuffle-123",
    "name": "Shuffle",
    "type": "Specialty Item",
    "price": "50 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-shuffle-common-124",
    "name": "Shuffle (Common)",
    "type": "Specialty Item",
    "price": "200 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-shuffle-graded-125",
    "name": "Shuffle (Graded)",
    "type": "Specialty Item",
    "price": "200 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-chocoboost-126",
    "name": "Chocoboost",
    "type": "Specialty Item",
    "price": "200 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-chocobull-127",
    "name": "Chocobull",
    "type": "Specialty Item",
    "price": "500 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-begrimed-claw-128",
    "name": "Begrimed Claw",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "15 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-171",
        "enemyName": "Taxim",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-shattered-bone-129",
    "name": "Shattered Bone",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "15 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-042",
        "enemyName": "Gandayaks",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-045",
        "enemyName": "Gahongas",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-141",
        "enemyName": "Lucidon",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-moistened-scale-130",
    "name": "Moistened Scale",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "15 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-023",
        "enemyName": "Ceratosaur",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-024",
        "enemyName": "Ceratoraptor",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-099",
        "enemyName": "Oannes",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-abyssal-scale-131",
    "name": "Abyssal Scale",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "75 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-100",
        "enemyName": "Swampmonk",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-segmented-carapace-132",
    "name": "Segmented Carapace",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "15 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-170",
        "enemyName": "Strigoi",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-iron-shell-133",
    "name": "Iron Shell",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "40 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-132",
        "enemyName": "Thexteron",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-133",
        "enemyName": "Luminous Puma",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-135",
        "enemyName": "Zwerg Metrodroid",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-136",
        "enemyName": "Koboldroid Yin",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-monstrous-fang-134",
    "name": "Monstrous Fang",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "75 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-085",
        "enemyName": "Greater Behemoth",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-sinister-fang-135",
    "name": "Sinister Fang",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "110 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-086",
        "enemyName": "Reaver",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-097",
        "enemyName": "Gancanagh",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-098",
        "enemyName": "Gancanagh Ace",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-145",
        "enemyName": "Proto-behemoth",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-scaled-wing-136",
    "name": "Scaled Wing",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "40 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-035",
        "enemyName": "Fachan",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-036",
        "enemyName": "Unsaganashi",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-abominable-wing-137",
    "name": "Abominable Wing",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "75 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-139",
        "enemyName": "Vespid Soldier",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-molted-tail-138",
    "name": "Molted Tail",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "15 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-049",
        "enemyName": "Triffid",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-052",
        "enemyName": "Mandrake",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-053",
        "enemyName": "Necrosis",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-063",
        "enemyName": "Vouivre",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-138",
        "enemyName": "Vespid",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-140",
        "enemyName": "Frag Leech",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-thickened-hide-139",
    "name": "Thickened Hide",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "40 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-037",
        "enemyName": "Amanojaku",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-038",
        "enemyName": "Notsugo",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-fractured-horn-140",
    "name": "Fractured Horn",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "15 gil",
    "availability": "all"
  },
  {
    "id": "itm-spined-horn-141",
    "name": "Spined Horn",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "40 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-016",
        "enemyName": "Mánagarmr",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-chocobo-plume-142",
    "name": "Chocobo Plume",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "20 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-118",
        "enemyName": "Chocobo",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-119",
        "enemyName": "White Chocobo",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-120",
        "enemyName": "Black Chocobo",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-121",
        "enemyName": "Blue Chocobo",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-122",
        "enemyName": "Red Chocobo",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-123",
        "enemyName": "Green Chocobo",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-124",
        "enemyName": "Purple Chocobo",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "itm-chocobo-tail-feather-143",
    "name": "Chocobo Tail Feather",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "50 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-105",
        "enemyName": "Cactuar",
        "slot": "Rare",
        "rate": "3%"
      },
      {
        "enemyId": "bestiary-106",
        "enemyName": "Giant Cactuar",
        "slot": "Rare",
        "rate": "3%"
      },
      {
        "enemyId": "bestiary-108",
        "enemyName": "Cactuaroni",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-109",
        "enemyName": "Flowering Cactuar",
        "slot": "Rare",
        "rate": "3%"
      }
    ]
  },
  {
    "id": "itm-enigmatic-fluid-144",
    "name": "Enigmatic Fluid",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "40 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-039",
        "enemyName": "Apotamkin",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-transparent-ooze-145",
    "name": "Transparent Ooze",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "75 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-143",
        "enemyName": "Flanitor",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-144",
        "enemyName": "Flanborg",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-sunpetal-146",
    "name": "Sunpetal",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "1,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-104",
        "enemyName": "Microchu",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-moonblossom-seed-147",
    "name": "Moonblossom Seed",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "6,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-067",
        "enemyName": "Xolotl",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-068",
        "enemyName": "Miquiztli",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-069",
        "enemyName": "Tezcatlipoca",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "itm-starblossom-seed-148",
    "name": "Starblossom Seed",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "13,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-033",
        "enemyName": "Bamapama",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-034",
        "enemyName": "Mimi",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-succulent-fruit-149",
    "name": "Succulent Fruit",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "5 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-14",
        "enemyName": "Ultros",
        "slot": "Common"
      }
    ]
  },
  {
    "id": "itm-malodorous-fruit-150",
    "name": "Malodorous Fruit",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "5 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-dlc-14",
        "enemyName": "Ultros",
        "slot": "Rare"
      }
    ]
  },
  {
    "id": "itm-pot-shard-151",
    "name": "Pot Shard",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "100 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-051",
        "enemyName": "Dendrobium",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-114",
        "enemyName": "Cait Sith",
        "slot": "Rare",
        "rate": "10%"
      }
    ]
  },
  {
    "id": "itm-fractal-pot-152",
    "name": "Fractal Pot",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "500 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-115",
        "enemyName": "Mewmao",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-116",
        "enemyName": "Schrodinger",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-analog-circuit-153",
    "name": "Analog Circuit",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "90 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-126",
        "enemyName": "Orion",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-129",
        "enemyName": "Fencer",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-130",
        "enemyName": "Dragoon",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-radial-bearing-154",
    "name": "Radial Bearing",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "160 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-153",
        "enemyName": "Pulsework Knight",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-155",
        "enemyName": "Hoplite",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-thrust-bearing-155",
    "name": "Thrust Bearing",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "420 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-154",
        "enemyName": "Pulsework Gladiator",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-156",
        "enemyName": "Testudo",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-163",
        "enemyName": "Cloudburst",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-165",
        "enemyName": "Debris",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-cie-th-tear-156",
    "name": "Cie'th Tear",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "15 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-169",
        "enemyName": "Ghast",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-179",
        "enemyName": "Chonchon",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-182",
        "enemyName": "Seeker",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-tear-of-remorse-157",
    "name": "Tear of Remorse",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "75 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-168",
        "enemyName": "Ghoul",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-170",
        "enemyName": "Strigoi",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-171",
        "enemyName": "Taxim",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-173",
        "enemyName": "Geiseric",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-177",
        "enemyName": "Nelapsi",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-180",
        "enemyName": "Cocytus",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-tear-of-woe-158",
    "name": "Tear of Woe",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "110 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-177",
        "enemyName": "Nelapsi",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-180",
        "enemyName": "Cocytus",
        "slot": "Rare",
        "rate": "3%"
      },
      {
        "enemyId": "bestiary-183",
        "enemyName": "Yomi",
        "slot": "Common",
        "rate": "40%"
      },
      {
        "enemyId": "bestiary-184",
        "enemyName": "Zenobia",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-186",
        "enemyName": "Gorgyra",
        "slot": "Common",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "itm-superconductor-159",
    "name": "Superconductor",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "420 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-128",
        "enemyName": "Yeoman",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-millerite-160",
    "name": "Millerite",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "150 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-019",
        "enemyName": "Bloodfang Bass",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-020",
        "enemyName": "Breshan Bass",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-056",
        "enemyName": "Calautidon",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-127",
        "enemyName": "Viking",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-131",
        "enemyName": "Lancer",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-rhodochrosite-161",
    "name": "Rhodochrosite",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "400 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-040",
        "enemyName": "Yaksha",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-041",
        "enemyName": "Yakshini",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-050",
        "enemyName": "Clematis",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-164",
        "enemyName": "Tempest",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "itm-cobaltite-162",
    "name": "Cobaltite",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "800 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-066",
        "enemyName": "Illuyankas",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-161",
        "enemyName": "Circuitron",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-166",
        "enemyName": "Grenade",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-scarletite-163",
    "name": "Scarletite",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "17,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-011",
        "enemyName": "Pacos Amethyst",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-012",
        "enemyName": "Pacos Luvulite",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-113",
        "enemyName": "Don Tonberry",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-187",
        "enemyName": "Raspatil",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-adamantite-164",
    "name": "Adamantite",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-070",
        "enemyName": "Long Gui",
        "slot": "Rare",
        "rate": "5%"
      }
    ],
    "note": "Drop from Long Gui (Archylte Steppe — Sunny) or prize in Ushumgal Derby chocobo race; needed for Arcus Chronica & In Paradisum."
  },
  {
    "id": "itm-dark-matter-165",
    "name": "Dark Matter",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "5,000 gil",
    "availability": "all",
    "note": "Won from Havoc Stakes chocobo race (Serendipity) or rare synthesis/farm reward."
  },
  {
    "id": "itm-trapezohedron-166",
    "name": "Trapezohedron",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "80,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-183",
        "enemyName": "Yomi",
        "slot": "Rare",
        "rate": "5%"
      }
    ],
    "note": "Rare drop from Yomi (Archylte Steppe — Stormy); needed for Sagittarius & Mac an Luin (base resale 80,000 gil; 88,000 with Haggler)."
  },
  {
    "id": "itm-gold-nugget-167",
    "name": "Gold Nugget",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "7,500 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-199",
        "enemyName": "Proto fal'Cie Adam (Even battles)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-200",
        "enemyName": "Right Manipulator (Even battles)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-201",
        "enemyName": "Left Manipulator (Even battles)",
        "slot": "Common",
        "rate": "50%"
      }
    ]
  },
  {
    "id": "itm-platinum-ingot-168",
    "name": "Platinum Ingot",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "50,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-011",
        "enemyName": "Pacos Amethyst",
        "slot": "Rare",
        "rate": "1%"
      },
      {
        "enemyId": "bestiary-012",
        "enemyName": "Pacos Luvulite",
        "slot": "Rare",
        "rate": "1%"
      }
    ],
    "note": "High-value gil sale item (base resale 50,000 gil; 55,000 with Haggler)."
  },
  {
    "id": "itm-chronomist-169",
    "name": "Chronomist",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "1 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-053",
        "enemyName": "Necrosis",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-073",
        "enemyName": "Flangonzola",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-088",
        "enemyName": "Narasimha",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-102",
        "enemyName": "Sahagin Prince",
        "slot": "Rare",
        "rate": "2%"
      }
    ]
  },
  {
    "id": "itm-mutant-extract-170",
    "name": "Mutant Extract",
    "type": "Component",
    "price": "Not sold",
    "sellValue": "1 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-075",
        "enemyName": "Garganzola",
        "slot": "Rare",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-081",
        "enemyName": "Mutantomato",
        "slot": "Rare",
        "rate": "100%"
      }
    ]
  },
  {
    "id": "itm-potent-droplet-171",
    "name": "Potent Droplet",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "10 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-002",
        "enemyName": "Clione",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-015",
        "enemyName": "Uridimmu",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-029",
        "enemyName": "Gremlin",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-030",
        "enemyName": "Garchimacera",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-060",
        "enemyName": "Spiranthes",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-062",
        "enemyName": "Svarog",
        "slot": "Common",
        "rate": "40%"
      },
      {
        "enemyId": "bestiary-076",
        "enemyName": "Miniflan",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-090",
        "enemyName": "Goblin Chieftain",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-114",
        "enemyName": "Cait Sith",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-130",
        "enemyName": "Dragoon",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-potent-bolt-172",
    "name": "Potent Bolt",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "10 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Bresha Ruins -005 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-134",
        "enemyName": "Zwerg Scandroid",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-151",
        "enemyName": "Atlas (Weakened)",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-153",
        "enemyName": "Pulsework Knight",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-155",
        "enemyName": "Hoplite",
        "slot": "Common",
        "rate": "40%"
      }
    ]
  },
  {
    "id": "itm-potent-sliver-173",
    "name": "Potent Sliver",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "20 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-005",
        "enemyName": "Chelicerata",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-013",
        "enemyName": "Silver Lobo",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-023",
        "enemyName": "Ceratosaur",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-024",
        "enemyName": "Ceratoraptor",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-032",
        "enemyName": "Ahriman",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-037",
        "enemyName": "Amanojaku",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-038",
        "enemyName": "Notsugo",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-049",
        "enemyName": "Triffid",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-056",
        "enemyName": "Calautidon",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-057",
        "enemyName": "Crawler",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-063",
        "enemyName": "Vouivre",
        "slot": "Common",
        "rate": "40%"
      },
      {
        "enemyId": "bestiary-071",
        "enemyName": "Flanbanero",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-074",
        "enemyName": "Flandit",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-084",
        "enemyName": "Feral Behemoth",
        "slot": "Common",
        "rate": "75%"
      },
      {
        "enemyId": "bestiary-086",
        "enemyName": "Reaver",
        "slot": "Common",
        "rate": "40%"
      },
      {
        "enemyId": "bestiary-088",
        "enemyName": "Narasimha",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-132",
        "enemyName": "Thexteron",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-133",
        "enemyName": "Luminous Puma",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-141",
        "enemyName": "Lucidon",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-potent-chip-174",
    "name": "Potent Chip",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "20 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-126",
        "enemyName": "Orion",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-136",
        "enemyName": "Koboldroid Yin",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-140",
        "enemyName": "Frag Leech",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-148",
        "enemyName": "Pink Lily",
        "slot": "Common",
        "rate": "15%"
      }
    ]
  },
  {
    "id": "itm-potent-orb-175",
    "name": "Potent Orb",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "30 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-003",
        "enemyName": "Pleuston",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-009",
        "enemyName": "Gogmagog (Third battle (700 AF))",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-033",
        "enemyName": "Bamapama",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-034",
        "enemyName": "Mimi",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-039",
        "enemyName": "Apotamkin",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-043",
        "enemyName": "Vodianoi",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-046",
        "enemyName": "Samovira",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-072",
        "enemyName": "Seeping Brie",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-075",
        "enemyName": "Garganzola",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-081",
        "enemyName": "Mutantomato",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-085",
        "enemyName": "Greater Behemoth",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-095",
        "enemyName": "Buccaboo",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-096",
        "enemyName": "Buccaboo Ace",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-101",
        "enemyName": "Apkallu",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-105",
        "enemyName": "Cactuar",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-106",
        "enemyName": "Giant Cactuar",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-116",
        "enemyName": "Schrodinger",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-125",
        "enemyName": "Faeryl",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-147",
        "enemyName": "Kalavinka",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-168",
        "enemyName": "Ghoul",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-potent-engine-176",
    "name": "Potent Engine",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "30 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-091",
        "enemyName": "Munchkin",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-092",
        "enemyName": "Munchkin Maestro",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-129",
        "enemyName": "Fencer",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-143",
        "enemyName": "Flanitor",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-144",
        "enemyName": "Flanborg",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-148",
        "enemyName": "Pink Lily",
        "slot": "Rare",
        "rate": "3%"
      }
    ]
  },
  {
    "id": "itm-potent-essence-177",
    "name": "Potent Essence",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "40 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-003",
        "enemyName": "Pleuston",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-016",
        "enemyName": "Mánagarmr",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-021",
        "enemyName": "Hedge Frog",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-022",
        "enemyName": "Mud Frog",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-054",
        "enemyName": "Navidon",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-058",
        "enemyName": "Caterchipillar",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-080",
        "enemyName": "Pink Miniflan",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-100",
        "enemyName": "Swampmonk",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-108",
        "enemyName": "Cactuaroni",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-109",
        "enemyName": "Flowering Cactuar",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-potent-booster-178",
    "name": "Potent Booster",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "40 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-006",
        "enemyName": "Pantopoda",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-107",
        "enemyName": "Metallicactuar",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-111",
        "enemyName": "Metal Gigantuar",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-128",
        "enemyName": "Yeoman",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-potent-crystal-179",
    "name": "Potent Crystal",
    "type": "Monster Material",
    "price": "8,000 gil",
    "sellValue": "50 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Valhalla -Year Unknown-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-082",
        "enemyName": "Royal Ripeness (First battle (Initial Story))",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-104",
        "enemyName": "Microchu",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-110",
        "enemyName": "Gigantuar",
        "slot": "Common",
        "rate": "100%"
      }
    ],
    "note": "Grade 5 Monster Material — unlocks globally at Chocolina on clear data (after story finish)."
  },
  {
    "id": "itm-potent-generator-180",
    "name": "Potent Generator",
    "type": "Monster Material",
    "price": "8,000 gil",
    "sellValue": "50 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Valhalla -Year Unknown-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-150",
        "enemyName": "Atlas (Full power)",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-172",
        "enemyName": "Vampire",
        "slot": "Common",
        "rate": "20%"
      }
    ],
    "note": "Grade 5 Mechanical Monster Material — unlocks globally at Chocolina on clear data (after story finish)."
  },
  {
    "id": "itm-vitality-droplet-181",
    "name": "Vitality Droplet",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "40 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-032",
        "enemyName": "Ahriman",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-146",
        "enemyName": "Garuda",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "itm-vitality-bolt-182",
    "name": "Vitality Bolt",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "40 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "itm-vitality-sliver-183",
    "name": "Vitality Sliver",
    "type": "Monster Material",
    "price": "400 gil",
    "sellValue": "200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -400 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-018",
        "enemyName": "Albino Lobo",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-028",
        "enemyName": "Chunerpeton",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-031",
        "enemyName": "Imp",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-055",
        "enemyName": "Bunkerbeast",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-071",
        "enemyName": "Flanbanero",
        "slot": "Rare",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-072",
        "enemyName": "Seeping Brie",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-073",
        "enemyName": "Flangonzola",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-076",
        "enemyName": "Miniflan",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-vitality-chip-184",
    "name": "Vitality Chip",
    "type": "Monster Material",
    "price": "400 gil",
    "sellValue": "200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -400 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-131",
        "enemyName": "Lancer",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-154",
        "enemyName": "Pulsework Gladiator",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-vitality-orb-185",
    "name": "Vitality Orb",
    "type": "Monster Material",
    "price": "800 gil",
    "sellValue": "400 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-017",
        "enemyName": "Ugallu",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-043",
        "enemyName": "Vodianoi",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-046",
        "enemyName": "Samovira",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-055",
        "enemyName": "Bunkerbeast",
        "slot": "Rare",
        "rate": "3%"
      },
      {
        "enemyId": "bestiary-068",
        "enemyName": "Miquiztli",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-123",
        "enemyName": "Green Chocobo",
        "slot": "Rare",
        "rate": "3%"
      }
    ]
  },
  {
    "id": "itm-vitality-engine-186",
    "name": "Vitality Engine",
    "type": "Monster Material",
    "price": "800 gil",
    "sellValue": "400 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-135",
        "enemyName": "Zwerg Metrodroid",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-vitality-essence-187",
    "name": "Vitality Essence",
    "type": "Monster Material",
    "price": "2,600 gil",
    "sellValue": "1,300 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-078",
        "enemyName": "Yellow Miniflan",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-094",
        "enemyName": "Major Moblin",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-vitality-booster-188",
    "name": "Vitality Booster",
    "type": "Monster Material",
    "price": "2,600 gil",
    "sellValue": "1,300 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-092",
        "enemyName": "Munchkin Maestro",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-167",
        "enemyName": "Dreadnought",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-vitality-crystal-189",
    "name": "Vitality Crystal",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-083",
        "enemyName": "Royal Ripeness (Full Power (Unweakened / Paradox #3))",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-dlc-20",
        "enemyName": "Lieutenant Amodar",
        "slot": "Common"
      },
      {
        "enemyId": "bestiary-dlc-22",
        "enemyName": "Snow",
        "slot": "Common",
        "rate": "25% (reported)"
      }
    ],
    "note": "Grade 5 Monster Material — never sold by Chocolina; farm via enemy drops."
  },
  {
    "id": "itm-vitality-generator-190",
    "name": "Vitality Generator",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-178",
        "enemyName": "Varcolaci",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-205",
        "enemyName": "Proto fal'Cie Adam (Paradox Scope)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-dlc-13",
        "enemyName": "Typhon",
        "slot": "Rare"
      }
    ]
  },
  {
    "id": "itm-power-droplet-191",
    "name": "Power Droplet",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "40 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-061",
        "enemyName": "Exoray",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-power-bolt-192",
    "name": "Power Bolt",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "40 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-127",
        "enemyName": "Viking",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-157",
        "enemyName": "Scutari",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-power-sliver-193",
    "name": "Power Sliver",
    "type": "Monster Material",
    "price": "400 gil",
    "sellValue": "200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -400 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-002",
        "enemyName": "Clione",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-013",
        "enemyName": "Silver Lobo",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-019",
        "enemyName": "Bloodfang Bass",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-027",
        "enemyName": "Pitterpatter",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-042",
        "enemyName": "Gandayaks",
        "slot": "Common",
        "rate": "33%"
      },
      {
        "enemyId": "bestiary-048",
        "enemyName": "Barbed Specter",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-057",
        "enemyName": "Crawler",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-065",
        "enemyName": "Deathgaze",
        "slot": "Common",
        "rate": "15%"
      },
      {
        "enemyId": "bestiary-074",
        "enemyName": "Flandit",
        "slot": "Rare",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-099",
        "enemyName": "Oannes",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-power-chip-194",
    "name": "Power Chip",
    "type": "Monster Material",
    "price": "400 gil",
    "sellValue": "200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -400 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-084",
        "enemyName": "Feral Behemoth",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-157",
        "enemyName": "Scutari",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-power-orb-195",
    "name": "Power Orb",
    "type": "Monster Material",
    "price": "800 gil",
    "sellValue": "400 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-027",
        "enemyName": "Pitterpatter",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-048",
        "enemyName": "Barbed Specter",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-095",
        "enemyName": "Buccaboo",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-096",
        "enemyName": "Buccaboo Ace",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-112",
        "enemyName": "Tonberry",
        "slot": "Common",
        "rate": "25%"
      }
    ]
  },
  {
    "id": "itm-power-engine-196",
    "name": "Power Engine",
    "type": "Monster Material",
    "price": "800 gil",
    "sellValue": "400 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-040",
        "enemyName": "Yaksha",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-041",
        "enemyName": "Yakshini",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-044",
        "enemyName": "Shaguma",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-047",
        "enemyName": "Haguma",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-064",
        "enemyName": "Kanna Kamuy",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-power-essence-197",
    "name": "Power Essence",
    "type": "Monster Material",
    "price": "2,600 gil",
    "sellValue": "1,300 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-079",
        "enemyName": "Black Miniflan",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-087",
        "enemyName": "Zaghnal",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-093",
        "enemyName": "Moblin",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-power-booster-198",
    "name": "Power Booster",
    "type": "Monster Material",
    "price": "2,600 gil",
    "sellValue": "1,300 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-044",
        "enemyName": "Shaguma",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-047",
        "enemyName": "Haguma",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-091",
        "enemyName": "Munchkin",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-166",
        "enemyName": "Grenade",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-167",
        "enemyName": "Dreadnought",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-power-crystal-199",
    "name": "Power Crystal",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-022",
        "enemyName": "Mud Frog",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-093",
        "enemyName": "Moblin",
        "slot": "Rare",
        "rate": "3%"
      },
      {
        "enemyId": "bestiary-174",
        "enemyName": "Fomoire",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-dlc-16",
        "enemyName": "Gilgamesh",
        "slot": "Common"
      }
    ],
    "note": "Grade 5 Monster Material — never sold by Chocolina; farm via enemy drops (e.g. Microchu / Behemoth / Archylte Steppe)."
  },
  {
    "id": "itm-power-generator-200",
    "name": "Power Generator",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-176",
        "enemyName": "Malebranche",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-206",
        "enemyName": "Right Manipulator (Paradox Scope)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-207",
        "enemyName": "Left Manipulator (Paradox Scope)",
        "slot": "Common",
        "rate": "50%"
      },
      {
        "enemyId": "bestiary-dlc-15",
        "enemyName": "Omega",
        "slot": "Common",
        "rate": "33% (reported)"
      }
    ]
  },
  {
    "id": "itm-mana-droplet-201",
    "name": "Mana Droplet",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "40 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-028",
        "enemyName": "Chunerpeton",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-061",
        "enemyName": "Exoray",
        "slot": "Rare",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-137",
        "enemyName": "Koboldroid Yang",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-mana-bolt-202",
    "name": "Mana Bolt",
    "type": "Monster Material",
    "price": "80 gil",
    "sellValue": "40 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Yaschas Massif -010 AF-"
      }
    ]
  },
  {
    "id": "itm-mana-sliver-203",
    "name": "Mana Sliver",
    "type": "Monster Material",
    "price": "400 gil",
    "sellValue": "200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -400 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-005",
        "enemyName": "Chelicerata",
        "slot": "Rare",
        "rate": "10%"
      },
      {
        "enemyId": "bestiary-020",
        "enemyName": "Breshan Bass",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-031",
        "enemyName": "Imp",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-035",
        "enemyName": "Fachan",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-036",
        "enemyName": "Unsaganashi",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-045",
        "enemyName": "Gahongas",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-050",
        "enemyName": "Clematis",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-090",
        "enemyName": "Goblin Chieftain",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-137",
        "enemyName": "Koboldroid Yang",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-160",
        "enemyName": "Bomb",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-162",
        "enemyName": "Cryohedron",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-mana-chip-204",
    "name": "Mana Chip",
    "type": "Monster Material",
    "price": "400 gil",
    "sellValue": "200 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -400 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-134",
        "enemyName": "Zwerg Scandroid",
        "slot": "Rare",
        "rate": "5%"
      },
      {
        "enemyId": "bestiary-156",
        "enemyName": "Testudo",
        "slot": "Common",
        "rate": "25%"
      },
      {
        "enemyId": "bestiary-163",
        "enemyName": "Cloudburst",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-165",
        "enemyName": "Debris",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-mana-orb-205",
    "name": "Mana Orb",
    "type": "Monster Material",
    "price": "800 gil",
    "sellValue": "400 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-067",
        "enemyName": "Xolotl",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-102",
        "enemyName": "Sahagin Prince",
        "slot": "Common",
        "rate": "20%"
      }
    ]
  },
  {
    "id": "itm-mana-engine-206",
    "name": "Mana Engine",
    "type": "Monster Material",
    "price": "800 gil",
    "sellValue": "400 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-139",
        "enemyName": "Vespid Soldier",
        "slot": "Common",
        "rate": "30%"
      }
    ]
  },
  {
    "id": "itm-mana-essence-207",
    "name": "Mana Essence",
    "type": "Monster Material",
    "price": "2,600 gil",
    "sellValue": "1,300 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ],
    "droppedBy": [
      {
        "enemyId": "bestiary-077",
        "enemyName": "Blue Miniflan",
        "slot": "Common",
        "rate": "100%"
      },
      {
        "enemyId": "bestiary-097",
        "enemyName": "Gancanagh",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-115",
        "enemyName": "Mewmao",
        "slot": "Common",
        "rate": "30%"
      },
      {
        "enemyId": "bestiary-117",
        "enemyName": "Forked Cat",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-117",
        "enemyName": "Forked Cat",
        "slot": "Rare",
        "rate": "5%"
      }
    ]
  },
  {
    "id": "itm-mana-booster-208",
    "name": "Mana Booster",
    "type": "Monster Material",
    "price": "2,600 gil",
    "sellValue": "1,300 gil",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Monster Materials",
        "triggerEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "itm-mana-crystal-209",
    "name": "Mana Crystal",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-021",
        "enemyName": "Hedge Frog",
        "slot": "Rare",
        "rate": "2%"
      },
      {
        "enemyId": "bestiary-181",
        "enemyName": "Ispusteke",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-dlc-19",
        "enemyName": "Nabaat",
        "slot": "Common"
      },
      {
        "enemyId": "bestiary-dlc-21",
        "enemyName": "Lightning",
        "slot": "Common"
      }
    ],
    "note": "Grade 5 Monster Material — never sold by Chocolina; farm via enemy drops."
  },
  {
    "id": "itm-mana-generator-210",
    "name": "Mana Generator",
    "type": "Monster Material",
    "price": "Not sold",
    "sellValue": "4,000 gil",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-175",
        "enemyName": "Wladislaus",
        "slot": "Common",
        "rate": "20%"
      },
      {
        "enemyId": "bestiary-dlc-13",
        "enemyName": "Typhon",
        "slot": "Common"
      },
      {
        "enemyId": "bestiary-dlc-17",
        "enemyName": "PuPu",
        "slot": "Common"
      }
    ]
  },
  {
    "id": "itm-blue-flower-211",
    "name": "Blue Flower",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-pink-flower-212",
    "name": "Pink Flower",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-golden-flower-213",
    "name": "Golden Flower",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-white-flower-214",
    "name": "White Flower",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-purple-flower-215",
    "name": "Purple Flower",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-crimson-flower-216",
    "name": "Crimson Flower",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-pink-ribbon-217",
    "name": "Pink Ribbon",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-aqua-ribbon-218",
    "name": "Aqua Ribbon",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-yellow-ribbon-219",
    "name": "Yellow Ribbon",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-yellow-bow-tie-220",
    "name": "Yellow Bow Tie",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-orange-bow-tie-221",
    "name": "Orange Bow Tie",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-red-bow-tie-222",
    "name": "Red Bow Tie",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-yellow-rimmed-glasses-223",
    "name": "Yellow-Rimmed Glasses",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-pink-rimmed-glasses-224",
    "name": "Pink-Rimmed Glasses",
    "type": "Adornment",
    "price": "3,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-black-rimmed-glasses-225",
    "name": "Black-Rimmed Glasses",
    "type": "Adornment",
    "price": "3,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gold-shades-226",
    "name": "Gold Shades",
    "type": "Adornment",
    "price": "3,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-violet-shades-227",
    "name": "Violet Shades",
    "type": "Adornment",
    "price": "3,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-vacationer-s-shades-228",
    "name": "Vacationer's Shades",
    "type": "Adornment",
    "price": "3,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-crown-229",
    "name": "Crown",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-coronet-230",
    "name": "Coronet",
    "type": "Adornment",
    "price": "5,000 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "itm-orange-newsboy-cap-231",
    "name": "Orange Newsboy Cap",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-pink-newsboy-cap-232",
    "name": "Pink Newsboy Cap",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-sky-blue-newsboy-cap-233",
    "name": "Sky Blue Newsboy Cap",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-red-silk-hat-234",
    "name": "Red Silk Hat",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-sky-blue-silk-hat-235",
    "name": "Sky Blue Silk Hat",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silk-hat-236",
    "name": "Silk Hat",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-train-conductor-beret-237",
    "name": "Train Conductor Beret",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-train-conductor-cap-238",
    "name": "Train Conductor Cap",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-chef-s-hat-239",
    "name": "Chef's Hat",
    "type": "Adornment",
    "price": "1,000 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "itm-onion-knight-s-helm-240",
    "name": "Onion Knight's Helm",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-academic-s-hat-241",
    "name": "Academic's Hat",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-red-mage-s-chapeau-242",
    "name": "Red Mage's Chapeau",
    "type": "Adornment",
    "price": "10,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-party-hat-243",
    "name": "Party Hat",
    "type": "Adornment",
    "price": "10,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-wizard-s-hat-244",
    "name": "Wizard's Hat",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-blue-mage-s-chapeau-245",
    "name": "Blue Mage's Chapeau",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-pink-party-hat-246",
    "name": "Pink Party Hat",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-party-hat-247",
    "name": "Blue Party Hat",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-tranquil-headdress-248",
    "name": "Tranquil Headdress",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-whimsical-headdress-249",
    "name": "Whimsical Headdress",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-headdress-of-courage-250",
    "name": "Headdress of Courage",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-blue-moogle-bobble-251",
    "name": "Blue Moogle Bobble",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-pink-moogle-bobble-252",
    "name": "Pink Moogle Bobble",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-blue-feather-hairpin-253",
    "name": "Blue Feather Hairpin",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-dusk-feather-hairpin-254",
    "name": "Dusk Feather Hairpin",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-chocobo-feather-pin-255",
    "name": "Chocobo Feather Pin",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-light-bulb-256",
    "name": "Light Bulb",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-beacon-257",
    "name": "Blue Beacon",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-red-beacon-258",
    "name": "Red Beacon",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-orange-beacon-259",
    "name": "Orange Beacon",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-youthful-parasol-260",
    "name": "Youthful Parasol",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-sentimental-parasol-261",
    "name": "Sentimental Parasol",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-summery-parasol-262",
    "name": "Summery Parasol",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-propeller-263",
    "name": "Blue Propeller",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-red-propeller-264",
    "name": "Red Propeller",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-yellow-propeller-265",
    "name": "Yellow Propeller",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gold-windup-key-266",
    "name": "Gold Windup Key",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-silver-windup-key-267",
    "name": "Silver Windup Key",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-afro-268",
    "name": "Afro",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-halo-269",
    "name": "Halo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-zwerg-ring-270",
    "name": "Zwerg Ring",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-fragment-crystal-271",
    "name": "Fragment Crystal",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gold-gear-272",
    "name": "Gold Gear",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silver-gear-273",
    "name": "Silver Gear",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-shooting-star-274",
    "name": "Shooting Star",
    "type": "Adornment",
    "price": "1,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-cute-heart-275",
    "name": "Cute Heart",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-gold-anchor-276",
    "name": "Gold Anchor",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-musical-bell-277",
    "name": "Musical Bell",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "itm-bandaid-278",
    "name": "Bandaid",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-bunny-ears-279",
    "name": "Bunny Ears",
    "type": "Adornment",
    "price": "10,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-ripe-apple-280",
    "name": "Ripe Apple",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-tonberry-s-lantern-281",
    "name": "Tonberry's Lantern",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-pumpkin-head-282",
    "name": "Pumpkin Head",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-lucky-clover-283",
    "name": "Lucky Clover",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-suspicious-mushroom-284",
    "name": "Suspicious Mushroom",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-toxic-mushroom-285",
    "name": "Toxic Mushroom",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-delicious-mushroom-286",
    "name": "Delicious Mushroom",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-white-tree-287",
    "name": "White Tree",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-festive-tree-288",
    "name": "Festive Tree",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-tropical-tree-289",
    "name": "Tropical Tree",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-butterfly-290",
    "name": "Blue Butterfly",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-yellow-butterfly-291",
    "name": "Yellow Butterfly",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-orange-butterfly-292",
    "name": "Orange Butterfly",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-strawberry-ice-cream-293",
    "name": "Strawberry Ice Cream",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "itm-rum-raisin-ice-cream-294",
    "name": "Rum Raisin Ice Cream",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "itm-mint-chip-ice-cream-295",
    "name": "Mint Chip Ice Cream",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Augusta Tower -200 AF-",
        "exclusiveEra": "Bresha Ruins -005 AF-"
      }
    ]
  },
  {
    "id": "itm-single-horn-296",
    "name": "Single Horn",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-antler-297",
    "name": "Antler",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-white-bushy-mustache-298",
    "name": "White Bushy Mustache",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-brown-bushy-mustache-299",
    "name": "Brown Bushy Mustache",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-bushy-mustache-300",
    "name": "Bushy Mustache",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-masquerade-mask-301",
    "name": "Masquerade Mask",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-queen-s-mask-302",
    "name": "Queen's Mask",
    "type": "Adornment",
    "price": "3,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-carnival-mask-303",
    "name": "Carnival Mask",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-summoner-s-mask-304",
    "name": "Summoner's Mask",
    "type": "Adornment",
    "price": "5,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-serah-mask-305",
    "name": "Serah Mask",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-mog-mask-306",
    "name": "Mog Mask",
    "type": "Adornment",
    "price": "10,000 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "itm-lightning-mask-307",
    "name": "Lightning Mask",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-retro-serah-mask-308",
    "name": "Retro Serah Mask",
    "type": "Adornment",
    "price": "10,000 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "itm-retro-mog-mask-309",
    "name": "Retro Mog Mask",
    "type": "Adornment",
    "price": "10,000 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "itm-retro-lightning-mask-310",
    "name": "Retro Lightning Mask",
    "type": "Adornment",
    "price": "10,000 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Valhalla -Year Unknown-",
        "exclusiveEra": "Sunleth Waterscape -300 AF-"
      }
    ]
  },
  {
    "id": "itm-crystal-rose-311",
    "name": "Crystal Rose",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-crystal-apple-312",
    "name": "Crystal Apple",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-crystal-petal-313",
    "name": "Crystal Petal",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-crystal-feather-314",
    "name": "Crystal Feather",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-crystal-heart-315",
    "name": "Crystal Heart",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-crystal-tear-316",
    "name": "Crystal Tear",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-crystal-star-317",
    "name": "Crystal Star",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-mog-figurine-318",
    "name": "Mog Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-carbuncle-figurine-319",
    "name": "Carbuncle Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-cactuar-figurine-320",
    "name": "Cactuar Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-cute-cactuar-figurine-321",
    "name": "Cute Cactuar Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-mini-flan-figurine-322",
    "name": "Mini Flan Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-tonberry-figurine-323",
    "name": "Tonberry Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-woolly-sheep-figurine-324",
    "name": "Woolly Sheep Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-chocobo-figurine-325",
    "name": "Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-red-chocobo-figurine-326",
    "name": "Red Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-chocobo-figurine-327",
    "name": "Blue Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-purple-chocobo-figurine-328",
    "name": "Purple Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-white-chocobo-figurine-329",
    "name": "White Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-black-chocobo-figurine-330",
    "name": "Black Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gold-chocobo-figurine-331",
    "name": "Gold Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silver-chocobo-figurine-332",
    "name": "Silver Chocobo Figurine",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-chocobo-chick-333",
    "name": "Chocobo Chick",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-red-chocobo-chick-334",
    "name": "Red Chocobo Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-chocobo-chick-335",
    "name": "Blue Chocobo Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-purple-chocobo-chick-336",
    "name": "Purple Chocobo Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-white-chocobo-chick-337",
    "name": "White Chocobo Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-black-chocobo-chick-338",
    "name": "Black Chocobo Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gold-chocobo-chick-339",
    "name": "Gold Chocobo Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silver-chocobo-chick-340",
    "name": "Silver Chocobo Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-yellow-chick-in-afro-341",
    "name": "Yellow Chick in Afro",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-118",
        "enemyName": "Chocobo",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "itm-afro-red-chick-342",
    "name": "Afro & Red Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-122",
        "enemyName": "Red Chocobo",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "itm-afro-blue-chick-343",
    "name": "Afro & Blue Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-121",
        "enemyName": "Blue Chocobo",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "itm-afro-purple-chick-344",
    "name": "Afro & Purple Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-124",
        "enemyName": "Purple Chocobo",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "itm-afro-white-chick-345",
    "name": "Afro & White Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-119",
        "enemyName": "White Chocobo",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "itm-afro-black-chick-346",
    "name": "Afro & Black Chick",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all",
    "droppedBy": [
      {
        "enemyId": "bestiary-120",
        "enemyName": "Black Chocobo",
        "slot": "Rare",
        "rate": "1%"
      }
    ]
  },
  {
    "id": "itm-afro-gold-chick-347",
    "name": "Afro & Gold Chick",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-afro-silver-chick-348",
    "name": "Afro & Silver Chick",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-mog-s-clock-349",
    "name": "Mog's Clock",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-staff-of-judgment-350",
    "name": "Staff of Judgment",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-grudge-knife-351",
    "name": "Grudge Knife",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-caius-s-sword-352",
    "name": "Caius's Sword",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-frying-pan-353",
    "name": "Frying Pan",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-white-guitar-354",
    "name": "White Guitar",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-guitar-355",
    "name": "Blue Guitar",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-electric-guitar-356",
    "name": "Electric Guitar",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-long-gui-s-shell-357",
    "name": "Long Gui's Shell",
    "type": "Adornment",
    "price": "3,000 coins",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-adamantoise-shell-358",
    "name": "Adamantoise Shell",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-dragon-hide-backpack-359",
    "name": "Dragon Hide Backpack",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-long-gui-backpack-360",
    "name": "Long Gui Backpack",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -500 AF-",
        "exclusiveEra": "Academia -500 AF-"
      }
    ]
  },
  {
    "id": "itm-sahagin-hide-backpack-361",
    "name": "Sahagin Hide Backpack",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-moogle-wing-362",
    "name": "Moogle Wing",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-cie-th-wing-363",
    "name": "Cie'th Wing",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-aqua-fairy-wings-364",
    "name": "Aqua Fairy Wings",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-snowy-fairy-wings-365",
    "name": "Snowy Fairy Wings",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-fairy-wings-366",
    "name": "Fairy Wings",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-gold-medal-367",
    "name": "Gold Medal",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silver-medal-368",
    "name": "Silver Medal",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-bronze-medal-369",
    "name": "Bronze Medal",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-mark-of-the-l-cie-370",
    "name": "Mark of the l'Cie",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-mark-of-etro-371",
    "name": "Mark of Etro",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-mark-of-lindzei-372",
    "name": "Mark of Lindzei",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-behemoth-crest-373",
    "name": "Behemoth Crest",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-leyak-crest-374",
    "name": "Leyak Crest",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-rangda-crest-375",
    "name": "Rangda Crest",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-flower-pattern-376",
    "name": "Flower Pattern",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-black-tattoo-377",
    "name": "Black Tattoo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-pink-tattoo-378",
    "name": "Pink Tattoo",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "itm-tattoo-379",
    "name": "Tattoo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-stormy-motors-logo-380",
    "name": "Stormy Motors Logo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-unicorn-mart-logo-381",
    "name": "Unicorn Mart Logo",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-sky-blue-nora-symbol-382",
    "name": "Sky Blue NORA Symbol",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-green-nora-symbol-383",
    "name": "Green NORA Symbol",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "itm-nora-symbol-384",
    "name": "NORA Symbol",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-canned-sheep-logo-385",
    "name": "Canned Sheep Logo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-canned-coyo-logo-386",
    "name": "Canned Coyo Logo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-lebreau-s-black-tattoo-387",
    "name": "Lebreau's Black Tattoo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-lebreau-s-olive-tattoo-388",
    "name": "Lebreau's Olive Tattoo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-lebreau-s-violet-tattoo-389",
    "name": "Lebreau's Violet Tattoo",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gadot-s-black-emblem-390",
    "name": "Gadot's Black Emblem",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gadot-s-blue-emblem-391",
    "name": "Gadot's Blue Emblem",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-gadot-s-red-emblem-392",
    "name": "Gadot's Red Emblem",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-guardian-corps-badge-393",
    "name": "Guardian Corps Badge",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-guard-s-ravager-badge-394",
    "name": "Guard's Ravager Badge",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-red-commando-badge-395",
    "name": "Red Commando Badge",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-guard-s-medic-badge-396",
    "name": "Guard's Medic Badge",
    "type": "Adornment",
    "price": "3,000 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "itm-pilot-s-badge-397",
    "name": "Pilot's Badge",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-green-pilot-s-badge-398",
    "name": "Green Pilot's Badge",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-blue-pilot-s-badge-399",
    "name": "Blue Pilot's Badge",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-orange-pilot-s-badge-400",
    "name": "Orange Pilot's Badge",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-silver-psicom-spaulders-401",
    "name": "Silver PSICOM Spaulders",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-blue-psicom-spaulders-402",
    "name": "Blue PSICOM Spaulders",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-red-psicom-spaulders-403",
    "name": "Red PSICOM Spaulders",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-green-psicom-spaulders-404",
    "name": "Green PSICOM Spaulders",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-psicom-lapel-pin-405",
    "name": "PSICOM Lapel Pin",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-psicom-officer-pin-406",
    "name": "PSICOM Officer Pin",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "itm-upper-rank-insignia-407",
    "name": "Upper Rank Insignia",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "itm-lower-rank-insignia-408",
    "name": "Lower Rank Insignia",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "itm-gold-padlock-409",
    "name": "Gold Padlock",
    "type": "Adornment",
    "price": "300 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Oerba -200 AF-",
        "exclusiveEra": "Oerba -200 AF-"
      }
    ]
  },
  {
    "id": "itm-silver-padlock-410",
    "name": "Silver Padlock",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  },
  {
    "id": "itm-dajh-s-patch-411",
    "name": "Dajh's Patch",
    "type": "Adornment",
    "price": "100 gil",
    "sellValue": "—",
    "availability": "included-dlc",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Coliseum -??? AF-",
        "exclusiveEra": "Coliseum -??? AF-"
      }
    ]
  },
  {
    "id": "itm-gold-brooch-412",
    "name": "Gold Brooch",
    "type": "Adornment",
    "price": "500 gil",
    "sellValue": "—",
    "availability": "all",
    "shopOffers": [
      {
        "category": "Special",
        "triggerEra": "Academia -4XX AF-",
        "exclusiveEra": "Academia -4XX AF-"
      }
    ]
  },
  {
    "id": "itm-silver-brooch-413",
    "name": "Silver Brooch",
    "type": "Adornment",
    "price": "Not sold",
    "sellValue": "—",
    "availability": "all"
  }
];
