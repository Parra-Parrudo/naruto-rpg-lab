// NRPG2 v1 • uma ficha por transação. O arquivo nunca fornece documentos Foundry.
import {NarutoRpgChargen} from '../apps/chargen.mjs'
import {ler,estado,exigir,baixar,validarCriador} from '../motor/nrpg2.mjs'
import {regras} from '../motor/motor.mjs'
import {registro,ELEMENTOS} from '../motor/afinidade.mjs'
import {tela} from '../motor/janela.mjs'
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
// O Foundry escreve dentro do objeto de opções (parent, pack...). Reaproveitá-lo fazia a gravação
// seguinte achar que o Ator era um item dele mesmo. Por isso, um objeto novo a cada chamada.
const opts=()=>({nrpgResourcesPreset:true})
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
 const data=app.prepararAtor(d,!!a)
 for(const [k,nota] of Object.entries(d.inicio.notas)){
  const bg=data.items.find(i=>i.type==='background'&&i.system.sourceId===k)
  exigir(bg,'Antecedente não adquirido: '+k)
  if(!a)bg.system.notes=nota
 }
 if(!d.inicio.loja)for(const [k,q] of Object.entries(d.inicio.inventario)){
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
 for(const [k,i] of [...novos]){
  // Manobra ou jutsu que o Narrador já pôs na ficha da mesa: fica o da mesa, sem repetir.
  if(i.type==='specialManeuver'&&locais.some(j=>fonte(j)===k)){novos.delete(k);data.items=data.items.filter(x=>x!==i);continue}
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
 // Homônimo ganha número no nome da lista, para o Narrador saber qual é qual. O nome de perfil não muda.
 const nome=data.name,mesmos=game.actors.filter(x=>x!==a&&(x.name===nome||x.system.profile?.characterName===nome)).length
 if(!a&&mesmos){
  let n=2;while(game.actors.some(x=>x.name===nome+' ('+n+')'))n++
  data.name=nome+' ('+n+')'
 }else if(a&&a.system.profile.characterName===nome)data.name=a.name
 // Elemento treinado na mesa não se perde na atualização.
 if(mantidos.some(([k])=>k==='background/afinidade_elemental')){
  const x=data.flags['naruto-rpg-lab'].nrpg2a,y=a.flags['naruto-rpg-lab'].nrpg2a??{}
  for(const e of ELEMENTOS)x['af_'+e]=Math.max(x['af_'+e]??0,y['af_'+e]??0)
 }
 const jutsus=[...app.cg.jutsus,...app.cg.bonus.jutsus]
 const resumo={acao:a?'atualizar':'criar',id,ator:a?.id??null,nomeAnterior:a?.name,nome:data.name,
  homonimos:mesmos,
  renome:a?a.system.renown:data.system.renown,inicio:a?'Mantidos inventário, notas, renome e ryō da mesa':d.inicio,perfil:data.system.profile,afinidades:d.afinidades,avais:app.cg.lab2A,
  recursos:data.system.resources,pj:c.jutsu.used,bonus:c.bonusSpent,
  niveis:data.items.map(i=>({k:fonte(i),tipo:i.type,cat:i.system.category??'',nome:i.name,valor:i.system.value??null,qtd:i.system.quantity??null})),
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
 if(extras.length)await a.deleteEmbeddedDocuments('Item',extras,opts())
 const ausentes=antigos.filter(i=>!a.items.get(i._id))
 if(ausentes.length)await a.createEmbeddedDocuments('Item',ausentes,{...opts(),keepId:true})
 const valores=antigos.filter(i=>i.system.value!==undefined).map(i=>({_id:i._id,'system.value':i.system.value,'flags.naruto-rpg-lab.nrpg2Base':base(i)??null}))
 if(valores.length)await a.updateEmbeddedDocuments('Item',valores,opts())
 await a.update(campos(a,backup),opts())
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
   const novo=await Actor.create(data,opts())
   exigir(novo&&novo.items.size===data.items.length,'Criação incompleta')
   return novo
  }
  exigir(!game.combat?.combatants?.some(c=>c.actor?.id===a.id),"Encerre o combate antes de atualizar")
  await salvar('Backup-'+id+'-'+Date.now()+'.json',structuredClone(backup))
  exigir(versao(a)===json(backup),'Ator alterado após a prévia')
  iniciou=true
  if(p.incluir.length)await a.createEmbeddedDocuments('Item',p.incluir,opts())
  if(p.mudar.length)await a.updateEmbeddedDocuments('Item',p.mudar,opts())
  if(p.retirar.length)await a.deleteEmbeddedDocuments('Item',p.retirar.map(i=>i.id),opts())
  await a.update(campos(a,data),opts())
  let pior=''
  const fim=indice([...a.items].filter(i=>dono(i)===id))
  exigir(fim.size===data.items.length&&data.items.every(i=>{const x=fim.get(fonte(i));if(!x||(i.system.value!==undefined&&x.system.value!==i.system.value)){pior=fonte(i);return false}return true}),'Atualização incompleta'+(pior?': '+nomeDe(pior):''))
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
const AVAIS={arco:'O arco de história necessário aconteceu (Hachimon)',portoes:'Liberação dos Portões 7 e 8',sapos:'Contrato com os sapos',hashirama:'Herança de Hashirama (Mokuton)',enxerto:'Enxerto de células de Hashirama (Mokuton)',obito:'Origem do Kamui'}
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
   const ids=[...d.aquisicoes.jutsus,...d.aquisicoes.bonus.jutsus]
   const campos=Object.entries(AVAIS).filter(([k])=>ids.some(id=>json(regras[id]?.req??{}).includes('aval.'+k))).map(([k,rotulo])=>({k,rotulo,marca:true}))
   if(ids.includes('kamui'))campos.push({k:'eterno',rotulo:'Possui o Mangekyō Sharingan Eterno',marca:true})
   const aval=campos.length?await tela.perguntar('O Narrador confirma?',campos):{}
   if(!aval)return
   const r=previa(txt,aval,alvo)
   if(!await mostrar(r))return
   const actor=await confirmar(r,r.acao)
   if(!r.ator){ui.notifications.info('Ficha criada: '+actor.name);actor.sheet?.render(true);return}
   await tela.janela({titulo:'Ficha atualizada: '+actor.name,texto:mudancas(r).join('\n').trim()||'Nenhum valor mudou: a ficha já estava igual ao arquivo.'})
  }catch(e){
   console.error('Naruto RPG | Importação:',e)
   await tela.janela({titulo:'A importação não foi feita',alerta:e.message,texto:'Nada foi alterado, a menos que o aviso acima fale em falha na reversão. Tire uma foto desta tela.'})
  }
 }
 input.click()
}

