// Regras de jogo da Expansão, pp. 84–91. Só o excedente avança.
import {catalogo} from './loja.mjs'
export const definicoes=Object.fromEntries(Object.values(catalogo).filter(x=>x.veneno).map(x=>[x.veneno.id,{...x.veneno,nome:x.nome.split(' · ')[0]}]))
export const grave=(d,s)=>d.basico?s.preso:s.veneno>=d.limiar
export function expor(lista,id,{apos,via}={}){
 const d=definicoes[id]
 if(!Object.hasOwn(definicoes,id))throw Error('Veneno desconhecido.')
 const out=structuredClone(lista),e=out.find(x=>x.id===id)
 if(!e)out.push({id,vitima:0,veneno:0,vitorias:0,preso:false,ultima:'',...(apos?{apos}:{}),...(via?{via}:{})})
 else if(!d.basico)e.veneno++
 return out
}
export function etapa(s,a,b,turno){
 const d=definicoes[s.id]
 if(s.ultima===turno)throw Error('Verificação já realizada neste turno.')
 if(![a,b].every(v=>Number.isSafeInteger(v)&&v>=0))throw Error('Sucessos inválidos.')
 const x={...s,ultima:turno}
 if(d.basico){x.vitima+=a;x.preso=!a}
 else{
  if(d.expulsao)x.vitima+=Math.max(0,a-b)
  x.veneno+=Math.max(0,b-a)
  if(b>a){x.vitorias++;delete x.acordado}
 }
 return {x,expulso:!!d.expulsao&&x.vitima>=d.expulsao,grave:grave(d,x),venceu:!d.basico&&b>a}
}
// O que impede de agir: preso pelo veneno do livro base, paralisia, sono ou colapso
export function impedimento(lista){
 for(const s of lista){
  const d=definicoes[s.id]
  if(!d||!grave(d,s)||s.acordado)continue
  if(d.basico||d.tipo==='Paralisante'||d.tipo==='Soporífero'||d.tipo==='Letal-temporizado')return d.nome
 }
 return null
}
// Penalidades numéricas que o sistema aplica sozinho, pelo ícone de Envenenado
export function penalidades(lista,forca=99){
 const r={velocidade:0,dados:0,forca:0,destreza:0}
 for(const s of lista){
  const d=definicoes[s.id]
  if(!d)continue
  if(d.tipo==='Paralisante'||s.id.endsWith('escorpiao_vermelho'))r.velocidade-=s.vitorias
  if(d.tipo==='Soporífero')r.dados-=s.vitorias
  if(s.id==='ven_morte_rubra'&&s.vitorias)r.dados-=3
  if(!grave(d,s))continue
  if(s.id==='ven_letargico')r.dados-=2
  if(s.id==='ven_debilitante_superior')r.dados-=3
  if(s.id==='ven_enfraquecedor')r.forca=-Math.max(0,Math.min(2,forca-1))
  if(s.id==='ven_po_de_coceira')r.destreza-=1
 }
 return r
}
export function resumo(s){
 const d=definicoes[s.id]
 const sintomas=[]
 if(s.vitorias){
  if(d.tipo==='Paralisante'||s.id.endsWith('escorpiao_vermelho'))sintomas.push('Velocidade −'+s.vitorias)
  if(d.tipo==='Soporífero')sintomas.push('−'+s.vitorias+' dados, exceto resistência')
 }
 if(grave(d,s))sintomas.push(d.efeito)
 return d.nome+' • '+(d.expulsao?'expulsão '+s.vitima+'/'+d.expulsao:'sem expulsão')+(d.basico?'':' • veneno '+s.veneno+'/'+d.limiar)+(sintomas.length?' • '+sintomas.join(' • '):'')
}
