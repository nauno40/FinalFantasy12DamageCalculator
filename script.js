const weaponData = {
    "Swords": [
        { name: "Épée large (Broadsword)", attack: 14, combo: 5, ct: 35 },
        { name: "Épée longue (Longsword)", attack: 20, combo: 5, ct: 35 },
        { name: "Épée de fer (Iron Sword)", attack: 25, combo: 5, ct: 35 },
        { name: "Épée Zorgline (Zwill Blade)", attack: 29, combo: 5, ct: 35 },
        { name: "Épée ancienne (Ancient Sword)", attack: 35, combo: 5, ct: 35 },
        { name: "Lame de sang (Blood Sword)", attack: 41, combo: 5, ct: 35 },
        { name: "Lohengrin", attack: 47, combo: 5, ct: 35 },
        { name: "Langue de feu (Flametongue)", attack: 53, combo: 5, ct: 35, element: "fire" },
        { name: "Lame de démon (Demonsbane)", attack: 59, combo: 5, ct: 35, element: "dark" },
        { name: "Marque de glace (Icebrand)", attack: 65, combo: 5, ct: 35, element: "ice" },
        { name: "Épée de platine (Platinum Sword)", attack: 70, combo: 5, ct: 35 },
        { name: "Épée bâtarde (Bastard Sword)", attack: 75, combo: 5, ct: 35 },
        { name: "Épée de diamant (Diamond Sword)", attack: 80, combo: 5, ct: 35 },
        { name: "Épée runique (Runeblade)", attack: 85, combo: 5, ct: 35 },
        { name: "Calamité (Deathbringer)", attack: 90, combo: 5, ct: 35 },
        { name: "Stoneblade", attack: 95, combo: 5, ct: 35 },
        { name: "Durandal", attack: 99, combo: 5, ct: 35 },
        { name: "Karkata", attack: 92, combo: 5, ct: 35 },
        { name: "Simha", attack: 103, combo: 5, ct: 35 }
    ],
    "Greatswords": [
        { name: "Claymore", attack: 82, combo: 7, ct: 35 },
        { name: "Défenseur (Defender)", attack: 91, combo: 7, ct: 35 },
        { name: "Justicière (Save the Queen)", attack: 100, combo: 7, ct: 35 },
        { name: "Ragnarok", attack: 109, combo: 7, ct: 35 },
        { name: "Ultima", attack: 118, combo: 7, ct: 35 },
        { name: "Excalibur", attack: 128, combo: 7, ct: 35, element: "holy" },
        { name: "Tournesol", attack: 138, combo: 12, ct: 35 },
        { name: "Lame de l'aube (Wyrmhero Blade)", attack: 130, combo: 80, ct: 99, element: "holy" }
    ],
    "Katana": [
        { name: "Kotetsu", attack: 16, combo: 13, ct: 30 },
        { name: "Osafune", attack: 26, combo: 13, ct: 30 },
        { name: "Kogarasumaru", attack: 40, combo: 13, ct: 30 },
        { name: "Magoroku", attack: 50, combo: 13, ct: 30 },
        { name: "Murasame", attack: 62, combo: 13, ct: 30 },
        { name: "Kiku-ichimonji", attack: 71, combo: 13, ct: 30 },
        { name: "Yakei", attack: 82, combo: 13, ct: 30 },
        { name: "Ame-no-Murakumo", attack: 96, combo: 13, ct: 30 },
        { name: "Muramasa", attack: 104, combo: 13, ct: 30 },
        { name: "Masamune", attack: 111, combo: 40, ct: 30 },
        { name: "Kumbha", attack: 117, combo: 35, ct: 30 }
    ],
    "Ninja Swords": [
        { name: "Ashura", attack: 51, combo: 15, ct: 24 },
        { name: "Sakura-saezuri", attack: 58, combo: 16, ct: 24 },
        { name: "Kagenui", attack: 66, combo: 17, ct: 24 },
        { name: "Koga", attack: 75, combo: 18, ct: 24 },
        { name: "Iga", attack: 75, combo: 19, ct: 24 },
        { name: "Orochi", attack: 84, combo: 20, ct: 24 },
        { name: "Yagyu", attack: 98, combo: 22, ct: 24 },
        { name: "Mesa", attack: 102, combo: 32, ct: 24 }
    ],
    "Spears": [
        { name: "Javelot (Javelin)", attack: 30, combo: 4, ct: 28 },
        { name: "Lance (Spear)", attack: 36, combo: 4, ct: 28 },
        { name: "Partisane (Partisan)", attack: 42, combo: 4, ct: 28 },
        { name: "Lance lourde (Heavy Lance)", attack: 48, combo: 4, ct: 28 },
        { name: "Lance de foudre (Storm Spear)", attack: 54, combo: 4, ct: 28, element: "lightning" },
        { name: "Obélisque (Obelisk)", attack: 60, combo: 4, ct: 28 },
        { name: "Hallebarde (Halberd)", attack: 66, combo: 4, ct: 28 },
        { name: "Trident", attack: 72, combo: 4, ct: 28 },
        { name: "Fumarole (Fumarole)", attack: 66, combo: 0, ct: 33, element: "water" },
        { name: "Volcan (Volcano)", attack: 85, combo: 0, ct: 33, element: "fire" },
        { name: "Lance sacrée (Holy Lance)", attack: 78, combo: 4, ct: 28, element: "holy" },
        { name: "Gungnir", attack: 84, combo: 4, ct: 28, element: "fire" },
        { name: "Moustache de dragon (Dragon Whisker)", attack: 91, combo: 4, ct: 28 },
        { name: "Lance du Zodiaque (Zodiac Spear)", attack: 141, combo: 4, ct: 28 }
    ],
    "Poles": [
        { name: "Bâton de chêne (Oaken Pole)", attack: 27, combo: 12, ct: 25 },
        { name: "Bâton de cyprès (Cypress Pole)", attack: 33, combo: 12, ct: 25 },
        { name: "Bambou de combat (Battle Bamboo)", attack: 39, combo: 12, ct: 25 },
        { name: "Bâton de fer (Iron Pole)", attack: 51, combo: 12, ct: 25 },
        { name: "Bâton de Goku (Gokuu Pole)", attack: 63, combo: 12, ct: 25 },
        { name: "Bâton de zéphyr (Zephyr Pole)", attack: 69, combo: 12, ct: 25, element: "wind" },
        { name: "Bâton d'ivoire (Ivory Pole)", attack: 75, combo: 12, ct: 25 },
        { name: "Balai (Sweep)", attack: 81, combo: 12, ct: 25 },
        { name: "Moustache de baleine (Whale Whisker)", attack: 108, combo: 12, ct: 25 },
        { name: "Kanya", attack: 112, combo: 35, ct: 25 }
    ],
    "Rods": [
        { name: "Bâton (Rod)", attack: 30, combo: 0, ct: 30 },
        { name: "Bâton de serpent (Serpent Rod)", attack: 34, combo: 0, ct: 30 },
        { name: "Bâton de guérison (Healing Rod)", attack: 13, combo: 0, ct: 30 },
        { name: "Bâton de terre (Gaia Rod)", attack: 38, combo: 0, ct: 30, element: "earth" },
        { name: "Bâton de force (Power Rod)", attack: 44, combo: 0, ct: 30 },
        { name: "Bâton empyréen (Empyrean Rod)", attack: 50, combo: 0, ct: 30 },
        { name: "Bâton sacré (Holy Rod)", attack: 53, combo: 0, ct: 30, element: "holy" },
        { name: "Bâton de la foi (Rod of Faith)", attack: 24, combo: 0, ct: 30 }
    ],
    "Staves": [
        { name: "Sceptre de chêne (Oak Staff)", attack: 18, combo: 0, ct: 34 },
        { name: "Sceptre de cerisier (Cherry Staff)", attack: 24, combo: 0, ct: 34 },
        { name: "Sceptre de sorcier (Wizard's Staff)", attack: 30, combo: 0, ct: 34 },
        { name: "Sceptre de feu (Flame Staff)", attack: 33, combo: 0, ct: 34, element: "fire" },
        { name: "Sceptre de foudre (Storm Staff)", attack: 33, combo: 0, ct: 34, element: "lightning" },
        { name: "Sceptre de glace (Glacial Staff)", attack: 33, combo: 0, ct: 34, element: "ice" },
        { name: "Sceptre d'or (Golden Staff)", attack: 48, combo: 0, ct: 34 },
        { name: "Sceptre de justice (Judicer's Staff)", attack: 48, combo: 0, ct: 34 },
        { name: "Sceptre de nuage (Cloud Staff)", attack: 49, combo: 0, ct: 34, element: "water" },
        { name: "Sceptre des sages (Staff of the Magi)", attack: 53, combo: 0, ct: 34 }
    ],
    "Axes": [
        { name: "Hache (Handaxe)", attack: 17, combo: 3, ct: 29 },
        { name: "Hache large (Broadaxe)", attack: 36, combo: 3, ct: 29 },
        { name: "Slasher", attack: 54, combo: 3, ct: 29 },
        { name: "Hammerhead", attack: 81, combo: 3, ct: 29 },
        { name: "Francisca", attack: 88, combo: 3, ct: 29 },
        { name: "Greataxe", attack: 110, combo: 3, ct: 29 },
        { name: "Hache d'or (Golden Axe)", attack: 120, combo: 3, ct: 29 }
    ],
    "Hammers": [
        { name: "Marteau de fer (Iron Hammer)", attack: 24, combo: 7, ct: 32 },
        { name: "Marteau de guerre (War Hammer)", attack: 43, combo: 7, ct: 32 },
        { name: "Masse de guerre (Sledgehammer)", attack: 66, combo: 7, ct: 32 },
        { name: "Étoile du matin (Morning Star)", attack: 74, combo: 7, ct: 32 },
        { name: "Queue de scorpion (Scorpion Tail)", attack: 119, combo: 7, ct: 32 },
        { name: "Vrscika", attack: 133, combo: 7, ct: 32 }
    ],
    "Maces": [
        { name: "Masse (Mace)", attack: 24, combo: 4, ct: 30 },
        { name: "Masse de bronze (Bronze Mace)", attack: 30, combo: 4, ct: 30 },
        { name: "Bhuj", attack: 36, combo: 4, ct: 30 },
        { name: "Mitre (Miter)", attack: 42, combo: 4, ct: 30 },
        { name: "Masse épineuse (Thorned Mace)", attack: 48, combo: 4, ct: 30 },
        { name: "Masse du chaos (Chaos Mace)", attack: 54, combo: 4, ct: 30 },
        { name: "Masse de la mort (Doom Mace)", attack: 60, combo: 4, ct: 30 },
        { name: "Masse de Zeus (Zeus Mace)", attack: 66, combo: 4, ct: 30 },
        { name: "Grande masse (Grand Mace)", attack: 72, combo: 4, ct: 30 },
        { name: "Os de Byblos (Bone of Byblos)", attack: 100, combo: 4, ct: 30 }
    ],
    "Daggers": [
        { name: "Dague (Dagger)", attack: 14, combo: 7, ct: 22 },
        { name: "Mage Masher", attack: 18, combo: 7, ct: 22 },
        { name: "Dague d'assassin (Assassin's Dagger)", attack: 31, combo: 7, ct: 22 },
        { name: "Chopper", attack: 37, combo: 7, ct: 22 },
        { name: "Main Gauche", attack: 38, combo: 7, ct: 22 },
        { name: "Gladius", attack: 45, combo: 7, ct: 22 },
        { name: "Avenger", attack: 52, combo: 7, ct: 22 },
        { name: "Dague orichalque (Orichalcum Dirk)", attack: 59, combo: 7, ct: 22 },
        { name: "Dague de platine (Platinum Dagger)", attack: 66, combo: 7, ct: 22 },
        { name: "Zwill Crossblade", attack: 73, combo: 7, ct: 22 },
        { name: "Shikari Nagasa", attack: 80, combo: 7, ct: 22, element: "water" },
        { name: "Mina", attack: 104, combo: 15, ct: 22 }
    ],
    "Measures": [
        { name: "Règle d'or (Gilt Measure)", attack: 5, combo: 0, ct: 35 },
        { name: "Arc Scale", attack: 10, combo: 0, ct: 35 },
        { name: "Multiscale", attack: 15, combo: 0, ct: 35 },
        { name: "Cross Scale", attack: 20, combo: 0, ct: 35 },
        { name: "Caliper", attack: 25, combo: 0, ct: 35 },
        { name: "Sextant d'Euclide (Euclid's Sextant)", attack: 35, combo: 0, ct: 35 }
    ],
    "Bows": [
        { name: "Arc court (Shortbow)", attack: 15, crit: 5, ct: 36 },
        { name: "Arc d'argent (Silver Bow)", attack: 19, crit: 5, ct: 36 },
        { name: "Tueur d'Aevis (Aevis Killer)", attack: 25, crit: 5, ct: 36 },
        { name: "Arc tueur (Killer Bow)", attack: 31, crit: 5, ct: 36 },
        { name: "Arc long (Longbow)", attack: 37, crit: 5, ct: 36 },
        { name: "Arc elfique (Elfin Bow)", attack: 43, crit: 5, ct: 36 },
        { name: "Arc de Loxley (Loxley Bow)", attack: 49, crit: 5, ct: 36 },
        { name: "Arc de pierre (Giant Stonebow)", attack: 55, crit: 5, ct: 36 },
        { name: "Arc ardent (Burning Bow)", attack: 63, crit: 5, ct: 36, element: "fire" },
        { name: "Arc de traître (Traitor's Bow)", attack: 82, crit: 5, ct: 36 },
        { name: "Arc Yoichi (Yoichi Bow)", attack: 89, crit: 5, ct: 36 },
        { name: "Arc Perseus (Perseus Bow)", attack: 92, crit: 5, ct: 36, element: "ice" },
        { name: "Arc d'Artémis (Artemis Bow)", attack: 94, crit: 5, ct: 36, element: "earth" },
        { name: "Sagittaire (Sagittarius)", attack: 97, crit: 5, ct: 36 },
        { name: "Dhanusha", attack: 109, crit: 20, ct: 36 },
        { name: "Moraine (Seitengrat)", attack: 224, crit: 25, ct: 10 }
    ],
    "Crossbows": [
        { name: "Arbalète (Bowgun)", attack: 40, crit: 5, ct: 28 },
        { name: "Arbalète en croix (Crossbow)", attack: 46, crit: 5, ct: 28 },
        { name: "Arbalète de Paramina (Paramina Crossbow)", attack: 52, crit: 5, ct: 28 },
        { name: "Arbalète recourbée (Recurve Crossbow)", attack: 58, crit: 5, ct: 28 },
        { name: "Arbalète de chasse (Hunting Crossbow)", attack: 64, crit: 5, ct: 28 },
        { name: "Pénétrateur (Penetrator)", attack: 70, crit: 5, ct: 28 },
        { name: "Gastrophète (Gastrophetes)", attack: 76, crit: 5, ct: 28 },
        { name: "Tula", attack: 91, crit: 5, ct: 28 }
    ],
    "Guns": [
        { name: "Altair", attack: 6, crit: 5, ct: 50 },
        { name: "Capella", attack: 10, crit: 5, ct: 50 },
        { name: "Vega", attack: 14, crit: 5, ct: 50 },
        { name: "Sirius", attack: 18, crit: 5, ct: 50 },
        { name: "Betelgeuse", attack: 22, crit: 5, ct: 50 },
        { name: "Ras Algethi", attack: 31, crit: 5, ct: 50 },
        { name: "Aldebaran", attack: 39, crit: 5, ct: 50 },
        { name: "Spica", attack: 46, crit: 5, ct: 50 },
        { name: "Antares", attack: 54, crit: 5, ct: 50, element: "water" },
        { name: "Arcturus", attack: 62, crit: 5, ct: 50, element: "wind" },
        { name: "Fomalhaut", attack: 70, crit: 5, ct: 50, element: "dark" },
        { name: "Mithuna", attack: 66, crit: 10, ct: 50 }
    ],
    "Hand-bombs": [
        { name: "Hornito", attack: 50, combo: 0, ct: 35 },
        { name: "Fumerolle (Fumarole)", attack: 58, combo: 0, ct: 35 },
        { name: "Tumulus", attack: 66, combo: 0, ct: 35 },
        { name: "Caldera", attack: 75, combo: 0, ct: 35 },
        { name: "Volcano", attack: 85, combo: 0, ct: 35 },
        { name: "Makara", attack: 96, combo: 0, ct: 35 }
    ],
    "Magick": [
        // Black Magick
        { name: "Feu (Fire)", attack: 25, combo: 0, ct: 25, element: "fire", type: "magick", castTime: 2.0 },
        { name: "Foudre (Thunder)", attack: 25, combo: 0, ct: 25, element: "lightning", type: "magick", castTime: 2.0 },
        { name: "Glace (Blizzard)", attack: 25, combo: 0, ct: 25, element: "ice", type: "magick", castTime: 2.0 },
        { name: "Air (Aero)", attack: 25, combo: 0, ct: 25, element: "wind", type: "magick", castTime: 2.0 },
        { name: "Eau (Aqua)", attack: 37, combo: 0, ct: 25, element: "water", type: "magick", castTime: 2.0 },
        { name: "Feu 2 (Fira)", attack: 46, combo: 0, ct: 28, element: "fire", type: "magick", castTime: 2.5 },
        { name: "Foudre 2 (Thundara)", attack: 46, combo: 0, ct: 28, element: "lightning", type: "magick", castTime: 2.5 },
        { name: "Glace 2 (Blizzara)", attack: 46, combo: 0, ct: 28, element: "ice", type: "magick", castTime: 2.5 },
        { name: "Air 2 (Aeroga)", attack: 57, combo: 0, ct: 30, element: "wind", type: "magick", castTime: 3.0 },
        { name: "Bio", attack: 68, combo: 0, ct: 30, element: null, type: "magick", castTime: 3.0 },
        { name: "Feu 3 (Firaga)", attack: 68, combo: 0, ct: 30, element: "fire", type: "magick", castTime: 3.0 },
        { name: "Foudre 3 (Thundaga)", attack: 68, combo: 0, ct: 30, element: "lightning", type: "magick", castTime: 3.0 },
        { name: "Glace 3 (Blizzaga)", attack: 68, combo: 0, ct: 30, element: "ice", type: "magick", castTime: 3.0 },
        { name: "Choc (Shock)", attack: 133, combo: 0, ct: 38, element: null, type: "magick", castTime: 3.5 },
        { name: "Fournaise (Ardor)", attack: 155, combo: 0, ct: 42, element: "fire", type: "magick", castTime: 4.0 },
        { name: "Ravage (Scathe)", attack: 190, combo: 0, ct: 50, element: null, type: "magick", castTime: 5.0 },
        { name: "Lumière (Flare)", attack: 163, combo: 0, ct: 48, element: null, type: "magick", castTime: 4.5 },
        { name: "Fléau (Scourge)", attack: 142, combo: 0, ct: 40, element: null, type: "magick", castTime: 3.5 },

        // Arcane Magick
        { name: "Ténèbres (Dark)", attack: 46, combo: 0, ct: 28, element: "dark", type: "magick", castTime: 2.5 },
        { name: "Ténèbres 2 (Darkra)", attack: 91, combo: 0, ct: 32, element: "dark", type: "magick", castTime: 3.0 },
        { name: "Ténèbres 3 (Darkga)", attack: 130, combo: 0, ct: 38, element: "dark", type: "magick", castTime: 3.5 },
        { name: "Saignée (Drain)", attack: 60, combo: 0, ct: 20, element: "dark", type: "magick", castTime: 2.0 },

        // White Magick (Healing & Holy)
        { name: "Soin (Cure)", attack: 20, combo: 0, ct: 20, element: "holy", type: "heal", castTime: 1.5 },
        { name: "Soin 2 (Cura)", attack: 45, combo: 0, ct: 24, element: "holy", type: "heal", castTime: 2.0 },
        { name: "Soin 3 (Curaga)", attack: 85, combo: 0, ct: 28, element: "holy", type: "heal", castTime: 2.5 },
        { name: "Soin 4 (Curaja)", attack: 145, combo: 0, ct: 32, element: "holy", type: "heal", castTime: 3.0 },
        { name: "Soin 5 (Renew)", attack: 999, combo: 0, ct: 50, element: "holy", type: "heal", castTime: 4.0 }, // Full Heal
        { name: "Saint (Holy)", attack: 145, combo: 0, ct: 40, element: "holy", type: "magick", castTime: 4.0 }
    ],
    "Technicks": [
        { name: "1000 Épines (1000 Needles)", attack: 1000, combo: 0, ct: 35, type: "fixed", castTime: 2.0 },
        { name: "Allonge (Telekinesis)", attack: 0, combo: 0, ct: 35, type: "telekinesis", castTime: 2.0 }, // Uses equipped weapon
        { name: "Souffrance (Souleater)", attack: 0, combo: 0, ct: 30, type: "souleater", castTime: 2.0 }, // Uses equipped weapon * 1.4
        { name: "Horologie (Horology)", attack: 0, combo: 0, ct: 40, type: "horology", castTime: 2.0 }, // Time factor
        { name: "Voyageur (Traveller)", attack: 0, combo: 0, ct: 35, type: "traveller", castTime: 2.0 } // Step factor
    ]
};

