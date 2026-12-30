// Venenos e efeitos temporários na ficha dos ninjas. Quem chama decide quando desfazer.
import {catalogo,ns} from '../motor/loja.mjs'
import {definicoes,expor,etapa,resumo,impedimento,penalidades,grave} from '../motor/venenos54.mjs'
import {latencia} from '../motor/consumiveis.mjs'
import {getEffectiveTraitValue} from '../helpers/effect-helpers.mjs'
export const ativos=a=>{const v=a?.getFlag?.(ns,'venenos54');return Array.isArray(v)?v:[]}
const check=(ok,msg)=>{if(!ok)throw Error(msg)}
export const chaveTurno=c=>c.id+'/'+c.round

// ---------- Efeitos temporários ----------
const marca=x=>x?.getFlag?.(ns,'efeito55')??x?.flags?.[ns]?.efeito55
export const efeitos=a=>Array.from(a?.effects??[]).filter(marca).map(x=>({doc:x,...marca(x)}))
export const temEfeito=(a,tag)=>efeitos(a).find(x=>x.tag===tag)
export const fotoEfeitos=a=>efeitos(a).map(x=>({name:x.doc.name,img:x.doc.img,statuses:Array.from(x.doc.statuses??[]),changes:structuredClone(Array.from(x.doc.changes??[])),description:x.doc.description??'',...(x.doc.duration?.rounds?{duration:{rounds:x.doc.duration.rounds,startRound:x.doc.duration.startRound??null}}:{}),flags:{[ns]:{efeito55:structuredClone(marca(x.doc))}}})).sort((p,q)=>p.name.localeCompare(q.name))
async function apagar(a,tag){
 const ids=efeitos(a).filter(x=>x.tag===tag).map(x=>x.doc.id)
 if(ids.length)await a.deleteEmbeddedDocuments('ActiveEffect',ids)
}
export const retirarEfeito=apagar
// ate = último turno em que o efeito vale. Sem ate, dura o combate.
export async function porEfeito(c,a,{tag,nome,img,texto='',statuses=[],changes=[],ate=null,mais={}}){
 await apagar(a,tag)
 await a.createEmbeddedDocuments('ActiveEffect',[{name:nome,img,statuses,changes,description:texto,
  ...(ate?{duration:{rounds:ate-c.round+1,startRound:c.round,combat:c.id}}:{}),
  flags:{[ns]:{efeito55:{tag,c:c.id,ate,...mais}}}}])
}
export async function restaurarEfeitos(a,lista){
 const ids=efeitos(a).map(x=>x.doc.id)
 if(ids.length)await a.deleteEmbeddedDocuments('ActiveEffect',ids)
 if(lista.length)await a.createEmbeddedDocuments('ActiveEffect',structuredClone(lista))
}
// Começo do turno: some o que venceu. Fim do combate: some tudo que era deste combate.
export async function vencer(c,tudo=false){
 for(const p of c.combatants)for(const x of efeitos(p.actor))if(x.c===c.id&&(tudo||x.ate&&x.ate<c.round))await apagar(p.actor,x.tag)
}
export const impede=a=>a?.getFlag?(temEfeito(a,'rede')?'Preso na rede':impedimento(ativos(a))):null

