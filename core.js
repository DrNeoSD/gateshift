// Rules shared by the game and the level checker. Block: {c:colour,s:[[x,y]...],x,y} ; gate: {c,side:"L|R|T|B",at,len}
function fits(L,bs,i,x,y){const b=bs[i];return b.s.every(([dx,dy])=>{const X=x+dx,Y=y+dy;
 if(X<0||Y<0||X>=L.w||Y>=L.h)return false;
 return !bs.some((o,j)=>o&&j!==i&&o.s.some(([a,c])=>o.x+a===X&&o.y+c===Y))})}
// flush against a gate of the same colour, narrow enough, and able to slide straight out
function exitGate(L,bs,i){const b=bs[i];return L.gates.find(g=>{if(g.c!==b.c)return false;
 const side=g.side,h=side==="L"||side==="R",cells=b.s.map(([dx,dy])=>[b.x+dx,b.y+dy]);
 if(!cells.every(c=>{const p=h?c[1]:c[0];return p>=g.at&&p<g.at+g.len}))return false;
 if(!cells.some(([X,Y])=>side==="L"?X===0:side==="R"?X===L.w-1:side==="T"?Y===0:Y===L.h-1))return false;
 const d={L:[-1,0],R:[1,0],T:[0,-1],B:[0,1]}[side];
 for(let n=1;n<=Math.max(L.w,L.h);n++){for(const [X,Y] of cells){const a=X+d[0]*n,c=Y+d[1]*n;
  if(a<0||c<0||a>=L.w||c>=L.h)continue;
  if(bs.some((o,j)=>o&&j!==i&&o.s.some(([p,q])=>o.x+p===a&&o.y+q===c)))return false}}
 return true})}
if(typeof module!=="undefined")module.exports={fits,exitGate};