const nomeDe=k=>{const [t,id]=k.split(/\/(.*)/s);return game.items.find(i=>i.type===t&&i.system.sourceId===id)?.name??k}
function mudancas(r){
 const L=[],lista=(t,x)=>{if(x.length)L.push('',t,...x.map(y=>'  • '+y))}
 lista('MUDA',r.alterar.map(([k,a,b])=>nomeDe(k)+': '+a+' → '+b))
 lista('ENTRA na ficha',r.incluir.map(nomeDe))
 lista('SAI da ficha',r.retirar.map(nomeDe))
 lista('FICA como está, porque evoluiu na mesa',r.mantidosDaMesa.map(([k,a,b])=>nomeDe(k)+': fica '+a+' (a ficha diz '+b+')'))
 return L
}
export function legivel(r){
 const L=[],lista=(t,x)=>{if(x.length)L.push('',t,...x.map(y=>'  • '+y))}
 L.push(r.ator?'Atualizar: '+(r.nomeAnterior===r.nome?r.nome:r.nomeAnterior+' → '+r.nome):'Criar: '+r.nome)
 L.push('Clã: '+(r.perfil.stable||'—')+' | Vila: '+(r.perfil.schoolName||'—'))
 const v=r.recursos;L.push('Saúde '+v.health.value+'/'+v.health.max+' | Chakra '+v.chi.value+'/'+v.chi.max+' | Força de Vontade '+v.willpower.value+'/'+v.willpower.max)
 L.push('Pontos de Jutsu usados: '+r.pj+' | Pontos de Bônus usados: '+r.bonus)
 lista('Afinidades',Object.entries(r.afinidades).filter(([,n])=>n).map(([k,n])=>k+' '+n))
 if(r.ator)L.push(...(mudancas(r).length?mudancas(r):['','Nenhum valor vai mudar: a ficha já está igual ao arquivo.']))
 else lista('Itens da ficha',r.incluir.map(nomeDe))
 if(typeof r.inicio==='string')L.push('',r.inicio);else L.push('',r.inicio.loja?'Loja conferida':'Ficha anterior à loja. Confira manualmente dinheiro e itens.','Dinheiro inicial: '+r.inicio.ryo+' ryō')
 lista('Confirmações do Narrador',Object.entries(r.avais).filter(([k,x])=>x===true).map(([k])=>k))
 lista('Confira o requisito no livro',r.conferirNoLivro.map(k=>nomeDe('specialManeuver/'+k)))
 L.push('','Identidade da ficha: '+r.id)
 return L.join('\n')
}
const ELEM={agua:'Água',terra:'Terra',raio:'Raio',fogo:'Fogo',vento:'Vento'}
export function secoesDe(r){
 const de=(t,f=()=>true)=>r.niveis.filter(i=>i.tipo===t&&f(i)),nivel=l=>l.map(i=>({nome:i.nome,nivel:i.valor})),qtd=l=>l.map(i=>({nome:i.nome,texto:'× '+(i.qtd??1)})),so=l=>l.map(nome=>({nome}))
 const v=r.recursos,S=[],pos=(t,itens,destaque)=>{if(itens.length)S.push({titulo:t,itens,destaque})}
 const estilo=de('fightingStyle')[0]?.nome
 pos('Perfil',[['Estilo',estilo],['Clã',r.perfil.stable],['Vila',r.perfil.schoolName],['Saúde',v.health.value+' / '+v.health.max],['Chakra',v.chi.value+' / '+v.chi.max],['Força de Vontade',v.willpower.value+' / '+v.willpower.max]].map(([nome,t])=>({nome,texto:t||'—'})))
 if(r.ator){
  pos('Muda',r.alterar.map(([k,a,b])=>({nome:nomeDe(k),texto:a+' → '+b})),true)
  pos('Entra na ficha',so(r.incluir.map(nomeDe)),true)
  pos('Sai da ficha',so(r.retirar.map(nomeDe)),true)
  pos('Fica como está, porque evoluiu na mesa',r.mantidosDaMesa.map(([k,a,b])=>({nome:nomeDe(k),texto:'fica '+a+' (ficha: '+b+')'})),true)
  if(!mudancas(r).length)pos('Resultado',so(['Nenhum valor vai mudar: a ficha já está igual ao arquivo.']),true)
  return S
 }
 for(const [c,t] of [['physical','Atributos Físicos'],['social','Atributos Sociais'],['mental','Atributos Mentais']])pos(t,nivel(de('attribute',i=>i.cat===c)))
 pos('Habilidades',nivel(de('ability',i=>i.valor>0)));pos('Técnicas',nivel(de('technique',i=>i.valor>0)))
 pos('Antecedentes',de('background',i=>i.valor>0).map(i=>i.k==='background/afinidade_elemental'?{nome:i.nome,texto:Object.entries(r.afinidades).filter(([,n])=>n).map(([k,n])=>ELEM[k]+' '+n).join(', ')}:{nome:i.nome,nivel:i.valor}))
 const jut=new Set(r.conferirNoLivro.map(k=>'specialManeuver/'+k)),man=de('specialManeuver'),eJutsu=i=>jut.has(i.k)||Object.hasOwn(regras,i.k.split('/')[1])
 pos('Jutsus • '+r.pj+' de 7 Pontos de Jutsu',so(man.filter(eJutsu).map(i=>i.nome)));pos('Manobras básicas',so(man.filter(i=>!eJutsu(i)).map(i=>i.nome)))
 pos('Equipamento',[...qtd([...de('weapon'),...de('equipment')]),{nome:'Dinheiro',texto:r.inicio.ryo+' ryō'}])
 return S
}
function mostrar(r){
 const av=Object.entries(r.avais).filter(([k,x])=>x===true&&AVAIS[k]).map(([k])=>AVAIS[k])
 return tela.janela({
  titulo:r.ator?'Atualizar '+r.nome:'Criar '+r.nome,
  alerta:r.homonimos?(r.ator?'Atenção: existe outro personagem com este nome. Só este será atualizado.'
   :'Já existe personagem com este nome. Isto vai criar OUTRO, que aparecerá na lista como “'+r.nome+'”. O que já existe não muda.'):'',
  secoes:secoesDe(r),
  texto:[!r.ator&&!r.inicio.loja?'Ficha sem validação da loja. Confira dinheiro e itens antes de criar.':'',av.length?'Confirmado pelo Narrador: '+av.join('; ')+'.':'',r.conferirNoLivro.length?'Confira no livro os requisitos narrativos destes jutsus: '+r.conferirNoLivro.map(k=>nomeDe('specialManeuver/'+k)).join(', ')+'.':'',r.ator?'Inventário, notas, renome e dinheiro da mesa ficam como estão. Ao confirmar, o navegador baixa um backup da ficha atual.':''].filter(Boolean).join('\n\n'),
  botoes:[['sim',r.ator?'Atualizar este personagem':r.homonimos?'Criar outro personagem':'Criar personagem',true],[null,'Cancelar']]
 }).then(x=>x==='sim')
}
