import {pendencias,regras} from '../motor/motor.mjs'
import {regra50} from '../motor/compra50.mjs'
import {afinidades,faltam,rotulo,ELEMENTOS} from '../motor/afinidade.mjs'
import {getEffectiveTraitValue} from '../helpers/effect-helpers.mjs'
import {serveNaTecnica} from '../helpers/maneuver-calculator.mjs'
import {clanRequiredFor} from '../config/clans.mjs'
import {ns} from '../motor/loja.mjs'
export const shuriken='shadow_possession_shuriken_kagemane_shuriken_no_jutsu'
export const aian='w_aian_nakkuru_thorium'
// Decisão do Leandro (30/12/2026): basta uma arma de arremesso de Thorium equipada. A Aian Nakkuru, do texto original, também serve.
export function lamina(a){
 return Array.from(a.items).find(i=>i.type==='weapon'&&i.system.isEquipped&&i.system.quantity>0&&/_thorium$/.test(i.system.sourceId??'')&&(i.system.sourceId===aian||serveNaTecnica(i,'arremesso')))
}
export function requisito(a,m){
 if(!m||m.type!=='specialManeuver')return ''
 const nomes={}
 const id=m.system.sourceId??'',itens=Array.from(a.items),flags=a.getFlag?.(ns,'nrpg2a')??{}
 const possui=(k,arma=false)=>itens.some(i=>i.system.quantity>0&&(i.system.sourceId===k||[k+'_ferro',k+'_thorium'].includes(i.system.sourceId))&&(arma?i.type==='weapon'&&i.system.isEquipped:i.type==='equipment'))
 const forca=getEffectiveTraitValue(a,'strength',itens.find(i=>i.system.sourceId==='strength')?.system.value??0).value
 const pesada=i=>/^w_(zanbatou|marreta_de_guerra)/.test(i.system.sourceId)&&forca<5
 const flechas=itens.some(i=>i.type==='equipment'&&i.system.sourceId?.startsWith('eq_flechas_especiais')&&i.system.quantity>0)
 // A carta Arremesso também lança itens de missão e bombas (Expansão p. 78)
 const jogavel=itens.some(i=>i.type==='equipment'&&i.system.quantity>0&&/^(missao_(sonora|marcacao|rede|gancho)|eq_bomba_de_fumaca|eq_veneno_tsetse_inalacao)/.test(i.system.sourceId??''))
 const equipada=k=>itens.some(i=>i.type==='weapon'&&i.system.isEquipped&&i.system.quantity>0&&!pesada(i)&&(i.system.sourceId!=='w_arco_e_flecha'||flechas)&&serveNaTecnica(i,k))
 if(id===shuriken&&!lamina(a))return 'Equipe uma arma de arremesso de Thorium.'
 if(['jab_slash','strong_slash','fierce_slash'].includes(id)&&!equipada('armas_brancas'))return itens.some(i=>i.system.isEquipped&&pesada(i))?'A arma equipada exige Força 5.':'Equipe uma arma branca.'
 if(/^(rise_staff_blow_|typhon_staff_leg_)/.test(id)&&!possui('w_bastao_longo',true))return 'Equipe um Bastão Longo.'
 if(id.startsWith('senbon_acupuncture_throw_')&&!possui('w_senbons',true))return 'Equipe senbons com estoque.'
 if(id.startsWith('demonio_do_vento_')&&!possui('w_fuuma_shuriken',true))return 'Equipe uma Fuuma Shuriken.'
 if(id.startsWith('iron_wire_bind_')&&!possui('eq_fio_de_aco_kousen'))return 'Falta Fio de Aço.'
 if(/^(arremesso_basico$|repeating_shot_|shadow_shuriken_technique_|shuriken_shadow_clone_technique_|poison_sting_)/.test(id)&&!equipada('arremesso')&&!(id==='arremesso_basico'&&jogavel))return 'Equipe uma arma de arremesso com estoque.'
 const base={jab:'punch',strong:'punch',fierce:'punch',forward:'kick',short:'kick',roundhouse:'kick',block:'block',jab_slash:'armas_brancas',strong_slash:'armas_brancas',fierce_slash:'armas_brancas',arremesso_basico:'arremesso'}
 // Compara a ficha de hoje com a ficha sem penalidades: só bloqueia o requisito que se perdeu
 const calcular=efetivo=>{
 const s={aval:flags,cla:a.system.profile?.stable??'',estilo:itens.find(i=>i.type==='fightingStyle')?.system.sourceId,fv:a.system.resources?.willpower?.max??0,jutsus:[]}
 for(const i of itens){
  const k=i.system.sourceId
  if(!k||k==='__proto__')continue
  nomes[k]=i.name
  if(i.type==='specialManeuver')s.jutsus.push(k)
  if(['attribute','technique','background','ability'].includes(i.type))s[k]=efetivo?getEffectiveTraitValue(a,k,i.system.value??0).value:i.system.value??0
 }
 const els=ELEMENTOS.filter(k=>flags['af_'+k]>0)
 for(const k of ELEMENTOS)s['af_'+k]=els.length===1&&els[0]===k?s.afinidade_elemental??0:Math.min(s.afinidade_elemental??0,flags['af_'+k]??0)
 const r=regra50(id)??(Object.hasOwn(regras,id)?regras[id]:null)
 const falta=[]
 if(r?.req)falta.push(...pendencias(r.req,s))
 else{
  for(const x of m.system.prerequisites??[]){
   const k=x.requiredManeuverId??x.traitId??x.id,min=x.minimumValue??x.value??1
   if(x.type==='maneuver'||x.requiredManeuverId){
    if(!s.jutsus.includes(k)&&k!=='movement')falta.push(k)
   }else if(k!=='afinidade_elemental'&&(s[k]??0)<min)falta.push(k+' '+min)
  }
  const af=afinidades(m)
  if(af&&!af.opcional)falta.push(...faltam(af,s).map(rotulo))
  const cl=clanRequiredFor(id)
  if(cl&&cl!==s.cla)falta.push(cl)
 }
  return {falta,s}
 }
 const cheia=calcular(false).falta,{falta:hoje,s}=calcular(true),falta=hoje.filter(x=>!cheia.includes(x))
 if(Object.hasOwn(base,id)&&!(s[base[id]]>0))falta.push(base[id]+' 1')
 if(!falta.length)return ''
 for(const i of game.items??[])if(i.system?.sourceId&&!nomes[i.system.sourceId])nomes[i.system.sourceId]=i.name
 const padrao={focus:'Focus',grab:'Apresamento',arremesso:'Arremesso',punch:'Soco',kick:'Chute',block:'Bloqueio',cla_notavel:'Clã Notável',cla:'Clã',fv:'Vontade',athletics:'Esportes'}
 return 'Requisito perdido • '+falta.map(z=>String(z).replace(/jutsu\./g,'').replace(/[a-z][a-z_0-9]+/g,k=>nomes[k]??padrao[k]??k.replaceAll('_',' '))).join(', ')
}
