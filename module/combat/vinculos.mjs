import {contar,contaUm} from '../motor/regra-um.mjs'
import {perfis551,alcance551,conferirTrajeto,conferirSalto} from '../motor/projeteis551.mjs'
import {resolverVeneno,ativos,atualizar,impede,vencidos,vencer,temEfeito,retirarEfeito,fotoEfeitos,restaurarEfeitos,porEfeito,envenenar,nomeVeneno,barra,chaveTurno} from './mesa54.mjs'
import {usoDaCarta,escolherUso,resolverUso,venenoDaArma} from './usos55.mjs'
import {catalogo} from '../motor/catalogo54.mjs'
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
 if(usoDaCarta(p))return p.maneuverRevealed&&!estado(c).usos.includes(p.id)
 if(!t||!p.maneuverRevealed||estado(c).usos.includes(p.id))return false
 const rep=obrigatoria(estado(c),p.id,c.round)
 return !rep||repeteDano(rep.tipo)
}
// Quem o salto evita é quem foi interrompido. A mira no mapa não conta. Sem esquiva possível, diz o motivo.
export function situacaoDoSalto(c,p){
 const at=sujeito(c,c.interruptionStack?.at(-1)),quem=at?.name,carta=at?.maneuverRevealed?at.selectedManeuver?.name??'':''
 const nao=texto=>({modo:'',quem,carta,texto})
 if(!at)return nao('Você não interrompeu ninguém. Para evitar um ataque, interrompa o atacante depois que ele revelar a carta.')
 if(!at.maneuverRevealed)return nao(quem+' ainda não revelou a carta. Espere a revelação para tentar evitar o ataque.')
 if(jaRolou(at))return nao(quem+' já rolou o ataque. Não dá mais para evitá-lo.')
 if(!(p.selectedManeuverSpeed>at.selectedManeuverSpeed))return nao('O salto precisa ser mais rápido que a carta de '+quem+'.')
 const mira=at.selectedManeuver?.mira551
 if(perfis551[idItem(obter(at))]==='chakra'){
  if(mira?.alvo!==p.id)return nao('O projétil de '+quem+' não foi declarado contra você.')
  return {modo:'auto',quem,carta,texto:quem+' lançou um projétil contra você. Cada um rola seus dados. No empate, você escapa.'}
 }
 return {modo:'manual',quem,carta,texto:'Escolha evitar só se a carta de '+quem+' for um projétil contra você.'}
}
const avisar=m=>{ui.notifications.warn(m);return false}
export function podeEscolher(p,d){
 const ausente=requisito(p.actor,obter(p,d.itemId))
 if(ausente)return avisar(ausente)
 if(d.sustenta)return true
 if(d.uso&&!(obter(p,d.itemId)?.system.quantity>0))return avisar('Este item acabou.')
 if(continuando(p))return avisar('Antes, decida se continua o tratamento.')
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
// Soma da queda (p. 88) com a falha crítica na rolagem de dano, que também custa 2 (p. 87)
const penaDe=(s,p,r)=>(s.quedas??[]).filter(x=>x.id===p.id&&!x.perde&&x.turno<r).reduce((n,x)=>n+(x.critica?2:penaQueda(p)),0)
// A carta guardada para os próximos turnos volta à Velocidade normal: a queda pesa em uma carta só
function cartaSustentada(s,p,r){
 const d={...structuredClone(p.selectedManeuver),chiCost:0,willpowerCost:0,sustenta:true}
 const n=penaDe(s,p,r)
 if(!n||!Number.isFinite(d.speed))return d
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
import {distancia,pontos551} from './medicao551.mjs'
export {distancia}
export async function rolar(n,d=6){
 exigir(Number.isInteger(n)&&n>=0&&n<=200,'Parada fora da faixa')
 if(!n)return teste([],d)
 const roll=await new Roll(n+'d10').evaluate()
 return {...teste(roll.dice[0].results.map(r=>r.result),d),roll}
}
// Cada ninja rola no chat com o próprio nome. É daqui que o Dice So Nice tira os dados.
// Um só cartão para toda rolagem: Características, somas, dados e resultado
const chaves={'Raciocínio':'wits','Focus':'focus','Prontidão':'alertness','Destreza':'dexterity','Esportes':'athletics','Percepção':'perception','Força':'strength','Inteligência':'intelligence','Empatia Animal':'animal_empathy','Vigor':'stamina','Arremesso':'arremesso','Jinchuuriki':'jinchuuriki','Vontade':'fv','Nawanuke':'nawa','Rede':'rede'}
function partesDe(p,rotulo,n){
 const nomes=(rotulo.split(' • ')[1]??'').split(' + '),caixas=[],mods=[]
 if(!p?.actor?.items||!nomes.every(k=>Object.hasOwn(chaves,k)))return {caixas:[],mods:[]}
 const a={...perfil(p),fv:p.actor.system.resources?.willpower?.max??0,rede:3}
 for(const k of nomes)if(chaves[k]==='nawa')mods.push(['Nawanuke',1]);else caixas.push([k,a[chaves[k]]??0])
 return {caixas,mods}
}
// O que faltar para fechar a conta aparece como efeito ativo
function completar(partes,n,min){
 const x=[...partes.caixas,...partes.mods].reduce((s,[,v])=>s+v,0)
 return partes.caixas.length&&x!==n&&!(min&&x<min&&n===min)?{...partes,mods:[...partes.mods,['Efeitos ativos',n-x]]}:partes
}
const sinal=v=>(v>=0?'+':'−')+Math.abs(v)
const corpoDados=partes=>(partes?.caixas?.length?'<div class="roll-info">'+partes.caixas.map(([k,v])=>'<div class="roll-trait"><span class="trait-label">'+esc(k)+'</span><span class="trait-value">'+v+'</span></div>').join('<span class="roll-plus">+</span>')+'</div>':'')+(partes?.mods?.length?'<div class="modifiers-section"><ul class="modifiers-list">'+partes.mods.map(([k,v])=>'<li>'+esc(k)+': <strong>'+sinal(v)+'</strong></li>').join('')+'</ul></div>':'')
const dividir=(rotulo,ctx)=>{const [tecnica,quem]=(ctx??'').split(' • ');return {titulo:quem?tecnica:rotulo.split(' • ')[0],quem:quem??ctx??'',acao:quem||ctx?rotulo.split(' • ')[0]:''}}
const topo=(rotulo,ctx,botao='')=>{const d=dividir(rotulo,ctx);return '<div class="card-header"><h3>'+esc(d.titulo)+'</h3>'+botao+'</div><div class="card-content">'+(d.quem?'<p class="nrpg-ctx">'+esc(d.quem)+'</p>':'')+(d.acao?'<p class="nrpg-acao">'+esc(d.acao)+'</p>':'')}
const cartaoDados=(rotulo,t,ctx,partes)=>{
  const {anulados:fora,brutos}=contar(t.dados,t.dificuldade)
  const faces=t.dados.map(x=>'<span class="die d10'+(x>=t.dificuldade?' success':x===1?' failure':'')+'">'+x+'</span>').join('')||'<em>sem dados</em>'
  const tipo=t.critica?'criticalFailure':t.sucessos?'success':'failure'
  return '<div class="naruto-rpg-lab chat-card roll-result nrpg-rolagem '+tipo+'">'+topo(rotulo,ctx,'<button type="button" class="reroll-button" title="Desfazer (só o Narrador vê)" aria-label="Desfazer"><i class="fas fa-rotate-left"></i></button>')+corpoDados(partes)
   +'<div class="roll-summary"><span class="dice-pool">'+t.dados.length+'d10</span><span class="difficulty">Dificuldade '+t.dificuldade+'</span></div><div class="dice-results">'+faces+'</div><div class="roll-result-summary '+tipo+'">'
   +(fora?'<div class="ones-removed">'+contaUm(brutos,fora)+'</div>':'')
   +'<div class="final-result"><span class="result-label">'+(t.critica?'Falha crítica':t.sucessos?t.sucessos+(t.sucessos===1?' sucesso':' sucessos'):'Nenhum sucesso')+'</span></div></div></div></div>'
}
const esperar3D=async id=>{
 const espera=globalThis.game?.dice3d?.waitFor3DAnimationByMessageID?.(id)
 if(espera)await Promise.race([espera,new Promise(ok=>setTimeout(ok,6000))]).catch(()=>{})
}
// Respeita o modo escolhido no chat: pública, só para o Narrador ou às cegas
const comModo=(d,modo)=>{ChatMessage.applyMode(d,modo??game.settings.get('core','messageMode'));return d}
const postarDados=(p,rotulo,t,flags,ctx,partes)=>ChatMessage.create(comModo({
   speaker:ChatMessage.getSpeaker({actor:p.actor,token:p.token}),content:cartaoDados(rotulo,t,ctx,partes),flags:{[ns]:{...flags,dado54:{c:p.parent?.id,r:p.parent?.round,p:p.id,n:t.dados.length,d:t.dificuldade,rotulo,ctx}}},
   ...(t.roll?{rolls:[t.roll],sound:CONFIG.sounds?.dice}:{})}))
async function mostrarDados(lista){
 for(const {p,rotulo,t,ctx,partes} of lista){
  if(t.mostrado)continue
  const msg=await postarDados(p,rotulo,t,null,ctx,partes)
  await esperar3D(msg?.id)
 }
}
const botao=(op,n)=>'<button type="button" data-v51="'+op+'">'+n+'</button>'
// Mensagens criadas durante uma ação. Rolagem secreta deixa o resultado só com o Narrador.
let gravando=null
async function chat(c,msg,data){
 const m=await ChatMessage.create({content:'<section class="nrpg-vinculo"><small>Turno '+c.round+'</small>'+msg+'</section>',
  ...(gravando?.secreto&&!data?{whisper:Array.from(game.users??[]).filter(u=>u.isGM).map(u=>u.id)}:{}),
  flags:{[ns]:{painel51:{c:c.id,r:c.round,...data}}}})
 if(m?.id)gravando?.msgs.push(m.id)
 return m
}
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
 const u=usoDaCarta(p)
 if(u){
  msg.flags={...msg.flags,[ns]:{...msg.flags?.[ns],painel51:{c:p.parent.id,r:p.parent.round,p:p.id,item:p.selectedManeuver.itemId}}}
  msg.content+='<div class="nrpg-vinculo"><p>'+esc(u.texto)+'</p>'+botao('usar',esc(u.rotulo))+botao('passar','Não usar')+'</div>'
  return
 }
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
 const quedas=x=>new Set((x.quedas??[]).filter(e=>!e.critica).map(e=>e.id))
 const presos=x=>new Set(x.elos.map(e=>e.alvo)),tontos=x=>new Set(x.atordoados.map(e=>e.id))
 for(const [id,de,para] of [['nrpg-derrubado',quedas(antes),quedas(s)],['nrpg-apresado',presos(antes),presos(s)],['nrpg-atordoado',tontos(antes),tontos(s)]])
  for(const k of new Set([...de,...para]))if(de.has(k)!==para.has(k))
   try{
    const actor=sujeito(c,k)?.actor
    if(id==='nrpg-derrubado'&&actor?.createEmbeddedDocuments){
     // O ícone pertence apenas a este combate. A penalidade entra na carta uma vez.
     const anterior=Array.from(actor.effects).find(x=>x.getFlag?.(ns,'queda52')===c.id)
     if(para.has(k)&&!anterior)await actor.createEmbeddedDocuments('ActiveEffect',[{name:'Derrubado',img:'icons/svg/falling.svg',statuses:[id],showIcon:2,flags:{[ns]:{queda52:c.id}}}])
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
// Venenos e redes: cada vítima recebe o pedido de rolagem no chat. O turno só passa quando todos rolarem.
const redes=c=>Array.from(c.combatants).filter(p=>vivo(p)&&temEfeito(p.actor,'rede')&&temEfeito(p.actor,'rede').ultima!==chaveTurno(c))
const faltaResistir=c=>[...redes(c).map(p=>({op:'rede55',p:p.id,id:p.id})),...vencidos(c).filter(x=>vivo(x.p)).map(({p,x})=>({op:'resistir54',p:p.id,id:p.id+'|'+x.id,veneno:x.id}))]
async function resistencias(c){
 for(const k of faltaResistir(c)){
  const q={c:c.id,r:c.round,...k}
  if(!pedidoAberto(c,chaveDe(q)))await processar(c,q,game.user)
 }
 if(!faltaResistir(c).length)return true
 ui.notifications.info('Falta rolar resistência no chat. Depois, clique de novo em Próximo Turno.')
 return false
}
async function resolverRede(c,q,u,roll,mostrar){
 const b=sujeito(c,q.p),x=b&&temEfeito(b.actor,'rede')
 exigir(u?.isGM&&x&&x.ultima!==chaveTurno(c),'Esta tentativa já foi feita.')
 const ctx='Rede • '+b.name,n=parada(b,perfil(b).strength),dados=[]
 const rola=async(rotulo,n,partes)=>{const t=await roll(n,6,{p:b,rotulo,ctx,partes});dados.push({p:b,rotulo,ctx,partes,t});return t}
 const a=await rola('Soltar-se • Força',n,completar(partesDe(b,'x • Força',n),n)),d=await rola('A rede segura • Rede',3,{caixas:[['Rede',3]],mods:[]})
 if(disputa(a,d).vence)await retirarEfeito(b.actor,'rede')
 else await porEfeito(c,b.actor,{tag:'rede',nome:'Preso na rede',img:'icons/svg/net.svg',statuses:['nrpg-apresado'],texto:'Sem ação até se soltar.',mais:{dono:x.dono,ultima:chaveTurno(c)}})
 await mostrar(dados)
 await chat(c,'<p><b>'+nome(c,b.id)+'</b> '+(disputa(a,d).vence?'se soltou da rede!':'continua preso na rede.')+'</p>')
}
const avisarVeneno=c=>(p,id,texto,dorme)=>chat(c,'<p>'+texto+'</p>'+(dorme?botao('acordar55','Acordar: sofreu dano ou barulho'):'')+botao('curar55','Encerrar o veneno (jutsu ou Narrador)'),{k:'toxina',id:p.id+'|'+id,p:p.id,veneno:id,gm:true})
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
 if(!await resistencias(c))return false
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
 await vencer(c)
 await arrumar(c)
 await derrubar(c,s)
 for(const tr of s.tratamentos??[])if(tr.duvida)await chat(c,'<p><b>'+nome(c,tr.dono)+'</b> sofreu dano durante o tratamento. Teste a concentração antes de continuar.</p>'+botao('concentrar','Testar Força de Vontade'),{k:'concentrar',id:tr.dono,p:tr.dono,alvo:tr.alvo,inicio:tr.turno})
 for(const tr of s.tratamentos??[])if(!impedido(sujeito(c,tr.dono)))await chat(c,'<p><b>'+nome(c,tr.dono)+'</b>, você está tratando <b>'+nome(c,tr.alvo)+'</b>.</p><p>'+barra(tr.total,10,'Tratamento')+'</p><p>Continuar é a sua ação do turno e não custa Chakra.</p>'+botao('continuarCura','Continuar o tratamento')+botao('cancelarCura','Parar e escolher outra carta'),{k:'cura',id:tr.dono,p:tr.dono})
 for(const p of c.combatants)if(impedido(p))await semAcao(c,p)
 for(const e of s.elos){
  const p=sujeito(c,e.dono)
  if(e.tipo==='lamina'){await painelPreso(c,e);continue}
  if(e.mantido<c.round){if(e.tipo!=='diamante'||s.elos.find(x=>x.tipo===e.tipo&&x.dono===e.dono)===e)await painelDecisao(c,e)}
  else if(p&&!livre(e)&&e.inicio<c.round&&!impedido(p))await p.selectManeuver(e.carta)
 }
}
async function resolver(c,s,p,q,roll,log,dados,registrar,u,presos){
 const r=c.round,uso=usoDaCarta(p),t=uso?'uso':tipoCarta(p),m=obter(p),a=perfil(p)
 exigir(c.phase==='execution'&&c.currentActingCombatantId===p.id&&p.maneuverRevealed&&t&&m.id===q.item&&!s.usos.includes(p.id)&&!s.fim,'Esta carta não está mais disponível.')
 const rep=obrigatoria(s,p.id,r)
 if(q.op==='passar'){
  if(t==='cura')s.tratamentos=(s.tratamentos??[]).filter(x=>x.dono!==p.id)
  if(rep)retirar(s,rep)
  s.usos.push(p.id);log.push(rep?nome(c,rep.alvo)+' fica livre.':'A técnica não foi usada.');return
 }
 const regra=perfis[idItem(m)]
 exigir(vivo(p)&&!impedido(p)&&(uso||regra||a.focus>0),'Este ninja não pode agir.')
 exigir(!rep||rep.item===m.id,'Para continuar prendendo, a carta precisa ser a mesma.')
 if(agarra(t))exigir(a.grab>0,'É preciso ter Apresamento.')
 let foco=''
 const teste_=async(quem,rotulo,n,d=6,min=0,partes,contexto)=>{
  const ctx=contexto??cena(c,curto(m.name??regra?.nome),p.name,foco);n=parada(quem,n,min)
  partes=completar(partes??partesDe(quem,rotulo,n),n,min)
  const x=await roll(n,d,{p:quem,rotulo,ctx,partes});dados.push({p:quem,rotulo,ctx,partes,t:x});return x
 }
 if(uso)return resolverUso(ajudaUso,{c,s,p,q,teste_,log,registrar,u,presos,foco:n=>{foco=n}})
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
   exigir(vivo(at)&&at.maneuverRevealed&&!jaRolou(at),'Interrompa um projétil revelado antes do dano.')
   const id=idItem(obter(at)),declaracao=at.selectedManeuver?.mira551,declarado=perfis551[id]==='chakra'
   // Kunais, flechas e técnicas sem perfil próprio: quem salta confirma que é um projétil contra ele (Básico p. 54)
   exigir(declarado||q.manual===true,'Esta carta ainda não possui esquiva automática. Confirme que é um projétil contra você.')
   const erro=conferirSalto({declaracao:declarado?declaracao:{id,turno:r,alvo:p.id},turno:r,id,alvo:p.id,velocidade:p.selectedManeuverSpeed,ataque:at.selectedManeuverSpeed})
   exigir(!erro,erro)
   const trajeto=declarado?validarMira551(at):''
   exigir(!trajeto, trajeto)
   foco=at.name
   const x=perfil(at),rot='Projétil • Raciocínio + Focus',def='Esquiva • Destreza + Esportes'
   const ataque=await teste_(at,rot,x.wits+x.focus,6,0,partesDe(at,rot),cena(c,curto(obter(at).name??at.selectedManeuver.name),at.name,p.name))
   const salto=await teste_(p,def,a.dexterity+a.athletics,6,0,partesDe(p,def))
   // Sem declaração, a carta pode ter outros alvos: o ataque não é encerrado
   if(declarado&&!disputa(ataque,salto).vence)s.usos.push(at.id)
   log.push(disputa(ataque,salto).vence?'Projétil acertou. Encerre o salto e resolva o dano na carta do atacante.':'Esquivou do projétil. Não aplique dano. Ele segue em linha reta até o fim do alcance.')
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
   const z=await teste_(p,'Dano • '+bruto+' − '+abs+' de Absorção',Math.max(1,bruto-abs),6,1,partesDano(m,a,b,bruto,abs)),d=banquete(z.sucessos,v)
   if(z.critica)desequilibrar(c,s,p,log)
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
async function cuidar(c,q,u){
 const b=sujeito(c,q.p),lista=ativos(b?.actor),x=lista.find(v=>v.id===q.veneno)
 exigir(u?.isGM&&x,'Este veneno já terminou.')
 await atualizar(b.actor,q.op==='curar55'?lista.filter(v=>v!==x):lista.map(v=>v===x?{...x,acordado:true}:v))
 await chat(c,'<p><b>'+nome(c,b.id)+'</b> '+(q.op==='curar55'?'está livre: '+esc(nomeVeneno(x.id))+' terminou.':'acordou. Volta a dormir se o veneno vencer a próxima rolagem.')+'</p>')
 if(c.phase==='selection')await devolver(c,b)
}
const continuando=p=>{const s=estado(p?.parent);return p?.selectedManeuver?null:s.tratamentos?.find(x=>x.dono===p?.id&&x.turno===p.parent?.round-1)}
export async function executar(c,q,u,roll=rolar){
 exigir(c&&q.c===c.id&&q.r===c.round&&u?.active,'Este botão é de um turno que já passou.')
 if(q.op==='resistir54')return resolverVeneno(c,q,u,roll,mostrarDados,avisarVeneno(c))
 if(q.op==='rede55')return resolverRede(c,q,u,roll,mostrarDados)
 if(['golpe55','critica55'].includes(q.op))return resolverGolpe(c,q,u)
 if(['acordar55','curar55'].includes(q.op))return cuidar(c,q,u)
 const presos=[]
 const s=structuredClone(estado(c)),log=[],dados=[],r=c.round
 const p=sujeito(c,q.p),e=s.elos.find(x=>x.id===q.id&&x.dono===q.p)
 const fugir=['fugir','escape'].includes(q.op)
 exigir(p&&controla(u,fugir&&e?sujeito(c,e.alvo):p),'Sem permissão para esta ação.')
 const liberados=s.elos.filter(x=>x.id===e?.id||e?.tipo==='diamante'&&x.tipo===e.tipo&&x.dono===e.dono).map(x=>x.alvo)
 const ctx=e?cena(c,tecnica(c,e),p?.name,sujeito(c,e.alvo)?.name):cena(c,'Absorção de Venenos',p?.name,sujeito(c,q.alvo)?.name)
 const rola=async(quem,rotulo,n,d)=>{n=parada(quem,n);const partes=completar(partesDe(quem,rotulo,n),n);const x=await roll(n,d,{p:quem,rotulo,ctx,partes});dados.push({p:quem,rotulo,ctx,partes,t:x});return x}
 const existentes=new Set(s.elos.map(x=>x.id)),desfazer=[],registrar=fn=>desfazer.unshift(fn)
 try{
 if(q.op==='cancelarCura'){
  exigir(c.phase==='selection'&&!p.selectedManeuver,'Decida antes de selecionar sua carta.')
  s.tratamentos=(s.tratamentos??[]).filter(x=>x.dono!==p.id)
  log.push('Tratamento encerrado.')
 }else if(q.op==='continuarCura'){
  const tr=continuando(p)
  exigir(c.phase==='selection'&&tr,'Tratamento encerrado.')
  exigir(!tr.duvida,'Antes, teste a concentração pelo botão do chat.')
  exigir(vivo(sujeito(c,tr.alvo))&&!impedido(p),'O tratamento não pode continuar.')
  log.push('<b>'+esc(p.name)+'</b> continua o tratamento.')
 }else if(q.op==='concentrar'){
  const tr=s.tratamentos?.find(x=>x.dono===p.id&&x.alvo===q.alvo&&x.turno===q.inicio)
  exigir(tr&&vivo(p)&&tr.duvida,'Nada a testar agora.')
  const z=await rola(p,'Manter a concentração • Vontade',p.actor.system.resources.willpower.max,8)
  delete tr.duvida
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
  await resolver(c,s,p,q,roll,log,dados,registrar,u,presos)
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
 for(const id of presos){const b=sujeito(c,id);if(['pending','interrupted'].includes(b.actionStatus))await b.setFlag(ns,'actionStatus','skipped')}
 for(const x of s.elos)if(!existentes.has(x.id)){
  const alvo=sujeito(c,x.alvo)
  if(['pending','interrupted'].includes(alvo.actionStatus))await alvo.setFlag(ns,'actionStatus','skipped')
 }
 await mostrarDados(dados)
 if(log.length)await chat(c,log.map(x=>'<p>'+x+'</p>').join(''))
 if(q.op==='continuarCura')await p.selectManeuver(structuredClone(estado(c).tratamentos.find(x=>x.dono===p.id).carta))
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
  if(f?.secreto)gravando.secreto=true
  if(f){exigir(f.dados.length===n,'A situação mudou antes da rolagem. Clique de novo na ação.');return {...teste(f.dados,d),mostrado:true}}
  if(!rolaSozinho(quem.p))throw new Pedido(quem,n,d)
  const t=await rolar(n,d)
  const msg=await postarDados(quem.p,quem.rotulo,t,null,quem.ctx,quem.partes),secreto=!!(msg?.blind||msg?.whisper?.length)
  await esperar3D(msg?.id)
  if(secreto)gravando.secreto=true
  feitos.push({dados:t.dados,msg:msg?.id,secreto})
  return {...t,mostrado:true}
 }
 const antes=foto(c),anterior=gravando,meu=gravando={msgs:[],secreto:false}
 try{await executar(c,q,u,roll)}
 catch(err){
  if(!(err instanceof Pedido)){await arrumar(c,q,false);throw err}
  await ChatMessage.create({
   speaker:ChatMessage.getSpeaker({actor:err.p.actor,token:err.p.token}),
   content:'<div class="naruto-rpg-lab chat-card roll-result pedido">'+topo(err.rotulo,err.ctx)+corpoDados(err.partes)+'<div class="roll-summary"><span class="dice-pool">'+err.n+'d10</span><span class="difficulty">Dificuldade '+err.d+'</span></div><button type="button" class="nrpg-rolar" data-rolar52>'+esc(err.p.name)+': rolar '+err.n+(err.n===1?' dado':' dados')+'</button></div></div>',
   flags:{[ns]:{rolar52:{c:c.id,r:c.round,p:err.p.id,n:err.n,d:err.d,rotulo:err.rotulo,ctx:err.ctx,partes:err.partes,chave:chaveDe(q),q,feitos,feito:false}}}})
  await arrumar(c,q,true)
  return
 }finally{gravando=anterior}
 const pilha=ultimas.get(c.id)??[]
 pilha.push({q,feitos,antes,depois:foto(c),msgs:meu.msgs,golpe:q.golpe});ultimas.set(c.id,pilha.slice(-12))
 await arrumar(c,q,false)
}
// Fotografias do combate, para o Narrador desfazer ação por ação, da última para a primeira
const ultimas=new Map()
const campos54=['selectedManeuver','selectionStatus','actionStatus','maneuverRevealed']
const foto=c=>JSON.stringify({s:estado(c),cs:Array.from(c.combatants).filter(p=>p.actor).map(p=>({id:p.id,
 r:Object.fromEntries(['health','chi','willpower'].map(k=>[k,p.actor.system.resources?.[k]?.value??null])),
 f:Object.fromEntries(campos54.map(k=>[k,p.getFlag(ns,k)??null])),
 v:ativos(p.actor),im:p.actor.getFlag?.(ns,'imunes55')??null,ef:p.actor.effects?fotoEfeitos(p.actor):[],
 q:Array.from(p.actor.items).filter(i=>['weapon','equipment'].includes(i.type)).map(i=>[i.id,i.system.quantity??null,i.getFlag?.(ns,'veneno55')??null])}))})
async function voltar(c,texto){
 const f=JSON.parse(texto),agora=JSON.parse(foto(c)),dif=(a,b)=>JSON.stringify(a)!==JSON.stringify(b)
 for(const x of f.cs){
  const p=sujeito(c,x.id),y=agora.cs.find(k=>k.id===x.id)
  if(!p?.actor||!y)continue
  const up=Object.fromEntries(Object.entries(x.r).filter(([k,v])=>v!==y.r[k]).map(([k,v])=>['system.resources.'+k+'.value',v]))
  if(Object.keys(up).length)await p.actor.update(up)
  for(const [id,n,ven] of x.q){
   const i=p.actor.items.get(id),z=y.q.find(k=>k[0]===id)
   if(!i||!z)continue
   if(z[1]!==n)await i.update({'system.quantity':n})
   if(dif(z[2],ven))await i.setFlag(ns,'veneno55',ven)
  }
  if(dif(x.im,y.im))await p.actor.setFlag(ns,'imunes55',Object.fromEntries(Object.keys(y.im??{}).map(k=>[k,x.im?.[k]??null])))
  if(dif(x.ef,y.ef))await restaurarEfeitos(p.actor,x.ef)
  if(dif(x.v,y.v))await atualizar(p.actor,x.v)
  for(const k of campos54)if(dif(x.f[k],y.f[k]))await p.setFlag(ns,k,x.f[k])
 }
 await gravar(c,f.s)
}
// Só o Narrador: desfaz a ação daquela rolagem e devolve o botão, como um "Ctrl + Z"
const anular=async ids=>{for(const id of new Set(ids)){const m=game.messages.get(id);if(m&&!m.flags?.[ns]?.anulado55)await m.update({['flags.'+ns+'.anulado55']:true})}}
const seguiu='O combate já seguiu depois desta rolagem. Desfaça primeiro a ação mais recente ou ajuste à mão.'
export async function desfazer(msg){
 exigir(game.user.isGM,'Só o Narrador pode desfazer.')
 const f=msg.flags?.[ns]??{},x=f.golpe55??f.dado54,c=x&&game.combats.get(x.c)
 exigir(!f.anulado55,'Esta rolagem já foi desfeita.')
 if(!c){
  // Fora de combate: devolve a Saúde, se ninguém mexeu nela depois
  const d=f.dano55,a=d&&await fromUuid(d.ator)
  if(a){exigir(a.system.resources.health.value===d.depois,'A Saúde do alvo mudou. Ajuste à mão.');await a.update({'system.resources.health.value':d.antes})}
  return anular([msg.id])
 }
 return fila(c,async()=>{
  const pilha=ultimas.get(c.id)??[],u=pilha.at(-1),ultima=u&&(u.feitos.some(k=>k.msg===msg.id)||u.golpe===msg.id)
  const pode=()=>exigir(ultima&&x.r===c.round&&foto(c)===u.depois,seguiu)
  if(f.golpe55){
   const p=sujeito(c,x.p),minhas=pilha.filter(k=>k.golpe===msg.id)
   exigir(x.r===c.round&&c.currentActingCombatantId===x.p,seguiu)
   if(minhas.length){pode();exigir(pilha.slice(-minhas.length).every(k=>k.golpe===msg.id),seguiu);await voltar(c,minhas[0].antes);pilha.splice(-minhas.length);await anular(minhas.flatMap(k=>k.msgs))}
   for(const [id,antes,depois] of x.gastos??[]){const i=p.actor.items.get(id);if(i&&i.system.quantity===depois)await i.update({'system.quantity':antes})}
   await p.setFlag(ns,'rolou55','')
   await anular([msg.id]);await arrumar(c);return
  }
  const aberto=Array.from(game.messages??[]).find(m=>{const k=m.flags?.[ns]?.rolar52;return k&&!k.feito&&k.c===c.id&&k.r===c.round&&k.feitos.some(z=>z.msg===msg.id)})
  let q,feitos
  if(aberto){
   // A ação ainda esperava outros dados: nada foi gravado
   ({q,feitos}=aberto.flags[ns].rolar52)
   await aberto.update({['flags.'+ns+'.rolar52.feito']:true,['flags.'+ns+'.rolar52.cancelado']:true})
  }else{
   pode();({q,feitos}=u);await voltar(c,u.antes);pilha.pop();await anular(u.msgs)
  }
  const i=feitos.findIndex(k=>k.msg===msg.id)
  await anular(feitos.slice(i).map(k=>k.msg))
  // Volta ao botão de rolar deste dado. Se ele rolou sozinho, volta ao botão da carta.
  const pedido=f.resposta52&&game.messages.get(f.resposta52)
  if(pedido)await pedido.update({['flags.'+ns+'.rolar52.feito']:false})
  else await anular(feitos.map(k=>k.msg))
  await arrumar(c,q,!!pedido)
 })
}
// Marca no chat o que já foi feito, para ninguém clicar de novo
const paineis=c=>Array.from(game.messages??[]).filter(m=>m.flags?.[ns]?.painel51?.c===c.id)
const painelAberto=(c,k,id)=>paineis(c).some(m=>{const x=m.flags[ns].painel51;return x.k===k&&x.id===id&&x.r===c.round&&!x.fim})
function motivoFim(c,x){
 if(x.r!==c.round)return 'Turno encerrado'
 const s=estado(c)
 if(x.item)return s.usos.includes(x.p)?'Feito':''
 if(x.k==='toxina')return ativos(sujeito(c,x.p)?.actor).some(v=>v.id===x.veneno)?'':'Encerrado'
 if(x.k==='cura')return continuando(sujeito(c,x.p))?'':'Feito'
 if(x.k==='concentrar')return s.tratamentos?.find(v=>v.dono===x.p)?.duvida?'':'Feito'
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
 await postarDados(p,x.rotulo,await rolar(x.n,x.d),{resposta52:msg.id},x.ctx,x.partes)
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
  await processar(c,agora.q,game.user,[...agora.feitos,{dados,msg:msg.id,secreto:!!(msg.blind||msg.whisper?.length)}])
 })
}
async function enviar(c,q){
 const gm=lider();exigir(gm,'É preciso um Narrador conectado.')
 if(game.user.id===gm.id)await fila(c,()=>processar(c,q,game.user))
 else await ChatMessage.create({whisper:[gm.id],content:'Pedido enviado ao Narrador.',flags:{[ns]:{pedido51:q}}})
}
// Ao abrir a escolha de cartas: primeiro decide sobre quem está preso. Devolve true se ainda pode escolher uma carta.
export async function decidir(p){
 const c=p.parent,tr=!impedido(p)&&continuando(p)
 if(tr){
  const v=await tela.perguntar('Você está tratando '+(sujeito(c,tr.alvo)?.name??'o alvo'),[{k:'op',rotulo:'Progresso: '+tr.total+' de 10 sucessos. Continuar é a sua ação do turno, sem custo.',opcoes:[['continuarCura','Continuar o tratamento'],['cancelarCura','Parar e escolher outra carta']]}],{movel:true})
  if(!v)return false
  try{await enviar(c,{c:c.id,r:c.round,p:p.id,op:v.op})}catch(err){return avisar(err.message)}
  if(v.op==='continuarCura')return false
 }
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
 if(usoDaCarta(p))return escolherUso(ajudaUso,c,p)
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
  const s=situacaoDoSalto(c,p)
  const v=await tela.perguntar('Salto',[{k:'modo',rotulo:s.modo?'Evitar o ataque de '+s.quem+' ou só se mover?':'O que vai fazer?',opcoes:[...(s.modo?[['evitar','Evitar: '+s.quem+' • '+s.carta]]:[]),['mover','Saltar no mapa']],sugerida:s.modo?'evitar':'mover'}],{movel:true,texto:s.texto})
  return v?v.modo==='evitar'?{projetil:true,...(s.modo==='manual'&&{manual:true})}:{projetil:false}:null
 }
 if(rep&&agarra(t))return {}
 if(rep){const v=await tela.perguntar(nomes[t],[extra],{movel:true});return v?{extra:v.extra}:null}
 const tr=tratamento(p,obter(p))
 const op=Array.from(c.combatants).filter(b=>(!tr||b.id===tr.alvo)&&vivo(b)&&(b.id!==p.id||t==='cura')&&(t!=='cura'||ativos(b.actor).length)&&(!b.hidden||game.user.isGM))
 exigir(op.length,t==='cura'?'Ninguém neste combate está envenenado.':'Nenhum alvo disponível.')
 if(tr)return {veneno:tr.veneno,alvos:[tr.alvo],dist:{[tr.alvo]:distancia(p,op[0])??0},confirmado:true}
 const a=perfil(p),max=t==='sombra'?a.intelligence:t==='diamante'?a.focus:1,alc=f?alcance52(f,a):alcance(t,a)
 for(const b of op){
  const d=distancia(p,b)
  campos.push({k:b.id,rotulo:b.name+(t==='cura'?' • '+ativos(b.actor).map(x=>nomeVeneno(x.id)).join(', '):''),marca:true,valor:!!b.token?.object&&!!game.user.targets?.has(b.token.object),lado:{k:'d_'+b.id,rotulo:'hex',numero:d??0,min:0}})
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
     const escolha=await tela.perguntar('Qual veneno tratar?',[{k:'id',opcoes:lista.map(x=>[x.id,nomeVeneno(x.id)])}],{movel:true})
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
 // Dano em quem está tratando: pede o teste de concentração (Básico p. 91)
 Hooks.on('preUpdateActor',(a,mud,op)=>{const n=mud?.system?.resources?.health?.value;if(Number.isFinite(n)&&n<(a.system.resources?.health?.value??0))op.nrpgDano=true})
 Hooks.on('updateActor',(a,mud,op)=>{
  if(!op.nrpgDano||lider()?.id!==game.user.id)return
  for(const c of game.combats??[]){
   const p=Array.from(c.combatants).find(x=>x.actor===a||x.actor?.uuid&&x.actor.uuid===a.uuid)
   if(p&&estado(c).tratamentos?.some(x=>x.dono===p.id))fila(c,async()=>{
    const s=structuredClone(estado(c)),tr=s.tratamentos?.find(x=>x.dono===p.id)
    if(!tr||tr.duvida||!vivo(p))return
    tr.duvida=true;await salvar(c,s)
    await chat(c,'<p><b>'+nome(c,p.id)+'</b> sofreu dano durante o tratamento. Teste a concentração para não perder o progresso.</p>'+botao('concentrar','Testar Força de Vontade'),{k:'concentrar',id:p.id,p:p.id,alvo:tr.alvo,inicio:tr.turno})
   })
  }
 })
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
  if(lider()?.id===game.user.id){marcar(c,estado(c),inicial());vencer(c,true)}
 })
 Hooks.on('renderChatMessageHTML',(msg,html)=>{
  const pr=msg.flags?.[ns]?.rolar52,br=pr&&html.querySelector('[data-rolar52]')
  if(br){
   const cb=game.combats.get(pr.c),dono=cb&&controla(game.user,sujeito(cb,pr.p))
   if(pr.feito){br.disabled=true;br.textContent=pr.cancelado?'Cancelado':'✓ Já rolado'}
   else if(!dono||cb.round!==pr.r)br.style.setProperty('display','none','important')
   else br.onclick=async ev=>{
    ev.preventDefault();br.disabled=true
    try{await rolarPedido(msg)}catch(err){avisar(err.message);br.disabled=false}
   }
  }
  const f=msg.flags?.[ns]??{},volta=html.querySelector('.reroll-button')
  if(f.anulado55)(html.querySelector('.roll-result,.nrpg-vinculo'))?.classList.add('anulada')
  if(volta){
   if(!game.user.isGM||f.anulado55||!msg.rolls?.length)volta.remove()
   else volta.onclick=async ev=>{ev.preventDefault();volta.disabled=true;try{await desfazer(msg)}catch(err){avisar(err.message)}finally{volta.disabled=false}}
  }
  const base=msg.flags?.[ns]?.painel51
  if(!base)return
  if(f.anulado55){for(const b of html.querySelectorAll('[data-v51]'))b.disabled=true;return}
  const c=game.combats.get(base.c)
  for(const btn of html.querySelectorAll('[data-v51]')){
   const op=btn.dataset.v51,e=estado(c).elos.find(x=>x.id===base.id)
   const id=['fugir','escape'].includes(op)?e?.alvo:base.p
   if(!c||c.round!==base.r||base.gm&&!game.user.isGM&&op.endsWith('55')||!controla(game.user,sujeito(c,id))){btn.hidden=true;btn.style?.setProperty?.('display','none','important');continue}
   if(base.fim||base.espera){btn.disabled=true;continue}
   btn.onclick=async ev=>{
    ev.preventDefault();btn.disabled=true
    try{
     const v=op==='usar'?await escolher(c,sujeito(c,id)):{}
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
// Força + Técnica + carta − Absorção, como na rolagem das manobras básicas
const nomeDe=k=>Object.keys(chaves).find(n=>chaves[n]===k)??{punch:'Soco',kick:'Chute',grab:'Apresamento',block:'Bloqueio',armas_brancas:'Armas Brancas'}[k]??k
function partesDano(m,a,b,bruto,abs){
 const o=m.system.origemDano??perfis[idItem(m)]?.base,cs=o?.tipo==='soma'?[o.atributo,o.tecnica].filter(k=>k&&Number.isFinite(a[k])).map(k=>[nomeDe(k),a[k]]):[]
 const resto=bruto-cs.reduce((n,x)=>n+x[1],0)
 return cs.length?{caixas:cs,mods:[...(resto?[[curto(m.name),resto]]:[]),['Absorção de '+b.name,-abs]]}:{caixas:[['Dano',bruto]],mods:[['Absorção de '+b.name,-abs]]}
}
// Dano fora das técnicas de vínculo: Saúde, atordoamento (p. 87) e inconsciência
async function ferir(c,s,b,total,log,registrar){
 const v=perfil(b),r=c.round,d=Math.min(total,v.health)
 if(!d){log.push(nome(c,b.id)+' não perde Saúde.');return 0}
 const k='system.resources.health.value'
 await b.actor.update({[k]:v.health-d});registrar(()=>b.actor.update({[k]:v.health}))
 log.push(nome(c,b.id)+' perde '+d+' de Saúde.')
 if(d>=v.health){
  s.elos=s.elos.filter(x=>x.dono!==b.id&&x.alvo!==b.id)
  log.push(nome(c,b.id)+' ficou sem Saúde. Quem ele prendia fica livre.')
 }else if(d>v.stamina&&!s.atordoados.some(x=>x.id===b.id&&x.turno>=r)){
  s.atordoados.push({id:b.id,turno:r+1});s.elos=s.elos.filter(x=>x.dono!==b.id)
  log.push(nome(c,b.id)+' fica atordoado no próximo turno.')
 }
 return d
}
const ajudaUso={perfil,vivo,distancia,avisar,esc,absorcao,ferir,pagarChakra,veneno:i=>catalogo[i.system.sourceId]?.veneno?.id}
// ---------- Manobras comuns: a rolagem sai da janela da vez; o dano é aplicado pelo cartão ----------
// Falha crítica no dano (Básico p. 87): −2 de Velocidade na próxima carta. Golpes múltiplos não acumulam.
function desequilibrar(c,s,p,log,golpe){
 if(s.quedas?.some(x=>x.id===p.id&&x.critica&&x.turno===c.round))return
 s.quedas=[...(s.quedas??[]),{id:p.id,turno:c.round,perde:false,critica:true,...(golpe&&{golpe})}]
 log.push('Falha crítica: a próxima carta de <b>'+nome(c,p.id)+'</b> perde 2 de Velocidade.')
}
export const jaRolou=p=>p?.getFlag?.(ns,'rolou55')===p?.parent?.round+'|'+p?.selectedManeuver?.itemId||!!p?.parent&&estado(p.parent).usos.includes(p.id)
export const alvoNoCombate=(c,token)=>Array.from(c?.combatants??[]).find(b=>b.token&&token&&b.token.id===token.id)
export async function registrarGolpe(p,msg,dados){
 const c=p.parent
 await msg.update({flags:{[ns]:{golpe55:{c:c.id,r:c.round,p:p.id,item:p.selectedManeuver.itemId,aplicado:false,...dados}}}})
 await p.setFlag(ns,'rolou55',c.round+'|'+p.selectedManeuver.itemId)
 if(dados.critica)await enviar(c,{c:c.id,r:c.round,p:p.id,id:msg.id,op:'critica55',golpe:msg.id})
}
async function resolverGolpe(c,q,u){
 const msg=game.messages.get(q.golpe),g=msg?.flags?.[ns]?.golpe55,p=g&&sujeito(c,g.p)
 exigir(g&&g.c===c.id&&g.r===c.round&&!msg.flags[ns].anulado55&&controla(u,p),'Esta rolagem já passou.')
 const s=structuredClone(estado(c)),log=[],desfazer=[],registrar=fn=>desfazer.unshift(fn),r=c.round
 try{
  if(q.op==='critica55'){
   exigir(!s.quedas?.some(x=>x.golpe===msg.id),'Falha crítica já aplicada.')
   desequilibrar(c,s,p,log,msg.id)
  }else{
   const b=sujeito(c,g.alvo),faces=msg.rolls?.[0]?.dice?.[0]?.results?.map(x=>x.result)
   exigir(!g.aplicado,'O dano já foi aplicado.');exigir(b&&vivo(b),'O alvo está fora de combate.')
   const total=faces?teste(faces,g.dif).sucessos:g.dano
   const feito=await ferir(c,s,b,total,log,registrar)
   for(const id of g.armas??[]){
    const w=p.actor.items.get(id),v=venenoDaArma(c,w)
    if(!feito||!v)continue
    const antes=structuredClone(ativos(b.actor));registrar(()=>atualizar(b.actor,antes))
    log.push(esc(await envenenar(c,b,v.id,'sangue')))
    await w.setFlag(ns,'veneno55',{...v,cargas:v.cargas-1});registrar(()=>w.setFlag(ns,'veneno55',v))
    log.push('Veneno em '+esc(w.name)+': '+(v.cargas-1?'resta'+(v.cargas-1===1?' 1 acerto.':'m '+(v.cargas-1)+' acertos.'):'acabou.'))
   }
   await msg.update({['flags.'+ns+'.golpe55.aplicado']:true});registrar(()=>msg.update({['flags.'+ns+'.golpe55.aplicado']:false}))
  }
  await gravar(c,s)
 }catch(err){for(const fn of desfazer)await fn();throw err}
 await chat(c,log.map(x=>'<p>'+x+'</p>').join(''))
}
export const aplicarGolpe=msg=>{const g=msg.flags[ns].golpe55,c=game.combats.get(g.c);exigir(c,'O combate terminou.');return enviar(c,{c:c.id,r:c.round,p:g.p,id:msg.id,op:'golpe55',golpe:msg.id})}
// Botão "Rolar Manobra" da janela da vez, para as técnicas e os consumíveis
export async function usarCarta(p){
 const c=p.parent,msg=Array.from(game.messages??[]).findLast(m=>{const x=m.flags?.[ns]?.painel51;return x?.item&&x.c===c.id&&x.r===c.round&&x.p===p.id&&x.item===p.selectedManeuver?.itemId})
 exigir(msg,'Use o botão da carta no chat.')
 const v=await escolher(c,p)
 if(v)await enviar(c,{...msg.flags[ns].painel51,op:'usar',...v,msg:msg.id})
}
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
  if(total<10)s.tratamentos.push({dono:p.id,alvo:b.id,total,turno:r,veneno,carta:cartaSustentada(s,p,r)})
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
  log.push(barra(total,10,'Tratamento'))
  log.push(total>=10?'<b>'+nome(c,b.id)+'</b> está livre do veneno.':'<b>'+nome(c,b.id)+'</b> soma '+a.focus+' dados para resistir enquanto o tratamento durar.')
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
  const z=await teste_(p,'Dano'+(f.golpes?' do golpe '+(i+1):'')+' • '+bruto+' − '+abs+' de Absorção',Math.max(1,bruto-abs),6,1,partesDano(m,a,b,bruto,abs))
  if(z.critica)desequilibrar(c,s,p,log)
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
   s.quedas=[...(s.quedas??[]).filter(x=>x.id!==b.id||x.critica),{id:b.id,turno:r,perde}]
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
 const n=penaDe(estado(p.parent),p,p.parent?.round)
 if(!n||!Number.isFinite(d.speed))return d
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
 if(!lamina(p.actor))return avisar('Equipe uma arma de arremesso de Thorium.')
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

// A declaração é parte da carta. O resultado da esquiva usa s.usos.
// Ambos já são preservados por foto/voltar.
export function validarMira551(p){
 const mira=p.selectedManeuver?.mira551
 if(!mira)return ''
 const b=sujeito(p.parent,mira.alvo)
 if(!vivo(b)||b.actor===p.actor||mira.turno!==p.parent.round||mira.id!==idItem(obter(p)))return 'Alvo ou carta indisponível.'
 return conferirTrajeto({dist:distancia(p,b)??mira.dist,max:alcance551(mira.id,perfil(p)),livre:mira.livre})
}
export async function mirar551(p){
 const id=idItem(obter(p))
 if(perfis551[id]!=='chakra')return null
 const c=p.parent,max=alcance551(id,perfil(p)),naVez=c.currentActingCombatantId===p.id
 const alvos=Array.from(c.combatants).filter(b=>vivo(b)&&b.actor!==p.actor&&(!b.hidden||game.user.isGM))
 if(!alvos.length)return avisar('Nenhum alvo disponível.')
 const campos=[{k:'alvo',rotulo:'Quem recebe o projétil?',opcoes:alvos.map(b=>[b.id,b.name+' • '+(distancia(p,b)??'?')+' hex']),sugerida:alvos.find(b=>b.token?.object&&game.user.targets?.has?.(b.token.object))?.id}]
 if(alvos.some(b=>distancia(p,b)===null))campos.push({k:'dist',rotulo:'Distância sem medida no mapa',numero:0,min:0})
 campos.push({k:'livre',rotulo:'Vejo o alvo sem obstáculos',marca:true})
 const v=await tela.perguntar('Declarar projétil',campos,{movel:true,texto:'Alcance de '+max+' hex. O alvo pode interromper antes do dano.',confirmar:'Declarar'})
 if(!v)return false
 if(naVez&&c.currentActingCombatantId!==p.id)return avisar('Alguém interrompeu. Declare o alvo quando a vez voltar.')
 const b=alvos.find(x=>x.id===v.alvo)
 if(!b)return avisar('Escolha um alvo válido.')
 const dist=distancia(p,b)??v.dist,erro=conferirTrajeto({dist,max,livre:v.livre})
 if(erro)return avisar(erro)
 return {id,turno:c.round,alvo:b.id,dist,livre:true,pontos:pontos551(p,b)}
}
export function avisoMira551(p){
 const m=p.selectedManeuver?.mira551
 return m?'<p>Projétil contra <b>'+nome(p.parent,m.alvo)+'</b> • '+m.dist+' hex. Para escapar, <b>'+nome(p.parent,m.alvo)+'</b> precisa interromper com um salto mais rápido e escolher <b>Evitar</b>.</p>':''
}
