import {ns,catalogo,perfilLoja,fechar,preco,restricao,ranks,conferirCompra,itemLoja} from '../motor/loja.mjs'
const cfg=k=>game.settings.get(ns,k)
export function regrasLoja(c){
 const fixo=cfg('orcamento54')
 return perfilLoja(c,{fixo:typeof fixo==='number'?fixo:-1,rank:Number(cfg('rank54')||0),tessen:cfg('tessen54')||400,liberados:String(cfg('aval54')||'').split(',').map(s=>s.trim())})
}
export function prepararCompra(c){
 if(!c.carrinho)return
 const {ryo,inventario}=fechar(c.carrinho,regrasLoja(c))
 c.inicio={loja:1,ryo,inventario,notas:c.inicio?.notas??{}}
}
export function entregarCompra(d,c){
 if(!d.inicio.loja)return []
 const r=conferirCompra(d.inicio,regrasLoja(c))
 return Object.entries(r.inventario).map(([id,n])=>{
  const x=catalogo[id],i=itemLoja(x,n)
  const base=game.items.find(j=>j.system.sourceId===(x.base??id)&&j.type===i.type)
  if(base?.img)i.img=base.img
  if(base?.system.description&&!x.veneno)i.system.description+='<br>'+base.system.description
  return i
 })
}
const moeda=n=>n.toLocaleString('pt-BR')+' Ryo'
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
export function montarLoja(root,c){
 const p=regrasLoja(c),cesta=c.carrinho??={},lista=Object.values(catalogo)
 root.innerHTML=`<style>
 .mercado54{color:#192939;background:#f8f5ee;padding:12px;border-radius:9px;text-shadow:none;font:14px/1.4 sans-serif}
 .mercado54 .saldo54{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;background:#172c41;color:white;border-left:6px solid #ed842c;padding:12px;border-radius:6px}
 .mercado54 .grade54{display:grid;grid-template-columns:minmax(0,3fr) minmax(185px,2fr);gap:14px;margin-top:12px}
 .mercado54 .rol54{overflow:auto;max-height:345px}
 .mercado54 strong{color:#993e09}
 .mercado54 button,.mercado54 select,.mercado54 input{width:auto;min-width:0;color:#192939;background:white;text-shadow:none;box-shadow:none;border:1px solid #bcc6cb;border-radius:5px;cursor:pointer;padding:4px 8px;height:32px}
 .mercado54 button:disabled{opacity:.5}
 .mercado54 article{display:flex;gap:4px;align-items:center;border-bottom:1px solid #d4d4ce;padding:9px 3px}
 .mercado54 article div{flex:1;overflow-wrap:anywhere}
 .mercado54 small{display:block;font-size:12px;color:#455767}
 .mercado54 [role=alert]{color:#952306;font-weight:bold}
 .mercado54 .seta54{border:0;background:none;padding:2px 0;height:auto;color:#993e09;font-weight:600;font-size:13px}
 .mercado54 article small{white-space:pre-line}
 .mercado54 [data-add]{background:#ab4109;color:white}
 @media(max-width:650px){.mercado54 .grade54{grid-template-columns:1fr}}
 </style><div class="saldo54" aria-live="polite"></div><div role="alert"></div>
 <div class="grade54"><div><div style="display:flex;gap:4px;flex-wrap:wrap"><input type="search" aria-label="Pesquisar item" placeholder="Buscar equipamento" style="flex:1;min-width:100px"><select aria-label="Categoria"><option value="">Tudo</option></select><select aria-label="Ordenar"><option>Nome</option><option>Preço</option></select></div>
 <label style="display:flex;gap:8px;align-items:center;margin:8px 0;cursor:pointer"><input type="checkbox" style="appearance:auto;accent-color:#ab4109;width:18px;height:18px;padding:0;margin:0;flex:none"> Só os que posso comprar</label><div class="rol54"></div></div>
 <div><b>Minha mochila</b><div class="rol54"></div><button type="button">Esvaziar</button></div></div>`
 const [busca,so]=root.querySelectorAll('input'),[grupo,ordem]=root.querySelectorAll('select'),[produtos,sacola]=root.querySelectorAll('.rol54'),alerta=root.querySelector('[role=alert]')
 for(const g of new Set(lista.map(x=>x.grupo)))grupo.add(new Option(g,g))
 const ficha=x=>x.arma?'Velocidade '+x.arma.speed+' • Dano '+x.arma.damage+' • Movimento '+x.arma.movement:x.veneno?.efeito
 const abertas=new Set()
 const oficial=id=>{const t=game.items?.find?.(i=>i.system?.sourceId===id)?.system.description??'';return t.replace(/<br\s*\/?>|<\/p>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').trim()}
 function linha(pai,x,info,acoes,detalhes,onde){
  const row=document.createElement('article'),nome=document.createElement('div'),b=document.createElement('strong')
  b.textContent=x.nome;nome.append(b)
  row.title=x.id+' • '+x.fonte
  for(const txt of info.filter(Boolean)){const y=document.createElement('small');y.textContent=txt;nome.append(y)}
  const textos=(detalhes??[]).filter(Boolean)
  if(textos.length){
   // Setinha: abre e fecha a descrição do item
   const chave=onde+x.id,seta=document.createElement('button'),caixa=document.createElement('div');seta.type='button';seta.className='seta54'
   const pinta=()=>{const a=abertas.has(chave);seta.textContent=(a?'▾':'▸')+' Descrição';seta.setAttribute('aria-expanded',String(a));caixa.hidden=!a}
   seta.setAttribute('aria-label','Descrição de '+x.nome)
   for(const txt of textos){const y=document.createElement('small');y.textContent=txt;caixa.append(y)}
   seta.onclick=()=>{if(abertas.has(chave))abertas.delete(chave);else abertas.add(chave);pinta()}
   pinta();nome.append(seta,caixa)
  }
  row.append(nome)
  for(const [s,n,off] of acoes){
   const bt=document.createElement('button');bt.type='button';bt.textContent=s;bt.disabled=!!off
   bt.setAttribute('aria-label',s+' '+x.nome)
   if(n===1)bt.dataset.add=''
   bt.onclick=()=>{const k=(cesta[x.id]??0)+n;if(k>0)cesta[x.id]=k;else delete cesta[x.id];render()}
   row.append(bt)
  }
  pai.append(row)
 }
 function render(){
  let gasto=0;const itens=[]
  produtos.replaceChildren();sacola.replaceChildren();alerta.textContent=''
  for(const [id,n] of Object.entries(cesta)){
   const x=catalogo[id],sub=n*preco(x,p);gasto+=sub
   itens.push([x,n,sub])
  }
  const livreSaldo=p.orcamento-gasto
  for(const [x,n,sub] of itens)linha(sacola,x,[n+' × '+x.pacote+' '+x.unidade,moeda(sub),restricao(x,p)],[['−',-1],['+',1,restricao(x,p)||preco(x,p)>livreSaldo],['×',-n]],[ficha(x),x.uso,oficial(x.base??x.id)],'s')
  if(!sacola.children.length)sacola.textContent='Adicione itens pelo botão +.'
  try{prepararCompra(c)}catch(err){alerta.textContent=err.message}
  const saldo=p.orcamento-gasto
  root.querySelector('.saldo54').textContent=ranks[p.rank]+'   •   Inicial '+moeda(p.orcamento)+'   |   Gasto '+moeda(gasto)+'   |   Saldo '+moeda(saldo)
  lista.sort((a,b)=>ordem.selectedIndex?(preco(a,p)??Infinity)-(preco(b,p)??Infinity):a.nome.localeCompare(b.nome,'pt-BR'))
  for(const x of lista){
   if(grupo.value&&grupo.value!==x.grupo||!norm(x.nome).includes(norm(busca.value)))continue
   const v=preco(x,p),motivo=restricao(x,p)|| (v>saldo?'Saldo insuficiente':'')
   if(so.checked&&motivo)continue
   linha(produtos,x,[v===null?'Fora da loja':moeda(v)+' · '+x.pacote+' '+x.unidade+' · '+ranks[x.rank],cesta[x.id]?'Na mochila: '+cesta[x.id]*x.pacote:'',motivo],[['+',1,motivo]],[ficha(x),x.uso,oficial(x.base??x.id)],'p')
  }
  if(!produtos.children.length)produtos.textContent='Nenhum item com esse filtro.'
 }
 root.querySelector('button').onclick=()=>{for(const k of Object.keys(cesta))delete cesta[k];render()}
 busca.oninput=grupo.onchange=ordem.onchange=so.onchange=render
 render()
}