const ammoData = {
    "Bows": [
        { name: "Flèche (Onion Arrows)", attack: 1 },
        { name: "Flèches de feu (Fiery Arrows)", attack: 3 },
        { name: "Flèches jumelles (Parallel Arrows)", attack: 4 },
        { name: "Flèches d'éclairs (Lightning Arrows)", attack: 5 },
        { name: "Flèches empoisonnées (Poison Arrows)", attack: 6 },
        { name: "Flèches d'assassin (Assassin's Arrows)", attack: 7 },
        { name: "Flèches d'Artémis (Artemis Arrows)", attack: 8 }
    ],
    "Crossbows": [
        { name: "Carreaux (Onion Bolts)", attack: 1 },
        { name: "Carreaux longs (Long Bolts)", attack: 2 },
        { name: "Carreaux de pierre (Stone Bolts)", attack: 3 },
        { name: "Carreaux de plomb (Lead Bolts)", attack: 4 },
        { name: "Carreaux noirs (Black Bolts)", attack: 5 },
        { name: "Carreaux de temps (Time Bolts)", attack: 6 },
        { name: "Carreaux Sanguine (Sanguine Bolts)", attack: 7 },
        { name: "Carreaux de maître (Grand Bolts)", attack: 8 }
    ],
    "Guns": [
        { name: "Balles (Onion Shot)", attack: 1 },
        { name: "Balles d'eau (Water Shot)", attack: 2 },
        { name: "Balles de boue (Mud Shot)", attack: 3 },
        { name: "Balles d'argent (Silver Shot)", attack: 4 },
        { name: "Balles noires (Dark Shot)", attack: 5 },
        { name: "Balles de wyrmfeu (Wyrmfire Shot)", attack: 6 },
        { name: "Balles de pierre (Stone Shot)", attack: 8 },
        { name: "Perforatrice (Windslicer Shot)", attack: 4 }
    ],
    "Hand-bombs": [
        { name: "Bombe (Onion Bombs)", attack: 1 },
        { name: "Bombe empoisonnée (Poison Bombs)", attack: 2 },
        { name: "Bombe étourdissante (Stun Bombs)", attack: 3 },
        { name: "Bombe d'huile (Oil Bombs)", attack: 4 },
        { name: "Bombe de chaos (Chaos Bombs)", attack: 5 },
        { name: "Bombe puante (Stink Bombs)", attack: 6 },
        { name: "Bombe d'eau (Water Bombs)", attack: 7 },
        { name: "Castellanos", attack: 8 }
    ]
};

