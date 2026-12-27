// Gerado da edição de 468 páginas. Não editar à mão.
export const aquisicao={
 "chakra_expandido_chakra_kakudai": {
  "req": {
   "e": [
    {
     "campo": "cla_notavel",
     "min": 3
    },
    {
     "ou": [
      {
       "campo": "cla",
       "igual": "Uzumaki"
      },
      {
       "campo": "cla",
       "igual": "Hoshigaki"
      }
     ]
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Uzumaki": 2,
   "Hoshigaki": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 21
 },
 "basic_sealing_technique_fuinjutsu_kihon": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 2
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 2
  },
  "clas": {
   "Uzumaki": 1
  },
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 21
 },
 "uzumaki_sealing_chain_uzumaki_fuuin_kusari": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "cla_notavel",
     "min": 3
    },
    {
     "campo": "cla",
     "igual": "Uzumaki"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Uzumaki": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 22
 },
 "adamantine_sealing_chains_sajin_kessho_adamantine_chains": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.uzumaki_sealing_chain_uzumaki_fuuin_kusari",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Uzumaki": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 22
 },
 "adamantine_prison_wall_adamantine_nyoi_mugen_sajin_daitouryou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "jutsu.adamantine_sealing_chains_sajin_kessho_adamantine_chains",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Uzumaki"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Uzumaki": 4
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 23
 },
 "selos_com_uma_mao_katte_inin": {
  "req": {
   "e": [
    {
     "campo": "dexterity",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Yuki": 2
  },
  "outros": 3,
  "gm": true,
  "opcional": null,
  "pagina": 24
 },
 "congelamento_toketsu": {
  "req": {
   "e": [
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "jutsu.hyoton_activation_hyoton_kaika",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Yuki"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Yuki": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 25
 },
 "hyoton_activation_hyoton_kaika": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "cla",
     "igual": "Yuki"
    },
    {
     "campo": "af_agua",
     "min": 2
    },
    {
     "campo": "af_vento",
     "min": 2
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Yuki": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 25
 },
 "ice_release_ice_spears_hyoton_tsubame_fubuki": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "jutsu.hyoton_activation_hyoton_kaika",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {
   "Yuki": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 26
 },
 "ice_prison_technique_hyoton_roga_nadare_kesshou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.ice_release_ice_spears_hyoton_tsubame_fubuki",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {
   "Yuki": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 26
 },
 "demonic_ice_mirrors_makyou_hyoushou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.ice_prison_technique_hyoton_roga_nadare_kesshou",
     "min": 1
    },
    {
     "campo": "af_agua",
     "min": 4
    },
    {
     "campo": "af_vento",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Yuki": 4
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 26
 },
 "shikotsumyaku_activation_shikotsumyaku_kaika": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "cla",
     "igual": "Kaguya"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Kaguya": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 28
 },
 "ten_finger_drilling_bullets_juuha_sandan_shiki": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "jutsu.shikotsumyaku_activation_shikotsumyaku_kaika",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {
   "Kaguya": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 28
 },
 "larch_dance_karamatsu_no_mai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.shikotsumyaku_activation_shikotsumyaku_kaika",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Kaguya": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 29
 },
 "camellia_dance_tsubaki_no_mai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "punch",
     "min": 5
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "jutsu.shikotsumyaku_activation_shikotsumyaku_kaika",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Kaguya"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Kaguya": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 29
 },
 "bracken_dance_shida_no_mai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "jutsu.shikotsumyaku_activation_shikotsumyaku_kaika",
     "min": 1
    },
    {
     "campo": "jutsu.ten_finger_drilling_bullets_juuha_sandan_shiki",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Kaguya"
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {
   "Kaguya": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 30
 },
 "clematis_dance_vine_tsubaki_no_mai_kazura": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.willow_dance_yanagi_no_mai",
     "min": 1
    },
    {
     "campo": "jutsu.shikotsumyaku_activation_shikotsumyaku_kaika",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Kaguya": 4
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 30
 },
 "clematis_dance_flower_tsubaki_no_mai_hana": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "jutsu.clematis_dance_vine_tsubaki_no_mai_kazura",
     "min": 1
    },
    {
     "campo": "jutsu.shikotsumyaku_activation_shikotsumyaku_kaika",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Kaguya"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Kaguya": 5
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 31
 },
 "hydrification_technique_suika_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "cla",
     "igual": "Hozuki"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Hozuki": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 32
 },
 "hydration_armor_suirou_no_yoroi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.hydrification_technique_suika_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {
   "Hozuki": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 32
 },
 "water_body_liquid_assault_mizu_karada_ekitai_totsugeki": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "punch",
     "min": 3
    },
    {
     "campo": "jutsu.hydrification_technique_suika_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {
   "Hozuki": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 32
 },
 "vapor_style_acide_mist_futton_komu_hane": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "cla",
     "igual": "Terumi"
    },
    {
     "campo": "af_fogo",
     "min": 4
    },
    {
     "campo": "af_agua",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {
   "Terumi": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 33
 },
 "lava_style_lava_sphere_yoton_yokai_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "cla",
     "igual": "Terumi"
    },
    {
     "campo": "af_fogo",
     "min": 4
    },
    {
     "campo": "af_terra",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {
   "Terumi": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 34
 },
 "lava_style_melting_apparition_technique_yoton_youton_seinaru_zue": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "jutsu.lava_style_lava_sphere_yoton_yokai_no_jutsu",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Terumi"
    },
    {
     "campo": "af_fogo",
     "min": 4
    },
    {
     "campo": "af_terra",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Terumi": 4
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 34
 },
 "jiton_activation_sand_armor_jiton_kaika_suna_yoroi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "cla",
     "igual": "Linhagem Kazekage"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Linhagem Kazekage": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 35
 },
 "sand_binding_coffin_sabaku_kyuu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "grab",
     "min": 2
    },
    {
     "campo": "jutsu.jiton_activation_sand_armor_jiton_kaika_suna_yoroi",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {
   "Linhagem Kazekage": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 36
 },
 "sand_burial_sabaku_soso": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "grab",
     "min": 3
    },
    {
     "campo": "jutsu.jiton_activation_sand_armor_jiton_kaika_suna_yoroi",
     "min": 1
    },
    {
     "campo": "jutsu.sand_binding_coffin_sabaku_kyuu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {
   "Linhagem Kazekage": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 36
 },
 "sand_tsunami_suna_no_takane": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.sand_burial_sabaku_soso",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Linhagem Kazekage": 4
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 36
 },
 "genialidade_tensai": {
  "req": {
   "e": [
    {
     "campo": "intelligence",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Fuuma": 2
  },
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 44
 },
 "demonio_do_vento_fuuma_no_oni": {
  "req": {
   "e": [
    {
     "campo": "arremesso",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Fuuma": 3
  },
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 44
 },
 "predador_aquatico_suichu_hokushokusha": {
  "req": {
   "e": [
    {
     "campo": "stamina",
     "min": 3
    },
    {
     "campo": "cla_notavel",
     "min": 3
    },
    {
     "campo": "cla",
     "igual": "Hoshigaki"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Hoshigaki": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 45
 },
 "water_element_exploding_water_colliding_wave_suiton_bakusui_shoha": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_agua",
   "min": 4
  },
  "pagina": 46
 },
 "lamina_da_lua_tsuki_no_yaiba": {
  "req": {
   "e": [
    {
     "campo": "armas_brancas",
     "min": 4
    },
    {
     "campo": "dexterity",
     "min": 4
    },
    {
     "ou": [
      {
       "campo": "estilo",
       "igual": "kenjutsu"
      },
      {
       "e": [
        {
         "campo": "cla",
         "igual": "Yotsuki"
        },
        {
         "campo": "cla_notavel",
         "min": 3
        }
       ]
      }
     ]
    }
   ]
  },
  "estilos": {
   "kenjutsu": 4
  },
  "clas": {
   "Yotsuki": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 47
 },
 "juinjutsu_da_raiz_selos_de_vinculo_do_ne": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "ou": [
      {
       "campo": "jutsu.basic_sealing_technique_fuinjutsu_kihon",
       "min": 1
      },
      {
       "campo": "jutsu.uzumaki_sealing_chain_uzumaki_fuuin_kusari",
       "min": 1
      },
      {
       "campo": "jutsu.adamantine_sealing_chains_sajin_kessho_adamantine_chains",
       "min": 1
      },
      {
       "campo": "jutsu.adamantine_prison_wall_adamantine_nyoi_mugen_sajin_daitouryou",
       "min": 1
      },
      {
       "campo": "jutsu.barrier_seal_kekkai_fuuin",
       "min": 1
      },
      {
       "campo": "jutsu.chakra_suppression_seal_chakra_fuuin",
       "min": 1
      },
      {
       "campo": "jutsu.explosive_tag_array_kibaku_fuuda_hojin",
       "min": 1
      },
      {
       "campo": "jutsu.five_elements_seal_gogyo_fuuin",
       "min": 1
      },
      {
       "campo": "jutsu.evil_sealing_method_fuja_hoin",
       "min": 1
      },
      {
       "campo": "jutsu.four_corners_barrier_shishienjin_barreira_das_quatro_chamas_roxas",
       "min": 1
      },
      {
       "campo": "jutsu.dead_demon_consuming_seal_shiki_fujin_selo_do_deus_da_morte",
       "min": 1
      },
      {
       "campo": "jutsu.eight_trigrams_sealing_style_hakke_no_fuuin_shiki",
       "min": 1
      },
      {
       "campo": "jutsu.weapon_summoning_buki_kuchiyose",
       "min": 1
      }
     ]
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 4
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 49
 },
 "corpulencia_akimichi": {
  "req": {
   "e": [
    {
     "campo": "stamina",
     "min": 3
    },
    {
     "campo": "cla_notavel",
     "min": 3
    },
    {
     "campo": "cla",
     "igual": "Akimichi"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Akimichi": 2
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 50
 },
 "resiliencia_akimichi": {
  "req": {
   "e": [
    {
     "campo": "stamina",
     "min": 4
    },
    {
     "campo": "jutsu.corpulencia_akimichi",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Akimichi": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 50
 },
 "rinkaichuu_inseto_parasita_venenoso_aburame": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "mascote",
     "min": 2
    },
    {
     "campo": "cla_notavel",
     "min": 3
    },
    {
     "campo": "cla",
     "igual": "Aburame"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Aburame": 3
  },
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 51
 },
 "phantom_blade_maboroshi_no_ken": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 2
    },
    {
     "campo": "armas_brancas",
     "min": 3
    }
   ]
  },
  "estilos": {
   "kenjutsu": 2
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 54
 },
 "blade_dance_yaiba_no_mai": {
  "req": {
   "e": [
    {
     "campo": "armas_brancas",
     "min": 4
    },
    {
     "campo": "jutsu.cutting_slash_sessaku_kiri_tsukeru",
     "min": 1
    }
   ]
  },
  "estilos": {
   "kenjutsu": 3
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 54
 },
 "samehada_resonance_samehada_kyoumei": {
  "req": {
   "e": [
    {
     "campo": "armas_brancas",
     "min": 5
    },
    {
     "campo": "jutsu.chakra_channeling_chakra_channeru",
     "min": 1
    }
   ]
  },
  "estilos": {
   "kenjutsu": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 54
 },
 "seven_swords_dance_shichiken_no_mai": {
  "req": {
   "e": [
    {
     "campo": "armas_brancas",
     "min": 7
    },
    {
     "campo": "dexterity",
     "min": 5
    },
    {
     "campo": "jutsu.blade_dance_yaiba_no_mai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "kenjutsu": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 55
 },
 "sage_art_amplified_rasengan_senpou_rasengan_kakudai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.rasengan",
     "min": 1
    }
   ]
  },
  "estilos": {
   "senjutsu": 3,
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 57
 },
 "sage_art_great_frog_smash_senpou_goemon": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    }
   ]
  },
  "estilos": {
   "senjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 57
 },
 "sage_art_ultra_big_ball_rasengan_senpou_chou_odama_rasengan": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "jutsu.sage_art_amplified_rasengan_senpou_rasengan_kakudai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "senjutsu": 5
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 58
 },
 "barrier_seal_kekkai_fuuin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "jutsu.basic_sealing_technique_fuinjutsu_kihon",
     "min": 1
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": null,
  "pagina": 60
 },
 "chakra_suppression_seal_chakra_fuuin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.barrier_seal_kekkai_fuuin",
     "min": 1
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 61
 },
 "explosive_tag_array_kibaku_fuuda_hojin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "arremesso",
     "min": 2
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": null,
  "pagina": 61
 },
 "five_elements_seal_gogyo_fuuin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.chakra_suppression_seal_chakra_fuuin",
     "min": 1
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 62
 },
 "evil_sealing_method_fuja_hoin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.chakra_suppression_seal_chakra_fuuin",
     "min": 1
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 62
 },
 "four_corners_barrier_shishienjin_barreira_das_quatro_chamas_roxas": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "jutsu.barrier_seal_kekkai_fuuin",
     "min": 1
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 63
 },
 "dead_demon_consuming_seal_shiki_fujin_selo_do_deus_da_morte": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 8
    },
    {
     "campo": "ocultismo",
     "min": 5
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 6
  },
  "clas": {},
  "outros": 7,
  "gm": true,
  "opcional": null,
  "pagina": 64
 },
 "morning_peacock_asa_kujaku": {
  "req": {
   "e": [
    {
     "campo": "punch",
     "min": 5
    },
    {
     "campo": "athletics",
     "min": 4
    }
   ]
  },
  "estilos": {
   "taijutsu": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 130
 },
 "daytime_tiger_hirudora": {
  "req": {
   "e": [
    {
     "campo": "punch",
     "min": 5
    },
    {
     "campo": "athletics",
     "min": 5
    }
   ]
  },
  "estilos": {
   "taijutsu": 6
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 131
 },
 "night_guy_evening_elephant_sekizo_yagai": {
  "req": {
   "e": [
    {
     "campo": "jutsu.daytime_tiger_hirudora",
     "min": 1
    }
   ]
  },
  "estilos": {
   "taijutsu": 7
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 132
 },
 "dynamic_entry_dainamikku_entorii": {
  "req": {
   "e": [
    {
     "campo": "kick",
     "min": 2
    },
    {
     "campo": "athletics",
     "min": 2
    }
   ]
  },
  "estilos": {
   "taijutsu": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": null,
  "pagina": 132
 },
 "primary_lotus_omote_renge": {
  "req": {
   "e": [
    {
     "campo": "kick",
     "min": 3
    },
    {
     "campo": "athletics",
     "min": 4
    },
    {
     "campo": "jutsu.jump_kou_tobi",
     "min": 1
    }
   ]
  },
  "estilos": {
   "taijutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 133
 },
 "night_guy_yagai": {
  "req": {
   "e": [
    {
     "campo": "kick",
     "min": 6
    },
    {
     "campo": "jutsu.night_guy_evening_elephant_sekizo_yagai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "taijutsu": 8
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 133
 },
 "reverse_lotus_ura_renge": {
  "req": {
   "e": [
    {
     "campo": "athletics",
     "min": 5
    },
    {
     "campo": "jutsu.primary_lotus_omote_renge",
     "min": 1
    }
   ]
  },
  "estilos": {
   "taijutsu": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 134
 },
 "clone_de_agua_mizu_bunshin_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": {
   "campo": "af_agua",
   "min": 2
  },
  "pagina": 135
 },
 "deteccao_de_chakra_chakra_kanchi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 2
    },
    {
     "campo": "perception",
     "min": 3
    },
    {
     "campo": "alertness",
     "min": 2
    }
   ]
  },
  "estilos": {
   "ninjutsu": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": null,
  "pagina": 136
 },
 "supressao_de_chakra_chakra_osae": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "stealth",
     "min": 2
    }
   ]
  },
  "estilos": {
   "ninjutsu": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": null,
  "pagina": 136
 },
 "tecnica_de_barreira_kekkai_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "intelligence",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 137
 },
 "clarao_ninja_ninpou_senkou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 2
    }
   ]
  },
  "estilos": {
   "ninjutsu": 1
  },
  "clas": {},
  "outros": 2,
  "gm": false,
  "opcional": null,
  "pagina": 138
 },
 "clone_elemental_seishitsu_henka_bunshin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "ou": [
      {
       "campo": "af_terra",
       "min": 3
      },
      {
       "campo": "af_fogo",
       "min": 3
      },
      {
       "campo": "af_raio",
       "min": 3
      },
      {
       "campo": "af_vento",
       "min": 3
      }
     ]
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 138
 },
 "corpo_tremeluzente_de_combate_shunshin_sentou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "dexterity",
     "min": 4
    },
    {
     "campo": "jutsu.quick_body_movement_technique_shunshin_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 139
 },
 "water_element_water_dragon_jutsu_suiton_suiryuudan_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_agua",
   "min": 4
  },
  "pagina": 139
 },
 "wind_element_air_bullet_fuuton_daitoppa": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": {
   "campo": "af_vento",
   "min": 4
  },
  "pagina": 140
 },
 "lightning_element_thunder_clap_raiton_raikouhou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": {
   "campo": "af_raio",
   "min": 3
  },
  "pagina": 141
 },
 "fire_element_phoenix_flower_jutsu_katon_housenka_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "jutsu.chakra_ball_tama_no_chakra",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": {
   "campo": "af_fogo",
   "min": 3
  },
  "pagina": 141
 },
 "earth_element_earth_shore_return_doton_doryuu_taiga": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 3
  },
  "pagina": 142
 },
 "shadow_clone_explosive_clone_bakuretsu_kage_bunshin_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.shadow_clone_technique_kage_bunshin_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "genjutsu": 4,
   "ninjutsu": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 143
 },
 "eight_trigrams_sealing_style_hakke_no_fuuin_shiki": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "ou": [
      {
       "campo": "estilo",
       "igual": "fuinjutsu"
      },
      {
       "e": [
        {
         "campo": "cla",
         "igual": "Uzumaki"
        },
        {
         "campo": "cla_notavel",
         "min": 5
        }
       ]
      }
     ]
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 5
  },
  "clas": {
   "Uzumaki": 4
  },
  "outros": 6,
  "gm": false,
  "opcional": null,
  "pagina": 143
 },
 "fire_element_fire_dragon_flame_bullet_katon_karyuudan": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_fogo",
   "min": 3
  },
  "pagina": 144
 },
 "fire_element_great_dragon_fire_technique_katon_goryuka_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.fire_element_great_fireball_technique_katon_goukakyuu_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_fogo",
   "min": 4
  },
  "pagina": 144
 },
 "water_element_water_wall_suiton_suijinheki": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": {
   "campo": "af_agua",
   "min": 3
  },
  "pagina": 146
 },
 "earth_element_swamp_of_the_underworld_doton_yomi_numa": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "intelligence",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 4
  },
  "pagina": 147
 },
 "earth_element_inner_decapitation_doton_shinjuu_zanshu_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "grab",
     "min": 3
    },
    {
     "campo": "jutsu.elemental_stride_oomata_genso",
     "min": 1
    },
    {
     "campo": "af_terra",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 148
 },
 "earth_element_added_weight_rock_doton_kajugan_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.earth_element_weight_doton_juuryou",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 6,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 5
  },
  "pagina": 148
 },
 "earth_element_light_weight_rock_doton_keijugan_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.earth_element_added_weight_rock_doton_kajugan_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 6,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 5
  },
  "pagina": 149
 },
 "earth_element_ultra_added_weight_rock_doton_cho_kajugan_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.earth_element_added_weight_rock_doton_kajugan_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 7,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 5
  },
  "pagina": 151
 },
 "earth_element_ultralight_weight_rock_doton_cho_keijugan_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.earth_element_light_weight_rock_doton_keijugan_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 7,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 5
  },
  "pagina": 152
 },
 "earth_element_golem_technique_doton_goremu_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.clone_elemental_seishitsu_henka_bunshin",
     "min": 1
    },
    {
     "campo": "af_terra",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 6,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 4
  },
  "pagina": 154
 },
 "wind_element_gale_palm_fuuton_reppushou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": {
   "campo": "af_vento",
   "min": 3
  },
  "pagina": 157
 },
 "lightning_element_lightning_beast_running_raiton_raijuu_hashiri": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.lightning_element_thousand_birds_raiton_chidori",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_raio",
   "min": 4
  },
  "pagina": 157
 },
 "lightning_element_kirin_raiton_kirin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.lightning_element_thousand_birds_raiton_chidori",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": {
   "campo": "af_raio",
   "min": 4
  },
  "pagina": 159
 },
 "lightning_element_chidori_sharp_spear_raiton_chidori_eiso": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.lightning_element_thousand_birds_raiton_chidori",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 160
 },
 "flower_petal_escape_kassouka": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "genjutsu": 2
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 162
 },
 "bringer_of_darkness_meimu_meimu_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "genjutsu": 3
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 163,
  "alias": "absolute_darkness_technique_kokuangyou_no_jutsu"
 },
 "genjutsu_de_paralisia_kanashibari_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "grab",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 3,
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 164,
  "alias": "temporary_bodys_paralise_technique_kanashibari_no_jutsu"
 },
 "quebra_de_genjutsu_genjutsu_kai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "genjutsu": 1
  },
  "clas": {},
  "outros": 2,
  "gm": false,
  "opcional": null,
  "pagina": 164,
  "alias": "release_kai"
 },
 "mystical_palm_technique_shousen_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 2
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 165,
  "alias": "chakras_healing_technique_chiyute_no_jutsu"
 },
 "chakra_scalpel_chakra_no_mesu": {
  "req": {
   "e": [
    {
     "campo": "punch",
     "min": 3
    },
    {
     "campo": "jutsu.chakras_healing_technique_chiyute_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 3
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 165
 },
 "cell_activation_technique_saibou_kassei_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.chakras_healing_technique_chiyute_no_jutsu",
     "min": 1
    },
    {
     "campo": "jutsu.regeneration_saisei",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 166
 },
 "byakugou_seal_activation_byakugou_no_in_kai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "stamina",
     "min": 4
    },
    {
     "campo": "jutsu.cell_activation_technique_saibou_kassei_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 166
 },
 "desordem_do_sistema_nervoso_ranshinshou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 3
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_raio",
   "min": 3
  },
  "pagina": 167
 },
 "extracao_de_veneno_doku_nuki_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "poisons",
     "min": 3
    },
    {
     "campo": "jutsu.chakras_healing_technique_chiyute_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 167
 },
 "autopsia_de_chakra_shisha_no_shindan": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "medicine",
     "min": 3
    },
    {
     "campo": "jutsu.diagnosis_shinryou_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 168
 },
 "iron_sand_puppet_kugutsu_satetsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 2
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 168
 },
 "puppet_thousand_hands_kugutsu_sen_no_kizahashi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.iron_sand_puppet_kugutsu_satetsu",
     "min": 1
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 170
 },
 "red_secret_technique_performance_of_a_hundred_puppets_aka_higi_hyakki_no_souen": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 8
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    },
    {
     "campo": "jutsu.iron_sand_puppet_kugutsu_satetsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 5
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 170
 },
 "saque_iaijutsu_battojutsu": {
  "req": {
   "e": [
    {
     "campo": "armas_brancas",
     "min": 3
    }
   ]
  },
  "estilos": {
   "combate_armado": 1,
   "kenjutsu": 1
  },
  "clas": {},
  "outros": 2,
  "gm": false,
  "opcional": null,
  "pagina": 173,
  "alias": "quick_draw_haya_uchi"
 },
 "manipulacao_de_fios_de_chakra_chakra_no_ito": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "marionetes": 2
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 173,
  "alias": "chakra_rope_nawa_no_chakra"
 },
 "projetil_elemental_seishitsu_buki_tobidogu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "arremesso",
     "min": 4
    },
    {
     "ou": [
      {
       "campo": "af_terra",
       "min": 3
      },
      {
       "campo": "af_fogo",
       "min": 3
      },
      {
       "campo": "af_raio",
       "min": 3
      }
     ]
    }
   ]
  },
  "estilos": {
   "combate_armado": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 174
 },
 "mokuton_nascimento_de_arvores_densas_jukai_koutan": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.acesso_ao_mokuton_mokuton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 176
 },
 "mokuton_pilares_de_madeira_mokujouheki": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.acesso_ao_mokuton_mokuton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 178
 },
 "mokuton_arvore_defensiva_danzo": {
  "req": {
   "e": [
    {
     "campo": "artefato",
     "min": 5
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 179,
  "consulta": true
 },
 "mokuton_supressao_de_bijuu_mokuton_rinbo": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.acesso_ao_mokuton_mokuton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 180
 },
 "acesso_ao_bakuton_bakuton_no_kekkei_genkai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "af_terra",
     "min": 3
    },
    {
     "campo": "af_raio",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 181
 },
 "bakuton_toque_detonante_bakuton_jumen_sakko": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "punch",
     "min": 1
    },
    {
     "campo": "jutsu.acesso_ao_bakuton_bakuton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 181
 },
 "bakuton_mina_de_chakra_bakuton_kibaku_nendo": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.acesso_ao_bakuton_bakuton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 181
 },
 "acesso_ao_shouton_shouton_no_kekkei_genkai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "af_terra",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 183
 },
 "shouton_laminas_de_cristal_shouton_suishouken": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "armas_brancas",
     "min": 2
    },
    {
     "campo": "jutsu.acesso_ao_shouton_shouton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 184
 },
 "shouton_prisao_de_cristal_shouton_hourin": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.acesso_ao_shouton_shouton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 184
 },
 "acesso_ao_ranton_ranton_no_kekkei_genkai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "af_agua",
     "min": 3
    },
    {
     "campo": "af_raio",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 186
 },
 "ranton_arco_laser_ranton_reijingu_bfacchi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.acesso_ao_ranton_ranton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 186
 },
 "acesso_ao_shakuton_shakuton_no_kekkei_genkai": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "af_fogo",
     "min": 3
    },
    {
     "campo": "af_vento",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 188
 },
 "shakuton_esferas_escaldantes_shakuton_kajosatsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.acesso_ao_shakuton_shakuton_no_kekkei_genkai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 188
 },
 "acesso_ao_jinton_jinton_no_kekkei_tota": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "sensei",
     "min": 5
    },
    {
     "campo": "af_terra",
     "min": 4
    },
    {
     "campo": "af_fogo",
     "min": 3
    },
    {
     "campo": "af_vento",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 7,
  "gm": true,
  "opcional": null,
  "pagina": 189
 },
 "jinton_desintegracao_jinton_genkai_hakuri_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.acesso_ao_jinton_jinton_no_kekkei_tota",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 7,
  "gm": true,
  "opcional": null,
  "pagina": 190
 },
 "enton_chamas_negras_enton_amaterasu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 194
 },
 "enton_kagutsuchi_moldagem_das_chamas_negras": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.enton_chamas_negras_enton_amaterasu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 197
 },
 "sage_art_massive_rasengan_barrage_senpou_cho_odama_rasengan_rendan": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "jutsu.shadow_clone_technique_kage_bunshin_no_jutsu",
     "min": 1
    },
    {
     "campo": "jutsu.sage_art_ultra_big_ball_rasengan_senpou_chou_odama_rasengan",
     "min": 1
    }
   ]
  },
  "estilos": {
   "senjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 200
 },
 "sage_art_inorganic_reanimation_senpou_muki_tensei": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    }
   ]
  },
  "estilos": {
   "senjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 201
 },
 "imortalidade_de_jashin_fushosei": {
  "req": {
   "e": [
    {
     "campo": "stamina",
     "min": 6
    },
    {
     "campo": "ocultismo",
     "min": 5
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 202
 },
 "ritual_de_conexao_noroi_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "ocultismo",
     "min": 5
    },
    {
     "campo": "jutsu.imortalidade_de_jashin_fushosei",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 203
 },
 "fushi_tensei_renascimento_vivo_fushi_tensei_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "medicine",
     "min": 3
    },
    {
     "campo": "ocultismo",
     "min": 5
    },
    {
     "campo": "fv",
     "min": 6
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 205
 },
 "kotoamatsukami_kotoamatsukami_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "manipulation",
     "min": 6
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 208
 },
 "susanoo_susanoo_no_yoroi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "stamina",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 210
 },
 "costura_de_membros_jiongu_nuiawase": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "dexterity",
     "min": 4
    },
    {
     "campo": "stamina",
     "min": 5
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 217
 },
 "os_cinco_coracoes_jiongu_gokushin": {
  "req": {
   "e": [
    {
     "campo": "stamina",
     "min": 6
    },
    {
     "campo": "jutsu.costura_de_membros_jiongu_nuiawase",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 218
 },
 "edo_tensei_reanimacao_impura_edo_tensei_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "medicine",
     "min": 3
    },
    {
     "campo": "ocultismo",
     "min": 5
    },
    {
     "campo": "estilo",
     "igual": "fuinjutsu"
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 220
 },
 "acesso_ao_rinnegan_e_os_seis_corpos": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "fv",
     "min": 6
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 224
 },
 "tendo_caminho_deva_controle_da_gravidade": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 226
 },
 "shurado_caminho_asura_o_corpo_mecanico": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 227
 },
 "ningendo_caminho_humano_leitura_e_extracao_de_almas": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "intelligence",
     "min": 5
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 227
 },
 "chikushodo_caminho_animal_invocacao_sem_selos": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 228
 },
 "gakido_caminho_faminto_absorcao_de_chakra": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 229
 },
 "jigokudo_caminho_do_inferno_o_rei_do_inferno": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "ocultismo",
     "min": 5
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 230
 },
 "gedo_caminho_externo_o_limiar_da_vida_e_da_morte": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    },
    {
     "campo": "estilo",
     "igual": "fuinjutsu"
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 230
 },
 "tecnica_do_contrato_kuchiyose_doton_tsuiga_no_jutsu_presa_rastreadora": {
  "req": {
   "e": [
    {
     "campo": "contrato_invocacao",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 249
 },
 "summoning_doki_kuchiyose_doki": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "contrato_invocacao",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 264
 },
 "demon_world_revolt_makyou_no_ran": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.summoning_doki_kuchiyose_doki",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 265
 },
 "demonic_flute_phantom_sound_chains_mateki_mugen_onsa": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "manipulation",
     "min": 3
    }
   ]
  },
  "estilos": {
   "genjutsu": 4
  },
  "clas": {},
  "outros": 6,
  "gm": false,
  "opcional": null,
  "pagina": 266
 },
 "arhat_fist_rakanken": {
  "req": {
   "e": [
    {
     "campo": "punch",
     "min": 4
    },
    {
     "campo": "strength",
     "min": 4
    }
   ]
  },
  "estilos": {
   "taijutsu": 3
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 267
 },
 "earth_prison_dome_doton_kekkai_dorou_doumu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "grab",
     "min": 3
    },
    {
     "campo": "block",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_terra",
   "min": 3
  },
  "pagina": 267
 },
 "spider_web_production_kumo_ninpou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "stamina",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 268
 },
 "chakra_bow_spider_war_bow_kumo_soukai": {
  "req": {
   "e": [
    {
     "campo": "arremesso",
     "min": 4
    },
    {
     "campo": "jutsu.spider_web_production_kumo_ninpou",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4,
   "combate_armado": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 269
 },
 "spider_war_bow_flecha_guiada_por_fio_e_ponta_de_broca": {
  "req": {
   "e": [
    {
     "campo": "arremesso",
     "min": 5
    },
    {
     "campo": "jutsu.chakra_bow_spider_war_bow_kumo_soukai",
     "min": 1
    },
    {
     "campo": "jutsu.spider_web_production_kumo_ninpou",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3,
   "combate_armado": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 269
 },
 "spider_sticky_gold_kumo_nenkin": {
  "req": {
   "e": [
    {
     "campo": "stamina",
     "min": 4
    },
    {
     "campo": "jutsu.spider_web_production_kumo_ninpou",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 272
 },
 "summoning_kyodaigumo_kuchiyose_kyodaigumo": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "contrato_invocacao",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 272
 },
 "six_arms_spider_limbs": {
  "req": {
   "e": []
  },
  "estilos": {},
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 274,
  "consulta": true
 },
 "summoning_rashomon_kuchiyose_rashomon": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 274
 },
 "fusao_corporal_soma_no_ko_ataque_dos_demonios_gemeos": {
  "req": {
   "e": []
  },
  "estilos": {},
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 275,
  "consulta": true
 },
 "tarenken_tarenkyaku_golpe_dos_muitos_bracos": {
  "req": {
   "e": [
    {
     "campo": "jutsu.fusao_corporal_soma_no_ko_ataque_dos_demonios_gemeos",
     "min": 1
    },
    {
     "ou": [
      {
       "campo": "punch",
       "min": 4
      },
      {
       "campo": "kick",
       "min": 4
      }
     ]
    }
   ]
  },
  "estilos": {
   "taijutsu": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 278
 },
 "kisei_kikai_no_jutsu_tecnica_de_demolicao_parasitaria_demoniaca": {
  "req": {
   "e": [
    {
     "campo": "grab",
     "min": 3
    },
    {
     "campo": "selo_amaldicoado",
     "min": 4
    },
    {
     "campo": "jutsu.fusao_corporal_soma_no_ko_ataque_dos_demonios_gemeos",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 279
 },
 "water_element_great_water_arm_suiton_gousuiwan": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "jutsu.hydrification_technique_suika_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Hozuki": 2
  },
  "outros": 2,
  "gm": false,
  "opcional": null,
  "pagina": 281
 },
 "drowning_water_blob_technique_suiton_oboreru_mizu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "grab",
     "min": 3
    },
    {
     "campo": "jutsu.hydrification_technique_suika_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Hozuki": 3
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 283
 },
 "water_element_tate_eboshi_suiton_tate_eboshi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "cla_notavel",
     "min": 5
    },
    {
     "campo": "jutsu.hydrification_technique_suika_no_jutsu",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Hozuki"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Hozuki": 4
  },
  "outros": null,
  "gm": false,
  "opcional": {
   "campo": "af_agua",
   "min": 3
  },
  "pagina": 284
 },
 "twin_rising_dragons_soushouryuu": {
  "req": {
   "e": [
    {
     "campo": "arremesso",
     "min": 5
    },
    {
     "campo": "jutsu.jump_kou_tobi",
     "min": 1
    },
    {
     "campo": "jutsu.release_kai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "combate_armado": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 286,
  "alias": "rising_twin_dragons_soushouryuu"
 },
 "weapon_summoning_buki_kuchiyose": {
  "req": {
   "e": [
    {
     "campo": "arremesso",
     "min": 3
    },
    {
     "campo": "resources",
     "min": 2
    }
   ]
  },
  "estilos": {
   "fuinjutsu": 2,
   "combate_armado": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": null,
  "pagina": 287
 },
 "wind_element_dust_cloud_fuuton_fuujin_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 2,
   "combate_armado": 3
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": {
   "campo": "af_vento",
   "min": 2
  },
  "pagina": 288
 },
 "demonic_illusion_tree_binding_death_magen_jubaku_satsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "manipulation",
     "min": 4
    }
   ]
  },
  "estilos": {
   "genjutsu": 4
  },
  "clas": {},
  "outros": 6,
  "gm": false,
  "opcional": null,
  "pagina": 290
 },
 "genjutsu_reversal_gyaku_genjutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "intelligence",
     "min": 4
    },
    {
     "campo": "jutsu.release_kai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "genjutsu": 4
  },
  "clas": {},
  "outros": 6,
  "gm": false,
  "opcional": null,
  "pagina": 291
 },
 "multi_vector_genjutsu_mastery": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.demonic_illusion_tree_binding_death_magen_jubaku_satsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "genjutsu": 4
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 293
 },
 "shadow_possession_shuriken_kagemane_shuriken_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "grab",
     "min": 2
    },
    {
     "campo": "arremesso",
     "min": 2
    },
    {
     "campo": "jutsu.shadow_imitation_technique_kage_mane_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {
   "Nara": 3
  },
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 294
 },
 "sand_shield_suna_no_tate_aptidao_unica_de_gaara": {
  "req": {
   "e": [
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "jutsu.jiton_activation_sand_armor_jiton_kaika_suna_yoroi",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Linhagem Kazekage"
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 296,
  "consulta": true
 },
 "sand_waterfall_imperial_funeral_sabaku_taiso": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "jutsu.sand_tsunami_suna_no_takane",
     "min": 1
    },
    {
     "campo": "jutsu.sand_burial_sabaku_soso",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Linhagem Kazekage"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Linhagem Kazekage": 4
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 296
 },
 "ultimately_hard_absolute_defence_shield_of_shukaku_saiko_zettai_bogyo_shukaku_no_tate": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "cla_notavel",
     "min": 4
    },
    {
     "campo": "jutsu.jiton_activation_sand_armor_jiton_kaika_suna_yoroi",
     "min": 1
    },
    {
     "campo": "jutsu.sand_tsunami_suna_no_takane",
     "min": 1
    },
    {
     "campo": "cla",
     "igual": "Linhagem Kazekage"
    }
   ]
  },
  "estilos": {},
  "clas": {
   "Linhagem Kazekage": 4
  },
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 297
 },
 "silent_killing_technique_muon_satsujin_jutsu": {
  "req": {
   "e": [
    {
     "campo": "armas_brancas",
     "min": 4
    },
    {
     "campo": "stealth",
     "min": 4
    },
    {
     "campo": "jutsu.water_element_concealing_mist_technique_suiton_kirigakure_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "kenjutsu": 3,
   "combate_armado": 3
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 299
 },
 "thousand_flying_water_needles_sensatsu_suishou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": {
   "campo": "af_agua",
   "min": 3
  },
  "pagina": 299
 },
 "senbon_acupuncture_throw_hari_shigeki": {
  "req": {
   "e": [
    {
     "campo": "arremesso",
     "min": 3
    },
    {
     "campo": "medicine",
     "min": 2
    }
   ]
  },
  "estilos": {
   "combate_armado": 2,
   "ninjutsu_medico": 2
  },
  "clas": {},
  "outros": 3,
  "gm": false,
  "opcional": null,
  "pagina": 300
 },
 "sharingan_genjutsu_hipnose": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "jutsu.sharingan_lv2",
     "min": 1
    }
   ]
  },
  "estilos": {
   "genjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 300
 },
 "lightning_cable_raiton_cabo": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.lightning_element_thousand_birds_raiton_chidori",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 315
 },
 "sharingan_copia_de_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "jutsu.sharingan_lv3",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 316
 },
 "tsukuyomi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "manipulation",
     "min": 5
    }
   ]
  },
  "estilos": {
   "genjutsu": 5
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 316
 },
 "izanagi": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 317
 },
 "izanami": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 7,
  "gm": true,
  "opcional": null,
  "pagina": 317
 },
 "water_shark_bullet_suiton_suikoudan": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": {
   "campo": "af_agua",
   "min": 3
  },
  "pagina": 319
 },
 "fusao_com_a_samehada_samehada_yugo": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "armas_brancas",
     "min": 5
    },
    {
     "campo": "artefato",
     "min": 5
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 320
 },
 "dai_bakusui_shoha_grande_onda_explosiva": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.water_element_exploding_water_colliding_wave_suiton_bakusui_shoha",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": {
   "campo": "af_agua",
   "min": 4
  },
  "pagina": 322
 },
 "water_prison_shark_dance_suiro_same_odori_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.dai_bakusui_shoha_grande_onda_explosiva",
     "min": 1
    },
    {
     "campo": "jutsu.water_element_water_prision_technique_suiton_suirou_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 5
  },
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 323
 },
 "hiruko_marionete_armadura": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "construtor_habilidoso",
     "min": 4
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    },
    {
     "campo": "jutsu.iron_sand_puppet_kugutsu_satetsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 325
 },
 "third_kazekage_puppet_sandaime_kazekage": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 6
    },
    {
     "campo": "construtor_habilidoso",
     "min": 5
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 5
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 326
 },
 "poison_delivery_doku_soubi": {
  "req": {
   "e": [
    {
     "campo": "poisons",
     "min": 4
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 3
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 327
 },
 "escudo_do_braco_braco_escudo_de_chiyo": {
  "req": {
   "e": [
    {
     "campo": "block",
     "min": 2
    },
    {
     "campo": "oficio",
     "min": 3
    },
    {
     "campo": "construtor_habilidoso",
     "min": 4
    }
   ]
  },
  "estilos": {
   "marionetes": 2
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 329
 },
 "controle_de_corpo_vivo": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 3
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 330
 },
 "tecnica_secreta_branca_dez_marionetes_de_chikamatsu_shirohigi_jikki_chikamatsu_no_shu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "intelligence",
     "min": 4
    },
    {
     "campo": "oficio",
     "min": 4
    },
    {
     "campo": "artefato",
     "min": 5
    },
    {
     "campo": "construtor_habilidoso",
     "min": 5
    },
    {
     "campo": "jutsu.puppeteer_technique_kugutsu_no_jutsu",
     "min": 1
    }
   ]
  },
  "estilos": {
   "marionetes": 5
  },
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 332
 },
 "kisho_tensei_reencarnacao_da_propria_vida": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "fv",
     "min": 6
    },
    {
     "campo": "medicine",
     "min": 3
    },
    {
     "campo": "ocultismo",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 335
 },
 "summoning_manda_kuchiyose_manda": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "contrato_invocacao",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 336
 },
 "vanishing_facial_copy_kagemane_no_kao": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "medicine",
     "min": 3
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 336
 },
 "soft_physique_modification_nan_kaizou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "stamina",
     "min": 4
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 4,
  "gm": true,
  "opcional": null,
  "pagina": 337
 },
 "eight_branches_technique_yamata_no_jutsu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "stamina",
     "min": 4
    },
    {
     "campo": "jutsu.soft_physique_modification_nan_kaizou",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 6,
  "gm": true,
  "opcional": null,
  "pagina": 337
 },
 "tengai_shinsei_meteorito": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 7
    },
    {
     "campo": "jutsu.acesso_ao_rinnegan_e_os_seis_corpos",
     "min": 1
    },
    {
     "campo": "jutsu.susanoo_susanoo_no_yoroi",
     "min": 1
    }
   ]
  },
  "estilos": {},
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 339
 },
 "sage_art_toad_mouth_bind_senpou_gamaguchi_shibari": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "contrato_invocacao",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 342
 },
 "needle_jizo_hari_jizou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "stamina",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": null,
  "pagina": 342
 },
 "chakra_enhanced_strength_okashou": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "medicine",
     "min": 3
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 3
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": null,
  "pagina": 343
 },
 "summoning_katsuyu_kuchiyose_katsuyu": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 5
    },
    {
     "campo": "medicine",
     "min": 3
    },
    {
     "campo": "contrato_invocacao",
     "min": 4
    }
   ]
  },
  "estilos": {
   "ninjutsu_medico": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 343
 },
 "fuuton_kamaitachi_no_jutsu_com_o_leque_gigante_tecnica_da_doninha_foice": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 3
    },
    {
     "campo": "armas_brancas",
     "min": 2
    }
   ]
  },
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "gm": false,
  "opcional": {
   "campo": "af_vento",
   "min": 3
  },
  "pagina": 389
 },
 "summoning_quick_beheading_dance_kuchiyose_kirikiri_mai": {
  "req": {
   "e": [
    {
     "campo": "contrato_invocacao",
     "min": 2
    },
    {
     "campo": "jutsu.fuuton_kamaitachi_no_jutsu_com_o_leque_gigante_tecnica_da_doninha_foice",
     "min": 1
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": true,
  "opcional": null,
  "pagina": 390
 },
 "lariat_relampago_killer_bee": {
  "req": {
   "e": [
    {
     "campo": "focus",
     "min": 4
    },
    {
     "campo": "punch",
     "min": 5
    }
   ]
  },
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "gm": false,
  "opcional": {
   "campo": "af_raio",
   "min": 4
  },
  "pagina": 404
 },
 "kamui_shuriken": {
  "req": {
   "e": []
  },
  "estilos": {},
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 312,
  "consulta": true
 },
 "kamui_raikiri_kakashi_durante_a_concessao": {
  "req": {
   "e": []
  },
  "estilos": {},
  "clas": {},
  "outros": null,
  "gm": true,
  "opcional": null,
  "pagina": 313,
  "consulta": true
 },
 "shadow_strangle_kage_kubishibari": {
  "alias": "shadow_hand_technique_kage_kubi_shiabari_no_jutsu",
  "pagina": 293,
  "consulta": true
 },
 "rising_twin_dragons_soushouryuu": {
  "req": {
   "e": [
    {
     "campo": "arremesso",
     "min": 5
    },
    {
     "campo": "jutsu.jump_kou_tobi",
     "min": 1
    },
    {
     "campo": "jutsu.release_kai",
     "min": 1
    }
   ]
  },
  "estilos": {
   "combate_armado": 5
  },
  "clas": {},
  "outros": null,
  "gm": false,
  "opcional": null,
  "pagina": 286
 },
 "desert_suspension_sabaku_taiso": {
  "consulta": true,
  "motivo": "Legado sem ficha equivalente localizada na edição de 468 páginas"
 },
 "flying_thunder_god_mark_hiraishin_no_jutsu": {
  "consulta": true,
  "motivo": "Remissão a God Of Thunder Flying Technique (Hiraishin no Jutsu)",
  "alias": "god_of_thunder_flying_technique_hiraishin_no_jutsu"
 },
 "nature_sense_shizen_kanchi": {
  "consulta": true,
  "motivo": "Legado sem ficha equivalente localizada na edição de 468 páginas"
 },
 "space_time_barrier_jikuukan_kekkai": {
  "consulta": true,
  "motivo": "Legado sem ficha equivalente localizada na edição de 468 páginas"
 },
 "parent_and_child_jutsu_chiyo_haha_to_ko_no_jutsu": {
  "consulta": true,
  "motivo": "Legado sem ficha equivalente localizada na edição de 468 páginas"
 },
 "rising_dragon_control_souryuuten": {
  "consulta": true,
  "motivo": "Remissão a Rising Twin Dragons (Soushouryuu)",
  "alias": "rising_twin_dragons_soushouryuu"
 },
 "reserva_de_agua_mizu_no_takuwae": {
  "consulta": true,
  "motivo": "Legado sem ficha equivalente localizada na edição de 468 páginas"
 },
 "bansho_tenin": {
  "consulta": true,
  "pagina": 226,
  "motivo": "Integrante do Caminho Deva • não comprar separadamente",
  "alias": "tendo_caminho_deva_controle_da_gravidade"
 },
 "chibaku_tensei": {
  "consulta": true,
  "pagina": 226,
  "motivo": "Integrante do Caminho Deva • não comprar separadamente",
  "alias": "tendo_caminho_deva_controle_da_gravidade"
 },
 "nivel_1_selo_dormente": {
  "consulta": true,
  "pagina": 120,
  "motivo": "Selo Amaldiçoado • concedido pelo Antecedente, nível 1"
 },
 "nivel_2_primeiro_estagio_a_marca_desperta": {
  "consulta": true,
  "pagina": 120,
  "motivo": "Selo Amaldiçoado • concedido pelo Antecedente, nível 2"
 },
 "nivel_3_segundo_estagio_parcial_a_transformacao_incompleta": {
  "consulta": true,
  "pagina": 120,
  "motivo": "Selo Amaldiçoado • concedido pelo Antecedente, nível 3"
 },
 "nivel_4_segundo_estagio_completo_a_forma_transformada": {
  "consulta": true,
  "pagina": 120,
  "motivo": "Selo Amaldiçoado • concedido pelo Antecedente, nível 4"
 },
 "braco_de_chakra_focus": {
  "consulta": true,
  "pagina": 98,
  "motivo": "Modo da Kurama • carta concedida, sem compra"
 },
 "disparo_de_chakra_focus": {
  "consulta": true,
  "pagina": 98,
  "motivo": "Modo da Kurama • carta concedida, sem compra"
 },
 "mini_bijuudama_focus": {
  "consulta": true,
  "pagina": 98,
  "motivo": "Modo da Kurama • carta concedida, sem compra"
 },
 "guilhotina_de_velocidade_soco_chute": {
  "req": {
   "e": []
  },
  "gm": true,
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "pagina": 119
 },
 "lariat_relampago_soco": {
  "req": {
   "e": []
  },
  "gm": true,
  "estilos": {
   "ninjutsu": 3
  },
  "clas": {},
  "outros": 4,
  "pagina": 119
 },
 "perfuracao_eletrica_lightning_stab_soco": {
  "req": {
   "e": []
  },
  "gm": true,
  "estilos": {
   "ninjutsu": 4
  },
  "clas": {},
  "outros": 5,
  "pagina": 119
 },
 "ichibi_shukaku_uma_cauda": {
  "consulta": true,
  "pagina": 100,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "nibi_matatabi_duas_caudas": {
  "consulta": true,
  "pagina": 101,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "sanbi_isobu_tres_caudas": {
  "consulta": true,
  "pagina": 102,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "yonbi_son_goku_quatro_caudas": {
  "consulta": true,
  "pagina": 103,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "gobi_kokuo_cinco_caudas": {
  "consulta": true,
  "pagina": 104,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "rokubi_saiken_seis_caudas": {
  "consulta": true,
  "pagina": 106,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "nanabi_chomei_sete_caudas": {
  "consulta": true,
  "pagina": 107,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "hachibi_gyuki_oito_caudas": {
  "consulta": true,
  "pagina": 109,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "kyubi_kurama_nove_caudas": {
  "consulta": true,
  "pagina": 110,
  "motivo": "Bijuu • poderes concedidos pelo vínculo, sem compra"
 },
 "nivel_5_transformacao_eremita_senninka_a_forma_de_jugo": {
  "consulta": true,
  "pagina": 123,
  "motivo": "Legado • não é nível do Selo e não está disponível a personagens"
 }
};
