// O que cada consumível faz quando vira a carta do turno. Básico pp. 102–104; Expansão pp. 78–91.
import {catalogo} from './catalogo54.mjs'
const arremessar={jeito:'Arremessar Item',alvo:'area'},usar={jeito:'Usar Item',alvo:'proprio'}
const fixos={
 eq_bomba_de_fumaca_kemuridama:[{k:'fumaca',rotulo:'Arremessar',texto:'Cega quem está no hexágono do impacto e nos 6 vizinhos por 2 turnos.',...arremessar}],
 missao_sonora:[{k:'sonora',rotulo:'Arremessar',texto:'Impacto e 6 vizinhos: Vigor, dificuldade 7. Quem falha fica surdo até o fim do próximo turno.',...arremessar}],
 missao_marcacao:[{k:'marcacao',rotulo:'Arremessar',texto:'Impacto e 6 vizinhos: Destreza + Esportes, dificuldade 7. Quem falha fica marcado com tinta e odor.',...arremessar}],
 missao_rede:[{k:'rede',rotulo:'Arremessar',texto:'Destreza + Arremesso contra Destreza + Esportes. Se vencer, o alvo fica preso na rede.',jeito:'Arremessar Item',alvo:'um',alcance:3}],
 eq_tarjas_bomba_kibaku_fuuda:[{k:'tarja',dados:10,rotulo:'Explodir',texto:'10 dados de dano no hexágono e nos 6 vizinhos. Cada Chakra soma 2 dados, até +8.',...arremessar}],
 eq_tarjas_bomba_kibaku_fuuda_grande:[{k:'tarja',dados:15,rotulo:'Explodir',texto:'15 dados de dano no hexágono e nos 18 em volta. Cada Chakra soma 2 dados, até +8.',...arremessar}],
 eq_tarjas_bomba_kibaku_fuuda_armadilha:[{k:'texto',rotulo:'Colar como armadilha',texto:'Cole a tarja numa superfície. Ela explode com Kai ou se for removida: 10 dados no hexágono e nos 6 vizinhos.',...usar}],
 eq_makibishi:[{k:'makibishi',dados:4,vazio:true,rotulo:'Espalhar',texto:'Cobre 5 × 5 hexágonos. Quem corre ou luta na área sofre 4 dados de dano. Marque quem já está nela.',...arremessar,alcance:1}],
 eq_pilulas_de_soldado:[{k:'soldado',rotulo:'Ingerir',texto:'+5 de Chakra e +1 em Força, Destreza e Vigor, por 3 turnos para cada ponto de Vigor.',...usar}],
 eq_pilulas_de_comida:[{k:'texto',rotulo:'Ingerir',texto:'Seis dias sem fome nem sede. Depois, o ninja sofre 8 − Vigor de dano, curado com descanso e comida.',...usar}],
 eq_antidoto_generico:[{k:'antidoto',rotulo:'Beber ou dar a um aliado',texto:'+2 dados para resistir a venenos por 1 hora. Não funciona contra os lendários.',jeito:'Usar Item',alvo:'aliado'}],
 eq_antidoto_especifico:[{k:'especifico',rotulo:'Beber ou dar a um aliado',texto:'Encerra o veneno para o qual foi feito e dá imunidade a ele por 10 turnos.',jeito:'Usar Item',alvo:'aliado'}],
 missao_sinalizador:[{k:'texto',rotulo:'Disparar',texto:'Brilha por 1 minuto: 5 km à noite, 1 km de dia. Revela de onde subiu.',...usar}],
 missao_tampoes:[{k:'tampoes',fica:true,rotulo:'Colocar',texto:'Imune à Bomba Sonora. Não ouve avisos nem comunicadores.',...usar}],
 missao_lampiao:[{k:'texto',fica:true,rotulo:'Acender',texto:'Ilumina 3 hexágonos ao redor de quem carrega.',...usar}]
}
export function usosDe(id){
 if(Object.hasOwn(fixos,id))return fixos[id]
 const v=Object.hasOwn(catalogo,id)?catalogo[id].veneno:null
 if(!v)return []
 const qualquer=/Qualquer/.test(v.via),l=[]
 if(qualquer||/Ferimento|Corrente/.test(v.via))l.push({k:'arma',rotulo:'Aplicar em uma arma',texto:'Vale por 3 acertos que causem dano, ou até o fim do combate.',jeito:'Usar Item',alvo:'arma'})
 if(qualquer||/Toque/.test(v.via))l.push({k:'toque',rotulo:'Encostar no alvo',texto:'Destreza + Esportes contra Destreza + Esportes. Se vencer, o veneno toca a pele e age 3 turnos depois.',jeito:'Usar Item',alvo:'um',alcance:1})
 if(qualquer||/Inalação/.test(v.via))l.push({k:'gas',rotulo:'Arremessar como gás',texto:'Atinge quem respira no hexágono do impacto e nos 6 vizinhos, inclusive aliados.'+(v.basico?'':' Age 4 turnos depois.'),...arremessar})
 if(qualquer||/Ingestão/.test(v.via))l.push({k:'ingestao',narrador:true,rotulo:'O alvo comeu ou bebeu o veneno',texto:'Só o Narrador escolhe esta opção. O veneno começa a agir neste turno.',jeito:'Usar Item',alvo:'um',alcance:999})
 return l
}
// Turnos até a primeira verificação (Expansão p. 90). Os dois venenos do livro base agem na hora.
export const latencia=(id,via)=>catalogo[id]?.veneno?.basico?0:{toque:3,gas:4}[via]??0