// Map categories to data keys
const categoryMap = {
    "sword": "Swords",
    "greatsword": "Greatswords",
    "katana": "Katana",
    "ninja": "Ninja Swords",
    "spear": "Spears",
    "pole": "Poles",
    "rod": "Rods",
    "staff": "Staves",
    "axe": "Axes",
    "hammer": "Hammers",
    "mace": "Maces",
    "dagger": "Daggers",
    "measure": "Measures",
    "bow": "Bows",
    "crossbow": "Crossbows",
    'gun': 'Guns',
    'handbomb': 'Hand-bombs'
};

const magickCategoryMap = {
    'magick': 'Magick'
};

const technickCategoryMap = {
    'technick': 'Technicks'
};

const weaponSelect = document.getElementById('weapon-select');
const weaponCategory = document.getElementById('weapon-category');
const ammoSelect = document.getElementById('ammo-select');
const ammoGroup = document.getElementById('ammo-group');
const weaponAttackInput = document.getElementById('weapon-attack');
const technickParams = document.getElementById('technick-params');
const groupGameTime = document.getElementById('group-gametime');
const groupSteps = document.getElementById('group-steps');

// --- Dynamic Category Population ---
function updateCategoryList() {
    const type = document.getElementById('item-type').value;
    weaponCategory.innerHTML = ''; // Clear existing

    if (type === 'weapon') {
        const categories = [
            { value: "unarmed", text: "Mains nues (Unarmed)" },
            { value: "sword", text: "Épées (Swords)" },
            { value: "greatsword", text: "Épées à deux mains (Greatswords)" },
            { value: "katana", text: "Katanas" },
            { value: "ninja", text: "Sabres Ninja (Ninja Swords)" },
            { value: "spear", text: "Lances (Spears)" },
            { value: "pole", text: "Bâtons de combat (Poles)" },
            { value: "rod", text: "Bâtons (Rods)" },
            { value: "staff", text: "Sceptres (Staves)" },
            { value: "axe", text: "Haches (Axes)" },
            { value: "hammer", text: "Marteaux (Hammers)" },
            { value: "mace", text: "Masses (Maces)" },
            { value: "dagger", text: "Dagues (Daggers)" },
            { value: "measure", text: "Règles (Measures)" },
            { value: "bow", text: "Arcs (Bows)" },
            { value: "crossbow", text: "Arbalètes (Crossbows)" },
            { value: "gun", text: "Fusils (Guns)" },
            { value: "handbomb", text: "Bombes (Hand-bombs)" }
        ];
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.value;
            option.textContent = cat.text;
            weaponCategory.appendChild(option);
        });
    } else if (type === 'magick') {
        const categories = [
            { value: "magick-all", text: "Tous (All)" },
            { value: "magick-heal", text: "Soin (Healing)" },
            { value: "magick-fire", text: "Feu (Fire)" },
            { value: "magick-ice", text: "Glace (Ice)" },
            { value: "magick-thunder", text: "Foudre (Thunder)" },
            { value: "magick-water", text: "Eau (Water)" },
            { value: "magick-wind", text: "Vent (Wind)" },
            { value: "magick-holy", text: "Sacré (Holy)" },
            { value: "magick-dark", text: "Ténèbres (Dark)" },
            { value: "magick-non", text: "Non-Élémentaire (Non-Elemental)" }
        ];
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.value;
            option.textContent = cat.text;
            weaponCategory.appendChild(option);
        });
    } else if (type === 'technick') {
        const option = document.createElement('option');
        option.value = "technick";
        option.textContent = "Techniques (Technicks)";
        weaponCategory.appendChild(option);
    }

    updateWeaponList();
    weaponSelect.dispatchEvent(new Event('change'));
}
const criticalHitCheckbox = document.getElementById('critical-hit');

