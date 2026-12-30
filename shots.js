export const DURATION = 410.09;
export const CUTS = [0, 16.48, 30.88, 51.72, 65.26, 83.96, 105.2, 115.66, 131.76, 151.68, 163.62, 187.64, 204.08, 222.66, 243.34, 262.22, 281.1, 295.68, 317.0, 326.42, 337.66, 351.88, 370.26, 389.42];

const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),len=a=>Math.hypot(...a),nor=a=>mul(a,1/(len(a)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*t):a+(b-a)*t;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t);},eo=t=>1-Math.pow(1-cl(t),3),PI=Math.PI;
function ik(a,c,l1,l2,pole){let d=sub(c,a),L=len(d);const m=l1+l2-1e-3;if(L>m){d=mul(d,m/L);c=add(a,d);L=m;}const dir=mul(d,1/L),x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(l1*l1-x*x,0));
  const pp=nor(sub(pole,mul(dir,dot(pole,dir))));return add(add(a,mul(dir,x)),mul(pp,h));}
const rotAx=(v,k,a)=>{const c=Math.cos(a),s=Math.sin(a);return add(add(mul(v,c),mul(cross(k,v),s)),mul(k,dot(k,v)*(1-c)));};
function pose(o){const k=o.sc||1,F0=[Math.cos(o.yaw),0,Math.sin(o.yaw)],S=nor(cross([0,1,0],F0));
  const U=rotAx([0,1,0],S,o.pitch),F=rotAx(F0,S,o.pitch);const pel=o.root,ch=add(pel,mul(U,.31*k)),nk=add(ch,mul(U,.15*k));
  let hU=rotAx(U,S,o.hp||0),hF=rotAx(F,S,o.hp||0);hU=rotAx(hU,[0,1,0],o.hy||0);hF=rotAx(hF,[0,1,0],o.hy||0);const hd=add(nk,mul(hU,.23*k));
  const shL=add(add(ch,mul(S,.20*k)),mul(U,-.02*k)),shR=add(add(ch,mul(S,-.20*k)),mul(U,-.02*k)),hpL=add(add(pel,mul(S,.095*k)),mul(U,-.05*k)),hpR=add(add(pel,mul(S,-.095*k)),mul(U,-.05*k));
  const knL=ik(hpL,o.fL,.39*k,.38*k,add(F,mul(S,.15))),knR=ik(hpR,o.fR,.39*k,.38*k,add(F,mul(S,-.15)));
  const elL=ik(shL,o.hL,.26*k,.25*k,add(add(mul(F,-.6),mul(S,.5)),[0,-.3,0])),elR=ik(shR,o.hR,.26*k,.25*k,add(add(mul(F,-.6),mul(S,-.5)),[0,-.3,0]));
  const J=[[...pel,.14],[...ch,.15],[...nk,.06],[...hd,.2],[...shL,.075],[...elL,.062],[...o.hL,.055],[...shR,.075],[...elR,.062],[...o.hR,.055],[...hpL,.09],[...knL,.078],[...o.fL,.068],[...hpR,.09],[...knR,.078],[...o.fR,.068]].map(j=>[j[0],j[1],j[2],j[3]*k]);
  return {J,bF:F,bU:U,hF,hU,gF:F0,S,F:F0,sc:k};}
const L=(x,z,yaw,f,u,s)=>{const F=[Math.cos(yaw),0,Math.sin(yaw)],S=nor(cross([0,1,0],F));return add(add([x,u,z],mul(F,f)),mul(S,s));};
function char(o){const k=o.sc||1,{x,z,yaw}=o,y=o.y||0,dip=o.dip||0,root=[x,.80*k-dip+y,z];
  const fL=o.fL||L(x,z,yaw,.14*k,.06*k+y,.15*k),fR=o.fR||L(x,z,yaw,-.14*k,.06*k+y,-.15*k),ch=root[1]+.31*k;
  const hL=o.hL||L(x,z,yaw,.12*k,ch-.40*k,.26*k),hR=o.hR||L(x,z,yaw,.12*k,ch-.40*k,-.26*k);
  return pose({root,yaw,pitch:o.pitch||0,hp:o.hp||0,hy:o.hy||0,fL,fR,hL,hR,sc:k});}

