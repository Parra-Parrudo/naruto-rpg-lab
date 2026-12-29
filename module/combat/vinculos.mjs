import {resolverVeneno,instalarMesa,ativos,atualizar,impede,pedirResistencia} from './mesa54.mjs'
import {definicoes} from '../motor/venenos54.mjs'
import {lamina,requisito} from './requisitos54.mjs'
import {perfis,agarra,repeteDano,ehSombra,alcance52,contato,queda,impactos} from '../motor/combate52.mjs'
import {tecnicas,nomes,escapeId,sustento,exigir,teste,disputa,alcance,fuga,banquete,inicial,bloqueio,obrigatoria,indecisos,livre,criar,retirar,cair,proxima} from '../motor/vinculos.mjs'
import {getEffectiveTraitValue,getEffectiveManeuverStat,collectRollModifiers} from '../helpers/effect-helpers.mjs'
import {tela} from '../motor/janela.mjs'
import {faltaSaldo} from './custos.mjs'
const ns='naruto-rpg-lab',flag='vinculos51'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const estado=c=>c?.getFlag?.(ns,flag)??inicial()
const salvar=(c,s)=>c.setFlag(ns,flag,s)
const sujeito=(c,id)=>c.combatants.get(id)
const nome=(c,id)=>esc(sujeito(c,id)?.name??'Alguém')
const obter=(p,it=p?.selectedManeuver?.itemId)=>p?.actor?.items?.get?.(it)
const idItem=m=>m?.getFlag?.(ns,'origemManual')?null:m?.system?.sourceId
const tipoItem=m=>Object.hasOwn(tecnicas,idItem(m))?tecnicas[idItem(m)]:null
export const tipoCarta=p=>tipoItem(obter(p))
export const impedido=p=>bloqueio(estado(p?.parent),p?.id,p?.parent?.round)||(p?.actor?impede(p.actor):null)
// O que este ninja prende e ainda não decidiu; e quem o prende e ainda não decidiu
export const aDecidir=p=>indecisos(estado(p?.parent),p?.parent?.round).filter(e=>e.dono===p.id)
const aguarda=p=>indecisos(estado(p?.parent),p?.parent?.round).find(e=>e.alvo===p.id)
export const faltaDecidir=c=>indecisos(estado(c),c.round).length>0
export function pendente(p){
 const t=tipoCarta(p),c=p.parent
 if(!t||!p.maneuverRevealed||estado(c).usos.includes(p.id))return false
 const rep=obrigatoria(estado(c),p.id,c.round)
 return !rep||repeteDano(rep.tipo)
}
const avisar=m=>{ui.notifications.warn(m);return false}
export function podeEscolher(p,d){
 const ausente=requisito(p.actor,obter(p,d.itemId))
 if(ausente)return avisar(ausente)
 if(d.sustenta)return true
 const s=estado(p.parent),r=p.parent?.round,preso=impedido(p)
 if(preso)return avisar(p.name+' está sem ação neste turno: '+preso+'.')
 const w=aguarda(p)
 if(w)return avisar('Espere: '+(sujeito(p.parent,w.dono)?.name??'o oponente')+' ainda vai decidir se continua prendendo '+p.name+'.')
 if(aDecidir(p).length)return avisar('Antes, decida se continua prendendo o alvo ou se solta.')
 if(obrigatoria(s,p.id,r))return avisar('Você escolheu continuar prendendo. Para usar outra carta, solte o alvo pelo chat.')
 const t=tipoItem(obter(p,d.itemId))
 if(t==='lamina'&&s.elos.filter(x=>x.dono===p.id&&x.tipo===t).length>=2)return avisar('As duas lâminas já estão cravadas.')
 if(t&&t!=='lamina'&&s.elos.some(e=>e.dono===p.id&&e.tipo===t))return avisar('Você já está usando '+nomes[t]+'. Solte o alvo atual para usar de novo.')
 const falta=faltaSaldo(p.actor,{chi:tratamento(p,obter(p,d.itemId))?0:d.chiCost,fv:d.willpowerCost})
 return falta?avisar(falta):true
}
const controla=(u,p)=>u?.isGM||p?.actor?.testUserPermission?.(u,'OWNER')
const lider=()=>game.users.activeGM??game.users.find(u=>u.active&&u.isGM)
const vivo=p=>p?.actor&&!p.isDefeated&&(p.actor.system.resources?.health?.value??1)>0
// Kippup reduz a penalidade de quem caiu para −1 (p. 54)
const penaQueda=p=>possui(p,'kippup')?1:2
const quedaDe=(s,p,r)=>s.quedas?.find(x=>x.id===p.id&&!x.perde&&x.turno<r)
// A carta guardada para os próximos turnos volta à Velocidade normal: a queda pesa em uma carta só
function cartaSustentada(s,p,r){
 const d={...structuredClone(p.selectedManeuver),chiCost:0,willpowerCost:0,sustenta:true}
 if(!quedaDe(s,p,r)||!Number.isFinite(d.speed))return d
 const n=penaQueda(p)
 return {...d,speed:d.speed+n,speedTiebreaker:(d.speedTiebreaker??d.speed)+n}
}
const possui=(p,id)=>Array.from(p.actor.items).some(m=>m.type==='specialManeuver'&&idItem(m)===id)
function perfil(p){
 const a=p.actor,r=a.system.resources,o={health:r.health.value,chi:r.chi.value}
 for(const k of ['focus','strength','stamina','dexterity','athletics','wits','intelligence','alertness','block','grab','punch','kick','perception','jinchuuriki','animal_empathy','arremesso']){
  const v=Array.from(a.items).find(x=>x.system?.sourceId===k)?.system.value??0
  o[k]=Math.max(0,getEffectiveTraitValue(a,k,v).value)
 }
 return o
}
// Vigor e efeitos, mais Bloqueio se o alvo já revelou a carta de Bloqueio (p. 86)
// Apresamento ignora só o Bloqueio (p. 86). Os outros efeitos de absorção continuam valendo.
export function absorcao(p,ignoraBloqueio=false){
 const v=perfil(p),b=!ignoraBloqueio&&p.maneuverRevealed&&idItem(obter(p))==='block'
 return (p.actor.getEffectiveSoak?.()??v.stamina)+(b?v.block:0)
}
export function distancia(a,b){
 try{
  const A=a.token,B=b.token,g=A?.parent?.grid
  if(!g||A.parent.id!==B?.parent?.id)return null
  const meio=t=>({x:t.x+(t.width??1)*g.sizeX/2,y:t.y+(t.height??1)*g.sizeY/2})
  const m=g.measurePath([meio(A),meio(B)])
  const n=g.isGridless?Math.round(m.distance/(g.distance||1)):m.spaces
  return Number.isFinite(n)?n:null
 }catch{return null}
}
export async function rolar(n,d=6){
 exigir(Number.isInteger(n)&&n>=0&&n<=200,'Parada fora da faixa')
 if(!n)return teste([],d)
 const roll=await new Roll(n+'d10').evaluate()
 return {...teste(roll.dice[0].results.map(r=>r.result),d),roll}
}
// Cada ninja rola no chat com o próprio nome. É daqui que o Dice So Nice tira os dados.
const cartaoDados=(rotulo,t,ctx)=>{
  const faces=t.dados.map(x=>'<span class="nrpg-d'+(x>=t.dificuldade?' ok':x===1?' um':'')+'">'+x+'</span>').join('')||'<em>sem dados</em>'
  return '<div class="nrpg-rolagem">'+(ctx?'<em class="nrpg-ctx">'+esc(ctx)+'</em>':'')+'<strong>'+esc(rotulo)+'</strong><small>Dificuldade '+t.dificuldade+'</small><div>'+faces+'</div><b>'+(t.critica?'Falha crítica':t.sucessos+(t.sucessos===1?' sucesso':' sucessos'))+'</b></div>'
}
const esperar3D=async id=>{
 const espera=globalThis.game?.dice3d?.waitFor3DAnimationByMessageID?.(id)
 if(espera)await Promise.race([espera,new Promise(ok=>setTimeout(ok,6000))]).catch(()=>{})
}
// Respeita o modo escolhido no chat: pública, só para o Narrador ou às cegas
const comModo=(d,modo)=>{modo??=game.settings?.get?.('core','rollMode');if(modo)ChatMessage.applyRollMode?.(d,modo);return d}
const postarDados=(p,rotulo,t,flags,ctx)=>ChatMessage.create(comModo({
   speaker:ChatMessage.getSpeaker({actor:p.actor,token:p.token}),content:cartaoDados(rotulo,t,ctx),flags:{[ns]:{...flags,dado54:{c:p.parent?.id,r:p.parent?.round,p:p.id,n:t.dados.length,d:t.dificuldade,rotulo,ctx}}},
   ...(t.roll?{rolls:[t.roll],sound:CONFIG.sounds?.dice}:{})}))
