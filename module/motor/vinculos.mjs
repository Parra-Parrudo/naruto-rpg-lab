// Livro Básico pp. 8–10, 56, 62, 85–88, 91, 96. Expansão, p. 22.
import {perfis,agarra} from './combate52.mjs'
export const tecnicas={
 ...Object.fromEntries(Object.entries(perfis).filter(([,x])=>x.tipo).map(([id,x])=>[id,x.tipo])),
 shadow_imitation_technique_kage_mane_no_jutsu:'sombra',
 uzumaki_sealing_chain_uzumaki_fuuin_kusari:'corrente',
 kikkais_chakra_feast_technique_kikkai_chakra_kyouen_no_jutsu:'insetos'
}
export const nomes={lamina:'Kagemane Shuriken',agarre:'Apresamento',mao:'Shadow Hand',diamante:'Correntes Adamantinas',sombra:'Kage Mane',corrente:'Corrente Uzumaki',insetos:'Banquete de Chakra'}
export const escapeId='escape_technique_nawanuke_no_jutsu'
// Chakra para continuar prendendo em cada turno novo
export const sustento={sombra:0,corrente:1,insetos:1,mao:0,agarre:0,diamante:1}
export function exigir(ok,msg){if(!ok) throw Error(msg)}
export function teste(dados,dificuldade=6){
 exigir(Array.isArray(dados)&&dados.every(x=>Number.isInteger(x)&&x>=1&&x<=10)&&Number.isInteger(dificuldade)&&dificuldade>=2&&dificuldade<=10,'Teste inválido')
 const saldo=dados.filter(x=>x>=dificuldade).length-dados.filter(x=>x===1).length
 return {dados,dificuldade,sucessos:Math.max(0,saldo),critica:saldo<0}
}
export function disputa(a,b){return {vence:a.sucessos>b.sucessos,empate:a.sucessos===b.sucessos}}
export function alcance(tipo,a,extra=0){
 return a.focus+(tipo==='sombra'?extra:tipo==='corrente'?a.intelligence:a.wits)
}
export function fuga(tipo,a,b,extra=false){
 return [ (tipo==='insetos'?b.dexterity:b.strength)+Number(extra),agarra(tipo)?a.strength:['sombra','lamina'].includes(tipo)?a.intelligence:a.focus ]
}
export function banquete(s,b){
 // Um sucesso de dano simples tira Saúde. A partir do segundo, drena Chakra.
 const saude=Math.min(b.health,Number(s>0)),chakra=Math.min(b.chi,Math.max(0,s-1))
 return {saude,chakra,atordoado:chakra>b.stamina,debater:Math.max(0,b.athletics-3)}
}
export function inicial(){return {elos:[],atordoados:[],usos:[],fim:0}}
// Livre: o ninja prende e ainda age com outra carta (Kage Mane, p. 96)
export const livre=e=>e.livre??e.tipo==='sombra'
const ativo=(e,r)=>e.mantido===r&&e.ate>=r
export function bloqueio(s,id,r){
 if(s.quedas?.some(e=>e.id===id&&e.perde&&e.turno===r))return 'Derrubado'
 if(s.atordoados.some(e=>e.id===id&&e.turno===r))return 'Atordoado'
 const e=s.elos.find(x=>x.alvo===id&&ativo(x,r))
 return e?nomes[e.tipo]:null
}
// Vínculos que vieram do turno passado e ainda esperam "continuar" ou "soltar"
export const indecisos=(s,r)=>s.elos.filter(e=>e.mantido<r&&e.ate>=r)
export function obrigatoria(s,id,r){
 return s.elos.find(e=>e.dono===id&&!livre(e)&&ativo(e,r)&&e.inicio<r)
}
export function criar(s,e,r,focus){
 exigir(focus>0&&Number.isSafeInteger(focus),'Focus insuficiente')
 exigir(e.dono!==e.alvo&&!s.elos.some(x=>x.alvo===e.alvo&&x.dono===e.dono&&x.tipo===e.tipo),'Esse alvo já está preso por esta técnica.')
 s.elos.push({...e,inicio:r,ate:r+focus-1,mantido:r,fugiuEm:0})
}
export function retirar(s,e){s.elos=s.elos.filter(v=>v!==e)}
// Quem está preso ou atordoado não repete a carta: o vínculo que depende dela cai (p. 88)
export function cair(s,r){
 const caidos=[]
 for(let e;e=s.elos.find(x=>!livre(x)&&bloqueio(s,x.dono,r)&&(x.inicio<r||s.atordoados.some(t=>t.id===x.dono&&t.turno===r)));){retirar(s,e);caidos.push(e)}
 return caidos
}
export function proxima(s,r){
 s.elos=s.elos.filter(e=>e.ate>=r&&!(e.tipo==='lamina'&&s.atordoados.some(x=>x.id===e.dono&&x.turno===r)))
 for(const e of s.elos)if(e.tipo==='lamina')e.mantido=r
 s.atordoados=s.atordoados.filter(x=>x.turno>=r)
 s.quedas=(s.quedas??[]).filter(x=>!x.perde&&(!x.consumida))
 s.usos=[];s.fim=0
}
