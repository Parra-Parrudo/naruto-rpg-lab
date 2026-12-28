import {dadosManobra,EDICAO_CONTEUDO} from './library-importer.mjs'
import anteriores from './textos-anteriores.mjs'
import {tela} from '../motor/janela.mjs'
const ns='naruto-rpg-lab'
const campos={category:'categoria',prerequisites:'requisitos',defaultPowerPointCost:'preço',stylePowerPointCosts:'preços por estilo',backgroundPowerPointCosts:'preços por antecedente',origemDano:'origem do dano',chiCost:'Chakra',willpowerCost:'Vontade',speedModifier:'velocidade',damageModifier:'dano',movementModifier:'movimento',damageTraitOverride:'técnica de dano',damageAttributeOverride:'atributo de dano',speedTraitOverride:'base de velocidade',movementTraitOverride:'base de movimento',ruleSummary:'regra',notes:'notas oficiais',description:'descrição oficial'}
const texto=new Set(['notes','description','ruleSummary'])
function igual(a,b){
 if(a===b)return true
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&igual(a[k],b[k]))
}
async function oficial(v,id,k){
 if(!v)return true
 const esperado=anteriores[id]?.[k]
 if(!esperado)return false
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v))
 return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')===esperado
}
const objeto=o=>o&&typeof o==='object'&&!Array.isArray(o)
function diff(de,para,k,out){
 if(igual(de,para))return
 if(objeto(de)&&objeto(para)){
  for(const n of Object.keys(de))if(!Object.hasOwn(para,n))out[k+'.-='+n]=null
  for(const [n,v] of Object.entries(para))diff(de[n],v,k+'.'+n,out)
 }else out[k]=structuredClone(para??null)
}
export async function prever(atores,lista){
 const banco=new Map(),plan=[]
 for(const t of lista){
  if(!t.id||t.id==='shadow_strangle_kage_kubishibari')continue
  if(banco.has(t.id))throw Error('ID duplicado no catálogo • '+t.id)
  banco.set(t.id,dadosManobra(t).system)
 }
 for(const a of atores)for(const i of a.items){
  if(i.type!=='specialManeuver'||i.getFlag?.(ns,'origemManual'))continue
  const old=i.toObject().system,id=old.sourceId,n=banco.get(id)
  if(!n||!old.origemDano)continue
  const antes={},depois={},preservados=[]
  for(const k of Object.keys(campos)){
   if(igual(old[k],n[k]))continue
   if(texto.has(k)&&!await oficial(old[k],id,k)){preservados.push(campos[k]);continue}
   antes[k]=old[k]??null;depois[k]=n[k]??null
  }
  if(Object.keys(depois).length)plan.push({ator:a.id,ninja:a.name,item:i.id,nome:i.name,id,antes,depois,preservados})
 }
 return plan
}
export async function aplicar(plan,atores,lista){
 if(!game.user.isGM)throw Error('Apenas o Narrador pode atualizar.')
 if(!igual(plan,await prever(atores,lista)))throw Error('As fichas mudaram. Abra a prévia novamente.')
 let feitos=0
 for(const x of plan){
  const i=atores.get(x.ator)?.items.get(x.item),old=i?.toObject().system
  if(!i||old.sourceId!==x.id||i.getFlag?.(ns,'origemManual')||Object.keys(x.antes).some(k=>!igual(old[k]??null,x.antes[k])))throw Error('A ficha mudou. Atualizações concluídas • '+feitos+'. Reabra a prévia.')
  const out={}
  for(const [k,v] of Object.entries(x.depois))diff(old[k],v,'system.'+k,out)
  try{await i.update(out)}
  catch(err){throw Error('Interrompido em '+x.ninja+' • '+x.nome+'. Concluídas '+feitos+'. Reabra a prévia para continuar. '+err.message)}
  feitos++
 }
 return feitos
}
let aberto=false
const curto=v=>typeof v==='object'?'':String(v??'—')
async function oferecer(auto=false){
 if(aberto||!game.user.isGM||auto&&game.users.activeGM&&game.users.activeGM.id!==game.user.id)return
 if(game.settings.get(ns,'officialContentEdition')!==EDICAO_CONTEUDO){
  if(!auto)ui.notifications.warn('Atualize o conteúdo oficial do mundo primeiro.')
  return
 }
 aberto=true
 try{
  const res=await fetch('systems/'+ns+'/data/conteudo-oficial.json')
  if(!res.ok)throw Error('Catálogo indisponível.')
  const lista=(await res.json()).library.special_maneuvers
  const plan=await prever(game.actors,lista)
  if(!plan.length){if(!auto)ui.notifications.info('Nenhuma alteração automática nas fichas.');return}
  const secoes=plan.map(x=>({titulo:x.ninja+' ('+x.ator+') • '+x.nome,itens:Object.keys(x.depois).map(k=>({nome:campos[k],texto:texto.has(k)||objeto(x.depois[k])||Array.isArray(x.depois[k])?'revisão oficial':curto(x.antes[k])+' → '+curto(x.depois[k])})).concat(x.preservados.map(k=>({nome:k,texto:'personalizado • preservar'})))}))
  const r=await tela.janela({titulo:'Atualizar jutsus nas fichas?',texto:plan.length+' cópias no diretório de personagens. Revise as alterações. Itens manuais, textos personalizados, combos e efeitos serão mantidos.',secoes,botoes:[['sim','Atualizar cópias',true],['nao','Agora não']]})
  if(r==='sim')ui.notifications.info('Jutsus atualizados nas fichas • '+await aplicar(plan,game.actors,lista))
 }catch(err){ui.notifications.error(err.message,{permanent:true})}finally{aberto=false}
}
export function instalarCopias(){
 Hooks.once('ready',()=>oferecer(true))
 Hooks.on('nrpgBibliotecaAtualizada',()=>oferecer(true))
 Hooks.on('renderActorDirectory',(_,html)=>{
  const local=html.querySelector('.directory-header .action-buttons')
  if(!game.user.isGM||!local||local.querySelector('.copias51'))return
  const b=document.createElement('button');b.className='copias51';b.type='button'
  b.textContent='Atualizar jutsus das fichas';b.onclick=()=>oferecer();local.append(b)
 })
}
