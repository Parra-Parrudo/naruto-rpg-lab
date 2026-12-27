// Janelas próprias, com cor fixa: o tema do Foundry deixava texto branco sobre fundo claro.
const TINTA='#192a33',FUNDO='#faf8f2'
const el=(tag,txt,css='')=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;e.style.cssText='color:'+TINTA+';text-shadow:none;'+css;return e}
const botao=(txt,forte)=>{const b=el('button',txt,'min-height:40px;padding:8px 16px;margin:4px;width:auto;cursor:pointer;border:1px solid '+TINTA+';border-radius:6px;background:'+(forte?'#b8430f':'#fff')+';color:'+(forte?'#fff':TINTA)+';font-weight:600');b.type='button';return b}
const caixa=(titulo)=>{const d=el('dialog',undefined,'width:min(640px,94vw);max-height:88vh;padding:20px;overflow:auto;border:0;border-radius:10px;background:'+FUNDO);d.append(el('h2',titulo,'margin:0 0 10px;border:0;font-size:22px'));return d}
const abrir=(d,ler)=>new Promise(ok=>{d.onclose=()=>{const v=ler();d.remove();ok(v)};document.body.append(d);d.showModal()})
export const tela={
 // botoes: [[valor,rótulo,destaque]]; devolve o valor clicado ou null (Esc)
 async janela({titulo,alerta,texto,botoes=[['ok','Fechar',true]]}){
  const d=caixa(titulo);let r=null
  if(alerta)d.append(el('p',alerta,'padding:12px 14px;border:2px solid #b01919;border-radius:8px;background:#fde8e5;color:#7a0f0f;font-weight:700;font-size:17px'))
  if(texto)d.append(el('pre',texto,'white-space:pre-wrap;overflow-wrap:anywhere;max-height:52vh;overflow:auto;background:transparent;border:0;font:15px/1.5 system-ui,sans-serif'))
  for(const [v,t,f] of botoes){const b=botao(t,f);b.onclick=()=>{r=v;d.close()};d.append(b)}
  return abrir(d,()=>r)
 },
 // campos: {k,rotulo,opcoes:[[valor,rótulo]]} | {k,rotulo,numero,min,max} | {k,rotulo,marca:true}
 async perguntar(titulo,campos){
  const d=caixa(titulo);let r=null
  if(campos.length===1&&campos[0].opcoes){
   const c=campos[0];if(c.rotulo)d.append(el('p',c.rotulo))
   for(const [v,t] of c.opcoes){const b=botao(t,true);b.onclick=()=>{r={[c.k]:v};d.close()};d.append(b)}
   const x=botao('Cancelar');x.onclick=()=>d.close();d.append(x)
   return abrir(d,()=>r)
  }
  const lidos={}
  for(const c of campos){
   const l=el('label',undefined,'display:flex;gap:10px;align-items:center;justify-content:space-between;margin:8px 0;font-weight:600');l.append(el('span',c.rotulo))
   const e=el(c.opcoes?'select':'input',undefined,'background:#fff;border:1px solid '+TINTA+';min-height:36px;width:'+(c.marca?'22px':'auto')+';flex:none')
   if(c.opcoes)for(const [v,t] of c.opcoes)e.add(new Option(t,v))
   else if(c.marca){e.type='checkbox';e.checked=!!c.valor}
   else{e.type='number';e.value=c.numero??0;if(c.min!==undefined)e.min=c.min;if(c.max!==undefined)e.max=c.max}
   lidos[c.k]=()=>c.opcoes?e.value:c.marca?e.checked:Number(e.value);l.append(e);d.append(l)
  }
  const o=botao('Confirmar',true),x=botao('Cancelar')
  o.onclick=()=>{r=Object.fromEntries(Object.entries(lidos).map(([k,f])=>[k,f()]));d.close()};x.onclick=()=>d.close();d.append(o,x)
  return abrir(d,()=>r)
 }
}
