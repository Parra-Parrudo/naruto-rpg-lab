// O que aparece ao lado do nome da carta: arma equipada e alcance em hexágonos.
import {alcance551,perfis551} from './projeteis551.mjs'
import {perfis,alcance52} from './combate52.mjs'
import {tecnicas,alcance} from './vinculos.mjs'
import {getEffectiveTraitValue} from '../helpers/effect-helpers.mjs'
import {serveNaTecnica} from '../helpers/maneuver-calculator.mjs'
const tracos={'for[çc]a':'strength','destreza':'dexterity','vigor':'stamina','racioc[íi]nio':'wits','intelig[êe]ncia':'intelligence','percep[çc][ãa]o':'perception','focus':'focus','arremesso':'arremesso','esportes':'athletics','soco':'punch','chute':'kick'}
const um='(?:t[ée]cnica\\s+(?:de\\s+)?)?(?:'+Object.keys(tracos).join('|')+')\\b',soma=um+'(?:\\s*\\+\\s*(?:'+um+'|\\d+))*'
const achar=new RegExp('alcance(?:(?:\\s+d\\w+\\s[^.;:,]{1,30}?)?\\s+(?:[ée]\\s+)?igual\\s+(?:ao?|à)\\s+|\\s+de\\s+|:\\s*|\\s*\\()('+soma+')(?!\\s*\\)?\\s*(?:[×x÷/+]|hexágonos de altura))','i')
const chave=p=>Object.entries(tracos).find(([k])=>new RegExp('(^|\\s)'+k+'$','i').test(p))?.[1]
export function valores(ator){
 const v={}
 for(const k of ['strength','dexterity','stamina','wits','intelligence','perception','focus','arremesso','athletics','punch','kick']){
  const i=Array.from(ator.items).find(x=>x.system?.sourceId===k)
  v[k]=i?getEffectiveTraitValue(ator,k,Number(i.system.value)||0).value:0
 }
 return v
}
// Lê só fórmulas escritas por extenso ("alcance igual ao Raciocínio + Focus"). O que for diferente disso fica sem número.
export function alcanceDoTexto(texto,v){
 const m=achar.exec(texto??'');if(!m)return null
 return m[1].split('+').map(x=>x.trim()).reduce((n,p)=>n+(/^\d+$/.test(p)?Number(p):v[chave(p)]),0)
}
export function armasDa(ator,item){
 const k=(item?.system?.category??'').toLowerCase()
 if(!['arremesso','armas_brancas'].includes(k))return []
 return Array.from(ator.items).filter(i=>i.type==='weapon'&&i.system.isEquipped&&serveNaTecnica(i,k))
}
export function alcanceDa(ator,item,armas=armasDa(ator,item)){
 const id=item?.system?.sourceId??'',v=valores(ator)
 let n=null
 if(perfis551[id])n=alcance551(id,v,armas.length===1?armas[0].system.sourceId:'')
 else if(perfis[id])n=alcance52(perfis[id],v)
 else if(tecnicas[id])n=['sombra','corrente','insetos','lamina'].includes(tecnicas[id])&&tecnicas[id]!=='lamina'?alcance(tecnicas[id],v):null
 if(n===null&&!perfis551[id])n=alcanceDoTexto(item?.system?.ruleSummary,v)
 // Básico p. 75: o alcance dos projéteis de Arremesso é sempre Força + Arremesso. Ferro Negro: metade.
 if(n===null&&item?.system?.category==='arremesso'&&!(armas.length===1&&armas[0].system.sourceId==='w_arco_e_flecha')){
  n=v.strength+v.arremesso;if(armas.length===1&&/_ferro$/.test(armas[0].system.sourceId??''))n=Math.ceil(n/2)
 }
 return Number.isFinite(n)&&n>1?n:null
}
export function detalhes(ator,item){
 if(!ator||!item||item.type!=='specialManeuver')return {armas:'',alcance:null}
 const l=armasDa(ator,item)
 return {armas:l.map(x=>x.name).join(' ou '),alcance:alcanceDa(ator,item,l)}
}
