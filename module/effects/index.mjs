/**
 * Naruto RPG System - Effects Module Index
 * @author Kirlian Silvestre
 */

import { NarutoRpgEffect } from "./effect.mjs";
import { NarutoRpgEffectSheet } from "./effect-sheet.mjs";

export * from "./effect-types.mjs";
export * from "./formato.mjs";
export { NarutoRpgEffect, NarutoRpgEffectSheet };

const DocumentSheetConfig = foundry.applications.apps.DocumentSheetConfig;
const ActiveEffectConfig = foundry.applications.sheets.ActiveEffectConfig;

/**
 * Register effect-related configurations
 */
export function registerEffects() {
  CONFIG.ActiveEffect.documentClass = NarutoRpgEffect;

  DocumentSheetConfig.unregisterSheet(ActiveEffect, "core", ActiveEffectConfig);
  DocumentSheetConfig.registerSheet(ActiveEffect, "naruto-rpg-lab", NarutoRpgEffectSheet, {
    makeDefault: true,
    label: "NARUTO_RPG.SheetLabels.Effect",
  });
}
