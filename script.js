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
    "gun": "Guns",
    "handbomb": "Hand-bombs"
};

const weaponSelect = document.getElementById('weapon-select');
const weaponCategory = document.getElementById('weapon-category');
const weaponAttackInput = document.getElementById('weapon-attack');
const ammoGroup = document.getElementById('ammo-group');
const ammoSelect = document.getElementById('ammo-select');
const criticalHitCheckbox = document.getElementById('critical-hit');

// Populate weapon select based on category
function updateWeaponList() {
    const category = weaponCategory.value;
    const dataKey = categoryMap[category];

    // Clear existing options except "Custom"
    weaponSelect.innerHTML = '<option value="custom">Arme Personnalisée</option>';

    if (dataKey && weaponData[dataKey]) {
        weaponData[dataKey].forEach(weapon => {
            const option = document.createElement('option');
            option.value = weapon.attack;
            option.textContent = `${weapon.name} (Atk: ${weapon.attack}${weapon.element ? ', ' + weapon.element : ''})`;
            option.dataset.crit = weapon.crit || 0;
            option.dataset.element = weapon.element || "";
            weaponSelect.appendChild(option);
        });
    }

    // Update Ammo List
    updateAmmoList(dataKey);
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
    if (weaponSelect.value !== 'custom') {
        weaponAttackInput.value = weaponSelect.value;

        // Update crit label if available
        const selectedOption = weaponSelect.options[weaponSelect.selectedIndex];
        const critChance = selectedOption.dataset.crit;
        if (critChance && critChance > 0) {
            document.querySelector('label[for="critical-hit"]').textContent = `Coup Critique (x2 Dégâts) - Chance: ${critChance}%`;
        } else {
            document.querySelector('label[for="critical-hit"]').textContent = `Coup Critique (x2 Dégâts)`;
        }

        calculateDamage();
    }
});

weaponCategory.addEventListener('change', () => {
    updateWeaponList();
    calculateDamage();
});

ammoSelect.addEventListener('change', calculateDamage);

// Add event listeners to all inputs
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
        swiftness: parseInt(document.getElementById('swiftness').value) || 0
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
    const category = document.getElementById('weapon-category').value;
    const baseAtk = parseInt(document.getElementById('weapon-attack').value) || 0;
    const ammoAtk = parseInt(document.getElementById('ammo-select').value) || 0;
    const atk = baseAtk + ammoAtk;

    const selectedOption = document.getElementById('weapon-select').options[document.getElementById('weapon-select').selectedIndex];
    const inherentCritChance = parseFloat(selectedOption.dataset.crit) || 0;
    const element = selectedOption.dataset.element || null;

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
            ct: 21,
            combo: 5,
            element: null
        };
    }

    // Find weapon data for CT and Combo
    let ct = 35;
    let combo = 5;
    const dataKey = categoryMap[category];
    if (dataKey && weaponData[dataKey]) {
        // Try to match by attack value (legacy behavior)
        const weapon = weaponData[dataKey].find(w => w.attack === baseAtk);
        if (weapon) {
            ct = weapon.ct || 35;
            combo = weapon.combo || 0;
        }
    }

    return { category, atk, inherentCritChance, ct, combo, element };
}

// --- Damage Formulas ---
const DamageFormulas = {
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
    }
};

function calculateBaseDamage(stats, enemy, weapon) {
    let result = { min: 0, max: 0, formula: "" };

    if (['sword', 'greatsword', 'spear', 'crossbow', 'unarmed'].includes(weapon.category)) {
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
    if (stats.isBerserk) multiplier *= 1.5;
    if (stats.isBravery) multiplier *= 1.3;
    if (stats.isFullHp) multiplier *= 1.2;
    if (stats.isCriticalHp) multiplier *= 2.0;

    // Elemental Multiplier
    if (weapon.element) {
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

// Initial calculation
calculateDamage();
