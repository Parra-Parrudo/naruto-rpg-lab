/**
 * Naruto RPG System for Foundry VTT v14
 * @author Kirlian Silvestre
 * @version 1.0.0
 */

import { mudar, migrarCopias } from "./effects/formato.mjs";
import { trocarStatus } from "./effects/status.mjs";
import { NARUTO_RPG } from "./config/config.mjs";
import { registerSettings } from "./config/settings.mjs";
import { preloadHandlebarsTemplates } from "./helpers/templates.mjs";
import { registerHandlebarsHelpers } from "./helpers/handlebars-helpers.mjs";

import { NarutoRpgActor } from "./documents/actor.mjs";
import { NarutoRpgItem } from "./documents/item.mjs";

import { NarutoRpgActorSheet } from "./sheets/actor-sheet.mjs";
import { NarutoRpgItemSheet } from "./sheets/item-sheet.mjs";

import { NarutoRpgCombat } from "./combat/combat.mjs";
import { NarutoRpgCombatant } from "./combat/combatant.mjs";
import { NarutoRpgCombatTracker } from "./combat/combat-tracker.mjs";
import { registerCombatSockets } from "./combat/combat-socket.mjs";

import { registerEffects } from "./effects/index.mjs";

import { importOfficialContent, showImportDialog, EDICAO_CONTEUDO } from "./helpers/library-importer.mjs";
import { registerCombatCardHooks } from "./helpers/combat-cards.mjs";
import { openChargen } from "./apps/chargen.mjs";
import { showCharacterImportDialog } from "./helpers/character-importer.mjs";
import { executeRoll } from "./dice/roll-dialog.mjs";
import { createImportButton, canInteractWithChatMessage } from "./helpers/utils.mjs";
import { DIFFICULTY } from "./config/constants.mjs";

Hooks.once("init", async () => {
  console.log("Naruto RPG | Initializing Naruto RPG System");
  registerCombatCardHooks();

  game.narutorpg = {
    NarutoRpgActor,
    NarutoRpgItem,
    config: NARUTO_RPG,
    showImportDialog,
    showCharacterImportDialog,
    importOfficialContent,
    openChargen,
  };

  CONFIG.NARUTO_RPG = NARUTO_RPG;

  CONFIG.Actor.typeLabels = NARUTO_RPG.actorTypes;
  CONFIG.Item.typeLabels = NARUTO_RPG.itemTypes;

  CONFIG.Actor.documentClass = NarutoRpgActor;
  CONFIG.Item.documentClass = NarutoRpgItem;
  CONFIG.Combat.documentClass = NarutoRpgCombat;
  CONFIG.Combatant.documentClass = NarutoRpgCombatant;

  CONFIG.ui.combat = NarutoRpgCombatTracker;

  registerEffects();

  // Register sheets using DocumentSheetConfig for V2 applications
  foundry.documents.collections.Actors.registerSheet("naruto-rpg-lab", NarutoRpgActorSheet, {
    types: ["fighter"],
    makeDefault: true,
    label: "NARUTO_RPG.SheetLabels.Actor",
  });

  foundry.documents.collections.Items.registerSheet("naruto-rpg-lab", NarutoRpgItemSheet, {
    makeDefault: true,
    label: "NARUTO_RPG.SheetLabels.Item",
  });

  registerSettings();
  registerHandlebarsHelpers();

  await preloadHandlebarsTemplates();
});

Hooks.once("ready", () => {
  console.log("Naruto RPG | System Ready");

  registerCombatSockets();
});

// Global click handler for chat message accordions
Hooks.on("renderChatMessageHTML", (message, html) => {
  html.querySelectorAll(".nrpg-maneuver-expand-chat").forEach(btn => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      const card = btn.closest(".nrpg-maneuver-card-inline");
      if (!card) return;

      const notesSection = card.querySelector(".nrpg-maneuver-notes");
      if (!notesSection) return;

      const isCollapsed = notesSection.classList.contains("collapsed");
      notesSection.classList.toggle("collapsed", !isCollapsed);
      notesSection.classList.toggle("expanded", isCollapsed);

      const icon = btn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-chevron-down", !isCollapsed);
        icon.classList.toggle("fa-chevron-up", isCollapsed);
      }
    });
  });
});

Hooks.on("renderItemDirectory", (app, html, data) => {
  if (!game.user.isGM) return;

  const button = createImportButton(
    "nrpg-import-library",
    "NARUTO_RPG.Library.import",
    "fas fa-file-import",
    () => game.narutorpg.showImportDialog()
  );

  const officialButton = createImportButton(
    "nrpg-import-official",
    "NARUTO_RPG.Library.officialImport",
    "fas fa-scroll",
    () => game.narutorpg.importOfficialContent()
  );

  const actionButtons = html.querySelector(".directory-header .action-buttons");
  if (actionButtons) {
    actionButtons.prepend(button);
    actionButtons.prepend(officialButton);
  }
});

