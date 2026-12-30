const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l);};
const hs=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
function proj(S,P,W,H){P=P.slice(0,3);const c=S.cam,f=norm(sub(c.at,c.pos)),r=norm(cross(f,[0,1,0])),u=cross(r,f),v=sub(P,c.pos),z=dot(v,f),k=Math.tan(c.fov*Math.PI/360);
  return {x:(dot(v,r)/z/k*H+W)/2,y:H-(dot(v,u)/z/k*H+H)/2,z,s:H/(2*z*k)};}
export function overlay(g,t,S,W=1920,H=1080){
  g.clearRect(0,0,W,H);
  if(S.fx.speed>.01){g.save();for(let i=0;i<36;i++){const y=H*hs(i+2),l=W*(.12+.28*hs(i+4)),x=W-((t*4800+hs(i)*W*2)%(W*2));g.strokeStyle=`rgba(255,255,255,${S.fx.speed*(.2+.3*hs(i+6))})`;g.lineWidth=2+4*hs(i+8);g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y);g.stroke();}g.restore();}
  if(S.fx.sweat>.01&&S.fr?.[0]?.J?.[3]){const p=proj(S,S.fr[0].J[3],W,H);if(p.z>.1){g.save();for(let i=0;i<4;i++){const ph=(t*2.4+i*.25)%1,ox=(i%2?1:-1)*p.s*(.22+ph*.18),oy=-p.s*(.12+.15*Math.sin(Math.PI*ph));g.fillStyle=`rgba(130,220,255,${S.fx.sweat*(1-ph)})`;g.beginPath();g.arc(p.x+ox,p.y+oy,Math.max(2,p.s*.032),0,6.283);g.fill();}g.restore();}}
  if(S.fx.sparks>.01){const p=proj(S,S.fx.sparkPos||[0,.05,0],W,H);if(p.z>.1){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const ph=(t*5+hs(i))%1,dx=-ph*p.s*(.4+.9*hs(i+2)),dy=-Math.sin(Math.PI*ph)*p.s*(.15+.35*hs(i+5));g.strokeStyle=`rgba(255,${170+70*hs(i)|0},60,${S.fx.sparks*(1-ph)})`;g.lineWidth=Math.max(2,p.s*.025);g.beginPath();g.moveTo(p.x+dx,p.y+dy);g.lineTo(p.x+dx-p.s*.08,p.y+dy+p.s*.03);g.stroke();}g.restore();}}
}
