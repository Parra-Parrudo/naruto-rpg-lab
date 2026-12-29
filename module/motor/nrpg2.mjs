import {regras,carta,maiorPortao} from './motor.mjs'
export const elementos=['agua','terra','raio','fogo','vento']
export const grupos={attrs:'attributes',abils:'abilities',techs:'techniques',bgs:'backgrounds'}
const extras=['chakra','willpower','health','tempHonor','tempGlory']
const perfil=['name','concept','vila','time','cla','nindo']
export function exigir(ok,msg){if(!ok)throw Error(msg)}
function campos(obj,keys,nome){
 exigir(obj&&Object.getPrototypeOf(obj)===Object.prototype&&Object.keys(obj).length===keys.length&&keys.every(k=>Object.hasOwn(obj,k)),'Campos inválidos em '+nome)
}
function validarFaixa(n,max){exigir(Number.isSafeInteger(n)&&n>=0&&n<=max,'Valor fora da faixa 0–'+max)}
export function ler(txt){
 exigir(typeof txt==='string'&&txt.length<500000,'Envie uma ficha JSON por vez')
 const d=JSON.parse(txt)
 campos(d,['formato','versao','id','perfil','estilo','afinidades','aquisicoes','inicio'],'NRPG2')
 exigir(d.formato==='NRPG2'&&d.versao===1&&typeof d.id==='string'&&/^[a-zA-Z0-9_-]{12,64}$/.test(d.id),'Versão ou identidade inválida')
 campos(d.perfil,perfil,'perfil')
 for(const v of Object.values(d.perfil))exigir(typeof v==='string'&&v.length<=240&&!/[<>\x00-\x1f]/.test(v),'Texto inválido')
 exigir(d.perfil.name.trim().length>0&&typeof d.estilo==='string','Nome ou estilo inválido')
 campos(d.afinidades,elementos,'afinidades')
 Object.values(d.afinidades).forEach(n=>validarFaixa(n,5))
 campos(d.inicio,['ryo','inventario','notas',...(d.inicio?.loja===1?['loja']:[])],'dados iniciais')
 validarFaixa(d.inicio.ryo,Number.MAX_SAFE_INTEGER)
 for(const [tipo,lista] of Object.entries({notas:d.inicio.notas,inventario:d.inicio.inventario})){
  exigir(lista&&Object.getPrototypeOf(lista)===Object.prototype,'Formato de '+tipo)
  for(const [k,v] of Object.entries(lista)){
   exigir(/^[a-z0-9_-]+$/i.test(k)&&!Object.hasOwn(Object.prototype,k)&&k!=='prototype','ID inválido')
   if(tipo==='notas')exigir(typeof v==='string'&&v.length<=500&&!/[<>]/.test(v),'Nota inválida')
   else exigir(Number.isSafeInteger(v)&&v>0,'Quantidade inválida')
  }
 }
 const a=d.aquisicoes, pools=Object.keys(grupos)
 campos(a,['prio','renown','jutsus','bonus',...pools],'aquisições')
 campos(a.bonus,[...pools,'jutsus',...extras],'bônus')
 campos(a.renown,['honor','glory'],'renome')
 Object.values(a.renown).forEach(n=>validarFaixa(n,3))
 for(const k of extras)validarFaixa(a.bonus[k],15)
 campos(a.prio,['attrs','abils'],'prioridades')
 for(const [g,keys] of [['attrs',['physical','mental','social']],['abils',['talents','skills','knowledge']]]){
  campos(a.prio[g],keys,g)
  exigir(Object.values(a.prio[g]).every(v=>typeof v==='string')&&Object.values(a.prio[g]).sort().join()==='primary,secondary,tertiary','Prioridades inválidas')
 }
 for(const bloco of [a,a.bonus]){
  exigir(Array.isArray(bloco.jutsus)&&bloco.jutsus.length<=30&&bloco.jutsus.every(k=>typeof k==='string'&&/^[a-z0-9_-]+$/i.test(k)),'Lista de jutsus inválida')
  for(const g of pools){
   const dic=bloco[g]
   exigir(dic&&Object.getPrototypeOf(dic)===Object.prototype,'Grupo inválido')
   for(const [k,n] of Object.entries(dic)){
    exigir(/^[a-z0-9_-]+$/i.test(k)&&!Object.hasOwn(Object.prototype,k)&&k!=='prototype','ID inválido')
    validarFaixa(n,k==='afinidade_elemental'?25:5)
   }
  }
 }
 const ids=[...a.jutsus,...a.bonus.jutsus]
 exigir(new Set(ids).size===ids.length,'Jutsu repetido')
 maiorPortao(ids)
 return d
}
export function ficha(s,id){
 const a={prio:s.prio,renown:s.renown,jutsus:s.jutsus,bonus:s.bonus}
 for(const g of Object.keys(grupos))a[g]=s[g]
 const afinidades=Object.fromEntries(elementos.map(k=>[k,s.lab2A?.['af_'+k]??0]))
 return ler(JSON.stringify({formato:'NRPG2',versao:1,id,perfil:s.profile,estilo:s.styleId,afinidades,aquisicoes:a,inicio:s.inicio??{ryo:0,inventario:{},notas:{}}}))
}
export function estado(d,aval={}){
 const cfg=Object.fromEntries(elementos.map(k=>['af_'+k,d.afinidades[k]]))
 for(const k of ['arco','hashirama','enxerto','obito','sapos','portoes','eterno'])if(aval[k]===true)cfg[k]=true
 return {...structuredClone(d.aquisicoes),inicio:d.inicio,profile:{...d.perfil},styleId:d.estilo,lab2A:cfg}
}
export function validarCriador(app){
 const s=app.cg
 exigir(app.ready&&app._bySource(app.styles,s.styleId),'Estilo ou conteúdo oficial ausente')
 for(const [g,list] of Object.entries(grupos)){
  for(const id of new Set([...Object.keys(s[g]),...Object.keys(s.bonus[g])])){
   const m=app._bySource(app[list],id)
   exigir(m&&app._base(g,id)<=app._capBase(g,id)&&app._total(g,id)<=app._capTotal(g,id),'Característica ausente ou acima do limite: '+id)
   if(s.prio[g])exigir(Object.hasOwn(s.prio[g],m.system.category),'Categoria inválida: '+id)
  }
 }
 const falta=app._faltaCla()
 exigir(!falta.length,'O clã '+s.profile.cla+' exige: '+falta.join(', '))
 const pontos=elementos.reduce((n,k)=>n+(s.lab2A?.['af_'+k]??0),0)
 exigir(pontos===app._total('bgs','afinidade_elemental'),'Distribua exatamente os pontos comprados de Afinidade entre os elementos')
 const ids=[...s.jutsus,...s.bonus.jutsus]
 for(const id of ids){
  const m=app._bySource(app.maneuvers,id)
  exigir(m,'Jutsu desconhecido: '+id)
  const faltas=app._checkPrereqs(m)
  exigir(!faltas.length,id+' • '+faltas.join(', '))
  const preco=app._jutsuCost(id)
  exigir(Number.isInteger(preco)&&preco>0,'Compra indisponível: '+id)
 }
 const c=app.calc()
 exigir(Object.values(c.cat).every(b=>b.used<=b.limit)&&c.renownSpent<=3&&c.bonusLeft>=0&&c.jutsu.over===0,'Orçamento excedido')
 validarFaixa(app._finalChakra(),20);validarFaixa(app._finalHealth(),20);validarFaixa(app._finalWillpower(),10)
 return c
}
export function cartaDoPersonagem(id,s,v){
 exigir(Array.isArray(s.jutsus)&&s.jutsus.includes(id),'Técnica não adquirida')
 if(regras[id]?.nivel)exigir(maiorPortao(s.jutsus).includes(id),'Selecione o maior nível adquirido')
 return carta(id,s,v)
}
export function baixar(nome,obj){
 const url=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