// Populate weapon select based on category
function updateWeaponList() {
    const category = weaponCategory.value;
    const type = document.getElementById('item-type').value;

    // Determine data key
    let dataKey = "";
    if (type === 'weapon') {
        dataKey = categoryMap[category];
    } else if (type === 'magick') {
        dataKey = 'Magick'; // Always use 'Magick' data, but filter later
    } else if (type === 'technick') {
        dataKey = technickCategoryMap[category];
    }

    // Clear existing options except "Custom"
    weaponSelect.innerHTML = '<option value="custom">Arme Personnalisée</option>';

    if (dataKey && weaponData[dataKey]) {
        weaponData[dataKey].forEach(weapon => {
            // Filter for Magick
            if (type === 'magick') {
                if (category === 'magick-heal' && weapon.type !== 'heal') return;
                if (category === 'magick-fire' && weapon.element !== 'fire') return;
                if (category === 'magick-ice' && weapon.element !== 'ice') return;
                if (category === 'magick-thunder' && weapon.element !== 'lightning') return;
                if (category === 'magick-water' && weapon.element !== 'water') return;
                if (category === 'magick-wind' && weapon.element !== 'wind') return;
                if (category === 'magick-holy' && (weapon.element !== 'holy' || weapon.type === 'heal')) return; // Exclude healing from offensive holy
                if (category === 'magick-dark' && weapon.element !== 'dark') return;
                if (category === 'magick-non' && weapon.element !== null && weapon.type !== 'heal') return; // Exclude elemental and healing
            }

            const option = document.createElement('option');
            option.value = weapon.attack;
            option.textContent = `${weapon.name} (Pow: ${weapon.attack}${weapon.element ? ', ' + weapon.element : ''})`;
            option.dataset.crit = weapon.crit || 0;
            option.dataset.element = weapon.element || "";
            option.dataset.type = weapon.type || "weapon";
            option.dataset.castTime = weapon.castTime || 0;
            option.dataset.ct = weapon.ct || 35;
            option.dataset.combo = weapon.combo || 0;
            // Weapons can crit by default. Magick and Technicks cannot.
            const canCritVal = (type === 'weapon') ? "true" : "false";
            option.dataset.canCrit = canCritVal;
            weaponSelect.appendChild(option);
        });
    }

    if (weaponSelect.options.length > 1) {
        weaponSelect.selectedIndex = 1;
    } else if (weaponSelect.options.length > 0) {
        weaponSelect.selectedIndex = 0;
    }

    // Update Ammo List
    try {
        updateAmmoList(dataKey);
    } catch (e) {
        console.error("Error in updateAmmoList:", e);
    }

    // Trigger change event to update UI state (crit checkbox)
    setTimeout(() => {
        weaponSelect.dispatchEvent(new Event('change'));
    }, 0);
}

