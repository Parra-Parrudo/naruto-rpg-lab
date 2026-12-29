import {montarLoja,prepararCompra,entregarCompra} from './loja.mjs'
import {regra50,visivel50,compra50} from "../motor/compra50.mjs";
import {ficha,validarCriador,baixar} from "../motor/nrpg2.mjs";
import {afinidades,faltam,rotulo,registro,NOMES} from "../motor/afinidade.mjs";
import {regras as regras2A,avaliar,maiorPortao,tetoCriacao} from "../motor/motor.mjs";
/**
 * Naruto RPG - Criador de Personagens Guiado
 * Cap. 3 do livro base. Distribuicao NORMAL travada nos pools; os 15 Pontos de Bonus
 * sao gastos numa ETAPA DEDICADA (modelo do app NarutoRPG_CharacterCreator).
 * Pools: Atributos 7/5/3 (base 1) | Habilidades 9/7/4 | Tecnicas 9 | Antecedentes 5 | Jutsus 7 PJ.
 * Custos de Bonus: atributo 5, habilidade 2, tecnica 5, antecedente 1, jutsu (PJ x4),
 * chakra 1, FV 1, saude 3, renome temp. 1.
 * Requer o Conteudo Oficial importado no mundo.
 */

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;
import { CLANS, CLAN_BY_NAME, clasDoFiltro, clanRequiredFor, EXIGE_CLA } from "../config/clans.mjs";

const BONUS_COST = { attrs: 5, abils: 2, techs: 5, bgs: 1, chakra: 1, willpower: 1, health: 3, tempRenown: 1 };
const JUTSU_BONUS_MULT = 4; // jutsu comprado com bonus custa (PJ x4)
const POOLS = { attrs: { primary: 7, secondary: 5, tertiary: 3 }, abils: { primary: 9, secondary: 7, tertiary: 4 } };
const TECH_POOL = 9, BG_POOL = 5, JUTSU_POOL = 7, BONUS_POOL = 15, RENOWN_POOL = 3;
const CAP_BASE = { attrs: 5, abils: 3, techs: 3, bgs: 5 };   // teto na distribuicao normal
const CAP_TOTAL = { attrs: 5, abils: 5, techs: tetoCriacao, bgs: 5 };  // teto com bonus somado
const SPECIAL_BG = new Set(["jinchuuriki", "selo_amaldicoado"]); // teto 3 na criacao
const RES_COST = { chakra: 1, willpower: 1, health: 3 };
const RES_CAP = { chakra: 20, willpower: 10, health: 20 };
const ATTR_CATS = ["physical", "social", "mental"];
const ABIL_CATS = ["talents", "skills", "knowledge"];
const BASICS_BY_TECH = { jab: "punch", strong: "punch", fierce: "punch", short: "kick", forward: "kick",
  roundhouse: "kick", block: "block", jab_slash: "armas_brancas", strong_slash: "armas_brancas",
  fierce_slash: "armas_brancas", arremesso_basico: "arremesso" };
const LAST_STEP = 7;
const ORDENS = {
  disponiveis: (a, b) => b.ok - a.ok,
  nome: () => 0,
  barato: (a, b) => a.preco - b.preco,
  caro: (a, b) => (b.preco % 99) - (a.preco % 99),
  tecnica: (a, b) => a.tecnica.localeCompare(b.tecnica),
  cla: (a, b) => (a.clan || "zz").localeCompare(b.clan || "zz"),
};
const ROTULO_ORDEM = { disponiveis: "Disponíveis primeiro", nome: "Nome", barato: "Menor custo", caro: "Maior custo", tecnica: "Técnica", cla: "Clã" };
const ROTULO_MOSTRAR = { cabem: "Que cabem nos pontos", posso: "Só os que posso comprar", todos: "Todos" };

const podeCriar = () => game.user.isGM || (game.user.can?.("ACTOR_CREATE") ?? false);

export class NarutoRpgChargen extends HandlebarsApplicationMixin(ApplicationV2) {
  constructor(options = {}) {
    super(options);
    this.cg = {
      step: 0, carrinho:{},
      profile: { name: "", concept: "", vila: "", time: "", cla: "", nindo: "" },
      styleId: null,
      prio: { attrs: { physical: "primary", social: "secondary", mental: "tertiary" },
              abils: { talents: "primary", skills: "secondary", knowledge: "tertiary" } },
      attrs: {}, abils: {}, techs: {}, bgs: {},
      jutsus: [],
      renown: { honor: 2, glory: 1 },
      bonus: { attrs: {}, abils: {}, techs: {}, bgs: {}, jutsus: [],
               chakra: 0, willpower: 0, health: 0, tempHonor: 0, tempGlory: 0 },
      filter: "", bfilter: "", filterCat: "", filterClan: "", bfilterCat: "", bfilterClan: "", mostrar: "cabem", ordem: "disponiveis",
    };
    this._loadWorldData();
  }

  static DEFAULT_OPTIONS = {
    id: "nrpg-chargen",
    classes: ["naruto-rpg-lab", "nrpg-chargen"],
    window: { title: "NARUTO_RPG.Chargen.title", icon: "fas fa-user-ninja", resizable: true },
    position: { width: 880, height: 740 },
    actions: {
      nextStep: NarutoRpgChargen._onNext,
      prevStep: NarutoRpgChargen._onPrev,
      adjust: NarutoRpgChargen._onAdjust,
      adjustBonus: NarutoRpgChargen._onAdjustBonus,
      pickStyle: NarutoRpgChargen._onPickStyle,
      toggleJutsu: NarutoRpgChargen._onToggleJutsu,
      toggleBonusJutsu: NarutoRpgChargen._onToggleBonusJutsu,
      finish: NarutoRpgChargen._onFinish,
      exportar: NarutoRpgChargen._exportar,
    },
  };

