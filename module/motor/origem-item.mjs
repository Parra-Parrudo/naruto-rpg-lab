export function origemManual(tipo,atributo,tecnica,n){
 if(tipo==='nenhum'||tipo==='narrador')return {tipo}
 if(!Number.isSafeInteger(n))throw Error('Indique um valor inteiro.')
 if(['dados','pontos'].includes(tipo)&&n>0)return {tipo,valor:n}
 if(tipo==='soma'&&['strength','dexterity','stamina','wits','intelligence','perception','charisma','manipulation','appearance'].includes(atributo)&&['punch','kick','block','grab','athletics','focus','arremesso','armas_brancas'].includes(tecnica))return {tipo,atributo,tecnica,mod:n}
 throw Error('Confira a origem do dano e o valor.')
}
export function montarOrigem(sheet){
 const box=sheet.element.querySelector('[data-origem]')
 if(!box)return
 const item=sheet.item,src=item.system.origemDano??{tipo:'narrador'}
 // O Foundry dá sourceId a todo item. Só o conteúdo oficial já vem com origem e sem a marca de manual.
 const oficial=item.system.origemDano&&!item.getFlag('naruto-rpg-lab','origemManual')
 if(oficial||!sheet.isEditable){
  box.textContent='Origem do dano • '+[src.tipo,src.atributo,src.tecnica,src.mod??src.valor].filter(x=>x!=null).join(' / ')
  return
 }
 function menu(label,values,current){
  const sel=document.createElement('select')
  sel.setAttribute('aria-label',label)
  for(const [k,v] of Object.entries(values))sel.add(new Option(v,k,false,k===current))
  box.append(sel);return sel
 }
 const t=menu('Dano',{narrador:'Narrador',nenhum:'Nenhum',soma:'Atributo + Técnica',dados:'Dados fixos',pontos:'Pontos sem rolagem'},src.tipo)
 const a=menu('Atributo',{strength:'Força',dexterity:'Destreza',stamina:'Vigor',wits:'Raciocínio',intelligence:'Inteligência',perception:'Percepção',charisma:'Carisma',manipulation:'Manipulação',appearance:'Aparência'},src.atributo)
 const h=menu('Técnica',{punch:'Soco',kick:'Chute',block:'Bloqueio',grab:'Apresamento',athletics:'Esportes',focus:'Focus',arremesso:'Arremesso',armas_brancas:'Armas Brancas'},src.tecnica)
 const n=document.createElement('input');n.type='number';n.value=src.mod??src.valor??0;n.setAttribute('aria-label','Valor ou modificador')
 const b=document.createElement('button');b.type='button';b.textContent='Salvar origem'
 box.append(n,b);box.onchange=e=>e.stopPropagation()
 function render(){const s=t.value==='soma'?'':'none';a.style.display=h.style.display=s;n.style.display=['nenhum','narrador'].includes(t.value)?'none':''}
 t.onchange=render;render()
 b.onclick=async()=>{
  try{
   const o=origemManual(t.value,a.value,h.value,n.valueAsNumber)
   const mod=o.tipo==='soma'?(o.mod>=0?'+':'')+o.mod:o.tipo==='nenhum'?'Nenhum':o.tipo==='narrador'?'Especial':String(o.valor)
   // Forma completa: sem recursive:false, que apagaria o resto do item, e sem sobra da origem anterior.
   await item.update({'system.origemDano':{atributo:null,tecnica:null,mod:null,valor:null,...o},'system.damageModifier':mod,'flags.naruto-rpg-lab.origemManual':true})
   ui.notifications.info('Origem do dano salva.')
  }catch(e){ui.notifications.warn(e.message)}
 }
}
