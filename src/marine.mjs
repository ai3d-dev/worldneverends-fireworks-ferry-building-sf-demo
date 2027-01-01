// World-space weather on the existing linear HDR scene and depth buffer.
import * as T from 'three'
const functions=`
uniform float bayRain,bayFog,baySeconds,bayNight;
uniform vec3 burstCentre[4],burstTint[4],bayAir;
float ringlet(vec2 q,float offset){
 vec2 cell=floor(q);
 float seed=hash12(cell+offset);
 vec2 centre=.26+.48*vec2(hash12(cell+3.46),hash12(cell-12.1));
 float t=fract(baySeconds*(1.4+seed)+seed*5.82);
 float delta=length(fract(q)-centre)-.23*t;
 return sin(delta*93.)*exp(-abs(delta)*31.)*(1.-t)*smoothstep(0.,.1,t)*smoothstep(0.,.13,seed);
}
// Search for a reflection in the opaque frame above the plane and refine the
// first depth intersection. Offscreen surfaces fall back to skylight.
vec3 projectedRay(vec3 p,vec3 reflected,vec2 q,float d,float maxReach,vec3 fallback,float finish){
 vec3 start=(p-basis[3].xyz)*mat3(basis);
 vec3 stepDir=reflected*mat3(basis);
 vec3 bounce=fallback;
 float last=.12;
 float phase=finish>.0?.5:hash12(floor(q*120.));
 for(int j=0;j<12;j++){
   float u=(float(j)+.6+phase*.58)/12.;
   float t=(finish>.0?.15:.2)+u*u*min(maxReach,12.+d*3.);
   vec3 at=start+stepDir*t;
   vec4 point=proj*vec4(at,1.);
   vec2 uv=.5+.5*point.xy/point.w;
   if(any(lessThan(uv,vec2(.0)))||any(greaterThan(uv,vec2(1.)))||point.w<=0.)break;
   float behind=pointAt(uv).z-at.z;
   if(behind>0.&&behind<.65+.44*t&&t*reflected.y>.135){
     for(int k=0;k<3;k++){
       float mid=.5*(last+t);
       vec3 probe=start+stepDir*mid;
       vec4 pp=proj*vec4(probe,1.);
       vec2 tex=.5+.5*pp.xy/pp.w;
       if(pointAt(tex).z>probe.z){t=mid;uv=tex;}else last=mid;
     }
     float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
     float z=-pointAt(uv).z;
     float gain=smoothstep(.0,.08,edge)*smoothstep(.0,.3,z+start.z);
     vec3 surface=texture2D(hdr,uv).rgb;
     if(finish>.0){
       vec2 offset=vec2(.68,.96)*finish*min(8.,t*.92)/size;
       vec2 lateral=vec2(-offset.x,offset.y);
       surface=(surface+texture2D(hdr,uv+offset).rgb+texture2D(hdr,uv-offset).rgb+
         texture2D(hdr,uv+lateral).rgb+texture2D(hdr,uv-lateral).rgb)*.2;
     }
     bounce=mix(bounce,min(vec3(5.),surface),gain);
     break;
   }
   last=t;
 }
 return bounce;
}
vec3 wetStreet(vec3 col,vec3 p,vec3 ray,float d){
 vec2 q=p.xz;
 float thin=n2(q*.54+1.37*n2(q*2.13))*.57+n2(q*2.72)*.28+n2(q*14.3)*.15;
 float puddle=smoothstep(.57-.21*bayRain,.71-.17*bayRain,thin);
 float ring=0.;
 if(d<32.)ring=(ringlet(q*2.34,.0)+ringlet(q*3.24+.42,13.))*(1.-smoothstep(12.,32.,d));
 float fine=n2(q*17.+vec2(.72,-.31)*baySeconds)-.5;
 float wobble=(n2(q*3.4)-.5)*.038+fine*.056+ring*.107;
 vec3 reflected=reflect(ray,normalize(vec3(.32*wobble,1.,wobble)));
 vec3 bounce=projectedRay(p,reflected,q,d,120.,bayAir*.44,0.);
 float fresnel=.115+.62*pow(1.-clamp(-ray.y,0.,1.),4.);
 float w=bayRain*(.28+.7*puddle);
 col*=1.-bayRain*(.21+.26*thin);
 col=mix(col,bounce*vec3(.83,.89,.96),w*fresnel);
 col+=max(ring,0.)*w*(.035+.29*bayAir);
 return col;
}
vec3 coastalWeather(vec3 col,vec3 viewPos,float d,float jitter){
 vec3 eye=basis[3].xyz;
 vec3 ray=mat3(basis)*viewPos/max(.0001,d);
 vec3 p=eye+d*ray;
 float ground=1.-smoothstep(.24,.34,abs(p.y));
 bool outdoors=abs(p.z)>22.9||abs(p.x)>101.;
 bool water=abs(p.y+2.4)<.47&&p.z<17.;
 vec3 n=cross(dFdx(viewPos),dFdy(viewPos));
 n=mat3(basis)*n/max(.00000001,length(n));
 // The eye adapts to the darker room. Preserve detail in the bright
 // exterior and keep the backlit stone reveals legible.
 if(eye.z< -7.&&eye.z> -20.8&&eye.x< -6.&&eye.x> -95.7&&eye.y>10.37&&eye.y<14.56){
   float adapt=smoothstep(7.,9.,-eye.z)*smoothstep(-20.8,-20.,eye.z);
   float window=smoothstep(21.45,22.,-p.z)*adapt*(1.-bayNight);
   col=col*(1.+.71*window)+vec3(.048,.066,.074)*window;
   if(p.z< -20.76&&p.z> -21.46&&p.y<14.5&&p.y>10.37&&abs(n.y)<.8){
     col+=vec3(.039,.033,.024)*adapt*(.29+.71*(1.-bayNight))*smoothstep(.009,.117,col.g);
   }
 }
 // Low-sheen stone and polished concrete. Omit the lounge rugs.
 if(!outdoors&&abs(p.z)<6.7&&n.y>.93&&ray.y<-.072&&d<26.){
   bool stone=abs(p.y-10.37)<.014||abs(p.y-5.66)<.039;
   bool concrete=abs(p.y-.05)<.026;
   if(stone||concrete){
     vec2 grain=vec2(n2(p.xz*14.),n2(p.xz*8.5+1.6))-.5;
     vec3 refl=reflect(ray,normalize(vec3(grain.x*.011,1.,grain.y*.018)));
     vec3 bounce=projectedRay(p,refl,p.xz,d,14.,col,1.);
     float sheen=(concrete?.046:.074)+.17*pow(1.+ray.y,3.);
     col=mix(col,bounce,sheen*(1.-smoothstep(16.,26.,d)));
   }
 }
 if(ground>.0&&bayNight>.0&&abs(p.x)<138.&&outdoors){
   float x=mod(p.x,20.)-10.;
   vec2 radii=vec2(p.z-42.5,p.z-72.63);
   float dist2=x*x+min(radii.x*radii.x,radii.y*radii.y);
   float lamps=1.35*exp(-dist2*.035);
   float door=exp(-abs(p.z-23.)*.28)*(.4+.6*pow(abs(cos(.39*p.x)),4.));
   col+=vec3(.095,.055,.024)*ground*(door+lamps)*(1.-smoothstep(131.,138.,abs(p.x)))*(.43+min(1.1,length(col)*5.));
 }
 if(bayRain>.001&&ground>.01&&n.y>.88&&ray.y<-.025&&outdoors&&d<130.){
   col=mix(col,wetStreet(col,p,ray,d),ground*(1.-smoothstep(90.,130.,d)));
 }
 if(water&&bayRain>.0&&d<50.){
   float wave=ringlet(p.xz*1.26,19.)+ringlet(p.xz*2.04,37.);
   col+=max(0.,wave)*(.19*bayAir+.013)*(1.-smoothstep(19.,50.,d))*bayRain;
 }
 vec3 fire=vec3(0.);
 for(int i=0;i<4;i++){
   vec3 power=burstTint[i];
   if(dot(power,power)<.000001)continue;
   vec3 toLight=burstCentre[i]-p;
   if(d<1300.){
     float facing=max(0.,dot(n,normalize(toLight)));
     float energy=12000./(8500.+dot(toLight,toLight));
     col+=power*(.018+.72*min(col,vec3(.66)))*(.17+.83*facing)*energy;
   }
   vec3 toBurst=burstCentre[i]-eye;
   float l=dot(ray,toBurst);
   vec3 perp=toBurst-l*ray;
   float haze=exp(-dot(perp,perp)/4800.)*smoothstep(0.,56.,l)*smoothstep(-95.,5.,d-l);
   fire+=power*haze;
 }
 // Integrate fog only as far as the first visible surface. Clipping to the
 // marine layer keeps a high-altitude camera from stepping over narrow banks.
 float fog=bayFog;
 if(fog>.0001||bayRain>.001){
   float reach=min(d,1060.);
   float lo=0.;float hi=reach;
   if(abs(ray.y)>.001){
     float a=(-8.-eye.y)/ray.y,b=(38.+64.*fog-eye.y)/ray.y;
     lo=max(0.,min(a,b));hi=min(reach,max(a,b));
   }
   float optical=0.;
   if(hi>lo&&fog>.0001){
     vec3 wind=vec3(3.65,.0,-1.52)*baySeconds;
     float stride=(hi-lo)/10.;
     for(int j=0;j<10;j++){
       vec3 q=eye+ray*(lo+(float(j)+.37+.26*jitter)*stride)-wind;
       vec2 uv=(q.xz+q.y*vec2(.97,-.7))*.0089;
       float bank=n2(uv+vec2(-6.,2.8));
       float whorl=n2(uv*2.66+bank*1.08+vec2(.011*baySeconds,q.y*.015));
       float billow=n2(uv*6.18+whorl*1.62);
       float f=.53*bank+.31*whorl+.16*billow;
       float top=8.+fog*38.+(bank-.5)*50.+(whorl-.5)*22.;
       float layer=(1.-smoothstep(top-8.,top+21.,q.y));
       float banks=.12+1.28*smoothstep(.21,.78,f);
       optical+=banks*layer*(.0018+.0115*fog)*stride*fog;
     }
   }
   optical+=reach*(bayRain*.00142+fog*.00033);
   float forward=pow(max(0.,dot(sunDir,ray)),5.);
   vec3 air=bayAir*(.88+.17*max(0.,ray.y))+.05*sunTint*forward;
   air+=fire*.088;
   float through=exp(-optical);
   if(d>1060.)through=max(through,.46*smoothstep(.12,.8,dot(fire,vec3(1.))));
   col=col*through+(1.-through)*air;
 }
 return col+.013*fire;
}
`
// Compute the off-screen radiance of the airborne shells on the same
// displaced water surface as the reflected boats. The slope, local swell,
// shoreline occlusion and Fresnel term are supplied by the WNE water pass.
// Narrow glints move with the ripples while the unresolved scatter below
// them is integrated over a wider angular lobe.
const glints=`
  if(bayShow>.0){
    vec2 fwd=-normalize(eye.xz+vec2(.0001));
    vec2 side=vec2(fwd.y,-fwd.x);
    // Three short wave trains, each travelling at a distinct gravity-wave
    // phase speed. Cut the fine bands progressively at the pixel footprint.
    vec2 sea=wPosition.xz;
    vec2 loc=sea+.78*gradient+
      vec2(.16,.085)*sin(sea.yx*vec2(2.25,1.89)-tick*2.76+swell.ww)+
      vec2(.36,.29)*sin(sea.yx*vec2(.76,.67)+tick*1.53+swell.ww);
    vec3 kx=vec3(.67,-1.59,2.48),kz=vec3(2.36,4.36,8.72);
    vec3 phase=kx*loc.x+kz*loc.y-tick*sqrt(9.81*sqrt(kx*kx+kz*kz))+swell.w;
    float footprint=length(fwidth(wPosition.xz));
    phase+=vec3(.77,.95,1.22)*sin(dot(sea,vec2(.39,.62))-tick+phase.zxy*.41);
    vec3 bands=cos(phase)*vec3(.083,.096,.065);
    bands*=1.-.85*smoothstep(vec3(.95,.51,.23),vec3(3.02,1.68,.75),vec3(footprint));
    vec2 ripple=vec2(dot(bands,kx/kz),dot(bands,vec3(1.)));
    vec3 facets=normalize(waterNormal+vec3(ripple.x,0.,ripple.y));
    vec3 aim=reflect(-eye,facets);
    float pitch=dot(gradient+ripple,fwd);
    float roll=dot(gradient,side);
    float swellCrest=clamp(.58+.68*swell.w+.37*swell.z,.12,1.36);
    float distanceScale=smoothstep(95.,340.,length(cameraPosition-wPosition));
    float facet=clamp(.91+.42*roll+2.16*pitch,.3,1.32)*(.21+swellCrest);
    float fres=.48+.32*fresnel+.27*(1.-eye.y);
    for(int i=0;i<8;i++){
      vec3 color=burstTint[i];
      if(dot(color,color)<.00001)continue;
      vec3 site=burstCentre[i]-wPosition;
      vec3 incident=normalize(site);
      float reach=dot(incident.xz,fwd);
      if(reach<.08)continue;
      vec3 ideal=normalize(eye+incident);
      float azimuth=dot(incident.xz,side);
      float bank=dot(waterNormal.xz,side);
      float crossSlope=azimuth+bank*(eye.y+incident.y)*.74;
      float rise=dot(waterNormal.xz-ideal.xz,fwd);
      float density=exp(-41.*crossSlope*crossSlope-11.*rise*rise);
      float spot=clamp(dot(aim,incident),0.,1.);
      float sharp=pow(spot,276.-85.*distanceScale);
      float middle=pow(spot,85.);
      float gleam=exp(-68.*azimuth*azimuth);
      float streak=.14*density+1.65*middle+6.52*sharp;
      float source=clamp(44500./(22500.+dot(site,site)),.32,1.08);
      vec3 fireColor=color*(.28+.72*color/max(.001,max(max(color.r,color.b),color.g)));
      water+=fireColor*fres*facet*source*streak*(.54+.88*gleam);
    }
  }
`
function installGlints(scene,uniforms){
 const seen=new Set()
 scene.traverse(obj=>{
   for(const mat of [].concat(obj.material||[])){
     if(seen.has(mat)||!(mat.defines&&('WATER_MIRROR' in mat.defines)))continue
     seen.add(mat)
     const old=mat.onBeforeCompile, key=mat.customProgramCacheKey()
     mat.customProgramCacheKey=()=>key+'/glints'
     mat.onBeforeCompile=function(shader,r){
       old.call(this,shader,r)
       Object.assign(shader.uniforms,uniforms)
       const anchor='outgoingLight=mix(outgoingLight,water,topFace);'
       if(!shader.fragmentShader.includes(anchor))throw Error('Missing water shader anchor')
       shader.fragmentShader='uniform float bayShow;uniform vec3 burstCentre[8],burstTint[8];\n'+shader.fragmentShader.replace(anchor,glints+anchor)
     }
     mat.needsUpdate=true
   }
 })
}
export function marineLens(world,pyro){
 const {film,s}=world
 const clock={value:0},rain={value:0},night={value:0},fog={value:0},tint={value:new T.Color()}
 const mat=film.resolveMaterial
 const marker='if(any(isnan(col))'
 if(!mat||!mat.fragmentShader.includes(marker))throw Error('Incompatible player lens')
 const u={bayNight:night,baySeconds:clock,bayRain:rain,bayAir:tint,bayFog:fog,
   burstCentre:{value:pyro.flashes.map(f=>f.position)},burstTint:{value:pyro.flashes.map(f=>f.color)}}
 const bayShow={value:0}
 installGlints(s,{bayShow,burstCentre:{value:pyro.reflections.map(f=>f.position)},burstTint:{value:pyro.reflections.map(f=>f.color)}})
 Object.assign(mat.uniforms,u)
 mat.fragmentShader=mat.fragmentShader.replace('void main(){',()=>functions+'\nvoid main(){')
   .replace(marker,'col=coastalWeather(col,pos,dist,jitter);\n'+marker)
 mat.needsUpdate=true
 const sky=s.children.find(o=>o.userData.sky&&o.material.uniforms?.clouds)
 if(sky){
   sky.material.defines.BAY_WEATHER=1
   sky.material.uniforms.cloudShift={value:new T.Vector2()}
   sky.material.needsUpdate=true
 }
 let reflection=-1
 return {night,rain,update(t,state){
   bayShow.value=+state.fireworks
   clock.value=t;rain.value=state.rain;night.value=+(state.light==='night');fog.value=state.fog
   const dark=night.value
   if(dark)tint.value.setRGB(.028,.047,.089).multiplyScalar(1-.33*state.rain)
   else if(state.light==='low')tint.value.setRGB(.8,.55,.41).multiplyScalar(1-.46*state.rain)
   else tint.value.setRGB(.62,.715,.795).multiplyScalar(1-.47*state.rain)
   sky?.material.uniforms.cloudShift.value.set(.022*t,-.009*t).multiplyScalar(Math.min(1,state.rain+state.fog+dark))
   const id=Math.floor(t*(state.fireworks?18:1.4))
   if(id!==reflection&&(state.fireworks||state.fog||state.rain||dark)){
     world.invalidateReflection?.();reflection=id
   }
 }}
}