  static PARTS = { body: { template: "systems/naruto-rpg-lab/templates/apps/chargen.hbs", scrollable: [".nrpg-cg-body"] } };

  /* ------------------------- dados do mundo ------------------------- */
  _loadWorldData() {
    const byType = (t) => game.items.filter((i) => i.type === t && i.system.sourceId);
    this.attributes = byType("attribute");
    this.abilities = byType("ability");
    this.techniques = byType("technique");
    this.backgrounds = byType("background");
    this.styles = byType("fightingStyle");
    this.maneuvers = byType("specialManeuver").filter((m) => !(m.system.sourceId in BASICS_BY_TECH) && m.system.sourceId !== "movement");
    this.ready = this.attributes.length >= 9 && this.techniques.length >= 6 && this.styles.length >= 1;
  }

  _bySource(list, id) { return list.find((i) => i.system.sourceId === id); }

  /* ------------------------- valores base/bonus/total ------------------------- */
  _capBase(pool, id) { return (pool === "bgs" && SPECIAL_BG.has(id)) ? 3 : CAP_BASE[pool]; }
  _capTotal(pool, id) { return id==="afinidade_elemental" ? 25 : (pool === "bgs" && SPECIAL_BG.has(id)) ? 3 : CAP_TOTAL[pool]; }
  _base(pool, id) { return (pool === "attrs" ? 1 : 0) + (this.cg[pool][id] ?? 0); }
  _bonusOf(pool, id) { return this.cg.bonus[pool][id] ?? 0; }
  _total(pool, id) { return this._base(pool, id) + this._bonusOf(pool, id); }

  _catOf(pool, id) {
    const list = pool === "attrs" ? this.attributes : this.abilities;
    return this._bySource(list, id)?.system.category;
  }

  _finalChakra() { const st = this._bySource(this.styles, this.cg.styleId); return (st?.system.initialChi ?? 0) + this.cg.bonus.chakra; }
  _finalWillpower() { const st = this._bySource(this.styles, this.cg.styleId); return (st?.system.initialWillpower ?? 0) + this.cg.bonus.willpower; }
  _finalHealth() { return 10 + this.cg.bonus.health; }

  /* ------------------------- motor de pontos ------------------------- */
  calc() {
    const s = this.cg;
    const c = { cat: {}, bonusSpent: 0 };

    // pools de atributos/habilidades por categoria (apenas incrementos base)
    for (const pool of ["attrs", "abils"]) {
      const cats = pool === "attrs" ? ATTR_CATS : ABIL_CATS;
      for (const cat of cats) {
        const limit = POOLS[pool][s.prio[pool][cat]];
        let used = 0;
        for (const [id, n] of Object.entries(s[pool])) if (this._catOf(pool, id) === cat) used += n;
        c.cat[`${pool}.${cat}`] = { used, limit };
      }
    }
    // tecnicas / antecedentes (pool unico)
    for (const [pool, limit] of [["techs", TECH_POOL], ["bgs", BG_POOL]]) {
      const used = Object.values(s[pool]).reduce((a, b) => a + b, 0);
      c.cat[pool] = { used, limit };
    }
    // Pontos de Jutsu (pool fixo 7)
    const pjUsed = s.jutsus.reduce((a, j) => a + (this._jutsuCost(j) ?? 0), 0);
    c.jutsu = { used: pjUsed, limit: JUTSU_POOL, over: Math.max(0, pjUsed - JUTSU_POOL) };

    // Pontos de Bonus gastos
    let bs = 0;
    for (const n of Object.values(s.bonus.attrs)) bs += n * BONUS_COST.attrs;
    for (const n of Object.values(s.bonus.abils)) bs += n * BONUS_COST.abils;
    for (const n of Object.values(s.bonus.techs)) bs += n * BONUS_COST.techs;
    for (const n of Object.values(s.bonus.bgs)) bs += n * BONUS_COST.bgs;
    for (const j of s.bonus.jutsus) bs += (this._jutsuCost(j) ?? 0) * JUTSU_BONUS_MULT;
    bs += s.bonus.chakra * BONUS_COST.chakra + s.bonus.willpower * BONUS_COST.willpower +
          s.bonus.health * BONUS_COST.health + (s.bonus.tempHonor + s.bonus.tempGlory) * BONUS_COST.tempRenown;
    c.bonusSpent = bs;
    c.bonusLeft = BONUS_POOL - bs;
    c.renownSpent = s.renown.honor + s.renown.glory;
    return c;
  }

