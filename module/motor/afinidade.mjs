// Afinidade Elemental por elemento, lida da linha de requisitos do próprio jutsu.
// Livro básico p. 24: nos Jutsus Elementais ela é opcional e, cumprida, reduz 1 PJ.
// Expansão p. 39: onde a entrada a exige (Kekkei Genkai e fusões), é obrigatória e não dá desconto.
const semAcento=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const prefixo={earth_element:'terra',fire_element:'fogo',water_element:'agua',wind_element:'vento',lightning_element:'raio'}
export const ELEMENTOS=['agua','terra','raio','fogo','vento']
export const CHAVES=[...ELEMENTOS.map(e=>'af_'+e),'arco','hashirama','enxerto','obito','sapos','portoes','eterno']
// Toda chave sempre presente: o Foundry funde o novo no antigo, e a ausente deixaria valor velho.
export const registro=(cfg={})=>Object.fromEntries(CHAVES.map(k=>[k,k.startsWith('af_')?(cfg[k]??0):cfg[k]===true]))
export function afinidades(m){
 const pre=(m.system.prerequisites??[]).filter(p=>(p.traitId??p.id)==='afinidade_elemental')
 if(!pre.length)return null
 let lista=[...(m.system.notes??'').matchAll(/\((Terra|Fogo|Água|Vento|Raio|qualquer)\)\s*(•+)/gi)].map(x=>({elemento:semAcento(x[1]),min:x[2].length}))
 if(!lista.length){
  const e=Object.entries(prefixo).find(([k])=>m.system.sourceId.startsWith(k))?.[1]??'qualquer'
  lista=[{elemento:e,min:pre[0].minimumValue??pre[0].value??1}]
 }
 const opcional=lista.length===1&&lista[0].elemento!=='qualquer'&&!m.system.sourceId.startsWith('acesso_ao_')
 return {lista,opcional}
}
export const faltam=(af,cfg={})=>af.lista.filter(({elemento,min})=>(elemento==='qualquer'?Math.max(0,...ELEMENTOS.map(e=>cfg['af_'+e]??0)):cfg['af_'+elemento]??0)<min)
export const rotulo=({elemento,min})=>'Afinidade ('+({agua:'Água'}[elemento]??elemento[0].toUpperCase()+elemento.slice(1))+') '+min
const nomes={agua:'Água',terra:'Terra',raio:'Raio',fogo:'Fogo',vento:'Vento'}
export const NOMES=nomes
// "Fogo 3, Vento 2". Com um só elemento, vale o Antecedente, que pode ter subido na mesa.
export function textoAfinidade(cfg={},total=0){
 const tem=ELEMENTOS.filter(e=>cfg['af_'+e]>0)
 return tem.length===1?nomes[tem[0]]+' '+total:tem.map(e=>nomes[e]+' '+cfg['af_'+e]).join(', ')
}
