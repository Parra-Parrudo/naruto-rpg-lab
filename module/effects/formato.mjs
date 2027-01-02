// Foundry 14: as mudanças ficam em system.changes e o modo virou texto (type).
// Lê também o formato do 13, para fichas importadas. Grava só o do 14.
const MODOS={0:'custom',1:'multiply',2:'add',3:'downgrade',4:'upgrade',5:'override'}
export const tipoDe=x=>typeof x?.type==='string'&&x.type?x.type.replace(/^custom\.(\d)$/,(t,n)=>MODOS[n]??t):MODOS[x?.mode]??'add'
export const mudancas=e=>Array.from(e?.system?.changes??e?.changes??[]).map(x=>({key:x.key,value:x.value,type:tipoDe(x)}))
export const mudar=(key,value,type='add')=>({key,type,value:String(value)})
// Dados prontos para criar um efeito no 14
export function para14({changes,duration,icon,...d}){
 const r=Number(duration?.rounds),v=duration&&'value' in duration?{duration}:r>0?{duration:{value:r,units:'rounds'}}:{}
 return {...d,...(d.img||!icon?{}:{img:icon}),...v,system:{...(d.system??{}),changes:mudancas({system:d.system,changes})}}
}
const ns='naruto-rpg-lab'
// No 13, o efeito do item era copiado para a ficha. No 14, ele age de dentro do item: a cópia antiga contaria em dobro.
export function copiaAntiga(ator,e){
 const id=/\.Item\.([^.]+)$/.exec(e?.origin??'')?.[1]??/^Item\.([^.]+)$/.exec(e?.origin??'')?.[1]
 if(!id||e.parent&&e.parent!==ator||e.getFlag?.(ns,'isManual'))return null
 return Array.from(ator.items?.get?.(id)?.effects??[]).find(x=>x.transfer&&x.name===e.name)??null
}
export function efeitosDe(ator){
 const todos=Array.from(ator?.allApplicableEffects?.()??ator?.effects??[])
 return todos.filter(e=>!copiaAntiga(ator,e))
}
export const ligados=ator=>efeitosDe(ator).filter(e=>!e.disabled&&e.active!==false)
// Passa o estado da cópia antiga para o efeito do item e apaga a cópia. Repetir não muda nada.
export async function migrarCopias(ator){
 const pares=Array.from(ator?.effects??[]).map(e=>[e,copiaAntiga(ator,e)]).filter(x=>x[1])
 for(const [velho,item] of pares){
  const d={};if(item.disabled!==velho.disabled)d.disabled=velho.disabled
  if(JSON.stringify(mudancas(item))!==JSON.stringify(mudancas(velho)))d['system.changes']=mudancas(velho)
  if(Object.keys(d).length)await item.update(d)
 }
 if(pares.length)await ator.deleteEmbeddedDocuments('ActiveEffect',pares.map(x=>x[0].id))
 return pares.length
}
