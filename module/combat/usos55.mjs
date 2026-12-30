// Consumíveis como carta do turno: escolher, resolver e aplicar. Nada muda antes da última rolagem.
import {usosDe} from '../motor/consumiveis.mjs'
import {ns} from '../motor/loja.mjs'
import {exigir,disputa} from '../motor/vinculos.mjs'
import {tela} from '../motor/janela.mjs'
import {serveNaTecnica} from '../helpers/maneuver-calculator.mjs'
import {ativos,atualizar,envenenar,porEfeito,retirarEfeito,temEfeito,nomeVeneno,soma,fotoEfeitos,restaurarEfeitos} from './mesa54.mjs'
export const usoDaCarta=p=>{const d=p?.selectedManeuver;return d?.uso?usosDe(p.actor?.items?.get?.(d.itemId)?.system.sourceId).find(u=>u.k===d.uso)??null:null}
export const venenoDaArma=(c,i)=>{const v=i?.getFlag?.(ns,'veneno55')??i?.flags?.[ns]?.veneno55;return v&&v.c===c?.id&&v.cargas>0?v:null}
const armaServe=i=>i.type==='weapon'&&i.system.isEquipped&&i.system.quantity>0&&!i.system.isFirearm
const alcanceUso=(u,a)=>{const longe=a.arremesso>0?(u.alcance??a.strength+a.arremesso):Math.min(1,u.alcance??1);return u.jeito==='Arremessar Item'?longe:u.alcance??1}
// Janela de quem usa. h: {perfil,vivo,distancia,avisar}
export async function escolherUso(h,c,p){
 const u=usoDaCarta(p),a=h.perfil(p),item=p.actor.items.get(p.selectedManeuver.itemId)
 exigir(u&&item.system.quantity>0,'Este item acabou.')
 const titulo=item.name+' • '+u.rotulo,op={movel:true,texto:u.texto,confirmar:u.rotulo}
 if(u.alvo==='proprio')return {}
 if(u.alvo==='arma'){
  const l=Array.from(p.actor.items).filter(armaServe)
  exigir(l.length,'Equipe a arma que vai receber o veneno.')
  const v=await tela.perguntar(titulo,[{k:'arma',rotulo:'Em qual arma?',opcoes:l.map(i=>[i.id,i.name+(venenoDaArma(c,i)?' (já envenenada)':'')]),sugerida:l[0].id}],op)
  return v&&{arma:v.arma}
 }
 const max=alcanceUso(u,a),todos=Array.from(c.combatants).filter(b=>h.vivo(b)&&(!b.hidden||game.user.isGM)),medir=b=>b.id===p.id?0:h.distancia(p,b)
 const rot=b=>b.name+(b.id===p.id?' (você)':medir(b)===null?'':' • '+medir(b)+' hex')
 if(u.alvo==='aliado'||u.alvo==='um'){
  const l=todos.filter(b=>(u.alvo==='aliado'||b.id!==p.id)&&(medir(b)??0)<=max&&(u.k!=='especifico'||ativos(b.actor).length))
  exigir(l.length,u.k==='especifico'?'Ninguém envenenado ao seu alcance.':'Nenhum alvo a até '+max+' hexágono'+(max===1?'':'s')+'.')
  const mira=l.find(b=>b.token?.object&&game.user.targets?.has?.(b.token.object)),proprio=u.alvo==='aliado'&&l.find(b=>b.id===p.id)
  const v=await tela.perguntar(titulo,[{k:'alvo',rotulo:u.alvo==='aliado'?'Quem recebe?':'Em quem?',opcoes:l.map(b=>[b.id,rot(b)]),sugerida:(mira??proprio??l[0]).id}],op)
  if(!v)return null
  const r={alvos:[v.alvo]}
  if(u.k==='especifico'){
   const b=c.combatants.get(v.alvo),lv=ativos(b.actor)
   const w=lv.length===1?{v:lv[0].id}:await tela.perguntar('Para qual veneno este antídoto foi feito?',[{k:'v',opcoes:lv.map(x=>[x.id,nomeVeneno(x.id)])}],{movel:true})
   if(!w)return null
   r.veneno=w.v
  }
  return r
 }
 const campos=[{k:'dist',rotulo:'Distância até o impacto (hex)',numero:0,min:0,max,ajuda:'Alcance: '+max+(a.arremesso>0||u.jeito!=='Arremessar Item'?'.':'. Sem Arremesso, o item só cai no seu hexágono ou em um vizinho.')},
  ...todos.map(b=>({k:'a_'+b.id,rotulo:rot(b),marca:true,valor:!!b.token?.object&&!!game.user.targets?.has?.(b.token.object)}))]
 if(u.k==='tarja')campos.push({k:'extra',rotulo:'Chakra extra na tarja',numero:0,min:0,max:4,ajuda:'Cada ponto soma 2 dados de dano. A cada 2 pontos, a explosão cresce 1 hexágono.'})
 for(;;){
  const v=await tela.perguntar(titulo,campos,{...op,texto:u.texto+' Marque todos que estão na área, inclusive aliados.'})
  if(!v)return null
  const alvos=todos.filter(b=>v['a_'+b.id]).map(b=>b.id)
  if(!(v.dist>=0&&v.dist<=max))h.avisar('O alcance é '+max+'.')
  else if(!alvos.length&&!u.vazio)h.avisar('Marque quem está na área.')
  else if(u.k==='tarja'&&!(v.extra>=0&&v.extra<=4))h.avisar('Use de 0 a 4 de Chakra.')
  else return {alvos,dist:v.dist,extra:v.extra??0}
  for(const f of campos){if(f.marca)f.valor=v[f.k];else f.numero=v[f.k]}
 }
}
// No Narrador. x: {c,s,p,q,teste_,log,registrar,foco}
export async function resolverUso(h,x){
 const {c,s,p,q,teste_,log,registrar,foco}=x,r=c.round,u=usoDaCarta(p),a=h.perfil(p),item=p.actor.items.get(p.selectedManeuver.itemId),n=item?.system.quantity
 exigir(u&&n>0,'Este item acabou.')
 exigir(!u.narrador||x.u?.isGM,'Só o Narrador usa esta opção.')
 const alvos=(q.alvos??[]).map(id=>c.combatants.get(id))
 exigir(alvos.every(b=>b&&h.vivo(b))&&new Set(q.alvos??[]).size===alvos.length,'Alvo inválido ou fora de combate.')
 exigir(['proprio','arma'].includes(u.alvo)||u.vazio||alvos.length,'Escolha o alvo.')
 exigir(!['um','aliado'].includes(u.alvo)||alvos.length===1,'Escolha um alvo.')
 const max=alcanceUso(u,a),perto=b=>b.id===p.id?0:h.distancia(p,b)??0
 exigir(u.alvo!=='area'||Number.isSafeInteger(q.dist)&&q.dist>=0&&q.dist<=max,'O impacto está fora do alcance.')
 exigir(!['um','aliado'].includes(u.alvo)||perto(alvos[0])<=max,'O alvo saiu do alcance: '+max+'.')
 const muda=[],b=alvos[0],v=b&&h.perfil(b)
 // Guarda e devolve os efeitos da ficha se algo falhar no meio
 const ef=async(alvo,dados)=>{const antes=fotoEfeitos(alvo.actor);registrar(()=>restaurarEfeitos(alvo.actor,antes));await porEfeito(c,alvo.actor,dados)}
 const toxina=async(alvo,id,via)=>{const antes=structuredClone(ativos(alvo.actor));registrar(()=>atualizar(alvo.actor,antes));log.push(h.esc(await envenenar(c,alvo,id,via)))}
 const veneno=()=>{const id=h.veneno(item);exigir(id,'Este frasco não tem veneno reconhecido.');return id}
 if(u.k==='texto')log.push(h.esc(u.texto))
 if(u.k==='arma'){
  const w=p.actor.items.get(q.arma),id=veneno()
  exigir(w&&armaServe(w),'Equipe a arma que vai receber o veneno.')
  muda.push(async()=>{
   const antes=w.getFlag?.(ns,'veneno55')??null
   await w.setFlag(ns,'veneno55',{id,cargas:3,c:c.id});registrar(()=>w.setFlag(ns,'veneno55',antes))
   log.push(h.esc(w.name)+' recebe '+h.esc(nomeVeneno(id))+'. Vale por 3 acertos.')
  })
 }
 if(u.k==='toque'){
  foco(b.name)
  const x1=await teste_(p,'Tocar • Destreza + Esportes',a.dexterity+a.athletics),y=await teste_(b,'Evitar o toque • Destreza + Esportes',v.dexterity+v.athletics)
  if(disputa(x1,y).vence)muda.push(()=>toxina(b,veneno(),'toque'));else log.push(h.esc(b.name)+' evitou o toque. A dose se perdeu.')
 }
 if(u.k==='gas'||u.k==='ingestao')muda.push(async()=>{for(const b of alvos)await toxina(b,veneno(),u.k)})
 if(u.k==='antidoto')muda.push(async()=>{await ef(b,{tag:'antidoto',nome:'Antídoto genérico',img:'icons/svg/regen.svg',texto:'+2 dados para resistir a venenos.'});log.push(h.esc(b.name)+' tem +2 dados contra venenos neste combate.')})
 if(u.k==='especifico'){
  const lista=structuredClone(ativos(b.actor))
  exigir(lista.some(t=>t.id===q.veneno),'O alvo não tem esse veneno.')
  muda.push(async()=>{
   const im=structuredClone(b.actor.getFlag?.(ns,'imunes55')??{})
   await atualizar(b.actor,lista.filter(t=>t.id!==q.veneno));registrar(()=>atualizar(b.actor,lista))
   await b.actor.setFlag(ns,'imunes55',{...im,[q.veneno]:{c:c.id,ate:r+9}});registrar(()=>b.actor.setFlag(ns,'imunes55',{...im,[q.veneno]:im[q.veneno]??null}))
   log.push(h.esc(nomeVeneno(q.veneno))+' terminou. '+h.esc(b.name)+' fica imune a ele por 10 turnos.')
  })
 }
 if(u.k==='soldado')muda.push(async()=>{
  const k='system.resources.chi.value',antes=p.actor.system.resources.chi.value,dura=Math.max(1,a.stamina*3)
  await p.actor.update({[k]:antes+5});registrar(()=>p.actor.update({[k]:antes}))
  await ef(p,{tag:'soldado',nome:'Pílula de Soldado',img:'icons/svg/upgrade.svg',texto:'+1 em Força, Destreza e Vigor. Pode lutar mesmo sem Saúde. Depois, 36 horas sem dormir.',ate:r+dura-1,changes:['strength','dexterity','stamina'].flatMap(t=>soma('sf.trait.'+t,1))})
  log.push(h.esc(p.name)+' ganha 5 de Chakra e +1 em Força, Destreza e Vigor por '+dura+' turnos.')
 })
 if(u.k==='tampoes')muda.push(async()=>{await ef(p,{tag:'tampoes',nome:'Tampões de Ouvido',img:'icons/svg/deaf.svg',texto:u.texto});log.push(h.esc(p.name)+' não ouve avisos e está imune à Bomba Sonora.')})
 if(u.k==='fumaca')muda.push(async()=>{for(const b of alvos)await ef(b,{tag:'cego',nome:'Cego pela fumaça',img:'icons/svg/blind.svg',statuses:['nrpg-cego'],texto:'A fumaça se dissipa após 2 turnos.',ate:r+1});log.push('Cegos até o fim do turno '+(r+1)+': '+alvos.map(b=>h.esc(b.name)).join(', ')+'. Quem sair da fumaça volta a ver: apague o ícone.')})
 if(u.k==='sonora')for(const b of alvos){
  foco(b.name)
  if(temEfeito(b.actor,'tampoes')){log.push(h.esc(b.name)+' usa tampões e não é afetado.');continue}
  const z=await teste_(b,'Aguentar o estrondo • Vigor',h.perfil(b).stamina,7)
  if(z.sucessos)log.push(h.esc(b.name)+' resistiu ao estrondo.')
  else muda.push(async()=>{await ef(b,{tag:'surdo',nome:'Surdo',img:'icons/svg/deaf.svg',texto:'Não ouve avisos. Luta às Cegas com −2 dados.',ate:r+1});log.push(h.esc(b.name)+' fica surdo até o fim do turno '+(r+1)+'.')})
 }
 if(u.k==='marcacao')for(const b of alvos){
  foco(b.name)
  const y=h.perfil(b),z=await teste_(b,'Evitar a tinta • Destreza + Esportes',y.dexterity+y.athletics,7)
  if(z.sucessos)log.push(h.esc(b.name)+' evitou a tinta.')
  else muda.push(async()=>{await ef(b,{tag:'marcado',nome:'Marcado',img:'icons/svg/target.svg',texto:'Rastrear este ninja dá +2 dados, até ele se lavar.'});log.push(h.esc(b.name)+' ficou marcado: +2 dados para rastreá-lo.')})
 }
 if(u.k==='rede'){
  foco(b.name)
  const x1=await teste_(p,'Lançar a rede • Destreza + Arremesso',a.dexterity+a.arremesso),y=await teste_(b,'Desviar • Destreza + Esportes',v.dexterity+v.athletics)
  if(!disputa(x1,y).vence)log.push(h.esc(b.name)+' desviou da rede.')
  else muda.push(async()=>{
   await ef(b,{tag:'rede',nome:'Preso na rede',img:'icons/svg/net.svg',statuses:['nrpg-apresado'],texto:'Sem ação até se soltar.',mais:{dono:p.id}})
   x.presos.push(b.id);log.push(h.esc(b.name)+' fica preso na rede e sem ação. No fim do turno, tenta se soltar.')
  })
 }
 if(u.dados){
  const mais=u.k==='tarja'?q.extra??0:0
  exigir(Number.isSafeInteger(mais)&&mais>=0&&mais<=4&&p.actor.system.resources.chi.value>=mais,'Chakra insuficiente para reforçar a tarja.')
  for(const b of alvos){
   foco(b.name)
   const abs=h.absorcao(b),bruto=u.dados+2*mais
   const z=await teste_(p,'Dano • '+bruto+' − '+abs+' de Absorção',Math.max(1,bruto-abs),6,1,{caixas:[[item.name.split(' (')[0],u.dados]],mods:[...(mais?[['Chakra extra',2*mais]]:[]),['Absorção de '+b.name,-abs]]})
   muda.push(()=>h.ferir(c,s,b,z.sucessos,log,registrar))
  }
  if(mais)muda.push(()=>h.pagarChakra(p,mais,registrar))
  if(!alvos.length)log.push(h.esc(u.texto))
 }
 for(const fn of muda)await fn()
 if(!u.fica){await item.update({'system.quantity':n-1});registrar(()=>item.update({'system.quantity':n}));log.push('Usou 1 '+h.esc(item.name)+'. Resta'+(n-1===1?' ':'m ')+(n-1)+'.')}
 s.usos.push(p.id)
}