async function mostrarDados(lista){
 for(const {p,rotulo,t,ctx} of lista){
  if(t.mostrado)continue
  const msg=await postarDados(p,rotulo,t,null,ctx)
  await esperar3D(msg?.id)
 }
}
const botao=(op,n)=>'<button type="button" data-v51="'+op+'">'+n+'</button>'
const chat=(c,msg,data={})=>ChatMessage.create({content:'<section class="nrpg-vinculo"><small>Turno '+c.round+'</small>'+msg+'</section>',flags:{[ns]:{painel51:{c:c.id,r:c.round,...data}}}})
const ato=(e,k)=>({id:e.id,p:e.dono,k})
const curto=n=>String(n??'').split(' (')[0]
const tecnica=(c,e)=>curto(obter(sujeito(c,e.dono),e.item)?.name??nomes[e.tipo])
const cena=(c,titulo,de,para)=>titulo+' • '+de+(para?' → '+para:'')
// Penalidades gerais de efeitos, como a de um veneno, entram nas rolagens das técnicas
const parada=(p,n,min=0)=>Math.max(min,n+(p.actor?.effects?collectRollModifiers(p.actor,'-').filter(x=>x.isGlobal).reduce((a,x)=>a+x.value,0):0))
const usar={sombra:'Prender com a sombra',corrente:'Lançar as correntes',insetos:'Atacar com os insetos'}
export function anexar(p,msg){
 const t=tipoCarta(p)
 if(!p.parent)return
 if(t==='lamina'){
  const alvo=mira(p)
  if(alvo)msg.content+='<p>Mira: a sombra de <b>'+nome(p.parent,alvo.alvo)+'</b>, onde ela está agora. Se a sombra sair dali antes do lançamento, a carta é cancelada sem custo.</p>'
 }
 const info=avisos52[idItem(obter(p))]
 if(info)msg.content+='<p class="nrpg-vinculo">'+info+'</p>'
 if(!t)return
 const rep=obrigatoria(estado(p.parent),p.id,p.parent.round)
 if(rep&&t==='diamante'){
  msg.flags={...msg.flags,[ns]:{...msg.flags?.[ns],painel51:{c:p.parent.id,r:p.parent.round,p:p.id}}}
  for(const x of estado(p.parent).elos.filter(x=>x.tipo===t&&x.dono===p.id)){
   if(perfil(sujeito(p.parent,x.alvo)).jinchuuriki>0)msg.content+='<button type="button" data-v51="suprimir" data-elo="'+esc(x.id)+'">Suprimir forma ativa • '+nome(p.parent,x.alvo)+'</button>'
  }
 }
 if(rep&&!repeteDano(t)){msg.content+='<p class="nrpg-vinculo">Continua prendendo '+nome(p.parent,rep.alvo)+'. Nada a rolar.</p>';return}
 msg.flags={...msg.flags,[ns]:{...msg.flags?.[ns],painel51:{c:p.parent.id,r:p.parent.round,p:p.id,item:p.selectedManeuver.itemId}}}
 msg.content+='<div class="nrpg-vinculo">'+botao('usar',rep?'Rolar dano do turno':usar[t]??rotulo(t))+botao('passar',rep?'Soltar o alvo':'Não usar')+'</div>'
}
const preso={lamina:'está com a sombra fixada por',diamante:'está nas correntes de',mao:'está na mão de sombra de',agarre:'está imobilizado por',sombra:'está preso na sombra de',corrente:'está preso nas correntes de',insetos:'está coberto pelos insetos de'}
async function painelPreso(c,e){
 const b=sujeito(c,e.alvo),d=e.tipo==='insetos'?Math.max(0,perfil(b).athletics-3):0
 if(e.tipo==='diamante'&&perfil(b).jinchuuriki>0)await chat(c,'<p><b>'+nome(c,e.alvo)+'</b> está com uma forma da Bijuu ativa? As correntes podem suprimir.</p>'+botao('suprimir','Disputar supressão'),ato(e))
 await chat(c,'<p><b>'+nome(c,e.alvo)+'</b> '+preso[e.tipo]+' <b>'+nome(c,e.dono)+'</b> e fica sem ação <small>('+esc(tecnica(c,e))+')</small>.'+(d?' Só pode se debater: move até '+d+' hex.':'')+(e.tipo==='sombra'?' Ele imita os movimentos do ninja.':'')+'</p>'+botao('soltar','Soltar o alvo'),ato(e,'preso'))
}
async function painelFuga(c,e){
 const b=sujeito(c,e.alvo)
 await chat(c,'<p><b>'+nome(c,e.alvo)+'</b>, tente escapar de <b>'+esc(tecnica(c,e))+'</b>!</p><p>'+(e.tipo==='insetos'?'Sua Destreza':'Sua Força')+' contra '+(agarra(e.tipo)?'a Força':['lamina','sombra'].includes(e.tipo)?'a Inteligência':'o Focus')+' de '+nome(c,e.dono)+'. Empate não solta.</p>'+botao('fugir','Tentar escapar')+(e.tipo!=='lamina'&&possui(b,escapeId)?botao('escape','Escapar com Nawanuke: +1 dado, 1 Chakra'):'')+botao('soltar','Soltar o alvo'),ato(e,'fuga'))
}
const continuar=e=>(e.tipo==='diamante'?'Manter todas as correntes':'Continuar prendendo')+(sustento[e.tipo]?' ('+sustento[e.tipo]+' Chakra)':'')
const dica=e=>e.tipo==='diamante'?'Uma decisão para todas as correntes. Manter custa 1 Chakra pelo conjunto e ocupa a ação.':livre(e)?'Você pode continuar prendendo e ainda escolher uma carta.':'Continuar prendendo é a sua ação do turno. Para usar outra carta, solte o alvo.'
async function painelDecisao(c,e){
 await chat(c,'<p><b>'+nome(c,e.dono)+'</b>, você ainda prende <b>'+nome(c,e.alvo)+'</b> com '+esc(tecnica(c,e))+'. O que vai fazer?</p><p>'+dica(e)+'</p>'+botao('manter',continuar(e))+botao('soltar','Soltar o alvo'),ato(e,'decisao'))
}
const filas=new Map()
export function fila(c,fn){
 const tarefa=(filas.get(c.id)??Promise.resolve()).catch(()=>{}).then(fn)
 filas.set(c.id,tarefa)
 const limpa=()=>{if(filas.get(c.id)===tarefa)filas.delete(c.id)}
 tarefa.then(limpa,limpa)
 return tarefa
}
// Ícones de Apresado e Atordoado no token, só quando a situação muda
async function marcar(c,antes,s){
 const quedas=x=>new Set((x.quedas??[]).map(e=>e.id))
 const presos=x=>new Set(x.elos.map(e=>e.alvo)),tontos=x=>new Set(x.atordoados.map(e=>e.id))
 for(const [id,de,para] of [['nrpg-derrubado',quedas(antes),quedas(s)],['nrpg-apresado',presos(antes),presos(s)],['nrpg-atordoado',tontos(antes),tontos(s)]])
  for(const k of new Set([...de,...para]))if(de.has(k)!==para.has(k))
   try{
    const actor=sujeito(c,k)?.actor
    if(id==='nrpg-derrubado'&&actor?.createEmbeddedDocuments){
     // O ícone pertence apenas a este combate. A penalidade entra na carta uma vez.
     const anterior=Array.from(actor.effects).find(x=>x.getFlag?.(ns,'queda52')===c.id)
     if(para.has(k)&&!anterior)await actor.createEmbeddedDocuments('ActiveEffect',[{name:'Derrubado',img:'icons/svg/falling.svg',statuses:[id],changes:[],flags:{[ns]:{queda52:c.id}}}])
     if(!para.has(k)&&anterior)await anterior.delete()
    }else await actor?.toggleStatusEffect?.(id,{active:para.has(k)})
   }catch(err){console.warn('Naruto RPG |',err)}
}
async function gravar(c,s){
 const antes=structuredClone(estado(c))
 await salvar(c,s);await marcar(c,antes,s)
}
async function limpar(c,s){
 const antes=s.elos.length
 s.elos=s.elos.filter(e=>vivo(sujeito(c,e.dono))&&vivo(sujeito(c,e.alvo))&&tipoItem(obter(sujeito(c,e.dono),e.item))===e.tipo)
 if(antes!==s.elos.length)await gravar(c,s)
}
export async function fim(c){
 const s=structuredClone(estado(c))
 await limpar(c,s)
 if(s.elos.length){
  s.fim=c.round;await salvar(c,s)
  s.elos=s.elos.filter(e=>e.tipo!=='lamina'||e.ate>c.round)
  await gravar(c,s)
  const faltam=s.elos.filter(e=>e.fugiuEm!==c.round)
  if(faltam.length){
   for(const e of faltam)if(!painelAberto(c,'fuga',e.id))await painelFuga(c,e)
   ui.notifications.info('Quem está preso tenta escapar pelo chat. Depois, clique de novo em Próximo Turno.')
   return false
  }
 }
 // Veneno: lembra a verificação de fim de turno uma vez. No segundo clique, segue (latência).
 const tox=Array.from(c.combatants).filter(vivo).flatMap(p=>ativos(p.actor).filter(x=>x.ultima!==c.id+'/'+c.round).map(x=>({p,x})))
 if(tox.length&&s.toxAviso!==c.round){
  s.toxAviso=c.round;await salvar(c,s)
  const para=Array.from(game.users??[]).filter(u=>u.isGM).map(u=>u.id)
  for(const {p,x} of tox)await ChatMessage.create({whisper:para,content:'<section class="nrpg-vinculo"><small>Turno '+c.round+'</small><p>Fim do turno: <b>'+esc(p.name)+'</b> está com <b>'+esc(definicoes[x.id].nome)+'</b>.</p>'+botao('resistir54','Rolar a resistência')+'</section>',flags:{[ns]:{painel51:{c:c.id,r:c.round,k:'toxico',id:p.id+'|'+x.id,p:p.id,veneno:x.id}}}})
  ui.notifications.info('Há veneno para verificar no chat. Se ainda não começou a agir, clique de novo em Próximo Turno.')
  return false
 }
 if(s.tratamentos?.length){
  s.tratamentos=s.tratamentos.filter(x=>x.turno===c.round&&vivo(sujeito(c,x.alvo))&&vivo(sujeito(c,x.dono)))
  await salvar(c,s)
 }
 if(s.elos.length||s.usos.length||s.atordoados.length||s.fim||s.quedas?.length){
  for(const x of s.quedas??[])if(x.turno<c.round&&sujeito(c,x.id)?.selectedManeuver)x.consumida=true
  proxima(s,c.round+1);await gravar(c,s)
 }
 return true
}
async function semAcao(c,p){
 await p.setFlag(ns,'selectedManeuver',null)
 await p.setFlag(ns,'selectionStatus','ready')
 await p.setFlag(ns,'actionStatus','skipped')
 await chat(c,'<p><b>'+esc(p.name)+'</b> fica sem ação neste turno: '+impedido(p)+'.</p>')
}
async function devolver(c,p){
 if(!p||impedido(p)||p.actionStatus!=='skipped')return
 await p.setFlag(ns,'selectionStatus','pending')
 await p.setFlag(ns,'actionStatus','pending')
}
async function derrubar(c,s){
 const caidos=cair(s,c.round)
 if(!caidos.length)return
 await gravar(c,s)
 for(const e of caidos){
  await chat(c,'<p><b>'+nome(c,e.dono)+'</b> não pode agir. '+nomes[e.tipo]+' termina e <b>'+nome(c,e.alvo)+'</b> fica livre.</p>')
  await devolver(c,sujeito(c,e.alvo))
 }
}
export async function inicio(c){
 const s=structuredClone(estado(c))
 await arrumar(c)
 await derrubar(c,s)
 for(const tr of s.tratamentos??[])await chat(c,'<p><b>'+nome(c,tr.dono)+'</b>, use de novo a Absorção de Venenos para continuar tratando <b>'+nome(c,tr.alvo)+'</b>, sem custo. Se usar outra carta, o progresso se perde.</p>'+botao('cancelarCura','Encerrar tratamento'),{p:tr.dono})
 for(const p of c.combatants)if(impedido(p))await semAcao(c,p)
 for(const e of s.elos){
  const p=sujeito(c,e.dono)
  if(e.tipo==='lamina'){await painelPreso(c,e);continue}
  if(e.mantido<c.round){if(e.tipo!=='diamante'||s.elos.find(x=>x.tipo===e.tipo&&x.dono===e.dono)===e)await painelDecisao(c,e)}
  else if(p&&!livre(e)&&e.inicio<c.round&&!impedido(p))await p.selectManeuver(e.carta)
 }
}
async function resolver(c,s,p,q,roll,log,dados,registrar){
 const r=c.round,t=tipoCarta(p),m=obter(p),a=perfil(p)
 exigir(c.phase==='execution'&&c.currentActingCombatantId===p.id&&p.maneuverRevealed&&t&&m.id===q.item&&!s.usos.includes(p.id)&&!s.fim,'Esta carta não está mais disponível.')
 const rep=obrigatoria(s,p.id,r)
 if(q.op==='passar'){
  if(t==='cura')s.tratamentos=(s.tratamentos??[]).filter(x=>x.dono!==p.id)
  if(rep)retirar(s,rep)
  s.usos.push(p.id);log.push(rep?nome(c,rep.alvo)+' fica livre.':'A técnica não foi usada.');return
 }
 const regra=perfis[idItem(m)]
 exigir(vivo(p)&&!impedido(p)&&(regra||a.focus>0),'Este ninja não pode agir.')
 exigir(!rep||rep.item===m.id,'Para continuar prendendo, a carta precisa ser a mesma.')
 if(agarra(t))exigir(a.grab>0,'É preciso ter Apresamento.')
 let foco=''
 const teste_=async(quem,rotulo,n,d=6,min=0)=>{const ctx=cena(c,curto(m.name??regra?.nome),p.name,foco);n=parada(quem,n,min);const x=await roll(n,d,{p:quem,rotulo,ctx});dados.push({p:quem,rotulo,ctx,t:x});return x}
 if(t==='lamina'){
  const alvo=mira(p)
  exigir(alvo&&alvo.r===r&&alvo.item===m.id,'Mira indisponível.')
  const b=sujeito(c,alvo.alvo)
  exigir(['livre','interceptada','cancelada'].includes(q.trajeto)&&Number.isSafeInteger(q.distancia)&&q.distancia>=0,'Confira a trajetória.')
  if(!vivo(b)||q.trajeto==='cancelada'||postura(b).ar||q.distancia>a.strength+a.arremesso){
   log.push('A mira se perdeu. A lâmina fica na mão e nenhum Chakra é gasto.')
  }else{
   exigir(!s.elos.some(x=>x.tipo==='lamina'&&x.alvo===b.id),'O alvo já está fixado.')
   exigir(s.elos.filter(x=>x.tipo==='lamina'&&x.dono===p.id).length<2,'Duas lâminas já usadas.')
   const arma=lamina(p.actor),falta=requisito(p.actor,m)
   exigir(arma&&!falta,falta||'A lâmina não está mais disponível.')
   const quantidade=arma.system.quantity
   await pagarChakra(p,2,registrar)
   await arma.update({'system.quantity':quantidade-1})
   registrar(()=>arma.update({'system.quantity':quantidade}))
   if(q.trajeto==='interceptada')log.push('Lâmina interceptada: ninguém fica preso. Gastou 2 Chakra.'+sobra(p)+' Se ela acertou alguém, role Força + Arremesso de dano.')
   else{
    criar(s,{id:r+'.'+p.id+'.'+b.id,tipo:t,dono:p.id,alvo:b.id,item:m.id,livre:true,ponto:alvo.pos},r,a.focus)
    log.push('Lâmina cravada na sombra. Gastou 2 Chakra.'+sobra(p)+' O vínculo acaba se o ninja se afastar mais de '+(a.strength+a.arremesso)+' hex da lâmina ou se alguém a retirar. Quando recuperar a lâmina, some 1 à quantidade na ficha.')
   }
  }
  s.usos.push(p.id);return
 }
 if(t==='kai'||t==='salto'){
  if(t==='kai'){
   const z=await teste_(p,'Perceber Genjutsu • Percepção + Focus',a.perception+a.focus)
   log.push(z.sucessos?'O Genjutsu se rompe. Remova a ilusão afetada.':'Não percebeu a ilusão.')
  }else if(q.projetil){
   const at=sujeito(c,c.interruptionStack.at(-1))
   exigir(vivo(at)&&p.selectedManeuverSpeed>at.selectedManeuverSpeed,'Interrompa um projétil mais lento dirigido a você.')
   const x=perfil(at),ataque=await teste_(at,'Projétil • Raciocínio + Focus',x.wits+x.focus),salto=await teste_(p,'Esquiva • Destreza + Esportes',a.dexterity+a.athletics)
   log.push(disputa(ataque,salto).vence?'Projétil acertou. Encerre o salto e resolva o dano na carta do atacante.':'Esquivou do projétil. Não aplique dano.')
  }else log.push('Faça o movimento do salto no mapa.')
  s.usos.push(p.id);return
 }
 const ids=rep?[rep.alvo]:q.alvos,max=t==='sombra'?a.intelligence:t==='diamante'?a.focus:1
 exigir(Array.isArray(ids)&&ids.length&&new Set(ids).size===ids.length&&ids.length<=max,'Escolha de 1 a '+max+' alvo(s).')
 const alvos=ids.map(id=>sujeito(c,id))
 exigir(alvos.every(b=>b&&vivo(b)&&(b.id!==p.id&&b.actor!==p.actor||t==='cura'&&b.id===p.id)),'Alvo inválido ou fora de combate.')
 foco=alvos.map(b=>b.name).join(', ')
 if(!rep){
  exigir(!s.elos.some(e=>e.dono===p.id&&e.tipo===t),'Solte o alvo atual antes de usar de novo.')
  exigir(ids.every(id=>!s.elos.some(e=>e.dono===id&&e.alvo===p.id)),'Os dois ninjas se prenderiam ao mesmo tempo. O Narrador decide.')
 }
 if(regra&&t!=='diamante'){
  await ataque52({c,s,p,q,m,a,alvos,rep,teste_,log,registrar})
  s.usos.push(p.id);return
 }
 if(t==='diamante'){
  exigir(alvos.every(b=>Number.isSafeInteger(q.dist?.[b.id])&&q.dist[b.id]>=0&&q.dist[b.id]<=a.intelligence+a.focus)&&q.confirmado,'Confirme alvos dentro do alcance.')
  temChakra(p,ids.length-1)
  if(ids.length>1)log.push('Alvos extras: gastou '+(ids.length-1)+' Chakra.')
 }
 let extra=0
 if(t==='sombra'&&q.estender===true)extra=(await teste_(p,'Esticar a sombra • Raciocínio + Prontidão',a.wits+a.alertness,7)).sucessos
 const limite=alcance(t==='diamante'?'corrente':t,a,extra)
 for(const b of alvos){
  const v=perfil(b),dist=q.dist?.[b.id]
  foco=b.name
  let sucesso=true
  if(!rep){
   exigir(Number.isSafeInteger(dist)&&dist>=0&&q.confirmado===true,'Informe a distância até o alvo.')
   if(dist>limite){log.push('<b>'+esc(b.name)+'</b> está a '+dist+' hex. O alcance é '+limite+'. Não alcançou.');continue}
  }
  if(!rep&&(t==='corrente'||t==='diamante')){
   const x=await teste_(p,'Correntes • Raciocínio + Focus',a.wits+a.focus),y=await teste_(b,'Desviar • Destreza + Esportes',v.dexterity+v.athletics)
   sucesso=disputa(x,y).vence
  }
  if(t==='insetos'){
   const mais=q.extra??0
   exigir(Number.isInteger(mais)&&mais>=0&&mais<=100,'Absorção inválida.')
   const bruto=getEffectiveManeuverStat(p.actor,m,'damage',a.intelligence+a.focus+3).value,abs=absorcao(b)+mais
   const z=await teste_(p,'Dano • '+bruto+' − '+abs+' de Absorção',Math.max(1,bruto-abs),6,1),d=banquete(z.sucessos,v)
   log.push('<b>'+esc(b.name)+'</b> perde '+d.saude+' de Saúde e '+d.chakra+' de Chakra.')
   sucesso=rep||d.saude>0
   if(d.saude||d.chakra){
    await b.actor.update({'system.resources.health.value':v.health-d.saude,'system.resources.chi.value':v.chi-d.chakra})
    registrar(async()=>{
     const atual=b.actor.system.resources
     exigir(atual.health.value===v.health-d.saude&&atual.chi.value===v.chi-d.chakra,'Conflito ao desfazer o dano. Confira a ficha.')
     await b.actor.update({'system.resources.health.value':v.health,'system.resources.chi.value':v.chi})
    })
    if(d.atordoado&&!s.atordoados.some(u=>u.id===b.id&&u.turno>=r)){
     s.atordoados.push({id:b.id,turno:r+1});s.elos=s.elos.filter(e=>e.dono!==b.id)
     log.push('<b>'+esc(b.name)+'</b> fica atordoado no próximo turno.')
    }
    if(v.health===d.saude){s.elos=s.elos.filter(e=>e.dono!==b.id&&e.alvo!==b.id);sucesso=false;log.push('<b>'+esc(b.name)+'</b> ficou sem Saúde.')}
   }
  }
  if(sucesso&&!rep){
   if(t==='sombra')s.elos=s.elos.filter(x=>!(x.tipo==='lamina'&&x.dono===p.id&&x.alvo===b.id))
   const ocupa=t!=='sombra'||game.settings?.get?.(ns,'kageManeOcupa')===true
   criar(s,{id:r+'.'+p.id+'.'+b.id,tipo:t,dono:p.id,alvo:b.id,item:m.id,livre:!ocupa,carta:ocupa?cartaSustentada(s,p,r):null},r,a.focus)
  }else if(!sucesso&&v.health>0&&t!=='insetos')log.push('<b>'+esc(b.name)+'</b> escapou.')
 }
 if(t==='diamante')await pagarChakra(p,ids.length-1,registrar)
 s.usos.push(p.id)
}
const temChakra=(p,n)=>exigir(p.actor.system.resources.chi.value>=n,p.name+' não tem Chakra para isso.')
async function pagarChakra(p,n,registrar){
 if(!n)return
 temChakra(p,n)
 const v=p.actor.system.resources.chi.value
 await p.actor.update({'system.resources.chi.value':v-n})
 registrar(()=>p.actor.update({'system.resources.chi.value':v}))
}
const sobra=p=>' Resta'+(p.actor.system.resources.chi.value===1?' ':'m ')+p.actor.system.resources.chi.value+' de Chakra.'
export async function executar(c,q,u,roll=rolar){
 exigir(c&&q.c===c.id&&q.r===c.round&&u?.active,'Este botão é de um turno que já passou.')
 if(q.op==='resistir54')return resolverVeneno(c,q,u,roll,mostrarDados)
 const s=structuredClone(estado(c)),log=[],dados=[],r=c.round
 const p=sujeito(c,q.p),e=s.elos.find(x=>x.id===q.id&&x.dono===q.p)
 const fugir=['fugir','escape'].includes(q.op)
 exigir(p&&controla(u,fugir&&e?sujeito(c,e.alvo):p),'Sem permissão para esta ação.')
 const liberados=s.elos.filter(x=>x.id===e?.id||e?.tipo==='diamante'&&x.tipo===e.tipo&&x.dono===e.dono).map(x=>x.alvo)
 const ctx=e?cena(c,tecnica(c,e),p?.name,sujeito(c,e.alvo)?.name):cena(c,'Absorção de Venenos',p?.name,sujeito(c,q.alvo)?.name)
 const rola=async(quem,rotulo,n,d)=>{n=parada(quem,n);const x=await roll(n,d,{p:quem,rotulo,ctx});dados.push({p:quem,rotulo,ctx,t:x});return x}
 const existentes=new Set(s.elos.map(x=>x.id)),desfazer=[],registrar=fn=>desfazer.unshift(fn)
 try{
 if(q.op==='cancelarCura'){
  exigir(c.phase==='selection'&&!p.selectedManeuver,'Decida antes de selecionar sua carta.')
  s.tratamentos=(s.tratamentos??[]).filter(x=>x.dono!==p.id)
  log.push('Tratamento encerrado.')
 }else if(q.op==='concentrar'){
  const tr=s.tratamentos?.find(x=>x.dono===p.id&&x.alvo===q.alvo&&x.turno===q.inicio)
  exigir(tr&&vivo(p),'Tratamento encerrado.')
  const z=await rola(p,'Manter a concentração • Vontade',p.actor.system.resources.willpower.max,8)
  if(!z.sucessos)s.tratamentos=s.tratamentos.filter(x=>x!==tr)
  log.push(z.sucessos?'Concentração mantida.':'O progresso foi perdido. Invoque a técnica de novo.')
 }else if(q.op==='suprimir'){
  exigir(e?.tipo==='diamante'&&e.mantido===r&&e.suprimiu!==r&&c.phase==='execution'&&p.maneuverRevealed&&c.currentActingCombatantId===p.id,'Supressão indisponível.')
  const b=sujeito(c,e.alvo),a=perfil(p),v=perfil(b)
  exigir(v.jinchuuriki>0,'Confira o antecedente Jinchuuriki do alvo.')
  const x=await rola(p,'Suprimir • Raciocínio + Focus',a.wits+a.focus),y=await rola(b,'Resistir • Vontade + Jinchuuriki',b.actor.system.resources.willpower.max+v.jinchuuriki)
  e.suprimiu=r
  log.push(disputa(x,y).vence?'Encerre a transformação e aplique as consequências da forma.':'A transformação continua.')
 }else if(['usar','passar'].includes(q.op)){
  await resolver(c,s,p,q,roll,log,dados,registrar)
 }else{
  exigir(e,'Este alvo já está livre.')
  const b=sujeito(c,e.alvo)
  if(q.op==='soltar'){
   if(e.tipo==='diamante')s.elos=s.elos.filter(x=>x.tipo!==e.tipo||x.dono!==e.dono);else retirar(s,e);log.push('<b>'+esc(p.name)+'</b> soltou <b>'+esc(b?.name??'o alvo')+'</b>.')
  }else if(fugir){
   exigir(s.fim===r&&vivo(p)&&vivo(b),'A tentativa de escapar é no fim do turno.')
   exigir(e.fugiuEm!==r,'A tentativa deste turno já foi feita.')
   const mais=q.op==='escape'
   exigir(!mais||e.tipo!=='lamina'&&possui(b,escapeId),'Este ninja não conhece o Nawanuke.')
   if(mais)temChakra(b,1)
   const [x,y]=fuga(e.tipo,perfil(p),perfil(b),mais)
   const a=await rola(b,'Escapar • '+(e.tipo==='insetos'?'Destreza':'Força')+(mais?' + Nawanuke':''),x)
   const d=await rola(p,'Segurar • '+(agarra(e.tipo)?'Força':['lamina','sombra'].includes(e.tipo)?'Inteligência':'Focus'),y)
   if(mais)await pagarChakra(b,1,registrar)
   e.fugiuEm=r
   if(disputa(a,d).vence){retirar(s,e);log.push('<b>'+esc(b.name)+'</b> escapou!')}
   else if(r>=e.ate){retirar(s,e);log.push('<b>'+esc(b.name)+'</b> não escapou, mas '+nomes[e.tipo]+' chegou ao limite de turnos e terminou.')}
   else log.push('<b>'+esc(b.name)+'</b> não escapou.')
  }else{
   exigir(q.op==='manter'&&c.phase==='selection'&&e.mantido<r&&r<=e.ate,'Essa decisão já foi tomada.')
   exigir(vivo(p)&&vivo(b),'Um dos ninjas está fora de combate.')
   exigir(livre(e)||!impedido(p),p.name+' está sem ação e não pode continuar prendendo.')
   await pagarChakra(p,sustento[e.tipo],registrar)
   if(e.tipo==='diamante')for(const x of s.elos)if(x.dono===p.id&&x.tipo===e.tipo)x.mantido=r
   e.mantido=r;log.push('<b>'+esc(p.name)+'</b> continua prendendo <b>'+esc(b.name)+'</b>.'+(sustento[e.tipo]?' Gastou '+sustento[e.tipo]+' Chakra.'+sobra(p):''))
  }
 }
 exigir(c.round===r,'O turno mudou.');await gravar(c,s)}
 catch(err){for(const fn of desfazer)await fn();throw err}
 for(const k of s.quedas??[])if(k.perde&&k.turno===r){const b=sujeito(c,k.id);if(b&&b.actionStatus!=='skipped')await b.setFlag(ns,'actionStatus','skipped')}
 for(const x of s.elos)if(!existentes.has(x.id)){
  const alvo=sujeito(c,x.alvo)
  if(['pending','interrupted'].includes(alvo.actionStatus))await alvo.setFlag(ns,'actionStatus','skipped')
 }
 await mostrarDados(dados)
 if(q.op==='usar'){
  for(const tr of s.tratamentos??[])if(tr.dono===p.id&&tr.turno===r)await chat(c,'<p>Se <b>'+nome(c,p.id)+'</b> sofrer dano neste turno, teste a concentração.</p>'+botao('concentrar','Sofri dano: testar Força de Vontade'),{p:p.id,alvo:tr.alvo,inicio:r})
 }
 if(log.length)await chat(c,log.map(x=>'<p>'+x+'</p>').join(''))
 if(q.op==='manter'){
  for(const x of estado(c).elos)if(x.id===e.id||e.tipo==='diamante'&&x.tipo===e.tipo&&x.dono===e.dono)await semAcao(c,sujeito(c,x.alvo))
  if(!livre(e))await p.selectManeuver(e.carta)
  await derrubar(c,structuredClone(estado(c)))
 }
 if(q.op==='soltar'&&c.phase==='selection'){
  if(e.tipo!=='lamina')for(const id of liberados)await devolver(c,sujeito(c,id))
  if(!livre(e)&&p.selectedManeuver?.sustenta)await p.clearManeuverSelection()
 }
 for(const x of s.elos)if(!existentes.has(x.id))await painelPreso(c,x)
}
export async function abandonar(p){
 const c=p.parent,s=structuredClone(estado(c)),e=obrigatoria(s,p.id,c?.round)
 if(e&&!s.usos.includes(p.id)){s.elos=s.elos.filter(x=>x.dono!==p.id||x.tipo!==e.tipo);await gravar(c,s)}
}
// Rolagem por botão. Cada dado pedido vira um botão no chat, para o dono do ninja.
// Nada é gravado enquanto falta um dado: quando ele chega, a ação é refeita com os dados já rolados.
class Pedido extends Error{constructor(quem,n,d){super('Aguardando dados');Object.assign(this,{...quem,n,d})}}
const modoRolagem=()=>{const m=game.settings?.get?.(ns,'rolagens');return ['clicar','jogadores'].includes(m)?m:'auto'}
const rolaSozinho=p=>modoRolagem()==='auto'||modoRolagem()==='jogadores'&&!Array.from(game.users).some(u=>u.active&&!u.isGM&&p.actor?.testUserPermission?.(u,'OWNER'))
const chaveDe=q=>(['fugir','escape'].includes(q.op)?'fuga':['usar','passar'].includes(q.op)?'carta':q.op)+'|'+(['usar','passar'].includes(q.op)?q.p:q.id??q.p)
const pedidoAberto=(c,chave)=>Array.from(game.messages??[]).map(m=>m.flags?.[ns]?.rolar52&&m).find(m=>{const x=m&&m.flags[ns].rolar52;return x&&!x.feito&&x.c===c.id&&x.r===c.round&&x.chave===chave})
export async function processar(c,q,u,feitos=[]){
 if(!feitos.length){
  const aberto=c&&pedidoAberto(c,chaveDe(q))
  exigir(!aberto,'Falta rolar os dados desta ação. Use o botão de rolar no chat.')
 }
 let i=0
 const roll=async(n,d=6,quem)=>{
  if(!n)return teste([],d)
  const f=feitos[i++]
  if(f){exigir(f.dados.length===n,'A situação mudou antes da rolagem. Clique de novo na ação.');return {...teste(f.dados,d),mostrado:true}}
  if(!rolaSozinho(quem.p))throw new Pedido(quem,n,d)
  const t=await rolar(n,d)
  const msg=await postarDados(quem.p,quem.rotulo,t,null,quem.ctx);await esperar3D(msg?.id)
  feitos.push({dados:t.dados,msg:msg?.id})
  return {...t,mostrado:true}
 }
 const antes=foto(c)
 try{await executar(c,q,u,roll)}
 catch(err){
  if(!(err instanceof Pedido)){await arrumar(c,q,false);throw err}
  await ChatMessage.create({
   speaker:ChatMessage.getSpeaker({actor:err.p.actor,token:err.p.token}),
   content:'<section class="nrpg-vinculo"><p><b>'+esc(err.p.name)+'</b>, role os dados.</p>'+(err.ctx?'<p class="nrpg-ctx">'+esc(err.ctx)+'</p>':'')+'<p><b>'+esc(err.rotulo)+'</b> • dificuldade '+err.d+'</p><button type="button" data-rolar52>Rolar '+err.n+(err.n===1?' dado':' dados')+'</button></section>',
   flags:{[ns]:{rolar52:{c:c.id,r:c.round,p:err.p.id,n:err.n,d:err.d,rotulo:err.rotulo,ctx:err.ctx,chave:chaveDe(q),q,feitos,feito:false}}}})
  await arrumar(c,q,true)
  return
 }
 ultimas.set(c.id,{q,feitos,antes,depois:foto(c)})
 await arrumar(c,q,false)
}
// Fotografia do combate, para o Narrador poder rolar de novo o último resultado
const ultimas=new Map()
const campos54=['selectedManeuver','selectionStatus','actionStatus','maneuverRevealed']
const foto=c=>JSON.stringify({s:estado(c),cs:Array.from(c.combatants).filter(p=>p.actor).map(p=>({id:p.id,
 r:Object.fromEntries(['health','chi','willpower'].map(k=>[k,p.actor.system.resources?.[k]?.value??null])),
 f:Object.fromEntries(campos54.map(k=>[k,p.getFlag(ns,k)??null])),
 v:ativos(p.actor),
 q:Array.from(p.actor.items).filter(i=>['weapon','equipment'].includes(i.type)).map(i=>[i.id,i.system.quantity??null])}))})
