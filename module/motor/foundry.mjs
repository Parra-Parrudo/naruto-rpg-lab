import {regras,carta,impactoVento} from './motor.mjs'
import {getEffectiveTraitValue,getEffectiveManeuverStat} from '../helpers/effect-helpers.mjs'
const id=m=>m.system.sourceId
// Característica que não está na ficha vale 0 (a ficha pode omitir as zeradas).
const tracos=Object.fromEntries(['strength','dexterity','stamina','wits','intelligence','punch','kick','focus','athletics'].map(k=>[k,0]))
// Condições e efeitos ativos (Derrubado, bônus etc.) valem também para as cartas do motor.
const comEfeitos=(actor,m,tipo,valor)=>getEffectiveManeuverStat(actor,m,tipo,valor).value
export function visivel(actor,m){
 const r=regras[id(m)]
 return !r?.passiva&&(!r?.nivel||!actor.items.some(i=>regras[id(i)]?.nivel>r.nivel))
}
function perfil(actor,m){
 const cfg=actor.getFlag?.('naruto-rpg-lab','nrpg2a')??{}
 const recursos=actor.system.resources
 const s={...tracos,jutsus:[],chi:recursos.chi.value,fv:recursos.willpower.value,liberado:m.system.gmUnlocked===true,eterno:cfg.eterno===true}
 for(const i of actor.items){
  if(i.type==='specialManeuver')s.jutsus.push(id(i))
  else if(['attribute','technique','background'].includes(i.type)&&id(i))
   s[id(i)]=getEffectiveTraitValue(actor,id(i),i.system.value??0).value
 }
 const total=s.afinidade_elemental??0,els=['agua','terra','raio','fogo','vento'],tem=els.filter(e=>cfg['af_'+e]>0)
 // Com um só elemento, o valor do Antecedente é o dele, inclusive o que foi treinado em jogo.
 for(const e of els)s['af_'+e]=tem.length===1&&tem[0]===e?total:Math.min(total,cfg['af_'+e]??0)
 return s
}
function pedir(txt,padrao){
 const valor=globalThis.prompt(txt,String(padrao))
 if(!valor?.trim())throw Error('Seleção cancelada')
 return valor.trim()
}
function opcoes(r,s){
 const v={}
 if(r.alternativas)v.tecnica=pedir('Soco (punch) ou Chute (kick)',s.punch>=3?'punch':'kick')
 if(r.usaBasica)v.basica=pedir('Manobra básica: jab, strong, fierce, short, forward ou roundhouse','jab')
 if(r.lancas)v.alvos=1 // valor provisório até a revelação
 if(r.fases){
  v.fase=pedir('Fase: criar ou incendiar','criar')
  if(v.fase==='incendiar'){
   v.turno=game.combat?.round??0
   v.criada=Number(pedir('Turno de criação da nuvem',v.turno-1))
   v.ativa=confirm('Nuvem ativa e usuário apto a agir?')
  }
 }
 if(r.desgaste){
  v.olho=pedir('Olho funcional: esquerdo ou direito','esquerdo')
  v.modo=pedir(v.olho==='direito'?'contato, auto, intangibilidade, manter, armas, busca ou interferencia':'defesa, parcial, integral ou interferencia',v.olho==='direito'?'contato':'parcial')
  if(['auto','integral'].includes(v.modo))v.ida=confirm('Ida? Cancelar indica retorno.')
  if(['integral','busca'].includes(v.modo))v.resistente=confirm('Resistente imobilizado?')
  if(['defesa','interferencia'].includes(v.modo))v.postura=true
  if(v.modo==='manter')v.ativa=confirm('Intangibilidade ativa?')
  if(v.modo==='armas')v.arma=Number(pedir('Modificador da arma',0))
 }
 if(r.nivel){
  v.de=Number(pedir('Portões já abertos',0))
  v.ate=Number(pedir('Abrir até qual Portão?',v.de+1))
 }
 return v
}
export function resolverSelecao(actor,m,p,opcao){
 const r=regras[id(m)]
 if(!r)return p
 try{
  if(!visivel(actor,m))throw Error('Carta indisponível')
  const s=perfil(actor,m),v=opcao??opcoes(r,s),c=carta(r.id,s,v)
  const resumo=[r.lancas?'Declarar alvos ao revelar':null,v.tecnica,v.basica,v.fase,v.modo,v.ate&&'Portão '+v.ate].filter(Boolean).join(' ')
  return {...p,calculatedSpeed:comEfeitos(actor,m,'speed',c.velocidade),calculatedDamage:c.bruto===null?0:comEfeitos(actor,m,'damage',c.bruto),
   calculatedMovement:r.mov===null&&!r.usaBasica&&!['intangibilidade','manter'].includes(c.modo)?c.movimento:comEfeitos(actor,m,'movement',c.movimento),
   chiCost:c.custo.chi,willpowerCost:c.custo.fv,motor:{...c,vento:r.vento&&s.jutsus.includes('elemento_natural_fuuton_vento_cortante')||false},
   notes:[resumo,c.desgaste&&'Desgaste '+c.desgaste,c.abertura&&JSON.stringify(c.abertura),c.manual&&'Conferir com o Narrador',p.notes].filter(Boolean).join(' • ')}
 }catch(e){ui.notifications.warn(e.message);return null}
}
export function rolagem(actor,c,name){
 if(c.manual||!c.origem||(c.declarados&&!c.confirmado))return null
 const lookup=k=>actor.items.find(i=>id(i)===k)?.id
 const {atributo,tecnica}=c.origem,item=actor.items.find(i=>id(i)===c.id)
 const mod=c.origem.mod+(item?comEfeitos(actor,item,'damage',c.bruto)-c.bruto:0)
 const alvo=game.user.targets.first()?.actor
 let abs=alvo?.getEffectiveSoak?.()??alvo?.system.combat?.soak??0
 if(c.declarados)abs=Math.max(0,abs-1)
 if(regras[c.id]?.vento){
  try{abs=impactoVento(abs,c.vento,Number(pedir('Absorção protegida da forma',0)),Number(pedir('Camada disponível do Escudo',0)))}
  catch(e){ui.notifications.warn(e.message);return null}
 }
 return {selectedTraitId:lookup(atributo),selectedTraitType:'attribute',preSelectedSecondTrait:lookup(tecnica),maneuverDamageModifier:mod,maneuverName:name,targetSoak:abs,targetName:alvo?.name,rollTitle:name,isDamageRoll:true}
}

export function declararGian(actor,selecionada){
 const m=actor.items.get(selecionada.itemId)
 const alvos=Number(pedir('Gian • alvos distintos declarados (1 a 3)',1))
 const c=carta(id(m),perfil(actor,m),{alvos})
 return {...selecionada,damage:comEfeitos(actor,m,'damage',c.bruto),motor:{...c,confirmado:true},notes:'Gian • '+alvos+' alvo(s) declarado(s). Uma rolagem por impacto.'}
}
