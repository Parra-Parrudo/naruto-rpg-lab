// A Regra do Um (Básico p. 9). Opção revisada: Street Fighter RPG 20 Anos, p. 13.
// Todas as rolagens do sistema contam os dados por aqui.
export const chaveRevisada='falhaCriticaRevisada'
export function revisada(){
 try{return globalThis.game?.settings?.get('naruto-rpg-lab',chaveRevisada)===true}catch{return false}
}
export function contar(dados,dificuldade=6,nova=revisada()){
 const brutos=dados.filter(x=>x>=dificuldade).length,uns=dados.filter(x=>x===1).length
 return {brutos,uns,anulados:Math.min(brutos,uns),sucessos:Math.max(0,brutos-uns),critica:uns>brutos&&!(nova&&brutos)}
}
// 3 sucessos − 2 anulados por dados 1 = 1
export const contaUm=(brutos,fora)=>brutos+(brutos===1?' sucesso':' sucessos')+' − '+fora+(fora===1?' anulado por dado 1':' anulados por dados 1')+' = '+(brutos-fora)
