import {pendencias} from './motor.mjs'
import {aquisicao} from './dados50.mjs'
export const regra50=id=>Object.hasOwn(aquisicao,id)?aquisicao[id]:null
export function visivel50(id){
 const r=regra50(id)
 return !r?.consulta && !r?.alias
}
// A autorização pertence ao item oficial do mundo. O NRPG2 não fornece esse dado.
export function compra50(id,s){
 const r=regra50(id)
 if (!r) return null
 if(!visivel50(id))return {ok:false,custo:null,falta:[r.alias?'Usar a técnica de referência':r.motivo||'Sem compra independente']}
 const falta=pendencias(r.req,s)
 if(r.gm && s.liberado!==true)falta.push('Autorização do Narrador')
 let custo=r.estilos[s.estilo]??r.outros
 const descontoCla=r.clas[s.cla]
 if(Number.isInteger(descontoCla)&&s.cla_notavel>=3)custo=Math.min(custo??Infinity,descontoCla)
 if(!Number.isInteger(custo)||custo<1){
   custo=null
   falta.push('Preço exclusivo de '+[...Object.keys(r.estilos),...Object.keys(r.clas)].join(' ou '))
 }
 if(custo>1&&r.opcional&&!pendencias(r.opcional,s).length)custo--
 return {ok:!falta.length,falta,custo}
}
