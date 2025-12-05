/**
 * FF12 Damage Calculator - Refactored
 * Modular Structure: Constants, State, Formulas, Calculator, UI, App
 */

// --- 1. Constants & Configuration ---
const CONSTANTS = {
    COMBO_CATEGORIES: ['unarmed', 'sword', 'greatsword', 'katana', 'ninja', 'spear', 'pole', 'rod', 'staff', 'axe_hammer', 'mace', 'dagger'],
    ANIMATION_TIMES: {
        MELEE: 1.2,
        RANGED: 1.6, // Bow, Crossbow, Gun, Handbomb
        FAST: 1.0,   // Dagger, Ninja
        DEFAULT_CAST: 2.0
    },
    RANGED_CATEGORIES: ['bow', 'crossbow', 'gun', 'handbomb'],
    FAST_CATEGORIES: ['dagger', 'ninja'],
    MAGICK_TECHNICK_CATEGORIES: ['magick', 'technick']
};

// --- 2. State Management ---
const GameState = {
    data: {
        weapons: {},
        ammo: {},
        magick: [],
        technicks: [],
        categories: {}
    },

    async loadData() {
        try {
            const [weaponsRes, ammoRes, magicRes, technicksRes, categoriesRes] = await Promise.all([
                fetch('data/weapons.json'),
                fetch('data/ammo.json'),
                fetch('data/magic.json'),
                fetch('data/technicks.json'),
                fetch('data/categories.json')
            ]);

            this.data.weapons = await weaponsRes.json();
            this.data.ammo = await ammoRes.json();
            const magickData = await magicRes.json();
            const technickData = await technicksRes.json();
            this.data.categories = await categoriesRes.json();

            // Process Magick Data into weaponData categories
            magickData.forEach(spell => {
                const catKey = `magick-${spell.category}`;
                if (!this.data.weapons[catKey]) {
                    this.data.weapons[catKey] = [];
                }
                this.data.weapons[catKey].push(spell);
            });

            // Process Technick Data
            this.data.weapons['technick'] = technickData;

            return true;
        } catch (error) {
            console.error("Failed to load game data:", error);
            return false;
        }
    }
};

// --- 3. Damage Formulas ---
const DamageFormulas = {
    magickDmg: (pow, mdef, mag, lvl) => {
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
        const minAtk = (atk * 1);
        const maxAtk = (atk * 1.125);
        return {
            min: minAtk * minAtk,
            max: maxAtk * maxAtk,
            formula: "[ATK x ALÉATOIRE(1~1.125)]^2 (Ignore la Défense)"
        };
    },
    technickHorology: (lvl, minutes) => {
        const factor = 0.5 * Math.pow(minutes % 10, 2);
        const dmg = lvl * factor;
        return {
            min: dmg,
            max: dmg,
            formula: `Niveau x (0.5 x (Minutes % 10)^2)`
        };
    },
    technickTraveller: (steps) => {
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
        const dmg = atk * 1.7;
        return {
            min: Math.max(1, dmg),
            max: Math.max(1, dmg),
            formula: `ATK x 1.7 (Ignore Def)`
        };
    }
};