  _lab(m){
    const c=this.cg,s={criacao:true,cla:c.profile.cla,estilo:c.styleId,fv:this._finalWillpower(),jutsus:[...c.jutsus,...c.bonus.jutsus],liberado:m.system.gmUnlocked===true,aval:{}};
    for(const k of ['punch','kick','focus','athletics'])s[k]=this._total('techs',k);
    s.stamina=this._total('attrs','stamina');
    for(const k of ['artefato','cla_notavel','contrato_invocacao','sensei'])s[k]=this._total('bgs',k);
    if(c.lab2A){
      s.aval=game.user.isGM?c.lab2A:{};
      for(const k of ['agua','terra','raio','fogo','vento'])s['af_'+k]=Math.min(c.lab2A['af_'+k]||0,this._total('bgs','afinidade_elemental'))
    }
    const r=regras2A[m.system.sourceId],a=avaliar(r,s);return a
  }
  /* ------------------------- exigências do clã ------------------------- */
  _minCla(id) { return EXIGE_CLA[this.cg.profile.cla]?.min?.[id] ?? 0; }
  /** Ao escolher o clã, compra o que ele exige; se faltar ponto, devolve os outros Antecedentes. */
  _aplicarCla(nome) {
    const s = this.cg, antes = EXIGE_CLA[s.profile.cla];
    for (const id of Object.keys(antes?.min ?? {})) delete s.bgs[id];
    s.profile.cla = nome;
    const r = EXIGE_CLA[nome];
    if (!r) { this._pruneBrokenJutsus(); return; }
    const alvo = { ...r.min, ...(r.inicial ?? {}) };
    for (const [id, n] of Object.entries(alvo)) s.bgs[id] = Math.max(s.bgs[id] ?? 0, n);
    let excesso = Object.values(s.bgs).reduce((a, b) => a + b, 0) - BG_POOL;
    for (const id of Object.keys(s.bgs)) {
      if (excesso <= 0 || id in alvo) continue;
      const tira = Math.min(excesso, s.bgs[id]); s.bgs[id] -= tira; excesso -= tira;
    }
    this._pruneBrokenJutsus();
  }
  /** O que ainda falta para o clã escolhido (lista vazia = cumprido). */
  _faltaCla() {
    const r = EXIGE_CLA[this.cg.profile.cla], cfg = this.cg.lab2A ?? {}, falta = [];
    for (const [id, n] of Object.entries(r?.min ?? {})) if (this._total("bgs", id) < n) falta.push(`${this._bySource(this.backgrounds, id)?.name ?? id} ${n}`);
    if (r?.af && !r.af.some((o) => Object.entries(o).every(([e, n]) => (cfg["af_" + e] ?? 0) >= n)))
      falta.push("Afinidade " + r.af.map((o) => Object.entries(o).map(([e, n]) => `${NOMES[e]} ${n}`).join(" e ")).join(", ou "));
    return falta;
  }
  /** "jutsu.x 1 ou cla Uzumaki" vira "X ou Clã Uzumaki" */
  _legivel(texto) {
    const partes = texto.split(" ou ").map((p) => p.split(" + ").map((t) => {
      const x = t.match(/^(\S+) (.+)$/);
      if (!x) return t;
      const [, k, v] = x;
      if (k.startsWith("jutsu.")) return (this._bySource(this.maneuvers, k.slice(6))?.name ?? k.slice(6)).split(" (")[0];
      if (k === "cla") return `Clã ${v}`;
      if (k === "estilo") return `estilo ${this._bySource(this.styles, v)?.name ?? v}`;
      if (k === "fv") return `Força de Vontade ${v}`;
      if (k.startsWith("af_")) return `Afinidade ${NOMES[k.slice(3)] ?? k.slice(3)} ${v}`;
      if (k.startsWith("aval.")) return "Autorização do Narrador";
      const item = this._bySource([...this.attributes, ...this.abilities, ...this.techniques, ...this.backgrounds], k);
      return item ? `${item.name} ${v}` : t;
    }).join(" + "));
    return partes.length > 5 ? `${partes.slice(0, 3).join(" ou ")} ou outra equivalente` : partes.join(" ou ");
  }
  _compra50(m) {
    const c=this.cg, id=m.system.sourceId;
    const s={cla:c.profile.cla, estilo:c.styleId, fv:this._finalWillpower(),
      jutsus:[...c.jutsus,...c.bonus.jutsus], liberado:m.system.gmUnlocked===true};
    for (const [pool,list] of [["attrs",this.attributes],["techs",this.techniques],["abils",this.abilities],["bgs",this.backgrounds]])
      for (const item of list) {
        const key=item.system.sourceId;
        if (!Object.hasOwn(s,key) && key!=="__proto__") s[key]=this._total(pool,key);
      }
    for (const k of ["agua","terra","raio","fogo","vento"])
      s["af_"+k]=Math.min(c.lab2A?.["af_"+k]||0,s.afinidade_elemental||0);
    return compra50(id,s);
  }
  _jutsuCost(id) {
    if(regra50(id)){
      const item=this._bySource(this.maneuvers,id);
      return item ? this._compra50(item).custo : null;
    }
    if(regras2A[id])return this._lab(this._bySource(this.maneuvers,id)).custo;
    const m = this._bySource(this.maneuvers, id);
    if (!m) return null;
    const sc = m.system.stylePowerPointCosts ?? {};
    const d = m.system.defaultPowerPointCost ?? 0;
    let custo = (this.cg.styleId && sc[this.cg.styleId] != null) ? sc[this.cg.styleId] : d > 0 ? d : null;
    // "Clã Nara 2, Ninjutsu 3, Outros 5": membro do clã com Clã Notável 3 paga o preço do clã.
    const doCla = (m.system.notes ?? "").match(/Pontos de Jutsu:[^|]*?(?:Clã|Linhagem) ([^\d|,;]+?) (\d)/);
    if (doCla && this.cg.profile.cla && custo !== null && this._total("bgs", "cla_notavel") >= 3 &&
        (clanRequiredFor(id) === this.cg.profile.cla || doCla[1] === this.cg.profile.cla)) custo = Math.min(custo, Number(doCla[2]));
    const af = afinidades(m);
    return af?.opcional && custo > 1 && !faltam(af, this.cg.lab2A).length ? custo - 1 : custo;
  }

