// Millimetre-scale detail evaluated from world position. No image inputs.
export const vertexShader=`
attribute vec4 patina;
#ifndef USE_INSTANCING
attribute vec3 pigment;
#endif
varying vec3 P,Ng,dye;
varying vec4 finish;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    mat3 im=mat3(instanceMatrix);
    n=im*(normal/max(vec3(1e-12),vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2]))));
    dye=instanceColor;
  #else
    dye=pigment;
  #endif
  finish=patina;
  Ng=normalize(mat3(modelMatrix)*n);
  P=(modelMatrix*p).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}
`
export const fragmentShader=`
uniform float alpha,daylight,damp,room,shadowHeight,shadowSpan;
uniform vec3 source,anchor,halfRoom;
uniform sampler2D fieldA,fieldB,feet;
uniform samplerCube radiance;
uniform mat4 apertureA,apertureB;
uniform bool capturing;
varying vec3 P,Ng,dye;
varying vec4 finish;
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float rng(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float drift(vec3 p){
 vec3 g=floor(p),t=fract(p);
 t=t*t*(3.-2.*t);
 vec2 v=vec2(1.,0.);
 return mix(mix(mix(rng(g),rng(g+v.xyy),t.x),mix(rng(g+v.yxy),rng(g+v.xxy),t.x),t.y),
            mix(mix(rng(g+v.yyx),rng(g+v.xyx),t.x),mix(rng(g+v.yxx),rng(g+1.),t.x),t.y),t.z);
}
float seam(float u,float w){
 float aa=max(.001,fwidth(u));
 return (1.-smoothstep(max(0.,w-aa*.55),w+aa*.6,abs(fract(u+.5)-.5)))*min(1.,w*2.1/aa);
}
// Slope-aware filtering of a finite light's projected depth.
float penumbra(sampler2D field,mat4 basis,vec3 p,float radius){
 vec3 uv=(basis*vec4(p,1.)).xyz*.5+.5;
 float pad=max(abs(uv.x-.5),abs(uv.y-.5));
 vec3 slope=cross(dFdx(uv),dFdy(uv));
 vec2 plane=clamp(-slope.xy*sign(slope.z)/max(abs(slope.z),1.e-12),vec2(-6.),vec2(6.));
 if(pad>=.49||uv.z<=0.||uv.z>1.)return 1.;
 float err=.009+length(plane)*.0032*shadowSpan/shadowHeight;
 float closest=texture2D(field,uv.xy).r;
 float gap=max(0.,(uv.z-closest)*shadowHeight);
 // Keep filter support on both sides of each shadow edge.
 float size=(.021+radius*(.50+.50*smoothstep(0.,.92,gap)))/shadowSpan;
 float occ=0.;
 float theta=rng(floor(p*193.))*1.35;
 vec2 d=vec2(sin(theta),cos(theta));
 for(int i=0;i<16;i++){
    d=mat2(-.7374,.6755,-.6755,-.7374)*d;
    vec2 off=d*sqrt((float(i)+.32)/16.)*size;
    float dist=(uv.z+dot(plane,off)-texture2D(field,uv.xy+off).r)*shadowHeight;
    occ+=smoothstep(.5*err,1.7*err,dist);
 }
 return 1.-occ/16.*(1.-smoothstep(.385,.49,pad));
}
vec3 boxRay(vec3 p,vec3 r){
 vec3 q=p-anchor;
 vec3 b=(sign(r)*halfRoom-q)/(r+.0000001);
 float dist=max(0.,min(b.x,min(b.y,b.z)));
 vec3 ext=abs(q)/halfRoom;
 return mix(normalize(q+max(.1,dist)*r),r,smoothstep(.86,1.24,max(ext.x,max(ext.y,ext.z))));
}
vec3 gloss(vec3 N,vec3 V,vec3 L,float rough,vec3 f0){
 vec3 H=normalize(L+V);
 float nl=sat(dot(N,L)),nv=sat(dot(N,V)),nh=sat(dot(N,H));
 float k=sq(rough+1.)*.125;
 float spec=sq(sq(rough));
 float D=spec/(3.14159*sq(1.+nh*nh*(spec-1.)));
 return (f0+(1.-f0)*pow(1.-sat(dot(H,V)),5.))*D*.25*nl/max(.01,mix(nv,1.,k)*mix(nl,1.,k));
}
void main(){
 vec3 n=normalize(Ng)*(gl_FrontFacing?1.:-1.);
 vec3 v=normalize(cameraPosition-P);
 float pix=max(length(dFdx(P)),length(dFdy(P)));
 float nearD=1.-smoothstep(.003,.025,pix);
 float fleck=(rng(floor(P*315.))-.5)*nearD;
 float mottle=.66*drift(P*2.7)+.34*drift(P*17.6)-.5;
 float rough=finish.x,metal=finish.y,emit=finish.z;
 int kind=int(finish.w+.5);
 vec3 albedo=dye;
 float detail=.058*mottle+.093*fleck;
 float relief=0.;
 vec2 q=abs(n.y)>.68?P.xz:vec2(abs(n.z)>.7?P.x:P.z,P.y);
 bool hall=P.y>5.34&&P.y<10.35;
 bool cafe=P.y>=10.35&&P.x< -70.4&&abs(P.z)<7.;
 bool bay=P.y>=10.35&&P.x< -5.9&&P.z<=-7.;
 bool shop=P.y<=5.34;
 bool slab=abs(n.y)>.85;
 if(kind==1){
   vec2 st=slab&&P.z>-7.&&cafe?q.yx:q;
   float knot=drift(vec3(st*vec2(1.3,6.),1.));
   float grain=drift(vec3(st*vec2(4.,98.)+knot*3.,3.));
   float ripple=sin(st.y*542.+knot*17.+grain*5.);
   detail+=.155*(knot-.58)+(.31*grain-.16+.085*ripple)*(.18+.82*nearD);
   relief=grain*.00027;
   rough=.37+.12*grain+.09*mottle;
   albedo*=vec3(.92,.806,.69);
 }else if(kind==2||kind==3){
   vec2 warp=cos(q*1220.);
   float weft=(warp.x*warp.y)*.07*nearD;
   detail+=.28*fleck+weft+.125*mottle;
   relief=weft*.00032;
   rough=kind==2?.8:.41+.23*mottle;
 }else if(kind==4){
   vec3 r=P*vec3(1.5,.82,1.4);
   float path=drift(r+.44*drift(3.92*r))+.029*drift(r*15.)+.012*fleck;
   float veins=.34*exp(-69.*abs(path-.44))+.11*exp(-14.*abs(path-.43));
   detail-=veins+.14*path;
   albedo*=vec3(.909,.915,.94);
   rough=.219+.21*veins;
 }else if(kind==5){
   metal=max(.81,metal);rough=clamp(rough*.88+.048*mottle+.096*fleck,.137,.41);
   detail+=.073*sin(P.y*1734.)*nearD;
 }else if(kind==6){
   float course=q.y/.087,br=q.x/.232+floor(course)*.5;
   float joint=max(seam(course,.044),seam(br,.016));
   float tile=rng(vec3(floor(br),floor(course),.82));
   detail+=.39*(tile-.5)+.17*mottle+.14*fleck;
   albedo=mix(albedo*vec3(.81,.915,.94),vec3(.39,.28,.206),.64*joint);
   relief=.002*(.5*tile-joint);
 }else if(kind==7&&hall){
   vec2 tile=q*58.;
   detail+=.15*(rng(vec3(floor(tile),0.))-.5)*nearD-.16*max(seam(tile.x,.039),seam(tile.y,.039));
   rough=.327;
 }else if(kind==7){
   float p=drift(P*58.);
   detail+=.11*mottle+.28*fleck+(p-.5)*.113;
   rough=.31+.16*mottle+.06*p;
 }else if(kind>=14&&kind<=16){
   // Birch veneer follows the rise of the lid and the bend of the rim.
   // Edge bands run across the thickness of the laminated birch.
   vec2 p=P.xz-vec2(-81.3,-17.35);
   vec2 local=mat2(cos(1.34),-sin(1.34),sin(1.34),cos(1.34))*p;
   float h=P.y-10.392;
   float u=local.x+.751;
   bool lid=h>.952&&local.y<.30;
   float run=lid?u*cos(.512)+(h-.962)*sin(.512):u;
   float ply=lid?(h-.962)*cos(.512)-u*sin(.512):h;
   vec2 st=lid?vec2(local.y,run):slab?vec2(u,local.y):vec2(.93*local.y+.67*u,h);
   if(kind==16)st=vec2(h,local.x+local.y);
   vec2 k=st-vec2(.077,.62);
   float growth=.38*drift(vec3(st*vec2(2.7,8.1),.54))+.62*drift(vec3(st*vec2(1.21,3.15),3.122));
   float cathedral=sqrt(.117*k.x*k.x+sq(k.y+.17+.043*growth)+.0008);
   float fiber=st.y+.034*growth+.012*sin(8.*st.x+11.*st.y);
   float bands=drift(vec3(8.*st.x,fiber*189.,.18));
   float ray=drift(vec3(17.*st.x,fiber*689.,2.6));
   float figure=sin(cathedral*235.+growth*36.+bands*.68);
   float filterWidth=1.-smoothstep(.002,.012,pix);
   detail+=.31*(growth-.54)+.043*figure+.15*(bands-.5)+.23*(ray-.5)*filterWidth;
   float glue=seam(ply/.0045,.085);
   if(kind==15){
     float dark=sin(ply*1396.)*(1.-smoothstep(.001,.004,pix));
     detail+=.202*dark-.46*glue-.115;
     albedo*=vec3(.92,.85,.737);
   }
   relief=(ray-.5)*.00005+(bands-.5)*.000095;
   rough=.281+.076*growth+.085*(ray-.5);
 }else if(kind==17){
   // Woven recital rug, borders and short floats at the seams.
   vec2 uv=P.xz-vec2(-81.3,-17.35);
   vec2 edge=vec2(2.1,1.56)-abs(uv);
   float a=min(edge.x,edge.y);
   float d=edge.x<edge.y?uv.y:uv.x;
   float weft=drift(vec3(uv*vec2(4.2,104.),1.));
   float thread=sin(uv.x*1247.)*cos(uv.y*1648.);
   float abrash=.48*drift(vec3(uv*3.18,.64))+.52*weft;
   vec3 flax=vec3(.492,.383,.26),sea=vec3(.067,.113,.116),red=vec3(.334,.099,.051);
   albedo=mix(vec3(.227,.127,.079),vec3(.402,.266,.157),abrash);
   float diamond=abs(fract(uv.x/.72+.5)-.5)+abs(fract(uv.y/.69+.5)-.5);
   if(a>.211){
     albedo=mix(albedo,flax,.24*seam(diamond-.5,.042)+.36*seam(diamond-.16,.02));
     albedo=mix(albedo,red,.44*(1.-smoothstep(.09,.12,diamond)));
   }else{
     float border=abs(fract(d/.123+.5)-.5)+abs(a-.12)*7.2;
     albedo=mix(sea,flax,.85*(1.-smoothstep(.31,.36,border)));
     albedo=mix(albedo,red,1.-smoothstep(.12,.17,border));
     if(a<.075||a>.175)albedo=mix(red,flax,.89*seam(a/.039,.18));
     if(a<.021)albedo=sea;
   }
   detail+=.245*fleck+.103*thread*nearD+.246*(abrash-.5);
   rough=.91;
   relief=.00032*weft+.00009*thread;
 }else if(kind==13){
   detail+=.32*mottle+.47*fleck;
   relief=.0012*fleck;
   rough=.68;
 }else if(kind==12){
   vec2 grid=P.xz/vec2(1.54,1.34);
   float line=max(seam(grid.x,.0036),seam(grid.y,.0033));
   float block=rng(vec3(floor(grid),.93));
   float flecks=rng(vec3(floor(q*121.),.2));
   float wear=drift(P*.78);
   detail+=.18*mottle+.112*(block-.5)+.18*(wear-.55)-.44*line+(.34*(flecks-.5)+.27*fleck)*nearD;
   rough=.255+.075*wear+.13*line+.07*mottle;
   relief=.0003*(flecks-.5)-line*.0011;
 }else if(kind==11){
   detail+=.31*mottle;
   rough=.455;
 }else if(kind==10){
   detail+=.1*mottle+.119*fleck;
   relief=.00061*mottle;
 }
 vec3 sx=dFdx(P),sy=dFdy(P),a=cross(sy,n),b=cross(n,sx);
 float jac=dot(sx,a);
 vec3 grad=sign(jac)*(a*dFdx(relief)+b*dFdy(relief))/max(1.e-10,abs(jac));
 n=normalize(n-grad*nearD);
 albedo*=max(.35,1.+detail);
 float oc1=penumbra(fieldA,apertureA,P+n*.008,bay?.234:shop?.168:.123);
 float oc2=penumbra(fieldB,apertureB,P+n*.019,.19);
 float occl=(.787+.213*oc1)*(.43+.57*oc2);
 if(bay&&P.y<10.5&&room==3.){
   vec3 uv=(apertureB*vec4(P,1.)).xyz*.5+.5;
   float contact=0.;
   for(int i=0;i<12;i++){
     float r=.002+.0039*float(i);
     vec2 d=vec2(cos(float(i)*2.4),sin(float(i)*2.4));
     float blocker=texture2D(feet,uv.xy+d*r/shadowSpan).r;
     float y=10.63-.33*blocker;
     contact+=smoothstep(.004,.027,y-P.y);
   }
   occl*=1.-contact*.067*(1.-smoothstep(.36,.48,max(abs(uv.x-.5),abs(uv.y-.5))));
 }
 vec3 L=normalize(source);
 vec3 reflected=reflect(-v,n);
 float nv=sat(dot(n,v)),glancing=pow(1.-nv,5.);
 vec3 f0=mix(vec3(.036),albedo,metal);
 vec3 fresnel=mix(f0,vec3(1.),glancing);
 float skylight=daylight*(1.-.58*damp);
 vec3 sun=vec3(1.08,.952,.817);
 vec3 cool=vec3(.734,.861,1.);
 vec3 amber=vec3(1.,.558,.262);
 vec3 indirect=vec3(.076,.066,.059)+cool*(.088+.14*skylight)*(.7+n.y*.3);
 vec3 key=sun*skylight;
 vec3 local=vec3(0.);
 // Window and fixture contributions. Lighting follows the actual aperture
 // heights, the centre of the pendant vault, and the rows of shop lighting.
 if(bay){
   // Intersect a ray toward the sun with the arched bay facade.
   float travel=max(0.,P.z+21.1)/max(.2,-source.z);
   float hit=P.x+travel*source.x;
   bool wide=hit< -66.9 && hit> -95.7;
   float xw=wide?mod(hit+81.3+4.8,9.6)-4.8:mod(hit+78.9+2.4,4.8)-2.4;
   float yw=P.y+travel-(wide?10.52:11.66);
   float pen=.039+.018*travel;
   float radius=wide?3.77:1.81;
   float opening=1.-smoothstep(radius-pen,radius+pen,length(vec2(xw,max(yw,0.))));
   float mullion=min(abs(yw),abs(mod(xw,1.2)-.6));
   if(wide){
     mullion=min(abs(mod(xw+.625,1.25)-.625),min(abs(yw-1.09),abs(yw-2.18)));
   }else if(yw>0.){
     float spoke=abs(sin(10.*atan(yw,xw+.0001)))*length(vec2(yw,xw))*.1;
     mullion=min(yw,min(spoke,abs(length(vec2(yw,xw))-.851)));
   }
   opening*=.35+.65*smoothstep(.016,.022+pen,mullion);
   float daylightReach=exp(-.159*abs(P.z+20.9));
   indirect+=cool*(.24+.84*sat(-n.z))*skylight*daylightReach;
   indirect+=vec3(1.,.8,.63)*skylight*(.09+.13*sat(-n.y));
   key*=.039+2.02*opening;
   if(P.x< -86.5&&P.z< -10.5){
     float shade=exp(-2.*abs(P.x+95.56))+.94*exp(-2.2*abs(P.z+20.68));
     indirect*=1.-.49*sat(shade)*smoothstep(86.5,89.,-P.x)*smoothstep(10.5,12.,-P.z);
   }
   local+=amber*(.067+.11*sat(n.y))*(.5+.5*sq(cos(P.x*.655)));
   if(P.y>13.8)key*=.1;
   // Warm reflected light off the floor and the three adjustable lamps.
   vec3 toLamp=vec3(clamp(P.x,-82.57,-79.9),13.434,-17.14)-P;
   float pool=exp(-.66*dot(toLamp.xz,toLamp.xz));
   float grazing=.22+.78*sat(dot(n,normalize(toLamp)));
   local+=vec3(1.,.701,.453)*(.19+.64*(1.-daylight))*pool*grazing;
   vec3 desk=vec3(-81.772,11.615,-17.239)-P;
   float hood=exp(-4.56*length(desk))*smoothstep(.0,.106,desk.y);
   local+=vec3(1.,.71,.33)*3.47*hood*(.42+sat(n.y));
   vec3 deck=vec3(-95.32,11.507,-16.4)-P;
   local+=vec3(1.,.619,.329)*2.84*exp(-2.64*length(deck))*smoothstep(.0,.16,deck.y);
   vec3 wallPoint=vec3(-95.25,13.107,-16.42)-P;
   local+=vec3(1.,.746,.478)*1.27*exp(-.82*dot(wallPoint,wallPoint))*smoothstep(.0,.4,wallPoint.y);
   indirect+=vec3(1.,.67,.41)*(.12+.23*skylight)*sat(-n.y)*daylightReach;
   if(kind>=14&&kind<=16){
     indirect+=cool*sat(-n.z)*.29*skylight;
     local+=vec3(.09,.064,.044)*(.47+.53*sat(n.z));
   }
 }else if(shop){
   float atrium=smoothstep(22.,26.,abs(P.x))*(1.-smoothstep(3.55,4.8,abs(P.z)));
   float aisle=abs(P.z);
   float front=exp(-.32*abs(aisle-5.1));
   float lamps=sq(cos((abs(P.x)-1.12)*.6713));
   float crossLight=exp(-.23*abs(P.x))*exp(-.12*abs(aisle-16.));
   float downlight=exp(-.21*sq(aisle-3.9)-.115*sq(P.y-1.86));
   vec3 windowLight=cool*skylight*(.12+1.26*atrium+2.34*crossLight);
   key=vec3(1.,.765,.47)*(.22+.33*lamps+.35*front)+windowLight;
   indirect+=cool*(.093+skylight*(.09+.18*atrium+.61*crossLight));
   local+=vec3(1.,.728,.512)*(.074+(.45+.56*lamps)*front+.33*downlight)*(.87+.28*n.y);
   local+=amber*exp(-.61*abs(aisle-7.13)-.86*abs(P.y-1.61))*(1.04+lamps*.68);
 }else{
   vec2 well=P.xz+source.xz*max(0.,17.05-P.y);
   float truss=1.-.55*seam(well.x/4.8,.019)-.24*seam(well.y/1.78,.025);
   float archSky=1.-smoothstep(5.05,6.69,abs(well.y));
   key*=.16+.93*truss*archSky;
   if(cafe)key*=.68;
   if(hall)key*=.73;
   indirect+=skylight*cool*(.22+.09*n.y)*exp(-.015*P.z*P.z);
   vec3 bulbs=vec3(clamp(P.x,-93.43,-84.3),14.35,clamp(P.z,-3.32,3.32))-P;
   float l=length(bulbs);
   float wash=.18+.82*max(.0,dot(n,bulbs/max(.001,l)));
   if(cafe){
     local+=amber*(.061+.70*wash/(1.+.064*l*l));
     local+=vec3(1.,.73,.43)*.32*exp(-1.12*abs(P.x+74.65)-.3*abs(P.z-2.2));
     local+=amber*.16*exp(-1.73*abs(abs(P.z)-6.48));
   }else{
     if(P.x< -90. && P.y<10.36){
       float desk=exp(-.155*sq(P.x+96.)-.21*sq(P.z-.36));
       local+=vec3(1.,.847,.685)*(.047+.145*desk+.116*exp(-abs(P.x+97.87)))
           +amber*.45*exp(-2.3*abs(P.y-9.94)-1.5*abs(P.x+97.96));
       key*=.32;
       indirect*=.81;
       local+=vec3(1.,.664,.313)*1.76*exp(-3.23*length(P-vec3(-96.658,7.054,1.964)));
     }
     float sconce=exp(-1.2*abs(P.y-7.73)-abs(abs(P.z)-6.23)*1.25);
     local+=amber*(.085+1.2*sconce*pow(abs(cos(P.x*.32725)),21.));
   }
 }
 vec3 incoming=vec3(.05),bounce=vec3(0.);
 if(!capturing){
   vec3 ray=boxRay(P,reflected);
   vec3 env=textureLod(radiance,ray,clamp(rough*6.1-.22,.0,6.)).rgb;
   incoming=env;
   bounce=textureLod(radiance,n,6.4).rgb;
   indirect+=min(vec3(.76),bounce)*.275;
 }
 vec3 diffuse=albedo*(1.-metal);
 vec3 light=(indirect+local)*occl+key*(.035+oc1*.965)*(.745+.255*oc2)*sat(dot(n,L));
 vec3 color=light*diffuse;
 color+=gloss(n,v,L,max(.275,rough),f0)*key*oc1*.63;
 color+=fresnel*incoming*(1.-.73*rough)*occl;
 if(bay&&kind>=14&&kind<=16){
   float pane=abs(mod(P.x+81.3+4.8,9.6)-4.8);
   float rim=pow(sat(dot(reflected,normalize(vec3(.53,.12,-1.)))),16.);
   color+=vec3(.127,.145,.16)*rim*skylight*(1.-smoothstep(3.43,3.8,pane))*occl;
 }
 if(kind==12)color*=.56;
 if(kind==7&&slab)color*=.9;
 if(kind==11){
   color+=albedo*vec3(.84,1.,.59)*skylight*(.21+.96*sat(dot(-n,L)))*oc1;
 }
 if(kind==2)color+=pow(1.-nv,3.)*.23*(.5+.5*albedo)*light;
 if(kind==5){
    float l=pow(1.-abs(reflected.y-.21)*.55,28.);
    color+=albedo*(.047+.22*l)*occl;
 }
 if(kind==8){
   float panes=mod(P.x+1.58,4.8);
   float blind=smoothstep(.77,.84,rng(vec3(floor(P.x/4.8),floor(P.y/4.),12.)));
   vec3 back=mix(vec3(.043,.061,.075),vec3(.275,.195,.133),blind);
   color=back*(.33+skylight)*(.87+.27*sin(panes))+incoming*(.21+.71*glancing);
 }
 if(kind==18){
   vec2 delta=P.xz-vec2(-81.3,-17.35);
   vec2 key=mat2(cos(1.34),-sin(1.34),sin(1.34),cos(1.34))*delta;
   float joint=seam(key.x*52./1.22,.027);
   color*=1.-.31*joint;
   color*=.64+.36*smoothstep(.575,.713,key.y);
 }
 float opacity=alpha;
 if(kind==9){color=mix(albedo*.09,incoming,.72);opacity=mix(alpha,.81,glancing);}
 if(emit>.0){
   color=albedo*emit+(1.-.93*smoothstep(.36,1.6,emit))*color;
   if(emit>1.1&&cafe)color*=vec3(1.,.88,.72)*(.64+.42*nv);
 }
 gl_FragColor=vec4(max(vec3(0.),color),opacity);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`
