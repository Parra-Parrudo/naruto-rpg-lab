// NRPG2 v1 • uma ficha por transação. O arquivo nunca fornece documentos Foundry.
import {NarutoRpgChargen} from '../apps/chargen.mjs'
import {ler,estado,exigir,baixar,validarCriador} from '../motor/nrpg2.mjs'
import {regras} from '../motor/motor.mjs'
import {registro} from '../motor/afinidade.mjs'
import {CLAN_BY_NAME} from '../config/clans.mjs'
const trava=new Set()
const fonte=i=>i.type+'/'+i.system.sourceId
const base=i=>i.flags?.['naruto-rpg-lab']?.nrpg2Base
// Valor diferente do que a ficha gravou = evoluiu na mesa (XP). A atualização nunca o reduz.
const evoluiu=i=>i.system.value!==undefined&&i.system.value!==base(i)
const dono=i=>i.flags?.['naruto-rpg-lab']?.nrpg2Id
const gm=()=>exigir(game.user.isGM,'Importação reservada ao Narrador')
const dados=a=>a.system.importData
const identificados=id=>game.actors.filter(a=>dados(a)?.characterId===id)
const planos=new WeakMap()
const versao=ator=>JSON.stringify(ator.toObject())
const opts={nrpgResourcesPreset:true}
const json=JSON.stringify
function indice(items){
 const m=new Map()
 for(const i of items){
  exigir(!m.has(fonte(i)),'ID duplicado no catálogo ou ficha: '+fonte(i))
  m.set(fonte(i),i)
 }
 return m
}
function construir(txt,aval,alvo){
 gm()
 const d=ler(txt),id=d.id
 exigir(!d.perfil.cla||Object.hasOwn(CLAN_BY_NAME,d.perfil.cla),'Clã desconhecido')
 const iguais=identificados(id)
 exigir(iguais.length<2,'Mais de um ator com o mesmo ID')
 const a=iguais[0]
 exigir(!alvo||alvo===a,'O ID da ficha não corresponde ao ator aberto')
 exigir(!a||dados(a).sourceVersion==='NRPG2','Ator de outra versão')
 const app=Object.create(NarutoRpgChargen.prototype)
 app.cg=estado(d,aval);app._loadWorldData()
 indice(game.items.filter(i=>i.system.sourceId))
 const c=validarCriador(app)
 const data=app.prepararAtor(d)
 for(const [k,nota] of Object.entries(d.inicio.notas)){
  const bg=data.items.find(i=>i.type==='background'&&i.system.sourceId===k)
  exigir(bg,'Antecedente não adquirido: '+k)
  if(!a)bg.system.notes=nota
 }
 for(const [k,q] of Object.entries(d.inicio.inventario)){
  const matches=game.items.filter(i=>['weapon','equipment'].includes(i.type)&&i.system.sourceId===k)
  exigir(matches.length===1,'Equipamento ausente ou ambíguo: '+k)
  if(!a){
   const i=matches[0].toObject()
   delete i._id;delete i.folder;delete i.ownership;delete i._stats
   i.system.quantity=q;data.items.push(i)
  }
 }
 data.system.ryo=d.inicio.ryo
 const anteriores=indice(a?[...a.items].filter(i=>dono(i)===id):[])
 const novos=indice(data.items)
 const incluir=[],mudar=[],retirar=[],mantidos=[]
 const locais=a?[...a.items].filter(i=>dono(i)!==id):[]
 for(const [k,i] of novos){
  exigir(!locais.some(j=>fonte(j)===k),'Conflito com item local: '+k)
  const velho=anteriores.get(k)
  if(!velho)incluir.push(i)
  else if(i.system.value!==undefined){
   const daFicha=i.system.value
   if(evoluiu(velho)&&velho.system.value>daFicha){i.system.value=velho.system.value;mantidos.push([k,velho.system.value,daFicha])}
   if(i.system.value!==velho.system.value||daFicha!==base(velho))mudar.push({_id:velho.id,'system.value':i.system.value,'flags.naruto-rpg-lab.nrpg2Base':daFicha})
  }
 }
 for(const [k,i] of anteriores)if(!novos.has(k)){
  exigir(!evoluiu(i),'Evoluiu na mesa e não está na ficha nova: '+k)
  retirar.push(i)
 }
 if(a){
  exigir(![...incluir,...retirar].some(i=>i.type==='fightingStyle'),'Troca de estilo exige revisão local')
  exigir(a.system.profile.stable===d.perfil.cla,'Mudança de clã exige revisão local')
  const antes=a.flags?.['naruto-rpg-lab']?.nrpg2Max??{}
  for(const [k,v] of Object.entries(data.system.resources)){
   const atual=a.system.resources[k].max
   if(atual!==antes[k]&&atual>v.max){mantidos.push([k+' (máximo)',atual,v.max]);v.max=atual}
  }
  for(const [k,v] of Object.entries(data.system.resources))v.value=Math.min(v.max,a.system.resources[k].value)
 }
 const jutsus=[...app.cg.jutsus,...app.cg.bonus.jutsus]
 const resumo={acao:a?'atualizar':'criar',id,ator:a?.id??null,nomeAnterior:a?.name,nome:data.name,
  homonimos:game.actors.filter(x=>x.name===data.name&&x!==a).length,
  renome:a?a.system.renown:data.system.renown,inicio:a?'Mantidos inventário, notas, renome e ryō da mesa':d.inicio,perfil:data.system.profile,afinidades:d.afinidades,avais:app.cg.lab2A,
  recursos:data.system.resources,pj:c.jutsu.used,bonus:c.bonusSpent,
  mantidosDaMesa:mantidos,incluir:incluir.map(fonte),retirar:retirar.map(fonte),alterar:mudar.filter(x=>a.items.get(x._id).system.value!==x['system.value']).map(x=>[fonte(a.items.get(x._id)),a.items.get(x._id).system.value,x['system.value']]),
  conferirNoLivro:jutsus.filter(x=>!Object.hasOwn(regras,x))}
 const backup=a?structuredClone(a.toObject()):null
 const stamp=json([resumo,backup,data.items])
 return {a,data,resumo,backup,stamp,incluir,mudar,retirar,id}
}
export function previa(txt,aval={},alvo=null){
 const p=construir(txt,aval,alvo)
 const resumo=Object.freeze(structuredClone(p.resumo))
 planos.set(resumo,{txt,aval:structuredClone(aval),alvo,stamp:p.stamp})
 return resumo
}
function campos(a,s){
 const patch={name:s.name,'flags.naruto-rpg-lab.nrpg2a':registro(s.flags['naruto-rpg-lab'].nrpg2a),'flags.naruto-rpg-lab.nrpg2Max':s.flags['naruto-rpg-lab'].nrpg2Max??null,'system.importData':s.system.importData}
 for(const k of ['characterName','schoolName','fightingTeam','stable','concept','signature'])patch['system.profile.'+k]=s.system.profile[k]
 for(const k of ['health','chi','willpower'])patch['system.resources.'+k]=s.system.resources[k]
 return patch
}
async function restaurar(p){
 const {a,id,backup}=p
 const antigos=backup.items.filter(i=>dono(i)===id)
 const ids=new Set(antigos.map(i=>i._id))
 const extras=[...a.items].filter(i=>dono(i)===id&&!ids.has(i.id)).map(i=>i.id)
 if(extras.length)await a.deleteEmbeddedDocuments('Item',extras,opts)
 const ausentes=antigos.filter(i=>!a.items.get(i._id))
 if(ausentes.length)await a.createEmbeddedDocuments('Item',ausentes,{...opts,keepId:true})
 const valores=antigos.filter(i=>i.system.value!==undefined).map(i=>({_id:i._id,'system.value':i.system.value,'flags.naruto-rpg-lab.nrpg2Base':base(i)??null}))
 if(valores.length)await a.updateEmbeddedDocuments('Item',valores,opts)
 await a.update(campos(a,backup),opts)
}
export async function confirmar(resumo,acao,salvar=baixar){
 gm()
 const plano=planos.get(resumo)
 exigir(plano&&acao===resumo.acao,'Prévia ausente, vencida ou ação incorreta')
 planos.delete(resumo)
 const p=construir(plano.txt,plano.aval,plano.alvo)
 exigir(p.stamp===plano.stamp,'Ficha ou catálogo alterado. Refaça a prévia.')
 const {id,a,data,backup}=p
 exigir(!trava.has(id),'Operação já em curso')
 trava.add(id)
 let iniciou=false
 try{
  if(!a){
   data.flags["naruto-rpg-lab"].operacao=crypto.randomUUID()
   iniciou=true
   const novo=await Actor.create(data,opts)
   exigir(novo&&novo.items.size===data.items.length,'Criação incompleta')
   return novo
  }
  exigir(!game.combat?.combatants?.some(c=>c.actor?.id===a.id),"Encerre o combate antes de atualizar")
  await salvar('Backup-'+id+'-'+Date.now()+'.json',structuredClone(backup))
  exigir(versao(a)===json(backup),'Ator alterado após a prévia')
  iniciou=true
  if(p.incluir.length)await a.createEmbeddedDocuments('Item',p.incluir,opts)
  if(p.mudar.length)await a.updateEmbeddedDocuments('Item',p.mudar,opts)
  if(p.retirar.length)await a.deleteEmbeddedDocuments('Item',p.retirar.map(i=>i.id),opts)
  await a.update(campos(a,data),opts)
  const fim=indice([...a.items].filter(i=>dono(i)===id))
  exigir(fim.size===data.items.length&&data.items.every(i=>fim.has(fonte(i))&&fim.get(fonte(i)).system.value===i.system.value),'Atualização incompleta')
  return a
 }catch(e){
  if(iniciou){
   try{
    if(a)await restaurar(p)
    else for(const x of identificados(id))if(x.flags?.['naruto-rpg-lab']?.operacao===data.flags['naruto-rpg-lab'].operacao)await x.delete()
   }catch(r){throw Error('Falha na reversão. Confira o backup. '+e.message+' / '+r.message)}
  }
  throw e
 }finally{trava.delete(id)}
}
export function showPlayerCharacterImportDialog(a){return showCharacterImportDialog(a)}
export function showCharacterImportDialog(alvo=null){
 gm()
 const input=document.createElement('input')
 input.type='file';input.accept='.json'
 input.onchange=async()=>{
  try{
   const f=input.files[0];if(!f)return
   exigir(f.size<500000,'Arquivo excessivo')
   const txt=await f.text(),d=ler(txt)
   const aval={}
   const ids=[...d.aquisicoes.jutsus,...d.aquisicoes.bonus.jutsus]
   for(const k of ['arco','portoes','sapos','hashirama','enxerto','obito']){
    if(ids.some(id=>json(regras[id]?.req??{}).includes('aval.'+k)))aval[k]=confirm('O Narrador confirma este requisito? '+k)
   }
   if(ids.includes('kamui'))aval.eterno=confirm('O Narrador confirma o Mangekyō Eterno?')
   const r=previa(txt,aval,alvo)
   if(!await mostrar(r))return
   const actor=await confirmar(r,r.acao)
   ui.notifications.info('Ficha NRPG2 conferida: '+actor.name)
  }catch(e){ui.notifications.error(e.message)}
 }
 input.click()
}