async function voltar(c,texto){
 const f=JSON.parse(texto),agora=JSON.parse(foto(c)),dif=(a,b)=>JSON.stringify(a)!==JSON.stringify(b)
 for(const x of f.cs){
  const p=sujeito(c,x.id),y=agora.cs.find(k=>k.id===x.id)
  if(!p?.actor||!y)continue
  const up=Object.fromEntries(Object.entries(x.r).filter(([k,v])=>v!==y.r[k]).map(([k,v])=>['system.resources.'+k+'.value',v]))
  if(Object.keys(up).length)await p.actor.update(up)
  for(const [id,n] of x.q)if(y.q.find(k=>k[0]===id)?.[1]!==n)await p.actor.items.get(id)?.update({'system.quantity':n})
  if(dif(x.v,y.v))await atualizar(p.actor,x.v)
  for(const k of campos54)if(dif(x.f[k],y.f[k]))await p.setFlag(ns,k,x.f[k])
 }
 await gravar(c,f.s)
}
// Só o Narrador. Se nada aconteceu depois, desfaz a ação e refaz com o dado novo. Senão, só mostra o dado.
export async function rerolar(msg){
 exigir(game.user.isGM,'Só o Narrador pode rolar de novo.')
 const x=msg.flags?.[ns]?.dado54,c=x&&game.combats.get(x.c),p=c&&sujeito(c,x.p)
 exigir(p&&!x.anulado,'Esta rolagem não pode ser refeita.')
 return fila(c,async()=>{
  const u=ultimas.get(c.id),i=u?.feitos.findIndex(f=>f.msg===msg.id)??-1
  const refaz=i>=0&&c.round===x.r&&foto(c)===u.depois
  // Dado de uma ação que ainda espera outras rolagens: troca no pedido aberto
  const aberto=refaz?null:Array.from(game.messages??[]).find(m=>{const k=m.flags?.[ns]?.rolar52;return k&&!k.feito&&k.c===c.id&&k.r===c.round&&k.feitos.some(f=>f.msg===msg.id)})
  if(refaz)await voltar(c,u.antes)
  const t=await rolar(x.n,x.d),nova=await postarDados(p,x.rotulo,t,null,'Nova rolagem do Narrador • '+(x.ctx??''))
  await esperar3D(nova?.id)
  await msg.update({['flags.'+ns+'.dado54.anulado']:true})
  const trocar=l=>l.map(f=>f.msg===msg.id?{dados:t.dados,msg:nova?.id}:f)
  if(aberto)return aberto.update({['flags.'+ns+'.rolar52.feitos']:trocar(aberto.flags[ns].rolar52.feitos)})
  if(!refaz){await chat(c,'<p>Nova rolagem de <b>'+esc(p.name)+'</b>. O combate já seguiu: ajuste o resultado à mão.</p>');return}
  await processar(c,u.q,game.user,trocar(u.feitos))
 })
}
// Marca no chat o que já foi feito, para ninguém clicar de novo
const paineis=c=>Array.from(game.messages??[]).filter(m=>m.flags?.[ns]?.painel51?.c===c.id)
const painelAberto=(c,k,id)=>paineis(c).some(m=>{const x=m.flags[ns].painel51;return x.k===k&&x.id===id&&x.r===c.round&&!x.fim})
function motivoFim(c,x){
 if(x.r!==c.round)return 'Turno encerrado'
 const s=estado(c)
 if(x.item)return s.usos.includes(x.p)?'Feito':''
 if(x.k==='toxico'){const v=ativos(sujeito(c,x.p)?.actor).find(v=>v.id===x.veneno);return !v||v.ultima===c.id+'/'+c.round?'Feito':''}
 if(!x.k)return ''
 const e=s.elos.find(e=>e.id===x.id)
 if(!e)return x.k==='fuga'?'Feito':'Encerrado'
 return x.k==='fuga'&&e.fugiuEm===c.round||x.k==='decisao'&&e.mantido===c.round?'Feito':''
}
async function arrumar(c,q,espera){
 for(const m of paineis(c)){
  const x=m.flags[ns].painel51,up={}
  if(x.r!==c.round&&x.fim)continue
  const fim=motivoFim(c,x),k='flags.'+ns+'.painel51.'
  if(fim!==(x.fim??''))up[k+'fim']=fim
  if(q?.msg===m.id&&!!x.espera!==!!espera)up[k+'espera']=!!espera
  if(Object.keys(up).length)await m.update(up)
 }
}
// No computador de quem clicou: rola com os próprios dados e avisa o Narrador
export async function rolarPedido(msg){
 const x=msg.flags?.[ns]?.rolar52,c=x&&game.combats.get(x.c),p=c&&sujeito(c,x.p)
 exigir(p&&c.round===x.r&&!x.feito,'Esta rolagem já passou.')
 exigir(controla(game.user,p),'Só quem controla este ninja pode rolar.')
 exigir(lider(),'É preciso um Narrador conectado.')
 await postarDados(p,x.rotulo,await rolar(x.n,x.d),{resposta52:msg.id},x.ctx)
}
// No Narrador: confere a resposta e continua a ação
export async function receberRolagem(msg,uid){
 const pedido=game.messages.get(msg.flags[ns].resposta52),x=pedido?.flags?.[ns]?.rolar52
 const c=x&&game.combats.get(x.c),u=game.users.get(uid)
 if(!c||x.feito||!controla(u,sujeito(c,x.p)))return
 const dados=msg.rolls?.[0]?.dice?.[0]?.results?.map(r=>r.result)
 exigir(dados?.length===x.n&&dados.every(k=>Number.isInteger(k)&&k>=1&&k<=10),'Rolagem inválida.')
 await esperar3D(msg.id)
 return fila(c,async()=>{
  const agora=pedido.flags[ns].rolar52
  if(agora.feito)return
  await pedido.update({['flags.'+ns+'.rolar52.feito']:true})
  await processar(c,agora.q,game.user,[...agora.feitos,{dados,msg:msg.id}])
 })
}
async function enviar(c,q){
 const gm=lider();exigir(gm,'É preciso um Narrador conectado.')
 if(game.user.id===gm.id)await fila(c,()=>processar(c,q,game.user))
 else await ChatMessage.create({whisper:[gm.id],content:'Pedido enviado ao Narrador.',flags:{[ns]:{pedido51:q}}})
}
// Ao abrir a escolha de cartas: primeiro decide sobre quem está preso. Devolve true se ainda pode escolher uma carta.
export async function decidir(p){
 const c=p.parent
 for(const e of aDecidir(p)){
  const v=await tela.perguntar('Você está prendendo '+(sujeito(c,e.alvo)?.name??'o alvo'),[{k:'op',rotulo:dica(e),opcoes:[['manter',continuar(e)],['soltar','Soltar e escolher outra carta']]}],{movel:true})
  if(!v)return false
  try{await enviar(c,{c:c.id,r:c.round,p:p.id,id:e.id,op:v.op})}catch(err){return avisar(err.message)}
  if(v.op==='manter'&&!livre(e))return false
 }
 if(obrigatoria(estado(c),p.id,c.round))return podeEscolher(p,{})
 return !(impedido(p)||aguarda(p))||podeEscolher(p,{})
}
async function escolher(c,p){
 const t=tipoCarta(p),rep=obrigatoria(estado(c),p.id,c.round),campos=[]
 const extra={k:'extra',rotulo:'Absorção extra do alvo',ajuda:'O sistema já conta Vigor, efeitos e a carta de Bloqueio. Some aqui só armadura ou defesa que não esteja na ficha.',numero:0,min:0}
 const f=perfis[idItem(obter(p))]
 if(t==='lamina'){
  const alvo=mira(p)
  exigir(alvo,'Confira a mira da lâmina.')
  // O mapa já diz se o alvo saiu do lugar. A opção adequada vem marcada e em destaque.
  const b=sujeito(c,alvo.alvo),saiu=!!alvo.pos&&!!b?.token&&(b.token.x!==alvo.pos.x||b.token.y!==alvo.pos.y),noAr=!!postura(b).ar
  const op=[['livre','Caminho livre: crava na sombra'],['interceptada','Algo cortou o caminho'],['cancelada','A sombra saiu do lugar: cancelar']]
  return tela.perguntar('Lançar a lâmina',[{k:'trajeto',rotulo:'O que acontece?',opcoes:op,sugerida:saiu||noAr?'cancelada':'livre'},{k:'distancia',rotulo:'Distância até a sombra (hex)',numero:(saiu?null:distancia(p,b))??alvo.dist,min:0}],{movel:true,texto:'Alvo: '+b?.name+'. '+(noAr?'Ele está no ar: a carta é cancelada. ':saiu?'Ele saiu do lugar onde você mirou. Confirme com o Narrador se a sombra ainda está lá. ':'')+'Lançar custa 2 Chakra; cancelar não custa nada.',confirmar:'Confirmar'})
 }
 if(t==='kai')return {}
 if(t==='salto'){
  const v=await tela.perguntar('Salto',[{k:'modo',rotulo:'O que vai fazer?',opcoes:[['mover','Saltar no mapa'],['evitar','Evitar o projétil que interrompi']],sugerida:c.interruptionStack?.length?'evitar':'mover'}],{movel:true})
  return v?{projetil:v.modo==='evitar'}:null
 }
 if(rep&&agarra(t))return {}
 if(rep){const v=await tela.perguntar(nomes[t],[extra],{movel:true});return v?{extra:v.extra}:null}
 const tr=tratamento(p,obter(p))
 const op=Array.from(c.combatants).filter(b=>(!tr||b.id===tr.alvo)&&vivo(b)&&(b.id!==p.id||t==='cura')&&(!b.hidden||game.user.isGM))
 exigir(op.length,'Nenhum alvo disponível.')
 const a=perfil(p),max=t==='sombra'?a.intelligence:t==='diamante'?a.focus:1,alc=f?alcance52(f,a):alcance(t,a)
 for(const b of op){
  const d=distancia(p,b)
  campos.push({k:b.id,rotulo:b.name,marca:true,valor:!!b.token?.object&&!!game.user.targets?.has(b.token.object),lado:{k:'d_'+b.id,rotulo:'hex',numero:d??0,min:0}})
 }
 if(ehSombra(t))campos.push({k:'estender',marca:true,rotulo:'Esticar a sombra por um objeto',ajuda:'Use a sombra de uma árvore, muro ou pessoa que a sua já toca. Rola Raciocínio + Prontidão, dificuldade 7. Cada sucesso soma 1 hexágono.'})
 if(t==='insetos'||f?.base&&!f.ignora)campos.push(extra)
 const texto=t==='diamante'?'Escolha até '+max+' alvos a até '+alc+' hex. Cada alvo extra custa 1 Chakra. Exclua Bijuu livres.':f&&!f.sombra?(f.hex===0?'O alvo precisa estar em um hexágono vizinho ou no seu. O golpe leva você até ele.':'Escolha um alvo a até '+alc+' hex.'):'Alcance: '+alc+' hexágonos. '+(max>1?'Escolha até '+max+' alvos.':'Escolha 1 alvo.')+' A distância vem do mapa; corrija se precisar. '+(ehSombra(t)?'A sua sombra precisa tocar a sombra do alvo.':'É preciso ver o alvo, sem obstáculo no caminho.')
 for(;;){
  const v=await tela.perguntar(f?.nome??nomes[t],campos,{movel:true,texto,confirmar:usar[t]??rotulo(t)})
  if(!v)return null
  const ids=op.filter(b=>v[b.id]).map(b=>b.id),longe=op.find(b=>v[b.id]&&v['d_'+b.id]>alc)
  if(!ids.length||ids.length>max)avisar(max>1?'Escolha de 1 a '+max+' alvos.':'Escolha 1 alvo.')
  else if(longe&&!v.estender)avisar(longe.name+' está a '+v['d_'+longe.id]+' hexágonos. Seu alcance é '+alc+'.')
  else {
   let veneno=tr?.veneno
   if(t==='cura'&&!veneno){
    const lista=ativos(op.find(x=>x.id===ids[0]).actor)
    if(lista.length===1)veneno=lista[0].id
    if(lista.length>1){
     const escolha=await tela.perguntar('Qual veneno tratar?',[{k:'id',opcoes:lista.map(x=>[x.id,x.id.replace(/^ven_/,'').replaceAll('_',' ')])}],{movel:true})
     if(!escolha)return null
     veneno=escolha.id
    }
   }
   return {veneno,alvos:ids,dist:Object.fromEntries(ids.map(id=>[id,v['d_'+id]])),extra:v.extra??0,estender:v.estender,confirmado:true}
  }
  for(const f of campos){if(f.marca)f.valor=v[f.k];else f.numero=v[f.k];if(f.lado)f.lado.numero=v[f.lado.k]}
 }
}
export function instalarVinculos(){
 instalarMesa(fila,processar)
 Hooks.on('createChatMessage',(msg,opt,uid)=>{
  if(msg.flags?.[ns]?.resposta52&&lider()?.id===game.user.id){
   receberRolagem(msg,uid).catch(err=>ChatMessage.create({whisper:[uid,game.user.id],content:esc(err.message)}))
   return
  }
  const q=msg.flags?.[ns]?.pedido51
  if(!q||lider()?.id!==game.user.id)return
  const c=game.combats.get(q.c),u=game.users.get(uid)
  if(!c||!u)return
  fila(c,()=>processar(c,q,u)).catch(err=>ChatMessage.create({whisper:[uid,game.user.id],content:esc(err.message)}))
 })
 // Combate apagado: ninguém fica com o ícone de preso
 Hooks.on('deleteCombat',c=>{
  if(lider()?.id===game.user.id)marcar(c,estado(c),inicial())
 })
 Hooks.on('renderChatMessageHTML',(msg,html)=>{
  const pr=msg.flags?.[ns]?.rolar52,br=pr&&html.querySelector('[data-rolar52]')
  if(br){
   const cb=game.combats.get(pr.c),dono=cb&&controla(game.user,sujeito(cb,pr.p))
   if(pr.feito){br.disabled=true;br.textContent='✓ Já rolado'}
   else if(!dono||cb.round!==pr.r)br.style.setProperty('display','none','important')
   else br.onclick=async ev=>{
    ev.preventDefault();br.disabled=true
    try{await rolarPedido(msg)}catch(err){avisar(err.message);br.disabled=false}
   }
  }
  const dado=msg.flags?.[ns]?.dado54,cartao=dado&&html.querySelector('.nrpg-rolagem')
  if(cartao&&dado.anulado)cartao.classList.add('anulada')
  else if(cartao&&game.user.isGM&&game.combats.get(dado.c)){
   const b=document.createElement('button');b.type='button';b.className='nrpg-rerolar';b.title='Rolar de novo (só o Narrador vê)';b.setAttribute('aria-label',b.title)
   const i=document.createElement('i');i.className='fas fa-rotate-right';b.append(i)
   b.onclick=async ev=>{
    ev.preventDefault();b.disabled=true
    try{if(await tela.janela({titulo:'Rolar de novo?',texto:dado.rotulo+(dado.ctx?'\n'+dado.ctx:'')+'\n\nSe nada aconteceu depois desta rolagem, o resultado é desfeito e refeito com os dados novos.',botoes:[['sim','Rolar de novo',true],[null,'Cancelar']]})==='sim')await rerolar(msg)}
    catch(err){avisar(err.message)}finally{b.disabled=false}
   }
   cartao.append(b)
  }
  const base=msg.flags?.[ns]?.painel51
  if(!base)return
  const c=game.combats.get(base.c)
  for(const btn of html.querySelectorAll('[data-v51]')){
   const op=btn.dataset.v51,e=estado(c).elos.find(x=>x.id===base.id)
   const id=['fugir','escape'].includes(op)?e?.alvo:base.p
   if(!c||c.round!==base.r||!controla(game.user,sujeito(c,id))){btn.hidden=true;btn.style?.setProperty?.('display','none','important');continue}
   if(base.fim||base.espera){btn.disabled=true;continue}
   btn.onclick=async ev=>{
    ev.preventDefault();btn.disabled=true
    try{
     const v=op==='usar'?await escolher(c,sujeito(c,id)):op==='resistir54'?await pedirResistencia(sujeito(c,base.p),base.veneno):{}
     if(v)await enviar(c,{...base,op,...v,msg:msg.id,id:btn.dataset.elo??base.id})
    }catch(err){avisar(err.message)}finally{btn.disabled=false}
   }
  }
  if(base.fim||base.espera){
   const n=document.createElement('small');n.className='nrpg-feito';n.textContent=base.fim?'✓ '+base.fim:'Aguardando os dados no chat'
   html.querySelector('[data-v51]')?.after?.(n)
  }
 })
}

