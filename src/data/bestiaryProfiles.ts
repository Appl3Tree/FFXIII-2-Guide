// Full FFXIII-2 Bestiary Combat Profiles & Non-Report Playable Encounters
// Cross-checked across Gamer Corner keyed monster cards (245 encounters), Final Fantasy Wiki Bestiary, and Piggyback/GameFAQs base tables.

export interface BestiaryCombatProfile {
  sourceSlug: string;
  strength?: string;
  magic?: string;
  chainResistance?: string;
  cp?: string;
  gil?: string;
  launch?: string;
  commonDropRate?: string;
  rareDropRate?: string;
  affinities: Record<string, string>;
  statusImmune: string[];
  statusVulnerable: string[];
  note?: string;
}

export interface ExtraEncounterEntry extends BestiaryCombatProfile {
  id: string;
  name: string;
  spoilerSafeName: string;
  era: string;
  category: string;
  subcategory: string;
  isDlc: boolean;
  hp: string;
  staggerPoint: string;
  commonDrop?: string;
  rareDrop?: string;
}

export const BESTIARY_PROFILES: Record<string, BestiaryCombatProfile> = {
  "bestiary-001": {
    "sourceSlug": "nekton",
    "strength": "7",
    "magic": "7",
    "chainResistance": "0",
    "cp": "4",
    "gil": "10",
    "launch": "Weakness",
    "commonDropRate": "10%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (80%)",
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Dispel (100%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-002": {
    "sourceSlug": "clione",
    "strength": "65",
    "magic": "65",
    "chainResistance": "0",
    "cp": "40",
    "gil": "54",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (97%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-003": {
    "sourceSlug": "pleuston",
    "strength": "35",
    "magic": "110",
    "chainResistance": "50",
    "cp": "75",
    "gil": "180",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-004": {
    "sourceSlug": "meonekton",
    "strength": "15",
    "magic": "21",
    "chainResistance": "0",
    "cp": "12",
    "gil": "20",
    "launch": "Immune",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (80%)",
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Dispel (100%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-005": {
    "sourceSlug": "chelicerata",
    "strength": "72",
    "magic": "120",
    "chainResistance": "25",
    "cp": "70",
    "gil": "72",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "10%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-006": {
    "sourceSlug": "pantopoda",
    "strength": "220",
    "magic": "280",
    "chainResistance": "66",
    "cp": "75",
    "gil": "180",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-007": {
    "sourceSlug": "gogmagog/1",
    "strength": "110",
    "magic": "10",
    "chainResistance": "90",
    "cp": "300",
    "gil": "450",
    "launch": "Immune",
    "commonDropRate": "100%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (55%)",
      "Pain (55%)",
      "Fog (55%)",
      "Curse (55%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Daze (55%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-008": {
    "sourceSlug": "gogmagog/2",
    "strength": "70",
    "magic": "10",
    "chainResistance": "90",
    "cp": "300",
    "gil": "450",
    "launch": "Immune",
    "commonDropRate": "100%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (55%)",
      "Pain (55%)",
      "Fog (55%)",
      "Curse (55%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Daze (55%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-009": {
    "sourceSlug": "gogmagog/3",
    "strength": "307",
    "magic": "155",
    "chainResistance": "55",
    "cp": "300",
    "gil": "450",
    "launch": "Immune",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Curse",
      "Daze",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Pain (70%)",
      "Fog (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-010": {
    "sourceSlug": "aloeidai",
    "strength": "178",
    "magic": "89",
    "chainResistance": "80",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (70%)",
      "Dispel (70%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-011": {
    "sourceSlug": "pacos-amethyst",
    "strength": "190",
    "magic": "190",
    "chainResistance": "40",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Slow",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Deprotect (60%)",
      "Deshell (60%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Dispel (70%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-012": {
    "sourceSlug": "pacos-luvulite",
    "strength": "190",
    "magic": "190",
    "chainResistance": "40",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Slow",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Deprotect (60%)",
      "Deshell (60%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Dispel (70%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-dlc-01": {
    "sourceSlug": "valfodr-lv-1",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-02": {
    "sourceSlug": "valfodr-lv-15",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Published HP and spoil-rate figures vary slightly across sources; recruitment roll is 0% at Lv. 1–15, 2% Lv. 45, 5% Lv. 70, 100% Lv. 99."
  },
  "bestiary-dlc-03": {
    "sourceSlug": "valfodr-lv-45",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Published HP and spoil-rate figures vary slightly across sources; recruitment roll is 0% at Lv. 1–15, 2% Lv. 45, 5% Lv. 70, 100% Lv. 99."
  },
  "bestiary-dlc-04": {
    "sourceSlug": "valfodr-lv-70",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-05": {
    "sourceSlug": "valfodr-lv-99",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-013": {
    "sourceSlug": "silver-lobo",
    "strength": "115",
    "magic": "45",
    "chainResistance": "80",
    "cp": "120",
    "gil": "145",
    "launch": "Weakness",
    "commonDropRate": "33%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-014": {
    "sourceSlug": "gorgonopsid",
    "strength": "22",
    "magic": "15",
    "chainResistance": "50",
    "cp": "28",
    "gil": "35",
    "launch": "Weakness",
    "commonDropRate": "33%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (80%)",
      "Pain (80%)",
      "Fog (80%)",
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (80%)",
      "Daze (80%)",
      "Dispel (30%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-015": {
    "sourceSlug": "uridimmu",
    "strength": "75",
    "magic": "50",
    "chainResistance": "50",
    "cp": "40",
    "gil": "45",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Pain (75%)",
      "Fog (75%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-016": {
    "sourceSlug": "managarmr",
    "strength": "420",
    "magic": "912",
    "chainResistance": "33",
    "cp": "200",
    "gil": "600",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Daze (10%)",
      "Dispel (70%)",
      "KO (50%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-017": {
    "sourceSlug": "ugallu",
    "strength": "254",
    "magic": "724",
    "chainResistance": "90",
    "cp": "450",
    "gil": "1,013",
    "launch": "Immune",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Curse",
      "Slow",
      "Daze",
      "Dispel"
    ],
    "statusVulnerable": [
      "Fog (50%)",
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (40%)"
    ]
  },
  "bestiary-018": {
    "sourceSlug": "albino-lobo",
    "strength": "150",
    "magic": "100",
    "chainResistance": "75",
    "cp": "80",
    "gil": "90",
    "launch": "Weakness",
    "commonDropRate": "10%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Pain (75%)",
      "Fog (75%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-019": {
    "sourceSlug": "bloodfang-bass",
    "strength": "89",
    "magic": "89",
    "chainResistance": "30",
    "cp": "24",
    "gil": "54",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (100%)",
      "Pain (100%)",
      "Fog (100%)",
      "Curse (100%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (100%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (100%)",
      "Daze (100%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-020": {
    "sourceSlug": "breshan-bass",
    "strength": "133",
    "magic": "151",
    "chainResistance": "80",
    "cp": "61",
    "gil": "138",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-021": {
    "sourceSlug": "hedge-frog",
    "strength": "114",
    "magic": "114",
    "chainResistance": "10",
    "cp": "40",
    "gil": "63",
    "launch": "Weakness",
    "commonDropRate": "15%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Immune",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-022": {
    "sourceSlug": "mud-frog",
    "strength": "257",
    "magic": "257",
    "chainResistance": "70",
    "cp": "107",
    "gil": "167",
    "launch": "Weakness",
    "commonDropRate": "15%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Immune",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-023": {
    "sourceSlug": "ceratosaur",
    "strength": "42",
    "magic": "76",
    "chainResistance": "0",
    "cp": "35",
    "gil": "70",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (85%)",
      "Deshell (85%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ],
    "note": "Magic 76 verified across FF Wiki, Split Infinity, and Krystal109 (Gamer Corner CSV typo lists 6)."
  },
  "bestiary-024": {
    "sourceSlug": "ceratoraptor",
    "strength": "50",
    "magic": "60",
    "chainResistance": "75",
    "cp": "60",
    "gil": "100",
    "launch": "Weakness",
    "commonDropRate": "33%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (30%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-025": {
    "sourceSlug": "spiceacilian",
    "strength": "30",
    "chainResistance": "75",
    "cp": "8",
    "gil": "10",
    "launch": "Weakness",
    "commonDropRate": "10%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (80%)",
      "Pain (80%)",
      "Fog (80%)",
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (80%)",
      "Daze (80%)",
      "Dispel (100%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-026": {
    "sourceSlug": "tabasco-toad",
    "strength": "30",
    "magic": "20",
    "chainResistance": "75",
    "cp": "50",
    "gil": "70",
    "launch": "Weakness",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (80%)",
      "Pain (80%)",
      "Fog (80%)",
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (80%)",
      "Daze (80%)",
      "Dispel (100%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-027": {
    "sourceSlug": "pitterpatter",
    "strength": "60",
    "magic": "108",
    "chainResistance": "30",
    "cp": "60",
    "gil": "135",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Absorbed",
      "Lightning": "Weakness",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (100%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (100%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-028": {
    "sourceSlug": "chunerpeton",
    "strength": "89",
    "magic": "89",
    "chainResistance": "60",
    "cp": "38",
    "gil": "86",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (70%)",
      "Daze (100%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-029": {
    "sourceSlug": "gremlin",
    "strength": "10",
    "magic": "70",
    "chainResistance": "0",
    "cp": "23",
    "gil": "27",
    "launch": "Weakness",
    "commonDropRate": "33%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (75%)",
      "Pain (40%)",
      "Fog (100%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-030": {
    "sourceSlug": "garchimacera",
    "strength": "10",
    "magic": "70",
    "chainResistance": "0",
    "cp": "23",
    "gil": "27",
    "launch": "Weakness",
    "commonDropRate": "33%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (75%)",
      "Pain (40%)",
      "Fog (100%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-031": {
    "sourceSlug": "imp",
    "strength": "65",
    "magic": "65",
    "chainResistance": "90",
    "cp": "50",
    "gil": "128",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-032": {
    "sourceSlug": "ahriman",
    "strength": "185",
    "magic": "185",
    "chainResistance": "90",
    "cp": "57",
    "gil": "163",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (10%)",
      "Daze (10%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-033": {
    "sourceSlug": "bamapama",
    "strength": "76",
    "magic": "76",
    "chainResistance": "60",
    "cp": "50",
    "gil": "100",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-034": {
    "sourceSlug": "mimi",
    "strength": "76",
    "magic": "76",
    "chainResistance": "60",
    "cp": "50",
    "gil": "100",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-035": {
    "sourceSlug": "fachan",
    "strength": "25",
    "magic": "85",
    "chainResistance": "0",
    "cp": "40",
    "gil": "85",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (80%)",
      "Curse (70%)",
      "Deprotect (85%)",
      "Deshell (85%)",
      "Imperil (85%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-036": {
    "sourceSlug": "unsaganashi",
    "strength": "25",
    "magic": "85",
    "chainResistance": "0",
    "cp": "40",
    "gil": "85",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (80%)",
      "Curse (70%)",
      "Deprotect (85%)",
      "Deshell (85%)",
      "Imperil (85%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-037": {
    "sourceSlug": "amanojaku",
    "strength": "20",
    "magic": "140",
    "chainResistance": "0",
    "cp": "46",
    "gil": "51",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (75%)",
      "Pain (40%)",
      "Fog (100%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-038": {
    "sourceSlug": "notsugo",
    "strength": "20",
    "magic": "140",
    "chainResistance": "0",
    "cp": "46",
    "gil": "51",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (75%)",
      "Pain (40%)",
      "Fog (100%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-039": {
    "sourceSlug": "apotamkin",
    "strength": "10",
    "magic": "170",
    "chainResistance": "95",
    "cp": "100",
    "gil": "100",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (100%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-dlc-06": {
    "sourceSlug": "leyak",
    "chainResistance": "100",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-040": {
    "sourceSlug": "yaksha",
    "strength": "110",
    "magic": "25",
    "chainResistance": "50",
    "cp": "90",
    "gil": "200",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (70%)",
      "KO (50%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-041": {
    "sourceSlug": "yakshini",
    "strength": "122",
    "magic": "122",
    "chainResistance": "50",
    "cp": "90",
    "gil": "200",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Fog",
      "Deshell"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Curse (100%)",
      "Deprotect (70%)",
      "Imperil (70%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (50%)",
      "Wound (100%)",
      "Provoke (30%)"
    ]
  },
  "bestiary-042": {
    "sourceSlug": "gandayaks",
    "strength": "150",
    "chainResistance": "66",
    "cp": "72",
    "gil": "84",
    "launch": "Weakness",
    "commonDropRate": "33%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (90%)",
      "Fog (70%)",
      "Curse (90%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-043": {
    "sourceSlug": "vodianoi",
    "strength": "329",
    "magic": "329",
    "chainResistance": "60",
    "cp": "150",
    "gil": "306",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Deshell",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (100%)",
      "Deprotect (70%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (100%)",
      "Dispel (100%)",
      "KO (50%)",
      "Wound (100%)",
      "Provoke (30%)"
    ]
  },
  "bestiary-044": {
    "sourceSlug": "shaguma",
    "strength": "286",
    "magic": "25",
    "chainResistance": "75",
    "cp": "216",
    "gil": "480",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (70%)",
      "KO (50%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-045": {
    "sourceSlug": "gahongas",
    "strength": "33",
    "magic": "120",
    "chainResistance": "66",
    "cp": "58",
    "gil": "60",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (90%)",
      "Curse (90%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-046": {
    "sourceSlug": "samovira",
    "strength": "296",
    "magic": "296",
    "chainResistance": "80",
    "cp": "150",
    "gil": "306",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-047": {
    "sourceSlug": "haguma",
    "strength": "318",
    "magic": "318",
    "chainResistance": "80",
    "cp": "216",
    "gil": "480",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-048": {
    "sourceSlug": "barbed-specter",
    "strength": "106",
    "magic": "106",
    "chainResistance": "50",
    "cp": "69",
    "gil": "125",
    "launch": "Immune",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-049": {
    "sourceSlug": "triffid",
    "strength": "50",
    "magic": "150",
    "chainResistance": "30",
    "cp": "60",
    "gil": "120",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-050": {
    "sourceSlug": "clematis",
    "strength": "74",
    "magic": "74",
    "chainResistance": "50",
    "cp": "72",
    "gil": "162",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-051": {
    "sourceSlug": "dendrobium",
    "strength": "85",
    "magic": "85",
    "chainResistance": "66",
    "cp": "50",
    "gil": "55",
    "launch": "Immune",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (75%)",
      "Pain (75%)",
      "Fog (75%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-052": {
    "sourceSlug": "mandrake",
    "strength": "82",
    "magic": "76",
    "chainResistance": "75",
    "cp": "64",
    "gil": "76",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (30%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-053": {
    "sourceSlug": "necrosis",
    "strength": "164",
    "magic": "152",
    "chainResistance": "75",
    "cp": "128",
    "gil": "141",
    "launch": "Immune",
    "commonDropRate": "15%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (30%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-054": {
    "sourceSlug": "navidon",
    "strength": "514",
    "magic": "893",
    "chainResistance": "95",
    "cp": "640",
    "gil": "1,306",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Absorbed",
      "Lightning": "Resistant",
      "Wind": "Immune",
      "Physical": "Immune",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Curse",
      "Deprotect",
      "Deshell",
      "Daze"
    ],
    "statusVulnerable": [
      "Pain (50%)",
      "Fog (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-055": {
    "sourceSlug": "bunkerbeast",
    "strength": "389",
    "magic": "329",
    "chainResistance": "95",
    "cp": "180",
    "gil": "594",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-056": {
    "sourceSlug": "calautidon",
    "strength": "1,360",
    "magic": "420",
    "chainResistance": "99",
    "cp": "45",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (65%)",
      "Pain (65%)",
      "Fog (65%)",
      "Curse (65%)",
      "Deprotect (65%)",
      "Deshell (65%)",
      "Imperil (65%)",
      "Debrave (65%)",
      "Defaith (65%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (65%)",
      "KO (100%)",
      "Wound (65%)",
      "Provoke (65%)"
    ]
  },
  "bestiary-057": {
    "sourceSlug": "crawler",
    "strength": "181",
    "magic": "124",
    "chainResistance": "80",
    "cp": "45",
    "gil": "115",
    "launch": "Resistant",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-058": {
    "sourceSlug": "caterchipillar",
    "strength": "171",
    "magic": "171",
    "chainResistance": "40",
    "cp": "54",
    "gil": "91",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-059": {
    "sourceSlug": "sarracenia",
    "strength": "60",
    "magic": "60",
    "chainResistance": "50",
    "cp": "22",
    "gil": "30",
    "launch": "Resistant",
    "commonDropRate": "10%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (80%)",
      "Pain (80%)",
      "Fog (80%)",
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (80%)",
      "Daze (80%)",
      "Dispel (100%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-060": {
    "sourceSlug": "spiranthes",
    "strength": "42",
    "magic": "64",
    "chainResistance": "80",
    "cp": "35",
    "gil": "44",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (75%)",
      "Pain (75%)",
      "Fog (75%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-061": {
    "sourceSlug": "exoray",
    "strength": "120",
    "magic": "120",
    "chainResistance": "50",
    "cp": "44",
    "gil": "48",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "20%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (80%)",
      "Pain (80%)",
      "Fog (80%)",
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (80%)",
      "Daze (80%)",
      "Dispel (100%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-062": {
    "sourceSlug": "svarog",
    "strength": "150",
    "magic": "350",
    "chainResistance": "50",
    "cp": "250",
    "gil": "360",
    "launch": "Immune",
    "commonDropRate": "40%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (30%)",
      "Fog (30%)",
      "Curse (30%)",
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (30%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Slow (30%)",
      "Daze (30%)",
      "Dispel (30%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-063": {
    "sourceSlug": "vouivre",
    "strength": "450",
    "magic": "380",
    "chainResistance": "70",
    "cp": "90",
    "gil": "480",
    "launch": "Immune",
    "commonDropRate": "40%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (55%)",
      "Pain (55%)",
      "Fog (55%)",
      "Curse (55%)",
      "Deprotect (55%)",
      "Deshell (55%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Daze (55%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-064": {
    "sourceSlug": "kanna-kamuy",
    "strength": "588",
    "magic": "235",
    "chainResistance": "80",
    "cp": "750",
    "gil": "2,250",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Deprotect",
      "Deshell",
      "Imperil"
    ],
    "statusVulnerable": [
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-065": {
    "sourceSlug": "deathgaze",
    "strength": "1,055",
    "magic": "329",
    "chainResistance": "85",
    "cp": "900",
    "gil": "2,430",
    "launch": "Immune",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Curse (70%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-066": {
    "sourceSlug": "illuyankas",
    "strength": "913",
    "magic": "137",
    "chainResistance": "80",
    "cp": "336",
    "gil": "1,008",
    "launch": "Immune",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-067": {
    "sourceSlug": "xolotl",
    "strength": "560",
    "magic": "720",
    "chainResistance": "33",
    "cp": "350",
    "gil": "800",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (100%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (50%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (10%)",
      "Daze (10%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-068": {
    "sourceSlug": "miquiztli",
    "strength": "320",
    "magic": "500",
    "chainResistance": "50",
    "cp": "350",
    "gil": "800",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Absorbed",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (100%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (50%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (10%)",
      "Daze (10%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-069": {
    "sourceSlug": "tezcatlipoca",
    "strength": "1,200",
    "magic": "2,400",
    "chainResistance": "75",
    "gil": "10,000",
    "launch": "Immune",
    "commonDropRate": "100%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (10%)",
      "Dispel (50%)",
      "KO (100%)",
      "Wound (50%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-070": {
    "sourceSlug": "long-gui",
    "strength": "2,228",
    "magic": "2,228",
    "chainResistance": "100",
    "cp": "4,000",
    "gil": "7,200",
    "launch": "Immune",
    "commonDropRate": "10%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Debrave",
      "Defaith",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Slow (50%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-071": {
    "sourceSlug": "flanbanero",
    "strength": "80",
    "magic": "170",
    "chainResistance": "90",
    "cp": "85",
    "gil": "120",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "10%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect"
    ],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deshell (30%)",
      "Imperil (80%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-072": {
    "sourceSlug": "seeping-brie",
    "strength": "286",
    "magic": "172",
    "chainResistance": "90",
    "cp": "110",
    "gil": "281",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (100%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (100%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-073": {
    "sourceSlug": "flangonzola",
    "strength": "160",
    "magic": "170",
    "chainResistance": "95",
    "cp": "210",
    "gil": "231",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Deprotect"
    ],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deshell (30%)",
      "Imperil (80%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-074": {
    "sourceSlug": "flandit",
    "strength": "130",
    "magic": "90",
    "chainResistance": "90",
    "cp": "100",
    "gil": "120",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "10%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Resistant",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Deprotect"
    ],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deshell (30%)",
      "Imperil (80%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-075": {
    "sourceSlug": "garganzola",
    "strength": "650",
    "magic": "111",
    "chainResistance": "66",
    "cp": "160",
    "gil": "130",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "10%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (50%)",
      "Fog (50%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (50%)",
      "KO (50%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-076": {
    "sourceSlug": "miniflan",
    "strength": "15",
    "magic": "35",
    "chainResistance": "90",
    "cp": "25",
    "gil": "50",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-077": {
    "sourceSlug": "blue-miniflan",
    "strength": "15",
    "magic": "35",
    "chainResistance": "90",
    "cp": "25",
    "gil": "50",
    "launch": "Weakness",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-078": {
    "sourceSlug": "yellow-miniflan",
    "strength": "15",
    "magic": "35",
    "chainResistance": "90",
    "cp": "25",
    "gil": "50",
    "launch": "Weakness",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-079": {
    "sourceSlug": "black-miniflan",
    "strength": "15",
    "magic": "35",
    "chainResistance": "90",
    "cp": "25",
    "gil": "50",
    "launch": "Weakness",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-080": {
    "sourceSlug": "pink-miniflan",
    "strength": "15",
    "magic": "35",
    "chainResistance": "90",
    "cp": "25",
    "gil": "50",
    "launch": "Weakness",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (30%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Imperil (100%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-081": {
    "sourceSlug": "mutantomato",
    "strength": "82",
    "magic": "82",
    "chainResistance": "85",
    "cp": "300",
    "launch": "Resistant",
    "commonDropRate": "50%",
    "rareDropRate": "100%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-082": {
    "sourceSlug": "royal-ripeness/1",
    "strength": "125",
    "magic": "125",
    "chainResistance": "75",
    "cp": "300",
    "launch": "Immune",
    "commonDropRate": "50%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Deprotect (80%)",
      "Deshell (80%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-083": {
    "sourceSlug": "royal-ripeness/2",
    "strength": "881",
    "magic": "881",
    "chainResistance": "55",
    "cp": "300",
    "launch": "Immune",
    "commonDropRate": "50%",
    "rareDropRate": "10%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Deprotect (80%)",
      "Deshell (80%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-084": {
    "sourceSlug": "feral-behemoth",
    "strength": "560",
    "magic": "480",
    "chainResistance": "80",
    "cp": "300",
    "gil": "360",
    "launch": "Resistant",
    "commonDropRate": "75%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (50%)",
      "Fog (50%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-085": {
    "sourceSlug": "greater-behemoth",
    "strength": "380",
    "magic": "260",
    "chainResistance": "80",
    "cp": "200",
    "gil": "350",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (65%)",
      "Fog (65%)",
      "Curse (80%)",
      "Deprotect (65%)",
      "Deshell (65%)",
      "Imperil (65%)",
      "Debrave (65%)",
      "Defaith (65%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (20%)",
      "KO (65%)",
      "Wound (50%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-086": {
    "sourceSlug": "reaver",
    "strength": "800",
    "magic": "800",
    "chainResistance": "80",
    "cp": "330",
    "gil": "960",
    "launch": "Immune",
    "commonDropRate": "40%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Poison (55%)",
      "Curse (55%)",
      "Deprotect (55%)",
      "Deshell (55%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (30%)",
      "Daze (10%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-087": {
    "sourceSlug": "zaghnal",
    "strength": "411",
    "magic": "411",
    "chainResistance": "90",
    "cp": "240",
    "gil": "648",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (90%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (30%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-088": {
    "sourceSlug": "narasimha",
    "strength": "712",
    "magic": "712",
    "chainResistance": "70",
    "cp": "2,000",
    "gil": "2,200",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (50%)",
      "Fog (50%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-089": {
    "sourceSlug": "goblin",
    "strength": "91",
    "magic": "45",
    "chainResistance": "50",
    "cp": "50",
    "gil": "65",
    "launch": "Weakness",
    "commonDropRate": "60%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-090": {
    "sourceSlug": "goblin-chieftan",
    "strength": "220",
    "magic": "150",
    "chainResistance": "66",
    "cp": "135",
    "gil": "160",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (55%)",
      "Pain (55%)",
      "Fog (55%)",
      "Curse (55%)",
      "Deprotect (55%)",
      "Deshell (55%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Daze (55%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-091": {
    "sourceSlug": "munchkin",
    "strength": "300",
    "chainResistance": "50",
    "cp": "60",
    "gil": "135",
    "launch": "Weakness",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-092": {
    "sourceSlug": "munchkin-maestro",
    "strength": "820",
    "magic": "600",
    "chainResistance": "50",
    "cp": "142",
    "gil": "363",
    "launch": "Resistant",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (50%)",
      "Fog (50%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-093": {
    "sourceSlug": "moblin",
    "strength": "415",
    "magic": "432",
    "chainResistance": "30",
    "cp": "64",
    "gil": "116",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-094": {
    "sourceSlug": "major-moblin",
    "strength": "257",
    "magic": "257",
    "chainResistance": "80",
    "cp": "144",
    "gil": "260",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (100%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (10%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (10%)",
      "Daze (10%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-095": {
    "sourceSlug": "buccaboo",
    "strength": "211",
    "magic": "148",
    "chainResistance": "30",
    "cp": "48",
    "gil": "87",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-096": {
    "sourceSlug": "buccaboo-ace",
    "strength": "211",
    "magic": "148",
    "chainResistance": "80",
    "cp": "108",
    "gil": "195",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Normal",
      "Wind": "Resistant",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (50%)",
      "Fog (50%)",
      "Curse (100%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (50%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-097": {
    "sourceSlug": "gancanagh",
    "strength": "302",
    "magic": "302",
    "chainResistance": "30",
    "cp": "64",
    "gil": "116",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-098": {
    "sourceSlug": "gancanagh-ace",
    "strength": "257",
    "magic": "171",
    "chainResistance": "80",
    "cp": "144",
    "gil": "260",
    "launch": "Weakness",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Resistant",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (100%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (10%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (10%)",
      "Daze (10%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-099": {
    "sourceSlug": "oannes",
    "strength": "90",
    "magic": "250",
    "chainResistance": "80",
    "cp": "100",
    "gil": "150",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (40%)",
      "Fog (40%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-100": {
    "sourceSlug": "swampmonk",
    "strength": "274",
    "magic": "257",
    "chainResistance": "50",
    "cp": "107",
    "gil": "257",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Absorbed",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Dispel"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-101": {
    "sourceSlug": "apkallu",
    "strength": "860",
    "magic": "350",
    "chainResistance": "66",
    "cp": "180",
    "gil": "500",
    "launch": "Weakness",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (30%)",
      "Fog (30%)",
      "Curse (50%)",
      "Deprotect (10%)",
      "Deshell (10%)",
      "Imperil (50%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-102": {
    "sourceSlug": "sahagin-prince",
    "strength": "180",
    "magic": "260",
    "chainResistance": "95",
    "cp": "200",
    "gil": "220",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (40%)",
      "Fog (40%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-103": {
    "sourceSlug": "ochu",
    "strength": "587",
    "magic": "685",
    "chainResistance": "90",
    "cp": "1,600",
    "gil": "2,880",
    "launch": "Resistant",
    "commonDropRate": "10%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (50%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (50%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-104": {
    "sourceSlug": "microchu",
    "strength": "137",
    "magic": "137",
    "chainResistance": "20",
    "cp": "64",
    "gil": "108",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (70%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-07": {
    "sourceSlug": "chichu",
    "chainResistance": "20",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-105": {
    "sourceSlug": "cactuar",
    "strength": "50",
    "magic": "50",
    "chainResistance": "50",
    "cp": "50",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "KO"
    ],
    "statusVulnerable": [
      "Pain (50%)",
      "Fog (50%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (50%)",
      "Wound (50%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-106": {
    "sourceSlug": "giant-cactuar",
    "strength": "180",
    "magic": "120",
    "chainResistance": "50",
    "cp": "50",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "KO"
    ],
    "statusVulnerable": [
      "Pain (50%)",
      "Fog (50%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (50%)",
      "Wound (50%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-107": {
    "sourceSlug": "metallicactuar",
    "strength": "33",
    "magic": "33",
    "chainResistance": "25",
    "cp": "1,000",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound",
      "Provoke"
    ],
    "statusVulnerable": []
  },
  "bestiary-108": {
    "sourceSlug": "cactuaroni",
    "strength": "20",
    "magic": "20",
    "chainResistance": "50",
    "cp": "1,000",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (100%)",
      "Pain (100%)",
      "Fog (100%)",
      "Curse (100%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (100%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (100%)",
      "Daze (100%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-109": {
    "sourceSlug": "flowering-cactuar",
    "strength": "35",
    "magic": "35",
    "chainResistance": "50",
    "cp": "50",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Curse",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (50%)",
      "Fog (50%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (50%)",
      "Wound (50%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-110": {
    "sourceSlug": "gigantuar",
    "strength": "1,000",
    "magic": "1,000",
    "chainResistance": "100",
    "cp": "1,200",
    "gil": "2,160",
    "launch": "Immune",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Weakness",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Debrave",
      "Defaith",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-111": {
    "sourceSlug": "metal-gigantuar",
    "strength": "10,000",
    "magic": "10,000",
    "chainResistance": "0",
    "cp": "2,000",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "KO",
      "Provoke"
    ],
    "statusVulnerable": [
      "Dispel (100%)",
      "Wound (100%)"
    ]
  },
  "bestiary-dlc-08": {
    "sourceSlug": "cactuarama",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-112": {
    "sourceSlug": "tonberry",
    "strength": "1,010",
    "magic": "1,010",
    "chainResistance": "88",
    "cp": "2,400",
    "gil": "6,120",
    "launch": "Immune",
    "commonDropRate": "25%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Provoke (70%)"
    ]
  },
  "bestiary-113": {
    "sourceSlug": "don-tonberry",
    "strength": "1,515",
    "magic": "1,515",
    "chainResistance": "66",
    "cp": "2,400",
    "gil": "6,120",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Provoke (70%)"
    ]
  },
  "bestiary-114": {
    "sourceSlug": "cait-sith",
    "strength": "30",
    "magic": "50",
    "chainResistance": "33",
    "cp": "35",
    "gil": "42",
    "launch": "Immune",
    "commonDropRate": "33%",
    "rareDropRate": "10%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (75%)",
      "Pain (40%)",
      "Fog (75%)",
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Daze (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-115": {
    "sourceSlug": "mewmao",
    "strength": "137",
    "magic": "2,054",
    "chainResistance": "100",
    "cp": "80",
    "gil": "173",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-116": {
    "sourceSlug": "schrodinger",
    "strength": "572",
    "magic": "186",
    "chainResistance": "99",
    "cp": "75",
    "gil": "150",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (50%)",
      "Fog (70%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (30%)",
      "KO (30%)",
      "Wound (100%)",
      "Provoke (50%)"
    ]
  },
  "bestiary-117": {
    "sourceSlug": "forked-cat",
    "strength": "137",
    "magic": "2,054",
    "chainResistance": "90",
    "cp": "96",
    "gil": "216",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-118": {
    "sourceSlug": "chocobo",
    "strength": "75",
    "magic": "75",
    "chainResistance": "66",
    "cp": "90",
    "gil": "100",
    "launch": "Resistant",
    "commonDropRate": "30%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Pain (55%)",
      "Fog (55%)",
      "Curse (55%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Daze (55%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-119": {
    "sourceSlug": "white-chocobo",
    "strength": "257",
    "magic": "206",
    "chainResistance": "70",
    "cp": "300",
    "gil": "468",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-120": {
    "sourceSlug": "black-chocobo",
    "strength": "257",
    "magic": "294",
    "chainResistance": "80",
    "cp": "300",
    "gil": "468",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-121": {
    "sourceSlug": "blue-chocobo",
    "strength": "137",
    "magic": "121",
    "chainResistance": "70",
    "cp": "320",
    "gil": "461",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Immune",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (10%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-122": {
    "sourceSlug": "red-chocobo",
    "strength": "257",
    "magic": "206",
    "chainResistance": "90",
    "cp": "240",
    "gil": "346",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-123": {
    "sourceSlug": "green-chocobo",
    "strength": "137",
    "magic": "206",
    "chainResistance": "90",
    "cp": "160",
    "gil": "360",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-124": {
    "sourceSlug": "purple-chocobo",
    "strength": "680",
    "magic": "680",
    "chainResistance": "70",
    "cp": "240",
    "gil": "648",
    "launch": "Resistant",
    "commonDropRate": "25%",
    "rareDropRate": "1%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Slow",
      "Wound"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-09": {
    "sourceSlug": "golden-chocobo",
    "chainResistance": "70",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-125": {
    "sourceSlug": "faeryl",
    "strength": "131",
    "magic": "85",
    "chainResistance": "90",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Absorbed",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Daze",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Imperil (30%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Slow (30%)",
      "Dispel (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-126": {
    "sourceSlug": "orion",
    "strength": "128",
    "magic": "128",
    "chainResistance": "80",
    "cp": "160",
    "gil": "220",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Fog (65%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-127": {
    "sourceSlug": "viking",
    "strength": "85",
    "magic": "85",
    "chainResistance": "80",
    "cp": "75",
    "gil": "158",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Pain (100%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (100%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-128": {
    "sourceSlug": "yeoman",
    "strength": "320",
    "magic": "320",
    "chainResistance": "90",
    "cp": "100",
    "gil": "220",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Resistant",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (80%)",
      "Daze (80%)",
      "Dispel (80%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-129": {
    "sourceSlug": "fencer",
    "strength": "150",
    "magic": "10",
    "chainResistance": "66",
    "cp": "120",
    "gil": "150",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-130": {
    "sourceSlug": "dragoon",
    "strength": "128",
    "magic": "128",
    "chainResistance": "80",
    "cp": "60",
    "gil": "100",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Fog (65%)",
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-131": {
    "sourceSlug": "lancer",
    "strength": "85",
    "magic": "85",
    "chainResistance": "80",
    "cp": "60",
    "gil": "180",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Daze"
    ],
    "statusVulnerable": [
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-132": {
    "sourceSlug": "thexteron",
    "strength": "107",
    "magic": "88",
    "chainResistance": "80",
    "cp": "16",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-133": {
    "sourceSlug": "luminous-puma",
    "strength": "180",
    "magic": "140",
    "chainResistance": "50",
    "cp": "76",
    "gil": "136",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (65%)",
      "Pain (65%)",
      "Fog (65%)",
      "Curse (80%)",
      "Deprotect (65%)",
      "Deshell (65%)",
      "Imperil (65%)",
      "Debrave (65%)",
      "Defaith (65%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-dlc-10": {
    "sourceSlug": "nightblade-puma",
    "chainResistance": "30",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-134": {
    "sourceSlug": "zwerg-scandroid",
    "strength": "52",
    "magic": "36",
    "chainResistance": "90",
    "cp": "50",
    "gil": "55",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-135": {
    "sourceSlug": "zwerg-metrodroid",
    "strength": "64",
    "magic": "64",
    "chainResistance": "25",
    "cp": "80",
    "gil": "130",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Fog (65%)",
      "Curse (80%)",
      "Deprotect (65%)",
      "Deshell (65%)",
      "Imperil (65%)",
      "Debrave (65%)",
      "Defaith (65%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-136": {
    "sourceSlug": "koboldroid-yin",
    "strength": "65",
    "magic": "50",
    "chainResistance": "50",
    "cp": "50",
    "gil": "50",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (100%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-137": {
    "sourceSlug": "koboldroid-yang",
    "strength": "180",
    "chainResistance": "50",
    "cp": "34",
    "gil": "102",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-138": {
    "sourceSlug": "vespid",
    "strength": "50",
    "magic": "120",
    "chainResistance": "80",
    "cp": "60",
    "gil": "162",
    "launch": "Immune",
    "commonDropRate": "25%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Resistant",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (70%)",
      "Fog (50%)",
      "Curse (10%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-139": {
    "sourceSlug": "vespid-soldier",
    "strength": "56",
    "magic": "72",
    "chainResistance": "50",
    "cp": "100",
    "gil": "110",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (65%)",
      "Pain (65%)",
      "Fog (65%)",
      "Curse (80%)",
      "Deprotect (65%)",
      "Deshell (65%)",
      "Imperil (65%)",
      "Debrave (65%)",
      "Defaith (65%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-140": {
    "sourceSlug": "frag-leech",
    "strength": "180",
    "magic": "58",
    "chainResistance": "25",
    "cp": "60",
    "gil": "72",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain"
    ],
    "statusVulnerable": [
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-141": {
    "sourceSlug": "lucidon",
    "strength": "160",
    "magic": "200",
    "chainResistance": "90",
    "cp": "300",
    "gil": "720",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-142": {
    "sourceSlug": "thermadon",
    "strength": "385",
    "magic": "385",
    "chainResistance": "95",
    "cp": "70",
    "gil": "120",
    "launch": "Resistant",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (10%)",
      "Pain (10%)",
      "Fog (10%)",
      "Curse (10%)",
      "Deprotect (10%)",
      "Deshell (10%)",
      "Imperil (10%)",
      "Debrave (10%)",
      "Defaith (10%)",
      "Slow (10%)",
      "Daze (10%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-143": {
    "sourceSlug": "flanitor",
    "strength": "64",
    "magic": "128",
    "chainResistance": "85",
    "cp": "100",
    "gil": "180",
    "launch": "Weakness",
    "commonDropRate": "15%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (65%)",
      "Pain (65%)",
      "Fog (65%)",
      "Curse (80%)",
      "Deprotect (65%)",
      "Deshell (65%)",
      "Imperil (65%)",
      "Debrave (65%)",
      "Defaith (65%)",
      "Slow (65%)",
      "Daze (65%)",
      "Dispel (65%)",
      "KO (65%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-144": {
    "sourceSlug": "flanborg",
    "strength": "146",
    "magic": "132",
    "chainResistance": "90",
    "cp": "102",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Immune",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (1%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-145": {
    "sourceSlug": "proto-behemoth",
    "strength": "1,520",
    "magic": "1,520",
    "chainResistance": "80",
    "cp": "400",
    "gil": "1,000",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (50%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (10%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-11": {
    "sourceSlug": "azure-behemoth",
    "chainResistance": "50",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-146": {
    "sourceSlug": "garuda",
    "strength": "650",
    "magic": "550",
    "chainResistance": "75",
    "cp": "300",
    "gil": "900",
    "launch": "Immune",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (50%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (50%)",
      "Daze (50%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-147": {
    "sourceSlug": "kalavinka",
    "strength": "440",
    "magic": "440",
    "chainResistance": "95",
    "cp": "120",
    "gil": "200",
    "launch": "Immune",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (30%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (30%)",
      "Dispel (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-148": {
    "sourceSlug": "pink-lily",
    "strength": "177",
    "magic": "177",
    "chainResistance": "95",
    "cp": "132",
    "gil": "396",
    "launch": "Resistant",
    "commonDropRate": "15%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Wound (100%)",
      "Provoke (100%)"
    ]
  },
  "bestiary-149": {
    "sourceSlug": "paradox-alpha",
    "strength": "110",
    "magic": "55",
    "chainResistance": "90",
    "cp": "100",
    "gil": "150",
    "launch": "Immune",
    "commonDropRate": "100%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (55%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-150": {
    "sourceSlug": "atlas/1",
    "strength": "1,500",
    "magic": "750",
    "chainResistance": "80",
    "cp": "500",
    "gil": "1,000",
    "launch": "Immune",
    "commonDropRate": "100%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (10%)",
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (10%)",
      "Debrave (10%)",
      "Defaith (10%)",
      "Slow (10%)",
      "Dispel (100%)",
      "KO (10%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-151": {
    "sourceSlug": "atlas/2",
    "strength": "150",
    "magic": "75",
    "chainResistance": "80",
    "cp": "500",
    "gil": "600",
    "launch": "Immune",
    "commonDropRate": "100%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (30%)",
      "Deprotect (55%)",
      "Deshell (55%)",
      "Imperil (30%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Slow (30%)",
      "Dispel (100%)",
      "KO (30%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-152": {
    "sourceSlug": "pulsework-soldier",
    "strength": "75",
    "chainResistance": "0",
    "cp": "18",
    "gil": "50",
    "launch": "Immune",
    "commonDropRate": "33%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (80%)",
      "Deprotect (80%)",
      "Deshell (80%)",
      "Imperil (80%)",
      "Debrave (80%)",
      "Defaith (80%)",
      "Slow (80%)",
      "Dispel (100%)",
      "KO (80%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-153": {
    "sourceSlug": "pulsework-knight",
    "strength": "90",
    "magic": "45",
    "chainResistance": "66",
    "cp": "32",
    "gil": "85",
    "launch": "Immune",
    "commonDropRate": "33%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Dispel (100%)",
      "KO (75%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-154": {
    "sourceSlug": "pulsework-gladiator",
    "strength": "296",
    "magic": "422",
    "chainResistance": "80",
    "cp": "100",
    "gil": "240",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Immune",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Imperil (100%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Dispel (100%)",
      "KO (50%)",
      "Wound (100%)",
      "Provoke (30%)"
    ]
  },
  "bestiary-155": {
    "sourceSlug": "hoplite",
    "strength": "90",
    "chainResistance": "50",
    "cp": "22",
    "gil": "65",
    "launch": "Weakness",
    "commonDropRate": "40%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Weakness",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (75%)",
      "Deprotect (75%)",
      "Deshell (75%)",
      "Imperil (75%)",
      "Debrave (75%)",
      "Defaith (75%)",
      "Slow (75%)",
      "Dispel (30%)",
      "KO (10%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-156": {
    "sourceSlug": "testudo",
    "strength": "211",
    "magic": "148",
    "chainResistance": "70",
    "cp": "96",
    "gil": "254",
    "launch": "Weakness",
    "commonDropRate": "25%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Resistant",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-157": {
    "sourceSlug": "scutari",
    "strength": "148",
    "magic": "148",
    "chainResistance": "30",
    "cp": "56",
    "gil": "101",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-158": {
    "sourceSlug": "immortal",
    "strength": "482",
    "magic": "482",
    "chainResistance": "80",
    "cp": "1,200",
    "gil": "2,880",
    "launch": "Resistant",
    "commonDropRate": "10%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Immune",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (10%)",
      "Curse (70%)",
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-159": {
    "sourceSlug": "centaurion-blade",
    "strength": "642",
    "magic": "3,852",
    "chainResistance": "80",
    "launch": "Immune",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Slow",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Poison (10%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)"
    ]
  },
  "bestiary-160": {
    "sourceSlug": "bomb",
    "strength": "64",
    "magic": "64",
    "chainResistance": "90",
    "cp": "81",
    "gil": "171",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Absorbed",
      "Ice": "Weakness",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-161": {
    "sourceSlug": "circuitron",
    "strength": "200",
    "magic": "200",
    "chainResistance": "90",
    "cp": "35",
    "gil": "121",
    "launch": "Immune",
    "commonDropRate": "15%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-162": {
    "sourceSlug": "cryohedron",
    "strength": "64",
    "magic": "64",
    "chainResistance": "90",
    "cp": "81",
    "gil": "171",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-163": {
    "sourceSlug": "cloudburst",
    "strength": "211",
    "magic": "148",
    "chainResistance": "90",
    "cp": "54",
    "gil": "111",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Absorbed",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-164": {
    "sourceSlug": "tempest",
    "strength": "340",
    "magic": "340",
    "chainResistance": "60",
    "cp": "120",
    "gil": "342",
    "launch": "Immune",
    "commonDropRate": "25%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Absorbed",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-165": {
    "sourceSlug": "debris",
    "strength": "211",
    "magic": "492",
    "chainResistance": "80",
    "cp": "96",
    "gil": "196",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-166": {
    "sourceSlug": "grenade",
    "strength": "206",
    "magic": "206",
    "chainResistance": "95",
    "cp": "120",
    "gil": "396",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Weakness",
      "Magic": "Resistant"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-167": {
    "sourceSlug": "dreadnought",
    "strength": "532",
    "magic": "532",
    "chainResistance": "80",
    "cp": "540",
    "gil": "1,215",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison"
    ],
    "statusVulnerable": [
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-12": {
    "sourceSlug": "psicom-warden",
    "chainResistance": "0",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-168": {
    "sourceSlug": "ghoul",
    "strength": "148",
    "magic": "68",
    "chainResistance": "50",
    "cp": "1",
    "launch": "Weakness",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "KO"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (20%)"
    ]
  },
  "bestiary-169": {
    "sourceSlug": "ghast",
    "strength": "145",
    "magic": "220",
    "chainResistance": "90",
    "cp": "132",
    "gil": "122",
    "launch": "Weakness",
    "commonDropRate": "12–13%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (55%)",
      "Wound (20%)",
      "Provoke (80%)"
    ],
    "note": "HP 15,549 / Potion 13% (FF Wiki & Split) vs. 15,540 / 12% (Gamer Corner)."
  },
  "bestiary-170": {
    "sourceSlug": "strigoi",
    "strength": "150",
    "magic": "400",
    "chainResistance": "80",
    "cp": "120",
    "gil": "90",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (55%)",
      "Wound (20%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-171": {
    "sourceSlug": "taxim",
    "strength": "135",
    "magic": "175",
    "chainResistance": "50",
    "cp": "100",
    "gil": "50",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (55%)",
      "Wound (20%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-172": {
    "sourceSlug": "vampire",
    "strength": "634",
    "magic": "634",
    "chainResistance": "70",
    "cp": "125",
    "gil": "225",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Deprotect",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (70%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (10%)"
    ]
  },
  "bestiary-173": {
    "sourceSlug": "geiseric",
    "strength": "2,954",
    "magic": "2,954",
    "chainResistance": "80",
    "cp": "1,000",
    "gil": "5,000",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Imperil",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Curse (30%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (30%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-174": {
    "sourceSlug": "fomoire",
    "strength": "1,520",
    "chainResistance": "50",
    "cp": "800",
    "gil": "1,920",
    "launch": "Weakness",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-175": {
    "sourceSlug": "wladislaus",
    "strength": "1,014",
    "magic": "1,014",
    "chainResistance": "10",
    "cp": "200",
    "gil": "360",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Imperil",
      "KO"
    ],
    "statusVulnerable": [
      "Fog (30%)",
      "Curse (100%)",
      "Deprotect (50%)",
      "Deshell (10%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (30%)",
      "Daze (10%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-176": {
    "sourceSlug": "malebranche",
    "strength": "1,014",
    "magic": "1,014",
    "chainResistance": "95",
    "cp": "800",
    "gil": "1,920",
    "launch": "Resistant",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Imperil",
      "KO"
    ],
    "statusVulnerable": [
      "Fog (30%)",
      "Curse (100%)",
      "Deprotect (50%)",
      "Deshell (10%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (30%)",
      "Daze (10%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-177": {
    "sourceSlug": "nelapsi",
    "strength": "95",
    "magic": "80",
    "chainResistance": "50",
    "cp": "80",
    "gil": "80",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (55%)",
      "Wound (20%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-178": {
    "sourceSlug": "varcolaci",
    "strength": "254",
    "magic": "338",
    "chainResistance": "60",
    "cp": "100",
    "gil": "180",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Deprotect",
      "Imperil",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Curse (50%)",
      "Deshell (70%)",
      "Debrave (50%)",
      "Defaith (50%)",
      "Slow (70%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (30%)"
    ]
  },
  "bestiary-179": {
    "sourceSlug": "chonchon",
    "strength": "33",
    "magic": "55",
    "chainResistance": "90",
    "cp": "44",
    "gil": "52",
    "launch": "Immune",
    "commonDropRate": "13%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Provoke"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (55%)",
      "KO (100%)",
      "Wound (20%)"
    ]
  },
  "bestiary-180": {
    "sourceSlug": "cocytus",
    "strength": "50",
    "magic": "50",
    "chainResistance": "70",
    "cp": "200",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "3%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Immune",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (55%)",
      "Deprotect (55%)",
      "Deshell (55%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-181": {
    "sourceSlug": "ispusteke",
    "strength": "152",
    "magic": "423",
    "chainResistance": "100",
    "cp": "308",
    "gil": "629",
    "launch": "Immune",
    "commonDropRate": "20%",
    "rareDropRate": "2%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Fog",
      "Curse",
      "Deshell",
      "Daze",
      "KO"
    ],
    "statusVulnerable": [
      "Pain (100%)",
      "Deprotect (50%)",
      "Imperil (70%)",
      "Debrave (100%)",
      "Defaith (100%)",
      "Slow (70%)",
      "Dispel (100%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-182": {
    "sourceSlug": "seeker",
    "strength": "33",
    "magic": "100",
    "chainResistance": "90",
    "cp": "44",
    "gil": "52",
    "launch": "Weakness",
    "commonDropRate": "13%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Weakness"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (55%)",
      "KO (100%)",
      "Wound (20%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-183": {
    "sourceSlug": "yomi",
    "strength": "705",
    "magic": "705",
    "chainResistance": "40",
    "cp": "20,000",
    "gil": "48,000",
    "launch": "Immune",
    "commonDropRate": "40%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (40%)",
      "Curse (100%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-184": {
    "sourceSlug": "zenobia",
    "strength": "148",
    "magic": "148",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "30%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (75%)",
      "Curse (75%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (75%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-185": {
    "sourceSlug": "vaballathus",
    "strength": "165",
    "magic": "83",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-186": {
    "sourceSlug": "gorgyra",
    "strength": "235",
    "magic": "352",
    "chainResistance": "80",
    "launch": "Immune",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Imperil",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-187": {
    "sourceSlug": "raspatil",
    "strength": "254",
    "magic": "127",
    "chainResistance": "60",
    "cp": "25,000",
    "gil": "50,000",
    "launch": "Immune",
    "commonDropRate": "30%",
    "rareDropRate": "5%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Curse",
      "Daze"
    ],
    "statusVulnerable": [
      "Pain (55%)",
      "Fog (55%)",
      "Deprotect (100%)",
      "Deshell (100%)",
      "Imperil (55%)",
      "Debrave (55%)",
      "Defaith (55%)",
      "Slow (55%)",
      "Dispel (100%)",
      "KO (55%)",
      "Wound (100%)",
      "Provoke (80%)"
    ]
  },
  "bestiary-188": {
    "sourceSlug": "caius-ballad/1",
    "strength": "56",
    "magic": "56",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-189": {
    "sourceSlug": "caius-ballad/2",
    "strength": "90",
    "magic": "90",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-190": {
    "sourceSlug": "caius-ballad/3",
    "strength": "62",
    "magic": "62",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-191": {
    "sourceSlug": "caius-ballad/4",
    "strength": "85",
    "magic": "85",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)"
    ]
  },
  "bestiary-192": {
    "sourceSlug": "caius-ballad/5",
    "strength": "95",
    "magic": "95",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-193": {
    "sourceSlug": "caius-ballad/6",
    "strength": "235",
    "magic": "235",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-194": {
    "sourceSlug": "caius-ballad/7",
    "strength": "184",
    "magic": "184",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-195": {
    "sourceSlug": "caius-ballad/8",
    "strength": "106",
    "magic": "106",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (60%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (60%)",
      "Defaith (60%)",
      "Slow (50%)",
      "Dispel (50%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (60%)"
    ]
  },
  "bestiary-196": {
    "sourceSlug": "proto-falcie-adam/1",
    "strength": "101",
    "magic": "50",
    "chainResistance": "40",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Deshell (50%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-197": {
    "sourceSlug": "right-manipulator/1",
    "strength": "64",
    "magic": "25",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-198": {
    "sourceSlug": "left-manipulator/1",
    "strength": "64",
    "magic": "25",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-199": {
    "sourceSlug": "proto-falcie-adam/2",
    "strength": "144",
    "magic": "72",
    "chainResistance": "40",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Deshell (50%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-200": {
    "sourceSlug": "right-manipulator/2",
    "strength": "92",
    "magic": "36",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-201": {
    "sourceSlug": "left-manipulator/2",
    "strength": "92",
    "magic": "36",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-202": {
    "sourceSlug": "proto-falcie-adam/3",
    "strength": "101",
    "magic": "50",
    "chainResistance": "40",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Deprotect (50%)",
      "Deshell (50%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-203": {
    "sourceSlug": "right-manipulator/3",
    "strength": "64",
    "magic": "25",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-204": {
    "sourceSlug": "left-manipulator/3",
    "strength": "64",
    "magic": "25",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-205": {
    "sourceSlug": "proto-falcie-adam/4",
    "strength": "288",
    "magic": "192",
    "chainResistance": "40",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Deprotect (45%)",
      "Deshell (45%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-206": {
    "sourceSlug": "right-manipulator/4",
    "strength": "276",
    "magic": "183",
    "chainResistance": "0",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-207": {
    "sourceSlug": "left-manipulator/4",
    "strength": "276",
    "magic": "183",
    "chainResistance": "0",
    "launch": "Immune",
    "commonDropRate": "50%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (50%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (80%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-208": {
    "sourceSlug": "chaos-bahamut/2",
    "strength": "485",
    "magic": "420",
    "chainResistance": "60",
    "cp": "300",
    "gil": "450",
    "launch": "Immune",
    "commonDropRate": "50%",
    "rareDropRate": "10%",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Daze",
      "Dispel",
      "KO",
      "Wound",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (30%)",
      "Imperil (30%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Slow (10%)"
    ]
  },
  "bestiary-209": {
    "sourceSlug": "twilight-odin/1",
    "strength": "435",
    "magic": "304",
    "chainResistance": "80",
    "launch": "Immune",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Daze",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Debrave (10%)",
      "Defaith (10%)",
      "Slow (50%)",
      "Dispel (20%)",
      "Provoke (90%)"
    ],
    "note": "Vile Peaks 010 AF encounter (does not grant ally crystal). See Lookup-Only Encounters for the 200 AF rematch (304 STR, Chain Res 50) that awards his guaranteed crystal."
  },
  "bestiary-210": {
    "sourceSlug": "jet-bahamut",
    "strength": "2,027",
    "magic": "760",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Slow",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (30%)",
      "Deprotect (40%)",
      "Deshell (40%)",
      "Imperil (50%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-211": {
    "sourceSlug": "garnet-bahamut",
    "strength": "253",
    "magic": "304",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Fog",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (40%)",
      "Pain (30%)",
      "Curse (50%)",
      "Deprotect (40%)",
      "Deshell (60%)",
      "Imperil (50%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-212": {
    "sourceSlug": "amber-bahamut",
    "strength": "253",
    "magic": "122",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Halved",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Normal",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Daze",
      "Dispel",
      "KO"
    ],
    "statusVulnerable": [
      "Poison (40%)",
      "Fog (30%)",
      "Curse (50%)",
      "Deprotect (60%)",
      "Deshell (40%)",
      "Imperil (50%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (50%)",
      "Wound (100%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-13": {
    "sourceSlug": "typhon",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Slow",
      "Daze",
      "Dispel"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-14": {
    "sourceSlug": "ultros",
    "chainResistance": "100",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Resistant",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze",
      "Dispel"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Guaranteed crystal via Perfect Cinematic Action bonus (not an ordinary post-battle roll)."
  },
  "bestiary-dlc-15": {
    "sourceSlug": "omega",
    "chainResistance": "100",
    "gil": "2,000–3,000",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Daze"
    ],
    "statusVulnerable": [
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Scripted Overheat state replaces normal stagger; drop & capture rates vary across published guides (7–10% capture)."
  },
  "bestiary-dlc-16": {
    "sourceSlug": "gilgamesh/2",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Halved",
      "Lightning": "Halved",
      "Wind": "Halved",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-17": {
    "sourceSlug": "pupu",
    "chainResistance": "100",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-18": {
    "sourceSlug": "ufo",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Slow",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)"
    ]
  },
  "bestiary-dlc-19": {
    "sourceSlug": "nabaat",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-20": {
    "sourceSlug": "lieutenant-amodar",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Deprotect",
      "Deshell",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ]
  },
  "bestiary-dlc-21": {
    "sourceSlug": "lightning/2",
    "chainResistance": "80",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Imperil",
      "Slow",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)"
    ]
  },
  "bestiary-dlc-22": {
    "sourceSlug": "snow",
    "chainResistance": "95",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Snow’s Bandanna rare drop rate varies across sources (3–10%); base capture chance is 30%."
  }
};

export const EXTRA_ENCOUNTERS: ExtraEncounterEntry[] = [
  {
    "id": "extra-giant-fist",
    "sourceSlug": "giant-fist",
    "name": "Giant Fist",
    "spoilerSafeName": "Giant Fist",
    "era": "Bresha Ruins 005 AF",
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "isDlc": false,
    "hp": "70,600",
    "staggerPoint": "200.0%",
    "strength": "1,520",
    "chainResistance": "50",
    "launch": "Immune",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Imperil",
      "Slow",
      "Daze",
      "KO",
      "Provoke"
    ],
    "statusVulnerable": [
      "Deprotect (30%)",
      "Deshell (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (100%)",
      "Wound (100%)"
    ],
    "note": "Targetable arm part during the Atlas encounter; not a separate Enemy Report entry."
  },
  {
    "id": "extra-left-foreleg",
    "sourceSlug": "left-foreleg",
    "name": "Left Foreleg",
    "spoilerSafeName": "Left Foreleg",
    "era": "Archylte Steppe ??? AF (Sunny)",
    "category": "Feral Creatures",
    "subcategory": "Oretoise",
    "isDlc": false,
    "hp": "416,000",
    "staggerPoint": "450.0%",
    "strength": "2,228",
    "magic": "2,228",
    "chainResistance": "20",
    "launch": "Immune",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "KO",
      "Provoke"
    ],
    "statusVulnerable": [
      "Poison (30%)",
      "Curse (70%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (70%)",
      "Dispel (100%)",
      "Wound (100%)"
    ],
    "note": "Long Gui leg target (defeat both legs to topple Long Gui); not a separate Enemy Report entry."
  },
  {
    "id": "extra-right-foreleg",
    "sourceSlug": "right-foreleg",
    "name": "Right Foreleg",
    "spoilerSafeName": "Right Foreleg",
    "era": "Archylte Steppe ??? AF (Sunny)",
    "category": "Feral Creatures",
    "subcategory": "Oretoise",
    "isDlc": false,
    "hp": "416,000",
    "staggerPoint": "450.0%",
    "strength": "2,228",
    "magic": "2,228",
    "chainResistance": "20",
    "launch": "Immune",
    "affinities": {
      "Fire": "Halved",
      "Ice": "Normal",
      "Lightning": "Weakness",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Debrave",
      "Defaith",
      "Slow",
      "Daze",
      "KO",
      "Provoke"
    ],
    "statusVulnerable": [
      "Poison (30%)",
      "Curse (70%)",
      "Deprotect (60%)",
      "Deshell (60%)",
      "Imperil (70%)",
      "Dispel (100%)",
      "Wound (100%)"
    ],
    "note": "Long Gui leg target (defeat both legs to topple Long Gui); not a separate Enemy Report entry."
  },
  {
    "id": "extra-geiserics-fist",
    "sourceSlug": "geiserics-fist",
    "name": "Geiseric's Fist",
    "spoilerSafeName": "Geiseric’s Fist",
    "era": "Academia 400 AF",
    "category": "Cie'th",
    "subcategory": "Shambling Cie'th",
    "isDlc": false,
    "hp": "23,616",
    "staggerPoint": "142.0%",
    "strength": "2,954",
    "magic": "2,954",
    "chainResistance": "80",
    "launch": "Immune",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Resistant",
      "Magic": "Halved"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Imperil",
      "Slow",
      "Daze",
      "KO",
      "Provoke"
    ],
    "statusVulnerable": [
      "Curse (30%)",
      "Deprotect (30%)",
      "Deshell (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (100%)",
      "Wound (100%)"
    ],
    "note": "Targetable arm part during Geiseric encounters; not a separate Enemy Report entry."
  },
  {
    "id": "extra-caius-ballad-9",
    "sourceSlug": "caius-ballad/9",
    "name": "Caius Ballad",
    "spoilerSafeName": "DLC Story Boss (Requiem)",
    "era": "Lightning: Requiem of the Goddess (DLC)",
    "category": "Special",
    "subcategory": "Protector",
    "isDlc": true,
    "hp": "2,250,000",
    "staggerPoint": "300.0%",
    "chainResistance": "60",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Halved",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Story DLC battle; not counted in the 212 base or 22 Coliseum report checklist."
  },
  {
    "id": "extra-chaos-bahamut-1",
    "sourceSlug": "chaos-bahamut/1",
    "name": "Chaos Bahamut",
    "spoilerSafeName": "Prologue Sky Boss",
    "era": "Prologue",
    "category": "Special",
    "subcategory": "Eidolon",
    "isDlc": false,
    "hp": "24,000",
    "staggerPoint": "—",
    "strength": "2,000",
    "magic": "2,000",
    "chainResistance": "99",
    "launch": "Immune",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Daze (70%)",
      "Dispel (100%)",
      "KO (70%)",
      "Wound (100%)",
      "Provoke (70%)"
    ],
    "note": "Prologue tutorial encounter as Lightning; does not count toward the Enemy Report (report #208 is the Episode 6 fight)."
  },
  {
    "id": "extra-chaos-bahamut-3",
    "sourceSlug": "chaos-bahamut/3",
    "name": "Chaos Bahamut",
    "spoilerSafeName": "DLC Winged Boss (Requiem)",
    "era": "Lightning: Requiem of the Goddess (DLC)",
    "category": "Special",
    "subcategory": "Eidolon",
    "isDlc": true,
    "hp": "3,375,000",
    "staggerPoint": "400.0%",
    "chainResistance": "90",
    "affinities": {
      "Fire": "Resistant",
      "Ice": "Resistant",
      "Lightning": "Resistant",
      "Wind": "Resistant",
      "Physical": "Resistant",
      "Magic": "Resistant"
    },
    "statusImmune": [
      "Curse",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Pain (70%)",
      "Fog (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Story DLC battle; not counted in the 212 base or 22 Coliseum report checklist."
  },
  {
    "id": "extra-twilight-odin-2",
    "sourceSlug": "twilight-odin/2",
    "name": "Twilight Odin",
    "spoilerSafeName": "Vile Peaks Eidolon (200 AF Rematch)",
    "era": "Vile Peaks 200 AF",
    "category": "Special",
    "subcategory": "Eidolon",
    "isDlc": false,
    "hp": "706,000",
    "staggerPoint": "300.0%",
    "strength": "304",
    "magic": "203",
    "chainResistance": "50",
    "launch": "Immune",
    "commonDrop": "Martyr's Badge",
    "commonDropRate": "100%",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Absorbed",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Curse",
      "Daze",
      "KO",
      "Wound"
    ],
    "statusVulnerable": [
      "Poison (30%)",
      "Deprotect (50%)",
      "Deshell (50%)",
      "Imperil (50%)",
      "Debrave (30%)",
      "Defaith (30%)",
      "Slow (50%)",
      "Dispel (10%)",
      "Provoke (90%)"
    ],
    "note": "Second encounter (304 STR, Chain Res 50) that grants the guaranteed ally crystal on victory; shares report #209 with 010 AF."
  },
  {
    "id": "extra-ebon-seed",
    "sourceSlug": "ebon-seed",
    "name": "Ebon Seed",
    "spoilerSafeName": "Final Battle Add",
    "era": "Final Battle",
    "category": "Special",
    "subcategory": "Winged Chaos",
    "isDlc": false,
    "hp": "3,177",
    "staggerPoint": "120.0%",
    "chainResistance": "0",
    "affinities": {
      "Fire": "Weakness",
      "Ice": "Weakness",
      "Lightning": "Weakness",
      "Wind": "Weakness",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Curse",
      "Deprotect",
      "Deshell",
      "Imperil",
      "Slow",
      "Daze",
      "Provoke"
    ],
    "statusVulnerable": [
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)"
    ],
    "note": "Summoned support add in the final battle; not a separate Enemy Report entry."
  },
  {
    "id": "extra-gilgamesh-1",
    "sourceSlug": "gilgamesh/1",
    "name": "Gilgamesh",
    "spoilerSafeName": "Gilgamesh (Opening Phase)",
    "era": "Coliseum ??? AF (DLC)",
    "category": "Special",
    "subcategory": "Fantasy",
    "isDlc": true,
    "hp": "999,999",
    "staggerPoint": "—",
    "chainResistance": "30",
    "commonDrop": "Power Crystal",
    "rareDrop": "Genji Glove",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Normal",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Pain",
      "Fog",
      "Daze"
    ],
    "statusVulnerable": [
      "Poison (70%)",
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Imperil (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Slow (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Opening phase (999,999 HP) before his 9,999,999-HP sword phase; report #DLC-16 records the full victory."
  },
  {
    "id": "extra-lightning-1",
    "sourceSlug": "lightning/1",
    "name": "Lightning",
    "spoilerSafeName": "Coliseum Duelist (Round 1)",
    "era": "Coliseum ??? AF (DLC)",
    "category": "Special",
    "subcategory": "Champion",
    "isDlc": true,
    "hp": "636,000",
    "staggerPoint": "300.0%",
    "chainResistance": "80",
    "commonDrop": "Mana Crystal",
    "rareDrop": "Lightning Cross",
    "affinities": {
      "Fire": "Normal",
      "Ice": "Normal",
      "Lightning": "Halved",
      "Wind": "Normal",
      "Physical": "Normal",
      "Magic": "Normal"
    },
    "statusImmune": [
      "Poison",
      "Pain",
      "Fog",
      "Imperil",
      "Slow",
      "Daze"
    ],
    "statusVulnerable": [
      "Curse (70%)",
      "Deprotect (70%)",
      "Deshell (70%)",
      "Debrave (70%)",
      "Defaith (70%)",
      "Dispel (70%)",
      "KO (70%)",
      "Wound (70%)",
      "Provoke (70%)"
    ],
    "note": "Opening solo damage-threshold round before Lieutenant Amodar joins; report #DLC-21 records the duo victory."
  }
];