// --- 4. Calculator Module ---
const Calculator = {
    calculateBaseDamage(stats, enemy, weapon) {
        let result = { min: 0, max: 0, formula: "" };

        // Select Formula
        if (weapon.category === 'magick') {
            if (weapon.type === 'heal') {
                result = DamageFormulas.magickHeal(weapon.atk, stats.mag, stats.level);
            } else {
                result = DamageFormulas.magickDmg(weapon.atk, enemy.mdef, stats.mag, stats.level);
            }
        } else if (weapon.category === 'technick') {
            if (weapon.type === 'fixed') result = DamageFormulas.fixedDmg(weapon.atk);
            else if (weapon.type === 'horology') result = DamageFormulas.technickHorology(stats.level, stats.gameTimeMin);
            else if (weapon.type === 'traveller') result = DamageFormulas.technickTraveller(stats.totalSteps);
            else if (weapon.type === 'souleater') result = DamageFormulas.technickSouleater(weapon.atk, enemy.def);
            else result = { min: 0, max: 0, formula: "Non implémenté" };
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
            if (stats.isFullHp) multiplier *= 1.2; // Serenity
            if (stats.isCriticalHp) multiplier *= 2.0; // Spellbreaker
            if (stats.isBravery) multiplier *= 1.3; // Faith
        } else {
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

        // PS2 Damage Cap: 9999
        // We apply the multiplier first, then clamp.
        const finalMin = Math.min(9999, result.min * multiplier);
        const finalMax = Math.min(9999, result.max * multiplier);
        const finalAvg = (finalMin + finalMax) / 2;

        return {
            min: result.min, // Return raw base for debug if needed, but we use clamped for display
            max: result.max,
            avg: result.avg, // Raw avg
            multiplier: multiplier,
            finalMin: finalMin,
            finalMax: finalMax,
            finalAvg: finalAvg,
            formula: result.formula
        };
    },

    calculateDPSMetrics(baseDmg, weapon, stats) {
        // 1. Charge Time
        let chargeTime = (weapon.ct / (stats.spd / 10 + 10)) * 3;

        // Swiftness
        if (stats.swiftness === 1) chargeTime *= 0.9;
        if (stats.swiftness === 2) chargeTime *= 0.8;
        if (stats.swiftness === 3) chargeTime *= 0.7;

        // Haste & Berserk
        if (stats.isHaste) chargeTime *= 0.66;
        if (stats.isBerserk) chargeTime *= 0.5;

        // 2. Animation Time
        let animationTime = CONSTANTS.ANIMATION_TIMES.MELEE;
        if (CONSTANTS.RANGED_CATEGORIES.includes(weapon.category)) {
            animationTime = CONSTANTS.ANIMATION_TIMES.RANGED;
        } else if (CONSTANTS.FAST_CATEGORIES.includes(weapon.category)) {
            animationTime = CONSTANTS.ANIMATION_TIMES.FAST;
        } else if (CONSTANTS.MAGICK_TECHNICK_CATEGORIES.includes(weapon.category)) {
            animationTime = weapon.castTime || CONSTANTS.ANIMATION_TIMES.DEFAULT_CAST;
        }

        const cycleTime = chargeTime + animationTime;

        // 3. Combo Rate
        let comboRate = weapon.combo;
        const isComboCategory = CONSTANTS.COMBO_CATEGORIES.includes(weapon.category);

        if (isComboCategory) {
            if (stats.hasGenji) comboRate *= 1.8;
            if (stats.isCriticalHp) comboRate += 20;
            comboRate = Math.min(comboRate, 100);
        } else {
            comboRate = 0;
        }

        // Enforce Exclusivity: If weapon can combo, it cannot crit.
        if (isComboCategory) {
            weapon.inherentCritChance = 0;
        }

        // 4. Average Hits
        let avgHits = 1;
        if (comboRate > 0) {
            avgHits += (comboRate / 100) * 1.8;
        }

        // 5. DPS
        // Use the capped average damage for DPS calculation
        const dpsMultiplier = 1 + (weapon.inherentCritChance / 100); // Crit multiplier on top of base
        // Note: Crit damage is also capped at 9999 in PS2? 
        // Yes, single hits are capped. So if a crit would exceed 9999, it's still 9999.
        // But here we are calculating average.
        // If base avg is already 9999, crit doesn't add much unless it bypasses cap (which it doesn't in PS2 usually).
        // For simplicity, let's apply crit to the capped average, but clamp the result again?
        // Actually, crit is a separate hit or a modifier? In FF12, crit is just a damage multiplier (x2) or a separate mechanic?
        // In FF12, "Critical Hit" for weapons (bows etc) is just a chance to deal x2 damage.
        // If that x2 damage exceeds 9999, it is capped at 9999.

        let dpsAvgDmg = baseDmg.finalAvg;

        // If weapon can crit
        if (weapon.inherentCritChance > 0) {
            // Weighted average: (1 - crit%) * Normal + crit% * Crit
            // Normal is finalAvg.
            // Crit is Math.min(9999, finalAvg * 2) roughly (using avg for simplicity)
            const normalDmg = baseDmg.finalAvg;
            const critDmg = Math.min(9999, baseDmg.finalAvg * 2); // Cap crit damage too
            dpsAvgDmg = (normalDmg * (1 - weapon.inherentCritChance / 100)) + (critDmg * (weapon.inherentCritChance / 100));
        }

        const dps = (dpsAvgDmg * avgHits) / cycleTime;

        return {
            dps: dps,
            chargeTime: chargeTime,
            cycleTime: cycleTime,
            avgHits: avgHits,
            comboRate: comboRate,
            actionDamage: dpsAvgDmg * avgHits,
            critDamage: Math.min(9999, baseDmg.finalAvg * 2), // Cap display crit
            isComboWeapon: isComboCategory
        };
    }
};

// --- 5. UI Manager ---
const UIManager = {
    elements: {},

    init() {
        // Cache DOM elements
        this.elements = {
            weaponSelect: document.getElementById('weapon-select'),
            weaponCategory: document.getElementById('weapon-category'),
            itemType: document.getElementById('item-type'),
            ammoSelect: document.getElementById('ammo-select'),
            ammoGroup: document.getElementById('ammo-group'),
            weaponAttackInput: document.getElementById('weapon-attack'),
            technickParams: document.getElementById('technick-params'),
            groupGameTime: document.getElementById('group-gametime'),
            groupSteps: document.getElementById('group-steps'),
            descBox: document.getElementById('category-description'),
            detailsBox: document.getElementById('category-details'),

            // Output Elements
            dmgMin: document.getElementById('dmg-min'),
            dmgMax: document.getElementById('dmg-max'),
            dmgAvg: document.getElementById('dmg-avg'),
            formulaText: document.getElementById('formula-text'),
            dpsValue: document.getElementById('dps-value'),
            chargeTime: document.getElementById('charge-time'),
            cycleTime: document.getElementById('cycle-time'),
            avgHits: document.getElementById('avg-hits'),
            dpsChanceValue: document.getElementById('dps-chance-value'),
            dpsExtraValue: document.getElementById('dps-extra-value'),
            dmgPerAction: document.getElementById('dmg-per-action'),

            // Labels
            labelChance: document.getElementById('label-chance-type'),
            labelExtra: document.getElementById('label-extra-type'),
            damageLabel: document.getElementById('damage-label'),
            dpsLabel: document.getElementById('dps-label'),
            dpsNote: document.getElementById('dps-note'),

            // Inputs
            inputs: document.querySelectorAll('input, select')
        };

        this.bindEvents();
    },

    bindEvents() {
        // Main Input Listeners
        this.elements.inputs.forEach(input => {
            input.addEventListener('input', () => App.calculate());
            input.addEventListener('change', () => App.calculate());
        });

        // Specific Listeners
        this.elements.itemType.addEventListener('change', () => {
            this.toggleTechnickParams(false);
            this.updateCategoryList();
            App.calculate();
        });

        this.elements.weaponCategory.addEventListener('change', () => {
            this.updateWeaponList();
            this.elements.weaponSelect.dispatchEvent(new Event('change'));
        });

        this.elements.weaponSelect.addEventListener('change', () => {
            this.handleWeaponSelection();
            App.calculate();
        });

        this.elements.ammoSelect.addEventListener('change', () => App.calculate());
    },

    updateCategoryList() {
        const type = this.elements.itemType.value;
        this.elements.weaponCategory.innerHTML = '';

        const categories = GameState.data.categories;

        Object.keys(categories).forEach(key => {
            let shouldAdd = false;
            if (type === 'weapon' && key !== 'technick' && !key.startsWith('magick-')) shouldAdd = true;
            else if (type === 'magick' && key.startsWith('magick-')) shouldAdd = true;
            else if (type === 'technick' && key === 'technick') shouldAdd = true;

            if (shouldAdd) {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = categories[key].name;
                this.elements.weaponCategory.appendChild(option);
            }
        });

        this.updateWeaponList();
        this.elements.weaponSelect.dispatchEvent(new Event('change'));
    },

    updateWeaponList() {
        const category = this.elements.weaponCategory.value;
        const type = this.elements.itemType.value;
        const categoryData = GameState.data.categories[category];

        // Update Description & Details
        this.updateCategoryInfo(categoryData);

        // Populate Weapons
        this.elements.weaponSelect.innerHTML = '';

        if (type === 'weapon') {
            const customOption = document.createElement('option');
            customOption.value = "custom";
            customOption.textContent = "Arme Personnalisée";
            this.elements.weaponSelect.appendChild(customOption);
        }

        let weapons = GameState.data.weapons[category] || [];
        weapons.sort((a, b) => a.attack - b.attack);

        weapons.forEach(weapon => {
            const option = document.createElement('option');
            option.value = weapon.attack;
            option.textContent = `${weapon.name} (Pow: ${weapon.attack}${weapon.element ? ', ' + weapon.element : ''})`;

            // Store data in dataset
            option.dataset.crit = weapon.crit || 0;
            option.dataset.element = weapon.element || "";
            option.dataset.type = weapon.type || "weapon";
            option.dataset.castTime = weapon.castTime || 0;
            option.dataset.ct = weapon.ct || 35;
            option.dataset.combo = weapon.combo || 0;
            option.dataset.canCrit = (type === 'weapon') ? "true" : "false";

            if (weapon.desc) option.dataset.desc = weapon.desc;
            if (weapon.aoe) option.dataset.aoe = weapon.aoe;
            if (weapon.range) option.dataset.range = weapon.range;
            if (weapon.unblockable) option.dataset.unblockable = weapon.unblockable;

            this.elements.weaponSelect.appendChild(option);
        });

        // Auto-select first real option
        if (this.elements.weaponSelect.options.length > 1) {
            this.elements.weaponSelect.selectedIndex = 1;
        } else if (this.elements.weaponSelect.options.length > 0) {
            this.elements.weaponSelect.selectedIndex = 0;
        }

        this.updateAmmoList(category);

        setTimeout(() => {
            this.elements.weaponSelect.dispatchEvent(new Event('change'));
        }, 0);
    },

    updateCategoryInfo(categoryData) {
        if (categoryData && categoryData.description) {
            this.elements.descBox.textContent = categoryData.description;
            this.elements.descBox.style.display = 'block';
        } else {
            this.elements.descBox.style.display = 'none';
        }

        if (categoryData && categoryData.details) {
            const d = categoryData.details;
            this.elements.detailsBox.innerHTML = `
                <div class="category-detail-item"><span class="label">Attribut</span><span class="value">${d.attr}</span></div>
                <div class="category-detail-item"><span class="label">Portée</span><span class="value">${d.range}</span></div>
                <div class="category-detail-item"><span class="label">Recul</span><span class="value">${d.knockback}</span></div>
                <div class="category-detail-item"><span class="label">Type</span><span class="value">${d.type}</span></div>
            `;
            this.elements.detailsBox.style.display = 'grid';
        } else {
            this.elements.detailsBox.style.display = 'none';
        }
    },

    updateAmmoList(weaponType) {
        this.elements.ammoSelect.innerHTML = '<option value="0">Aucune</option>';
        const ammoList = GameState.data.ammo[weaponType];

        if (ammoList) {
            this.elements.ammoGroup.style.display = 'block';
            ammoList.forEach(ammo => {
                const option = document.createElement('option');
                option.value = ammo.attack;
                option.textContent = `${ammo.name} (+${ammo.attack})`;
                this.elements.ammoSelect.appendChild(option);
            });
        } else {
            this.elements.ammoGroup.style.display = 'none';
        }
    },

    handleWeaponSelection() {
        const select = this.elements.weaponSelect;
        if (select.value !== 'custom') {
            this.elements.weaponAttackInput.value = select.value;

            if (select.selectedIndex === -1 && select.options.length > 0) select.selectedIndex = 0;
            const selectedOption = select.options[select.selectedIndex];

            if (selectedOption) {
                const type = selectedOption.dataset.type;
                this.toggleTechnickParams(false);

                if (type === 'horology') {
                    this.elements.technickParams.style.display = 'block';
                    this.elements.groupGameTime.style.display = 'block';
                } else if (type === 'traveller') {
                    this.elements.technickParams.style.display = 'block';
                    this.elements.groupSteps.style.display = 'block';
                }

                if (type === 'heal') {
                    this.elements.damageLabel.textContent = "Soin";
                    this.elements.dpsLabel.textContent = "Soin par seconde";
                    this.elements.dpsNote.style.display = 'none';
                } else {
                    this.elements.damageLabel.textContent = "Dégâts par Coup";
                    this.elements.dpsLabel.textContent = "DPS (Dégâts Par Seconde)";
                    this.elements.dpsNote.style.display = 'block';
                }
            }
        } else {
            // Custom
            this.elements.damageLabel.textContent = "Dégâts par Coup";
            this.elements.dpsLabel.textContent = "DPS (Dégâts Par Seconde)";
            this.elements.dpsNote.style.display = 'block';
            this.toggleTechnickParams(false);
        }
    },

    toggleTechnickParams(show) {
        const display = show ? 'block' : 'none';
        this.elements.technickParams.style.display = display;
        this.elements.groupGameTime.style.display = display;
        this.elements.groupSteps.style.display = display;
    },

    updateDisplay(baseDmg, dpsMetrics, weapon) {
        // Display Damage (Capped)
        const displayMin = baseDmg.finalMin;
        const displayMax = baseDmg.finalMax;
        const displayAvg = baseDmg.finalAvg;

        this.elements.dmgMin.textContent = Math.floor(displayMin).toLocaleString();
        this.elements.dmgMax.textContent = Math.floor(displayMax).toLocaleString();
        this.elements.dmgAvg.textContent = Math.floor(displayAvg).toLocaleString();
        this.elements.formulaText.textContent = baseDmg.formula;

        // DPS Metrics
        this.elements.dpsValue.textContent = Math.floor(dpsMetrics.dps).toLocaleString();
        this.elements.chargeTime.textContent = dpsMetrics.chargeTime.toFixed(2) + 's';
        this.elements.cycleTime.textContent = dpsMetrics.cycleTime.toFixed(2) + 's';
        this.elements.dmgPerAction.textContent = Math.floor(dpsMetrics.actionDamage).toLocaleString();

        // Dynamic Combo/Crit Display
        if (dpsMetrics.isComboWeapon) {
            this.elements.labelChance.textContent = "Chance Combo:";
            this.elements.dpsChanceValue.textContent = Math.floor(dpsMetrics.comboRate) + '%';
            this.elements.labelExtra.textContent = "Moy. Coups:";
            this.elements.dpsExtraValue.textContent = dpsMetrics.avgHits.toFixed(2);
        } else {
            this.elements.labelChance.textContent = "Chance Critique:";
            this.elements.dpsChanceValue.textContent = weapon.inherentCritChance + '%';
            this.elements.labelExtra.textContent = "Dégâts Critique:";
            const critDmg = dpsMetrics.critDamage;
            this.elements.dpsExtraValue.textContent = Math.floor(critDmg).toLocaleString();
        }
    },

    getInputValues() {
        return {
            character: {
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
            },
            enemy: {
                def: parseInt(document.getElementById('enemy-def').value) || 0,
                mdef: parseInt(document.getElementById('enemy-mdef').value) || 0,
                resist: document.getElementById('enemy-resist').value !== "" ? parseFloat(document.getElementById('enemy-resist').value) : 1
            },
            weapon: this.getWeaponInfo()
        };
    },

    getWeaponInfo() {
        let category = this.elements.weaponCategory.value;
        if (category.startsWith('magick-')) category = 'magick';

        const baseAtk = parseInt(this.elements.weaponAttackInput.value) || 0;
        const ammoAtk = parseInt(this.elements.ammoSelect.value) || 0;
        const atk = baseAtk + ammoAtk;

        const selectedOption = this.elements.weaponSelect.options[this.elements.weaponSelect.selectedIndex];
        let inherentCritChance = parseFloat(selectedOption?.dataset.crit) || 0;
        const element = selectedOption?.dataset.element || null;
        const type = selectedOption?.dataset.type || "weapon";
        const canCrit = selectedOption?.dataset.canCrit === "true";
        const castTime = parseFloat(selectedOption?.dataset.castTime) || 0;
        const ct = parseInt(selectedOption?.dataset.ct) || 35;
        const combo = parseInt(selectedOption?.dataset.combo) || 0;

        if (!canCrit) inherentCritChance = 0;

        // Unarmed Logic
        if (category === 'unarmed') {
            const level = parseInt(document.getElementById('level').value) || 1;
            const str = parseInt(document.getElementById('strength').value) || 1;
            const isBrawler = document.getElementById('brawler').checked;

            let unarmedAtk = 11;
            if (isBrawler) unarmedAtk = (level + str) / 2;

            return {
                category,
                atk: unarmedAtk,
                inherentCritChance: 0, // Enforced 0 for exclusivity
                ct: 25,
                combo: 0, // Handled in DPS logic
                element: null,
                type: "weapon",
                canCrit: true,
                castTime: 0
            };
        }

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
};

// --- 6. Main App Controller ---
const App = {
    async init() {
        UIManager.init();

        // Register Service Worker
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('./sw.js');
                console.log('Service Worker registered with scope:', registration.scope);
            } catch (error) {
                console.error('Service Worker registration failed:', error);
            }
        }

        const loaded = await GameState.loadData();
        if (loaded) {
            UIManager.updateCategoryList();
            this.calculate();
        }
    },

    calculate() {
        const inputs = UIManager.getInputValues();
        const baseDmg = Calculator.calculateBaseDamage(inputs.character, inputs.enemy, inputs.weapon);
        const dpsMetrics = Calculator.calculateDPSMetrics(baseDmg, inputs.weapon, inputs.character);
        UIManager.updateDisplay(baseDmg, dpsMetrics, inputs.weapon);
    }
};

// Start App
document.addEventListener('DOMContentLoaded', () => App.init());
