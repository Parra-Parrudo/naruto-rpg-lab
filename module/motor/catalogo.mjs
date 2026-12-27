export const regras={
  "regeneracao_uzumaki_uzumaki_saisei": {
    "id": "regeneracao_uzumaki_uzumaki_saisei",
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
          "igual": "Uzumaki"
        }
      ]
    },
    "preco": {
      "cla": "Uzumaki",
      "valor": 2
    },
    "chi": 0,
    "fv": 0,
    "vel": null,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "passiva": true,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "willow_dance_yanagi_no_mai": {
    "id": "willow_dance_yanagi_no_mai",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 4
        },
        {
          "campo": "cla",
          "igual": "Kaguya"
        },
        {
          "campo": "jutsu.shikotsumyaku_activation_shikotsumyaku_kaika",
          "min": 1
        },
        {
          "ou": [
            {
              "campo": "punch",
              "min": 3
            },
            {
              "campo": "kick",
              "min": 3
            }
          ]
        }
      ]
    },
    "preco": {
      "cla": "Kaguya",
      "valor": 3
    },
    "chi": 2,
    "fv": 1,
    "vel": -1,
    "dano": 2,
    "mov": 1,
    "alcance": "Corpo a corpo",
    "alternativas": [
      "punch",
      "kick"
    ],
    "duracao": "Vigor",
    "passiva": false,
    "origemDano": {
      "tipo": "escolha",
      "atributo": "strength",
      "tecnicas": [
        "punch",
        "kick"
      ]
    }
  },
  "elemento_natural_fuuton_vento_cortante": {
    "id": "elemento_natural_fuuton_vento_cortante",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 4
        },
        {
          "campo": "af_vento",
          "min": 3
        }
      ]
    },
    "preco": {
      "ninjutsu": 4,
      "outros": 5
    },
    "chi": 0,
    "fv": 0,
    "vel": null,
    "dano": null,
    "mov": null,
    "alcance": "Passiva de Fuuton",
    "ignora": 2,
    "passiva": true,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "lightning_element_false_darkness_raiton_gian": {
    "id": "lightning_element_false_darkness_raiton_gian",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 4
        },
        {
          "campo": "jutsu.lightning_element_lightning_bolt_raiton_rakurai",
          "min": 1
        }
      ]
    },
    "preco": {
      "ninjutsu": 3,
      "outros": 4
    },
    "chi": 3,
    "fv": 0,
    "vel": 2,
    "dano": 5,
    "mov": null,
    "alcance": "Raciocínio + Focus",
    "lancas": [
      5,
      4,
      3
    ],
    "ignora": 1,
    "passiva": false,
    "origemDano": {
      "tipo": "variante",
      "atributo": "intelligence",
      "tecnica": "focus"
    },
    "opcional": {
      "campo": "af_raio",
      "min": 4
    }
  },
  "acesso_ao_mokuton_mokuton_no_kekkei_genkai": {
    "id": "acesso_ao_mokuton_mokuton_no_kekkei_genkai",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "ninjutsu"
        },
        {
          "campo": "focus",
          "min": 4
        },
        {
          "campo": "af_agua",
          "min": 3
        },
        {
          "campo": "af_terra",
          "min": 3
        },
        {
          "ou": [
            {
              "e": [
                {
                  "campo": "cla_notavel",
                  "min": 5
                },
                {
                  "campo": "aval.hashirama",
                  "min": 1
                }
              ]
            },
            {
              "e": [
                {
                  "campo": "artefato",
                  "min": 5
                },
                {
                  "campo": "aval.enxerto",
                  "min": 1
                }
              ]
            }
          ]
        }
      ]
    },
    "preco": {
      "ninjutsu": 3
    },
    "chi": 0,
    "fv": 0,
    "vel": null,
    "dano": null,
    "mov": null,
    "alcance": "Aquisição",
    "gm": true,
    "passiva": true,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "fire_element_ash_pile_burning_katon_haisekishou": {
    "id": "fire_element_ash_pile_burning_katon_haisekishou",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 4
        },
        {
          "campo": "af_fogo",
          "min": 3
        }
      ]
    },
    "preco": {
      "ninjutsu": 3,
      "outros": 4
    },
    "chi": 3,
    "fv": 0,
    "vel": -1,
    "dano": null,
    "mov": null,
    "alcance": "Raciocínio + Focus",
    "fases": [
      "criar",
      "incendiar"
    ],
    "ignicao": {
      "chi": 0,
      "dano": 5,
      "turno": 1
    },
    "passiva": false,
    "origemDano": {
      "tipo": "variante",
      "atributo": "intelligence",
      "tecnica": "focus"
    }
  },
  "kamui": {
    "id": "kamui",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 6
        },
        {
          "campo": "aval.obito",
          "min": 1
        }
      ]
    },
    "preco": {
      "outros": 5
    },
    "chi": 4,
    "fv": 1,
    "vel": null,
    "dano": null,
    "mov": null,
    "alcance": "Conforme olho e modo",
    "gm": true,
    "perfis": "Velocidade (com os bônus aplicáveis): olho esquerdo — defensivo, +0 pelo procedimento normal; ofensivo parcial, Raciocínio −2; transporte integral, Raciocínio −2 (−3 contra resistente imobilizado); olho direito — intangibilidade, Destreza +0; contato, Raciocínio −1; autotransporte e saída, Raciocínio −2; busca remota, Raciocínio −2 (−3 contra resistente imobilizado); ejeção de armas, Raciocínio −2; interferência entre os olhos (qualquer olho), Destreza +0  |  Dano: defensivo, Especial; ofensivo parcial, +7, com níveis Agravados; ejeção de armas, Dano da arma por projétil (Inteligência + Focus); transportes, intangibilidade e interferência, Nenhum  |  Movimento: Nenhum, exceto intangibilidade (normal) e contato (Um, entrando no hexágono do alvo)",
    "desgaste": {
      "normal": 1,
      "ida": 2,
      "eterno": 0,
      "manutencao": 0
    },
    "manutencaoIntangibilidade": 4,
    "passiva": false,
    "origemDano": {
      "tipo": "variante",
      "atributo": "intelligence",
      "tecnica": "focus"
    }
  },
  "summoning_gamabunta_kuchiyose_gamabunta": {
    "id": "summoning_gamabunta_kuchiyose_gamabunta",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 5
        },
        {
          "campo": "contrato_invocacao",
          "min": 4
        },
        {
          "campo": "aval.sapos",
          "min": 1
        }
      ]
    },
    "preco": {
      "ninjutsu": 4,
      "outros": 5
    },
    "chi": 7,
    "fv": 1,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Convocação nominal",
    "manutencao": 1,
    "presenca": 5,
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "fuuton_shinkuuha_vacuum_wave": {
    "id": "fuuton_shinkuuha_vacuum_wave",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 4
        }
      ]
    },
    "preco": {
      "ninjutsu": 4,
      "outros": 5
    },
    "chi": 4,
    "fv": 0,
    "vel": -2,
    "dano": 5,
    "mov": null,
    "alcance": "Raio 3, exceto emissor",
    "vento": true,
    "passiva": false,
    "origemDano": {
      "tipo": "variante",
      "atributo": "intelligence",
      "tecnica": "focus"
    },
    "opcional": {
      "campo": "af_vento",
      "min": 3
    }
  },
  "double_size_technique_baika_no_jutsu": {
    "id": "double_size_technique_baika_no_jutsu",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 3
        },
        {
          "campo": "cla",
          "igual": "Akimichi"
        },
        {
          "campo": "cla_notavel",
          "min": 3
        }
      ]
    },
    "preco": {
      "cla": "Akimichi",
      "valor": 2
    },
    "chi": 2,
    "fv": 0,
    "vel": 1,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "usaBasica": false,
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "mega_multi_size_technique_chou_baika_no_jutsu": {
    "id": "mega_multi_size_technique_chou_baika_no_jutsu",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 5
        },
        {
          "campo": "cla",
          "igual": "Akimichi"
        },
        {
          "campo": "jutsu.partial_multi_size_technique_bubun_baika_no_jutsu",
          "min": 1
        }
      ]
    },
    "preco": {
      "cla": "Akimichi",
      "valor": 4
    },
    "chi": 3,
    "fv": 0,
    "vel": -2,
    "dano": null,
    "mov": -2,
    "alcance": "Pessoal",
    "usaBasica": false,
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "partial_multi_size_technique_bubun_baika_no_jutsu": {
    "id": "partial_multi_size_technique_bubun_baika_no_jutsu",
    "req": {
      "e": [
        {
          "campo": "focus",
          "min": 4
        },
        {
          "campo": "cla",
          "igual": "Akimichi"
        },
        {
          "campo": "jutsu.double_size_technique_baika_no_jutsu",
          "min": 1
        }
      ]
    },
    "preco": {
      "cla": "Akimichi",
      "valor": 2
    },
    "chi": 1,
    "fv": 0,
    "vel": null,
    "dano": null,
    "mov": null,
    "alcance": "Manobra + teto(Focus/2)",
    "usaBasica": true,
    "passiva": false,
    "origemDano": {
      "tipo": "basica",
      "atributo": "strength",
      "multiplicador": 2
    }
  },
  "hachimon_tonkou": {
    "id": "hachimon_tonkou",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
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
        },
        {
          "campo": "stamina",
          "min": 3
        },
        {
          "campo": "athletics",
          "min": 4
        }
      ]
    },
    "preco": {
      "taijutsu": 2
    },
    "chi": 0,
    "fv": 0,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 1,
    "gm": false,
    "abertura": "Abertura: 1 Contusão. Manutenção: nenhuma",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "hachimon_tonkou_2": {
    "id": "hachimon_tonkou_2",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
        },
        {
          "campo": "jutsu.hachimon_tonkou",
          "min": 1
        },
        {
          "campo": "fv",
          "min": 4
        }
      ]
    },
    "preco": {
      "taijutsu": 2
    },
    "chi": 0,
    "fv": 0,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 2,
    "gm": false,
    "abertura": "Abertura: 1 Contusão. Manutenção: nenhuma",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "hachimon_tonkou_3": {
    "id": "hachimon_tonkou_3",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
        },
        {
          "campo": "jutsu.hachimon_tonkou_2",
          "min": 1
        },
        {
          "ou": [
            {
              "campo": "punch",
              "min": 5
            },
            {
              "campo": "kick",
              "min": 5
            }
          ]
        },
        {
          "campo": "stamina",
          "min": 4
        }
      ]
    },
    "preco": {
      "taijutsu": 3
    },
    "chi": 0,
    "fv": 0,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 3,
    "gm": false,
    "abertura": "Abertura: 1 Contusão. Manutenção: 1 Contusão",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "hachimon_tonkou_4": {
    "id": "hachimon_tonkou_4",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
        },
        {
          "campo": "jutsu.hachimon_tonkou_3",
          "min": 1
        },
        {
          "campo": "athletics",
          "min": 5
        },
        {
          "campo": "fv",
          "min": 5
        }
      ]
    },
    "preco": {
      "taijutsu": 3
    },
    "chi": 0,
    "fv": 0,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 4,
    "gm": false,
    "abertura": "Abertura: 1 Agravado. Manutenção: 1 Agravado",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "hachimon_tonkou_5": {
    "id": "hachimon_tonkou_5",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
        },
        {
          "campo": "jutsu.hachimon_tonkou_4",
          "min": 1
        },
        {
          "campo": "fv",
          "min": 6
        }
      ]
    },
    "preco": {
      "taijutsu": 4
    },
    "chi": 0,
    "fv": 0,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 5,
    "gm": false,
    "abertura": "Abertura: 1 Agravado. Manutenção: 1 Agravado",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "hachimon_tonkou_6": {
    "id": "hachimon_tonkou_6",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
        },
        {
          "campo": "jutsu.hachimon_tonkou_5",
          "min": 1
        },
        {
          "ou": [
            {
              "campo": "punch",
              "min": 6
            },
            {
              "campo": "kick",
              "min": 6
            }
          ]
        },
        {
          "campo": "stamina",
          "min": 5
        }
      ]
    },
    "preco": {
      "taijutsu": 4
    },
    "chi": 0,
    "fv": 0,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 6,
    "gm": false,
    "abertura": "Abertura: 1 Agravado. Manutenção: 2 Agravado",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "hachimon_tonkou_7": {
    "id": "hachimon_tonkou_7",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
        },
        {
          "campo": "jutsu.hachimon_tonkou_6",
          "min": 1
        },
        {
          "campo": "athletics",
          "min": 6
        },
        {
          "campo": "fv",
          "min": 8
        },
        {
          "campo": "aval.arco",
          "min": 1
        },
        {
          "campo": "aval.portoes",
          "min": 1
        }
      ]
    },
    "preco": {
      "taijutsu": 5
    },
    "chi": 0,
    "fv": 0,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 7,
    "gm": true,
    "abertura": "Abertura: 1 Agravado. Manutenção: 2 Agravado",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  },
  "hachimon_tonkou_8": {
    "id": "hachimon_tonkou_8",
    "req": {
      "e": [
        {
          "campo": "estilo",
          "igual": "taijutsu"
        },
        {
          "ou": [
            {
              "campo": "sensei",
              "min": 4
            },
            {
              "campo": "aval.arco",
              "min": 1
            }
          ]
        },
        {
          "campo": "jutsu.hachimon_tonkou_7",
          "min": 1
        },
        {
          "campo": "fv",
          "min": 8
        },
        {
          "campo": "aval.arco",
          "min": 1
        },
        {
          "campo": "aval.portoes",
          "min": 1
        }
      ]
    },
    "preco": {
      "taijutsu": 5
    },
    "chi": 0,
    "fv": 1,
    "vel": 0,
    "dano": null,
    "mov": null,
    "alcance": "Pessoal",
    "nivel": 8,
    "gm": true,
    "abertura": "Abertura: 1 FV. Sem manutenção. Desfecho fatal (ver regras)",
    "passiva": false,
    "origemDano": {
      "tipo": "nenhum"
    }
  }
};
export const basicas={
  "jab": [
    "punch",
    2,
    -1,
    0
  ],
  "strong": [
    "punch",
    0,
    1,
    0
  ],
  "fierce": [
    "punch",
    -1,
    3,
    -1
  ],
  "short": [
    "kick",
    1,
    0,
    0
  ],
  "forward": [
    "kick",
    0,
    2,
    -1
  ],
  "roundhouse": [
    "kick",
    -2,
    4,
    -1
  ]
};
