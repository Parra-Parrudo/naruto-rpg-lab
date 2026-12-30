import {regras} from "../motor/motor.mjs";
/**
 * Naruto RPG System - Maneuver Calculator
 * Centralized service for calculating maneuver statistics (SSOT)
 * @author Kirlian Silvestre
 */

import { MANEUVER_STAT_TYPES } from "../effects/effect-types.mjs";
import { getEffectiveTraitValue, getEffectiveManeuverStat } from "./effect-helpers.mjs";

/**
 * Get character stats needed for maneuver calculations
 * @param {Actor} actor - The actor
 * @returns {object} Character stats object
 */
export function getCharacterStatsForManeuver(actor) {
  const findTraitValue = (sourceId) => {
    if (!sourceId) return 0;
    const item = actor.items.find(i => i.system.sourceId === sourceId);
    if (!item) return 0;
    const baseValue = item.system.value || 0;
    const effective = getEffectiveTraitValue(actor, sourceId, baseValue);
    return effective.value;
  };

  const techniques = actor.items.filter(i => i.type === "technique");
  const techniquesMap = {};
  for (const t of techniques) {
    const key = t.system.sourceId || t.name.toLowerCase();
    const baseValue = t.system.value || 0;
    const effective = getEffectiveTraitValue(actor, key, baseValue);
    techniquesMap[key] = {
      value: effective.value,
      isWeaponTechnique: t.system.isWeaponTechnique || false,
      isFirearmTechnique: t.system.isFirearmTechnique || false,
    };
  }

  return {
    findTraitValue,
    dexterity: findTraitValue("dexterity"),
    strength: findTraitValue("strength"),
    wits: findTraitValue("wits"),
    athletics: findTraitValue("athletics"),
    techniques: techniquesMap,
  };
}

/** Normaliza o modificador impresso: aceita o sinal tipografico do livro. */
export function normalizeModifier(modifier) {
  return String(modifier ?? "").trim().replace(/[\u2212\u2013]/g, "-").replace(/^([+-])\s+(?=\d)/, "$1");
}

/** Valor fixo do livro: "Nenhum" = 0, "Um" = 1, "Dois" = 2 (livro base, p. 37). Null = soma normal. */
export function fixedModifier(modifier) {
  const m = normalizeModifier(modifier).toLowerCase();
  if (/^nenhuma?\b/.test(m) || m === "\u2014") return 0;
  if (/^um\b/.test(m)) return 1;
  if (/^dois\b/.test(m)) return 2;
  return null;
}

/** Jutsus de Focus usam Raciocinio e Inteligencia (livro base, p. 55). */
export function defaultAttributes(category) {
  return category === "focus" ? { speed: "wits", damage: "intelligence" } : { speed: "dexterity", damage: "strength" };
}

/**
 * Calculate a modifier value from maneuver modifier string
 * @param {string} modifier - The modifier string (e.g., "+2", "-1", "x2")
 * @param {number} base - The base value
 * @returns {number}
 */
export function calculateModifierValue(modifier, base) {
  if (!modifier) return base;

  const modStr = normalizeModifier(modifier);

  if (modStr.startsWith("x") || modStr.startsWith("*")) {
    const multiplier = parseFloat(modStr.slice(1)) || 1;
    return Math.floor(base * multiplier);
  }

  const modValue = parseInt(modStr.replace(/^\+/, "")) || 0;
  return base + modValue;
}

/**
 * Format original modifier for display
 * @param {string} modifierStr - The original modifier string
 * @returns {string} Formatted string for display
 */
export function formatOriginalModifier(modifierStr) {
  if (!modifierStr || modifierStr === "") return "—";

  modifierStr = normalizeModifier(modifierStr);
  if (modifierStr.startsWith("+") || modifierStr.startsWith("-")) {
    return modifierStr;
  }

  const lowerMod = modifierStr.toLowerCase().trim();
  if (lowerMod === "nenhum" || lowerMod === "none") return "—";
  if (lowerMod === "um" || lowerMod === "one") return "1";
  if (lowerMod === "dois" || lowerMod === "two") return "2";

  const value = parseInt(modifierStr);
  if (!isNaN(value)) return modifierStr;

  return "*";
}

/**
 * Calculate maneuver statistics with all modifiers applied
 * This is the SSOT for maneuver stat calculations
 * @param {Actor} actor - The actor
 * @param {Item} maneuver - The maneuver item
 * @param {object} [options] - Optional parameters
 * @param {object} [options.characterStats] - Pre-calculated character stats (for performance)
 * @returns {ManeuverStats}
 */
