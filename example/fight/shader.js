// Everyday bright toon 3D world: 2 human characters + 10 props + 4 environments (0=home, 1=street, 2=market, 3=gym)
export const VS=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
export const GB=`#version 300 es
precision highp float; precision highp int;
uniform vec2 R; uniform vec4 J[32],DU[24],CR[2],FA[2],EB,PR[10],PR2[10];
uniform vec3 cP,cA,bF[2],bU[2],hF[2],hU[2],gF[2]; uniform float fov,SC[2];
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
const vec3 SUN=normalize(vec3(.38,.78,.48)); bool SH=false;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*h*k/6.;}
float bn(vec3 p,vec4 a,vec4 b){vec3 q=p-a.xyz,d=b.xyz-a.xyz;float h=clamp(dot(q,d)/max(dot(d,d),1e-6),0.,1.);return length(q-d*h)-mix(a.w,b.w,h);}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
vec2 U(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec3 frm(vec3 p,vec3 o,vec3 f,vec3 u){p-=o;vec3 s=normalize(cross(f,u));return vec3(dot(p,f),dot(p,u),dot(p,s));}
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);}

vec2 ground(vec3 p){
  int env=int(EB.x+.5);
  vec2 r=vec2(p.y,1.);
  if(env==0||env==2||env==3){
    float bw=abs(p.z+3.6)-.15;
    if(env==0&&abs(p.x-2.0)<1.1&&abs(p.y-1.8)<.75)bw=max(bw,-(bx(p-vec3(2.,1.8,-3.6),vec3(.95,.6,.3),.02)));
    r=U(r,vec2(bw,2.));
    r=U(r,vec2(abs(p.x+6.5)-.15,2.));
  } else {
    float side=abs(p.z)<2.8?0.:.12;
    r=vec2(p.y-side,1.);
    if(p.z<-4.2&&p.z>-11.){
      float cell=floor((p.x+20.)/5.5);
      vec3 hp=vec3(mod(p.x+20.,5.5)-2.75,p.y,p.z+7.2);
      float hh=2.2+1.2*h1(vec2(cell,4.));
      r=U(r,vec2(bx(hp-vec3(0,hh,0),vec3(2.1,hh,2.0),.06),4.));
    }
  }
  return r;
}

float limb(vec3 p,int a,int b,int c){return sm(bn(p,J[a],J[b]),bn(p,J[b],J[c]),.03);}
vec2 human(vec3 p,int o,int c){
  if(c==1&&EB.w<.5)return vec2(1e3,10.);
  float s=SC[c]; float bd=length(p-J[o].xyz)-1.35*s; if(bd>.2)return vec2(bd,10.);
  float ib=float(c)*30.;
  vec3 bl=frm(p,J[o+1].xyz,bF[c],bU[c]);
  float t=sm(bn(p,J[o]+vec4(0,-.02,0,.02),J[o+1]),length((bl-vec3(0,-.06,0)*s)/(vec3(.95,1.05,1.15)*s))-.21*s,.08);
  float ar=min(limb(p,o+4,o+5,o+6),limb(p,o+7,o+8,o+9)),lg=min(limb(p,o+10,o+11,o+12),limb(p,o+13,o+14,o+15));
  vec2 r=vec2(sm(t,min(ar,lg),.05),10.+ib);
  float gl=min(length(p-J[o+6].xyz)-.07*s,length(p-J[o+9].xyz)-.07*s); r=U(r,vec2(gl,15.+ib));
  float fm=(c==0)?EB.z:0.;
  for(int i=0;i<2;i++){int k=o+12+i*3;vec3 b=frm(p,J[k].xyz-vec3(0,.045*s,0),gF[c],vec3(0,1,0));
    float d=bx(b-vec3(.045*s,0,0),vec3(.12,.045,.065)*s,.04); r=U(r,vec2(d,(fm>.5&&c==0)?13.:12.+ib));}
  vec3 h=frm(p,J[o+3].xyz,hF[c],hU[c]); float sq=FA[c].w; vec3 hs=h/vec3(1.,1.-.09*sq,1.+.05*sq);
  float hd=length(hs/vec3(1.,.96,1.)/s)*s-.22*s; hd=sm(hd,length(h-vec3(.22,-.03,0)*s)-.022*s,.02);
  vec2 rh=vec2(hd,15.+ib);
  float hr=length((h-vec3(-.03,.06,0)*s)/vec3(1.,.9,1.))-.21*s;
  hr=max(hr,-(dot(h,normalize(vec3(.95,-.32,0)))-.07*s));
  if(c==1&&EB.y<.5){
    hr=sm(hr,length(h-vec3(-.22,.05,0)*s)-.095*s,.03);
  } else if(c==1&&EB.y>.5&&EB.y<1.5){
    float cap=bx(h-vec3(.03,.17,0)*s,vec3(.22,.06,.20)*s,.05);
    hr=min(hr,cap);
  } else {
    float tf=length(h-vec3(.03,.23,.02)*s)-.06*s; hr=sm(hr,tf,.03);
  }
  rh=U(rh,vec2(hr,16.+ib));
  return U(r,rh);
}

vec2 props(vec3 p){
  vec2 r=vec2(1e3,0.);
  for(int i=0;i<10;i++){
    float tp=PR[i].w; if(tp<.5)continue;
    vec3 q=ry(p-PR[i].xyz, PR2[i].w); vec3 sc=max(PR2[i].xyz,vec3(.1));
    float bd=length(q)-3.5*max(sc.x,max(sc.y,sc.z)); if(bd>.5)continue;
    float d=1e3;
    if(tp<1.5){
      d=sm(length(q/vec3(.34,.42,.34)/sc)-1.,length(q-vec3(0,.46,0)*sc)-.12*sc.x,.08);
    } else if(tp<2.5){
      d=max(length(q.xz)-.32*sc.x,abs(q.y)-.18*sc.y);
    } else if(tp<3.5){
      d=bx(q,vec3(.45,.95,.42)*sc,.04);
    } else if(tp<4.5){
      d=bx(q,vec3(.42,.92,.06)*sc,.02);
    } else if(tp<5.5){
      d=bx(q,vec3(1.0,.32,.65)*sc,.06);
    } else if(tp<6.5){
      float w1=max(abs(length((q-vec3(-.55,.32,0)*sc).xy)-.30*sc.x)-.04,abs(q.z)-.04);
      float w2=max(abs(length((q-vec3(.55,.32,0)*sc).xy)-.30*sc.x)-.04,abs(q.z)-.04);
      float fr=bn(q,vec4(-.55*sc.x,.32*sc.y,0,.04),vec4(.42*sc.x,.65*sc.y,0,.04));
      fr=min(fr,bn(q,vec4(.42*sc.x,.65*sc.y,0,.04),vec4(.55*sc.x,.32*sc.y,0,.04)));
      d=min(min(w1,w2),fr);
    } else if(tp<7.5){
      float cab=bx(q-vec3(-1.35,.95,0)*sc,vec3(.75,.85,.95)*sc,.08);
      float box=bx(q-vec3(.55,1.25,0)*sc,vec3(1.45,1.15,1.0)*sc,.08);
      float bar=bn(q,vec4(2.08*sc.x,.55*sc.y,-.7*sc.z,.05),vec4(2.08*sc.x,.55*sc.y,.7*sc.z,.05));
      float wh=1e3;for(int w=0;w<4;w++){vec3 wp=vec3(w<2?-1.35:1.15,.35,(w%2==0?1.:-1.)*.95)*sc;wh=min(wh,max(length((q-wp).xy)-.35*sc.x,abs((q-wp).z)-.14*sc.z));}
      d=min(min(cab,box),min(bar,wh));
    } else if(tp<8.5){
      float body=bx(q-vec3(0,.42,0)*sc,vec3(1.45,.32,.78)*sc,.08);
      float top=bx(q-vec3(-.1,.82,0)*sc,vec3(.75,.28,.68)*sc,.08);
      d=min(body,top);
    } else if(tp<9.5){
      d=bx(q,vec3(.9,.55,1.4)*sc,.04);
      d=min(d,bx(q-vec3(0,1.6,0)*sc,vec3(.95,.12,1.45)*sc,.03));
    } else if(tp<10.5){
      d=bx(q,vec3(.35,1.1,1.3)*sc,.03);
    } else if(tp<11.5){
      d=min(bx(q,vec3(.45,1.1,.45)*sc,.03),bx(q-vec3(0,1.6,-.3)*sc,vec3(.12,.08,.5)*sc,.02));
    } else if(tp<12.5){
      d=bx(q,vec3(.16,.07,.09)*sc,.03);
    } else {
      d=bx(q,vec3(.75,.45,1.3)*sc,.06);
    }
    r=U(r,vec2(d,60.+tp));
  }
  return r;
}

vec2 fx(vec3 p){
  float d=1e3;
  for(int i=0;i<24;i++){float w=DU[i].w;if(w>.002)d=min(d,length(p-DU[i].xyz)-w);}
  return vec2(d,31.);
}

vec2 map(vec3 p){
  vec2 r=ground(p);
  r=U(r,human(p,0,0));
  r=U(r,human(p,16,1));
  r=U(r,props(p));
  if(!SH)r=U(r,fx(p));
  return r;
}

vec3 nrm(vec3 p,float e){vec3 n=vec3(0);for(int i=0;i<4;i++){vec3 k=.5773*(2.*vec3(float(((i+3)>>1)&1),float((i>>1)&1),float(i&1))-1.);n+=k*map(p+k*e).x;}return normalize(n);}
float shade(vec3 p){float t=.03,o=1.;SH=true;for(int i=0;i<28;i++){float d=map(p+SUN*t).x;if(d<.002){o=0.;break;}t+=clamp(d,.02,.7);if(t>12.)break;}SH=false;return o;}

vec4 col(vec3 p,float id,vec3 n){
  int env=int(EB.x+.5);
  if(id<1.5){
    vec3 c;
    if(env==0){float tl=step(.04,abs(fract(p.x*1.1)-.5))*step(.04,abs(fract(p.z*1.1)-.5));c=mix(vec3(.80,.74,.64),vec3(.92,.88,.80),tl);}
    else if(env==1){c=abs(p.z)<2.8?vec3(.28,.30,.34):vec3(.78,.76,.72);if(abs(p.z)<.07&&fract(p.x*.35)<.5)c=vec3(.95,.95,.92);}
    else if(env==2){c=mix(vec3(.86,.90,.95),vec3(.95,.97,.99),step(.5,fract((floor(p.x)+floor(p.z))*.5)));}
    else{c=vec3(.24,.26,.30);}
    for(int i=0;i<2;i++){if(CR[i].w>.01&&abs(p.z-CR[i].y)<CR[i].w&&p.x>CR[i].x-CR[i].z&&p.x<CR[i].x)c=vec3(.09,.09,.10);}
    return vec4(c,0.);
  }
  if(id<2.5)return vec4(env==0?vec3(.96,.92,.82):vec3(.88,.92,.96),0.);
  if(id<4.5)return vec4(mix(vec3(.95,.75,.55),vec3(.65,.82,.96),h1(floor(p.xz*.2))),0.);
  if(abs(id-31.)<.5)return vec4(.85,.82,.78,0.);
  if(id>59.5){
    int tp=int(id-60.+.5);
    if(tp==1)return vec4(.14,.15,.18,0.);
    if(tp==2||tp==11)return vec4(.42,.45,.50,0.);
    if(tp==3||tp==4)return vec4(.94,.96,.98,0.);
    if(tp==5)return vec4(.48,.68,.88,0.);
    if(tp==6)return vec4(.15,.52,.95,0.);
    if(tp==7)return vec4(p.y>.65?vec3(.98,.78,.15):vec3(.22,.23,.26),0.);
    if(tp==8)return vec4(p.y>.28?vec3(.25,.65,.85):vec3(.16,.16,.18),0.);
    if(tp==9)return vec4(p.y>1.3?vec3(.92,.28,.25):vec3(.78,.54,.30),0.);
    if(tp==10)return vec4(.92,.62,.28,0.);
    if(tp==12)return vec4(.25,.55,.95,0.);
    return vec4(.86,.58,.34,0.);
  }
  bool rv=id>39.5; int o=rv?16:0,ci=rv?1:0; float l=rv?id-30.:id;
  vec3 bl=frm(p,J[o+1].xyz,bF[ci],bU[ci]);
  if(l<10.5){
    float leg=bl.y<-.26*SC[ci]?1.:0.;
    if(!rv)return vec4(leg>.5?vec3(.22,.32,.52):vec3(.20,.56,.96),0.);
    int role=int(EB.y+.5);
    if(role==0)return vec4(leg>.5?vec3(.30,.32,.40):(bl.x>.06&&bl.y>-.25?vec3(.97,.96,.94):vec3(.95,.46,.60)),0.);
    if(role==1)return vec4(leg>.5?vec3(.20,.26,.40):vec3(.96,.82,.18),0.);
    return vec4(leg>.5?vec3(.20,.22,.28):vec3(.26,.74,.48),0.);
  }
  if(l<12.5)return vec4(rv?vec3(.26,.22,.20):vec3(.96,.97,.99),0.);
  if(l<13.5)return vec4(.98,.82,.72,0.);
  if(l<15.5){
    vec3 h=frm(p,J[o+3].xyz,hF[ci],hU[ci])/SC[ci]; vec3 c=vec3(.99,.85,.72); vec3 m=vec3(h.x,h.y,abs(h.z)); vec4 F=FA[ci];
    vec2 e=(m.yz-vec2(.035,.072))/vec2(.042*F.y,.026); float lid=1.-F.x*2.;
    if(h.x>.1&&length(e)<1.){if(e.x>lid)return vec4(c*.88,0.);vec2 pu=e-vec2(-.05,.0);return length(pu*vec2(1.,1.25))<.62?(length(pu-vec2(.28,.22))<.22?vec4(1.):vec4(.10,.08,.10,1.)):vec4(1.,1.,1.,1.);}
    if(h.x>.15&&abs(m.y-.095-.04*(F.y-1.)-(F.z<-.5?(m.z-.075)*.55-.006:0.))<.009&&abs(m.z-.075)<.034)return vec4(.30,.18,.12,1.);
    if(rv&&EB.y>.5&&EB.y<1.5&&h.x>.14&&abs(h.y+.045)<.025&&m.z<.075)return vec4(.35,.22,.14,1.);
    float my=-.085,mw=.05; vec2 q=vec2(m.z,h.y-my);
    if(h.x>.13){if(F.z<.5){if(abs(q.y-1.6*q.x*q.x*(F.z<-.5?-.6:1.))<.007&&q.x<mw)return vec4(.35,.14,.13,1.);}
      else{if(length(vec2(q.x,q.y)/vec2(.024,.030*F.z))<1.)return vec4(.35,.12,.13,1.);}}
    if(h.x>.11&&length(m.yz-vec2(-.035,.125))<.032)c=mix(c,vec3(1.,.60,.56),.55);
    return vec4(c,0.);
  }
  if(rv&&EB.y>.5&&EB.y<1.5)return vec4(.95,.75,.15,0.);
  return vec4(.28,.18,.12,0.);
}

vec3 sky(vec3 d){
  float y=clamp(d.y,0.,1.); vec3 c=mix(vec3(.78,.92,1.),vec3(.36,.68,.98),smoothstep(0.,.55,y));
  float a=atan(d.x,-d.z); float cl=ns(vec2(a*3.,y*12.))*.6+ns(vec2(a*8.,y*24.))*.4;
  if(y>.08&&y<.55&&cl>.58)c=mix(c,vec3(1.,1.,1.),.85);
  return c;
}

void main(){
  vec2 u=(gl_FragCoord.xy*2.-R)/R.y; vec3 f=normalize(cA-cP),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f);
  vec3 d=normalize(f+(u.x*r+u.y*up)*tan(radians(fov)*.5)); float t=.05; vec2 h=vec2(1,0); bool hit=false;
  for(int i=0;i<115;i++){h=map(cP+d*t);if(h.x<.0006*t){hit=true;break;}t+=h.x*1.02;if(t>55.)break;}
  if(!hit&&t<50.&&h.x<.04)hit=true;
  if(!hit){o0=vec4(-d,60.);o1=vec4(sky(d),199.75);return;}
  vec3 p=cP+d*t; vec3 n=nrm(p,h.y>9.5?.001:max(.001,.0008*t));
  vec4 c=col(p,h.y,n); float lit=1.;
  if(c.a<.5){float nl=dot(n,SUN);lit=smoothstep(.05,.12,nl);if(lit>0.)lit*=shade(p+n*.008);}else lit=-1.;
  o0=vec4(n,t); o1=vec4(c.rgb,floor(h.y*2.+.5)+(lit<0.?.75:lit*.25));
}`;
export const CP=`#version 300 es
precision highp float;uniform sampler2D A,B;uniform vec2 R;uniform float SS,TM;uniform vec4 AU;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec4 a(ivec2 p){return texelFetch(A,clamp(p,ivec2(0),ivec2(R*SS)-1),0);}
float I(ivec2 p){return floor(texelFetch(B,clamp(p,ivec2(0),ivec2(R*SS)-1),0).a);}
void main(){vec3 s=vec3(0);int K=int(SS);
  for(int y=0;y<K;y++)for(int x=0;x<K;x++){ivec2 p=ivec2(gl_FragCoord.xy)*K+ivec2(x,y);vec4 c=a(p),b=texelFetch(B,p,0);float id=floor(b.a),l=fract(b.a);
    vec3 k=b.rgb;if(l<.7){float L=l*4.;vec3 sh=id<6.5?k*vec3(.68,.70,.78):k*vec3(.66,.64,.76);k=L<=1.?mix(sh,k*vec3(1.04,1.02,.98),L):k;}
    float w=SS*clamp(2.0/c.w+.6,.9,2.);float e=0.;bool sky=id==199.;
    for(int i=0;i<4;i++){float q=float(i)*.7854;ivec2 v=ivec2(round(vec2(cos(q),sin(q))*w));vec4 m=a(p+v),n=a(p-v);
      float dd=abs(m.w+n.w-2.*c.w)/c.w;float tk=mix(1.,3.,smoothstep(3.,20.,c.w));e=max(e,smoothstep(.014*tk,.028*tk,dd));
      float i1=I(p+v),i2=I(p-v);if(i1!=id||i2!=id){bool ter=(id<6.5||id==199.)&&(i1<6.5||i1==199.)&&(i2<6.5||i2==199.);e=max(e,ter&&c.w>10.?.25:1.);}
      float nn=min(dot(m.xyz,n.xyz),min(dot(c.xyz,m.xyz),dot(c.xyz,n.xyz)));e=max(e,id<6.5?smoothstep(.25,.05,nn)*.5:smoothstep(.60,.42,nn));}
    if(sky)e=0.;s+=mix(k,vec3(.10,.09,.13),e*.88);}
  s/=float(K*K);o=vec4(s,1);}`;
