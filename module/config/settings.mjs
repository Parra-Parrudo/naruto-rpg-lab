/**
 * Naruto RPG System Settings
 * @author Kirlian Silvestre
 */

export function registerSettings() {
  game.settings.register("naruto-rpg-lab", "systemMigrationVersion", {
    name: "System Migration Version",
    scope: "world",
    config: false,
    type: String,
    default: "",
  });


  game.settings.register("naruto-rpg-lab", "onesRemoveSuccesses", {
    name: "NARUTO_RPG.Settings.OnesRemoveSuccesses.Name",
    hint: "NARUTO_RPG.Settings.OnesRemoveSuccesses.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register("naruto-rpg-lab", "criticalFailureRule", {
    name: "NARUTO_RPG.Settings.CriticalFailureRule.Name",
    hint: "NARUTO_RPG.Settings.CriticalFailureRule.Hint",
    scope: "world",
    config: true,
    type: String,
    choices: {
      "moreOnesThanSuccesses": "NARUTO_RPG.Settings.CriticalFailureRule.MoreOnesThanSuccesses",
      "onesWithNoSuccesses": "NARUTO_RPG.Settings.CriticalFailureRule.OnesWithNoSuccesses",
      "disabled": "NARUTO_RPG.Settings.CriticalFailureRule.Disabled",
    },
    default: "moreOnesThanSuccesses",
  });

  game.settings.register("naruto-rpg-lab", "hidePlayerManeuversFromGM", {
    name: "NARUTO_RPG.Settings.HidePlayerManeuversFromGM.Name",
    hint: "NARUTO_RPG.Settings.HidePlayerManeuversFromGM.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register("naruto-rpg-lab", "rolagens", {
    name: "NARUTO_RPG.Settings.Rolagens.Name",
    hint: "NARUTO_RPG.Settings.Rolagens.Hint",
    scope: "world",
    config: true,
    type: String,
    choices: {
      clicar: "NARUTO_RPG.Settings.Rolagens.Clicar",
      jogadores: "NARUTO_RPG.Settings.Rolagens.Jogadores",
      auto: "NARUTO_RPG.Settings.Rolagens.Auto",
    },
    default: "clicar",
  });

  game.settings.register("naruto-rpg-lab", "kageManeOcupa", {
    name: "NARUTO_RPG.Settings.KageManeOcupa.Name",
    hint: "NARUTO_RPG.Settings.KageManeOcupa.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
  });

  game.settings.register("naruto-rpg-lab", "usarCartas", {
    name: "NARUTO_RPG.Settings.UsarCartas.Name",
    hint: "NARUTO_RPG.Settings.UsarCartas.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
    requiresReload: true,
  });

  game.settings.register("naruto-rpg-lab", "autoAddTraitsOnImport", {
    name: "NARUTO_RPG.Settings.AutoAddTraitsOnImport.Name",
    hint: "NARUTO_RPG.Settings.AutoAddTraitsOnImport.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });

  game.settings.register("naruto-rpg-lab", "officialContentImported", {
    scope: "world",
    config: false,
    type: Boolean,
    default: false,
  });

  // Edição do conteúdo oficial que este mundo já recebeu
  game.settings.register("naruto-rpg-lab", "officialContentEdition", {
    scope: "world",
    config: false,
    type: String,
    default: "",
  });

  game.settings.register("naruto-rpg-lab", "autoAddTraitsOnManualCreate", {
    name: "NARUTO_RPG.Settings.AutoAddTraitsOnManualCreate.Name",
    hint: "NARUTO_RPG.Settings.AutoAddTraitsOnManualCreate.Hint",
    scope: "world",
    config: true,
    type: Boolean,
    default: true,
  });
}
