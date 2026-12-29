import {catalogo} from './catalogo54.mjs'
export {catalogo}
export const ranks=['Genin','Chuunin','Jounin']
export const renda=[250,500,1200,3000,9000,50000]
export const ns='naruto-rpg-lab'
const inteiro=n=>Number.isSafeInteger(n)&&n>=0
export function perfilLoja(c,config={}){
 const nivel=k=>(c.bgs?.[k]??0)+(c.bonus.bgs?.[k]??0)
 const orcamento=inteiro(config.fixo)?config.fixo:renda[nivel('resources')]
 const rank=config.rank??0
 if(!inteiro(orcamento)||!inteiro(rank)||rank>2)throw Error('Revise Recursos e o rank inicial.')
 return {orcamento,rank,veneficio:(c.abils?.poisons??0)+(c.bonus.abils?.poisons??0),liberados:config.liberados??[],tessen:config.tessen??400}
}
export function restricao(x,p){
 if(x.preco===null)return x.motivo??'Não se vende. Exige história e autorização do Narrador.'
 if(x.rank>p.rank&&!p.liberados.includes(x.id))return 'Exige '+ranks[x.rank]
 if(x.minimo>p.veneficio)return 'Exige Venefício '+x.minimo
 return ''
}
export function preco(x,p){
 if(x.id!=='w_tessen')return x.preco
 if(!inteiro(p.tessen)||p.tessen<400||p.tessen>800)throw Error('Tessen custa de 400 a 800 Ryo.')
 return p.tessen
}
export function fechar(cesta,p){
 const inventario={},linhas=[]
 let gasto=0
 for(const [id,n] of Object.entries(cesta)){
  if(!Object.hasOwn(catalogo,id)||!inteiro(n)||!n)throw Error('Produto ou quantidade inválida.')
  const x=catalogo[id],erro=restricao(x,p)
  if(erro)throw Error(x.nome+' • '+erro)
  const subtotal=n*preco(x,p)
  gasto+=subtotal
  if(!inteiro(gasto)||!inteiro(n*x.pacote)||gasto>p.orcamento)throw Error('Saldo insuficiente. Revise a loja.')
  inventario[id]=n*x.pacote
  linhas.push({id,n,subtotal})
 }
 if(inventario.w_arco_e_flecha)inventario.eq_flechas_especiais=(inventario.eq_flechas_especiais??0)+12*inventario.w_arco_e_flecha
 return {inventario,linhas,gasto,ryo:p.orcamento-gasto}
}
export function conferirCompra(inicio,p){
 const unidades={...inicio.inventario}
 if(unidades.w_arco_e_flecha){
  unidades.eq_flechas_especiais-=12*unidades.w_arco_e_flecha
  if(unidades.eq_flechas_especiais===0)delete unidades.eq_flechas_especiais
 }
 const pacotes=Object.fromEntries(Object.entries(unidades).map(([id,n])=>[id,n/catalogo[id]?.pacote]))
 const r=fechar(pacotes,p)
 if(r.ryo!==inicio.ryo)throw Error('Saldo divergente. Confira o orçamento do mundo e os preços.')
 return r
}
export function itemLoja(x,n=x.pacote){
 const extra=x.veneno?x.veneno.via+' · Potência '+x.veneno.potencia+' · '+x.veneno.efeito:''
 const mat=x.material==='Thorium'?'Thorium • confira a redução de 1 Chakra para Armas Brancas ou Arremesso. Ajuste pelo chat.':x.material==='Ferro Negro'?'Ferro Negro • Velocidade já ajustada. Confira Absorção e metade do alcance, para cima.':''
 const descricao=[x.fonte,x.unidade,mat,x.uso,extra].filter(Boolean).join(' · ')+(x.arma&&['w_kunai','w_kunai_explosiva','w_fuuma_shuriken','w_lanca_naginata'].includes(x.base??x.id)?' Pode ser usada com a Técnica Arremesso.':'')
 return {name:x.nome,type:x.arma?'weapon':'equipment',system:{sourceId:x.id,quantity:n,description:descricao,...(x.arma?{...x.arma,isEquipped:false}:{})}}
}