  _checkPrereqs(m) { if(regra50(m.system.sourceId))return this._compra50(m).falta;  if(regras2A[m.system.sourceId])return this._lab(m).falta;
    const s = this.cg;
    const has = (id) => s.jutsus.includes(id) || s.bonus.jutsus.includes(id);
    const missing = [];
    for (const p of m.system.prerequisites ?? []) {
      if (p.type === "maneuver" || p.requiredManeuverId) {
        const rid = p.requiredManeuverId ?? p.id;
        const okBasic = rid in BASICS_BY_TECH ? this._total("techs", BASICS_BY_TECH[rid]) >= 1 : false;
        const okMove = rid === "movement";
        if (!has(rid) && !okBasic && !okMove) {
          const req = this._bySource(this.maneuvers, rid);
          missing.push(req?.name ?? rid);
        }
      } else {
        const tid = p.id ?? p.traitId;
        if (tid === "afinidade_elemental") continue;
        const min = p.value ?? p.minimumValue ?? 1;
        let val = 0;
        if (this._bySource(this.attributes, tid)) val = this._total("attrs", tid);
        else if (this._bySource(this.abilities, tid)) val = this._total("abils", tid);
        else if (this._bySource(this.techniques, tid)) val = this._total("techs", tid);
        else if (this._bySource(this.backgrounds, tid)) val = this._total("bgs", tid);
        if (val < min) {
          const item = this._bySource([...this.attributes, ...this.abilities, ...this.techniques, ...this.backgrounds], tid);
          missing.push(`${item?.name ?? tid} ${min}`);
        }
      }
    }
    const af = afinidades(m);
    if (af && !af.opcional) missing.push(...faltam(af, s.lab2A).map(rotulo));
    // Gate de cla: jutsus exclusivos exigem o cla correspondente selecionado
    const reqClan = clanRequiredFor(m.system.sourceId);
    if (reqClan && s.profile.cla !== reqClan) missing.push(`Cla ${reqClan}`);
    // Gate do GM: jutsus lendarios (gmLocked) so entram apos o Narrador liberar o Item (system.gmUnlocked)
    if (m.system.gmLocked === true && m.system.gmUnlocked !== true) missing.push("Liberacao do GM");
    return missing;
  }

  /** Lista TODOS os requisitos de um jutsu (atendidos ou nao) para exibicao clara. */
  _jutsuRequirements(m) {
    if(regra50(m.system.sourceId)){
      const a=this._compra50(m);
      const livro={label:(m.system.notes??"").split("Pré-requisitos: ").pop() || "Ver regra",met:a.ok};
      return a.ok ? [livro] : [livro,{label:"Falta: "+[...new Set(a.falta.map((f)=>this._legivel(f)))].join(", "),met:false}];
    }
 if(regras2A[m.system.sourceId]){const a=this._lab(m);return [{label:a.ok ? "Requisitos atendidos" : [...new Set(a.falta.map((f)=>this._legivel(f)))].join(", "),met:a.ok}]};
    const s = this.cg;
    const all = [...this.attributes, ...this.abilities, ...this.techniques, ...this.backgrounds];
    const reqs = [];
    for (const p of m.system.prerequisites ?? []) {
      if (p.type === "maneuver" || p.requiredManeuverId) {
        const rid = p.requiredManeuverId ?? p.id;
        const req = this._bySource(this.maneuvers, rid);
        const met = s.jutsus.includes(rid) || s.bonus.jutsus.includes(rid)
          || (rid in BASICS_BY_TECH && this._total("techs", BASICS_BY_TECH[rid]) >= 1) || rid === "movement";
        reqs.push({ label: `Jutsu: ${req?.name ?? rid}`, met });
      } else {
        const tid = p.id ?? p.traitId;
        if (tid === "afinidade_elemental") continue;
        const min = p.value ?? p.minimumValue ?? 1;
        let val = 0;
        if (this._bySource(this.attributes, tid)) val = this._total("attrs", tid);
        else if (this._bySource(this.abilities, tid)) val = this._total("abils", tid);
        else if (this._bySource(this.techniques, tid)) val = this._total("techs", tid);
        else if (this._bySource(this.backgrounds, tid)) val = this._total("bgs", tid);
        const name = this._bySource(all, tid)?.name ?? tid;
        reqs.push({ label: `${name} ${min}`, met: val >= min });
      }
    }
    const af = afinidades(m);
    if (af) {
      const falta = faltam(af, s.lab2A);
      for (const x of af.lista) reqs.push({ label: rotulo(x) + (af.opcional ? " (opcional: −1 PJ)" : ""), met: !falta.includes(x) });
    }
    const reqClan = clanRequiredFor(m.system.sourceId);
    if (reqClan) reqs.push({ label: `Cla ${reqClan}`, met: s.profile.cla === reqClan });
    if (m.system.gmLocked === true) reqs.push({ label: "\uD83D\uDD12 Liberacao do GM", met: m.system.gmUnlocked === true });
    return reqs;
  }

