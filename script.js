let weaponData = {};
let ammoData = {};
let magickData = []; // Will hold the flat list of spells

let categoryData = {};

// Load data from JSON files
async function loadGameData() {
    try {
        const [weaponsRes, ammoRes, magicRes, technicksRes, categoriesRes] = await Promise.all([
            fetch('data/weapons.json'),
            fetch('data/ammo.json'),
            fetch('data/magic.json'),
            fetch('data/technicks.json'),
            fetch('data/categories.json')
        ]);

        weaponData = await weaponsRes.json();
        ammoData = await ammoRes.json();
        magickData = await magicRes.json();
        const technickData = await technicksRes.json();
        categoryData = await categoriesRes.json();

        // Process Magick Data into weaponData categories
        magickData.forEach(spell => {
            const catKey = `magick-${spell.category}`;
            if (!weaponData[catKey]) {
                weaponData[catKey] = [];
            }
            weaponData[catKey].push(spell);
        });

        // Process Technick Data
        weaponData['technick'] = technickData;

        // Initialize UI after data load
        updateCategoryList();
    } catch (error) {
        console.error("Failed to load game data:", error);
    }
}

// Call load function on init
document.addEventListener('DOMContentLoaded', loadGameData);

const weaponSelect = document.getElementById('weapon-select');
const weaponCategory = document.getElementById('weapon-category');
const ammoSelect = document.getElementById('ammo-select');
const ammoGroup = document.getElementById('ammo-group');
const weaponAttackInput = document.getElementById('weapon-attack');
const technickParams = document.getElementById('technick-params');
const groupGameTime = document.getElementById('group-gametime');
const groupSteps = document.getElementById('group-steps');

// Details Elements


// --- Dynamic Category Population ---
function updateCategoryList() {
    const type = document.getElementById('item-type').value;
    weaponCategory.innerHTML = ''; // Clear existing

    if (type === 'weapon') {
        Object.keys(categoryData).forEach(key => {
            if (key !== 'technick' && !key.startsWith('magick-')) {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = categoryData[key].name;
                weaponCategory.appendChild(option);
            }
        });
    } else if (type === 'magick') {
        Object.keys(categoryData).forEach(key => {
            if (key.startsWith('magick-')) {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = categoryData[key].name;
                weaponCategory.appendChild(option);
            }
        });
    } else if (type === 'technick') {
        const option = document.createElement('option');
        option.value = "technick";
        option.textContent = categoryData['technick'].name;
        weaponCategory.appendChild(option);
    }

    updateWeaponList();
    weaponSelect.dispatchEvent(new Event('change'));
}


