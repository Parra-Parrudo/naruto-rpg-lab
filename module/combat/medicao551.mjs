// Leitura do mapa separada das regras de alcance e do desenho das áreas.
export function distancia(a,b){
 try{
  const A=a.token,B=b.token,g=A?.parent?.grid
  if(!g||A.parent.id!==B?.parent?.id)return null
  const meio=t=>({x:t.x+(t.width??1)*g.sizeX/2,y:t.y+(t.height??1)*g.sizeY/2})
  const m=g.measurePath([meio(A),meio(B)])
  const n=g.isGridless?Math.round(m.distance/(g.distance||1)):m.spaces
  return Number.isFinite(n)?n:null
 }catch{return null}
}

export function pontos551(a,b){
 return JSON.stringify([a,b].map(x=>[x?.token?.parent?.id,x?.token?.x,x?.token?.y,x?.token?.elevation]))
}