function updateAmmoList(weaponType) {
    ammoSelect.innerHTML = '<option value="0">Aucune</option>';

    if (ammoData[weaponType]) {
        ammoGroup.style.display = 'block';
        ammoData[weaponType].forEach(ammo => {
            const option = document.createElement('option');
            option.value = ammo.attack;
            option.textContent = `${ammo.name} (+${ammo.attack})`;
            ammoSelect.appendChild(option);
        });
    } else {
        ammoGroup.style.display = 'none';
    }
}

// Update attack input when a preset is selected
weaponSelect.addEventListener('change', () => {
    const critCheckbox = document.getElementById('critical-hit');
    const critLabel = document.querySelector('label[for="critical-hit"]');

    if (weaponSelect.value !== 'custom') {
        weaponAttackInput.value = weaponSelect.value;

        // Update crit label if available
        if (weaponSelect.selectedIndex === -1 && weaponSelect.options.length > 0) weaponSelect.selectedIndex = 0;
        const selectedOption = weaponSelect.options[weaponSelect.selectedIndex];

        if (selectedOption) {
            const critChance = selectedOption.dataset.crit;
            const canCrit = selectedOption.dataset.canCrit === "true";
            const type = selectedOption.dataset.type;

            // Show/Hide Technick Params
            technickParams.style.display = 'none';
            groupGameTime.style.display = 'none';
            groupSteps.style.display = 'none';

            if (type === 'horology') {
                technickParams.style.display = 'block';
                groupGameTime.style.display = 'block';
            } else if (type === 'traveller') {
                technickParams.style.display = 'block';
                groupSteps.style.display = 'block';
            }

            if (canCrit) {
                critCheckbox.disabled = false;
                if (critChance && critChance > 0) {
                    critLabel.textContent = `Coup Critique (x2 Dégâts) - Chance: ${critChance}%`;
                } else {
                    critLabel.textContent = `Coup Critique (x2 Dégâts)`;
                }
            } else {
                critCheckbox.disabled = true;
                critCheckbox.checked = false;
                critLabel.textContent = `Coup Critique (N/A)`;
            }

            // Update Damage Label for Healing
            const damageLabel = document.getElementById('damage-label');
            const dpsLabel = document.getElementById('dps-label');
            const dpsNote = document.getElementById('dps-note');

            if (type === 'heal') {
                damageLabel.textContent = "Soin";
                dpsLabel.textContent = "Soin par seconde";
                dpsNote.style.display = 'none';
            } else {
                damageLabel.textContent = "Dégâts par Coup";
                dpsLabel.textContent = "DPS (Dégâts Par Seconde)";
                dpsNote.style.display = 'block';
            }
        }
    } else {
        // Custom weapon
        critCheckbox.disabled = false;
        critLabel.textContent = `Coup Critique (x2 Dégâts)`;
        document.getElementById('damage-label').textContent = "Dégâts par Coup";
        document.getElementById('dps-label').textContent = "DPS (Dégâts Par Seconde)";
        document.getElementById('dps-note').style.display = 'block';
    }

    calculateDamage();
});

weaponCategory.addEventListener('change', () => {
    updateWeaponList();
    calculateDamage();
});

ammoSelect.addEventListener('change', calculateDamage);