export function calculateManeuverStats(actor, maneuver, options = {}) {
  const characterStats = options.characterStats || getCharacterStatsForManeuver(actor);
  const { findTraitValue } = characterStats;

  const category = maneuver.system.category || "";
  const categoryKey = category.toLowerCase();

  const src = maneuver.system.origemDano;
  const id = maneuver.system.sourceId || maneuver.id;
  const pilot = regras[id];
  const manual = !src || src.tipo === "narrador";
  const effectiveTechniqueKey = src?.tecnica || maneuver.system.damageTraitOverride || categoryKey;
  const techniqueData = characterStats.techniques[effectiveTechniqueKey] || {
    value: 0,
    isWeaponTechnique: false,
    isFirearmTechnique: false,
  };
  const techniqueValue = techniqueData.value;
  const isWeaponTechnique = techniqueData.isWeaponTechnique || techniqueData.isFirearmTechnique;
  const isFirearmTechnique = techniqueData.isFirearmTechnique;

  const weapons = actor.items.filter(i => i.type === "weapon");
  const equippedWeapons = isWeaponTechnique
    ? weapons.filter(w => w.system.isEquipped && serveNaTecnica(w, effectiveTechniqueKey))
    : [];

  const singleEquippedWeapon = equippedWeapons.length === 1 ? equippedWeapons[0] : null;
  const parseWeaponMod = (val) => parseInt(normalizeModifier(val || "0").replace(/^\+/, "")) || 0;
  const weaponSpeedMod = singleEquippedWeapon ? parseWeaponMod(singleEquippedWeapon.system.speed) : 0;
  const weaponDamageMod = singleEquippedWeapon ? parseWeaponMod(singleEquippedWeapon.system.damage) : 0;
  const weaponMovementMod = singleEquippedWeapon ? parseWeaponMod(singleEquippedWeapon.system.movement) : 0;

  let speedBase;
  if (maneuver.system.speedTraitOverride) {
    speedBase = findTraitValue(maneuver.system.speedTraitOverride);
  } else if (isFirearmTechnique) {
    speedBase = characterStats.wits;
  } else {
    speedBase = findTraitValue(defaultAttributes(categoryKey).speed);
  }
  const baseSpeed = calculateModifierValue(maneuver.system.speedModifier, speedBase + weaponSpeedMod);

  // A categoria não determina a origem do dano.
  const noDamage = src?.tipo === "nenhum";
  const baseDamage = manual || pilot ? 0 : src.tipo === "soma"
    ? (isFirearmTechnique ? 0 : findTraitValue(src.atributo)) + techniqueValue + weaponDamageMod + src.mod
    : src.valor ?? 0;

  let movementBase;
  if (maneuver.system.movementTraitOverride) {
    movementBase = findTraitValue(maneuver.system.movementTraitOverride);
  } else if (isFirearmTechnique) {
    movementBase = 0;
  } else {
    movementBase = characterStats.athletics;
  }
  const fixedMovement = fixedModifier(maneuver.system.movementModifier);
  const baseMovement = fixedMovement ?? calculateModifierValue(maneuver.system.movementModifier, movementBase + weaponMovementMod);

  const speedEffective = getEffectiveManeuverStat(actor, maneuver, MANEUVER_STAT_TYPES.SPEED, baseSpeed);
  const damageEffective = getEffectiveManeuverStat(actor, maneuver, MANEUVER_STAT_TYPES.DAMAGE, baseDamage);
  const movementEffective = getEffectiveManeuverStat(actor, maneuver, MANEUVER_STAT_TYPES.MOVEMENT, baseMovement);

  return {
    id: maneuver.id,
    name: maneuver.name,
    img: maneuver.img,
    sort: maneuver.sort ?? 0,
    category: category,
    system: maneuver.system,

    calculatedSpeed: pilot && (pilot.desgaste||pilot.usaBasica) ? "Variante" : speedEffective.value,
    calculatedDamage: manual ? "Narrador" : pilot ? (pilot.passiva ? "—" : "Ver carta") : src?.tipo==="pontos" ? src.valor : noDamage ? 0 : damageEffective.value,
    noDamage,
    calculatedMovement: fixedMovement ?? movementEffective.value,

    baseSpeed: baseSpeed,
    baseDamage: baseDamage,
    baseMovement: baseMovement,

    originalSpeedModifier: maneuver.system.speedModifier,
    originalDamageModifier: maneuver.system.damageModifier,
    originalMovementModifier: maneuver.system.movementModifier,

    originalSpeed: formatOriginalModifier(maneuver.system.speedModifier),
    originalDamage: formatOriginalModifier(maneuver.system.damageModifier),
    originalMovement: formatOriginalModifier(maneuver.system.movementModifier),

    speedModifiers: speedEffective.modifiers,
    damageModifiers: damageEffective.modifiers,
    movementModifiers: movementEffective.modifiers,

    hasSpeedModifiers: speedEffective.hasModifiers,
    hasDamageModifiers: damageEffective.hasModifiers,
    hasMovementModifiers: movementEffective.hasModifiers,
    hasAnyModifiers: speedEffective.hasModifiers || damageEffective.hasModifiers || movementEffective.hasModifiers,

    chiCost: maneuver.system.chiCost || 0,
    willpowerCost: maneuver.system.willpowerCost || 0,
    notes: maneuver.system.notes || "",
    ruleSummary: maneuver.system.ruleSummary || "",

    isWeaponTechnique,
    isFirearmTechnique,

    equippedWeapons: equippedWeapons.map(w => ({
      id: w.id,
      name: w.name,
      damageMod: parseWeaponMod(w.system.damage),
      speedMod: parseWeaponMod(w.system.speed),
      movementMod: parseWeaponMod(w.system.movement),
    })),
  };
}