  /* ------------------------- contexto ------------------------- */
  async _prepareContext() {
    const s = this.cg;
    const c = this.calc();
    const L = (k) => game.i18n.localize(`NARUTO_RPG.Chargen.${k}`);
    const style = s.styleId ? this._bySource(this.styles, s.styleId) : null;
    const claName = s.profile.cla || "";
    const selectedClan = CLAN_BY_NAME[claName] || null;
    const clanOpt = (c) => ({ name: c.name, emoji: c.emoji, selected: c.name === claName });
    const clanBase = CLANS.filter((c) => !c.expansion).map(clanOpt);
    const clanExp = CLANS.filter((c) => c.expansion).map(clanOpt);

    const prioOptions = (pool) => ["primary", "secondary", "tertiary"].map((p) => ({ key: p, label: `${L(`prio_${p}`)} (${POOLS[pool][p]})` }));
    const catLabel = (key) => game.i18n.localize(CONFIG.NARUTO_RPG.maneuverCategories?.[key] ?? "NARUTO_RPG.Maneuver.Categories.other");

    // linhas da distribuicao normal (mostram o valor BASE)
    const baseRows = (pool, list) => list.map((i) => ({
      id: i.system.sourceId, name: i.name, value: this._base(pool, i.system.sourceId), pool,
      desc: i.system.description || "",
    }));
    // linhas da etapa de bonus (mostram o TOTAL e o quanto veio de bonus)
    const bonusRows = (pool, list) => list.map((i) => {
      const id = i.system.sourceId;
      return { id, name: i.name, pool, total: this._total(pool, id), bonus: this._bonusOf(pool, id),
        desc: i.system.description || "",
        canInc: this._total(pool, id) < this._capTotal(pool, id) && c.bonusLeft >= BONUS_COST[pool],
        canDec: this._bonusOf(pool, id) > 0 };
    });

    // catalogo de jutsus (pool) e jutsus de bonus, com filtros por texto/tecnica/cla
    const aliases = new Map();
    for (const m of this.maneuvers) {
      const ref=regra50(m.system.sourceId)?.alias;
      if(ref) aliases.set(ref,(aliases.get(ref)??"")+" "+m.name.toLowerCase());
    }
    const buildJutsuRows = (selectedList, f, isBonus) => this.maneuvers
      .filter((m) => {
        if (!visivel50(m.system.sourceId)) return false;
        const txt = (f.text ?? "").toLowerCase();
        if (txt && !(m.name.toLowerCase()+(aliases.get(m.system.sourceId)??"")).includes(txt)) return false;
        if (f.cat && (m.system.category || "other") !== f.cat) return false;
        if (f.clan && !clasDoFiltro(m.system.sourceId).includes(f.clan)) return false;
        return true;
      })
      .map((m) => {
        const id = m.system.sourceId;
        const cost = this._jutsuCost(id);
        const miss = this._checkPrereqs(m);
        const inOther = isBonus ? s.jutsus.includes(id) : s.bonus.jutsus.includes(id);
        const selected = selectedList.includes(id);
        const payCost = isBonus ? (cost != null ? cost * JUTSU_BONUS_MULT : null) : cost;
        const affordable = isBonus ? (payCost != null && c.bonusLeft >= payCost) : (cost != null && c.jutsu.used + cost <= JUTSU_POOL);
        return { id, name: m.name, category: catLabel(m.system.category), cost, payCost,
          costLabel: isBonus ? (payCost != null ? `${payCost}⭐` : "—") : (cost != null ? `${cost} PJ` : "—"),
          action: isBonus ? "toggleBonusJutsu" : "toggleJutsu",
          unavailable: cost === null, missing: miss, missingText: miss.join(", "),
          reqs: this._jutsuRequirements(m),
          desc: m.system.description || "", rules: m.system.ruleSummary || "",
          chi: m.system.chiCost || 0, wp: m.system.willpowerCost || 0,
          clan: clasDoFiltro(id).join(" / "),
          semPontos: !selected && cost !== null && !affordable, tecnica: catLabel(m.system.category), preco: payCost ?? 99,
          selected, inOther, ok: cost !== null && miss.length === 0 && !inOther && affordable };
      })
      .filter((j) => j.selected || s.mostrar === "todos" || (!j.semPontos && (s.mostrar !== "posso" || j.ok)))
      .sort((a, b) => (b.selected - a.selected) || ORDENS[s.ordem](a, b) || a.name.localeCompare(b.name));

    // opcoes de filtro de jutsu (tecnica/cla)
    const catsPresent = [...new Set(this.maneuvers.map((m) => m.system.category || "other"))];
    const clansPresent = [...new Set(this.maneuvers.flatMap((m) => clasDoFiltro(m.system.sourceId)))].sort();
    const catOpts = (sel) => catsPresent.map((k) => ({ key: k, label: catLabel(k), selected: k === sel }));
    const clanFOpts = (sel) => clansPresent.map((n) => ({ name: n, selected: n === sel }));

    const linhas = buildJutsuRows(s.jutsus, { text: s.filter, cat: s.filterCat, clan: s.filterClan }, false);

    return {
      ready: this.ready,
      state: s, calc: c,
      steps: [0,1,2,3,4,5,6,7].map((i) => ({ i, label: i===7?"Loja":(i === 6 ? L("step6") : L(`step${i}`)), active: i === s.step, done: i < s.step })),
      isStep: Object.fromEntries([0,1,2,3,4,5,6,7].map((i) => [i, s.step === i])),
      styles: this.styles.map((st) => ({ id: st.system.sourceId, name: st.name, chi: st.system.initialChi, wp: st.system.initialWillpower, selected: st.system.sourceId === s.styleId })),
      clanBase, clanExp, selectedClan,
      styleDesc: style?.system?.description ?? "",
      attrsByCat: ATTR_CATS.map((cat) => ({
        cat, label: game.i18n.localize(`NARUTO_RPG.Categories.${cat}`), prioKey: `attrs.${cat}`,
        prioOptions: prioOptions("attrs").map((o) => ({ ...o, selected: o.key === s.prio.attrs[cat] })),
        pool: c.cat[`attrs.${cat}`], rows: baseRows("attrs", this.attributes.filter((a) => a.system.category === cat)),
      })),
      abilsByCat: ABIL_CATS.map((cat) => ({
        cat, label: game.i18n.localize(`NARUTO_RPG.Categories.${cat}`), prioKey: `abils.${cat}`,
        prioOptions: prioOptions("abils").map((o) => ({ ...o, selected: o.key === s.prio.abils[cat] })),
        pool: c.cat[`abils.${cat}`], rows: baseRows("abils", this.abilities.filter((a) => a.system.category === cat)),
      })),
      techRows: baseRows("techs", this.techniques),
      bgRows: baseRows("bgs", this.backgrounds).map((r) => {
        const min = this._minCla(r.id);
        return min ? { ...r, travado: r.value <= min, motivo: `Clã ${claName} exige ${min}${EXIGE_CLA[claName].nota ? " • " + EXIGE_CLA[claName].nota : ""}` } : r;
      }),
      faltaCla: this._faltaCla().join(" • "),
      jutsuRows: linhas.slice(0, 80), jutsuTotal: linhas.length, jutsuMostra: Math.min(80, linhas.length),
      ordemOptions: Object.entries(ROTULO_ORDEM).map(([key, label]) => ({ key, label, selected: key === s.ordem })),
      mostrarOptions: Object.entries(ROTULO_MOSTRAR).map(([key, label]) => ({ key, label, selected: key === s.mostrar })),
      jutsuResta: JUTSU_POOL - c.jutsu.used,
      jutsuCatOptions: catOpts(s.filterCat), jutsuClanOptions: clanFOpts(s.filterClan),
      // bonus step data
      bonusAttrs: bonusRows("attrs", this.attributes),
      bonusAbils: bonusRows("abils", this.abilities),
      bonusTechs: bonusRows("techs", this.techniques),
      bonusBgs: bonusRows("bgs", this.backgrounds),
      bonusJutsuRows: buildJutsuRows(s.bonus.jutsus, { text: s.bfilter, cat: s.bfilterCat, clan: s.bfilterClan }, true).slice(0, 80),
      bjutsuCatOptions: catOpts(s.bfilterCat), bjutsuClanOptions: clanFOpts(s.bfilterClan),
      resChakra: this._finalChakra(), resWillpower: this._finalWillpower(), resHealth: this._finalHealth(),
      style,
      finalChakra: this._finalChakra(), finalWillpower: this._finalWillpower(), finalHealth: this._finalHealth(),
      podeCriar: podeCriar(),
      canFinish: this.ready && c.bonusLeft >= 0 && c.jutsu.over === 0 && c.renownSpent <= RENOWN_POOL && !!s.profile.name && !!s.styleId && !this._faltaCla().length,
      isLastStep: s.step === LAST_STEP,
      isFirstStep: s.step === 0,
    };
  }

