/**
 * Naruto RPG Active Effect Sheet
 * @author Kirlian Silvestre
 * @extends {ActiveEffectConfig}
 */

import {
  EFFECT_TARGET_TYPES,
  RESOURCE_TYPES,
  MANEUVER_STAT_TYPES,
  parseEffectKey,
  buildEffectKey,
  isManeuverTechniqueEffectType,
  isManeuverSpecificEffectType,
} from "./effect-types.mjs";
import { mudancas, mudar } from "./formato.mjs";

const ActiveEffectConfig = foundry.applications.sheets.ActiveEffectConfig;

export class NarutoRpgEffectSheet extends ActiveEffectConfig {
  /** @override */
  static DEFAULT_OPTIONS = {
    classes: ["naruto-rpg-lab", "effect-sheet"],
    actions: {
      addChange: NarutoRpgEffectSheet._onAdicionar,
      deleteChange: NarutoRpgEffectSheet._onRetirar,
    },
  };

  /** Mudanças ainda não salvas. Só vão para o efeito quando a janela é salva. */
  _rascunho = null;

  _lerMudancas() {
    const campo = (linha, nome) => linha.querySelector(`[data-campo="${nome}"]`)?.value ?? "";
    return Array.from(this.element?.querySelectorAll("li.effect-change") ?? []).map((linha) => {
      const tipo = campo(linha, "targetType") || EFFECT_TARGET_TYPES.TRAIT;
      let alvo = "";
      if (tipo === EFFECT_TARGET_TYPES.TRAIT || tipo === EFFECT_TARGET_TYPES.ROLL_TRAIT) alvo = campo(linha, "traitTargetId");
      else if (tipo === EFFECT_TARGET_TYPES.RESOURCE_MAX) alvo = campo(linha, "resourceTargetId");
      else if (isManeuverTechniqueEffectType(tipo)) alvo = campo(linha, "techniqueTargetId");
      else if (isManeuverSpecificEffectType(tipo)) alvo = campo(linha, "maneuverTargetId");
      return mudar(buildEffectKey(tipo, alvo), campo(linha, "value") || "0", campo(linha, "type") || "add");
    });
  }

  static async _onAdicionar(event) {
    event.preventDefault();
    this._rascunho = [...this._lerMudancas(), mudar(buildEffectKey(EFFECT_TARGET_TYPES.TRAIT, ""), "0")];
    await this.render({ parts: ["changes"] });
  }

  static async _onRetirar(event, target) {
    event.preventDefault();
    const n = Number(target.closest("li.effect-change")?.dataset.index);
    this._rascunho = this._lerMudancas().filter((_, i) => i !== n);
    await this.render({ parts: ["changes"] });
  }

  /** @override */
  static PARTS = {
    ...super.PARTS,
    changes: { template: "systems/naruto-rpg-lab/templates/effects/effect-changes-tab.hbs" },
  };

  /** @override */
  async _preparePartContext(partId, context) {
    // A aba de mudanças é toda nossa. As outras são as do Foundry.
    const partContext = partId === "changes" ? { ...context } : await super._preparePartContext(partId, context);

    if (partId === "changes") {
      partContext.effectTargetTypes = this._getEffectTargetTypes();
      partContext.resourceTypes = this._getResourceTypes();
      partContext.traits = this._getAvailableTraits();
      partContext.techniques = this._getAvailableTechniques();
      partContext.maneuvers = this._getAvailableManeuvers();

      partContext.parsedChanges = (this._rascunho ?? mudancas(this.document)).map((change, index) => {
        const parsed = parseEffectKey(change.key);
        return {
          ...change,
          index,
          targetType: parsed?.type || EFFECT_TARGET_TYPES.TRAIT,
          targetId: parsed?.targetId || "",
          stat: parsed?.stat || "",
        };
      });
    }

    return partContext;
  }

  /** @override */
  _onRender(context, options) {
    super._onRender(context, options);
    this._restoreTargetSelections();
    const activeTab =
      this._tabs?.sheet?.active ??
      this.element.querySelector(".sheet-tabs .active")?.dataset.tab ?? "details";
    // keep the Tabs controller in sync
    if (this._tabs?.sheet) {
      this._tabs.sheet.active = activeTab;
    }
    // ensure both nav and content reflect the active tab
    this.element
      .querySelectorAll(".sheet-tabs .item")
      .forEach((item) => item.classList.toggle("active", item.dataset.tab === activeTab));
    this.element
      .querySelectorAll('.tab[data-group="sheet"]')
      .forEach((section) => section.classList.toggle("active", section.dataset.tab === activeTab));
  }


  /**
   * Restore target ID selections after render
   * @private
   */
  _restoreTargetSelections() {
    const html = this.element;
    if (!html) return;

    const rows = html.querySelectorAll("li.effect-change");
    rows.forEach((row) => {
      const targetType = row.dataset.targetType;
      const targetId = row.dataset.targetId;

      if (!targetId) return;

      if (targetType === EFFECT_TARGET_TYPES.TRAIT || targetType === EFFECT_TARGET_TYPES.ROLL_TRAIT) {
        const traitSelect = row.querySelector(".trait-target-select");
        if (traitSelect) {
          traitSelect.value = targetId;
        }
      } else if (targetType === EFFECT_TARGET_TYPES.RESOURCE_MAX) {
        const resourceSelect = row.querySelector(".resource-target-select");
        if (resourceSelect) {
          resourceSelect.value = targetId;
        }
      }
    });
  }