/* Condicoes de combate do Naruto RPG como status de token */
Hooks.once("i18nInit", () => {
  const TECHS = ["punch", "kick", "block", "grab", "athletics", "focus", "arremesso", "armas_brancas"];
  const spdAll = (v) => TECHS.map((t) => mudar(`sf.maneuver.technique.speed.${t}`, v));
  const loc = (k) => game.i18n.localize(`NARUTO_RPG.Status.${k}`);

  const conditions = [
    { id: "nrpg-atordoado", name: loc("atordoado"), img: "icons/svg/daze.svg", description: loc("atordoadoDesc") },
    { id: "nrpg-derrubado", name: loc("derrubado"), img: "icons/svg/falling.svg", description: loc("derrubadoDesc"), system: { changes: spdAll(-2) } },
    { id: "nrpg-desequilibrado", name: loc("desequilibrado"), img: "icons/svg/downgrade.svg", description: loc("desequilibradoDesc"), system: { changes: spdAll(-2) } },
    { id: "nrpg-surpreso", name: loc("surpreso"), img: "icons/svg/hazard.svg", description: loc("surpresoDesc"), system: { changes: spdAll(-2) } },
    { id: "nrpg-bloqueando", name: loc("bloqueando"), img: "icons/svg/shield.svg", description: loc("bloqueandoDesc") },
    { id: "nrpg-apresado", name: loc("apresado"), img: "icons/svg/net.svg", description: loc("apresadoDesc") },
    { id: "nrpg-envenenado", name: loc("envenenado"), img: "icons/svg/poison.svg", description: loc("envenenadoDesc") },
    { id: "nrpg-cego", name: loc("cego"), img: "icons/svg/blind.svg", description: loc("cegoDesc") },
    { id: "nrpg-inconsciente", name: loc("inconsciente"), img: "icons/svg/unconscious.svg", description: loc("inconscienteDesc") },
  ];
  const trait = (id, v) => mudar(`sf.trait.${id}`, v);
  const soak = (v) => mudar("sf.resource.max.soak", v);
  const locB = (k) => game.i18n.localize(`NARUTO_RPG.Status.Bijuu.${k}`);

  const bijuuModes = [
    { id: "nrpg-bijuu-presenca", name: locB("presenca"), img: "icons/svg/eye.svg", description: locB("presencaDesc"),
      system: { changes: [trait("strength", 1), trait("perception", 1)] } },
    { id: "nrpg-bijuu-manto", name: locB("manto"), img: "icons/svg/fire.svg", description: locB("mantoDesc"),
      system: { changes: spdAll(2) } },
    { id: "nrpg-bijuu-modo", name: locB("modo"), img: "icons/svg/blood.svg", description: locB("modoDesc"),
      system: { changes: [trait("dexterity", 1), soak(1)] } },
    { id: "nrpg-bijuu-forma", name: locB("forma"), img: "icons/svg/terror.svg", description: locB("formaDesc"),
      system: { changes: [trait("strength", 8), trait("stamina", 6)] } },
    { id: "nrpg-bijuu-chakra", name: locB("chakra"), img: "icons/svg/sun.svg", description: locB("chakraDesc"),
      system: { changes: [trait("strength", 2), trait("dexterity", 2), soak(2)].concat(spdAll(3)) } },
  ];

  // Lista curada: remove os status padrão do Foundry que não existem no Naruto RPG
  const keepIds = ["dead", "invisible"];
  trocarStatus(CONFIG, keepIds, [...conditions, ...bijuuModes]);
  CONFIG.specialStatusEffects.BLIND = "nrpg-cego";
});

/* Oferece a importacao do conteudo oficial na primeira vez que o GM abre o mundo */
Hooks.once("ready", async () => {
  if (!game.user.isGM) return;
  const { DialogV2 } = foundry.applications.api;
  if (game.settings.get("naruto-rpg-lab", "officialContentImported")) {
    // Sistema atualizado, mas os itens do mundo ainda são os antigos
    const tem = game.items.some((i) => i.type === "specialManeuver" && i.system.sourceId);
    if (!tem || game.settings.get("naruto-rpg-lab", "officialContentEdition") === EDICAO_CONTEUDO) return;
    const atualizar = await DialogV2.confirm({
      window: { title: game.i18n.localize("NARUTO_RPG.Library.officialUpdateTitle") },
      content: `<p>${game.i18n.localize("NARUTO_RPG.Library.officialUpdateContent")}</p>`,
    });
    if (!atualizar) return;
    ui.notifications.info(game.i18n.localize("NARUTO_RPG.Library.officialUpdateRunning"));
    await importOfficialContent();
    return;
  }

  const confirmed = await DialogV2.confirm({
    window: { title: game.i18n.localize("NARUTO_RPG.Library.officialImportPromptTitle") },
    content: `<p>${game.i18n.localize("NARUTO_RPG.Library.officialImportPromptContent")}</p>`,
  });
  if (confirmed) {
    await importOfficialContent();
  } else {
    await game.settings.set("naruto-rpg-lab", "officialContentImported", true);
  }
});