const nomeDe=k=>{const [t,id]=k.split(/\/(.*)/s);return game.items.find(i=>i.type===t&&i.system.sourceId===id)?.name??k}
export function legivel(r){
 const L=[],lista=(t,x)=>{if(x.length)L.push('',t,...x.map(y=>'  • '+y))}
 L.push(r.ator?'Atualizar: '+(r.nomeAnterior===r.nome?r.nome:r.nomeAnterior+' → '+r.nome):'Criar: '+r.nome)
 if(r.homonimos)L.push('ATENÇÃO: há '+r.homonimos+' outro(s) personagem(ns) com este nome. Eles não serão alterados.')
 L.push('Clã: '+(r.perfil.stable||'—')+' | Vila: '+(r.perfil.schoolName||'—'))
 const v=r.recursos;L.push('Saúde '+v.health.value+'/'+v.health.max+' | Chakra '+v.chi.value+'/'+v.chi.max+' | Força de Vontade '+v.willpower.value+'/'+v.willpower.max)
 L.push('Pontos de Jutsu usados: '+r.pj+' | Pontos de Bônus usados: '+r.bonus)
 lista('Afinidades',Object.entries(r.afinidades).filter(([,n])=>n).map(([k,n])=>k+' '+n))
 lista('Mantido como está na mesa, porque evoluiu',r.mantidosDaMesa.map(([k,a,b])=>nomeDe(k)+': fica '+a+' (a ficha diz '+b+')'))
 lista('Muda',r.alterar.map(([k,a,b])=>nomeDe(k)+': '+a+' → '+b))
 lista('SAI da ficha',r.retirar.map(nomeDe))
 lista(r.ator?'Entra na ficha':'Itens da ficha',r.incluir.map(nomeDe))
 if(typeof r.inicio==='string')L.push('',r.inicio);else L.push('','Dinheiro inicial: '+r.inicio.ryo+' ryō')
 lista('Confirmações do Narrador',Object.entries(r.avais).filter(([k,x])=>x===true).map(([k])=>k))
 lista('Confira o requisito no livro',r.conferirNoLivro.map(k=>nomeDe('specialManeuver/'+k)))
 L.push('','Identidade da ficha: '+r.id)
 return L.join('\n')
}
function mostrar(r){
 return new Promise(resolve=>{
  const box=document.createElement('dialog')
  box.style.cssText='max-width:min(680px,94vw);max-height:85vh;padding:20px;overflow:auto;background:#faf8f2;color:#192a33'
  const t=document.createElement('h2'),p=document.createElement('p'),pre=document.createElement('pre')
  t.textContent='NRPG2 • '+r.acao+' • '+r.nome
  p.textContent='Confira o ID, os custos e os requisitos narrativos. '+(r.ator?'A atualização solicitará o download de um backup.':'Um novo personagem será criado.')
  pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-height:48vh;overflow:auto'
  pre.textContent=legivel(r)
  box.append(t,p,pre)
  for(const op of ['Cancelar',r.acao]){
   const b=document.createElement('button');b.type='button';b.textContent=op;b.onclick=()=>box.close(op);box.append(b)
  }
  box.onclose=()=>{box.remove();resolve(box.returnValue===r.acao)}
  document.body.append(box);box.showModal()
 })
}
