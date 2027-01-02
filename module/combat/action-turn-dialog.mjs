import {detalhes} from '../motor/detalhes.mjs';
import {pontos551} from './medicao551.mjs'
import {validarMira551,tipoCarta,jaRolou,usarCarta,registrarGolpe,alvoNoCombate,absorcao,distancia} from './vinculos.mjs';
import {tela} from '../motor/janela.mjs';
import {pedirRolagem} from "../motor/foundry.mjs";
/**
 * Naruto RPG Action Turn Dialog
 * Displays the current combatant's turn panel with reveal/skip options
 * @author Kirlian Silvestre
 */

import {
  COMBAT_PHASE,
  ACTION_STATUS,
  FLAG_SCOPE,
  COMBATANT_FLAGS
} from "./combat-phases.mjs";

import { broadcastManeuverRevealed, requestSkipAction } from "./combat-socket.mjs";
import { NarutoRpgRollDialog, executeRoll } from "../dice/roll-dialog.mjs";
import { prepareManeuverRollData, gastarArremesso } from "../helpers/maneuver-calculator.mjs";

// Janelas V2 ficam em foundry.applications.instances; ui.windows só guarda as antigas.
const abertos = () => [...(foundry.applications.instances?.values() ?? [])];


/**
 * Dialog shown to a player when it's their combatant's turn
 * @extends {foundry.applications.api.ApplicationV2}
 */