Hooks.on("renderActorDirectory", (app, html, data) => {
  const podeCriar = game.user.isGM || (game.user.can?.("ACTOR_CREATE") ?? false);
  // O botão padrão do Foundry cria ficha vazia: para o jogador, só o Criador faz sentido.
  if (!game.user.isGM) html.querySelectorAll('[data-action="createEntry"]').forEach((b) => b.remove());

  const button = createImportButton(
    "nrpg-import-characters",
    "NARUTO_RPG.Character.import",
    "fas fa-file-import",
    () => game.narutorpg.showCharacterImportDialog()
  );

  const chargenButton = createImportButton(
    "nrpg-chargen",
    podeCriar ? "NARUTO_RPG.Chargen.button" : "NARUTO_RPG.Chargen.prepare",
    "fas fa-user-ninja",
    () => game.narutorpg.openChargen()
  );

  const actionButtons = html.querySelector(".directory-header .action-buttons");
  if (actionButtons) {
    if(game.user.isGM) actionButtons.prepend(button);
    actionButtons.prepend(chargenButton);
  }
});

Hooks.on("renderChatMessageHTML", (message, html, data) => {
  const canInteract = canInteractWithChatMessage(message);

  // Hide interactive buttons for non-owners/non-GMs
  if (!canInteract) {
    html.querySelectorAll(".apply-damage-button, .card-buttons button").forEach(btn => {
      btn.style.display = "none";
    });
  }

  // Apply Damage button handler
  const applyDamageButton = html.querySelector(".apply-damage-button");
  if (applyDamageButton) {
    const marcas = message.flags?.["naruto-rpg-lab"] ?? {};
    if (marcas.anulado55 || marcas.golpe55?.aplicado || marcas.dano55) {
      applyDamageButton.disabled = true;
      applyDamageButton.classList.add("applied");
      if (!marcas.anulado55) applyDamageButton.textContent = "✓ Dano aplicado";
    }
    applyDamageButton.addEventListener("click", async (event) => {
      event.preventDefault();
      if (applyDamageButton.disabled) return;
      applyDamageButton.disabled = true;
      // Em combate, o Narrador grava: Saúde, atordoamento e veneno da arma
      if (marcas.golpe55?.alvo) {
        try { await aplicarGolpe(message); } catch (err) { ui.notifications.warn(err.message); applyDamageButton.disabled = false; }
        return;
      }
      const card = html.querySelector(".roll-result");
      if (!card) return;

      const targetTokenId = card.dataset.targetTokenId;
      const targetActorId = card.dataset.targetActorId;
      const damage = parseInt(card.dataset.damage) || 0;

      if ((!targetActorId && !targetTokenId) || damage <= 0) {
        ui.notifications.warn(game.i18n.localize("NARUTO_RPG.Roll.noDamageToApply"));
        return;
      }

      // Try to get the token's actor first (for synthetic/unlinked tokens)
      // Fall back to the base actor if no token is found
      let targetActor = null;
      if (targetTokenId) {
        const token = canvas.tokens?.get(targetTokenId);
        if (token?.actor) {
          targetActor = token.actor;
        }
      }
      
      // Fallback to base actor if token not found
      if (!targetActor && targetActorId) {
        targetActor = game.actors.get(targetActorId);
      }

      if (!targetActor) {
        ui.notifications.warn(game.i18n.localize("NARUTO_RPG.Errors.actorNotFound"));
        return;
      }

      const antes = targetActor.system.resources.health.value;
      try { await targetActor.applyDamage(damage); }
      catch { ui.notifications.warn("Peça ao Narrador para aplicar este dano."); applyDamageButton.disabled = false; return; }
      await message.update({ "flags.naruto-rpg-lab.dano55": { ator: targetActor.uuid, antes, depois: targetActor.system.resources.health.value } });
      
      ui.notifications.info(
        game.i18n.format("NARUTO_RPG.Roll.damageApplied", { 
          damage: damage, 
          name: targetActor.name 
        })
      );
    });
  }
});

import {instalarCopias} from './helpers/copias.mjs'
import {instalarVinculos,aplicarGolpe} from './combat/vinculos.mjs'
import {instalarCustos} from './combat/custos.mjs'
instalarCopias()
instalarVinculos()
instalarCustos()

/* Fichas vindas do Foundry 13 traziam uma cópia dos efeitos de cada item. Só quem criou a ficha, ou o Narrador ativo, corrige. */
Hooks.once("ready", async () => {
  if (game.users.activeGM !== game.user) return;
  for (const actor of game.actors) await migrarCopias(actor).catch((e) => console.error("Naruto RPG | efeitos de", actor.name, e));
});
Hooks.on("createActor", (actor, options, userId) => {
  if (userId === game.user.id) migrarCopias(actor).catch((e) => console.error("Naruto RPG | efeitos de", actor.name, e));
});