  /* ------------------------- listeners ------------------------- */
  _onRender(context, options) {
    super._onRender?.(context, options);
    if(this.cg.step===7){const root=this.element.querySelector(".mercado54");if(root)montarLoja(root,this.cg)}
    if(this.cg.step>=4){
      const tab=this.element.querySelector('.nrpg-cg-jutsus');
      if(tab){
        const box=document.createElement('details'),title=document.createElement('summary');
        box.open=true;title.textContent='Afinidades por elemento • pontos disponíveis '+this._total('bgs','afinidade_elemental');box.append(title);
        const cfg=this.cg.lab2A??={};
        for(const [k,t] of Object.entries({af_agua:'Água',af_terra:'Terra',af_raio:'Raio',af_fogo:'Fogo',af_vento:'Vento',sapos:'Contrato de Sapos',hashirama:'Linhagem de Hashirama',enxerto:'Enxerto autorizado',obito:'Mangekyō de Obito',arco:'Arco dedicado',portoes:'Autorização dos Portões',eterno:'Mangekyō Eterno'})){
          if(!k.startsWith('af_')&&!game.user.isGM)continue;
          const l=document.createElement('label'),x=document.createElement('input');l.textContent=' '+t;
          if(k.startsWith('af_')){x.type='number';x.min=0;x.max=5;x.value=cfg[k]??0}
          else{x.type='checkbox';x.checked=cfg[k]===true}
          x.onchange=()=>{cfg[k]=x.type==='checkbox'?x.checked:Math.max(0,Math.min(5,Math.trunc(x.valueAsNumber||0)));this.render()};
          l.append(x);box.append(l);
        }
        tab.before(box)
      }
    }

    this.element.querySelectorAll("[data-field]").forEach((el) => {
      el.addEventListener("change", (ev) => {
        foundry.utils.setProperty(this.cg, ev.currentTarget.dataset.field, ev.currentTarget.value);
      });
    });
    this.element.querySelectorAll("[data-prio]").forEach((el) => {
      el.addEventListener("change", (ev) => {
        const [pool, cat] = ev.currentTarget.dataset.prio.split(".");
        const newP = ev.currentTarget.value;
        const prio = this.cg.prio[pool];
        const other = Object.keys(prio).find((k) => k !== cat && prio[k] === newP);
        if (other) prio[other] = prio[cat];
        prio[cat] = newP;
        this.render();
      });
    });
    const bindSearch = (sel, key) => {
      const el = this.element.querySelector(sel);
      if (!el) return;
      el.addEventListener("input", (ev) => {
        this.cg[key] = ev.currentTarget.value;
        clearTimeout(this._ft);
        this._ft = setTimeout(() => this.render(), 250);
      });
    };
    bindSearch(".nrpg-jutsu-search", "filter");
    bindSearch(".nrpg-bjutsu-search", "bfilter");
    const claSel = this.element.querySelector("[data-cla-select]");
    if (claSel) claSel.addEventListener("change", (ev) => { this._aplicarCla(ev.currentTarget.value); this.render(); });
    this.element.querySelectorAll("[data-jfilter]").forEach((el) => {
      el.addEventListener("change", (ev) => { this.cg[ev.currentTarget.dataset.jfilter] = ev.currentTarget.value; this.render(); });
    });
  }

