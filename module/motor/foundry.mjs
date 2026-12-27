import {regras,carta,impactoVento} from './motor.mjs'
import {tela} from './janela.mjs'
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
async function pedir(titulo,campos){
 const v=await tela.perguntar(titulo,campos)
 if(!v)throw Error('Seleção cancelada')
 return v
}
const BASICAS=[['jab','Soco Rápido','punch'],['strong','Soco Forte','punch'],['fierce','Soco Feroz','punch'],['short','Chute Curto','kick'],['forward','Chute Frontal','kick'],['roundhouse','Chute Giratório','kick']]
async function opcoes(r,s,nome){
 const v={}
 if(r.alternativas){
  // Só pergunta quando há mesmo uma escolha.
  const op=[['punch','Soco'],['kick','Chute']].filter(([k])=>s[k]>=3)
  if(op.length>1)Object.assign(v,await pedir(nome+': usar qual golpe?',[{k:'tecnica',opcoes:op}]))
  else if(op.length)v.tecnica=op[0][0]
 }
 if(r.usaBasica)Object.assign(v,await pedir(nome+': qual manobra básica?',[{k:'basica',opcoes:BASICAS.filter(b=>s[b[2]]>0).map(b=>b.slice(0,2))}]))
 if(r.lancas)v.alvos=1 // valor provisório até a revelação
 if(r.fases){
  Object.assign(v,await pedir(nome,[{k:'fase',opcoes:[['criar','Criar a nuvem'],['incendiar','Incendiar a nuvem']]}]))
  if(v.fase==='incendiar'){
   v.turno=game.combat?.round??0
   Object.assign(v,await pedir('Incendiar a nuvem',[{k:'criada',rotulo:'Turno em que a nuvem foi criada',numero:Math.max(0,v.turno-1),min:0},{k:'ativa',rotulo:'A nuvem está ativa e o ninja pode agir',marca:true,valor:true}]))
  }
 }
 if(r.desgaste){
  Object.assign(v,await pedir(nome+': qual olho?',[{k:'olho',opcoes:[['esquerdo','Esquerdo'],['direito','Direito']]}]))
  Object.assign(v,await pedir(nome+': o que fazer?',[{k:'modo',opcoes:v.olho==='direito'
   ?[['contato','Transportar por contato'],['auto','Transportar a si mesmo'],['intangibilidade','Intangibilidade'],['manter','Manter intangibilidade'],['armas','Ejetar armas'],['busca','Busca remota'],['interferencia','Interferência']]
   :[['parcial','Ataque parcial'],['integral','Transporte integral'],['defesa','Defesa'],['interferencia','Interferência']]}]))
  const c=[]
  if(['auto','integral'].includes(v.modo))c.push({k:'sentido',rotulo:'Sentido',opcoes:[['ida','Ida'],['volta','Retorno']]})
  if(['integral','busca'].includes(v.modo))c.push({k:'resistente',rotulo:'Alvo resistente imobilizado',marca:true})
  if(v.modo==='manter')c.push({k:'ativa',rotulo:'A intangibilidade está ativa',marca:true,valor:true})
  if(v.modo==='armas')c.push({k:'arma',rotulo:'Modificador de dano da arma',numero:0})
  if(c.length)Object.assign(v,await pedir(nome,c))
  if(v.sentido)v.ida=v.sentido==='ida'
  if(['defesa','interferencia'].includes(v.modo))v.postura=true
 }
 if(r.nivel)Object.assign(v,await pedir(nome,[{k:'de',rotulo:'Portões já abertos',numero:0,min:0,max:7},{k:'ate',rotulo:'Abrir até o Portão',numero:1,min:1,max:r.nivel}]))
 return v
}
// Pergunta o que faltar e devolve a carta pronta (ou null, se cancelada).
export async function escolher(actor,m,p){
 const r=regras[id(m)]
 if(!r)return p
 try{
  if(!visivel(actor,m))throw Error('Carta indisponível')
  return resolverSelecao(actor,m,p,await opcoes(r,perfil(actor,m),m.name))
 }catch(e){ui.notifications.warn(e.message);return null}
}
export function resolverSelecao(actor,m,p,opcao){
 const r=regras[id(m)]
 if(!r)return p
 try{
  if(!visivel(actor,m))throw Error('Carta indisponível')
  const s=perfil(actor,m),v=opcao??{},c=carta(r.id,s,v)
  const resumo=[r.lancas?'Declarar alvos ao revelar':null,v.tecnica,v.basica,v.fase,v.modo,v.ate&&'Portão '+v.ate].filter(Boolean).join(' ')
  return {...p,calculatedSpeed:comEfeitos(actor,m,'speed',c.velocidade),calculatedDamage:c.bruto===null?0:comEfeitos(actor,m,'damage',c.bruto),
   calculatedMovement:r.mov===null&&!r.usaBasica&&!['intangibilidade','manter'].includes(c.modo)?c.movimento:comEfeitos(actor,m,'movement',c.movimento),
   chiCost:c.custo.chi,willpowerCost:c.custo.fv,motor:{...c,vento:r.vento&&s.jutsus.includes('elemento_natural_fuuton_vento_cortante')||false},
   notes:[resumo,c.desgaste&&'Desgaste '+c.desgaste,c.abertura&&JSON.stringify(c.abertura),c.manual&&'Conferir com o Narrador',p.notes].filter(Boolean).join(' • ')}
 }catch(e){ui.notifications.warn(e.message);return null}
}
export function rolagem(actor,c,name,forma=0,escudo=0){
 if(c.manual||!c.origem||(c.declarados&&!c.confirmado))return null
 const lookup=k=>actor.items.find(i=>id(i)===k)?.id
 const {atributo,tecnica}=c.origem,item=actor.items.find(i=>id(i)===c.id)
 const mod=c.origem.mod+(item?comEfeitos(actor,item,'damage',c.bruto)-c.bruto:0)
 const alvo=game.user.targets.first()?.actor
 let abs=alvo?.getEffectiveSoak?.()??alvo?.system.combat?.soak??0
 if(c.declarados)abs=Math.max(0,abs-1)
 if(regras[c.id]?.vento){
  try{abs=impactoVento(abs,c.vento,forma,escudo)}
  catch(e){ui.notifications.warn(e.message);return null}
 }
 return {selectedTraitId:lookup(atributo),selectedTraitType:'attribute',preSelectedSecondTrait:lookup(tecnica),maneuverDamageModifier:mod,maneuverName:name,targetSoak:abs,targetName:alvo?.name,rollTitle:name,isDamageRoll:true}
}

