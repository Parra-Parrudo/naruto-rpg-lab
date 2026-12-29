import {catalogo,ns} from '../motor/loja.mjs'
import {definicoes,expor,etapa,resumo,impedimento,penalidades} from '../motor/venenos54.mjs'
import {tela} from '../motor/janela.mjs'
import {aian} from './requisitos54.mjs'
import {getEffectiveTraitValue} from '../helpers/effect-helpers.mjs'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const ativos=a=>{const v=a?.getFlag?.(ns,'venenos54');return Array.isArray(v)?v:[]}
const fonte=i=>catalogo[i.system.sourceId]?.veneno
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
const texto=async t=>ChatMessage.create({content:'<section class="nrpg-vinculo"><b>Venenos</b><p>'+esc(t)+'</p></section>'})
export const impede=a=>a?.getFlag?impedimento(ativos(a)):null
const tecnicas54=['punch','kick','block','grab','athletics','focus','arremesso','armas_brancas']
function mudancas54(a,lista){
 const f=Array.from(a.items).find(i=>i.system.sourceId==='strength')?.system.value??99,p=penalidades(lista,f)
 const soma=(key,v)=>v?[{key,mode:CONST.ACTIVE_EFFECT_MODES.ADD,value:String(v)}]:[]
 return [...tecnicas54.flatMap(t=>soma('sf.maneuver.technique.speed.'+t,p.velocidade)),...soma('sf.roll.all',p.dados),...soma('sf.trait.strength',p.forca),...soma('sf.roll.trait.dexterity',p.destreza)]
}
// Dados extras na resistência: a máscara entra sozinha contra veneno inalado (Básico p. 102)
export async function pedirResistencia(p,veneno){
 const a=p.actor,s=ativos(a).find(x=>x.id===veneno),d=definicoes[veneno]
 check(s,'Este veneno já terminou.')
 const mascara=/Inalação/.test(d.via)&&Array.from(a.items).some(i=>i.system.sourceId==='eq_mascara_de_gas'&&i.system.quantity>0)
 const v=await tela.perguntar(d.nome+' • '+p.name,[{k:'extra',rotulo:'Dados extras na resistência',numero:mascara?5:0,min:0,ajuda:'Máscara de gás: +5 contra veneno inalado. Antídoto genérico: +2 por 1 hora, menos contra os lendários. A Regeneração Uzumaki e o Aburame já entram na conta.'}],{movel:true,confirmar:'Rolar'})
 return v&&{veneno,extra:v.extra,revisao:JSON.stringify(s)}
}
export async function atualizar(a,lista){
 await a.setFlag(ns,'venenos54',lista)
 try{
  const proprio=Array.from(a.effects).find(x=>x.getFlag?.(ns,'tox54'))
  const changes=mudancas54(a,lista)
  if(proprio&&lista.length&&JSON.stringify(proprio.changes??[])!==JSON.stringify(changes))await proprio.update({changes})
  if(!proprio&&lista.length)await a.createEmbeddedDocuments('ActiveEffect',[{name:'Envenenado',img:'icons/svg/poison.svg',statuses:['nrpg-envenenado'],changes,flags:{[ns]:{tox54:true}}}])
  if(proprio&&!lista.length)await proprio.delete()
 }catch{ui.notifications.warn('Confira o ícone de veneno. O progresso foi salvo.')}
}
export async function resolverVeneno(c,q,u,roll,mostrar){
 check(u?.isGM,'Apenas o Narrador inicia uma verificação.')
 const p=c.combatants.get(q.p),a=p.actor,lista=structuredClone(ativos(a)),s=lista.find(x=>x.id===q.veneno)
 const d=s&&definicoes[s.id],chave=c.id+'/'+c.round
 check(s&&s.ultima!==chave&&q.revisao===JSON.stringify(s),'Estado alterado ou verificação já realizada.')
 const itens=Array.from(a.items),vigor=itens.find(i=>i.system.sourceId==='stamina')?.system.value??0
 const regen=itens.some(i=>i.type==='specialManeuver'&&i.system.sourceId==='regeneracao_uzumaki_uzumaki_saisei')?2:0
 const ajuda=Math.max(0,...(c.getFlag(ns,'vinculos51')?.tratamentos??[]).filter(x=>x.alvo===q.p&&x.veneno===s.id).map(x=>{
  const at=c.combatants.get(x.dono)?.actor
  if(!at)return 0
  const v=Array.from(at.items).find(i=>i.system.sourceId==='focus')?.system.value??0
  return getEffectiveTraitValue(at,'focus',v).value
 }))
 const dados=[],extra=q.extra??0
 check(Number.isSafeInteger(extra)&&extra>=0&&extra<=20,'Dados extras inválidos.')
 async function pedir(n,dif,rotulo){
  const ctx='Veneno • '+d.nome+' → '+p.name,t=await roll(n,dif,{p,rotulo,ctx})
  dados.push({p,rotulo,ctx,t});return t.sucessos
 }
 const a1=await pedir(getEffectiveTraitValue(a,'stamina',vigor).value+regen+ajuda+extra,d.dif,'Resistir • Vigor')
 const b=d.basico?0:await pedir(d.potencia,6,'Força do veneno • Potência')
 const z=etapa(s,a1,b,chave)
 check(c.round===q.r&&JSON.stringify(ativos(a))===JSON.stringify(lista),'A ficha mudou. Reabra o painel.')
 await atualizar(a,z.expulso?lista.filter(x=>x.id!==s.id):lista.map(x=>x.id===s.id?z.x:x))
 await mostrar(dados)
 await texto(a.name+' • '+(z.expulso?d.nome+' expulso.':resumo(z.x)+(z.venceu&&d.tipo==='Alucinógeno'?' • Aplique os sintomas de turno da p. 85.':'')))
}
const optar=async(titulo,opcoes,rotulo='')=>{
 check(opcoes.length,'Nenhuma opção disponível.')
 const r=await tela.perguntar(titulo,[{k:'v',opcoes,rotulo}],{movel:true})
 if(!r)throw Error('cancelado')
 return r.v
}
export async function gastarDose(origem,alvo,i,quantidade){
 check(game.user.isGM&&origem.items.get(i.id)===i&&fonte(i)&&i.system.quantity===quantidade&&quantidade>0,'Dose indisponível.')
 const id=fonte(i).id,lista=expor(ativos(alvo),id)
 await i.update({'system.quantity':quantidade-1})
 try{await atualizar(alvo,lista)}catch(e){if(i.system.quantity===quantidade-1)await i.update({'system.quantity':quantidade});throw e}
 await texto(alvo.name+' • '+resumo(lista.find(x=>x.id===id)))
}
export async function painel54(fila,processar){
 check(game.user.isGM,'Somente o Narrador.')
 const op=await optar('Itens e venenos',[['arma','Identificar herança de Asuma'],['dose','Aplicar uma dose'],['rolar','Resistir a veneno'],['fim','Antídoto ou tratamento'],['acordar','Acordar quem dorme'],['ver','Consultar efeitos']])
 if(op==='arma'){
  const armas=Array.from(game.actors).flatMap(a=>Array.from(a.items).filter(i=>i.type==='weapon'&&i.system.sourceId===aian).map(i=>[a.id+'/'+i.id,a.name+' • '+i.name+' × '+i.system.quantity]))
  const valor=await optar('Herança de Asuma',[...armas,['','Remover reconhecimento']],'Selecione a pilha de até duas lâminas herdadas. Arraste a arma de Thorium da biblioteca para a ficha se necessário.')
  if(valor){const [id,k]=valor.split('/');check([1,2].includes(game.actors.get(id)?.items.get(k)?.system.quantity),'Separe uma ou duas lâminas.')}
  await game.settings.set(ns,'asuma54',valor);ui.notifications.info('Herança atualizada. Equipe a arma na ficha.');return
 }
 const c=game.combat
 check(c?.started,'Abra o combate para controlar os venenos.')
 const lutadores=Array.from(c.combatants).filter(x=>x.actor)
 const opcoes=lutadores.map(x=>[x.id,x.name])
 if(op==='dose'){
  const origem=c.combatants.get(await optar('Quem tem a dose?',opcoes)).actor
  const doses=Array.from(origem.items).filter(i=>i.type==='equipment'&&fonte(i)&&i.system.quantity>0)
  const i=origem.items.get(await optar('Escolha a dose',doses.map(x=>[x.id,x.name+' × '+x.system.quantity])))
  const n=i.system.quantity
  const alvo=c.combatants.get(await optar('Quem foi atingido?',opcoes,'Confirme a exposição e confira imunidade antes de gastar uma dose.')).actor
  return fila(c,()=>gastarDose(origem,alvo,i,n))
 }
 const p=c.combatants.get(await optar('Escolha o alvo',lutadores.filter(x=>ativos(x.actor).length).map(x=>[x.id,x.name])))
 const a=p.actor,lista=ativos(a)
 if(op==='ver')return tela.janela({titulo:a.name,texto:lista.map(resumo).join('\n\n')})
 const id=await optar('Qual veneno?',lista.map(x=>[x.id,definicoes[x.id].nome]),op==='fim'?'Confirme o tratamento correto. Os demais venenos continuam ativos.':'Verifique no fim do turno, depois da latência. Para os lendários, confira a fase e o relógio na p. 87.')
 if(op==='acordar'){
  check(definicoes[id].tipo==='Soporífero','Este veneno não faz dormir.')
  return fila(c,async()=>{await atualizar(a,ativos(a).map(x=>x.id===id?{...x,acordado:true}:x));await texto(a.name+' acordou. Volta a dormir se o veneno vencer a próxima verificação.')})
 }
 if(op==='fim'){
  const via=await optar('Encerrar efeito',[['antidoto','Antídoto específico'],['jutsu','Jutsu concluído']])
  return fila(c,async()=>{await atualizar(a,ativos(a).filter(x=>x.id!==id));await texto(a.name+' • '+definicoes[id].nome+' encerrado.'+(via==='antidoto'?' Marque 10 turnos ou 3 minutos de imunidade específica.':''))})
 }
 const pedido=await pedirResistencia(p,id)
 if(!pedido)return
 return fila(c,()=>processar(c,{c:c.id,p:p.id,r:c.round,id:p.id+'|'+id,op:'resistir54',...pedido},game.user))
}
export function instalarMesa(fila,processar){
 Hooks.on('renderActorDirectory',(_,html)=>{
  if(!game.user.isGM)return
  const h=html.querySelector('.directory-header')
  if(!h||h.querySelector('.mesa54'))return
  const b=document.createElement('button');b.type='button';b.className='mesa54';b.textContent='Itens e venenos'
  b.onclick=async()=>{b.disabled=true;try{await painel54(fila,processar)}catch(e){if(e.message!=='cancelado')ui.notifications.warn(e.message)}finally{b.disabled=false}}
  h.append(b)
 })
}