  static _onNext() { if (this.cg.step < LAST_STEP) { this.cg.step++; this.render(); } }
  static _onPrev() { if (this.cg.step > 0) { this.cg.step--; this.render(); } }

  /** distribuicao NORMAL (travada no pool) + renome */
  static _onAdjust(event, target) {
    const { pool, id } = target.dataset;
    const delta = Number(target.dataset.delta);
    const s = this.cg;
    if (pool === "renown") {
      const next = Math.max(0, (s.renown[id] ?? 0) + delta);
      const other = id === "honor" ? "glory" : "honor";
      if (next + s.renown[other] <= RENOWN_POOL) s.renown[id] = next;
      this.render();
      return;
    }
    const c = this.calc();
    if (delta > 0) {
      if (this._base(pool, id) >= this._capBase(pool, id)) return; // teto do trait
      const catKey = (pool === "attrs" || pool === "abils") ? `${pool}.${this._catOf(pool, id)}` : pool;
      const cc = c.cat[catKey];
      if (cc && cc.used >= cc.limit) return; // pool esgotado -> use Pontos de Bonus
      s[pool][id] = (s[pool][id] ?? 0) + 1;
    } else {
      if (pool === "bgs" && this._base(pool, id) <= this._minCla(id)) return; // travado pelo clã
      s[pool][id] = Math.max(0, (s[pool][id] ?? 0) - 1);
    }
    this.render();
  }

  /** etapa de PONTOS DE BONUS (traits/recursos/renome temporario) */
  static _onAdjustBonus(event, target) {
    const { kind, pool, id } = target.dataset;
    const delta = Number(target.dataset.delta);
    const s = this.cg;
    const c = this.calc();
    if (kind === "trait") {
      if (delta > 0) {
        if (this._total(pool, id) >= this._capTotal(pool, id)) return;
        if (c.bonusLeft < BONUS_COST[pool]) return;
        s.bonus[pool][id] = (s.bonus[pool][id] ?? 0) + 1;
      } else {
        s.bonus[pool][id] = Math.max(0, (s.bonus[pool][id] ?? 0) - 1);
      }
    } else if (kind === "res") {
      const cost = RES_COST[id], cap = RES_CAP[id];
      const final = id === "chakra" ? this._finalChakra() : id === "willpower" ? this._finalWillpower() : this._finalHealth();
      if (delta > 0) {
        if (c.bonusLeft < cost || final >= cap) return;
        s.bonus[id] = (s.bonus[id] ?? 0) + 1;
      } else {
        s.bonus[id] = Math.max(0, (s.bonus[id] ?? 0) - 1);
      }
    } else if (kind === "renown") {
      if (delta > 0) {
        if (c.bonusLeft < BONUS_COST.tempRenown) return;
        s.bonus[id] = (s.bonus[id] ?? 0) + 1;
      } else {
        s.bonus[id] = Math.max(0, (s.bonus[id] ?? 0) - 1);
      }
    }
    this.render();
  }

  static _onPickStyle(event, target) {
    this.cg.styleId = target.dataset.styleId;
    this.render();
  }

  /** jutsus comprados com o POOL de Pontos de Jutsu (7) */
  static _onToggleJutsu(event, target) {
    const id = target.dataset.jutsuId;
    const s = this.cg;
    if (s.jutsus.includes(id)) {
      s.jutsus = s.jutsus.filter((j) => j !== id);
      this._pruneBrokenJutsus();
    } else {
      const m = this._bySource(this.maneuvers, id);
      if (!m || this._checkPrereqs(m).length || this._jutsuCost(id) === null || s.bonus.jutsus.includes(id)) return;
      const usados = this.calc().jutsu.used, custo = this._jutsuCost(id);
      if (usados + custo > JUTSU_POOL) {
        ui.notifications.warn(`Custa ${custo}, e restam ${Math.max(0, JUTSU_POOL - usados)} Pontos de Jutsu. Para ir além, use a etapa de Pontos de Bônus.`);
        return;
      }
      s.jutsus.push(id);
    }
    this.render();
  }

  /** jutsus comprados com PONTOS DE BONUS (PJ x4) */
  static _onToggleBonusJutsu(event, target) {
    const id = target.dataset.jutsuId;
    const s = this.cg;
    const c = this.calc();
    if (s.bonus.jutsus.includes(id)) {
      s.bonus.jutsus = s.bonus.jutsus.filter((j) => j !== id);
      this._pruneBrokenJutsus();
    } else {
      const m = this._bySource(this.maneuvers, id);
      const cost = this._jutsuCost(id);
      if (!m || cost === null || this._checkPrereqs(m).length || s.jutsus.includes(id)) return;
      if (c.bonusLeft < cost * JUTSU_BONUS_MULT) return;
      s.bonus.jutsus.push(id);
    }
    this.render();
  }

  /** remove jutsus cujos pre-requisitos deixaram de ser atendidos (encadeados) */
  _pruneBrokenJutsus() {
    const s = this.cg;
    let changed = true;
    while (changed) {
      changed = false;
      for (const list of ["jutsus", "bonus"]) {
        const arr = list === "jutsus" ? s.jutsus : s.bonus.jutsus;
        for (const jid of [...arr]) {
          const m = this._bySource(this.maneuvers, jid);
          if (m && this._checkPrereqs(m).length) {
            if (list === "jutsus") s.jutsus = s.jutsus.filter((x) => x !== jid);
            else s.bonus.jutsus = s.bonus.jutsus.filter((x) => x !== jid);
            changed = true;
          }
        }
      }
    }
  }