export class ActionTurnDialog extends foundry.applications.api.HandlebarsApplicationMixin(
  foundry.applications.api.ApplicationV2
) {
  /**
   * @param {Combat} combat - The combat document
   * @param {Combatant} combatant - The combatant whose turn it is
   * @param {object} options - Application options
   */
  constructor(combat, combatant, options = {}) {
    super(options);
    this.combat = combat;
    this.combatant = combatant;

    this._onCombatUpdate = this._onCombatUpdate.bind(this);
    Hooks.on("updateCombat", this._onCombatUpdate);
    this._onCombatantUpdate = this._onCombatantUpdate.bind(this);
    Hooks.on("updateCombatant", this._onCombatantUpdate);
  }

  /** @override */
  static DEFAULT_OPTIONS = {
    id: "action-turn-dialog-{id}",
    classes: ["naruto-rpg-lab", "action-turn-dialog"],
    window: {
      frame: true,
      positioned: true,
      title: "NARUTO_RPG.Combat.YourTurn",
      icon: "fas fa-bolt",
      minimizable: false,
      resizable: false
    },
    position: {
      width: 400,
      height: "auto"
    },
    actions: {
      revealManeuver: ActionTurnDialog._onRevealManeuver,
      skipTurn: ActionTurnDialog._onSkipTurn,
      toggleNotes: ActionTurnDialog._onToggleNotes,
      rollManeuver: ActionTurnDialog._onRollManeuver
    }
  };

  /** @override */
  static PARTS = {
    content: {
      template: "systems/naruto-rpg-lab/templates/combat/action-turn-dialog.hbs"
    }
  };

  /** @override */
  get title() {
    return game.i18n.format("NARUTO_RPG.Combat.YourTurnTitle", {
      name: this.combatant.name
    });
  }

  /** @override */
  async _prepareContext(options) {
    const maneuver = this.combatant.selectedManeuver;
    const actionStatus = this.combatant.actionStatus;
    const isRevealed = this.combatant.maneuverRevealed;

    return {
      combatant: this.combatant,
      maneuver: maneuver,
      hasManeuver: !!maneuver,
      isRevealed: isRevealed,
      detalhe: detalhes(this.combatant.actor, this.combatant.actor?.items?.get?.(maneuver?.itemId)),
      rolou: jaRolou(this.combatant),
      rotuloRolar: tipoCarta(this.combatant) || maneuver?.uso ? "Usar a carta" : game.i18n.localize("NARUTO_RPG.Combat.RollManeuver"),
      categoria: maneuver?.uso ? "Consumível" : maneuver?.category ? game.i18n.localize(CONFIG.NARUTO_RPG.maneuverCategories?.[maneuver.category] ?? "NARUTO_RPG.Maneuver.Categories.other") : "",
      actionStatus: actionStatus,
      canReveal: actionStatus === ACTION_STATUS.ACTING && !isRevealed,
      canSkip: actionStatus === ACTION_STATUS.ACTING || actionStatus === ACTION_STATUS.REVEALED,
      statusLabel: this._getStatusLabel(actionStatus)
    };
  }

  /**
   * Get a localized label for the action status
   * @param {string} status
   * @returns {string}
   * @private
   */
  _getStatusLabel(status) {
    const labels = {
      [ACTION_STATUS.PENDING]: "NARUTO_RPG.Combat.Status.Pending",
      [ACTION_STATUS.ACTING]: "NARUTO_RPG.Combat.Status.Acting",
      [ACTION_STATUS.REVEALED]: "NARUTO_RPG.Combat.Status.Revealed",
      [ACTION_STATUS.INTERRUPTED]: "NARUTO_RPG.Combat.Status.Interrupted",
      [ACTION_STATUS.COMPLETED]: "NARUTO_RPG.Combat.Status.Completed",
      [ACTION_STATUS.SKIPPED]: "NARUTO_RPG.Combat.Status.Skipped"
    };

    return game.i18n.localize(labels[status] || labels[ACTION_STATUS.PENDING]);
  }

  /**
   * Handle combat updates to close dialog if no longer acting
   * @param {Combat} combat
   * @param {object} change
   * @param {object} options
   * @param {string} userId
   * @private
   */
  _onCombatUpdate(combat, change, options, userId) {
    if (combat.id !== this.combat.id) return;

    const currentActingId = this.combat.currentActingCombatantId;
    const myStatus = this.combatant.actionStatus;

    if (currentActingId !== this.combatant.id ||
        myStatus === ACTION_STATUS.COMPLETED ||
        myStatus === ACTION_STATUS.SKIPPED ||
        myStatus === ACTION_STATUS.INTERRUPTED) {
      this.close();
      return;
    }

    this.render();
  }

  /**
   * O gancho updateCombatant entrega o combatente, não o combate. Rolar, desfazer e revelar só mudam ele.
   * @param {Combatant} combatant
   * @private
   */
  _onCombatantUpdate(combatant) {
    if (combatant.id !== this.combatant.id || combatant.parent?.id !== this.combat.id) return;
    if (this.rendered && this.combat.currentActingCombatantId === combatant.id) this.render();
  }

  /** @override */
  async close(options = {}) {
    Hooks.off("updateCombat", this._onCombatUpdate);
    Hooks.off("updateCombatant", this._onCombatantUpdate);
    return super.close(options);
  }

  /**
   * Handle revealing the maneuver
   * @param {PointerEvent} event
   * @param {HTMLElement} target
   * @this {ActionTurnDialog}
   */
  static async _onRevealManeuver(event, target) {
    event.preventDefault();

    const maneuver = this.combatant.selectedManeuver;
    if (!maneuver) {
      ui.notifications.warn(game.i18n.localize("NARUTO_RPG.Combat.NoManeuverSelected"));
      return;
    }

    if(await this.combatant.revealManeuver()===false)return;

    broadcastManeuverRevealed(this.combat, this.combatant, maneuver.name);

    this.render();
  }

  /**
   * Handle skipping the turn
   * @param {PointerEvent} event
   * @param {HTMLElement} target
   * @this {ActionTurnDialog}
   */
  static async _onSkipTurn(event, target) {
    event.preventDefault();

    const confirmed = await foundry.applications.api.DialogV2.confirm({
      window: { title: game.i18n.localize("NARUTO_RPG.Combat.SkipTurnTitle") },
      content: game.i18n.localize("NARUTO_RPG.Combat.SkipTurnConfirm")
    });

    if (confirmed) {
      await requestSkipAction(this.combat); // o jogador não pode gravar no combate: o Narrador executa
      await this.close();
    }
  }

  /**
   * Handle rolling the maneuver damage
   * @param {PointerEvent} event
   * @param {HTMLElement} target
   * @this {ActionTurnDialog}
   */
  static async _onRollManeuver(event, target) {
    event.preventDefault();
    const p = this.combatant;
    if (jaRolou(p)) return ui.notifications.info("Esta carta já foi rolada. O Narrador pode desfazer pelo ícone no resultado.");
    if (tipoCarta(p) || p.selectedManeuver?.uso) {
      try { await usarCarta(p); } catch (err) { ui.notifications.warn(err.message); }
      return;
    }

    const selectedManeuver = this.combatant.selectedManeuver;
    if (!selectedManeuver) {
      ui.notifications.warn(game.i18n.localize("NARUTO_RPG.Combat.NoManeuverSelected"));
      return;
    }

    const actor = this.combatant.actor;
    if (!actor) return;

    const maneuver = actor.items.get(selectedManeuver.itemId);
    if (!maneuver) {
      ui.notifications.warn(game.i18n.localize("NARUTO_RPG.Combat.ManeuverNotFound"));
      return;
    }

    const mira=selectedManeuver.mira551
    let pontos
    if(mira){
      const error=validarMira551(p)
      if(error)return ui.notifications.warn(error)
      const b=this.combat.combatants.get(mira.alvo)
      pontos=pontos551(p,b)
      if(pontos!==mira.pontos){
        const v=await tela.perguntar('Confira a trajetória',[{k:'livre',rotulo:'Ainda vejo o alvo sem obstáculos',marca:true}],{movel:true,confirmar:'Prosseguir'})
        if(!v?.livre)return
      }
      b.token?.object?.setTarget(true,{releaseOthers:true})
    }
    const rollOptions = selectedManeuver.motor ? await pedirRolagem(actor,selectedManeuver.motor,maneuver.name) : prepareManeuverRollData(actor, maneuver);
    if (rollOptions === undefined) return;
    if (!rollOptions) {
      ui.notifications.info(game.i18n.localize("NARUTO_RPG.NoDamageRoll"));
      return;
    }
    // Alvo: quem está marcado no mapa ou, sem ninguém marcado, quem o jogador escolher
    let alvo = alvoNoCombate(this.combat, game.user.targets.first()?.document);
    if(mira){
      alvo=this.combat.combatants.get(mira.alvo)
      rollOptions.targetName=alvo.name
      rollOptions.targetSoak=absorcao(alvo)
    }else if (rollOptions.isDamageRoll !== false && !game.user.targets.first()) {
      const vivos = Array.from(this.combat.combatants).filter(b => b.id !== p.id && !b.isDefeated && b.token?.object && (!b.hidden || game.user.isGM));
      if (vivos.length) {
        const v = await tela.perguntar("Quem você ataca?", [{ k: "id", opcoes: [...vivos.map(b => [b.id, b.name + (distancia(p, b) === null ? "" : " • " + distancia(p, b) + " hex")]), ["", "Rolar sem alvo"]] }], { movel: true });
        if (!v) return;
        alvo = this.combat.combatants.get(v.id);
        if (alvo) { alvo.token.object.setTarget(true, { releaseOthers: true }); rollOptions.targetName = alvo.name; rollOptions.targetSoak = 0; }
      }
    }
    // Absorção com a carta de Bloqueio já revelada (Básico p. 86)
    if (alvo && rollOptions.targetSoak != null) rollOptions.targetSoak = absorcao(alvo);
    const rollData = await NarutoRpgRollDialog.create(actor, rollOptions);

    if (rollData) {
      if (jaRolou(p)) return;
      if(mira){
        const erro=validarMira551(p)
        if(erro)return ui.notifications.warn(erro)
        if(this.combat.currentActingCombatantId!==p.id||!p.maneuverRevealed||pontos!==pontos551(p,alvo)||p.selectedManeuver?.mira551?.alvo!==mira.alvo||rollData.targetTokenId&&rollData.targetTokenId!==alvo.token?.id)return ui.notifications.warn('A vez ou o alvo mudou. Reabra a rolagem.')
        Object.assign(rollData,{targetActorId:alvo.actor.id,targetName:alvo.name,targetTokenId:alvo.token?.id??null})
      }
      const msg = await executeRoll(rollData);
      const gastos = await gastarArremesso(actor, rollOptions, rollData);
      if (msg) await registrarGolpe(p, msg, {
        alvo: alvo?.id ?? null, dano: msg.nrpgResultado.dano, dif: rollData.difficulty,
        critica: rollData.isDamageRoll && msg.nrpgResultado.critica, armas: rollData.weaponIds ?? [], gastos: gastos ?? [],
      });
      this.render();
    }
  }

  /**
   * Handle toggling the notes accordion
   * @param {PointerEvent} event
   * @param {HTMLElement} target
   * @this {ActionTurnDialog}
   */
  static _onToggleNotes(event, target) {
    event.preventDefault();
    event.stopPropagation();

    const card = target.closest(".nrpg-maneuver-card");
    if (!card) return;

    const notesSection = card.querySelector(".nrpg-maneuver-notes");
    if (!notesSection) return;

    const isCollapsed = notesSection.classList.contains("collapsed");
    notesSection.classList.toggle("collapsed", !isCollapsed);
    notesSection.classList.toggle("expanded", isCollapsed);

    const icon = target.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-chevron-down", !isCollapsed);
      icon.classList.toggle("fa-chevron-up", isCollapsed);
    }
  }

  /**
   * Show the action turn dialog for a combatant
   * @param {Combat} combat - The combat document
   * @param {Combatant} combatant - The combatant whose turn it is
   * @returns {Promise<ActionTurnDialog>}
   */
  static async show(combat, combatant) {
    if (combat.phase !== COMBAT_PHASE.EXECUTION) {
      return null;
    }

    if (combat.currentActingCombatantId !== combatant.id) {
      return null;
    }

    const existingDialog = abertos().find(
      w => w instanceof ActionTurnDialog && w.combatant?.id === combatant.id
    );

    if (existingDialog) {
      existingDialog.bringToFront();
      return existingDialog;
    }

    const dialog = new ActionTurnDialog(combat, combatant, {
      id: `action-turn-dialog-${combatant.id}`
    });

    await dialog.render(true);
    return dialog;
  }

  /**
   * Close all action turn dialogs
   */
  static closeAll() {
    const dialogs = abertos().filter(w => w instanceof ActionTurnDialog);
    for (const dialog of dialogs) {
      dialog.close();
    }
  }
}
