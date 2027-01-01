// Básico pp. 54, 56, 75, 78, 107. Perfis de uma só trajetória.
export const perfis551=Object.freeze({
 chakra_ball_tama_no_chakra:'chakra',
 cutting_slash_sessaku_kiri_tsukeru:'chakra',
 arremesso_basico:'fisico'
})
export function alcance551(id,a,arma=''){
 if(!Object.hasOwn(perfis551,id))return null
 const fisico=perfis551[id]==='fisico'
 if(fisico&&arma==='w_arco_e_flecha')return null // resolução específica do arco, p. 104
 const n=fisico?a.strength+a.arremesso:a.wits+a.focus
 if(!Number.isSafeInteger(n)||n<0)throw Error('Revise as características do atacante.')
 return fisico&&arma.endsWith('_ferro')?Math.ceil(n/2):n
}
export function conferirTrajeto({dist,max,livre}){
 if(!Number.isSafeInteger(max)||max<0)return 'Confira o alcance específico da arma.'
 if(!Number.isSafeInteger(dist)||dist<0)return 'Informe a distância em hexágonos.'
 if(dist>max)return 'Alvo a '+dist+' hex. Alcance máximo de '+max+' hex.'
 return livre===true?'':'Confirme a linha de visão sem obstáculos.'
}
export function conferirSalto({declaracao,turno,id,alvo,velocidade,ataque}){
 if(!declaracao||declaracao.id!==id||declaracao.turno!==turno||declaracao.alvo!==alvo)return 'O projétil precisa ter sido declarado contra você.'
 if(!Number.isFinite(velocidade)||!Number.isFinite(ataque)||velocidade<=ataque)return 'O salto precisa ser mais rápido que o projétil.'
 return ''
}