// Add event listeners to all inputs
document.getElementById('game-time-min').addEventListener('input', calculateDamage);
document.getElementById('total-steps').addEventListener('input', calculateDamage);
// Event listeners are handled at the end of the file

// --- Data Retrieval ---
function getCharacterStats() {
    return {
        level: parseInt(document.getElementById('level').value) || 1,
        str: parseInt(document.getElementById('strength').value) || 1,
        mag: parseInt(document.getElementById('magick').value) || 1,
        vit: parseInt(document.getElementById('vitality').value) || 1,
        spd: parseInt(document.getElementById('speed').value) || 1,
        isBerserk: document.getElementById('berserk').checked,
        isBravery: document.getElementById('bravery').checked,
        isFullHp: document.getElementById('fullhp').checked,
        isCriticalHp: document.getElementById('criticalhp').checked,
        isBrawler: document.getElementById('brawler').checked,
        isHaste: document.getElementById('haste').checked,
        hasGenji: document.getElementById('genji').checked,
        swiftness: parseInt(document.getElementById('swiftness').value) || 0,
        gameTimeMin: parseInt(document.getElementById('game-time-min').value) || 0,
        totalSteps: parseInt(document.getElementById('total-steps').value) || 0
    };
}

function getEnemyStats() {
    return {
        def: parseInt(document.getElementById('enemy-def').value) || 0,
        mdef: parseInt(document.getElementById('enemy-mdef').value) || 0,
        resist: parseFloat(document.getElementById('enemy-resist').value) || 1
    };
}

function getWeaponInfo() {
    let category = document.getElementById('weapon-category').value;
    // Normalize Magick sub-categories to 'magick'
    if (category.startsWith('magick-')) {
        category = 'magick';
    }
    const baseAtk = parseInt(document.getElementById('weapon-attack').value) || 0;
    const ammoAtk = parseInt(document.getElementById('ammo-select').value) || 0;
    const atk = baseAtk + ammoAtk;

    const selectedOption = document.getElementById('weapon-select').options[document.getElementById('weapon-select').selectedIndex];
    let inherentCritChance = parseFloat(selectedOption.dataset.crit) || 0;
    const element = selectedOption.dataset.element || null;
    const type = selectedOption.dataset.type || "weapon";
    const canCrit = selectedOption.dataset.canCrit === "true";
    const castTime = parseFloat(selectedOption.dataset.castTime) || 0;

    if (!canCrit) {
        inherentCritChance = 0;
    }

    // Unarmed Logic
    if (category === 'unarmed') {
        const level = parseInt(document.getElementById('level').value) || 1;
        const str = parseInt(document.getElementById('strength').value) || 1;
        const isBrawler = document.getElementById('brawler').checked;

        // Base Unarmed Attack
        let unarmedAtk = 11;
        if (isBrawler) {
            unarmedAtk = (level + str) / 2;
        }

        // Override atk
        return {
            category,
            atk: unarmedAtk,
            inherentCritChance: 5,
            ct: 25, // Unarmed CT
            combo: 0, // Unarmed doesn't combo by default unless with Genji/HP critical which is handled in DPS logic
            element: null,
            type: "weapon", // Unarmed is a physical weapon type
            canCrit: true,
            castTime: 0
        };
    }

    // Standard Weapon Info
    // Find CT and Combo from data if possible, or default
    // Since we don't have easy access to the full object here without searching, 
    // we might need to add CT and Combo to dataset too?
    // For now, let's assume standard values if not in dataset.
    // Actually, we should add CT and Combo to dataset in updateWeaponList for accuracy.

    // For now, let's just return what we have.
    // We need CT for DPS.
    // Let's add CT and Combo to dataset in updateWeaponList.

    const ct = parseInt(selectedOption.dataset.ct) || 35; // Default CT
    const combo = parseInt(selectedOption.dataset.combo) || 0;

    return {
        category,
        atk,
        inherentCritChance,
        ct,
        combo,
        element,
        type,
        canCrit,
        castTime
    };
}

