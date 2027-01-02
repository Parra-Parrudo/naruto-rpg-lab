// No 14, CONFIG.statusEffects é indexado pelo id. Trocar a lista inteira apagaria os status de outros módulos.
// Saem só os do Foundry que não existem no Naruto RPG.
export function trocarStatus(config,manter,novos){
 const atual=config.statusEffects
 if(Array.isArray(atual)){config.statusEffects=atual.filter(s=>manter.includes(s.id)||s.id?.includes('.')).concat(novos);return}
 const mapa=atual instanceof Map
 for(const id of mapa?[...atual.keys()]:Object.keys(atual))if(!manter.includes(id)&&!id.includes('.'))mapa?atual.delete(id):delete atual[id]
 for(const s of novos)mapa?atual.set(s.id,s):atual[s.id]=s
}