/**
 * Prepare all maneuvers for an actor with calculated stats
 * @param {Actor} actor - The actor
 * @param {object} [options] - Optional parameters
 * @param {boolean} [options.sortBySpeed] - Sort by calculated speed (default: true)
 * @returns {Array<ManeuverStats>}
 */
export function prepareActorManeuvers(actor, options = {}) {
  const { sortBySpeed = true } = options;

  const maneuvers = actor.items.filter(item => item.type === "specialManeuver");
  const characterStats = getCharacterStatsForManeuver(actor);

  const prepared = maneuvers.map(maneuver =>
    calculateManeuverStats(actor, maneuver, { characterStats })
  );

  if (sortBySpeed) {
    prepared.sort((a, b) => a.calculatedSpeed - b.calculatedSpeed);
  }

  return prepared;
}

/**
 * Group maneuvers by category/technique
 * @param {Array<ManeuverStats>} maneuvers - Array of prepared maneuvers
 * @returns {object} Object with category keys and maneuver arrays
 */
export function groupManeuversByCategory(maneuvers) {
  const grouped = {};

  for (const maneuver of maneuvers) {
    const category = maneuver.category || "other";
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(maneuver);
  }

  return grouped;
}

/**
 * Prepare roll data for a maneuver
 * This is the SSOT for preparing maneuver roll dialog data
 * @param {Actor} actor - The actor performing the maneuver
 * @param {Item} maneuver - The maneuver item
 * @returns {object|null} Null for maneuvers without a damage roll
 */