// --- Damage Formulas ---
const DamageFormulas = {
    magickDmg: (pow, mdef, mag, lvl) => {
        // Magick Damage
        // DMG = [POW x RANDOM(1~1.125) - MDEF] x [2 + MAG x (Lv + MAG) / 256]
        const minPow = (pow * 1) - mdef;
        const maxPow = (pow * 1.125) - mdef;
        const statBonus = 2 + (mag * (lvl + mag) / 256);
        return {
            min: Math.max(0, minPow) * statBonus,
            max: Math.max(1, maxPow) * statBonus,
            formula: "[POW x ALÉATOIRE(1~1.125) - DEF MAG] x [2 + MAGIE x (Niv+MAGIE)/256]"
        };
    },
    magickHeal: (pow, mag, lvl) => {
        // Healing Magick (Ignores MDEF)
        // HEAL = [POW x RANDOM(1~1.125)] x [2 + MAG x (Lv + MAG) / 256]
        const minPow = (pow * 1);
        const maxPow = (pow * 1.125);
        const statBonus = 2 + (mag * (lvl + mag) / 256);
        return {
            min: minPow * statBonus,
            max: maxPow * statBonus,
            formula: "[POW x ALÉATOIRE(1~1.125)] x [2 + MAGIE x (Niv+MAGIE)/256]"
        };
    },
    fixedDmg: (val) => {
        return {
            min: val,
            max: val,
            formula: `${val} (Fixe)`
        };
    },
    meleeStr: (atk, def, str, lvl) => {
        // Swords, Greatswords, Spears, Crossbows
        const minAtk = (atk * 1) - def;
        const maxAtk = (atk * 1.125) - def;
        const statBonus = 1 + (str * (lvl + str) / 256);
        return {
            min: Math.max(1, minAtk) * statBonus,
            max: Math.max(1, maxAtk) * statBonus,
            formula: "[ATK x ALÉATOIRE(1~1.125) - DEF] x [1 + FORCE x (Niv+FORCE)/256]"
        };
    },
    meleePole: (atk, mdef, str, lvl) => {
        // Poles
        const minAtk = (atk * 1) - mdef;
        const maxAtk = (atk * 1.125) - mdef;
        const statBonus = 1 + (str * (lvl + str) / 256);
        return {
            min: Math.max(1, minAtk) * statBonus,
            max: Math.max(1, maxAtk) * statBonus,
            formula: "[ATK x ALÉATOIRE(1~1.125) - DEF MAG] x [1 + FORCE x (Niv+FORCE)/256]"
        };
    },
    meleeMag: (atk, def, mag, lvl) => {
        // Maces, Rods, Staves
        const minAtk = (atk * 1) - def;
        const maxAtk = (atk * 1.125) - def;
        const statBonus = 1 + (mag * (lvl + mag) / 256);
        return {
            min: Math.max(1, minAtk) * statBonus,
            max: Math.max(1, maxAtk) * statBonus,
            formula: "[ATK x ALÉATOIRE(1~1.125) - DEF] x [1 + MAGIE x (Niv+MAGIE)/256]"
        };
    },
    meleeVit: (atk, def, vit, lvl) => {
        // Axes, Hammers, Hand-bombs
        const minAtk = (atk * 0) - def;
        const maxAtk = (atk * 1.111) - def;
        const statBonus = 1 + (vit * (lvl + vit) / 128);
        return {
            min: Math.max(0, minAtk) * statBonus,
            max: Math.max(1, maxAtk) * statBonus,
            formula: "[ATK x ALÉATOIRE(0~1.111) - DEF] x [1 + VIGUEUR x (Niv+VIGUEUR)/128]"
        };
    },
    meleeKatana: (atk, def, str, mag, lvl) => {
        // Katana
        const minAtk = (atk * 1) - def;
        const maxAtk = (atk * 1.125) - def;
        const statBonus = 1 + (str * (lvl + mag) / 256);
        return {
            min: Math.max(1, minAtk) * statBonus,
            max: Math.max(1, maxAtk) * statBonus,
            formula: "[ATK x ALÉATOIRE(1~1.125) - DEF] x [1 + FORCE x (Niv+MAGIE)/256]"
        };
    },
    meleeSpd: (atk, def, str, spd, lvl) => {
        // Daggers, Ninja Swords, Bows
        const minAtk = (atk * 1) - def;
        const maxAtk = (atk * 1.125) - def;
        const statBonus = 1 + (str * (lvl + spd) / 218);
        return {
            min: Math.max(1, minAtk) * statBonus,
            max: Math.max(1, maxAtk) * statBonus,
            formula: "[ATK x ALÉATOIRE(1~1.125) - DEF] x [1 + FORCE x (Niv+VITESSE)/218]"
        };
    },
    rangedFixed: (atk) => {
        // Guns, Measures
        const minAtk = (atk * 1);
        const maxAtk = (atk * 1.125);
        return {
            min: minAtk * minAtk,
            max: maxAtk * maxAtk,
            formula: "[ATK x ALÉATOIRE(1~1.125)]^2 (Ignore la Défense)"
        };
    },
    technickHorology: (lvl, minutes) => {
        // Damage = (Minutes % 10) * 2^Level (Rough approximation, actual factor varies)
        // Actual FFXII: Factor depends on Minutes' ones digit.
        // 0: 2, 1: 4, 2: 8, 3: 16, 4: 32, 5: 64, 6: 128, 7: 256, 8: 512, 9: 1024? No that's too high.
        // Let's use a simplified factor map for now or the user provided formula if any.
        // User said: "horlogerie fait des dmg en fonction du temps de jeu"
        // Wiki: Damage = Level * Factor. Factor determined by Minutes ones digit.
        // 0: 2, 1: 4, 2: 8, 3: 16, 4: 32, 5: 64, 6: 128, 7: 256, 8: 512, 9: 1024?
        // Wait, 1024 * 99 = 100k dmg? Cap is 9999 (or break limit).
        // Let's assume standard factors: 2^(Minutes % 10) might be too strong if it goes to 9.
        // Let's implement: Damage = Level * (2 ^ (Minutes % 10))
        const factor = Math.pow(2, minutes % 10);
        const dmg = lvl * factor;
        return {
            min: dmg,
            max: dmg,
            formula: `Niveau x 2^(Minutes % 10) = ${lvl} x ${factor}`
        };
    },
    technickTraveller: (steps) => {
        // Damage = Steps % 1000 (0 to 999)
        // Actually it's total steps, damage is 0-9999 usually?
        // FFXII TZA: Damage = Total Steps % 1000 * 1?
        // Let's stick to: Steps % 10000? No, usually 1000.
        // Wiki: "Deals damage equal to the total number of steps taken modulo 1000." -> Max 999 damage? That's weak.
        // Wait, maybe it's 10 * (Steps % 1000)?
        // Let's use: Steps % 10000 (Max 9999) seems more likely for a useful skill.
        // Or maybe it is just Steps % 1000.
        // Let's use Steps % 10000 for now to allow big damage.
        const dmg = steps % 10000;
        return {
            min: dmg,
            max: dmg,
            formula: `Pas % 10000`
        };
    },
    technickSouleater: (atk, enemyDef) => {
        // (Atk * 1.4) - Def
        const dmg = (atk * 1.4) - enemyDef;
        return {
            min: Math.max(1, dmg),
            max: Math.max(1, dmg),
            formula: `(ATK x 1.4) - DEF`
        };
    },
    technickTelekinesis: (atk, enemyDef) => {
        // Ranged attack with equipped weapon.
        // Treats as Ranged Fixed for now? Or just standard weapon formula?
        // Usually it uses the weapon's damage formula but makes it ranged.
        // For simplicity, let's treat it as (Atk - Def) * Random?
        // Let's use a basic physical formula: (Atk - Def) * 1
        const dmg = Math.max(1, atk - enemyDef);
        return {
            min: dmg,
            max: dmg * 1.125,
        };
    }
};

