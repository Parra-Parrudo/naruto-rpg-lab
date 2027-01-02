/**
 * Naruto RPG Active Effect Document
 * @author Kirlian Silvestre
 * @extends {ActiveEffect}
 */

import { parseEffectKey, EFFECT_TARGET_TYPES } from "./effect-types.mjs";
import { mudancas } from "./formato.mjs";

export class NarutoRpgEffect extends ActiveEffect {
  /**
   * Get the item that originated this effect (if any)
   * @type {Item|undefined}
   */
  get originItem() {
    // No 14, o efeito transferido continua dentro do item
    if (this.parent instanceof Item) return this.parent;
    if (!(this.parent instanceof Actor)) return undefined;
    const id = /\.Item\.([^.]+)/.exec(this.origin ?? "")?.[1];
    return id ? this.parent.items.get(id) : undefined;
  }

  /** As chaves "sf." são calculadas pelo sistema (effect-helpers.mjs), não pelo núcleo do Foundry. */
  shouldApplyChange(change, options) {
    if (change?.key?.startsWith?.("sf.")) return false;
    return super.shouldApplyChange?.(change, options) ?? true;
  }

  /**
   * Collect all roll modifiers from this effect
   * @returns {Array<{name: string, value: number, traitSourceId: string|null}>}
   */
  getRollModifiers() {
    if (this.disabled) return [];

    const modifiers = [];

    for (const change of mudancas(this)) {
      const parsed = parseEffectKey(change.key);
      if (!parsed) continue;

      const value = parseInt(change.value) || 0;
      if (value === 0) continue;

      if (parsed.type === EFFECT_TARGET_TYPES.ROLL_ALL) {
        modifiers.push({
          name: this.name,
          value: value,
          traitSourceId: null,
          isGlobal: true,
        });
      } else if (parsed.type === EFFECT_TARGET_TYPES.ROLL_TRAIT) {
        modifiers.push({
          name: this.name,
          value: value,
          traitSourceId: parsed.targetId,
          isGlobal: false,
        });
      }
    }

    return modifiers;
  }

  /**
   * Collect all trait modifiers from this effect
   * @returns {Array<{traitSourceId: string, value: number, mode: string}>}
   */
  getTraitModifiers() {
    if (this.disabled) return [];

    const modifiers = [];

    for (const change of mudancas(this)) {
      const parsed = parseEffectKey(change.key);
      if (!parsed || parsed.type !== EFFECT_TARGET_TYPES.TRAIT) continue;

      const value = parseInt(change.value) || 0;
      if (value === 0) continue;

      modifiers.push({
        traitSourceId: parsed.targetId,
        value: value,
        mode: change.type,
      });
    }

    return modifiers;
  }

  /**
   * Collect all resource max modifiers from this effect
   * @returns {Array<{resourceType: string, value: number, mode: string}>}
   */
  getResourceMaxModifiers() {
    if (this.disabled) return [];

    const modifiers = [];

    for (const change of mudancas(this)) {
      const parsed = parseEffectKey(change.key);
      if (!parsed || parsed.type !== EFFECT_TARGET_TYPES.RESOURCE_MAX) continue;

      const value = parseInt(change.value) || 0;
      if (value === 0) continue;

      modifiers.push({
        resourceType: parsed.targetId,
        value: value,
        mode: change.type,
      });
    }

    return modifiers;
  }
}
