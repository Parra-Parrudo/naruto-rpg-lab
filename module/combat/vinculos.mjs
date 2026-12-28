
import {tecnicas,nomes,escapeId,exigir,teste,disputa,alcance,fuga,banquete,inicial,bloqueio,obrigatoria,criar,retirar,proxima} from '../motor/vinculos.mjs'
import {getEffectiveTraitValue} from '../helpers/effect-helpers.mjs'
import {getEffectiveManeuverStat} from '../helpers/effect-helpers.mjs'
const ns='naruto-rpg-lab',flag='vinculos51'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const estado=c=>c?.getFlag?.(ns,flag)??inicial()
const salvar=(c,s)=>c.setFlag(ns,flag,s)
const sujeito=(c,id)=>c.combatants.get(id)
const obter=(p,it=p?.selectedManeuver?.itemId)=>p?.actor?.items?.get?.(it)
const idItem=m=>m?.getFlag?.(ns,'origemManual')?null:m?.system?.sourceId
const tipoItem=m=>Object.hasOwn(tecnicas,idItem(m))?tecnicas[idItem(m)]:null
export const tipoCarta=p=>tipoItem(obter(p))
export const impedido=p=>bloqueio(estado(p?.parent),p?.id,p?.parent?.round)
export const pendente=p=>tipoCarta(p)&&p.maneuverRevealed&&!estado(p.parent).usos.includes(p.id)
export function podeEscolher(p,d){
 const e=obrigatoria(estado(p.parent),p.id,p.parent?.round)
 if(impedido(p)||e&&e.item!==d.itemId){
  ui.notifications.warn(impedido(p)?'Sem ação • '+impedido(p):'Repita a carta mantida ou solte pelo chat.');return false
 }
 return true
}
const controla=(u,p)=>u?.isGM||p?.actor?.testUserPermission?.(u,'OWNER')
const lider=()=>game.users.activeGM??game.users.find(u=>u.active&&u.isGM)
const vivo=p=>p?.actor&&!p.isDefeated&&(p.actor.system.resources?.health?.value??1)>0
const possui=(p,id)=>Array.from(p.actor.items).some(m=>m.type==='specialManeuver'&&idItem(m)===id)
function perfil(p){
 const a=p.actor,r=a.system.resources,o={health:r.health.value,chi:r.chi.value}
 for(const k of ['focus','strength','stamina','dexterity','athletics','wits','intelligence','alertness']){
  const v=Array.from(a.items).find(x=>x.system?.sourceId===k)?.system.value??0
  o[k]=Math.max(0,getEffectiveTraitValue(a,k,v).value)
 }
 return o
}
export async function rolar(n,d=6){
 exigir(Number.isInteger(n)&&n>=0&&n<=200,'Parada fora da faixa')
 if(!n)return teste([],d)
 const roll=await new Roll(n+'d10').evaluate()
 return teste(roll.dice[0].results.map(r=>r.result),d)
}
const resumo=t=>'['+t.dados.join(', ')+'] → '+t.sucessos+(t.critica?' (falha crítica)':'')
const botao=(op,n)=>'<button type="button" data-v51="'+op+'">'+n+'</button>'
const chat=(c,msg,data={})=>ChatMessage.create({content:'<section><strong>Turno '+c.round+'</strong> · '+msg+'</section>',flags:{[ns]:{painel51:{c:c.id,r:c.round,...data}}}})
const ato=(e)=>({id:e.id,p:e.dono})
export function anexar(p,msg){
 const t=tipoCarta(p)
 if(!t||!p.parent)return
 msg.flags={...msg.flags,[ns]:{...msg.flags?.[ns],painel51:{c:p.parent.id,r:p.parent.round,p:p.id,item:p.selectedManeuver.itemId}}}
 const repete=obrigatoria(estado(p.parent),p.id,p.parent.round)
 msg.content+='<div>'+botao('usar',repete?'Resolver manutenção':t==='sombra'?'Prender pela sombra':t==='corrente'?'Disputar captura':'Atacar com insetos')+botao('passar','Desistir')+'</div>'
}
async function painel(c,e){
 const a=sujeito(c,e.dono),b=sujeito(c,e.alvo)
 if(!a||!b)return
 const label='<b>'+nomes[e.tipo]+'</b> · '+esc(a.name)+' → '+esc(b.name)+' · até o turno '+e.ate+'. '
 const f=estado(c).fim===c.round
 let txt=label
 if(f&&e.fugiuEm!==c.round){
  txt+='Fim do turno. '+(e.tipo==='insetos'?'Destreza × Focus':'Força × '+(e.tipo==='sombra'?'Inteligência':'Focus'))+botao('fugir','Tentar fuga')
  if(possui(b,escapeId))txt+=botao('escape','Nawanuke +1 dado • confirme o pagamento de 1 Chakra')
 }else if(f&&e.mantido===c.round){
  txt+=botao('manter',e.tipo==='sombra'?'Sustentar a sombra':'Manter • já paguei 1 Chakra e vou repetir a carta')
 }else txt+=e.tipo==='sombra'?'Alvo imita o ninja. O ninja pode agir.':e.tipo==='corrente'?'Alvo preso, sem jutsus.':'Alvo só pode se debater. Movimento '+Math.max(0,perfil(b).athletics-3)+'.'
 await chat(c,txt+botao('soltar','Encerrar vínculo'),ato(e))
}
const filas=new Map()
export function fila(c,fn){
 const tarefa=(filas.get(c.id)??Promise.resolve()).catch(()=>{}).then(fn)
 filas.set(c.id,tarefa)
 const limpa=()=>{if(filas.get(c.id)===tarefa)filas.delete(c.id)}
 tarefa.then(limpa,limpa)
 return tarefa
}
async function limpar(c,s){
 const antes=s.elos.length
 s.elos=s.elos.filter(e=>vivo(sujeito(c,e.dono))&&vivo(sujeito(c,e.alvo))&&tipoItem(obter(sujeito(c,e.dono),e.item))===e.tipo)
 if(antes!==s.elos.length)await salvar(c,s)
}
export async function fim(c){
 const s=structuredClone(estado(c))
 await limpar(c,s)
 if(s.elos.length){
  s.fim=c.round;await salvar(c,s)
  const faltam=s.elos.filter(e=>e.mantido<=c.round)
  if(faltam.length){
   await chat(c,'Resolva as fugas e a manutenção abaixo. Depois avance novamente.')
   for(const e of faltam)await painel(c,e)
   return false
  }
 }
 if(s.elos.length||s.usos.length||s.atordoados.length||s.fim){
  proxima(s,c.round+1);await salvar(c,s)
 }
 return true
}
async function devolver(c,p){
 if(!p||impedido(p)||p.actionStatus!=='skipped')return
 await p.setFlag(ns,'selectionStatus','pending')
 await p.setFlag(ns,'actionStatus','pending')
}
export async function inicio(c){
 const s=structuredClone(estado(c))
 // Quem está preso ou atordoado não repete a carta: o vínculo que depende dela termina (p. 88)
 for(const e of [...s.elos])if(e.tipo!=='sombra'&&bloqueio(s,e.dono,c.round)){
  retirar(s,e);await salvar(c,s)
  await chat(c,esc(sujeito(c,e.dono)?.name??'O ninja')+' não pode repetir a carta. '+nomes[e.tipo]+' termina e '+esc(sujeito(c,e.alvo)?.name??'o alvo')+' fica livre.')
 }
 for(const p of c.combatants){
  if(impedido(p)){
   await p.setFlag(ns,'selectionStatus','ready')
   await p.setFlag(ns,'actionStatus','skipped')
   await chat(c,esc(p.name)+' fica sem ação • '+impedido(p))
  }
 }
 for(const e of s.elos){
  const p=sujeito(c,e.dono)
  if(e.tipo!=='sombra'&&!impedido(p)&&p&&e.carta)await p.selectManeuver(e.carta)
  await painel(c,e)
 }
}
async function resolver(c,s,p,q,roll,log,registrar){
 const r=c.round,t=tipoCarta(p),m=obter(p),a=perfil(p)
 exigir(c.phase==='execution'&&c.currentActingCombatantId===p.id&&p.maneuverRevealed&&t&&m.id===q.item&&!s.usos.includes(p.id)&&!s.fim,'A carta não está mais disponível.')
 const rep=obrigatoria(s,p.id,r)
 if(q.op==='passar'){
  if(rep)retirar(s,rep)
  s.usos.push(p.id);log.push('Manobra abandonada.');return
 }
 exigir(vivo(p)&&!impedido(p)&&a.focus>0,'Autor impedido de agir.')
 exigir(!rep||rep.item===m.id,'A manutenção exige repetir a carta.')
 if(rep&&t==='corrente'){log.push('Corrente mantida. Sem nova disputa de captura.');s.usos.push(p.id);return}
 const ids=rep?[rep.alvo]:q.alvos
 exigir(Array.isArray(ids)&&ids.length&&new Set(ids).size===ids.length&&ids.length<=(t==='sombra'?a.intelligence:1),'Quantidade de alvos inválida.')
 const alvos=ids.map(id=>sujeito(c,id))
 exigir(alvos.every(b=>b&&vivo(b)&&b.id!==p.id&&b.actor!==p.actor),'Alvo inválido ou fora de combate.')
 if(!rep){
  exigir(!s.elos.some(e=>e.dono===p.id&&e.tipo===t),'Encerre a aplicação anterior antes de reaplicar.')
  exigir(ids.every(id=>!s.elos.some(e=>e.dono===id&&e.alvo===p.id)),'Vínculo recíproco exige arbitragem.')
 }
 let extra=0
 if(t==='sombra'&&q.estender===true){
  const z=await roll(a.wits+a.alertness,7);extra=z.sucessos
  log.push('Raciocínio + Prontidão, dificuldade 7 '+resumo(z))
 }
 const limite=alcance(t,a,extra)
 for(const b of alvos){
  const v=perfil(b),dist=q.dist?.[b.id]
  let sucesso=true
  if(!rep){
   exigir(Number.isSafeInteger(dist)&&dist>=0&&q.confirmado===true,'Confirme as distâncias e condições de alcance.')
   if(dist>limite){log.push(esc(b.name)+' fora do alcance de '+limite+' hex.');continue}
  }
  if(!rep&&t==='corrente'){
   const x=await roll(a.wits+a.focus),y=await roll(v.dexterity+v.athletics)
   sucesso=disputa(x,y).vence
   log.push('Raciocínio + Focus '+resumo(x)+' × Destreza + Esportes '+resumo(y))
  }
  if(t==='insetos'){
   exigir(Number.isInteger(q.abs)&&q.abs>=0&&q.abs<=100,'Absorção inválida.')
   const bruto=getEffectiveManeuverStat(p.actor,m,'damage',a.intelligence+a.focus+3).value
   const z=await roll(Math.max(1,bruto-q.abs)),d=banquete(z.sucessos,v)
   log.push('Dano '+bruto+' − Absorção '+q.abs+' '+resumo(z)+' · Saúde −'+d.saude+' · Chakra −'+d.chakra)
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
     log.push(esc(b.name)+' atordoado no próximo turno.')
    }
    if(v.health===d.saude){s.elos=s.elos.filter(e=>e.dono!==b.id&&e.alvo!==b.id);sucesso=false;log.push('Saúde esgotada.')}
   }
  }
  if(sucesso&&!rep)criar(s,{id:r+'.'+p.id+'.'+b.id,tipo:t,dono:p.id,alvo:b.id,item:m.id,carta:t==='sombra'?null:structuredClone(p.selectedManeuver)},r,a.focus)
  log.push(esc(b.name)+(sucesso?(rep?' segue preso.':' capturado.'):' sem captura.'))
 }
 s.usos.push(p.id)
}
import {tela} from '../motor/janela.mjs'
export async function executar(c,q,u,roll=rolar){
 exigir(c&&q.c===c.id&&q.r===c.round&&u?.active&&(c.phase==='execution'||q.op==='soltar'),'Turno encerrado ou usuário ausente.')
 const s=structuredClone(estado(c)),log=[],r=c.round
 const p=sujeito(c,q.p),e=s.elos.find(x=>x.id===q.id&&x.dono===q.p)
 const fugir=['fugir','escape'].includes(q.op)
 exigir(p&&controla(u,fugir&&e?sujeito(c,e.alvo):p),'Sem permissão para esta ação.')
 const existentes=new Set(s.elos.map(x=>x.id))
 let reverter
 if(['usar','passar'].includes(q.op)){
  await resolver(c,s,p,q,roll,log,fn=>{reverter=fn})
 }else{
  exigir(e,'Este vínculo já terminou.')
  const b=sujeito(c,e.alvo)
  if(q.op==='soltar'){
   retirar(s,e);log.push('Vínculo encerrado.')
  }else{
   exigir(s.fim===r&&vivo(p)&&vivo(b),'Aguarde a fase de fuga ou encerre o vínculo.')
   if(fugir){
    exigir(e.fugiuEm!==r,'Fuga já resolvida.')
    const mais=q.op==='escape'
    exigir(!mais||possui(b,escapeId),'Nawanuke ausente.')
    const [x,y]=fuga(e.tipo,perfil(p),perfil(b),mais)
    const a=await roll(x),d=await roll(y)
    const venceu=disputa(a,d).vence
    log.push(esc(b.name)+(mais?' • Nawanuke +1':'')+' '+resumo(a)+' × '+esc(p.name)+' '+resumo(d))
    e.fugiuEm=r
    if(venceu||r>=e.ate||bloqueio(s,p.id,r+1)&&s.atordoados.some(x=>x.id===p.id&&x.turno===r+1)){
     retirar(s,e);log.push(venceu?'Fuga bem-sucedida.':'Duração encerrada ou controlador atordoado.')
    }else log.push('Fuga falhou. Decida a manutenção antes das próximas cartas.')
   }else{
    exigir(q.op==='manter'&&e.fugiuEm===r&&e.mantido===r&&r<e.ate,'Manutenção indisponível.')
    e.mantido=r+1;log.push(nomes[e.tipo]+' mantido para o turno '+(r+1)+'.')
   }
  }
 }
 try{exigir(c.round===r,'Rodada mudou.');await salvar(c,s)}
 catch(err){if(reverter)await reverter();throw err}
 for(const link of s.elos)if(!existentes.has(link.id)){
  const alvo=sujeito(c,link.alvo)
  if(['pending','interrupted'].includes(alvo.actionStatus))await alvo.setFlag(ns,'actionStatus','skipped')
 }
 // Solto antes das cartas serem reveladas: a vítima volta a escolher
 if(q.op==='soltar'&&c.phase==='selection')await devolver(c,sujeito(c,e.alvo))
 await chat(c,esc(p.name)+' · '+log.join('<br>'))
 for(const x of s.elos)if(x===e||!existentes.has(x.id))await painel(c,x)
}
export async function abandonar(p){
 const c=p.parent,s=structuredClone(estado(c)),e=obrigatoria(s,p.id,c?.round)
 if(e&&!s.usos.includes(p.id)){retirar(s,e);await salvar(c,s)}
}
async function escolher(c,p){
 const t=tipoCarta(p),rep=obrigatoria(estado(c),p.id,c.round)
 if(rep&&t==='corrente')return {}
 let ids=rep?[rep.alvo]:[]
 if(!rep){
  const op=Array.from(c.combatants).filter(b=>vivo(b)&&b.id!==p.id&&(!b.hidden||game.user.isGM))
  exigir(op.length,'Nenhum alvo disponível.')
  const sel=await tela.perguntar(nomes[t]+' • Alvos',op.map(b=>({k:b.id,rotulo:b.name,marca:true,valor:game.user.targets?.has(b.token?.object)})))
  if(!sel)return null
  ids=op.filter(b=>sel[b.id]).map(b=>b.id)
  exigir(ids.length&&ids.length<=(t==='sombra'?perfil(p).intelligence:1),'Confira a quantidade de alvos.')
 }
 const campos=rep?[]:ids.map(id=>({k:id,rotulo:sujeito(c,id).name+' • distância em hex',numero:1,min:0}))
 if(!rep&&t==='sombra')campos.push({k:'estender',rotulo:'Usar sombra de objeto em contato • dificuldade 7',marca:true})
 if(t==='insetos')campos.push({k:'abs',rotulo:'Absorção total com defesa e armadura',numero:perfil(sujeito(c,ids[0])).stamina,min:0})
 if(!rep)campos.push({k:'confirmado',marca:true,rotulo:t==='sombra'?'Confirmo o contato das sombras se alcançar':'Confirmo distância e linha livre'})
 const v=await tela.perguntar(nomes[t]+' • Custos pagos à mão',campos)
 if(!v)return null
 exigir(rep||v.confirmado,'Confirme as condições de alcance.')
 return {alvos:ids,dist:Object.fromEntries(ids.map(id=>[id,v[id]])),abs:v.abs,estender:v.estender,confirmado:v.confirmado}
}
export function instalarVinculos(){
 Hooks.on('createChatMessage',(msg,opt,uid)=>{
  const q=msg.flags?.[ns]?.pedido51
  if(!q||lider()?.id!==game.user.id)return
  const c=game.combats.get(q.c),u=game.users.get(uid)
  if(!c||!u)return
  fila(c,()=>executar(c,q,u)).catch(err=>ChatMessage.create({whisper:[uid,game.user.id],content:esc(err.message)}))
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
     const gm=lider();exigir(gm,'É preciso um Narrador conectado.')
     const v=op==='usar'?await escolher(c,sujeito(c,id)):{}
     if(!v)return
     const q={...base,op,...v}
     if(game.user.id===gm.id)await fila(c,()=>executar(c,q,game.user))
     else await ChatMessage.create({whisper:[gm.id],content:'Solicitação de manobra • '+esc(op),flags:{[ns]:{pedido51:q}}})
    }catch(err){ui.notifications.warn(err.message)}finally{btn.disabled=false}
   }
  }
 })
}