export function state(t){
  const S={cam:{pos:[0,1.4,4.5],at:[0,1,0],fov:42},J:[],du:[],cr:[[0,0,0,0],[0,0,0,0]],fa:[[0,1,0,0],[0,1,0,0]],eb:[0,0,0,1],pr:[],pr2:[],fx:{},t};
  const bl=(t%3.2)>3.08?1:0;
  let H, N = char({x:2.2,z:-.2,yaw:PI,sc:1.05});
  const addP=(x,y,z,tp,sx=1,sy=1,sz=1,yw=0)=>{S.pr.push([x,y,z,tp]);S.pr2.push([sx,sy,sz,yw]);};

  if(t<16.48){ // Hook: living room intro, Mom smiling in background
    H=char({x:-1.0,z:0,yaw:.3,sc:.9,dip:.03*Math.sin(t*3),hR:L(-1,0,.3,.35,1.25+.1*Math.sin(t*5),-.3)});
    N=char({x:1.4,z:-.6,yaw:PI-.3,sc:1.05,hL:L(1.4,-.6,PI-.3,.25,1.4+.08*Math.sin(t*4),.3)});
    addP(-1.8,.45,-1.8,13,1.2,1,1.3,1.57); addP(.2,.42,-.3,1,1,1,1,0);
    S.cam={pos:[mix(-1.2,.8,t/16.5),1.35,4.2],at:[0,1.05,0],fov:40};
  } else if(t<30.88){ // Age 7 apartment kitchen: Mom asks to take trash out
    H=char({x:-1.2,z:.2,yaw:.2,sc:.80,hR:L(-1.2,.2,.2,.2,1.1,-.25)});
    N=char({x:1.2,z:-.4,yaw:PI+.2,sc:1.05,hL:L(1.2,-.4,PI+.2,.35,1.3,.25)});
    addP(0,.42,0,1,1.1,1.1,1.1,0); addP(2.4,.95,-2.2,3,1,1,1,0);
    S.cam={pos:[-.4,1.35,4.0],at:[0,.95,0],fov:42};
  } else if(t<51.72){ // Pulling the 40kg trash bag, sneakers pop off at 47.5s
    const pull=Math.sin(t*14)*.06, pop=t>47.5?1:0;
    H=char({x:-1.0+pull,z:0,yaw:PI,sc:.80,dip:.45,pitch:-1.15,hp:.3,hL:L(-1+pull,0,PI,-.45,.55,.15),hR:L(-1+pull,0,PI,-.45,.55,-.15),fL:L(-1+pull,0,PI,.45,.15,.15),fR:L(-1+pull,0,PI,.4,.15,-.15)});
    N=char({x:2.1,z:-1.0,yaw:PI,sc:1.05});
    addP(-.2,.45,0,1,1.2,1.2,1.2,0);
    if(pop){S.eb[2]=1; const k=cl((t-47.5)/.8); addP(-1.8-k*.8,.07,.3,12,1,1,1,.3); addP(-1.9-k*.9,.07,-.3,12,1,1,1,-.4);}
    S.fx.sweat=1; S.cam={pos:[-.3,1.15,3.5],at:[-.5,.55,0],fov:42};
  } else if(t<65.26){ // Hidden 40kg iron plates reveal
    H=char({x:-1.2,z:.3,yaw:.4,sc:.80,dip:.25,pitch:.35,hp:-.2});
    N=char({x:1.5,z:-.5,yaw:PI-.2,sc:1.05});
    addP(0,.42,0,1,1.1,.7,1.1,0); addP(-.3,.18,.3,2,1.3,1.2,1.3,0); addP(.25,.18,.35,2,1.3,1.2,1.3,0);
    S.cam={pos:[-.2,.9,2.8],at:[0,.45,.2],fov:40};
  } else if(t<83.96){ // Carrying the heavy bag up/down stairs & hallway
    const w=Math.sin(t*5)*.22;
    H=char({x:mix(-2.2,2.2,(t-65.26)/18.7),z:0,yaw:0,sc:.82,dip:.15,pitch:.25,fL:L(mix(-2.2,2.2,(t-65.26)/18.7),0,0,w,.06,.15),fR:L(mix(-2.2,2.2,(t-65.26)/18.7),0,0,-w,.06,-.15),hL:L(mix(-2.2,2.2,(t-65.26)/18.7),0,0,.35,.95,.15),hR:L(mix(-2.2,2.2,(t-65.26)/18.7),0,0,.35,.95,-.15)});
    S.eb[3]=0; addP(mix(-2.2,2.2,(t-65.26)/18.7)+.45,.75,0,1,.9,.9,.9,0);
    S.cam={pos:[0,1.4,4.2],at:[mix(-1.5,1.5,(t-65.26)/18.7),.9,0],fov:44};
  } else if(t<105.2){ // Street: Mr. Leo in yellow garbage truck, Hero lifts bag high
    S.eb=[1,1,0,1];
    const lift=ss(96.5,98.5,t);
    H=char({x:-1.5,z:.5,yaw:0,sc:.85,hL:L(-1.5,.5,0,.1,1.1+lift*.8,.2),hR:L(-1.5,.5,0,.1,1.1+lift*.8,-.2)});
    N=char({x:1.4,z:-.8,yaw:PI,sc:1.1,hL:L(1.4,-.8,PI,.3,1.5,.25)});
    addP(-1.4,1.1+lift*.8,.5,1,.9,.9,.9,0); addP(2.8,0,-1.8,7,1,1,1,0);
    S.cam={pos:[-.5,1.5,5.5],at:[.4,1.2,-.5],fov:44};
  } else if(t<115.66){ // Mom quietly adds 5kg more
    S.eb=[0,0,0,1];
    H=char({x:-2.2,z:.4,yaw:0,sc:.85}); N=char({x:.4,z:0,yaw:PI,sc:1.05,dip:.2,pitch:.25});
    addP(-.2,.4,0,1,1.2,1.2,1.2,0); addP(.1,.75,0,2,.9,.8,.9,0);
    S.cam={pos:[.2,1.2,3.4],at:[0,.75,0],fov:40};
  } else if(t<131.76){ // Age 10: Pinned under heavy weighted quilt
    const push=Math.max(0,Math.sin((t-118)*2.5))*.18;
    H=char({x:0,z:0,yaw:0,sc:.88,dip:.55,pitch:-1.48,hL:L(0,0,0,.3,.75+push,.22),hR:L(0,0,0,.3,.75+push,-.22)});
    S.eb[3]=0; addP(0,.28,0,5,1.1,1+push*.2,1.1,0);
    S.fx.sweat=1; S.cam={pos:[0,2.3,2.1],at:[0,.35,0],fov:44};
  } else if(t<151.68){ // Heavy fridge door hinge: foot braced, yanking open
    const pull=Math.sin(t*7)*.05;
    H=char({x:-1.0+pull,z:0,yaw:0,sc:.90,dip:.22,pitch:-.45,fL:L(-1+pull,0,0,.55,.35,.15),hL:L(-1+pull,0,0,.55,.95,.15),hR:L(-1+pull,0,0,.55,.95,-.15)});
    S.eb[3]=0; addP(.4,.95,0,3,1,1,1,0); addP(-.12,.92,-.2,4,1,1,1,.2);
    S.fx.sweat=.8; S.cam={pos:[-.4,1.3,3.4],at:[-.2,.95,0],fov:42};
  } else if(t<163.62){ // Heavy steel backpack & blinds
    H=char({x:0,z:0,yaw:.4,sc:.92,dip:.15,pitch:.32,hL:L(0,0,.4,.3,1.2,.25)});
    N=char({x:1.8,z:-.5,yaw:PI,sc:1.05});
    addP(-.3,1.0,-.2,2,.8,1.5,.8,0);
    S.cam={pos:[.2,1.3,3.3],at:[.2,.95,0],fov:40};
  } else if(t<187.64){ // Age 12-14: Blue bike with tight brake leaving black skid streak
    S.eb=[1,0,0,0];
    const x=mix(-3.5,3.5,((t-163.62)%8)/8), ped=Math.sin(t*7)*.15;
    H=char({x,z:0,yaw:0,sc:.95,y:.35,pitch:.28,fL:L(x,0,0,.1,.35+ped,.15),fR:L(x,0,0,-.1,.35-ped,-.15),hL:L(x,0,0,.45,1.05,.22),hR:L(x,0,0,.45,1.05,-.22)});
    addP(x,0,0,6,1.1,1.1,1.1,0); S.cr[0]=[x-.4,0,3.2,.14];
    S.fx.sweat=.9; S.cam={pos:[x-1.2,1.3,4.2],at:[x,.85,0],fov:44};
  } else if(t<204.08){ // Supermarket checkout trap
    S.eb=[2,0,0,1];
    H=char({x:-1.0,z:.3,yaw:.3,sc:.96}); N=char({x:1.2,z:-.3,yaw:PI,sc:1.05,FA:[0,1.2,1,0]});
    addP(0,.45,-.3,13,1,1,1,0); addP(-2.5,1.1,-2.2,10,1,1,1,1.57); addP(2.5,1.1,-2.2,10,1,1,1,1.57);
    S.fa[1]=[0,1.3,1.2,0]; S.cam={pos:[0,1.5,4.3],at:[0,1,0],fov:44};
  } else if(t<222.66){ // Sprint through supermarket aisle, Mom stops timer at 11.4s
    S.eb=[2,0,0,1];
    const run=t<214.5?1:0, x=run?mix(-4.5,1.2,(t-204.08)/10.4):-.8, st=Math.sin(t*18)*.35;
    H=char({x,z:.4,yaw:0,sc:.96,pitch:run?.55:0,fL:L(x,.4,0,run?st:.15,.06,.15),fR:L(x,.4,0,run?-st:-.15,.06,-.15)});
    N=char({x:1.8,z:-.4,yaw:PI,sc:1.05});
    addP(1.0,.45,-.3,13,1,1,1,0); addP(-1.5,1.1,-2.2,10,1,1,1,1.57); addP(1.5,1.1,-2.2,10,1,1,1,1.57);
    S.fx.speed=run; S.cam={pos:[x,1.4,4.2],at:[x+.5,1,0],fov:46};
  } else if(t<243.34){ // Age 17 at Sam's house: rips fridge door clean off!
    S.eb=[0,2,0,1];
    const rip=ss(234.5,236.2,t);
    H=char({x:-1.0,z:0,yaw:0,sc:1.0,dip:.15*(1-rip),pitch:-.3*rip,hL:L(-1,0,0,.4,.95,.2),hR:L(-1,0,0,.4,.95,-.2)});
    N=char({x:2.0,z:.3,yaw:PI,sc:1.0}); S.fa[1]=[0,1.4,1.3,0]; S.fa[0]=[0,1.35,1.1,0];
    addP(.7,.95,-.2,3,1,1,1,0); addP(mix(.25,-.4,rip),mix(.92,.45,rip),0,4,1,1,1,mix(0,1.2,rip));
    S.cam={pos:[0,1.4,4.2],at:[.2,1,0],fov:42};
  } else if(t<262.22){ // Real gym: lifts entire lat-pulldown stack with two fingers
    S.eb=[3,3,0,1];
    const lift=ss(250.5,254.0,t);
    H=char({x:-.4,z:0,yaw:0,sc:1.0,dip:.25,hR:L(-.4,0,0,.25,1.5-.35*lift,-.15)});
    N=char({x:1.6,z:.3,yaw:PI,sc:1.05}); S.fa[1]=[0,1.4,1.2,0];
    addP(.4,1.1,-.4,11,1,1,1,0); addP(.4,.3+lift*.7,-.4,2,1.2,2.4,1.2,0);
    S.cam={pos:[-.8,1.5,3.8],at:[.4,1.1,0],fov:44};
  } else if(t<281.1){ // Dumps trash bag, 800kg metal mountain spills out
    S.eb=[0,0,0,0];
    H=char({x:-1.3,z:.2,yaw:.2,sc:1.0,dip:.25,pitch:.3});
    addP(0,.42,0,1,1.1,.6,1.1,0); addP(.3,.2,.2,2,1.6,1.6,1.6,0); addP(-.3,.18,.5,2,1.4,1.2,1.4,0); addP(.7,.15,-.3,2,1.3,1.0,1.3,0);
    S.cam={pos:[-.2,1.3,3.5],at:[0,.55,0],fov:44};
  } else if(t<295.68){ // Mom smiles: "I wanted you to learn you could move things that looked impossible"
    S.eb=[0,0,0,1];
    H=char({x:-1.1,z:.2,yaw:0,sc:1.0,dip:.35}); N=char({x:1.1,z:-.2,yaw:PI,sc:1.05});
    addP(0,.2,.2,2,1.6,1.5,1.6,0);
    S.cam={pos:[0,1.25,3.3],at:[0,.85,0],fov:40};
  } else if(t<317.0){ // Steep street: runaway yellow truck flies past toward fruit market!
    S.eb=[1,1,0,1];
    const tx=mix(-4.0,6.5,(t-303)/14);
    H=char({x:-2.0,z:1.2,yaw:.2,sc:1.0}); N=char({x:tx-1.3,z:0,yaw:0,sc:1.05}); S.fa[1]=[0,1.5,1.5,0];
    addP(tx,0,0,7,1,1,1,0); addP(7.5,0,.3,9,1,1,1,0);
    S.cam={pos:[-1.0,1.8,6.5],at:[mix(-1,3,(t-295.68)/21),1.1,0],fov:46};
  } else if(t<326.42){ // Hero sprints and vaults straight over parked sedan!
    S.eb=[1,1,0,0];
    const k=(t-317)/9.42, x=mix(-4.5,4.2,k), jump=t>320.5&&t<323.5?Math.sin((t-320.5)/3.0*PI)*1.6:0, st=Math.sin(t*22)*.4;
    H=char({x,z:0,yaw:0,sc:1.0,y:jump,pitch:.6,fL:L(x,0,0,st,.06+jump,.15),fR:L(x,0,0,-st,.06+jump,-.15)});
    addP(-.2,0,0,8,1,1,1,0); addP(6.5,0,0,7,1,1,1,0);
    S.fx.speed=1; S.cam={pos:[x-1.2,1.6,5.2],at:[x+.8,1.0+jump*.4,0],fov:46};
  } else if(t<337.66){ // Grabs rear bar of truck, slams heels into asphalt!
    S.eb=[1,1,0,0];
    const k=(t-326.42)/11.24, x=mix(0,5.2,eo(k));
    H=char({x:x-2.3,z:0,yaw:0,sc:1.0,dip:.25,pitch:-.55,hL:L(x-2.3,0,0,.55,.85,.2),hR:L(x-2.3,0,0,.55,.85,-.2),fL:L(x-2.3,0,0,-.35,.06,.18),fR:L(x-2.3,0,0,-.25,.06,-.18)});
    addP(x,0,0,7,1,1,1,0); S.cr[0]=[x-2.3,.16,k*4.5,.12]; S.cr[1]=[x-2.3,-.16,k*4.5,.12];
    S.fx.sweat=1; S.cam={pos:[x-3.8,1.2,4.4],at:[x-.8,.9,0],fov:44};
  } else if(t<351.88){ // Sparks & smoke, shoes shred off, truck stops 2 inches from fruit stand!
    S.eb=[1,1,1,0];
    const k=(t-337.66)/14.22, x=mix(4.2,6.0,eo(k));
    H=char({x:x-2.3,z:0,yaw:0,sc:1.0,dip:.28,pitch:-.65,hL:L(x-2.3,0,0,.55,.8,.2),hR:L(x-2.3,0,0,.55,.8,-.2),fL:L(x-2.3,0,0,-.35,.06,.18),fR:L(x-2.3,0,0,-.25,.06,-.18)});
    addP(x,0,0,7,1,1,1,0); addP(7.5,.55,0,9,1,1,1,0);
    S.cr[0]=[x-2.3,.16,5.5,.14]; S.cr[1]=[x-2.3,-.16,5.5,.14];
    S.fx.sparks=t<348.5?1:0; S.fx.sparkPos=[x-2.5,.06,0];
    for(let i=0;i<10;i++)S.du.push([x-2.6-(i*.18),.12+.2*(i%3),((i%2)-.5)*.6,.08+.06*(1-k)]);
    S.cam={pos:[x-2.5,1.2,4.8],at:[x+1.0,.9,0],fov:44};
  } else if(t<370.26){ // Bear hug with Leo & Mom; "Mom, I lost my shoes again"
    S.eb=[1,t<355.9?1:0,1,1];
    H=char({x:-.3,z:0,yaw:0,sc:1.0,hL:L(-.3,0,0,.35,1.05,.22),hR:L(-.3,0,0,.35,1.05,-.22),hp:.35});
    N=char({x:.45,z:0,yaw:PI,sc:1.05,hL:L(.45,0,PI,.35,1.05,.22),hR:L(.45,0,PI,.35,1.05,-.22)});
    addP(3.0,0,-.5,7,1,1,1,0);
    S.cam={pos:[0,1.1,3.2],at:[0,.85,0],fov:40};
  } else if(t<389.42){ // Twist: Hero on couch, Mom casually carries TWO 900kg bags!
    S.eb=[0,0,0,1];
    const mx=mix(-3.2,2.6,(t-380)/9.4);
    H=char({x:-1.6,z:.8,yaw:-.4,sc:1.0,dip:.32,hp:-.1});
    N=char({x:mx,z:-.8,yaw:0,sc:1.05,hL:L(mx,-.8,0,.1,1.05,.38),hR:L(mx,-.8,0,.1,1.05,-.38)});
    addP(-1.6,.45,.9,13,1.2,1,1.4,1.57); addP(mx,.65,-.4,1,1.1,1.1,1.1,0); addP(mx,.65,-1.2,1,1.1,1.1,1.1,0);
    S.cam={pos:[.2,1.4,4.2],at:[0,.95,0],fov:42};
  } else { // Jaw hits floor + Mom grins + heavy footsteps shake the door!
    S.eb=[0,0,0,1];
    const sh=t>407.1?Math.sin(t*55)*.08:0;
    H=char({x:-1.3,z:.5,yaw:.3,sc:1.0,dip:.25}); N=char({x:1.2,z:-.4,yaw:PI-.2,sc:1.05,hL:L(1.2,-.4,PI-.2,.1,1.05,.38),hR:L(1.2,-.4,PI-.2,.1,1.05,-.38)});
    S.fa[0]=[0,1.5,2.2,0]; S.fa[1]=[0,1.1,-1,0];
    addP(1.2,.65,0,1,1.1,1.1,1.1,0); addP(1.2,.65,-.8,1,1.1,1.1,1.1,0);
    S.cam={pos:[0+sh,1.3+sh*.5,3.4],at:[t>406?2.2:0,.95,0],fov:40};
  }

  if(S.fa[0][0]===0)S.fa[0][0]=bl;
  S.J=[...H.J,...N.J]; S.fr=[H,N];
  return S;
}
