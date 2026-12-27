// Janelas próprias, com cor fixa: o tema do Foundry deixava texto branco sobre fundo claro.
const TINTA='#192a33',FUNDO='#faf8f2'
const el=(tag,txt,css='')=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;e.style.cssText='color:'+TINTA+';text-shadow:none;'+css;return e}
const botao=(txt,forte)=>{const b=el('button',txt,'min-height:40px;padding:8px 16px;margin:4px;width:auto;cursor:pointer;border:1px solid '+TINTA+';border-radius:6px;background:'+(forte?'#a83c00':'#fff')+';color:'+(forte?'#fff':TINTA)+';font-weight:600');b.type='button';return b}
const LARANJA='#e8620c',NOITE='#16283c'
const caixa=(titulo,larga)=>{
 const d=el('dialog',undefined,'width:min('+(larga?860:560)+'px,94vw);max-height:90vh;padding:0;overflow:hidden;border:0;border-radius:10px;background:'+FUNDO+';box-shadow:0 12px 50px #000a')
 const faixa=el('div',undefined,'display:flex;align-items:center;gap:14px;padding:14px 20px;background:'+LARANJA+';border-bottom:5px solid '+NOITE)
 // Shuriken desenhada em CSS
 const s=el('span','','flex:none;width:30px;height:30px;background:'+NOITE+';clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)')
 faixa.append(s,el('h2',titulo,'margin:0;border:0;font-size:22px;line-height:1.2;color:'+NOITE));d.append(faixa)
 const c=el('div',undefined,'padding:16px 20px;overflow:auto;max-height:calc(90vh - 150px)'),p=el('div',undefined,'padding:10px 16px;border-top:1px solid #d8d2c4;background:#f1ede2')
 d.append(c,p);d.corpo=c;d.pe=p;return d
}
function secao({titulo,itens,destaque}){
 const s=el('section',undefined,'break-inside:avoid;margin:0 0 14px;padding:10px 12px;border-radius:8px;background:'+(destaque?'#fde9d9':'#fff'))
 s.append(el('h3',titulo,'margin:0 0 6px;border:0;font-size:16px;font-weight:700;color:#a83c00'))
 for(const {nome,nivel,texto} of itens){
  const l=el('div',undefined,'display:flex;justify-content:space-between;gap:12px;font-size:14px;line-height:1.55');l.append(el('span',nome))
  if(texto!==undefined)l.append(el('strong',texto,'text-align:right'))
  else if(nivel!==undefined){const b=el('span','●'.repeat(nivel)+'○'.repeat(Math.max(0,5-nivel)),'white-space:nowrap;letter-spacing:1px;color:'+LARANJA);b.title=String(nivel);l.append(b)}
  s.append(l)
 }
 return s
}
const abrir=(d,ler)=>new Promise(ok=>{d.onclose=()=>{const v=ler();d.remove();ok(v)};document.body.append(d);d.showModal()})
export const tela={
 // botoes: [[valor,rótulo,destaque]]; devolve o valor clicado ou null (Esc)
 async janela({titulo,alerta,texto,secoes=[],botoes=[['ok','Fechar',true]]}){
  const d=caixa(titulo,secoes.length>0);let r=null
  if(alerta)d.corpo.append(el('p',alerta,'padding:12px 14px;border:2px solid #b01919;border-radius:8px;background:#fde8e5;color:#7a0f0f;font-weight:700;font-size:17px'))
  if(secoes.length){const g=el('div',undefined,'columns:250px;column-gap:14px');g.append(...secoes.map(secao));d.corpo.append(g)}
  if(texto)d.corpo.append(el('pre',texto,'white-space:pre-wrap;overflow-wrap:anywhere;background:transparent;border:0;font:15px/1.5 system-ui,sans-serif'))
  for(const [v,t,f] of botoes){const b=botao(t,f);b.onclick=()=>{r=v;d.close()};d.pe.append(b)}
  return abrir(d,()=>r)
 },
 // campos: {k,rotulo,opcoes:[[valor,rótulo]]} | {k,rotulo,numero,min,max} | {k,rotulo,marca:true}
 async perguntar(titulo,campos){
  const d=caixa(titulo);let r=null
  if(campos.length===1&&campos[0].opcoes){
   const c=campos[0];if(c.rotulo)d.corpo.append(el('p',c.rotulo))
   for(const [v,t] of c.opcoes){const b=botao(t,true);b.onclick=()=>{r={[c.k]:v};d.close()};d.corpo.append(b)}
   const x=botao('Cancelar');x.onclick=()=>d.close();d.pe.append(x)
   return abrir(d,()=>r)
  }
  const lidos={}
  for(const c of campos){
   const l=el('label',undefined,'display:flex;gap:10px;align-items:center;justify-content:space-between;margin:8px 0;font-weight:600');l.append(el('span',c.rotulo))
   const e=el(c.opcoes?'select':'input',undefined,'background:#fff;border:1px solid '+TINTA+';min-height:36px;width:'+(c.marca?'22px':'auto')+';flex:none')
   if(c.opcoes)for(const [v,t] of c.opcoes)e.add(new Option(t,v))
   else if(c.marca){e.type='checkbox';e.checked=!!c.valor}
   else{e.type='number';e.value=c.numero??0;if(c.min!==undefined)e.min=c.min;if(c.max!==undefined)e.max=c.max}
   lidos[c.k]=()=>c.opcoes?e.value:c.marca?e.checked:Number(e.value);l.append(e);d.corpo.append(l)
  }
  const o=botao('Confirmar',true),x=botao('Cancelar')
  o.onclick=()=>{r=Object.fromEntries(Object.entries(lidos).map(([k,f])=>[k,f()]));d.close()};x.onclick=()=>d.close();d.pe.append(o,x)
  return abrir(d,()=>r)
 }
}