// ---------- Venenos ----------
const tecnicas54=['punch','kick','block','grab','athletics','focus','arremesso','armas_brancas']
export const soma=(key,v)=>v?[{key,mode:CONST.ACTIVE_EFFECT_MODES.ADD,value:String(v)}]:[]
function mudancas54(a,lista){
 const f=Array.from(a.items).find(i=>i.system.sourceId==='strength')?.system.value??99,p=penalidades(lista,f)
 return [...tecnicas54.flatMap(t=>soma('sf.maneuver.technique.speed.'+t,p.velocidade)),...soma('sf.roll.all',p.dados),...soma('sf.trait.strength',p.forca),...soma('sf.roll.trait.dexterity',p.destreza)]
}
export async function atualizar(a,lista){
 await a.setFlag(ns,'venenos54',lista)
 try{
  const proprio=Array.from(a.effects).find(x=>x.getFlag?.(ns,'tox54'))
  const changes=mudancas54(a,lista),description=lista.map(resumo).join('<br>')
  if(proprio&&lista.length&&(JSON.stringify(proprio.changes??[])!==JSON.stringify(changes)||proprio.description!==description))await proprio.update({changes,description})
  if(!proprio&&lista.length)await a.createEmbeddedDocuments('ActiveEffect',[{name:'Envenenado',img:'icons/svg/poison.svg',statuses:['nrpg-envenenado'],changes,description,flags:{[ns]:{tox54:true}}}])
  if(proprio&&!lista.length)await proprio.delete()
 }catch{ui.notifications.warn('Confira o ícone de veneno. O progresso foi salvo.')}
}
export const imune=(c,a,id)=>{const x=a.getFlag?.(ns,'imunes55')?.[id];return !!x&&x.c===c.id&&x.ate>=c.round}
// Devolve o texto para o chat
export async function envenenar(c,p,id,via){
 const a=p.actor,d=definicoes[id],espera=latencia(id,via)
 if(imune(c,a,id))return p.name+' está imune a '+d.nome+'.'
 const havia=ativos(a).some(x=>x.id===id)
 await atualizar(a,expor(ativos(a),id,{apos:c.round+espera,via}))
 return p.name+(havia?' recebe outra dose de '+d.nome+'.':' está com '+d.nome+'. '+(espera?'Começa a agir no fim do turno '+(c.round+espera)+'.':'Resiste no fim deste turno.'))
}
// Quem precisa rolar resistência no fim deste turno
export const vencidos=c=>Array.from(c.combatants).filter(p=>p.actor).flatMap(p=>ativos(p.actor).filter(x=>x.ultima!==chaveTurno(c)&&(x.apos??0)<=c.round).map(x=>({p,x})))
export async function resolverVeneno(c,q,u,roll,mostrar,avisar){
 check(u?.isGM,'Apenas o Narrador inicia uma verificação.')
 const p=c.combatants.get(q.p),a=p.actor,lista=structuredClone(ativos(a)),s=lista.find(x=>x.id===q.veneno)
 const d=s&&definicoes[s.id],chave=chaveTurno(c)
 check(s&&s.ultima!==chave,'Esta verificação já foi feita.')
 const itens=Array.from(a.items),vigor=itens.find(i=>i.system.sourceId==='stamina')?.system.value??0
 const mods=[]
 if(itens.some(i=>i.type==='specialManeuver'&&i.system.sourceId==='regeneracao_uzumaki_uzumaki_saisei'))mods.push(['Regeneração Uzumaki',2])
 const ajuda=Math.max(0,...(c.getFlag(ns,'vinculos51')?.tratamentos??[]).filter(x=>x.alvo===q.p&&x.veneno===s.id).map(x=>{
  const at=c.combatants.get(x.dono)?.actor
  if(!at)return 0
  const v=Array.from(at.items).find(i=>i.system.sourceId==='focus')?.system.value??0
  return getEffectiveTraitValue(at,'focus',v).value
 }))
 if(ajuda)mods.push(['Insetos Aburame',ajuda])
 if((s.via==='gas'||!s.via&&/^Inalação$/.test(d.via))&&itens.some(i=>i.system.sourceId==='eq_mascara_de_gas'&&i.system.quantity>0))mods.push(['Máscara de Gás',5])
 if(d.expulsao&&temEfeito(a,'antidoto'))mods.push(['Antídoto genérico',2])
 const dados=[],ctx=d.nome+' → '+p.name
 async function pedir(n,dif,rotulo,partes){
  const t=await roll(n,dif,{p,rotulo,ctx,partes})
  dados.push({p,rotulo,ctx,partes,t});return t.sucessos
 }
 const vg=getEffectiveTraitValue(a,'stamina',vigor).value
 const a1=await pedir(vg+mods.reduce((n,x)=>n+x[1],0),d.dif,'Resistir • Vigor',{caixas:[['Vigor',vg]],mods})
 const b=d.basico?0:await pedir(d.potencia,6,'Força do veneno • Potência',{caixas:[['Potência',d.potencia]],mods:[]})
 const z=etapa(s,a1,b,chave)
 check(c.round===q.r&&JSON.stringify(ativos(a))===JSON.stringify(lista),'A ficha mudou. Clique de novo em Próximo Turno.')
 await atualizar(a,z.expulso?lista.filter(x=>x.id!==s.id):lista.map(x=>x.id===s.id?z.x:x))
 await mostrar(dados)
 await avisar(p,s.id,z.expulso?'<b>'+p.name+'</b> expulsou o veneno. '+d.nome+' terminou.':frase(p.name,d,z),!z.expulso&&d.tipo==='Soporífero'&&grave(d,z.x))
}
function frase(nome,d,z){
 const x=z.x,preso=grave(d,x)
 const linhas=[d.basico?(x.preso?'<b>'+nome+'</b> não resistiu e fica sem ação no próximo turno.':'<b>'+nome+'</b> resistiu e pode agir no próximo turno.'):(z.venceu?'O veneno avança em <b>'+nome+'</b>.':'<b>'+nome+'</b> segura o veneno.')]
 if(!d.basico&&(preso||z.venceu))linhas.push(resumo(x).split(' • ').slice(3).join('. ')||'Sem sintoma novo.')
 linhas.push(d.expulsao?barra(x.vitima,d.expulsao,'Expulsão'):'Só um antídoto ou jutsu encerra este veneno.')
 if(!d.basico&&d.limiar)linhas.push(barra(x.veneno,d.limiar,'Avanço do veneno',true))
 return linhas.join('</p><p>')
}
export const barra=(n,total,rotulo,ruim)=>'<span class="nrpg-barra'+(ruim?' ruim':'')+'"><i style="width:'+Math.min(100,Math.round(100*n/total))+'%"></i></span><small>'+rotulo+': '+Math.min(n,total)+' de '+total+'</small>'
export const nomeVeneno=id=>definicoes[id]?.nome??catalogo[id]?.nome??id