const rotulo=t=>({lamina:'Conferir a mira',cura:'Absorver veneno',salto:"Resolver salto",kai:"Perceber a ilusão",diamante:"Lançar correntes",rastreio:"Marcar alvo",mao:"Prender com a mão",agarre:"Agarrar",nui:"Rolar três golpes"}[t]??"Resolver ataque")
async function ataque52(ctx){
 const {c,s,p,q,m,a,alvos,rep,teste_,log,registrar}=ctx
 const r=c.round,f=perfis[idItem(m)],t=f.tipo,b=alvos[0],v=perfil(b)
 const dist=q.dist?.[b.id],def=postura(b,f.soAr)
 if(!rep){
  exigir(Number.isSafeInteger(dist)&&dist>=0&&q.confirmado===true,'Confirme a distância.')
  const motivo=contato(f,def)
  if(motivo){log.push(motivo);return}
  let mais=0
  if(f.sombra&&q.estender===true)mais=(await teste_(p,'Esticar a sombra • Raciocínio + Prontidão',a.wits+a.alertness,7)).sucessos
  if(dist>alcance52(f,a,mais)){log.push('O alvo ficou fora de alcance.');return}
 }
 if(t==='cura'){
  const anterior=tratamento(p,m)
  if(anterior)exigir(anterior.alvo===b.id,'Termine o tratamento anterior para trocar de alvo.')
  else exigir(!p.selectedManeuver.sustenta,'A concentração foi perdida. Selecione de novo a técnica.')
  const lista=ativos(b.actor),veneno=anterior?.veneno??q.veneno
  exigir(veneno?lista.some(x=>x.id===veneno):!lista.length,'Confira o veneno do alvo.')
  const imune=Array.from(b.actor.items).some(i=>i.type==='clan'&&i.system.sourceId==='aburame_cla')||b===p
  const z=await teste_(p,'Absorver veneno • Focus + Empatia Animal',a.focus+a.animal_empathy)
  const total=(anterior?.total??0)+z.sucessos
  s.tratamentos=(s.tratamentos??[]).filter(x=>x.dono!==p.id)
  if(total<10)s.tratamentos.push({dono:p.id,alvo:b.id,total,turno:r,veneno})
  else if(veneno){
   await atualizar(b.actor,lista.filter(x=>x.id!==veneno))
   registrar(()=>atualizar(b.actor,lista))
  }
  if(!anterior&&!imune){
   const k='system.resources.health.value'
   await b.actor.update({[k]:v.health-1})
   registrar(()=>b.actor.update({[k]:v.health}))
   log.push('Entrada dos insetos • −1 Saúde.')
   if(v.health===1){s.elos=s.elos.filter(x=>x.dono!==b.id&&x.alvo!==b.id);s.tratamentos=s.tratamentos.filter(x=>x.alvo!==b.id)}
  }
  log.push(total>=10?(veneno?'Dez sucessos. Veneno tratado removido.':'Dez sucessos. Encerre o veneno tratado.'):total+' de 10 sucessos. '+nome(c,b.id)+' soma '+a.focus+' ao Vigor contra o veneno. Para continuar, use a mesma carta no próximo turno, sem custo.')
  return
 }
 if(t==='rastreio'){
  s.marcas=[...(s.marcas??[]).filter(x=>x.dono!==p.id||x.alvo!==b.id),{dono:p.id,alvo:b.id}]
  log.push(nome(c,b.id)+' recebeu a Kikkai. O Narrador indica a direção do alvo.');return
 }
 const o=m.system.origemDano??f.base,mais=q.extra??0
 exigir(Number.isInteger(mais)&&mais>=0&&mais<=100,'Absorção adicional inválida.')
 exigir(o?.tipo==='soma'&&Number.isFinite(a[o.atributo]+a[o.tecnica]+o.mod),'Revise a origem de dano desta carta.')
 const bruto=getEffectiveManeuverStat(p.actor,m,'damage',a[o.atributo]+a[o.tecnica]+o.mod).value
 const abs=absorcao(b,f.ignora)+mais
 const golpes=[]
 for(let i=0;i<(f.golpes??1);i++){
  const z=await teste_(p,'Dano'+(f.golpes?' do golpe '+(i+1):'')+' • '+bruto+' − '+abs+' de Absorção',Math.max(1,bruto-abs),6,1)
  golpes.push(z.sucessos)
 }
 // Breakfall (p. 53): rola sozinho em projeções e tira 1 de dano por sucesso
 if(['projecao','projetarAr'].includes(t)&&golpes[0]&&possui(b,'breakfall')){
  const z=await teste_(b,'Amortecer a queda (Breakfall) • Destreza + Esportes',v.dexterity+v.athletics)
  golpes[0]=Math.max(0,golpes[0]-z.sucessos)
  if(z.sucessos)log.push(nome(c,b.id)+' amortece a queda: −'+z.sucessos+' de dano.')
 }
 const d=impactos(golpes,v.health,v.stamina)
 log.push(nome(c,b.id)+' perde '+d.total+' de Saúde.')
 if(!d.total)return
 if(d.ko){
  s.elos=s.elos.filter(x=>x.dono!==b.id&&x.alvo!==b.id)
  log.push(nome(c,b.id)+' ficou sem Saúde. Quem ele prendia fica livre.')
 }else{
  if(d.atordoa&&!s.atordoados.some(x=>x.id===b.id&&x.turno>=r)){
   s.atordoados.push({id:b.id,turno:r+1});s.elos=s.elos.filter(x=>x.dono!==b.id)
   log.push(nome(c,b.id)+' fica atordoado no próximo turno.')
  }
  const bloqueou=b.maneuverRevealed&&idItem(obter(b))==='block'
  const modo=queda(f,def,d.total,bloqueou,b.actionStatus==='completed'||s.usos.includes(b.id))
  if(modo){
   const perde=modo==='acao'
   s.quedas=[...(s.quedas??[]).filter(x=>x.id!==b.id),{id:b.id,turno:r,perde}]
   log.push(perde?'Derrubado antes de agir. Perde a ação deste turno.':'Derrubado. A próxima carta dele perde '+penaQueda(b)+' de Velocidade.'+(penaQueda(b)===1?' (Kippup)':''))
   if(t==='projecao'||f.soAr)log.push('Ajuste as posições no mapa conforme a carta.')
  }
  if(f.sustenta&&!rep)criar(s,{id:r+'.'+p.id+'.'+b.id,tipo:t,dono:p.id,alvo:b.id,item:m.id,livre:false,carta:cartaSustentada(s,p,r)},r,a.grab)
 }
 if(t==='dragao'&&!def.ar&&!d.ko)log.push('Empurre '+nome(c,b.id)+' 1 hexágono para trás.')
 const chave='system.resources.health.value',atual=v.health-d.total
 exigir(b.actor.system.resources.health.value===v.health,'A Saúde mudou. Confira o alvo.')
 await b.actor.update({[chave]:atual})
 registrar(async()=>{
  exigir(b.actor.system.resources.health.value===atual,'A Saúde mudou. Confira a ficha.')
  await b.actor.update({[chave]:v.health})
 })
}
function postura(p,logoApos=false){
 // Só conta a postura em execução, inclusive durante uma interrupção.
 // Air Throw também vale logo após a manobra aérea do alvo (p. 47).
 if(!p?.maneuverRevealed||!['acting','revealed','interrupted',...(logoApos?['completed']:[])].includes(p.actionStatus))return {}
 return perfis[idItem(obter(p))]??{}
}

