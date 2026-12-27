import {regras,basicas} from './catalogo.mjs';
export {regras};
export function pendencias(r,s){
 if(r.e)return r.e.flatMap(k=>pendencias(k,s));
 if(r.ou){const a=r.ou.map(k=>pendencias(k,s));return a.some(x=>!x.length)?[]:[a.map(x=>x.join(' + ')).join(' ou ')]}
 const k=r.campo, v=k.startsWith('jutsu.')?Number((s.jutsus||[]).includes(k.slice(6))):k.startsWith('aval.')?Number(s.aval?.[k.slice(5)]===true):s[k];
 return (r.igual!==undefined?v===r.igual:Number.isInteger(v)&&v>=r.min)?[]:[k+' '+(r.igual??r.min)]
}
export function avaliar(r,s){
 origem(r);const p=r.preco,falta=pendencias(r.req,s);
 let custo=p.cla?(p.cla===s.cla?p.valor:null):(p[s.estilo]??p.outros??null);
 if(r.opcional && !pendencias(r.opcional,s).length && custo>1)custo--;
 if(s.criacao===true)falta.push(...limites(s));
 if(!Number.isInteger(custo)||custo<1)falta.push('Sem preço disponível');
 if(r.gm&&s.liberado!==true)falta.push('Liberação do Narrador');
 return {custo,falta,ok:!falta.length}
}
export function impactoVento(abs,vento,forma=0,escudo=0){
 if(![abs,forma,escudo].every(x=>Number.isInteger(x)&&x>=0)||escudo>7||forma+escudo>abs||forma&&escudo)throw Error('Parcelas de Absorção inválidas');
 return escudo?abs-1:Math.max(forma,abs-(vento===true?2:0))
}
export function resolver(r,v){
 let {chi,fv}=r, dano=r.dano, desgaste=0;
 if(r.lancas){if(![1,2,3].includes(v.alvos))throw Error('Alvos');dano=r.lancas[v.alvos-1];if(v.impactos===0)chi=0}
 if(r.fases){
  if(v.fase==='incendiar'){
   if(!Number.isInteger(v.criada)||v.criada<1||v.turno!==v.criada+1||v.ativa!==true)throw Error('Nuvem indisponível');
   chi=0;dano=r.ignicao.dano
  }else if(v.fase!=='criar')throw Error('Fase')
 }
 if(r.desgaste){
  if(v.modo==='integral' && (!Number.isInteger(v.focus)||v.focus<7))throw Error('Focus 7 obrigatório');
  if(['integral','auto'].includes(v.modo)&&typeof v.ida!=='boolean')throw Error('Indique ida ou retorno');
  if(v.liberado!==true||!['esquerdo','direito'].includes(v.olho))throw Error('Kamui bloqueado');
  const esq=['defesa','parcial','integral'],dir=['contato','auto','intangibilidade','manter','armas','busca'];
  if(![...(v.olho==='esquerdo'?esq:dir),'interferencia'].includes(v.modo))throw Error('Olho incompatível');
  if(v.modo==='manter'){if(v.ativa!==true)throw Error('Intangibilidade inativa');chi=r.manutencaoIntangibilidade;fv=0}
  else if(v.eterno!==true)desgaste=(v.modo==='contato'||(['integral','auto'].includes(v.modo)&&v.ida))?2:1;
  if(v.modo==='parcial')dano=7
  if(['defesa','interferencia'].includes(v.modo)&&v.postura===true){chi=0;fv=0;desgaste=0}
 }
 if(r.presenca&&v.manter){if(v.ativa!==true)throw Error('Sem invocação');chi=r.manutencao;fv=0}
 if(r.nivel)fv=abrirPortoes(v.de,v.ate,r.nivel).fv
 if(![v.chi,v.fv].every(x=>Number.isInteger(x)&&x>=0)||chi>v.chi||fv>v.fv)throw Error('Saldo insuficiente');
 return {chi:v.chi-chi,fv:v.fv-fv,dano,desgaste}
}
export function maiorPortao(ids){
 const ord=k=>k==='hachimon_tonkou'?1:/^hachimon_tonkou_[2-8]$/.test(k)?Number(k.slice(-1)):0
 const grau=Math.max(0,...ids.map(ord))
 if(grau&&new Set(ids.map(ord).filter(Boolean)).size!==grau)throw Error('Progressão de Portões incompleta')
 return ids.filter(k=>!ord(k)||ord(k)===grau)
}
export function abrirPortoes(de,ate,aprendido){
 if(![de,ate,aprendido].every(Number.isInteger)||de<0||de>=ate||ate>aprendido||aprendido>8)throw Error('Progressão inválida')
 return {contusao:Math.max(0,Math.min(3,ate)-de),recupera:de<2&&ate>=2?1:0,agravado:Math.max(0,Math.min(7,ate)-Math.max(3,de)),fv:ate===8?1:0}
}