// Populate weapon select based on category
function updateWeaponList() {
    const category = weaponCategory.value;
    const type = document.getElementById('item-type').value;

    // Update Category Description
    const descBox = document.getElementById('category-description');
    if (categoryData[category] && categoryData[category].description) {
        descBox.textContent = categoryData[category].description;
        descBox.style.display = 'block';
    } else {
        descBox.style.display = 'none';
    }

    // Update Category Details
    const detailsBox = document.getElementById('category-details');
    if (categoryData[category] && categoryData[category].details) {
        const details = categoryData[category].details;
        detailsBox.innerHTML = `
            <div class="category-detail-item">
                <span class="label">Attribut</span>
                <span class="value">${details.attr}</span>
            </div>
            <div class="category-detail-item">
                <span class="label">Portée</span>
                <span class="value">${details.range}</span>
            </div>
            <div class="category-detail-item">
                <span class="label">Recul</span>
                <span class="value">${details.knockback}</span>
            </div>
            <div class="category-detail-item">
                <span class="label">Type</span>
                <span class="value">${details.type}</span>
            </div>
        `;
        detailsBox.style.display = 'grid';
    } else {
        detailsBox.style.display = 'none';
    }

    // Clear existing options
    weaponSelect.innerHTML = '';

    // Add "Custom" only for weapons
    if (type === 'weapon') {
        const customOption = document.createElement('option');
        customOption.value = "custom";
        customOption.textContent = "Arme Personnalisée";
        weaponSelect.appendChild(customOption);
    }

    // Get weapons directly from category key
    let weaponsToDisplay = [];
    if (weaponData[category]) {
        weaponsToDisplay = weaponData[category];
    }

    // Sort by attack power (useful for merged categories like axe_hammer)
    weaponsToDisplay.sort((a, b) => a.attack - b.attack);

    weaponsToDisplay.forEach(weapon => {
        const option = document.createElement('option');
        option.value = weapon.attack;
        option.textContent = `${weapon.name} (Pow: ${weapon.attack}${weapon.element ? ', ' + weapon.element : ''})`;
        option.dataset.crit = weapon.crit || 0;
        option.dataset.element = weapon.element || "";
        option.dataset.type = weapon.type || "weapon";
        option.dataset.castTime = weapon.castTime || 0;
        option.dataset.ct = weapon.ct || 35;
        option.dataset.combo = weapon.combo || 0;

        // Determine if it can crit (Weapons usually can, unless specified otherwise)
        const canCritVal = (type === 'weapon') ? "true" : "false";
        option.dataset.canCrit = canCritVal;

        if (weapon.desc) option.dataset.desc = weapon.desc;
        if (weapon.aoe) option.dataset.aoe = weapon.aoe;
        if (weapon.range) option.dataset.range = weapon.range;
        if (weapon.unblockable) option.dataset.unblockable = weapon.unblockable;
        if (weapon.combo) option.dataset.combo = weapon.combo;

        weaponSelect.appendChild(option);
    });

    if (weaponSelect.options.length > 1) {
        weaponSelect.selectedIndex = 1;
    } else if (weaponSelect.options.length > 0) {
        weaponSelect.selectedIndex = 0;
    }

    // Update Ammo List
    try {
        updateAmmoList(category);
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
    if (weaponSelect.value !== 'custom') {
        weaponAttackInput.value = weaponSelect.value;

        // Update crit label if available
        if (weaponSelect.selectedIndex === -1 && weaponSelect.options.length > 0) weaponSelect.selectedIndex = 0;
        const selectedOption = weaponSelect.options[weaponSelect.selectedIndex];

        if (selectedOption) {
            const critChance = parseFloat(selectedOption.dataset.crit) || 0;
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

            const combo = parseInt(selectedOption.dataset.combo) || 0;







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


        document.getElementById('damage-label').textContent = "Dégâts par Coup";
        document.getElementById('dps-label').textContent = "DPS (Dégâts Par Seconde)";
        document.getElementById('dps-note').style.display = 'block';

        // Hide Technick Params for Custom
        technickParams.style.display = 'none';
        groupGameTime.style.display = 'none';
        groupSteps.style.display = 'none';
    }

    calculateDamage();
});

weaponCategory.addEventListener('change', () => {
    updateWeaponList();
    weaponSelect.dispatchEvent(new Event('change'));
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
        resist: document.getElementById('enemy-resist').value !== "" ? parseFloat(document.getElementById('enemy-resist').value) : 1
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
            inherentCritChance: 0,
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
        // Damage = Level * (0.5 * (Minutes % 10)^2)
        const factor = 0.5 * Math.pow(minutes % 10, 2);
        const dmg = lvl * factor;
        return {
            min: dmg,
            max: dmg,
            formula: `Niveau x (0.5 x (Minutes % 10)^2)`
        };
    },
    technickTraveller: (steps) => {
        // Steps % 1000
        const stepMod = steps % 1000;
        let multiplier = 1;
        if (stepMod >= 0 && stepMod <= 99) multiplier = 1;
        else if (stepMod >= 100 && stepMod <= 499) multiplier = 2;
        else if (stepMod >= 500 && stepMod <= 989) multiplier = 3;
        else if (stepMod >= 990 && stepMod <= 999) multiplier = 10;

        const dmg = stepMod * multiplier;
        return {
            min: dmg,
            max: dmg,
            formula: `(Pas % 1000) x Multiplicateur (${multiplier})`
        };
    },
    technickSouleater: (atk, enemyDef) => {
        // (Atk * 1.7) - Ignores Def
        const dmg = atk * 1.7;
        return {
            min: Math.max(1, dmg),
            max: Math.max(1, dmg),
            formula: `ATK x 1.7 (Ignore Def)`
        };
    },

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
        } else {
            result = { min: 0, max: 0, formula: "Non implémenté" };
        }
    } else if (['sword', 'greatsword', 'spear', 'crossbow', 'unarmed'].includes(weapon.category)) {
        result = DamageFormulas.meleeStr(weapon.atk, enemy.def, stats.str, stats.level);
    } else if (weapon.category === 'pole') {
        result = DamageFormulas.meleePole(weapon.atk, enemy.mdef, stats.str, stats.level);
    } else if (['mace', 'rod', 'staff'].includes(weapon.category)) {
        result = DamageFormulas.meleeMag(weapon.atk, enemy.def, stats.mag, stats.level);
    } else if (['axe', 'hammer', 'axe_hammer', 'handbomb'].includes(weapon.category)) {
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
    const comboCategories = ['unarmed', 'sword', 'greatsword', 'katana', 'ninja', 'spear', 'pole', 'rod', 'staff', 'axe_hammer', 'mace', 'dagger'];

    if (comboCategories.includes(weapon.category)) {
        if (stats.hasGenji) comboRate *= 1.8;
        if (stats.isCriticalHp) comboRate += 20;
        comboRate = Math.min(comboRate, 100);
    } else {
        comboRate = 0;
    }

    // Enforce Exclusivity: If weapon can combo (is in combo category), it cannot crit.
    if (comboCategories.includes(weapon.category)) {
        weapon.inherentCritChance = 0;
    }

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
        avgHits: avgHits,
        comboRate: comboRate,
        actionDamage: dpsAvgDmg * avgHits,
        critDamage: dpsAvgDmg * 2 // Approx x2 for display
    };
}