export function ajustarQueda(p,d){
 if(!quedaDe(estado(p.parent),p,p.parent?.round)||!Number.isFinite(d.speed))return d
 const n=penaQueda(p)
 return {...d,speed:d.speed-n,speedTiebreaker:(d.speedTiebreaker??d.speed)-n}
}
const avisos52={
 shadow_possession_shuriken_kagemane_shuriken_no_jutsu:'Os 2 Chakra só são gastos se a lâmina for lançada.',
 basic_sealing_technique_fuinjutsu_kihon:'Escolha o que guardar no selo: um objeto de até 30 kg ou 1 Chakra. Para liberar, use Kai. Você pode ter até Focus selos ativos.',
 bug_clone_technique_mushi_bunshin_no_jutsu:'Funciona como o Kawarimi. Se o ataque não foi projétil, você pode gastar +1 Chakra (botão + abaixo) para deixar uma Kikkai fêmea no oponente.',
 rinkaichuu_inseto_parasita_venenoso_aburame:'Ative no começo do turno, sem gastar a ação. Pague 2 Chakra uma vez. Conte Focus turnos e siga as regras de contato da técnica.',
 adamantine_prison_wall_adamantine_nyoi_mugen_sajin_daitouryou:'Escolha entre captura e barreira. Na captura, conte os alvos extras. Resolva a forma com o Narrador.',
 throw_nageru:'Escolha a posição de queda em até Força hexágonos. Resolva colisões separadamente.',
}

