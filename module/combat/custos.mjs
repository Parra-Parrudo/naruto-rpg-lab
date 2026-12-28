// Chakra e Força de Vontade das cartas: paga ao revelar, com contador no cartão do chat.
const ns='naruto-rpg-lab',R={chi:['chi','Chakra','fa-yin-yang'],fv:['willpower','Força de Vontade','fa-brain']}
const saldo=(a,k)=>a?.system?.resources?.[R[k][0]]?.value??0
export function faltaSaldo(actor,custo){
 for(const k of ['chi','fv']){
  const n=Number(custo?.[k])||0
  if(n>saldo(actor,k))return R[k][1]+' insuficiente: a carta custa '+n+' e '+actor.name+' tem '+saldo(actor,k)+'.'
 }
 return null
}
export const custoDaCarta=c=>c&&!c.sustenta?{chi:Number(c.chiCost)||0,fv:Number(c.willpowerCost)||0}:{chi:0,fv:0}
export async function gastar(actor,chi,fv){
 const up={}
 if(chi)up['system.resources.chi.value']=saldo(actor,'chi')-chi
 if(fv)up['system.resources.willpower.value']=saldo(actor,'fv')-fv
 if(Object.keys(up).length)await actor.update(up)
}
// O contador aparece se a carta tem custo fixo ou se o texto do jutsu fala em custo variável
export function anexarCusto(p,msg){
 const carta=p.selectedManeuver,custo=custoDaCarta(carta),item=p.actor?.items?.get?.(carta?.itemId)
 const linha=((item?.system?.notes||'').match(/Custo:\s*([^|]*)/)||['',''])[1]
 const ver={chi:custo.chi>0||!carta?.sustenta&&/chakra|vari[áa]vel/i.test(linha),fv:custo.fv>0||!carta?.sustenta&&/vontade/i.test(linha)}
 if(!ver.chi&&!ver.fv||!p.actor?.uuid)return
 msg.flags={...msg.flags,[ns]:{...msg.flags?.[ns],custo52:{ator:p.actor.uuid,...custo,ver}}}
 msg.content+='<div class="nrpg-custo" data-custo52></div>'
}
export async function mudarCusto(msg,k,delta){
 const d=msg.flags?.[ns]?.custo52,actor=d&&await fromUuid(d.ator)
 if(!actor)return
 if(!actor.isOwner||!(game.user.isGM||msg.isAuthor))return
 if(delta<0&&d[k]<1)return
 if(delta>0&&saldo(actor,k)<1){ui.notifications.warn(actor.name+' não tem mais '+R[k][1]+'.');return}
 const max=actor.getEffectiveResourceMax?.(R[k][0])??Infinity
 if(delta<0&&saldo(actor,k)>=max){ui.notifications.warn(R[k][1]+' de '+actor.name+' já está no máximo.');return}
 await gastar(actor,k==='chi'?delta:0,k==='fv'?delta:0)
 await msg.update({['flags.'+ns+'.custo52.'+k]:d[k]+delta})
}
export function instalarCustos(){
 Hooks.on('renderChatMessageHTML',(msg,html)=>{
  const d=msg.flags?.[ns]?.custo52,area=d&&html.querySelector('[data-custo52]')
  if(!area)return
  const pode=game.user.isGM||msg.isAuthor
  area.replaceChildren()
  for(const k of ['chi','fv'])if(d.ver?.[k]){
   const l=document.createElement('div');l.className='nrpg-custo-linha '+k
   const t=document.createElement('span'),i=document.createElement('i');i.className='fas '+R[k][2];t.append(i,' '+R[k][1]+' gasto'+(k==='fv'?'a':'')+': ')
   const n=document.createElement('strong');n.textContent=d[k];t.append(n);l.append(t)
   if(pode)for(const [s,v,dica] of [['−',-1,'Devolver 1'],['+',1,'Gastar mais 1']]){
    const b=document.createElement('button');b.type='button';b.textContent=s;b.title=dica;b.setAttribute('aria-label',dica+' de '+R[k][1])
    b.onclick=async()=>{b.disabled=true;try{await mudarCusto(msg,k,v)}finally{b.disabled=false}};l.append(b)
   }
   area.append(l)
  }
 })
}