export function prepareManeuverRollData(actor, maneuver) {
  const category = maneuver.system.category || "";
  const categoryKey = category.toLowerCase();

  const src = maneuver.system.origemDano;
  if (!src || regras[maneuver.system.sourceId || maneuver.id] || !["soma","dados"].includes(src.tipo)) return null;
  const fixedDice = src.tipo==="dados" ? src.valor : null;
  if (fixedDice === 0 || /^um\b/i.test(normalizeModifier(maneuver.system.damageModifier))) return null;
  const techniqueKey = src.tecnica || maneuver.system.damageTraitOverride || categoryKey;
  let damageItem = null;
  let techniqueItem = null;

  for (const item of actor.items) {
    if (item.type === "attribute") {
      const sourceId = item.system.sourceId || "";
      if (sourceId === (src.atributo || maneuver.system.damageAttributeOverride)) {
        damageItem = item;
      }
    }
    if (item.type === "technique") {
      const sourceId = item.system.sourceId || "";
      if (sourceId === techniqueKey) {
        techniqueItem = item;
      }
    }
  }

  const isWeaponTechnique = techniqueItem?.system.isWeaponTechnique || techniqueItem?.system.isFirearmTechnique || false;
  // Golpe com arma tambem soma Forca (Basico pp. 85 e 105; Expansao, Kenjutsu). So arma de fogo dispensa.
  const attributeItem = techniqueItem?.system.isFirearmTechnique || fixedDice !== null ? null : damageItem;

  // Bônus de dano dos efeitos ativos: a carta já mostrava, a rolagem não somava.
  const st = calculateManeuverStats(actor, maneuver);
  const bonusEfeitos = st.calculatedDamage - st.baseDamage;

  const equippedWeapons = [];
  if (isWeaponTechnique) {
    for (const item of actor.items) {
      if (item.type === "weapon" && item.system.isEquipped && serveNaTecnica(item, categoryKey)) {
        const damageStr = normalizeModifier(item.system.damage || "0");
        const damageMod = parseInt(damageStr.replace(/^\+/, "")) || 0;
        equippedWeapons.push({
          id: item.id,
          name: item.name + (item.flags?.["naruto-rpg-lab"]?.veneno55?.cargas > 0 && item.flags["naruto-rpg-lab"].veneno55.c === game.combat?.id ? ` (veneno: ${item.flags["naruto-rpg-lab"].veneno55.cargas})` : ""),
          damageMod,
          selected: false,
        });
      }
    }
    if (equippedWeapons.length === 1) {
      equippedWeapons[0].selected = true;
    }
  }

  let targetSoak = null;
  let targetName = null;
  const firstTarget = game.user.targets.first();
  if (firstTarget?.actor) {
    const targetActor = firstTarget.actor;
    targetSoak = targetActor.getEffectiveSoak?.() ?? targetActor.system.combat?.soak ?? 0;
    targetName = targetActor.name;
  }

  return {
    selectedTraitId: attributeItem?.id,
    selectedTraitType: "attribute",
    preSelectedSecondTrait: fixedDice === null ? techniqueItem?.id : undefined,
    maneuverName: maneuver.name,
    maneuverDamageModifier: (src.tipo==="soma" ? src.mod : src.valor) + bonusEfeitos,
    equippedWeapons,
    targetSoak,
    targetName,
    rollTitle: maneuver.name,
    isDamageRoll: true,
    arremesso: categoryKey === "arremesso",
  };
}

/**
 * A arma serve nesta técnica? Kunai e parecidas servem em Armas Brancas e em Arremesso
 * (livro básico, p. 104). Sem unidades, não dá para arremessar.
 */
export function serveNaTecnica(weapon, key) {
  const w = weapon.system;
  if ((w.quantity ?? 1) <= 0) return false;
  return (w.techniqueId || "").toLowerCase() === key ||
    (key === "arremesso" && /usada com a Técnica Arremesso/i.test(w.description || ""));
}

/** Arma arremessada sai do inventário: 1 unidade de cada arma marcada na rolagem. O arco fica. */
export async function gastarArremesso(actor, options, rollData) {
  const gastos = [];
  if (!options?.arremesso) return gastos;
  for (const id of rollData?.weaponIds ?? []) {
    const arma = actor.items.get(id);
    if (!arma) continue;
    if (arma.system.sourceId === "w_arco_e_flecha") {
      const flecha=Array.from(actor.items).find(i=>i.type==='equipment'&&i.system.sourceId==='eq_flechas_especiais'&&i.system.quantity>0)
      if(flecha){gastos.push([flecha.id,flecha.system.quantity,flecha.system.quantity-1]);await flecha.update({'system.quantity':flecha.system.quantity-1})}
      else ui.notifications.warn('Se usou flecha especial, desconte a unidade na ficha.')
      continue
    }
    const resta = Math.max(0, (arma.system.quantity ?? 1) - 1);
    gastos.push([id, arma.system.quantity ?? 1, resta]);
    await arma.update({ "system.quantity": resta });
    ui.notifications.info(`${arma.name}: usou 1, restam ${resta}.`);
  }
  return gastos;
}

/**
 * Check if actor can afford a maneuver's costs
 * @param {Actor} actor - The actor
 * @param {Item|ManeuverStats} maneuver - The maneuver item or stats
 * @returns {boolean}
 */
export function canAffordManeuver(actor, maneuver) {
  const piloto = regras[maneuver.system?.sourceId];
  if(piloto)return !piloto.passiva;
  const chiCost = maneuver.chiCost ?? maneuver.system?.chiCost ?? 0;
  const willpowerCost = maneuver.willpowerCost ?? maneuver.system?.willpowerCost ?? 0;

  const currentChi = actor.system.resources?.chi?.value ?? 0;
  const currentWillpower = actor.system.resources?.willpower?.value ?? 0;

  return currentChi >= chiCost && currentWillpower >= willpowerCost;
}