export function tratamento(p,item){
 if(!p?.parent||tipoItem(item)!=='cura')return null
 return estado(p.parent).tratamentos?.find(x=>x.dono===p.id&&x.turno===p.parent.round-1)
}

const mira=p=>p.getFlag(ns,'miraLamina52')
export async function declararLamina(p){
 if(!lamina(p.actor))return avisar('Equipe a lâmina de Thorium de Asuma.')
 const c=p.parent,a=perfil(p)
 const alvos=Array.from(c.combatants).filter(b=>vivo(b)&&b.actor!==p.actor&&(!b.hidden||game.user.isGM)&&!estado(c).elos.some(e=>e.tipo==='lamina'&&e.alvo===b.id))
 if(!alvos.length)return avisar('Nenhum alvo livre para a lâmina.')
 const max=a.strength+a.arremesso,medida=b=>distancia(p,b),semMapa=alvos.some(b=>medida(b)===null)
 const v=await tela.perguntar('Mirar uma sombra',[
  {k:'alvo',rotulo:'Alvo',opcoes:alvos.map(b=>[b.id,b.name+(medida(b)===null?'':' • '+medida(b)+' hex')])},
  ...(semMapa?[{k:'dist',rotulo:'Distância até a sombra (hex)',numero:0,min:0}]:[]),
  {k:'ok',rotulo:'Vejo a sombra do alvo e confirmo o ponto de mira',marca:true}
 ],{movel:true,texto:'Você mira a sombra do alvo no lugar em que ela está agora. Alcance: '+max+' hexágonos.',confirmar:'Mirar'})
 if(!v)return false
 if(!v.ok)return avisar('Confirme a sombra e o ponto de mira.')
 const b=sujeito(c,v.alvo),dist=medida(b)??v.dist
 if(!Number.isSafeInteger(dist)||dist<0)return avisar('Informe a distância até a sombra.')
 if(dist>max)return avisar(b.name+' está a '+dist+' hexágonos. Seu alcance é '+max+'.')
 await p.setFlag(ns,'miraLamina52',{r:c.round,item:p.selectedManeuver.itemId,alvo:v.alvo,pos:b.token?{x:b.token.x,y:b.token.y}:null,dist})
 return true
}
