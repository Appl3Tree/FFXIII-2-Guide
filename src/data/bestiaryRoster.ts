import type { BestiaryEntry } from '../types/guide';

// Complete 234-entry FFXIII-2 Enemy Report roster (212 base-game entries required for Academic Rank: Monster Professor + 22 DLC Coliseum entries).
// Reconciled 1-to-1 across Final Fantasy Wiki Bestiary transcription & Gamer Corner FFXIII-2 Monsters CSV + Time Period tables.
export const BESTIARY_ROSTER: BestiaryEntry[] = [
  {
    "id": "bestiary-001",
    "slot": 1,
    "baseSlot": 1,
    "category": "Rift Beast",
    "subcategory": "Vermin",
    "name": "Nekton",
    "isDlc": false,
    "hp": "180",
    "staggerPoint": "110.0%",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "weakness": "Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-",
      "Bresha Ruins -005 AF-",
      "The Void Beyond -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-002",
    "slot": 2,
    "baseSlot": 2,
    "category": "Rift Beast",
    "subcategory": "Vermin",
    "name": "Clione",
    "isDlc": false,
    "hp": "1,980",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "20%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "Power Sliver",
    "weakness": "Deprotect, Dispel, Wound",
    "locations": [
      "Oerba -200 AF-",
      "The Archylte Steppe -Year Unknown-",
      "The Void Beyond -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-003",
    "slot": 3,
    "baseSlot": 3,
    "category": "Rift Beast",
    "subcategory": "Vermin",
    "name": "Pleuston",
    "isDlc": false,
    "hp": "6,550",
    "staggerPoint": "150.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Potent Essence",
    "weakness": "Dispel, Wound",
    "locations": [
      "New Bodhum -Year Unknown-",
      "A Dying World -700 AF-",
      "New Bodhum -700 AF-",
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-004",
    "slot": 4,
    "baseSlot": 4,
    "category": "Rift Beast",
    "subcategory": "Vermin",
    "name": "Meonekton",
    "isDlc": false,
    "hp": "960",
    "staggerPoint": "110.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "weakness": "Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-",
      "Bresha Ruins -005 AF-",
      "The Void Beyond -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-005",
    "slot": 5,
    "baseSlot": 5,
    "category": "Rift Beast",
    "subcategory": "Vermin",
    "name": "Chelicerata",
    "isDlc": false,
    "hp": "6,820",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "20%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Mana Sliver",
    "weakness": "Dispel, Wound",
    "locations": [
      "Oerba -200 AF-",
      "The Archylte Steppe -Year Unknown-",
      "The Void Beyond -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-006",
    "slot": 6,
    "baseSlot": 6,
    "category": "Rift Beast",
    "subcategory": "Vermin",
    "name": "Pantopoda",
    "isDlc": false,
    "hp": "16,500",
    "staggerPoint": "300.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Booster",
    "rareDrop": "Phoenix Blood",
    "weakness": "Dispel, Wound",
    "locations": [
      "New Bodhum -Year Unknown-",
      "A Dying World -700 AF-",
      "New Bodhum -700 AF-",
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-007",
    "slot": 7,
    "baseSlot": 7,
    "category": "Rift Beast",
    "subcategory": "Voidborn",
    "name": "Gogmagog",
    "variantLabel": "First battle",
    "isDlc": false,
    "hp": "4,200",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Power Wristband",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-008",
    "slot": 8,
    "baseSlot": 8,
    "category": "Rift Beast",
    "subcategory": "Voidborn",
    "name": "Gogmagog",
    "variantLabel": "Second battle",
    "isDlc": false,
    "hp": "4,200",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Power Wristband",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-009",
    "slot": 9,
    "baseSlot": 9,
    "category": "Rift Beast",
    "subcategory": "Voidborn",
    "name": "Gogmagog",
    "variantLabel": "Third battle (700 AF)",
    "isDlc": false,
    "hp": "146,400",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Orb",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "A Dying World -700 AF-"
    ]
  },
  {
    "id": "bestiary-010",
    "slot": 10,
    "baseSlot": 10,
    "category": "Rift Beast",
    "subcategory": "Voidborn",
    "name": "Aloeidai",
    "isDlc": false,
    "hp": "52,990",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Yaschas Massif -010 AF-"
    ]
  },
  {
    "id": "bestiary-011",
    "slot": 11,
    "baseSlot": 11,
    "category": "Rift Beast",
    "subcategory": "Crystalspawn",
    "name": "Pacos Amethyst",
    "isDlc": false,
    "hp": "250,400",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Scarletite",
    "rareDrop": "Platinum Ingot",
    "weakness": "Fire, Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-012",
    "slot": 12,
    "baseSlot": 12,
    "category": "Rift Beast",
    "subcategory": "Crystalspawn",
    "name": "Pacos Luvulite",
    "isDlc": false,
    "hp": "250,400",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Scarletite",
    "rareDrop": "Platinum Ingot",
    "weakness": "Ice, Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-dlc-01",
    "slot": 13,
    "baseSlot": null,
    "category": "Rift Beast",
    "subcategory": "Netherknight",
    "name": "Valfodr Lv. 1",
    "variantLabel": "Level 1",
    "isDlc": true,
    "hp": "5,172,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "0%",
    "commonDrop": "Leyak crystal (recovery spoil)",
    "rareDrop": "Rangda crystal (recovery spoil)",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; The One You Love: starts immediately after the first Snow victory)"
    ]
  },
  {
    "id": "bestiary-dlc-02",
    "slot": 14,
    "baseSlot": null,
    "category": "Rift Beast",
    "subcategory": "Netherknight",
    "name": "Valfodr Lv. 15",
    "variantLabel": "Level 15",
    "isDlc": true,
    "hp": "About 6.9 million (published figures differ)",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "0%",
    "commonDrop": "Silver Chocobo crystal (recovery spoil)",
    "rareDrop": "Golden Chocobo crystal (recovery spoil)",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; No Mercy for the Judged after Lv. 1; use a pre-win save or replay the DLC gate to return to a spent tier)"
    ]
  },
  {
    "id": "bestiary-dlc-03",
    "slot": 15,
    "baseSlot": null,
    "category": "Rift Beast",
    "subcategory": "Netherknight",
    "name": "Valfodr Lv. 45",
    "variantLabel": "Level 45",
    "isDlc": true,
    "hp": "About 7.7 million (published figures differ)",
    "staggerPoint": "300.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "2%",
    "commonDrop": "Cactuarama crystal (recovery spoil)",
    "rareDrop": "Cactuarina crystal (recovery spoil)",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; No Mercy for the Judged after Lv. 15; use a pre-win save or replay the DLC gate to return to a spent tier)"
    ]
  },
  {
    "id": "bestiary-dlc-04",
    "slot": 16,
    "baseSlot": null,
    "category": "Rift Beast",
    "subcategory": "Netherknight",
    "name": "Valfodr Lv. 70",
    "variantLabel": "Level 70",
    "isDlc": true,
    "hp": "8,620,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "5%",
    "commonDrop": "Nanochu crystal (recovery spoil)",
    "rareDrop": "Chichu crystal (recovery spoil)",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; No Mercy for the Judged after Lv. 45; use a pre-win save or replay the DLC gate to return to a spent tier)"
    ]
  },
  {
    "id": "bestiary-dlc-05",
    "slot": 17,
    "baseSlot": null,
    "category": "Rift Beast",
    "subcategory": "Netherknight",
    "name": "Valfodr Lv. 99",
    "variantLabel": "Level 99",
    "isDlc": true,
    "hp": "15,516,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "100%",
    "commonDrop": "Gigantuar crystal (recovery spoil)",
    "rareDrop": "Twilight Odin crystal (recovery spoil)",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; No Mercy for the Judged after Lv. 70; Lv. 99 can be repeated)"
    ]
  },
  {
    "id": "bestiary-013",
    "slot": 18,
    "baseSlot": 13,
    "category": "Feral Creature",
    "subcategory": "Beast",
    "name": "Silver Lobo",
    "isDlc": false,
    "hp": "10,847",
    "staggerPoint": "170.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "20%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Power Sliver",
    "weakness": "Ice, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-014",
    "slot": 19,
    "baseSlot": 14,
    "category": "Feral Creature",
    "subcategory": "Beast",
    "name": "Gorgonopsid",
    "isDlc": false,
    "hp": "950",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potion",
    "rareDrop": "Power Wristband",
    "weakness": "Fire, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-015",
    "slot": 20,
    "baseSlot": 15,
    "category": "Feral Creature",
    "subcategory": "Beast",
    "name": "Uridimmu",
    "isDlc": false,
    "hp": "1,600",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Remedy",
    "rareDrop": "Potent Droplet",
    "weakness": "Fire, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF-",
      "Yaschas Massif -01X AF-"
    ]
  },
  {
    "id": "bestiary-016",
    "slot": 21,
    "baseSlot": 16,
    "category": "Feral Creature",
    "subcategory": "Beast",
    "name": "Mánagarmr",
    "isDlc": false,
    "hp": "63,540",
    "staggerPoint": "500.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Essence",
    "rareDrop": "Spined Horn",
    "weakness": "Wind, Imperil, Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-017",
    "slot": 22,
    "baseSlot": 17,
    "category": "Feral Creature",
    "subcategory": "Beast",
    "name": "Ugallu",
    "isDlc": false,
    "hp": "141,200",
    "staggerPoint": "160.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Vitality Orb",
    "rareDrop": "None",
    "weakness": "KO, Wound",
    "locations": [
      "Yaschas Massif -110 AF- (western Pass of Paddra clearing; accept the Ruby hunt after the Books of Avalon and Shambala)"
    ]
  },
  {
    "id": "bestiary-018",
    "slot": 23,
    "baseSlot": 18,
    "category": "Feral Creature",
    "subcategory": "Beast",
    "name": "Albino Lobo",
    "isDlc": false,
    "hp": "3,200",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Vitality Sliver",
    "weakness": "Fire, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (after clearing the local story; try the southwest tunnels)"
    ]
  },
  {
    "id": "bestiary-019",
    "slot": 24,
    "baseSlot": 19,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Bloodfang Bass",
    "isDlc": false,
    "hp": "2,531",
    "staggerPoint": "125.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Power Sliver",
    "rareDrop": "Millerite",
    "weakness": "Fire, Lightning, Poison, Pain, Fog, Curse, Deprotect, Deshell, Imperil, Debrave, Defaith, Slow, Daze, Dispel, KO, Wound",
    "locations": [
      "Oerba -300 AF-"
    ]
  },
  {
    "id": "bestiary-020",
    "slot": 25,
    "baseSlot": 20,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Breshan Bass",
    "isDlc": false,
    "hp": "8,325",
    "staggerPoint": "160.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Millerite",
    "weakness": "Fire, Lightning, Dispel, Wound",
    "locations": [
      "Oerba -300 AF-"
    ]
  },
  {
    "id": "bestiary-021",
    "slot": 26,
    "baseSlot": 21,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Hedge Frog",
    "isDlc": false,
    "hp": "6,100",
    "staggerPoint": "130.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Essence",
    "rareDrop": "Mana Crystal",
    "weakness": "Fire, Lightning, Wind, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-022",
    "slot": 27,
    "baseSlot": 22,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Mud Frog",
    "isDlc": false,
    "hp": "36,600",
    "staggerPoint": "160.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Essence",
    "rareDrop": "Power Crystal",
    "weakness": "Lightning, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-023",
    "slot": 28,
    "baseSlot": 23,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Ceratosaur",
    "isDlc": false,
    "hp": "1,860",
    "staggerPoint": "120.0%",
    "tamedRole": "Saboteur (grade 1)",
    "tameChance": "20%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Moistened Scale",
    "weakness": "Fire, Lightning, Wind, Deprotect, Deshell, Imperil, Dispel, KO, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-"
    ]
  },
  {
    "id": "bestiary-024",
    "slot": 29,
    "baseSlot": 24,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Ceratoraptor",
    "isDlc": false,
    "hp": "8,660",
    "staggerPoint": "150.0%",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "20%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Moistened Scale",
    "weakness": "Fire, Lightning, Wind, Imperil, Dispel, KO, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-"
    ]
  },
  {
    "id": "bestiary-025",
    "slot": 30,
    "baseSlot": 25,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Spiceacilian",
    "isDlc": false,
    "hp": "130",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "20%",
    "commonDrop": "Potion",
    "rareDrop": "Potion",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-026",
    "slot": 31,
    "baseSlot": 26,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Tabasco Toad",
    "isDlc": false,
    "hp": "1,260",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potion",
    "rareDrop": "Phoenix Down",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-027",
    "slot": 32,
    "baseSlot": 27,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Pitterpatter",
    "isDlc": false,
    "hp": "7,610",
    "staggerPoint": "160.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Power Sliver",
    "rareDrop": "Power Orb",
    "weakness": "Lightning, Pain, Debrave, Defaith, Slow, Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -100 AF-"
    ]
  },
  {
    "id": "bestiary-028",
    "slot": 33,
    "baseSlot": 28,
    "category": "Feral Creature",
    "subcategory": "Terraquatic",
    "name": "Chunerpeton",
    "isDlc": false,
    "hp": "7,260",
    "staggerPoint": "180.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Vitality Sliver",
    "rareDrop": "Mana Droplet",
    "weakness": "Lightning, Debrave, Defaith, Daze, Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -110 AF-"
    ]
  },
  {
    "id": "bestiary-029",
    "slot": 34,
    "baseSlot": 29,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Gremlin",
    "isDlc": false,
    "hp": "640",
    "staggerPoint": "140.0%",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "30%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "None",
    "weakness": "Fire, Fog, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF-"
    ]
  },
  {
    "id": "bestiary-030",
    "slot": 35,
    "baseSlot": 30,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Garchimacera",
    "isDlc": false,
    "hp": "640",
    "staggerPoint": "140.0%",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "30%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "None",
    "weakness": "Ice, Fog, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF-"
    ]
  },
  {
    "id": "bestiary-031",
    "slot": 36,
    "baseSlot": 31,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Imp",
    "isDlc": false,
    "hp": "4,329",
    "staggerPoint": "135.0%",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Vitality Sliver",
    "weakness": "Dispel, Wound",
    "locations": [
      "Yaschas Massif -110 AF-"
    ]
  },
  {
    "id": "bestiary-032",
    "slot": 37,
    "baseSlot": 32,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Ahriman",
    "isDlc": false,
    "hp": "6,954",
    "staggerPoint": "140.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Vitality Droplet",
    "weakness": "Dispel, Wound",
    "locations": [
      "Yaschas Massif -100 AF-"
    ]
  },
  {
    "id": "bestiary-033",
    "slot": 38,
    "baseSlot": 33,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Bamapama",
    "isDlc": false,
    "hp": "10,590",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Starblossom Seed",
    "weakness": "Dispel, Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-034",
    "slot": 39,
    "baseSlot": 34,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Mimi",
    "isDlc": false,
    "hp": "10,590",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Starblossom Seed",
    "weakness": "Dispel, Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-035",
    "slot": 40,
    "baseSlot": 35,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Fachan",
    "isDlc": false,
    "hp": "2,400",
    "staggerPoint": "150.0%",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "25%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Scaled Wing",
    "weakness": "Wind, Deprotect, Deshell, Imperil, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-",
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-036",
    "slot": 41,
    "baseSlot": 36,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Unsaganashi",
    "isDlc": false,
    "hp": "2,400",
    "staggerPoint": "150.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "25%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Scaled Wing",
    "weakness": "Lightning, Deprotect, Deshell, Imperil, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-",
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-037",
    "slot": 42,
    "baseSlot": 37,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Amanojaku",
    "isDlc": false,
    "hp": "1,280",
    "staggerPoint": "180.0%",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Thickened Hide",
    "weakness": "Fire, Fog, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (after clearing the local story; check the southwest tunnels and nearby outdoor areas)"
    ]
  },
  {
    "id": "bestiary-038",
    "slot": 43,
    "baseSlot": 38,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Notsugo",
    "isDlc": false,
    "hp": "1,280",
    "staggerPoint": "180.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Thickened Hide",
    "weakness": "Ice, Fog, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (after clearing the local story; try the southwest tunnels)"
    ]
  },
  {
    "id": "bestiary-039",
    "slot": 44,
    "baseSlot": 39,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Apotamkin",
    "isDlc": false,
    "hp": "6,640",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "2%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Enigmatic Fluid",
    "weakness": "Curse, Wound",
    "locations": [
      "A Dying World -700 AF- (try the western areas on the return after New Bodhum)"
    ]
  },
  {
    "id": "bestiary-dlc-06",
    "slot": 45,
    "baseSlot": null,
    "category": "Feral Creature",
    "subcategory": "Spook",
    "name": "Leyak",
    "isDlc": true,
    "hp": "27,584",
    "staggerPoint": "—",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "Not from this summon; Valfodr recovery spoil",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; summoned by Valfodr Lv. 1)"
    ]
  },
  {
    "id": "bestiary-040",
    "slot": 46,
    "baseSlot": 40,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Yaksha",
    "isDlc": false,
    "hp": "11,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "15%",
    "commonDrop": "Power Engine",
    "rareDrop": "Rhodochrosite",
    "weakness": "Ice, Wind, Wound",
    "locations": [
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-041",
    "slot": 47,
    "baseSlot": 41,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Yakshini",
    "isDlc": false,
    "hp": "12,355",
    "staggerPoint": "245.0%",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Power Engine",
    "rareDrop": "Rhodochrosite",
    "weakness": "Curse, Dispel, Wound",
    "locations": [
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-042",
    "slot": 48,
    "baseSlot": 42,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Gandayaks",
    "isDlc": false,
    "hp": "6,800",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "25%",
    "commonDrop": "Power Sliver",
    "rareDrop": "Shattered Bone",
    "weakness": "Pain, Curse, Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -010 AF-",
      "Yaschas Massif -01X AF-"
    ]
  },
  {
    "id": "bestiary-043",
    "slot": 49,
    "baseSlot": 43,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Vodianoi",
    "isDlc": false,
    "hp": "23,616",
    "staggerPoint": "250.0%",
    "tamedRole": "Commando (grade 4)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Vitality Orb",
    "weakness": "Fire, Curse, Slow, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-044",
    "slot": 50,
    "baseSlot": 44,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Shaguma",
    "isDlc": false,
    "hp": "8,820",
    "staggerPoint": "500.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "5%",
    "commonDrop": "Power Engine",
    "rareDrop": "Power Booster",
    "weakness": "Fire, Wind, Wound",
    "locations": [
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-045",
    "slot": 51,
    "baseSlot": 45,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Gahongas",
    "isDlc": false,
    "hp": "4,500",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 1)",
    "tameChance": "20%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Shattered Bone",
    "weakness": "Fog, Curse, Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -010 AF-",
      "Yaschas Massif -01X AF-"
    ]
  },
  {
    "id": "bestiary-046",
    "slot": 52,
    "baseSlot": 46,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Samovira",
    "isDlc": false,
    "hp": "11,808",
    "staggerPoint": "140.0%",
    "tamedRole": "Saboteur (grade 4)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Vitality Orb",
    "weakness": "Fire, Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-047",
    "slot": 53,
    "baseSlot": 47,
    "category": "Feral Creature",
    "subcategory": "Demon",
    "name": "Haguma",
    "isDlc": false,
    "hp": "4,640",
    "staggerPoint": "130.0%",
    "tamedRole": "Medic (grade 1)",
    "tameChance": "5%",
    "commonDrop": "Power Engine",
    "rareDrop": "Power Booster",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-048",
    "slot": 54,
    "baseSlot": 48,
    "category": "Feral Creature",
    "subcategory": "Stalker",
    "name": "Barbed Specter",
    "isDlc": false,
    "hp": "9,972",
    "staggerPoint": "210.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Power Sliver",
    "rareDrop": "Power Orb",
    "weakness": "Fire, Ice, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-049",
    "slot": 55,
    "baseSlot": 49,
    "category": "Feral Creature",
    "subcategory": "Stalker",
    "name": "Triffid",
    "isDlc": false,
    "hp": "7,604",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "20%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Molted Tail",
    "weakness": "Ice, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-050",
    "slot": 56,
    "baseSlot": 50,
    "category": "Feral Creature",
    "subcategory": "Stalker",
    "name": "Clematis",
    "isDlc": false,
    "hp": "10,759",
    "staggerPoint": "170.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Rhodochrosite",
    "weakness": "Dispel, Wound",
    "locations": [
      "Yaschas Massif -100 AF-"
    ]
  },
  {
    "id": "bestiary-051",
    "slot": 57,
    "baseSlot": 51,
    "category": "Feral Creature",
    "subcategory": "Stalker",
    "name": "Dendrobium",
    "isDlc": false,
    "hp": "6,930",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 1)",
    "tameChance": "10%",
    "commonDrop": "Antidote",
    "rareDrop": "Pot Shard",
    "weakness": "Wind, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF-"
    ]
  },
  {
    "id": "bestiary-052",
    "slot": 58,
    "baseSlot": 52,
    "category": "Feral Creature",
    "subcategory": "Stalker",
    "name": "Mandrake",
    "isDlc": false,
    "hp": "4,560",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Remedy",
    "rareDrop": "Molted Tail",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -010 AF-",
      "Yaschas Massif -01X AF-",
      "Yaschas Massif -110 AF-"
    ]
  },
  {
    "id": "bestiary-053",
    "slot": 59,
    "baseSlot": 53,
    "category": "Feral Creature",
    "subcategory": "Stalker",
    "name": "Necrosis",
    "isDlc": false,
    "hp": "9,120",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Molted Tail",
    "rareDrop": "Chronomist",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -01X AF- (Pass of Paddra)"
    ]
  },
  {
    "id": "bestiary-054",
    "slot": 60,
    "baseSlot": 54,
    "category": "Feral Creature",
    "subcategory": "Armadillon",
    "name": "Navidon",
    "isDlc": false,
    "hp": "195,200",
    "staggerPoint": "130.0%",
    "tamedRole": "Sentinel (grade 4)",
    "tameChance": "10%",
    "commonDrop": "Potent Essence",
    "rareDrop": "Ribbon",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-055",
    "slot": 61,
    "baseSlot": 55,
    "category": "Feral Creature",
    "subcategory": "Armadillon",
    "name": "Bunkerbeast",
    "isDlc": false,
    "hp": "189,191",
    "staggerPoint": "130.0%",
    "tamedRole": "Sentinel (grade 2)",
    "tameChance": "30%",
    "commonDrop": "Vitality Sliver",
    "rareDrop": "Vitality Orb",
    "weakness": "Fire, Lightning, Imperil, Dispel, Wound",
    "locations": [
      "Yaschas Massif -100 AF-"
    ]
  },
  {
    "id": "bestiary-056",
    "slot": 62,
    "baseSlot": 56,
    "category": "Feral Creature",
    "subcategory": "Armadillon",
    "name": "Calautidon",
    "isDlc": false,
    "hp": "10,500",
    "staggerPoint": "—",
    "tamedRole": "Sentinel (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Millerite",
    "weakness": "KO",
    "locations": [
      "Sunleth Waterscape -300 AF- (Assembly Area after defeating Mutantomato)"
    ]
  },
  {
    "id": "bestiary-057",
    "slot": 63,
    "baseSlot": 57,
    "category": "Feral Creature",
    "subcategory": "Nudibranch",
    "name": "Crawler",
    "isDlc": false,
    "hp": "8,266",
    "staggerPoint": "140.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Power Sliver",
    "weakness": "Ice, Dispel, Wound",
    "locations": [
      "Yaschas Massif -100 AF-"
    ]
  },
  {
    "id": "bestiary-058",
    "slot": 64,
    "baseSlot": 58,
    "category": "Feral Creature",
    "subcategory": "Nudibranch",
    "name": "Caterchipillar",
    "isDlc": false,
    "hp": "14,640",
    "staggerPoint": "140.0%",
    "tamedRole": "Medic (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Potent Essence",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-059",
    "slot": 65,
    "baseSlot": 59,
    "category": "Feral Creature",
    "subcategory": "Nudibranch",
    "name": "Sarracenia",
    "isDlc": false,
    "hp": "750",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "20%",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Phoenix Down",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-060",
    "slot": 66,
    "baseSlot": 60,
    "category": "Feral Creature",
    "subcategory": "Nudibranch",
    "name": "Spiranthes",
    "isDlc": false,
    "hp": "3,250",
    "staggerPoint": "200.0%",
    "tamedRole": "Medic (grade 2)",
    "tameChance": "25%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "None",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -010 AF-",
      "Yaschas Massif -01X AF-",
      "Yaschas Massif -110 AF-"
    ]
  },
  {
    "id": "bestiary-061",
    "slot": 67,
    "baseSlot": 61,
    "category": "Feral Creature",
    "subcategory": "Nudibranch",
    "name": "Exoray",
    "isDlc": false,
    "hp": "1,500",
    "staggerPoint": "200.0%",
    "tamedRole": "Medic (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Power Droplet",
    "rareDrop": "Mana Droplet",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-062",
    "slot": 68,
    "baseSlot": 62,
    "category": "Feral Creature",
    "subcategory": "Wyvern",
    "name": "Svarog",
    "isDlc": false,
    "hp": "10,300",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "10%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "Star Pendant",
    "weakness": "Ice, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (after clearing the local story; try the southwest tunnels)"
    ]
  },
  {
    "id": "bestiary-063",
    "slot": 69,
    "baseSlot": 63,
    "category": "Feral Creature",
    "subcategory": "Wyvern",
    "name": "Vouivre",
    "isDlc": false,
    "hp": "34,560",
    "staggerPoint": "250.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "5%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Molted Tail",
    "weakness": "Lightning, Wind, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-064",
    "slot": 70,
    "baseSlot": 64,
    "category": "Feral Creature",
    "subcategory": "Wyvern",
    "name": "Kanna Kamuy",
    "isDlc": false,
    "hp": "80,253",
    "staggerPoint": "230.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Power Engine",
    "rareDrop": "Hypnocrown",
    "weakness": "Dispel, Wound",
    "locations": [
      "Yaschas Massif -110 AF- (distortion in the Pass of Paddra; try the east corridor)"
    ]
  },
  {
    "id": "bestiary-065",
    "slot": 71,
    "baseSlot": 65,
    "category": "Feral Creature",
    "subcategory": "Wyvern",
    "name": "Deathgaze",
    "isDlc": false,
    "hp": "158,096",
    "staggerPoint": "260.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Power Sliver",
    "rareDrop": "Gold Bangle",
    "weakness": "Dispel, Wound",
    "locations": [
      "Yaschas Massif -100 AF- (distortion; look after finishing the local quests)"
    ]
  },
  {
    "id": "bestiary-066",
    "slot": 72,
    "baseSlot": 66,
    "category": "Feral Creature",
    "subcategory": "Wyvern",
    "name": "Illuyankas",
    "isDlc": false,
    "hp": "48,800",
    "staggerPoint": "260.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Cobaltite",
    "rareDrop": "Martyr's Emblem",
    "weakness": "Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -400 AF- (try the Assembly Area)"
    ]
  },
  {
    "id": "bestiary-067",
    "slot": 73,
    "baseSlot": 67,
    "category": "Feral Creature",
    "subcategory": "Woodwraith",
    "name": "Xolotl",
    "isDlc": false,
    "hp": "105,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Sentinel (grade 3)",
    "tameChance": "3%",
    "commonDrop": "Mana Orb",
    "rareDrop": "Moonblossom Seed",
    "weakness": "Poison, Deprotect, Deshell, Dispel, KO, Wound",
    "locations": [
      "Academia -500 AF- (far northeast square with Miquiztli instead of Tezcatlipoca; one win per timeline. Close with Final Battle to reset the square)"
    ]
  },
  {
    "id": "bestiary-068",
    "slot": 74,
    "baseSlot": 68,
    "category": "Feral Creature",
    "subcategory": "Woodwraith",
    "name": "Miquiztli",
    "isDlc": false,
    "hp": "55,400",
    "staggerPoint": "300.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "3%",
    "commonDrop": "Vitality Orb",
    "rareDrop": "Moonblossom Seed",
    "weakness": "Poison, Deprotect, Deshell, Dispel, KO, Wound",
    "locations": [
      "Academia -500 AF- (far northeast square with Xolotl instead of Tezcatlipoca; one win per timeline. Close with Final Battle to reset the square)"
    ]
  },
  {
    "id": "bestiary-069",
    "slot": 75,
    "baseSlot": 69,
    "category": "Feral Creature",
    "subcategory": "Woodwraith",
    "name": "Tezcatlipoca",
    "isDlc": false,
    "hp": "276,000",
    "staggerPoint": "500.0%",
    "tamedRole": "Sentinel (grade 3)",
    "tameChance": "3%",
    "commonDrop": "Moonblossom Seed",
    "rareDrop": "Unicorn Horn",
    "weakness": "KO",
    "locations": [
      "Academia -500 AF- (far northeast square; step off before defeating the other group if it appears. Close with Final Battle if the square is spent)"
    ]
  },
  {
    "id": "bestiary-070",
    "slot": 76,
    "baseSlot": 70,
    "category": "Feral Creature",
    "subcategory": "Oretoise",
    "name": "Long Gui",
    "isDlc": false,
    "hp": "4,160,000",
    "staggerPoint": "700.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Ribbon",
    "rareDrop": "Adamantite",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Sanctorium, Sunny; no quest acceptance needed)"
    ]
  },
  {
    "id": "bestiary-071",
    "slot": 77,
    "baseSlot": 71,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Flanbanero",
    "isDlc": false,
    "hp": "5,694",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Vitality Sliver",
    "weakness": "Wind, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-",
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-072",
    "slot": 78,
    "baseSlot": 72,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Seeping Brie",
    "isDlc": false,
    "hp": "13,420",
    "staggerPoint": "130.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Vitality Sliver",
    "rareDrop": "Potent Orb",
    "weakness": "Wind, Poison, Deprotect, Deshell, Imperil, Slow, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-073",
    "slot": 79,
    "baseSlot": 73,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Flangonzola",
    "isDlc": false,
    "hp": "11,388",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Vitality Sliver",
    "rareDrop": "Chronomist",
    "weakness": "Wind, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-074",
    "slot": 80,
    "baseSlot": 74,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Flandit",
    "isDlc": false,
    "hp": "5,600",
    "staggerPoint": "200.0%",
    "tamedRole": "Sentinel (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Power Sliver",
    "weakness": "Fire, Wind, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-",
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-075",
    "slot": 81,
    "baseSlot": 75,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Garganzola",
    "isDlc": false,
    "hp": "17,600",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "2%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Mutant Extract",
    "weakness": "Wound",
    "locations": [
      "A Dying World -700 AF- (try the western areas on the return after New Bodhum)",
      "New Bodhum -700 AF- (Beachfront)"
    ]
  },
  {
    "id": "bestiary-076",
    "slot": 82,
    "baseSlot": 76,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Miniflan",
    "isDlc": false,
    "hp": "4,000",
    "staggerPoint": "130.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "33%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "Vitality Sliver",
    "weakness": "Wind, Imperil, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-",
      "The Archylte Steppe -Year Unknown-",
      "Sunleth Waterscape -400 AF- (Assembly Area with the colored Miniflan)"
    ]
  },
  {
    "id": "bestiary-077",
    "slot": 83,
    "baseSlot": 77,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Blue Miniflan",
    "isDlc": false,
    "hp": "4,000",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Mana Essence",
    "rareDrop": "None",
    "weakness": "Lightning, Imperil, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-078",
    "slot": 84,
    "baseSlot": 78,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Yellow Miniflan",
    "isDlc": false,
    "hp": "4,000",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Vitality Essence",
    "rareDrop": "None",
    "weakness": "Ice, Imperil, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-079",
    "slot": 85,
    "baseSlot": 79,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Black Miniflan",
    "isDlc": false,
    "hp": "4,000",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Power Essence",
    "rareDrop": "None",
    "weakness": "Fire, Ice, Lightning, Wind, Imperil, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-080",
    "slot": 86,
    "baseSlot": 80,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Pink Miniflan",
    "isDlc": false,
    "hp": "4,000",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Essence",
    "rareDrop": "None",
    "weakness": "Fire, Imperil, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -400 AF-"
    ]
  },
  {
    "id": "bestiary-081",
    "slot": 87,
    "baseSlot": 81,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Mutantomato",
    "isDlc": false,
    "hp": "49,520",
    "staggerPoint": "250.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Orb",
    "rareDrop": "Mutant Extract",
    "weakness": "Wind, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-"
    ]
  },
  {
    "id": "bestiary-082",
    "slot": 88,
    "baseSlot": 82,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Royal Ripeness",
    "variantLabel": "First battle (Initial Story)",
    "isDlc": false,
    "hp": "102,160",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Crystal",
    "rareDrop": "Martyr's Badge",
    "weakness": "Wind",
    "locations": [
      "Sunleth Waterscape -300 AF- (Initial Story Encounter)"
    ]
  },
  {
    "id": "bestiary-083",
    "slot": 89,
    "baseSlot": 83,
    "category": "Feral Creature",
    "subcategory": "Flan",
    "name": "Royal Ripeness",
    "variantLabel": "Full Power (Unweakened / Paradox #3)",
    "isDlc": false,
    "hp": "750,780",
    "staggerPoint": "Cannot be staggered",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Vitality Crystal",
    "rareDrop": "Martyr's Badge",
    "weakness": "Wind",
    "locations": [
      "Sunleth Waterscape -300 AF- (Assembly Area rematch after the first fight, before weakening it; Scope not required. Replay with Farewells if needed)"
    ]
  },
  {
    "id": "bestiary-084",
    "slot": 90,
    "baseSlot": 84,
    "category": "Feral Creature",
    "subcategory": "Behemoth",
    "name": "Feral Behemoth",
    "isDlc": false,
    "hp": "32,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Power Chip",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -010 AF-"
    ]
  },
  {
    "id": "bestiary-085",
    "slot": 91,
    "baseSlot": 85,
    "category": "Feral Creature",
    "subcategory": "Behemoth",
    "name": "Greater Behemoth",
    "isDlc": false,
    "hp": "24,448",
    "staggerPoint": "300.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "3%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Monstrous Fang",
    "weakness": "Wind",
    "locations": [
      "Augusta Tower -200 AF-"
    ]
  },
  {
    "id": "bestiary-086",
    "slot": 92,
    "baseSlot": 86,
    "category": "Feral Creature",
    "subcategory": "Behemoth",
    "name": "Reaver",
    "isDlc": false,
    "hp": "46,080",
    "staggerPoint": "350.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Sinister Fang",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-087",
    "slot": 93,
    "baseSlot": 87,
    "category": "Feral Creature",
    "subcategory": "Behemoth",
    "name": "Zaghnal",
    "isDlc": false,
    "hp": "43,920",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Power Essence",
    "rareDrop": "Martyr's Emblem",
    "weakness": "Fire, Imperil, Dispel, KO, Wound",
    "locations": [
      "Oerba -400 AF-"
    ]
  },
  {
    "id": "bestiary-088",
    "slot": 94,
    "baseSlot": 88,
    "category": "Feral Creature",
    "subcategory": "Behemoth",
    "name": "Narasimha",
    "isDlc": false,
    "hp": "50,000",
    "staggerPoint": "600.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Chronomist",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Yaschas Massif -01X AF- (rare in the Pass of Paddra)"
    ]
  },
  {
    "id": "bestiary-089",
    "slot": 95,
    "baseSlot": 89,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Goblin",
    "isDlc": false,
    "hp": "3,850",
    "staggerPoint": "150.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "30%",
    "commonDrop": "Remedy",
    "rareDrop": "None",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-090",
    "slot": 96,
    "baseSlot": 90,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Goblin Chieftain",
    "isDlc": false,
    "hp": "8,880",
    "staggerPoint": "200.0%",
    "tamedRole": "Sentinel (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "Mana Sliver",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-091",
    "slot": 97,
    "baseSlot": 91,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Munchkin",
    "isDlc": false,
    "hp": "6,200",
    "staggerPoint": "150.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Engine",
    "rareDrop": "Power Booster",
    "weakness": "—",
    "locations": [
      "Bresha Ruins -300 AF-",
      "Bresha Ruins -100 AF-"
    ]
  },
  {
    "id": "bestiary-092",
    "slot": 98,
    "baseSlot": 92,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Munchkin Maestro",
    "isDlc": false,
    "hp": "15,600",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Engine",
    "rareDrop": "Vitality Booster",
    "weakness": "—",
    "locations": [
      "Bresha Ruins -300 AF-"
    ]
  },
  {
    "id": "bestiary-093",
    "slot": 99,
    "baseSlot": 93,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Moblin",
    "isDlc": false,
    "hp": "25,132",
    "staggerPoint": "185.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Power Essence",
    "rareDrop": "Power Crystal",
    "weakness": "Fire, Ice, Lightning, Wind, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-094",
    "slot": 100,
    "baseSlot": 94,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Major Moblin",
    "isDlc": false,
    "hp": "61,000",
    "staggerPoint": "235.0%",
    "tamedRole": "Sentinel (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Vitality Essence",
    "rareDrop": "Royal Armlet",
    "weakness": "Curse, Debrave, Defaith, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-095",
    "slot": 101,
    "baseSlot": 95,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Buccaboo",
    "isDlc": false,
    "hp": "8,528",
    "staggerPoint": "180.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Power Orb",
    "weakness": "Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-096",
    "slot": 102,
    "baseSlot": 96,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Buccaboo Ace",
    "isDlc": false,
    "hp": "26,240",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Power Orb",
    "weakness": "Curse, Debrave, Defaith, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-097",
    "slot": 103,
    "baseSlot": 97,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Gancanagh",
    "isDlc": false,
    "hp": "12,688",
    "staggerPoint": "180.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Mana Essence",
    "rareDrop": "Sinister Fang",
    "weakness": "Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-098",
    "slot": 104,
    "baseSlot": 98,
    "category": "Feral Creature",
    "subcategory": "Goblin",
    "name": "Gancanagh Ace",
    "isDlc": false,
    "hp": "48,800",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Sinister Fang",
    "rareDrop": "Entite Ring",
    "weakness": "Curse, Debrave, Defaith, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-099",
    "slot": 105,
    "baseSlot": 99,
    "category": "Feral Creature",
    "subcategory": "Sahagin",
    "name": "Oannes",
    "isDlc": false,
    "hp": "8,260",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Moistened Scale",
    "rareDrop": "Power Sliver",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF-"
    ]
  },
  {
    "id": "bestiary-100",
    "slot": 106,
    "baseSlot": 100,
    "category": "Feral Creature",
    "subcategory": "Sahagin",
    "name": "Swampmonk",
    "isDlc": false,
    "hp": "15,860",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Essence",
    "rareDrop": "Abyssal Scale",
    "weakness": "Lightning, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-101",
    "slot": 107,
    "baseSlot": 101,
    "category": "Feral Creature",
    "subcategory": "Sahagin",
    "name": "Apkallu",
    "isDlc": false,
    "hp": "42,860",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Magistral Crest",
    "weakness": "Lightning, Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-102",
    "slot": 108,
    "baseSlot": 102,
    "category": "Feral Creature",
    "subcategory": "Sahagin",
    "name": "Sahagin Prince",
    "isDlc": false,
    "hp": "16,520",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Mana Orb",
    "rareDrop": "Chronomist",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "Sunleth Waterscape -300 AF- (Assembly Area after defeating Mutantomato)"
    ]
  },
  {
    "id": "bestiary-103",
    "slot": 109,
    "baseSlot": 103,
    "category": "Feral Creature",
    "subcategory": "Ochu",
    "name": "Ochu",
    "isDlc": false,
    "hp": "317,200",
    "staggerPoint": "444.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Grasitha",
    "rareDrop": "Gandiva",
    "weakness": "Fire, Debrave, Defaith, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (northeast Clearwater Marshes, Rainy; accept Tipur’s hunt after the three green-statue Gigantuar fights)"
    ]
  },
  {
    "id": "bestiary-104",
    "slot": 110,
    "baseSlot": 104,
    "category": "Feral Creature",
    "subcategory": "Ochu",
    "name": "Microchu",
    "isDlc": false,
    "hp": "14,884",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Crystal",
    "rareDrop": "Sunpetal",
    "weakness": "Fire, Lightning, Wind, Debrave, Defaith, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-dlc-07",
    "slot": 111,
    "baseSlot": null,
    "category": "Feral Creature",
    "subcategory": "Ochu",
    "name": "Chichu",
    "isDlc": true,
    "hp": "73,270",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "Not from this summon; Valfodr recovery spoil",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Fire, Ice, Lightning, Wind",
    "locations": [
      "Coliseum -??? AF- (DLC arena; summoned by Valfodr Lv. 70)"
    ]
  },
  {
    "id": "bestiary-105",
    "slot": 112,
    "baseSlot": 105,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Cactuar",
    "isDlc": false,
    "hp": "7,777",
    "staggerPoint": "777.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "33%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Chocobo Tail Feather",
    "weakness": "—",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Sunny; defeat an ordinary one, and let another use Grow for the separate Giant Cactuar report)"
    ]
  },
  {
    "id": "bestiary-106",
    "slot": 113,
    "baseSlot": 106,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Giant Cactuar",
    "isDlc": false,
    "hp": "7,777",
    "staggerPoint": "777.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Orb",
    "rareDrop": "Chocobo Tail Feather",
    "weakness": "—",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Sunny; let an ordinary Cactuar cast Grow, then defeat the Giant Cactuar)"
    ]
  },
  {
    "id": "bestiary-107",
    "slot": 114,
    "baseSlot": 107,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Metallicactuar",
    "isDlc": false,
    "hp": "2,500",
    "staggerPoint": "250.0%",
    "tamedRole": "Commando (grade 4)",
    "tameChance": "2%",
    "commonDrop": "Potent Booster",
    "rareDrop": "Hermes Sandals",
    "weakness": "—",
    "locations": [
      "A Dying World -700 AF- (try Farseers’ Settlement; defeat quickly before it flees)"
    ]
  },
  {
    "id": "bestiary-108",
    "slot": 115,
    "baseSlot": 108,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Cactuaroni",
    "isDlc": false,
    "hp": "777,777",
    "staggerPoint": "777.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "5%",
    "commonDrop": "Potent Essence",
    "rareDrop": "Chocobo Tail Feather",
    "weakness": "Fire, Ice, Lightning, Wind, Poison, Pain, Fog, Curse, Deprotect, Deshell, Imperil, Debrave, Defaith, Slow, Daze, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-109",
    "slot": 116,
    "baseSlot": 109,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Flowering Cactuar",
    "isDlc": false,
    "hp": "7,777",
    "staggerPoint": "777.0%",
    "tamedRole": "Medic (grade 3)",
    "tameChance": "33%",
    "commonDrop": "Potent Essence",
    "rareDrop": "Chocobo Tail Feather",
    "weakness": "Deprotect, Deshell",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-110",
    "slot": 117,
    "baseSlot": 110,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Gigantuar",
    "isDlc": false,
    "hp": "100,000",
    "staggerPoint": "777.0%",
    "tamedRole": "Synergist (grade 4)",
    "tameChance": "100%",
    "commonDrop": "Potent Crystal",
    "rareDrop": "None",
    "weakness": "Fire, Physical, Magic, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (green statues: Stonestump in any weather, northeast marshes in Sunny, central marshes in Rainy)"
    ]
  },
  {
    "id": "bestiary-111",
    "slot": 118,
    "baseSlot": 111,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Metal Gigantuar",
    "isDlc": false,
    "hp": "7,777",
    "staggerPoint": "777.0%",
    "tamedRole": "Sentinel (grade 4)",
    "tameChance": "3%",
    "commonDrop": "Potent Booster",
    "rareDrop": "Hermes Sandals",
    "weakness": "Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (rare distortion in the Stonestump trench by Clearwater Marshes; try Sunny or Rainy)"
    ]
  },
  {
    "id": "bestiary-dlc-08",
    "slot": 119,
    "baseSlot": null,
    "category": "Feral Creature",
    "subcategory": "Cactuar",
    "name": "Cactuarama",
    "isDlc": true,
    "hp": "23,446",
    "staggerPoint": "150.0%",
    "tamedRole": "Medic (grade 3)",
    "tameChance": "Not from this summon; Valfodr recovery spoil",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Fire",
    "locations": [
      "Coliseum -??? AF- (DLC arena; summoned by Valfodr Lv. 45)"
    ]
  },
  {
    "id": "bestiary-112",
    "slot": 120,
    "baseSlot": 112,
    "category": "Feral Creature",
    "subcategory": "Tonberry",
    "name": "Tonberry",
    "isDlc": false,
    "hp": "393,939",
    "staggerPoint": "666.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Power Orb",
    "rareDrop": "Hermes Sandals",
    "weakness": "—",
    "locations": [
      "Bresha Ruins -300 AF- (distortion in Echoes of the Past; try near the northwest riding chocobo)"
    ]
  },
  {
    "id": "bestiary-113",
    "slot": 121,
    "baseSlot": 113,
    "category": "Feral Creature",
    "subcategory": "Tonberry",
    "name": "Don Tonberry",
    "isDlc": false,
    "hp": "393,939",
    "staggerPoint": "222.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Scarletite",
    "rareDrop": "Hermes Sandals",
    "weakness": "—",
    "locations": [
      "Bresha Ruins -100 AF- (Echoes of the Past distortion; search the outdoor ruins or northwest tunnels)"
    ]
  },
  {
    "id": "bestiary-114",
    "slot": 122,
    "baseSlot": 114,
    "category": "Feral Creature",
    "subcategory": "Potcat",
    "name": "Cait Sith",
    "isDlc": false,
    "hp": "680",
    "staggerPoint": "150.0%",
    "tamedRole": "Medic (grade 1)",
    "tameChance": "30%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "Pot Shard",
    "weakness": "Lightning, Wind, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (guaranteed crystal from its scripted Paradigm Pack tutorial fight)"
    ]
  },
  {
    "id": "bestiary-115",
    "slot": 123,
    "baseSlot": 115,
    "category": "Feral Creature",
    "subcategory": "Potcat",
    "name": "Mewmao",
    "isDlc": false,
    "hp": "21,960",
    "staggerPoint": "150.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Mana Essence",
    "rareDrop": "Fractal Pot",
    "weakness": "Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-116",
    "slot": 124,
    "baseSlot": 116,
    "category": "Feral Creature",
    "subcategory": "Potcat",
    "name": "Schrodinger",
    "isDlc": false,
    "hp": "7,777",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Orb",
    "rareDrop": "Fractal Pot",
    "weakness": "Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-117",
    "slot": 125,
    "baseSlot": 117,
    "category": "Feral Creature",
    "subcategory": "Potcat",
    "name": "Forked Cat",
    "isDlc": false,
    "hp": "24,400",
    "staggerPoint": "180.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Mana Essence",
    "rareDrop": "Mana Essence",
    "weakness": "Dispel, Wound",
    "locations": [
      "Oerba -400 AF-"
    ]
  },
  {
    "id": "bestiary-118",
    "slot": 126,
    "baseSlot": 118,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "Chocobo",
    "isDlc": false,
    "hp": "10,000",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "100%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Yellow Chick in Afro",
    "weakness": "Ice, Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-119",
    "slot": 127,
    "baseSlot": 119,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "White Chocobo",
    "isDlc": false,
    "hp": "99,796",
    "staggerPoint": "200.0%",
    "tamedRole": "Medic (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Afro & White Chick",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Oerba -300 AF-"
    ]
  },
  {
    "id": "bestiary-120",
    "slot": 128,
    "baseSlot": 120,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "Black Chocobo",
    "isDlc": false,
    "hp": "95,892",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Afro & Black Chick",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-121",
    "slot": 129,
    "baseSlot": 121,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "Blue Chocobo",
    "isDlc": false,
    "hp": "90,768",
    "staggerPoint": "—",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Afro & Blue Chick",
    "weakness": "Deprotect, Deshell, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Clearwater Marshes in Sunny, Rainy or Cloudy weather)"
    ]
  },
  {
    "id": "bestiary-122",
    "slot": 130,
    "baseSlot": 122,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "Red Chocobo",
    "isDlc": false,
    "hp": "87,352",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Afro & Red Chick",
    "weakness": "Ice, Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-123",
    "slot": 131,
    "baseSlot": 123,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "Green Chocobo",
    "isDlc": false,
    "hp": "146,400",
    "staggerPoint": "150.0%",
    "tamedRole": "Medic (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Vitality Orb",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Yaschas Massif -100 AF-"
    ]
  },
  {
    "id": "bestiary-124",
    "slot": 132,
    "baseSlot": 124,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "Purple Chocobo",
    "isDlc": false,
    "hp": "25,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Synergist (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Chocobo Plume",
    "rareDrop": "Afro & Purple Chick",
    "weakness": "—",
    "locations": [
      "Bresha Ruins -300 AF- (try the northwest area by the riding chocobo)",
      "Bresha Ruins -100 AF- (Echoes of the Past)"
    ]
  },
  {
    "id": "bestiary-dlc-09",
    "slot": 133,
    "baseSlot": null,
    "category": "Feral Creature",
    "subcategory": "Chocobo",
    "name": "Golden Chocobo",
    "isDlc": true,
    "hp": "275,840",
    "staggerPoint": "180.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "Not from this summon; Valfodr recovery spoil",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; summoned by Valfodr Lv. 15)"
    ]
  },
  {
    "id": "bestiary-125",
    "slot": 134,
    "baseSlot": 125,
    "category": "Feral Creature",
    "subcategory": "Wrathwyrm",
    "name": "Faeryl",
    "isDlc": false,
    "hp": "108,120",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Orb",
    "rareDrop": "None",
    "weakness": "Ice, Lightning",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Sanctorium; set Sunny for Tipur’s prompt, then Stormy to move Long Gui out of the way)"
    ]
  },
  {
    "id": "bestiary-126",
    "slot": 135,
    "baseSlot": 126,
    "category": "Militarized Unit",
    "subcategory": "Tilter",
    "name": "Orion",
    "isDlc": false,
    "hp": "16,600",
    "staggerPoint": "250.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Chip",
    "rareDrop": "Analog Circuit",
    "weakness": "Fire, Dispel, KO, Wound",
    "locations": [
      "Augusta Tower -200 AF-",
      "Augusta Tower -300 AF-"
    ]
  },
  {
    "id": "bestiary-127",
    "slot": 136,
    "baseSlot": 127,
    "category": "Militarized Unit",
    "subcategory": "Tilter",
    "name": "Viking",
    "isDlc": false,
    "hp": "6,500",
    "staggerPoint": "200.0%",
    "tamedRole": "Saboteur (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Power Bolt",
    "rareDrop": "Millerite",
    "weakness": "Pain, Daze, Dispel, KO, Wound",
    "locations": [
      "Vile Peaks -200 AF-"
    ]
  },
  {
    "id": "bestiary-128",
    "slot": 137,
    "baseSlot": 128,
    "category": "Militarized Unit",
    "subcategory": "Tilter",
    "name": "Yeoman",
    "isDlc": false,
    "hp": "6,660",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Booster",
    "rareDrop": "Superconductor",
    "weakness": "Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-129",
    "slot": 138,
    "baseSlot": 129,
    "category": "Militarized Unit",
    "subcategory": "Tilter",
    "name": "Fencer",
    "isDlc": false,
    "hp": "15,680",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "5%",
    "commonDrop": "Potent Engine",
    "rareDrop": "Analog Circuit",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "Academia -400 AF- (Alley barricades, limited per timeline; save before combat for tame attempts or close with Flight to replay)"
    ]
  },
  {
    "id": "bestiary-130",
    "slot": 139,
    "baseSlot": 130,
    "category": "Militarized Unit",
    "subcategory": "Golem",
    "name": "Dragoon",
    "isDlc": false,
    "hp": "4,960",
    "staggerPoint": "250.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Droplet",
    "rareDrop": "Analog Circuit",
    "weakness": "Fire, Dispel, KO, Wound",
    "locations": [
      "Augusta Tower -200 AF-",
      "Augusta Tower -300 AF-"
    ]
  },
  {
    "id": "bestiary-131",
    "slot": 140,
    "baseSlot": 131,
    "category": "Militarized Unit",
    "subcategory": "Golem",
    "name": "Lancer",
    "isDlc": false,
    "hp": "2,300",
    "staggerPoint": "200.0%",
    "tamedRole": "Sentinel (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Vitality Chip",
    "rareDrop": "Millerite",
    "weakness": "Dispel, Wound",
    "locations": [
      "Vile Peaks -200 AF-"
    ]
  },
  {
    "id": "bestiary-132",
    "slot": 141,
    "baseSlot": 132,
    "category": "Militarized Unit",
    "subcategory": "Razorclaw",
    "name": "Thexteron",
    "isDlc": false,
    "hp": "8,960",
    "staggerPoint": "180.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Iron Shell",
    "weakness": "Lightning, Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Augusta Tower -300 AF-"
    ]
  },
  {
    "id": "bestiary-133",
    "slot": 142,
    "baseSlot": 133,
    "category": "Militarized Unit",
    "subcategory": "Razorclaw",
    "name": "Luminous Puma",
    "isDlc": false,
    "hp": "3,210",
    "staggerPoint": "200.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "20%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Iron Shell",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Augusta Tower -200 AF-"
    ]
  },
  {
    "id": "bestiary-dlc-10",
    "slot": 143,
    "baseSlot": null,
    "category": "Militarized Unit",
    "subcategory": "Razorclaw",
    "name": "Nightblade Puma",
    "isDlc": true,
    "hp": "54,600",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Nabaat summon in A Study in Elegant Death; defeat it yourself for the report)"
    ]
  },
  {
    "id": "bestiary-134",
    "slot": 144,
    "baseSlot": 134,
    "category": "Militarized Unit",
    "subcategory": "Zwerg Droid",
    "name": "Zwerg Scandroid",
    "isDlc": false,
    "hp": "2,050",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potent Bolt",
    "rareDrop": "Mana Chip",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (guaranteed crystal from its scripted Paradigm Pack tutorial fight)",
      "Oerba -200 AF-"
    ]
  },
  {
    "id": "bestiary-135",
    "slot": 145,
    "baseSlot": 135,
    "category": "Militarized Unit",
    "subcategory": "Zwerg Droid",
    "name": "Zwerg Metrodroid",
    "isDlc": false,
    "hp": "4,530",
    "staggerPoint": "130.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "20%",
    "commonDrop": "Vitality Engine",
    "rareDrop": "Iron Shell",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Augusta Tower -200 AF-"
    ]
  },
  {
    "id": "bestiary-136",
    "slot": 146,
    "baseSlot": 136,
    "category": "Militarized Unit",
    "subcategory": "Zwerg Droid",
    "name": "Koboldroid Yin",
    "isDlc": false,
    "hp": "2,350",
    "staggerPoint": "150.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "25%",
    "commonDrop": "Potent Chip",
    "rareDrop": "Iron Shell",
    "weakness": "Slow, Dispel, Wound",
    "locations": [
      "Academia -400 AF-"
    ]
  },
  {
    "id": "bestiary-137",
    "slot": 147,
    "baseSlot": 137,
    "category": "Militarized Unit",
    "subcategory": "Zwerg Droid",
    "name": "Koboldroid Yang",
    "isDlc": false,
    "hp": "2,960",
    "staggerPoint": "150.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Mana Droplet",
    "rareDrop": "Mana Sliver",
    "weakness": "Dispel, Wound",
    "locations": [
      "Vile Peaks -200 AF-"
    ]
  },
  {
    "id": "bestiary-138",
    "slot": 148,
    "baseSlot": 138,
    "category": "Militarized Unit",
    "subcategory": "Vespid",
    "name": "Vespid",
    "isDlc": false,
    "hp": "9,680",
    "staggerPoint": "300.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "15%",
    "commonDrop": "Molted Tail",
    "rareDrop": "None",
    "weakness": "Dispel, Wound",
    "locations": [
      "Vile Peaks -200 AF-"
    ]
  },
  {
    "id": "bestiary-139",
    "slot": 149,
    "baseSlot": 139,
    "category": "Militarized Unit",
    "subcategory": "Vespid",
    "name": "Vespid Soldier",
    "isDlc": false,
    "hp": "3,650",
    "staggerPoint": "150.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "15%",
    "commonDrop": "Mana Engine",
    "rareDrop": "Abominable Wing",
    "weakness": "Dispel, KO, Wound",
    "locations": [
      "Augusta Tower -200 AF-"
    ]
  },
  {
    "id": "bestiary-140",
    "slot": 150,
    "baseSlot": 140,
    "category": "Militarized Unit",
    "subcategory": "Leech",
    "name": "Frag Leech",
    "isDlc": false,
    "hp": "3,250",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "15%",
    "commonDrop": "Potent Chip",
    "rareDrop": "Molted Tail",
    "weakness": "Ice, Dispel, KO, Wound",
    "locations": [
      "Oerba -200 AF-"
    ]
  },
  {
    "id": "bestiary-141",
    "slot": 151,
    "baseSlot": 141,
    "category": "Militarized Unit",
    "subcategory": "Armadon",
    "name": "Lucidon",
    "isDlc": false,
    "hp": "20,740",
    "staggerPoint": "150.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "7%",
    "commonDrop": "Potent Sliver",
    "rareDrop": "Shattered Bone",
    "weakness": "Wound",
    "locations": [
      "Oerba -200 AF-"
    ]
  },
  {
    "id": "bestiary-142",
    "slot": 152,
    "baseSlot": 142,
    "category": "Militarized Unit",
    "subcategory": "Armadon",
    "name": "Thermadon",
    "isDlc": false,
    "hp": "15,200",
    "staggerPoint": "150.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "7%",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Fire, Ice, Lightning, Dispel, KO, Wound",
    "locations": [
      "Augusta Tower -200 AF-"
    ]
  },
  {
    "id": "bestiary-143",
    "slot": 153,
    "baseSlot": 143,
    "category": "Militarized Unit",
    "subcategory": "Flan",
    "name": "Flanitor",
    "isDlc": false,
    "hp": "6,300",
    "staggerPoint": "150.0%",
    "tamedRole": "Medic (grade 3)",
    "tameChance": "15%",
    "commonDrop": "Potent Engine",
    "rareDrop": "Transparent Ooze",
    "weakness": "Wound",
    "locations": [
      "Augusta Tower -300 AF-",
      "Augusta Tower -200 AF-"
    ]
  },
  {
    "id": "bestiary-144",
    "slot": 154,
    "baseSlot": 144,
    "category": "Militarized Unit",
    "subcategory": "Flan",
    "name": "Flanborg",
    "isDlc": false,
    "hp": "11,500",
    "staggerPoint": "140.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Potent Engine",
    "rareDrop": "Transparent Ooze",
    "weakness": "Fire, Wind, Dispel, KO, Wound",
    "locations": [
      "Augusta Tower -300 AF-"
    ]
  },
  {
    "id": "bestiary-145",
    "slot": 155,
    "baseSlot": 145,
    "category": "Militarized Unit",
    "subcategory": "Behemoth",
    "name": "Proto-behemoth",
    "isDlc": false,
    "hp": "52,950",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Sinister Fang",
    "rareDrop": "Kaiser Knuckles",
    "weakness": "KO, Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-dlc-11",
    "slot": 156,
    "baseSlot": null,
    "category": "Militarized Unit",
    "subcategory": "Behemoth",
    "name": "Azure Behemoth",
    "isDlc": true,
    "hp": "58,200",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Nabaat summon in A Study in Elegant Death; defeat it yourself for the report)"
    ]
  },
  {
    "id": "bestiary-146",
    "slot": 157,
    "baseSlot": 146,
    "category": "Militarized Unit",
    "subcategory": "Annihilator",
    "name": "Garuda",
    "isDlc": false,
    "hp": "186,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Saboteur (grade 3)",
    "tameChance": "5%",
    "commonDrop": "Vitality Droplet",
    "rareDrop": "Grimoire Hat",
    "weakness": "Dispel, Wound",
    "locations": [
      "Vile Peaks -200 AF-"
    ]
  },
  {
    "id": "bestiary-147",
    "slot": 158,
    "baseSlot": 147,
    "category": "Militarized Unit",
    "subcategory": "Annihilator",
    "name": "Kalavinka",
    "isDlc": false,
    "hp": "182,400",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Orb",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Bresha Ruins -100 AF- (marked pillars clearing; finish Adamantite, then accept Porter’s hunt)"
    ]
  },
  {
    "id": "bestiary-148",
    "slot": 159,
    "baseSlot": 148,
    "category": "Militarized Unit",
    "subcategory": "Annihilator",
    "name": "Pink Lily",
    "isDlc": false,
    "hp": "16,650",
    "staggerPoint": "130.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Potent Chip",
    "rareDrop": "Potent Engine",
    "weakness": "Wound",
    "locations": [
      "Oerba -300 AF-"
    ]
  },
  {
    "id": "bestiary-149",
    "slot": 160,
    "baseSlot": 149,
    "category": "Militarized Unit",
    "subcategory": "Giant",
    "name": "Paradox Alpha",
    "isDlc": false,
    "hp": "4,920",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Magician's Mark",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF-"
    ]
  },
  {
    "id": "bestiary-150",
    "slot": 161,
    "baseSlot": 150,
    "category": "Militarized Unit",
    "subcategory": "Giant",
    "name": "Atlas",
    "variantLabel": "Full power",
    "isDlc": false,
    "hp": "156,000",
    "staggerPoint": "900.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Generator",
    "rareDrop": "Gold Bangle",
    "weakness": "Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (skip the Control Device; Scope not required. Replay with Scars if needed)"
    ]
  },
  {
    "id": "bestiary-151",
    "slot": 162,
    "baseSlot": 151,
    "category": "Militarized Unit",
    "subcategory": "Giant",
    "name": "Atlas",
    "variantLabel": "Weakened",
    "isDlc": false,
    "hp": "15,600 starting / 156,000 max",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Bolt",
    "rareDrop": "Silver Bangle",
    "weakness": "Fire, Ice, Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (Weakened via Control Device)"
    ]
  },
  {
    "id": "bestiary-152",
    "slot": 163,
    "baseSlot": 152,
    "category": "Ancient Automata",
    "subcategory": "Pulsework Soldier",
    "name": "Pulsework Soldier",
    "isDlc": false,
    "hp": "850",
    "staggerPoint": "200.0%",
    "tamedRole": "Sentinel (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potion",
    "rareDrop": "Iron Bangle",
    "weakness": "Dispel, Wound",
    "locations": [
      "New Bodhum -003 AF-"
    ]
  },
  {
    "id": "bestiary-153",
    "slot": 164,
    "baseSlot": 153,
    "category": "Ancient Automata",
    "subcategory": "Pulsework Soldier",
    "name": "Pulsework Knight",
    "isDlc": false,
    "hp": "1,200",
    "staggerPoint": "200.0%",
    "tamedRole": "Sentinel (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potent Bolt",
    "rareDrop": "Radial Bearing",
    "weakness": "Dispel, Wound",
    "locations": [
      "Bresha Ruins -005 AF-"
    ]
  },
  {
    "id": "bestiary-154",
    "slot": 165,
    "baseSlot": 154,
    "category": "Ancient Automata",
    "subcategory": "Pulsework Soldier",
    "name": "Pulsework Gladiator",
    "isDlc": false,
    "hp": "26,503",
    "staggerPoint": "180.0%",
    "tamedRole": "Sentinel (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Vitality Chip",
    "rareDrop": "Thrust Bearing",
    "weakness": "Imperil, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-155",
    "slot": 166,
    "baseSlot": 155,
    "category": "Ancient Automata",
    "subcategory": "Combat Engineer",
    "name": "Hoplite",
    "isDlc": false,
    "hp": "1,200",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 1)",
    "tameChance": "15%",
    "commonDrop": "Potent Bolt",
    "rareDrop": "Radial Bearing",
    "weakness": "Ice, Wound",
    "locations": [
      "Bresha Ruins -005 AF- (guaranteed crystal from its scripted Paradigm Pack tutorial fight)"
    ]
  },
  {
    "id": "bestiary-156",
    "slot": 167,
    "baseSlot": 156,
    "category": "Ancient Automata",
    "subcategory": "Combat Engineer",
    "name": "Testudo",
    "isDlc": false,
    "hp": "32,800",
    "staggerPoint": "250.0%",
    "tamedRole": "Synergist (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Mana Chip",
    "rareDrop": "Thrust Bearing",
    "weakness": "Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-157",
    "slot": 168,
    "baseSlot": 157,
    "category": "Ancient Automata",
    "subcategory": "Combat Engineer",
    "name": "Scutari",
    "isDlc": false,
    "hp": "9,447",
    "staggerPoint": "190.0%",
    "tamedRole": "Commando (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Power Bolt",
    "rareDrop": "Power Chip",
    "weakness": "Lightning, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-158",
    "slot": 169,
    "baseSlot": 158,
    "category": "Ancient Automata",
    "subcategory": "Centaurion",
    "name": "Immortal",
    "isDlc": false,
    "hp": "326,400",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Indrajit",
    "rareDrop": "Romulus & Remus",
    "weakness": "Fire, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Stonestump Wastelands, Cloudy; accept Myta’s hunt after the three green-statue Gigantuar fights)"
    ]
  },
  {
    "id": "bestiary-159",
    "slot": 170,
    "baseSlot": 159,
    "category": "Ancient Automata",
    "subcategory": "Centaurion",
    "name": "Centurion Blade",
    "isDlc": false,
    "hp": "32,640",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Fire, Dispel, KO, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Immortal’s Cloudy hunt in Stonestump Wastelands; defeat the Blade before the boss)"
    ]
  },
  {
    "id": "bestiary-160",
    "slot": 171,
    "baseSlot": 160,
    "category": "Ancient Automata",
    "subcategory": "Bomb",
    "name": "Bomb",
    "isDlc": false,
    "hp": "6,000",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "13%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Fire Aegis",
    "weakness": "Ice, Dispel, KO, Wound",
    "locations": [
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-161",
    "slot": 172,
    "baseSlot": 161,
    "category": "Ancient Automata",
    "subcategory": "Bomb",
    "name": "Circuitron",
    "isDlc": false,
    "hp": "12,500",
    "staggerPoint": "150.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Cobaltite",
    "rareDrop": "Lightning Aegis",
    "weakness": "—",
    "locations": [
      "Bresha Ruins -300 AF-"
    ]
  },
  {
    "id": "bestiary-162",
    "slot": 173,
    "baseSlot": 162,
    "category": "Ancient Automata",
    "subcategory": "Bomb",
    "name": "Cryohedron",
    "isDlc": false,
    "hp": "6,000",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "13%",
    "commonDrop": "Mana Sliver",
    "rareDrop": "Ice Aegis",
    "weakness": "Fire, Dispel, KO, Wound",
    "locations": [
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-163",
    "slot": 174,
    "baseSlot": 163,
    "category": "Ancient Automata",
    "subcategory": "Bomb",
    "name": "Cloudburst",
    "isDlc": false,
    "hp": "8,922",
    "staggerPoint": "150.0%",
    "tamedRole": "Ravager (grade 3)",
    "tameChance": "10%",
    "commonDrop": "Mana Chip",
    "rareDrop": "Thrust Bearing",
    "weakness": "Fire, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Stonestump Wastelands, Cloudy)"
    ]
  },
  {
    "id": "bestiary-164",
    "slot": 175,
    "baseSlot": 164,
    "category": "Ancient Automata",
    "subcategory": "Bomb",
    "name": "Tempest",
    "isDlc": false,
    "hp": "18,700",
    "staggerPoint": "200.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Rhodochrosite",
    "rareDrop": "Wind Aegis",
    "weakness": "Wound",
    "locations": [
      "Bresha Ruins -100 AF-"
    ]
  },
  {
    "id": "bestiary-165",
    "slot": 176,
    "baseSlot": 165,
    "category": "Ancient Automata",
    "subcategory": "Bomb",
    "name": "Debris",
    "isDlc": false,
    "hp": "20,074",
    "staggerPoint": "140.0%",
    "tamedRole": "Ravager (grade 4)",
    "tameChance": "10%",
    "commonDrop": "Mana Chip",
    "rareDrop": "Thrust Bearing",
    "weakness": "Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-166",
    "slot": 177,
    "baseSlot": 166,
    "category": "Ancient Automata",
    "subcategory": "Bomb",
    "name": "Grenade",
    "isDlc": false,
    "hp": "41,480",
    "staggerPoint": "150.0%",
    "tamedRole": "Ravager (grade 2)",
    "tameChance": "10%",
    "commonDrop": "Power Booster",
    "rareDrop": "Cobaltite",
    "weakness": "Physical, Dispel, Wound",
    "locations": [
      "Oerba -400 AF-"
    ]
  },
  {
    "id": "bestiary-167",
    "slot": 178,
    "baseSlot": 167,
    "category": "Ancient Automata",
    "subcategory": "Armament",
    "name": "Dreadnought",
    "isDlc": false,
    "hp": "220,320",
    "staggerPoint": "200.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "5%",
    "commonDrop": "Vitality Booster",
    "rareDrop": "Power Booster",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Vile Peaks -010 AF- (ledge overlooking the starting area; stay on the ledge)"
    ]
  },
  {
    "id": "bestiary-dlc-12",
    "slot": 179,
    "baseSlot": null,
    "category": "Soldier",
    "subcategory": "PSICOM Hunter",
    "name": "PSICOM Warden",
    "isDlc": true,
    "hp": "23,400",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Nabaat summon in A Study in Elegant Death; defeat it yourself for the report)"
    ]
  },
  {
    "id": "bestiary-168",
    "slot": 180,
    "baseSlot": 168,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Ghoul",
    "isDlc": false,
    "hp": "2,480",
    "staggerPoint": "120.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Remorse",
    "rareDrop": "Potent Orb",
    "weakness": "Fire, Ice, Lightning, Wind, Dispel, Wound",
    "locations": [
      "Academia -400 AF-"
    ]
  },
  {
    "id": "bestiary-169",
    "slot": 181,
    "baseSlot": 169,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Ghast",
    "isDlc": false,
    "hp": "15,540",
    "staggerPoint": "250.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potion",
    "rareDrop": "Cie'th Tear",
    "weakness": "Fire, Ice, Lightning, Wind",
    "locations": [
      "Bresha Ruins -005 AF-",
      "Oerba -200 AF-",
      "Oerba -300 AF-",
      "Oerba -400 AF-"
    ]
  },
  {
    "id": "bestiary-170",
    "slot": 182,
    "baseSlot": 170,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Strigoi",
    "isDlc": false,
    "hp": "20,049",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Remorse",
    "rareDrop": "Segmented Carapace",
    "weakness": "—",
    "locations": [
      "New Bodhum -Year Unknown-",
      "A Dying World -700 AF-",
      "New Bodhum -700 AF-"
    ]
  },
  {
    "id": "bestiary-171",
    "slot": 183,
    "baseSlot": 171,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Taxim",
    "isDlc": false,
    "hp": "13,500",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Remorse",
    "rareDrop": "Begrimed Claw",
    "weakness": "Fire, Ice, Lightning, Wind",
    "locations": [
      "Academia -400 AF-"
    ]
  },
  {
    "id": "bestiary-172",
    "slot": 184,
    "baseSlot": 172,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Vampire",
    "isDlc": false,
    "hp": "40,595",
    "staggerPoint": "255.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Potent Generator",
    "rareDrop": "Impeder's Opal",
    "weakness": "Fire, Ice, Lightning, Wind, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-",
      "Oerba -400 AF-"
    ]
  },
  {
    "id": "bestiary-173",
    "slot": 185,
    "baseSlot": 173,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Geiseric",
    "isDlc": false,
    "hp": "236,160",
    "staggerPoint": "142.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Remorse",
    "rareDrop": "Gold Bangle",
    "weakness": "Fire, Ice, Lightning, Wind, Debrave, Defaith, Dispel, Wound",
    "locations": [
      "Academia -400 AF- (fixed optional fight at the north fork of northwest New Town; can return while it is undefeated)"
    ]
  },
  {
    "id": "bestiary-174",
    "slot": 186,
    "baseSlot": 174,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Fomoire",
    "isDlc": false,
    "hp": "882,500",
    "staggerPoint": "400.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Power Crystal",
    "rareDrop": "Defender's Topaz",
    "weakness": "Fire, Ice, Lightning, Wind, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-175",
    "slot": 187,
    "baseSlot": 175,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Wladislaus",
    "isDlc": false,
    "hp": "60,010",
    "staggerPoint": "—",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Mana Generator",
    "rareDrop": "Supporter's Amethyst",
    "weakness": "Fire, Ice, Lightning, Wind, Curse, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-",
      "Oerba -400 AF-"
    ]
  },
  {
    "id": "bestiary-176",
    "slot": 188,
    "baseSlot": 176,
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "name": "Malebranche",
    "isDlc": false,
    "hp": "317,700",
    "staggerPoint": "—",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Power Generator",
    "rareDrop": "Berserker's Ruby",
    "weakness": "Fire, Ice, Lightning, Wind, Curse, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-177",
    "slot": 189,
    "baseSlot": 177,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Nelapsi",
    "isDlc": false,
    "hp": "3,349",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Remorse",
    "rareDrop": "Tear of Woe",
    "weakness": "—",
    "locations": [
      "Academia -400 AF-"
    ]
  },
  {
    "id": "bestiary-178",
    "slot": 190,
    "baseSlot": 178,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Varcolaci",
    "isDlc": false,
    "hp": "20,180",
    "staggerPoint": "180.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Vitality Generator",
    "rareDrop": "Healer's Emerald",
    "weakness": "Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-",
      "Oerba -400 AF-"
    ]
  },
  {
    "id": "bestiary-179",
    "slot": 191,
    "baseSlot": 179,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Chonchon",
    "isDlc": false,
    "hp": "2,249",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Painkiller",
    "rareDrop": "Cie'th Tear",
    "weakness": "Magic, KO",
    "locations": [
      "Oerba -200 AF-",
      "The Archylte Steppe -Year Unknown-",
      "Oerba -300 AF-",
      "Oerba -400 AF-",
      "New Bodhum -Year Unknown-",
      "A Dying World -700 AF-",
      "New Bodhum -700 AF-"
    ]
  },
  {
    "id": "bestiary-180",
    "slot": 192,
    "baseSlot": 180,
    "category": "Cie'th",
    "subcategory": "Winged Cie'th",
    "name": "Cocytus",
    "isDlc": false,
    "hp": "28,640",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Remorse",
    "rareDrop": "Tear of Woe",
    "weakness": "Wind, Dispel, Wound",
    "locations": [
      "Academia -400 AF- (scripted New Town fights before Zenobia; use Flight to replay the city if needed)"
    ]
  },
  {
    "id": "bestiary-181",
    "slot": 193,
    "baseSlot": 181,
    "category": "Cie'th",
    "subcategory": "Unusual Cie'th",
    "name": "Ispusteke",
    "isDlc": false,
    "hp": "105,900",
    "staggerPoint": "130.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Mana Crystal",
    "rareDrop": "Blaster's Sapphire",
    "weakness": "Pain, Debrave, Defaith, Dispel, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown-"
    ]
  },
  {
    "id": "bestiary-182",
    "slot": 194,
    "baseSlot": 182,
    "category": "Cie'th",
    "subcategory": "Unusual Cie'th",
    "name": "Seeker",
    "isDlc": false,
    "hp": "3,549",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Holy Water",
    "rareDrop": "Cie'th Tear",
    "weakness": "Magic, KO",
    "locations": [
      "Oerba -200 AF-",
      "The Archylte Steppe -Year Unknown-",
      "Oerba -300 AF-",
      "Oerba -400 AF-",
      "New Bodhum -Year Unknown-",
      "A Dying World -700 AF-"
    ]
  },
  {
    "id": "bestiary-183",
    "slot": 195,
    "baseSlot": 183,
    "category": "Cie'th",
    "subcategory": "Undying",
    "name": "Yomi",
    "isDlc": false,
    "hp": "1,200,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Woe",
    "rareDrop": "Trapezohedron",
    "weakness": "Curse, Wound",
    "locations": [
      "The Archylte Steppe -Year Unknown- (Stormy; after Ochu, return and accept Tipur’s hunt, then glide to the lone Grave Ridge pillar)"
    ]
  },
  {
    "id": "bestiary-184",
    "slot": 196,
    "baseSlot": 184,
    "category": "Cie'th",
    "subcategory": "Undying",
    "name": "Zenobia",
    "isDlc": false,
    "hp": "209,920",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Woe",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Academia -400 AF- (New Town after the two Cocytus fights; replay with Flight if needed)"
    ]
  },
  {
    "id": "bestiary-185",
    "slot": 197,
    "baseSlot": 185,
    "category": "Cie'th",
    "subcategory": "Undying",
    "name": "Vaballathus",
    "isDlc": false,
    "hp": "9,194",
    "staggerPoint": "130.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Fire, Ice, Lightning, Wind, Wound",
    "locations": [
      "Academia -400 AF- (Zenobia’s add in New Town; defeat one in the boss fight)"
    ]
  },
  {
    "id": "bestiary-186",
    "slot": 198,
    "baseSlot": 186,
    "category": "Cie'th",
    "subcategory": "Undying",
    "name": "Gorgyra",
    "isDlc": false,
    "hp": "848,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Tear of Woe",
    "rareDrop": "None",
    "weakness": "Fire, Ice, Lightning, Wind, Wound",
    "locations": [
      "Yaschas Massif -01X AF- (Pass of Paddra hunt; accept from Duncan at the control-room ramp)"
    ]
  },
  {
    "id": "bestiary-187",
    "slot": 199,
    "baseSlot": 187,
    "category": "Cie'th",
    "subcategory": "Undying",
    "name": "Raspatil",
    "isDlc": false,
    "hp": "3,666,000",
    "staggerPoint": "500.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Scarletite",
    "rareDrop": "Royal Armlet",
    "weakness": "Deprotect, Deshell, Dispel, Wound",
    "locations": [
      "Oerba -400 AF- (The Ashensand distortion by the beach and stairs; Normal for Fair Fighter only)"
    ]
  },
  {
    "id": "bestiary-188",
    "slot": 200,
    "baseSlot": 188,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Oerba",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "34,560",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Oerba -200 AF-"
    ]
  },
  {
    "id": "bestiary-189",
    "slot": 201,
    "baseSlot": 189,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Void Beyond (Serah + monster)",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "12,000",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "The Void Beyond -Year Unknown- (Episode 5, sixth conversation; Scope OFF for the story fight, Serah + one monster)"
    ]
  },
  {
    "id": "bestiary-190",
    "slot": 202,
    "baseSlot": 190,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Dying World (Noel Solo — 5,000 HP)",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "5,000",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Martyr's Emblem",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "A Dying World -700 AF- (Noel alone in Farseers’ Settlement; win this 5,000 HP story duel. Replay via closed Academia 4XX AF with Scope OFF here)"
    ]
  },
  {
    "id": "bestiary-191",
    "slot": 203,
    "baseSlot": 191,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Academia",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "38,830",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-192",
    "slot": 204,
    "baseSlot": 192,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Valhalla",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "52,950",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Valhalla -??? AF- (second duel in the Academia 500 AF finale; replay from Academia 500 AF, not the unlocked Valhalla node)"
    ]
  },
  {
    "id": "bestiary-193",
    "slot": 205,
    "baseSlot": 193,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Oerba (Paradox Scope)",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "424,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Oerba -200 AF- (close with Encounters; Scope ON before the Oracle Drive on the schoolhouse roof)"
    ]
  },
  {
    "id": "bestiary-194",
    "slot": 206,
    "baseSlot": 194,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Void Beyond (Paradox Scope)",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "90,032",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "The Void Beyond -Year Unknown- (replay from closed Academia 4XX AF; Scope ON before the sixth conversation, Serah + one monster)"
    ]
  },
  {
    "id": "bestiary-195",
    "slot": 207,
    "baseSlot": 195,
    "category": "Special",
    "subcategory": "Protector",
    "name": "Caius Ballad",
    "variantLabel": "Dying World (Paradox Scope)",
    "spoilerSafeName": "Temporal Antagonist",
    "isDlc": false,
    "hp": "30,052",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "A Dying World -700 AF- (replay from closed Academia 4XX AF; Scope ON on arrival at Beaten Path, then win both health bars with Noel)"
    ]
  },
  {
    "id": "bestiary-196",
    "slot": 208,
    "baseSlot": 196,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Proto fal'Cie Adam",
    "variantLabel": "First battle",
    "spoilerSafeName": "Episode 4 Tower Boss",
    "isDlc": false,
    "hp": "74,250",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 1)"
    ]
  },
  {
    "id": "bestiary-197",
    "slot": 209,
    "baseSlot": 197,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Right Manipulator",
    "variantLabel": "First battle",
    "spoilerSafeName": "Episode 4 Tower Boss — Right Part",
    "isDlc": false,
    "hp": "11,420",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 1)"
    ]
  },
  {
    "id": "bestiary-198",
    "slot": 210,
    "baseSlot": 198,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Left Manipulator",
    "variantLabel": "First battle",
    "spoilerSafeName": "Episode 4 Tower Boss — Left Part",
    "isDlc": false,
    "hp": "11,420",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 1)"
    ]
  },
  {
    "id": "bestiary-199",
    "slot": 211,
    "baseSlot": 199,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Proto fal'Cie Adam",
    "variantLabel": "Even battles",
    "spoilerSafeName": "Episode 4 Tower Boss",
    "isDlc": false,
    "hp": "212,160",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Gold Nugget",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 2)"
    ]
  },
  {
    "id": "bestiary-200",
    "slot": 212,
    "baseSlot": 200,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Right Manipulator",
    "variantLabel": "Even battles",
    "spoilerSafeName": "Episode 4 Tower Boss — Right Part",
    "isDlc": false,
    "hp": "16,320",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Gold Nugget",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 2)"
    ]
  },
  {
    "id": "bestiary-201",
    "slot": 213,
    "baseSlot": 201,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Left Manipulator",
    "variantLabel": "Even battles",
    "spoilerSafeName": "Episode 4 Tower Boss — Left Part",
    "isDlc": false,
    "hp": "16,320",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Gold Nugget",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 2)"
    ]
  },
  {
    "id": "bestiary-202",
    "slot": 214,
    "baseSlot": 202,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Proto fal'Cie Adam",
    "variantLabel": "Odd battles",
    "spoilerSafeName": "Episode 4 Tower Boss",
    "isDlc": false,
    "hp": "74,250",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 3; with Scope OFF, choose anything except \"Scream at Hope!\" after Round 2)"
    ]
  },
  {
    "id": "bestiary-203",
    "slot": 215,
    "baseSlot": 203,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Right Manipulator",
    "variantLabel": "Odd battles",
    "spoilerSafeName": "Episode 4 Tower Boss — Right Part",
    "isDlc": false,
    "hp": "11,420",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 3; with Scope OFF, choose anything except \"Scream at Hope!\" after Round 2)"
    ]
  },
  {
    "id": "bestiary-204",
    "slot": 216,
    "baseSlot": 204,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Left Manipulator",
    "variantLabel": "Odd battles",
    "spoilerSafeName": "Episode 4 Tower Boss — Left Part",
    "isDlc": false,
    "hp": "11,420",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (Round 3; with Scope OFF, choose anything except \"Scream at Hope!\" after Round 2)"
    ]
  },
  {
    "id": "bestiary-205",
    "slot": 217,
    "baseSlot": 205,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Proto fal'Cie Adam",
    "variantLabel": "Paradox Scope",
    "spoilerSafeName": "Episode 4 Tower Boss",
    "isDlc": false,
    "hp": "551,200",
    "staggerPoint": "200.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Vitality Generator",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (close with Facts; Scope ON before ascending the AI Nucleus stairs)"
    ]
  },
  {
    "id": "bestiary-206",
    "slot": 218,
    "baseSlot": 206,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Right Manipulator",
    "variantLabel": "Paradox Scope",
    "spoilerSafeName": "Episode 4 Tower Boss — Right Part",
    "isDlc": false,
    "hp": "16,320",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Power Generator",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (close with Facts; Scope ON before ascending the AI Nucleus stairs)"
    ]
  },
  {
    "id": "bestiary-207",
    "slot": 219,
    "baseSlot": 207,
    "category": "Special",
    "subcategory": "Fal'Cie",
    "name": "Left Manipulator",
    "variantLabel": "Paradox Scope",
    "spoilerSafeName": "Episode 4 Tower Boss — Left Part",
    "isDlc": false,
    "hp": "16,320",
    "staggerPoint": "150.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Power Generator",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Augusta Tower -200 AF- (close with Facts; Scope ON before ascending the AI Nucleus stairs)"
    ]
  },
  {
    "id": "bestiary-208",
    "slot": 220,
    "baseSlot": 208,
    "category": "Special",
    "subcategory": "Eidolon",
    "name": "Chaos Bahamut",
    "variantLabel": "Academia 500 AF",
    "spoilerSafeName": "Episode 6 Bridge Dragon Boss",
    "isDlc": false,
    "hp": "79,930",
    "staggerPoint": "—",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "Phoenix Down",
    "rareDrop": "Phoenix Blood",
    "weakness": "—",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-209",
    "slot": 221,
    "baseSlot": 209,
    "category": "Special",
    "subcategory": "Eidolon",
    "name": "Twilight Odin",
    "spoilerSafeName": "Vile Peaks Eidolon",
    "variantLabel": "Vile Peaks 010 / 200 AF",
    "isDlc": false,
    "hp": "706,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "100%",
    "commonDrop": "Martyr's Badge",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Vile Peaks -200 AF- (Guaranteed Tame on Defeat)",
      "Vile Peaks -010 AF-"
    ]
  },
  {
    "id": "bestiary-210",
    "slot": 222,
    "baseSlot": 210,
    "category": "Special",
    "subcategory": "Winged Chaos",
    "name": "Jet Bahamut",
    "spoilerSafeName": "Final Trio Boss A",
    "isDlc": false,
    "hp": "1,059,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-211",
    "slot": 223,
    "baseSlot": 211,
    "category": "Special",
    "subcategory": "Winged Chaos",
    "name": "Garnet Bahamut",
    "spoilerSafeName": "Final Trio Boss C",
    "isDlc": false,
    "hp": "141,200",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-212",
    "slot": 224,
    "baseSlot": 212,
    "category": "Special",
    "subcategory": "Winged Chaos",
    "name": "Amber Bahamut",
    "spoilerSafeName": "Final Trio Boss B",
    "isDlc": false,
    "hp": "141,200",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "Wound",
    "locations": [
      "Academia -500 AF-"
    ]
  },
  {
    "id": "bestiary-dlc-13",
    "slot": 225,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Fantasy",
    "name": "Typhon",
    "isDlc": true,
    "hp": "3,720,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 5)",
    "tameChance": "15%",
    "commonDrop": "Mana Generator",
    "rareDrop": "Vitality Generator",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Uninvited Invertebrate, after taking Ultros to half HP)"
    ]
  },
  {
    "id": "bestiary-dlc-14",
    "slot": 226,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Fantasy",
    "name": "Ultros",
    "isDlc": true,
    "hp": "892,800",
    "staggerPoint": "—",
    "tamedRole": "Synergist (grade 5)",
    "tameChance": "Guaranteed with a Perfect Cinematic Bonus",
    "commonDrop": "Succulent Fruit",
    "rareDrop": "Malodorous Fruit",
    "weakness": "Fire, Lightning",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Uninvited Invertebrate)"
    ]
  },
  {
    "id": "bestiary-dlc-15",
    "slot": 227,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Fantasy",
    "name": "Omega",
    "isDlc": true,
    "hp": "882,500",
    "staggerPoint": "None normally; 100% during Overheat",
    "tamedRole": "Commando (grade 3)",
    "tameChance": "10% reported; some guides give 7%",
    "commonDrop": "Power Generator",
    "rareDrop": "Kaiser Knuckles",
    "weakness": "Lightning",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Bringer of the End)"
    ]
  },
  {
    "id": "bestiary-dlc-16",
    "slot": 228,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Fantasy",
    "name": "Gilgamesh",
    "isDlc": true,
    "hp": "9,999,999",
    "staggerPoint": "255.0%",
    "tamedRole": "Commando (grade 5)",
    "tameChance": "25.15% (sword form)",
    "commonDrop": "Power Crystal",
    "rareDrop": "Genji Glove",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Clash on the Big Bridge, sword form)"
    ]
  },
  {
    "id": "bestiary-dlc-17",
    "slot": 229,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Fantasy",
    "name": "PuPu",
    "isDlc": true,
    "hp": "34,480",
    "staggerPoint": "—",
    "tamedRole": "Medic (grade 5)",
    "tameChance": "10% (one roll per clear)",
    "commonDrop": "Mana Generator",
    "rareDrop": "Elixir",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Take Me to Your Leader)"
    ]
  },
  {
    "id": "bestiary-dlc-18",
    "slot": 230,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Fantasy",
    "name": "UFO",
    "isDlc": true,
    "hp": "3,534,200",
    "staggerPoint": "300.0%",
    "tamedRole": "Untameable",
    "tameChance": "—",
    "commonDrop": "None",
    "rareDrop": "None",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Take Me to Your Leader)"
    ]
  },
  {
    "id": "bestiary-dlc-19",
    "slot": 231,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Champion",
    "name": "Nabaat",
    "isDlc": true,
    "hp": "781,000",
    "staggerPoint": "500.0%",
    "tamedRole": "Saboteur (grade 5)",
    "tameChance": "10%",
    "commonDrop": "Mana Crystal",
    "rareDrop": "Colonel's Glasses",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; A Study in Elegant Death)"
    ]
  },
  {
    "id": "bestiary-dlc-20",
    "slot": 232,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Champion",
    "name": "Lieutenant Amodar",
    "isDlc": true,
    "hp": "636,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Commando (grade 5)",
    "tameChance": "7% (defeat last)",
    "commonDrop": "Vitality Crystal",
    "rareDrop": "Sergeant's Badge",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Operation XIII-2, duo phase)"
    ]
  },
  {
    "id": "bestiary-dlc-21",
    "slot": 233,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Champion",
    "name": "Lightning",
    "isDlc": true,
    "hp": "636,000",
    "staggerPoint": "300.0%",
    "tamedRole": "Ravager (grade 5)",
    "tameChance": "7% (defeat last)",
    "commonDrop": "Mana Crystal",
    "rareDrop": "Lightning Cross",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; Operation XIII-2, duo phase)"
    ]
  },
  {
    "id": "bestiary-dlc-22",
    "slot": 234,
    "baseSlot": null,
    "category": "Special",
    "subcategory": "Champion",
    "name": "Snow",
    "isDlc": true,
    "hp": "9,999,999",
    "staggerPoint": "500.0%",
    "tamedRole": "Sentinel (grade 5)",
    "tameChance": "30%",
    "commonDrop": "Vitality Crystal",
    "rareDrop": "Snow's Bandanna",
    "weakness": "—",
    "locations": [
      "Coliseum -??? AF- (DLC arena; The One You Love)"
    ]
  }
];

export const BESTIARY_ROSTER_CATEGORIES = [
  'Rift Beast',
  'Feral Creature',
  'Militarized Unit',
  'Ancient Automata',
  "Cie'th",
  'Soldier',
  'Special',
] as const;

export const BASE_BESTIARY_IDS: string[] = BESTIARY_ROSTER.filter((e) => !e.isDlc).map((e) => e.id);
export const DLC_BESTIARY_IDS: string[] = BESTIARY_ROSTER.filter((e) => e.isDlc).map((e) => e.id);
export const ALL_BESTIARY_IDS: string[] = BESTIARY_ROSTER.map((e) => e.id);