  _documento(){
    if(this.cg.profile.cla&&!Object.hasOwn(CLAN_BY_NAME,this.cg.profile.cla))throw Error("Clã desconhecido")
    prepararCompra(this.cg);
    const d=ficha(this.cg,this.nrpgId??=crypto.randomUUID())
    validarCriador(this)
    return d
  }
  static _exportar(){
    try {const d=this._documento();baixar('NRPG2-'+d.id+'.json',d)}
    catch(e){ui.notifications.warn(e.message)}
  }
  prepararAtor(d,atualizando=false){
    const s=this.cg
    validarCriador(this)
    const style = this._bySource(this.styles, s.styleId);
    const items = [];
    const pushTrait = (list, pool) => {
      for (const i of list) {
        const data = i.toObject();
        data.system.value = this._total(pool, i.system.sourceId);
        if (pool !== "bgs" || data.system.value > 0) items.push(data);
      }
    };
    pushTrait(this.attributes, "attrs");
    pushTrait(this.abilities, "abils");
    pushTrait(this.techniques, "techs");
    pushTrait(this.backgrounds, "bgs");
    items.push(style.toObject());
    const allJutsus = [...new Set([...s.jutsus, ...s.bonus.jutsus])];
    for (const jid of maiorPortao(allJutsus)) {
      const m = this._bySource(this.maneuvers, jid);
      if (m) items.push(m.toObject());
    }
    const allBasics = game.items.filter((i) => i.type === "specialManeuver" &&
      (i.system.sourceId in BASICS_BY_TECH || i.system.sourceId === "movement"));
    for (const b of allBasics) {
      const sid = b.system.sourceId;
      if (sid === "movement" || this._total("techs", BASICS_BY_TECH[sid]) >= 1) items.push(b.toObject());
    }
    const chi = this._finalChakra();
    const wp = this._finalWillpower();
    const hp = this._finalHealth();
    for(const i of items){
      delete i._id;delete i.folder;delete i.ownership;delete i._stats
      i.flags??={};i.flags['naruto-rpg-lab']={...(i.flags['naruto-rpg-lab']??{}),nrpg2Id:d.id}
      if(i.system.value!==undefined)i.flags['naruto-rpg-lab'].nrpg2Base=i.system.value
    }
    if(!atualizando)items.push(...entregarCompra(d,s));
    return {
        name: s.profile.name, type: "fighter", flags:{"naruto-rpg-lab":{nrpg2a:registro(s.lab2A),nrpg2Max:{health:hp,chi,willpower:wp}}},
        ownership: { [game.user.id]: CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER },
        system: {
          ryo:d.inicio.ryo,
          importData:{isImported:true,characterId:d.id,sourceVersion:"NRPG2",importedAt:new Date().toISOString()},
          profile: { characterName: s.profile.name, chronicleName: "", schoolName: s.profile.vila,
            fightingTeam: s.profile.time, stable: s.profile.cla, concept: s.profile.concept, signature: s.profile.nindo },
          resources: { health: { value: hp, max: hp }, chi: { value: chi + (allJutsus.includes("chakra_expandido_chakra_kakudai") ? Math.min(3, Math.max(0, 20 - chi)) : 0), max: chi }, willpower: { value: wp, max: wp } },
          renown: { honor: { permanent: s.renown.honor, temporary: s.bonus.tempHonor },
                    glory: { permanent: s.renown.glory, temporary: s.bonus.tempGlory } },
          experience: { total: 0, spent: 0 },
        },
        items,
    }
  }
  static async _onFinish(){
    try {
      if(!podeCriar())throw Error("Exporte a ficha e entregue ao Narrador")
      const d=this._documento()
      if([...game.actors].some(a=>a.system.importData?.characterId===d.id))throw Error("Ficha já criada")
      const actor = await Actor.create(this.prepararAtor(d), {nrpgResourcesPreset:true});

      ui.notifications.info(game.i18n.format("NARUTO_RPG.Chargen.created", { name: actor.name }));
      this.close();
      actor.sheet.render(true);
    } catch (e) {
      console.error("Naruto RPG | Chargen:", e);
      ui.notifications.error(e.message);
    }
  }
}

export async function openChargen() {
  let app;
  try {
    app = new NarutoRpgChargen();
  } catch (err) {
    console.error("Naruto RPG | Falha ao iniciar o Criador de Personagens:", err);
    ui.notifications.error(`Naruto RPG | Erro ao abrir o Criador: ${err.message}`);
    return;
  }

  if (!app.ready) {
    const counts = { atributos: app.attributes?.length ?? 0, tecnicas: app.techniques?.length ?? 0, estilos: app.styles?.length ?? 0 };
    console.warn("Naruto RPG | Criador indisponivel - Conteudo Oficial insuficiente no mundo.", counts);
    ui.notifications.warn(
      `Naruto RPG | Importe o Conteudo Oficial antes de criar personagens. ` +
      `Encontrado: ${counts.atributos} atributos (min 9), ${counts.tecnicas} tecnicas (min 6), ${counts.estilos} estilos (min 1).`,
      { permanent: true }
    );
    return;
  }

  try {
    await app.render({ force: true });
  } catch (err) {
    console.error("Naruto RPG | Falha ao renderizar o Criador de Personagens:", err);
    ui.notifications.error(`Naruto RPG | Erro ao renderizar o Criador: ${err.message}`, { permanent: true });
  }
}