// --- Main Orchestrator ---
function calculateDamage() {
    const stats = getCharacterStats();
    const enemy = getEnemyStats();
    const weapon = getWeaponInfo();

    // 1. Calculate Base Damage
    const baseDmg = calculateBaseDamage(stats, enemy, weapon);

    // 2. Calculate Display Damage (Single Hit)
    const displayMin = baseDmg.min * baseDmg.multiplier;
    const displayMax = baseDmg.max * baseDmg.multiplier;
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
    // Dynamic Display: Combo vs Crit
    const labelChance = document.getElementById('label-chance-type');
    const valueChance = document.getElementById('dps-chance-value');
    const labelExtra = document.getElementById('label-extra-type');
    const valueExtra = document.getElementById('dps-extra-value');

    // Check if weapon is in a combo category
    const comboCategories = ['unarmed', 'sword', 'greatsword', 'katana', 'ninja', 'spear', 'pole', 'rod', 'staff', 'axe_hammer', 'mace', 'dagger'];
    const isComboWeapon = comboCategories.includes(weapon.category);

    if (isComboWeapon) {
        // Combo Mode
        labelChance.textContent = "Chance Combo:";
        valueChance.textContent = Math.floor(dpsMetrics.comboRate) + '%';

        labelExtra.textContent = "Moy. Coups:";
        valueExtra.textContent = dpsMetrics.avgHits.toFixed(2);
    } else {
        // Crit Mode (Default for others)
        labelChance.textContent = "Chance Critique:";
        valueChance.textContent = weapon.inherentCritChance + '%';

        labelExtra.textContent = "Dégâts Critique:";
        // Calculate Crit Damage (using x2 assumption for display)
        // We use the displayAvg * 2 for consistency with previous "Crit Damage" block
        const critDmg = Math.floor(displayAvg * 2);
        valueExtra.textContent = critDmg.toLocaleString();
    }

    document.getElementById('dmg-per-action').textContent = Math.floor(dpsMetrics.actionDamage).toLocaleString();

    // 5. Update Special Stats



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
    // Hide Technick params by default when switching types
    technickParams.style.display = 'none';
    groupGameTime.style.display = 'none';
    groupSteps.style.display = 'none';

    updateCategoryList();
    calculateDamage();
});

// Initial calculation
updateCategoryList(); // Initialize categories
calculateDamage();