export const tetoCriacao=5
const chaves=['strength','dexterity','stamina','charisma','manipulation','appearance','perception','intelligence','wits','punch','kick','block','grab','focus','athletics','arremesso','armas_brancas']
export function limites(s){
 return [...Object.entries(s.atributos??{}),...Object.entries(s.habilidades??{}),...Object.entries(s.tecnicas??{}),...chaves.filter(k=>k in s).map(k=>[k,s[k]])]
 .filter(([,n])=>!Number.isInteger(n)||n<0||n>tetoCriacao).map(([k])=>k+' fora do limite de criação')
}
function natural(n,k){if(!Number.isSafeInteger(n)||n<0)throw Error('Valor inválido: '+k);return n}
export function origem(r){
 const o=r?.origemDano
 if(o?.tipo==='piloto'&&o.ref===r.id&&Object.hasOwn(regras,o.ref))return origem(regras[o.ref])
 if(!o||!['soma','dados','pontos','narrador','nenhum','escolha','basica','variante'].includes(o.tipo))throw Error('Origem do dano obrigatória')
 if(o.tipo==='soma'&&(!o.atributo||!o.tecnica||!Number.isInteger(o.mod)))throw Error('Soma incompleta')
 return o
}
for(const r of Object.values(regras))origem(r)
export const cartasDisponiveis=ids=>maiorPortao(ids).filter(id=>!regras[id]?.passiva)
export function comprar(id,s){
 if(!Object.hasOwn(regras,id))throw Error('Compra fora do piloto')
 return avaliar(regras[id],s)
}
export function carta(id,s,v={}){
 const r=regras[id],o=origem(r)
 if(s.criacao===true&&limites(s).length)throw Error('Limite de criação')
 if(r.passiva)throw Error('Passiva sem carta')
 const n=k=>natural(s[k],k)
 const uso={...v,chi:n('chi'),fv:n('fv'),focus:s.focus,liberado:s.liberado,eterno:s.eterno}
 if(r.desgaste&&n('focus')<6)throw Error('Kamui exige Focus 6')
 if(r.fases&&v.fase==='incendiar'&&(n('focus')<4||n('af_fogo')<3||v.dizzy))throw Error('Requisitos da ignição')
 const saldo=resolver(r,uso)
 let vel=r.vel,base=r.nivel||r.alternativas?'dexterity':'wits',mov=r.mov,fixo=null
 let atributo=o.atributo,tecnica=o.tecnica,mult=1,mod=saldo.dano,extra={},manual=false
 if(r.alternativas){
  tecnica=v.tecnica
  if(!tecnica)tecnica=(s.punch??0)>=3?'punch':'kick'
  if(!o.tecnicas.includes(tecnica)||n(tecnica)<3)throw Error('Golpe inválido')
 }
 if(r.usaBasica){
  if(!Object.hasOwn(basicas,v.basica))throw Error('Escolha uma manobra básica')
  ;[tecnica,vel,mod,mov]=basicas[v.basica]
  if(!n(tecnica))throw Error('Técnica básica ausente')
  base='dexterity';mult=o.multiplicador;extra.alcanceExtra=Math.ceil(n('focus')/2);manual=true
 }
 if(r.lancas){
  extra.declarados=v.alvos
  extra.impactos=natural(v.impactos??v.alvos,'impactos')
  if(extra.impactos>v.alvos)throw Error('Impactos acima dos declarados')
  if(!extra.impactos){saldo.chi=s.chi;mod=null}
 }
 if(r.nivel)extra.abertura=abrirPortoes(v.de,v.ate,r.nivel)
 if(r.desgaste){
  const modo=v.modo
  base=['intangibilidade','interferencia','manter'].includes(modo)?'dexterity':'wits'
  vel=base==='dexterity'||modo==='defesa'?0:modo==='contato'?-1:['integral','busca'].includes(modo)&&v.resistente?-3:-2
  if(modo==='contato')fixo=1
  if(['intangibilidade','manter'].includes(modo))mov=0
  if(modo==='armas')mod=Number.isInteger(v.arma)?v.arma:null
  manual=true;extra.modo=modo
 }
 if(r.presenca){manual=true;extra.presenca=r.presenca}
 const abs=natural(v.abs??0,'abs')
 const reduzida=r.vento?impactoVento(abs,(s.jutsus??[]).includes('elemento_natural_fuuton_vento_cortante'),v.forma,v.escudo):Math.max(0,abs-(r.ignora??0))
 const bruto=mod===null?null:n(atributo)+n(tecnica)*mult+mod
 return {id,velocidade:n(base)+vel,movimento:fixo??(mov===null?0:Math.max(0,n('athletics')+mov)),
  custo:{chi:s.chi-saldo.chi,fv:s.fv-saldo.fv},desgaste:saldo.desgaste,
  bruto,abs:reduzida,dados:bruto===null?null:Math.max(1,bruto-reduzida),
  origem:bruto===null?null:{atributo,tecnica,mult,mod},manual,...extra}
}