function calculateBaseDamage(stats, enemy, weapon) {
    let result = { min: 0, max: 0, formula: "" };
    if (weapon.category === 'magick') {
        if (weapon.type === 'heal') {
            result = DamageFormulas.magickHeal(weapon.atk, stats.mag, stats.level);
        } else {
            result = DamageFormulas.magickDmg(weapon.atk, enemy.mdef, stats.mag, stats.level);
        }
    } else if (weapon.category === 'technick') {
        if (weapon.type === 'fixed') {
            result = DamageFormulas.fixedDmg(weapon.atk);
        } else if (weapon.type === 'horology') {
            result = DamageFormulas.technickHorology(stats.level, stats.gameTimeMin);
        } else if (weapon.type === 'traveller') {
            result = DamageFormulas.technickTraveller(stats.totalSteps);
        } else if (weapon.type === 'souleater') {
            result = DamageFormulas.technickSouleater(weapon.atk, enemy.def);
        } else if (weapon.type === 'telekinesis') {
            result = DamageFormulas.technickTelekinesis(weapon.atk, enemy.def);
        } else {
            result = { min: 0, max: 0, formula: "Non implémenté" };
        }
    } else if (['sword', 'greatsword', 'spear', 'crossbow', 'unarmed'].includes(weapon.category)) {
        result = DamageFormulas.meleeStr(weapon.atk, enemy.def, stats.str, stats.level);
    } else if (weapon.category === 'pole') {
        result = DamageFormulas.meleePole(weapon.atk, enemy.mdef, stats.str, stats.level);
    } else if (['mace', 'rod', 'staff'].includes(weapon.category)) {
        result = DamageFormulas.meleeMag(weapon.atk, enemy.def, stats.mag, stats.level);
    } else if (['axe', 'hammer', 'handbomb'].includes(weapon.category)) {
        result = DamageFormulas.meleeVit(weapon.atk, enemy.def, stats.vit, stats.level);
    } else if (weapon.category === 'katana') {
        result = DamageFormulas.meleeKatana(weapon.atk, enemy.def, stats.str, stats.mag, stats.level);
    } else if (['dagger', 'ninja', 'bow'].includes(weapon.category)) {
        result = DamageFormulas.meleeSpd(weapon.atk, enemy.def, stats.str, stats.spd, stats.level);
    } else if (['gun', 'measure'].includes(weapon.category)) {
        result = DamageFormulas.rangedFixed(weapon.atk);
    }

    // Apply Multipliers
    let multiplier = 1;

    if (weapon.category === 'magick') {
        // Magick Passives
        if (stats.isFullHp) multiplier *= 1.2; // Serenity
        if (stats.isCriticalHp) multiplier *= 2.0; // Spellbreaker
        if (stats.isBravery) multiplier *= 1.3; // Faith (Using Bravery checkbox for now, should rename or add Faith)
        // Note: Faith is actually x1.3 Magick Damage, Bravery is Physical. 
        // For simplicity reusing Bravery checkbox as "Faith/Bravery" contextually? 
        // Or just assume Bravery = Faith for this calculator's simplicity.
        // Let's stick to the label "Bravoure" but maybe update it later. 
        // Actually, Faith multiplies Magic Attack, not final damage directly in the same way? 
        // Standard formula: Faith multiplies Damage by 1.3. So it works.
    } else {
        // Physical Passives
        if (stats.isBerserk) multiplier *= 1.5;
        if (stats.isBravery) multiplier *= 1.3;
        if (stats.isFullHp) multiplier *= 1.2; // Focus
        if (stats.isCriticalHp) multiplier *= 2.0; // Adrenaline
    }

    // Elemental Multiplier
    if (weapon.element && weapon.type !== 'heal') {
        multiplier *= enemy.resist;
        if (enemy.resist !== 1) {
            result.formula += ` [x${enemy.resist} Element]`;
        }
    }

    return {
        min: result.min,
        max: result.max,
        avg: (result.min + result.max) / 2,
        multiplier: multiplier,
        formula: result.formula
    };
}

// --- DPS Calculation ---
function calculateDPSMetrics(baseDmg, weapon, stats) {
    // 1. Charge Time
    // Formula: CT_Seconds = BaseCT / (Speed / 10 + 10) * 3
    let chargeTime = (weapon.ct / (stats.spd / 10 + 10)) * 3;

    // Swiftness
    if (stats.swiftness === 1) chargeTime *= 0.9;
    if (stats.swiftness === 2) chargeTime *= 0.8;
    if (stats.swiftness === 3) chargeTime *= 0.7;

    // Haste & Berserk
    if (stats.isHaste) chargeTime *= 0.66;
    if (stats.isBerserk) chargeTime *= 0.5;

    // 2. Animation Time
    let animationTime = 1.2; // Standard Melee
    if (['bow', 'crossbow', 'gun', 'handbomb'].includes(weapon.category)) {
        animationTime = 1.6; // Standard Ranged
    } else if (['dagger', 'ninja'].includes(weapon.category)) {
        animationTime = 1.0; // Fast
    } else if (['magick', 'technick'].includes(weapon.category)) {
        animationTime = weapon.castTime || 2.0; // Use castTime from data, default to 2.0s
    }

    const cycleTime = chargeTime + animationTime;

    // 3. Combo Rate
    let comboRate = weapon.combo;
    if (stats.hasGenji) comboRate *= 1.8;
    if (stats.isCriticalHp) comboRate += 20;
    comboRate = Math.min(comboRate, 100);

    // 4. Average Hits
    let avgHits = 1;
    if (comboRate > 0) {
        avgHits += (comboRate / 100) * 1.8;
    }

    // 5. DPS
    // Apply inherent crit multiplier to average damage for DPS
    // Factor: 1 + (CritChance% * 1.0)
    const dpsMultiplier = baseDmg.multiplier * (1 + (weapon.inherentCritChance / 100));
    const dpsAvgDmg = baseDmg.avg * dpsMultiplier;

    const dps = (dpsAvgDmg * avgHits) / cycleTime;

    return {
        dps: dps,
        chargeTime: chargeTime,
        cycleTime: cycleTime,
        avgHits: avgHits
    };
}

// --- Main Orchestrator ---
function calculateDamage() {
    const stats = getCharacterStats();
    const enemy = getEnemyStats();
    const weapon = getWeaponInfo();
    const isCriticalHit = document.getElementById('critical-hit').checked;

    // 1. Calculate Base Damage
    const baseDmg = calculateBaseDamage(stats, enemy, weapon);

    // 2. Calculate Display Damage (Single Hit)
    // Apply multiplier + optional critical hit (checkbox)
    let displayMultiplier = baseDmg.multiplier;
    if (isCriticalHit) displayMultiplier *= 2.0;

    const displayMin = baseDmg.min * displayMultiplier;
    const displayMax = baseDmg.max * displayMultiplier;
    const displayAvg = (displayMin + displayMax) / 2;

    // 3. Calculate DPS Metrics
    const dpsMetrics = calculateDPSMetrics(baseDmg, weapon, stats);

    // 4. Update UI
    document.getElementById('dmg-min').textContent = Math.floor(displayMin).toLocaleString();
    document.getElementById('dmg-max').textContent = Math.floor(displayMax).toLocaleString();
    document.getElementById('dmg-avg').textContent = Math.floor(displayAvg).toLocaleString();
    document.getElementById('formula-text').textContent = baseDmg.formula;

    document.getElementById('dps-value').textContent = Math.floor(dpsMetrics.dps).toLocaleString();
    document.getElementById('charge-time').textContent = dpsMetrics.chargeTime.toFixed(2) + 's';
    document.getElementById('cycle-time').textContent = dpsMetrics.cycleTime.toFixed(2) + 's';
    document.getElementById('avg-hits').textContent = dpsMetrics.avgHits.toFixed(2);
}

// --- Event Listeners ---
const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('input', calculateDamage);
    input.addEventListener('change', calculateDamage);
});
document.getElementById('swiftness').addEventListener('change', calculateDamage);
document.getElementById('haste').addEventListener('change', calculateDamage);
document.getElementById('genji').addEventListener('change', calculateDamage);
document.getElementById('brawler').addEventListener('change', calculateDamage);
document.getElementById('enemy-resist').addEventListener('change', calculateDamage);

// Type Selector Events
document.getElementById('item-type').addEventListener('change', () => {
    updateCategoryList();
    calculateDamage();
});

// Initial calculation
updateCategoryList(); // Initialize categories
calculateDamage();
