import {tecnicas,nomes,escapeId,sustento,exigir,teste,disputa,alcance,fuga,banquete,inicial,bloqueio,obrigatoria,indecisos,livre,criar,retirar,cair,proxima} from '../motor/vinculos.mjs'
import {getEffectiveTraitValue,getEffectiveManeuverStat} from '../helpers/effect-helpers.mjs'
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
export const impedido=p=>bloqueio(estado(p?.parent),p?.id,p?.parent?.round)
// O que este ninja prende e ainda não decidiu; e quem o prende e ainda não decidiu
export const aDecidir=p=>indecisos(estado(p?.parent),p?.parent?.round).filter(e=>e.dono===p.id)
const aguarda=p=>indecisos(estado(p?.parent),p?.parent?.round).find(e=>e.alvo===p.id)
export const faltaDecidir=c=>indecisos(estado(c),c.round).length>0
export function pendente(p){
 const t=tipoCarta(p),c=p.parent
 if(!t||!p.maneuverRevealed||estado(c).usos.includes(p.id))return false
 const rep=obrigatoria(estado(c),p.id,c.round)
 return !rep||rep.tipo==='insetos'
}
const avisar=m=>{ui.notifications.warn(m);return false}
export function podeEscolher(p,d){
 if(d.sustenta)return true
 const s=estado(p.parent),r=p.parent?.round,preso=impedido(p)
 if(preso)return avisar(p.name+' está sem ação neste turno: '+preso+'.')
 const w=aguarda(p)
 if(w)return avisar('Espere: '+(sujeito(p.parent,w.dono)?.name??'o oponente')+' ainda vai decidir se continua prendendo '+p.name+'.')
 if(aDecidir(p).length)return avisar('Antes, decida se continua prendendo o alvo ou se solta.')
 if(obrigatoria(s,p.id,r))return avisar('Você escolheu continuar prendendo. Para usar outra carta, solte o alvo pelo chat.')
 const t=tipoItem(obter(p,d.itemId))
 if(t&&s.elos.some(e=>e.dono===p.id&&e.tipo===t))return avisar('Você já está usando '+nomes[t]+'. Solte o alvo atual para usar de novo.')
 const falta=faltaSaldo(p.actor,{chi:d.chiCost,fv:d.willpowerCost})
 return falta?avisar(falta):true
}
const controla=(u,p)=>u?.isGM||p?.actor?.testUserPermission?.(u,'OWNER')
const lider=()=>game.users.activeGM??game.users.find(u=>u.active&&u.isGM)
const vivo=p=>p?.actor&&!p.isDefeated&&(p.actor.system.resources?.health?.value??1)>0
const possui=(p,id)=>Array.from(p.actor.items).some(m=>m.type==='specialManeuver'&&idItem(m)===id)
function perfil(p){
 const a=p.actor,r=a.system.resources,o={health:r.health.value,chi:r.chi.value}
 for(const k of ['focus','strength','stamina','dexterity','athletics','wits','intelligence','alertness','block']){
  const v=Array.from(a.items).find(x=>x.system?.sourceId===k)?.system.value??0
  o[k]=Math.max(0,getEffectiveTraitValue(a,k,v).value)
 }
 return o
}
// Vigor e efeitos, mais Bloqueio se o alvo já revelou a carta de Bloqueio (p. 86)
export function absorcao(p){
 const v=perfil(p),b=p.maneuverRevealed&&idItem(obter(p))==='block'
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
async function mostrarDados(lista){
 for(const {p,rotulo,t} of lista){
  const faces=t.dados.map(x=>'<span class="nrpg-d'+(x>=t.dificuldade?' ok':x===1?' um':'')+'">'+x+'</span>').join('')||'<em>sem dados</em>'
  const msg=await ChatMessage.create({
   speaker:ChatMessage.getSpeaker({actor:p.actor,token:p.token}),
   content:'<div class="nrpg-rolagem"><strong>'+esc(rotulo)+'</strong><small>Dificuldade '+t.dificuldade+'</small><div>'+faces+'</div><b>'+(t.critica?'Falha crítica':t.sucessos+(t.sucessos===1?' sucesso':' sucessos'))+'</b></div>',
   ...(t.roll?{rolls:[t.roll],sound:CONFIG.sounds?.dice}:{})})
  const espera=globalThis.game?.dice3d?.waitFor3DAnimationByMessageID?.(msg?.id)
  if(espera)await Promise.race([espera,new Promise(ok=>setTimeout(ok,6000))]).catch(()=>{})
 }
}
const botao=(op,n)=>'<button type="button" data-v51="'+op+'">'+n+'</button>'
const chat=(c,msg,data={})=>ChatMessage.create({content:'<section class="nrpg-vinculo"><small>Turno '+c.round+'</small>'+msg+'</section>',flags:{[ns]:{painel51:{c:c.id,r:c.round,...data}}}})
const ato=e=>({id:e.id,p:e.dono})
const usar={sombra:'Prender com a sombra',corrente:'Lançar as correntes',insetos:'Atacar com os insetos'}
export function anexar(p,msg){
 const t=tipoCarta(p)
 if(!t||!p.parent)return
 const rep=obrigatoria(estado(p.parent),p.id,p.parent.round)
 if(rep&&t!=='insetos'){msg.content+='<p class="nrpg-vinculo">Continua prendendo '+nome(p.parent,rep.alvo)+'. Nada a rolar.</p>';return}
 msg.flags={...msg.flags,[ns]:{...msg.flags?.[ns],painel51:{c:p.parent.id,r:p.parent.round,p:p.id,item:p.selectedManeuver.itemId}}}
 msg.content+='<div class="nrpg-vinculo">'+botao('usar',rep?'Rolar o dano dos insetos':usar[t])+botao('passar',rep?'Soltar o alvo':'Não usar')+'</div>'
}
const preso={sombra:'está preso na sombra de',corrente:'está preso nas correntes de',insetos:'está coberto pelos insetos de'}
async function painelPreso(c,e){
 const b=sujeito(c,e.alvo),d=e.tipo==='insetos'?Math.max(0,perfil(b).athletics-3):0
 await chat(c,'<p><b>'+nome(c,e.alvo)+'</b> '+preso[e.tipo]+' <b>'+nome(c,e.dono)+'</b> e fica sem ação.'+(d?' Só pode se debater: move até '+d+' hex.':'')+(e.tipo==='sombra'?' Ele imita os movimentos do ninja.':'')+'</p>'+botao('soltar','Soltar o alvo'),ato(e))
}
async function painelFuga(c,e){
 const b=sujeito(c,e.alvo)
 await chat(c,'<p><b>'+nome(c,e.alvo)+'</b>, tente escapar!</p><p>'+(e.tipo==='insetos'?'Sua Destreza':'Sua Força')+' contra '+(e.tipo==='sombra'?'a Inteligência':'o Focus')+' de '+nome(c,e.dono)+'. Empate não solta.</p>'+botao('fugir','Tentar escapar')+(possui(b,escapeId)?botao('escape','Escapar com Nawanuke: +1 dado, 1 Chakra'):'')+botao('soltar','Soltar o alvo'),ato(e))
}
const continuar=e=>'Continuar prendendo'+(sustento[e.tipo]?' ('+sustento[e.tipo]+' Chakra)':'')
const dica=e=>livre(e)?'Você pode continuar prendendo e ainda escolher uma carta.':'Continuar prendendo é a sua ação do turno. Para usar outra carta, solte o alvo.'
async function painelDecisao(c,e){
 await chat(c,'<p><b>'+nome(c,e.dono)+'</b>, você ainda prende <b>'+nome(c,e.alvo)+'</b>. O que vai fazer?</p><p>'+dica(e)+'</p>'+botao('manter',continuar(e))+botao('soltar','Soltar o alvo'),ato(e))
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
 const presos=x=>new Set(x.elos.map(e=>e.alvo)),tontos=x=>new Set(x.atordoados.map(e=>e.id))
 for(const [id,de,para] of [['nrpg-apresado',presos(antes),presos(s)],['nrpg-atordoado',tontos(antes),tontos(s)]])
  for(const k of new Set([...de,...para]))if(de.has(k)!==para.has(k))
   try{await sujeito(c,k)?.actor?.toggleStatusEffect?.(id,{active:para.has(k)})}catch(err){console.warn('Naruto RPG |',err)}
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
  const faltam=s.elos.filter(e=>e.fugiuEm!==c.round)
  if(faltam.length){
   for(const e of faltam)await painelFuga(c,e)
   ui.notifications.info('Quem está preso tenta escapar pelo chat. Depois, clique de novo em Próximo Turno.')
   return false
  }
 }
 if(s.elos.length||s.usos.length||s.atordoados.length||s.fim){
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
 await derrubar(c,s)
 for(const p of c.combatants)if(impedido(p))await semAcao(c,p)
 for(const e of s.elos){
  const p=sujeito(c,e.dono)
  if(e.mantido<c.round)await painelDecisao(c,e)
  else if(p&&!livre(e)&&e.inicio<c.round&&!impedido(p))await p.selectManeuver(e.carta)
 }
}
async function resolver(c,s,p,q,roll,log,dados,registrar){
 const r=c.round,t=tipoCarta(p),m=obter(p),a=perfil(p)
 exigir(c.phase==='execution'&&c.currentActingCombatantId===p.id&&p.maneuverRevealed&&t&&m.id===q.item&&!s.usos.includes(p.id)&&!s.fim,'Esta carta não está mais disponível.')
 const rep=obrigatoria(s,p.id,r)
 if(q.op==='passar'){
  if(rep)retirar(s,rep)
  s.usos.push(p.id);log.push(rep?nome(c,rep.alvo)+' fica livre.':'A técnica não foi usada.');return
 }
 exigir(vivo(p)&&!impedido(p)&&a.focus>0,'Este ninja não pode agir.')
 exigir(!rep||rep.item===m.id,'Para continuar prendendo, a carta precisa ser a mesma.')
 const ids=rep?[rep.alvo]:q.alvos,max=t==='sombra'?a.intelligence:1
 exigir(Array.isArray(ids)&&ids.length&&new Set(ids).size===ids.length&&ids.length<=max,'Escolha de 1 a '+max+' alvo(s).')
 const alvos=ids.map(id=>sujeito(c,id))
 exigir(alvos.every(b=>b&&vivo(b)&&b.id!==p.id&&b.actor!==p.actor),'Alvo inválido ou fora de combate.')
 if(!rep){
  exigir(!s.elos.some(e=>e.dono===p.id&&e.tipo===t),'Solte o alvo atual antes de usar de novo.')
  exigir(ids.every(id=>!s.elos.some(e=>e.dono===id&&e.alvo===p.id)),'Os dois ninjas se prenderiam ao mesmo tempo. O Narrador decide.')
 }
 const teste_=async(quem,rotulo,n,d=6)=>{const x=await roll(n,d);dados.push({p:quem,rotulo,t:x});return x}
 let extra=0
 if(t==='sombra'&&q.estender===true)extra=(await teste_(p,'Esticar a sombra • Raciocínio + Prontidão',a.wits+a.alertness,7)).sucessos
 const limite=alcance(t,a,extra)
 for(const b of alvos){
  const v=perfil(b),dist=q.dist?.[b.id]
  let sucesso=true
  if(!rep){
   exigir(Number.isSafeInteger(dist)&&dist>=0&&q.confirmado===true,'Informe a distância até o alvo.')
   if(dist>limite){log.push('<b>'+esc(b.name)+'</b> está a '+dist+' hex. O alcance é '+limite+'. Não alcançou.');continue}
  }
  if(!rep&&t==='corrente'){
   const x=await teste_(p,'Correntes • Raciocínio + Focus',a.wits+a.focus),y=await teste_(b,'Desviar • Destreza + Esportes',v.dexterity+v.athletics)
   sucesso=disputa(x,y).vence
  }
  if(t==='insetos'){
   const mais=q.extra??0
   exigir(Number.isInteger(mais)&&mais>=0&&mais<=100,'Absorção inválida.')
   const bruto=getEffectiveManeuverStat(p.actor,m,'damage',a.intelligence+a.focus+3).value,abs=absorcao(b)+mais
   const z=await teste_(p,'Dano dos insetos',Math.max(1,bruto-abs)),d=banquete(z.sucessos,v)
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
   const ocupa=t!=='sombra'||game.settings?.get?.(ns,'kageManeOcupa')===true
   criar(s,{id:r+'.'+p.id+'.'+b.id,tipo:t,dono:p.id,alvo:b.id,item:m.id,livre:!ocupa,carta:ocupa?{...structuredClone(p.selectedManeuver),chiCost:0,willpowerCost:0,sustenta:true}:null},r,a.focus)
  }else if(!sucesso&&v.health>0&&t!=='insetos')log.push('<b>'+esc(b.name)+'</b> escapou.')
 }
 s.usos.push(p.id)
}
async function pagarChakra(p,n,registrar){
 if(!n)return
 const v=p.actor.system.resources.chi.value
 exigir(v>=n,p.name+' não tem Chakra para isso.')
 await p.actor.update({'system.resources.chi.value':v-n})
 registrar(()=>p.actor.update({'system.resources.chi.value':v}))
}
export async function executar(c,q,u,roll=rolar){
 exigir(c&&q.c===c.id&&q.r===c.round&&u?.active,'Este botão é de um turno que já passou.')
 const s=structuredClone(estado(c)),log=[],dados=[],r=c.round
 const p=sujeito(c,q.p),e=s.elos.find(x=>x.id===q.id&&x.dono===q.p)
 const fugir=['fugir','escape'].includes(q.op)
 exigir(p&&controla(u,fugir&&e?sujeito(c,e.alvo):p),'Sem permissão para esta ação.')
 const existentes=new Set(s.elos.map(x=>x.id)),desfazer=[],registrar=fn=>desfazer.unshift(fn)
 if(['usar','passar'].includes(q.op)){
  await resolver(c,s,p,q,roll,log,dados,registrar)
 }else{
  exigir(e,'Este alvo já está livre.')
  const b=sujeito(c,e.alvo)
  if(q.op==='soltar'){
   retirar(s,e);log.push('<b>'+esc(p.name)+'</b> soltou <b>'+esc(b?.name??'o alvo')+'</b>.')
  }else if(fugir){
   exigir(s.fim===r&&vivo(p)&&vivo(b),'A tentativa de escapar é no fim do turno.')
   exigir(e.fugiuEm!==r,'A tentativa deste turno já foi feita.')
   const mais=q.op==='escape'
   exigir(!mais||possui(b,escapeId),'Este ninja não conhece o Nawanuke.')
   if(mais)await pagarChakra(b,1,registrar)
   const [x,y]=fuga(e.tipo,perfil(p),perfil(b),mais)
   const a=await roll(x);dados.push({p:b,rotulo:'Escapar • '+(e.tipo==='insetos'?'Destreza':'Força')+(mais?' + Nawanuke':''),t:a})
   const d=await roll(y);dados.push({p,rotulo:'Segurar • '+(e.tipo==='sombra'?'Inteligência':'Focus'),t:d})
   e.fugiuEm=r
   if(disputa(a,d).vence){retirar(s,e);log.push('<b>'+esc(b.name)+'</b> escapou!')}
   else if(r>=e.ate){retirar(s,e);log.push('<b>'+esc(b.name)+'</b> não escapou, mas '+nomes[e.tipo]+' chegou ao limite de turnos e terminou.')}
   else log.push('<b>'+esc(b.name)+'</b> não escapou.')
  }else{
   exigir(q.op==='manter'&&c.phase==='selection'&&e.mantido<r&&r<=e.ate,'Essa decisão já foi tomada.')
   exigir(vivo(p)&&vivo(b),'Um dos ninjas está fora de combate.')
   exigir(livre(e)||!impedido(p),p.name+' está sem ação e não pode continuar prendendo.')
   await pagarChakra(p,sustento[e.tipo],registrar)
   e.mantido=r;log.push('<b>'+esc(p.name)+'</b> continua prendendo <b>'+esc(b.name)+'</b>.'+(sustento[e.tipo]?' Gastou '+sustento[e.tipo]+' Chakra.':''))
  }
 }
 try{exigir(c.round===r,'O turno mudou.');await gravar(c,s)}
 catch(err){for(const fn of desfazer)await fn();throw err}
 for(const x of s.elos)if(!existentes.has(x.id)){
  const alvo=sujeito(c,x.alvo)
  if(['pending','interrupted'].includes(alvo.actionStatus))await alvo.setFlag(ns,'actionStatus','skipped')
 }
 await mostrarDados(dados)
 if(log.length)await chat(c,log.map(x=>'<p>'+x+'</p>').join(''))
 if(q.op==='manter'){
  await semAcao(c,sujeito(c,e.alvo))
  if(!livre(e))await p.selectManeuver(e.carta)
  await derrubar(c,structuredClone(estado(c)))
 }
 if(q.op==='soltar'&&c.phase==='selection'){
  await devolver(c,sujeito(c,e.alvo))
  if(p.selectedManeuver?.sustenta)await p.clearManeuverSelection()
 }
 for(const x of s.elos)if(!existentes.has(x.id))await painelPreso(c,x)
}
export async function abandonar(p){
 const c=p.parent,s=structuredClone(estado(c)),e=obrigatoria(s,p.id,c?.round)
 if(e&&!s.usos.includes(p.id)){retirar(s,e);await gravar(c,s)}
}
async function enviar(c,q){
 const gm=lider();exigir(gm,'É preciso um Narrador conectado.')
 if(game.user.id===gm.id)await fila(c,()=>executar(c,q,game.user))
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
 if(rep){const v=await tela.perguntar(nomes[t],[extra],{movel:true});return v?{extra:v.extra}:null}
 const op=Array.from(c.combatants).filter(b=>vivo(b)&&b.id!==p.id&&(!b.hidden||game.user.isGM))
 exigir(op.length,'Nenhum alvo disponível.')
 const a=perfil(p),max=t==='sombra'?a.intelligence:1,alc=alcance(t,a)
 for(const b of op){
  const d=distancia(p,b)
  campos.push({k:b.id,rotulo:b.name,marca:true,valor:!!b.token?.object&&!!game.user.targets?.has(b.token.object),lado:{k:'d_'+b.id,rotulo:'hex',numero:d??0,min:0}})
 }
 if(t==='sombra')campos.push({k:'estender',marca:true,rotulo:'Esticar a sombra por um objeto',ajuda:'Use a sombra de uma árvore, muro ou pessoa que a sua já toca. Rola Raciocínio + Prontidão, dificuldade 7. Cada sucesso soma 1 hexágono.'})
 if(t==='insetos')campos.push(extra)
 const texto='Alcance: '+alc+' hexágonos. '+(max>1?'Escolha até '+max+' alvos.':'Escolha 1 alvo.')+' A distância vem do mapa; corrija se precisar. '+(t==='sombra'?'A sua sombra precisa tocar a sombra do alvo.':'É preciso ver o alvo, sem obstáculo no caminho.')
 for(;;){
  const v=await tela.perguntar(nomes[t],campos,{movel:true,texto,confirmar:usar[t]})
  if(!v)return null
  const ids=op.filter(b=>v[b.id]).map(b=>b.id),longe=op.find(b=>v[b.id]&&v['d_'+b.id]>alc)
  if(!ids.length||ids.length>max)avisar(max>1?'Escolha de 1 a '+max+' alvos.':'Escolha 1 alvo.')
  else if(longe&&!v.estender)avisar(longe.name+' está a '+v['d_'+longe.id]+' hexágonos. Seu alcance é '+alc+'.')
  else return {alvos:ids,dist:Object.fromEntries(ids.map(id=>[id,v['d_'+id]])),extra:v.extra??0,estender:v.estender,confirmado:true}
  for(const f of campos){if(f.marca)f.valor=v[f.k];else f.numero=v[f.k];if(f.lado)f.lado.numero=v[f.lado.k]}
 }
}
export function instalarVinculos(){
 Hooks.on('createChatMessage',(msg,opt,uid)=>{
  const q=msg.flags?.[ns]?.pedido51
  if(!q||lider()?.id!==game.user.id)return
  const c=game.combats.get(q.c),u=game.users.get(uid)
  if(!c||!u)return
  fila(c,()=>executar(c,q,u)).catch(err=>ChatMessage.create({whisper:[uid,game.user.id],content:esc(err.message)}))
 })
 // Combate apagado: ninguém fica com o ícone de preso
 Hooks.on('deleteCombat',c=>{
  if(lider()?.id===game.user.id)marcar(c,estado(c),inicial())
 })
 Hooks.on('renderChatMessageHTML',(msg,html)=>{
  const base=msg.flags?.[ns]?.painel51
  if(!base)return
  const c=game.combats.get(base.c)
  for(const btn of html.querySelectorAll('[data-v51]')){
   const op=btn.dataset.v51,e=estado(c).elos.find(x=>x.id===base.id)
   const id=['fugir','escape'].includes(op)?e?.alvo:base.p
   if(!c||c.round!==base.r||!controla(game.user,sujeito(c,id))){btn.hidden=true;btn.style?.setProperty?.('display','none','important');continue}
   btn.onclick=async ev=>{
    ev.preventDefault();btn.disabled=true
    try{
     const v=op==='usar'?await escolher(c,sujeito(c,id)):{}
     if(v)await enviar(c,{...base,op,...v})
    }catch(err){avisar(err.message)}finally{btn.disabled=false}
   }
  }
 })
}
