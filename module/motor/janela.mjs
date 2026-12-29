// Janelas próprias, com cor fixa: o tema do Foundry deixava texto branco sobre fundo claro.
const TINTA='#192a33',FUNDO='#faf8f2'
const el=(tag,txt,css='')=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;e.style.cssText='color:'+TINTA+';text-shadow:none;'+css;return e}
const botao=(txt,forte)=>{const b=el('button',txt,'min-height:40px;padding:8px 16px;margin:4px;width:auto;cursor:pointer;border:1px solid '+TINTA+';border-radius:6px;background:'+(forte?'#a83c00':'#fff')+';color:'+(forte?'#fff':TINTA)+';font-weight:600');b.type='button';return b}
const LARANJA='#e8620c',NOITE='#16283c'
// Arrastar pela faixa do título. Movível = não trava o mapa atrás dela.
function arrastar(d,faixa){
 faixa.style.cursor='move';faixa.style.touchAction='none'
 faixa.onpointerdown=ev=>{
  const r=d.getBoundingClientRect(),dx=ev.clientX-r.left,dy=ev.clientY-r.top
  Object.assign(d.style,{margin:'0',position:'fixed',right:'auto',bottom:'auto',left:r.left+'px',top:r.top+'px'})
  faixa.setPointerCapture(ev.pointerId);ev.preventDefault()
  faixa.onpointermove=e=>{d.style.left=Math.min(innerWidth-80,Math.max(80-r.width,e.clientX-dx))+'px';d.style.top=Math.min(innerHeight-50,Math.max(0,e.clientY-dy))+'px'}
  faixa.onpointerup=faixa.onpointercancel=()=>{faixa.onpointermove=null}
 }
}
const caixa=(titulo,larga)=>{
 const d=el('dialog',undefined,'width:min('+(larga?860:560)+'px,94vw);max-height:90vh;padding:0;overflow:hidden;border:0;border-radius:10px;background:'+FUNDO+';box-shadow:0 12px 50px #000a')
 const faixa=el('div',undefined,'display:flex;align-items:center;gap:14px;padding:14px 20px;background:'+LARANJA+';border-bottom:5px solid '+NOITE)
 // Shuriken desenhada em CSS
 const s=el('span','','flex:none;width:30px;height:30px;background:'+NOITE+';clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)')
 faixa.append(s,el('h2',titulo,'margin:0;border:0;font-size:22px;line-height:1.2;color:'+NOITE));d.append(faixa);d.className='nrpg-janela';arrastar(d,faixa)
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
const abrir=(d,ler,movel)=>new Promise(ok=>{
 d.onclose=()=>{const v=ler();d.remove();ok(v)};document.body.append(d)
 if(!movel)return d.showModal()
 Object.assign(d.style,{position:'fixed',margin:'0',left:'110px',top:'90px',right:'auto',zIndex:'9999',width:'min(420px,94vw)'})
 d.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();d.close()}}
 d.show()
})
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
 // campos: {k,rotulo,opcoes:[[valor,rótulo]],sugerida?} | {k,rotulo,numero,min,max} | {k,rotulo,marca:true,lado:{k,rotulo,numero}}; todos aceitam ajuda
 async perguntar(titulo,campos,{movel=false,texto,confirmar='Confirmar'}={}){
  const d=caixa(titulo);let r=null
  if(texto)d.corpo.append(el('p',texto,'margin:0 0 10px;line-height:1.45'))
  if(campos.length===1&&campos[0].opcoes&&!campos[0].sugerida){
   const c=campos[0];if(c.rotulo)d.corpo.append(el('p',c.rotulo))
   for(const [v,t] of c.opcoes){const b=botao(t,true);b.onclick=()=>{r={[c.k]:v};d.close()};d.corpo.append(b)}
   const x=botao('Cancelar');x.onclick=()=>d.close();d.pe.append(x)
   return abrir(d,()=>r,movel)
  }
  const lidos={}
  for(const c of campos){
   const bloco=el('div',undefined,'margin:0 0 10px'),linha=el('div',undefined,'display:flex;gap:10px;align-items:center')
   if(c.sugerida){
    // Opções abertas, com a mais adequada marcada e destacada
    const nomeR='nrpg-'+c.k,g=el('div',undefined,'display:flex;flex-direction:column;gap:6px');g.setAttribute('role','radiogroup')
    if(c.rotulo)bloco.append(el('p',c.rotulo,'margin:0 0 6px;font-weight:600'))
    for(const [v,t] of c.opcoes){
     const s=v===c.sugerida,o=el('label',undefined,'display:flex;gap:10px;align-items:center;margin:0;padding:9px 12px;border-radius:8px;cursor:pointer;line-height:1.3;border:'+(s?'2px solid #a83c00;background:#fde9d9;font-weight:700':'1px solid #b9b3a5;background:#fff'))
     const i=el('input',undefined,'appearance:auto;accent-color:#a83c00;width:18px;height:18px;min-height:0;margin:0;flex:none');i.type='radio';i.name=nomeR;i.value=v;i.checked=s
     o.append(i,el('span',t,'flex:1'));if(s)o.append(el('small','Sugerido','flex:none;background:#a83c00;color:#fff;border-radius:10px;padding:2px 9px;font-size:12px'))
     g.append(o)
    }
    lidos[c.k]=()=>g.querySelector('input:checked')?.value??c.sugerida
    bloco.append(g);d.corpo.append(bloco);continue
   }
   const l=el('label',undefined,'display:flex;flex:1;gap:10px;align-items:center;min-width:0;margin:0;font-weight:600;line-height:1.3;'+(c.marca?'cursor:pointer':'justify-content:space-between'))
   const e=el(c.opcoes?'select':'input',undefined,c.marca?'appearance:auto;accent-color:#a83c00;width:20px;height:20px;min-height:0;margin:0;flex:none':'background:#fff;border:1px solid '+TINTA+';height:36px;margin:0;flex:none;width:'+(c.opcoes?'auto':'72px'))
   if(c.opcoes)for(const [v,t] of c.opcoes)e.add(new Option(t,v))
   else if(c.marca){e.type='checkbox';e.checked=!!c.valor}
   else{e.type='number';e.value=c.numero??0;if(c.min!==undefined)e.min=c.min;if(c.max!==undefined)e.max=c.max}
   lidos[c.k]=()=>c.opcoes?e.value:c.marca?e.checked:Number(e.value)
   if(c.marca)l.append(e,el('span',c.rotulo));else l.append(el('span',c.rotulo),e)
   linha.append(l)
   if(c.lado){
    const n=el('input',undefined,'background:#fff;border:1px solid '+TINTA+';width:60px;height:32px;margin:0;flex:none;text-align:center')
    n.type='number';n.min=c.lado.min??0;n.value=c.lado.numero??0;n.setAttribute('aria-label','Distância até '+c.rotulo)
    lidos[c.lado.k]=()=>Number(n.value);linha.append(n,el('span',c.lado.rotulo))
   }
   bloco.append(linha)
   if(c.ajuda)bloco.append(el('small',c.ajuda,'display:block;margin:3px 0 0 '+(c.marca?'30px':'0')+';font-size:13px;line-height:1.4'))
   d.corpo.append(bloco)
  }
  const o=botao(confirmar,true),x=botao('Cancelar')
  o.onclick=()=>{r=Object.fromEntries(Object.entries(lidos).map(([k,f])=>[k,f()]));d.close()};x.onclick=()=>d.close();d.pe.append(o,x)
  return abrir(d,()=>r,movel)
 }
}