// Vento contra alvo com Absorção: pergunta as parcelas protegidas numa só janela.
export async function pedirRolagem(actor,c,name){
 const alvo=game.user.targets.first()?.actor
 let v={}
 if(regras[c.id]?.vento&&(alvo?.getEffectiveSoak?.()??0)>0){
  v=await tela.perguntar(name+' • Absorção de '+alvo.name,[{k:'forma',rotulo:'Parte que vem de forma de Bijuu',numero:0,min:0},{k:'escudo',rotulo:'Camadas do Escudo do Terceiro',numero:0,min:0,max:7}])
  if(!v)return undefined
 }
 return rolagem(actor,c,name,v.forma,v.escudo)
}
export async function declararGian(actor,selecionada){
 const m=actor.items.get(selecionada.itemId),s=perfil(actor,m)
 const {alvos:a}=await pedir(m.name+': quantos alvos diferentes?',[{k:'alvos',opcoes:[1,2,3].map(n=>[n,n+(n>1?' alvos':' alvo')+' • Dano '+comEfeitos(actor,m,'damage',carta(id(m),s,{alvos:n}).bruto)])}])
 const alvos=Number(a),c=carta(id(m),s,{alvos})
 return {...selecionada,damage:comEfeitos(actor,m,'damage',c.bruto),motor:{...c,confirmado:true},notes:'Gian • '+alvos+' alvo(s) declarado(s). Uma rolagem por impacto.'}
}