  /**
   * Get effect target types for dropdown
   * @returns {Array<{value: string, label: string}>}
   * @private
   */
  _getEffectTargetTypes() {
    return [
      { value: EFFECT_TARGET_TYPES.TRAIT, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.trait") },
      { value: EFFECT_TARGET_TYPES.RESOURCE_MAX, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.resourceMax") },
      { value: EFFECT_TARGET_TYPES.ROLL_ALL, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.rollAll") },
      { value: EFFECT_TARGET_TYPES.ROLL_TRAIT, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.rollTrait") },
      { value: EFFECT_TARGET_TYPES.MANEUVER_TECHNIQUE_SPEED, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.maneuverTechniqueSpeed") },
      { value: EFFECT_TARGET_TYPES.MANEUVER_TECHNIQUE_DAMAGE, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.maneuverTechniqueDamage") },
      { value: EFFECT_TARGET_TYPES.MANEUVER_TECHNIQUE_MOVEMENT, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.maneuverTechniqueMovement") },
      { value: EFFECT_TARGET_TYPES.MANEUVER_SPECIFIC_SPEED, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.maneuverSpecificSpeed") },
      { value: EFFECT_TARGET_TYPES.MANEUVER_SPECIFIC_DAMAGE, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.maneuverSpecificDamage") },
      { value: EFFECT_TARGET_TYPES.MANEUVER_SPECIFIC_MOVEMENT, label: game.i18n.localize("NARUTO_RPG.ActiveEffects.TargetTypes.maneuverSpecificMovement") },
    ];
  }

  /**
   * Get resource types for dropdown
   * @returns {Array<{value: string, label: string}>}
   * @private
   */
  _getResourceTypes() {
    return [
      { value: RESOURCE_TYPES.HEALTH, label: game.i18n.localize("NARUTO_RPG.Resources.health") },
      { value: RESOURCE_TYPES.CHI, label: game.i18n.localize("NARUTO_RPG.Resources.chi") },
      { value: RESOURCE_TYPES.WILLPOWER, label: game.i18n.localize("NARUTO_RPG.Resources.willpower") },
      { value: RESOURCE_TYPES.SOAK, label: game.i18n.localize("NARUTO_RPG.Combat.soak")}
    ];
  }

  /**
   * Get available traits from world items
   * @returns {Array<{id: string, name: string, type: string}>}
   * @private
   */
  _getAvailableTraits() {
    const traits = [];
    const traitTypes = ["attribute", "ability", "technique", "background"];

    for (const item of game.items) {
      if (traitTypes.includes(item.type)) {
        traits.push({
          id: item.system.sourceId || item.id,
          name: item.name,
          type: item.type,
        });
      }
    }

    return traits.sort((a, b) => a.name.localeCompare(b.name));
  }

  /**
   * Get available techniques for maneuver effect targeting
   * @returns {Array<{id: string, name: string}>}
   * @private
   */
  _getAvailableTechniques() {
    const techniques = [];

    for (const item of game.items) {
      if (item.type === "technique") {
        techniques.push({
          id: item.system.sourceId || item.name.toLowerCase(),
          name: item.name,
        });
      }
    }

    return techniques.sort((a, b) => a.name.localeCompare(b.name));
  }

  /**
   * Get available maneuvers for specific maneuver effect targeting
   * Returns maneuvers from the effect's parent actor if available
   * @returns {Array<{id: string, name: string}>}
   * @private
   */
  _getAvailableManeuvers() {
    const maneuvers = [];
    const parentActor = this.document.parent;

    if (parentActor && parentActor instanceof Actor) {
      for (const item of parentActor.items) {
        if (item.type === "specialManeuver") {
          maneuvers.push({
            id: item.id,
            name: item.name,
          });
        }
      }
    }

    for (const item of game.items) {
      if (item.type === "specialManeuver") {
        maneuvers.push({
          id: item.id,
          name: `[World] ${item.name}`,
        });
      }
    }

    return maneuvers.sort((a, b) => a.name.localeCompare(b.name));
  }

  /** @override */
  _onChangeForm(formConfig, event) {
    super._onChangeForm(formConfig, event);

    const target = event.target;
    if (target?.matches('select.change-target-type')) {
      const targetType = target.value;
      const row = target.closest("li.effect-change");

      if (row) {
        const traitSelect = row.querySelector(".change-trait-select");
        const resourceSelect = row.querySelector(".change-resource-select");
        const rollAllSelect = row.querySelector(".change-rollall-select");
        const techniqueSelect = row.querySelector(".change-technique-select");
        const maneuverSelect = row.querySelector(".change-maneuver-select");

        if (traitSelect) {
          traitSelect.style.display =
            targetType === EFFECT_TARGET_TYPES.TRAIT || targetType === EFFECT_TARGET_TYPES.ROLL_TRAIT
              ? ""
              : "none";
        }

        if (resourceSelect) {
          resourceSelect.style.display =
            targetType === EFFECT_TARGET_TYPES.RESOURCE_MAX ? "" : "none";
        }

        if (rollAllSelect) {
          rollAllSelect.style.display =
            targetType === EFFECT_TARGET_TYPES.ROLL_ALL ? "" : "none";
        }

        if (techniqueSelect) {
          techniqueSelect.style.display =
            isManeuverTechniqueEffectType(targetType) ? "" : "none";
        }

        if (maneuverSelect) {
          maneuverSelect.style.display =
            isManeuverSpecificEffectType(targetType) ? "" : "none";
        }
      }
    }
  }

  /** As linhas já saem prontas de _lerMudancas. */
  _processChangeSubmission() {}

  /** @override */
  _processFormData(event, form, formData) {
    const processedData = super._processFormData(event, form, formData);

    // As linhas não têm "name": o Foundry não tenta interpretá-las.
    delete processedData.changes;
    if (this.element?.querySelector(".changes-list")) {
      processedData.system = { ...(processedData.system ?? {}), changes: this._lerMudancas() };
    }

    return processedData;
  }
}
