// World metres, +Y up. Each shell contains a bank of exact drag trajectories.
// The same continuous time controls flight, the glowing cinders, secondary
// breaks, the smoke and the light passed to the quayside and water shaders.
import * as T from 'three'

const period=42, tau=Math.PI*2, gravity=9.81
const v=(x,y,z)=>new T.Vector3(x,y,z)
const wind=v(5.35,0,-1.91)
function flight(p,speed,k,u){
 const d=-Math.expm1(-k*u)/k
 return p.clone().addScaledVector(speed,d).addScaledVector(wind,u-d).addScaledVector(v(0,-gravity,0),(u-d)/k)
}

// The strip follows the analytic tangent. A short extension beyond the head
// rounds off the capsule, keeping even an end-on spark legible at a distance.
const trailVertex=`
attribute vec4 place;
attribute vec4 launch;
attribute vec4 life;
attribute vec4 rgb;
uniform float clock,heightPx,energy,mist;
varying vec4 beam;
varying vec3 radiance;
varying float radial;
const vec3 breeze=vec3(5.35,0.,-1.91);
void main(){
 float age=mod(clock-place.w+84.,42.);
 if(age>life.x || energy<.001){gl_Position=vec4(2.,2.,2.,1.);return;}
 float k=launch.w;
 float tail=min(age,life.y);
 float lag=position.y*tail;
 float t=age-lag;
 vec3 terminal=breeze-vec3(0.,9.81/k,0.);
 float e=exp(-k*t);
 vec3 vel=launch.xyz-terminal;
 vec3 at=place.xyz+terminal*t+vel*((1.-e)/k);
 // Small-scale turbulent deflection of cooling residue, advected east.
 vec3 phase=vec3(life.w)+at.yzx*.19+t*2.56;
 at+=lag*(breeze*.43+sin(phase)*.34)-vec3(0.,.95*lag*lag,0.);
 at+=sin(phase*.37)*min(t,.73)*.24;
 vec4 eye=viewMatrix*vec4(at,1.);
 vec3 tangent=mat3(viewMatrix)*(terminal+vel*e);
 vec2 delta=tangent.xy-tangent.z*(eye.xy/min(-.01,eye.z));
 vec2 forward=normalize(delta+vec2(.0001,0.));
 float px=max(.0001,-2.*eye.z/(projectionMatrix[1][1]*heightPx));
 float width=clamp(life.z/px,1.39,7.);
 float head=position.z;
 float spark=step(0.,head)*max(0.,1.-position.y*7.);
 vec2 perp=vec2(-forward.y,forward.x);
 float scale=width*(.76+.24*spark+head*.42);
 eye.xy+=(perp*position.x+forward*head)*px*scale;
 gl_Position=projectionMatrix*eye;
 float progress=age/life.x;
 float waver=sin(age*(8.+life.w*.08)+life.w);
 float heat=(.85+.15*waver)*smoothstep(0.,.038,age);
 float strobe=.5+.5*sin(age*(26.+life.w*.29)+life.w);
 heat*=mix(1.,.07+1.91*strobe*strobe,step(72.,life.w)*smoothstep(.35,.62,progress));
 float fall=(1.-smoothstep(.63,1.,progress))*(1.-progress*.47);
 if(life.z>1.30)fall=(1.-smoothstep(.97,1.,progress))*(1.-progress*.68);
 float air=exp(-max(.0,-eye.z-80.)*(.00021+.0029*mist));
 float illum=energy*rgb.a*air*heat*fall;
 vec3 burn=mix(rgb.rgb,vec3(1.,.19,.023),smoothstep(.40,.99,progress)*.64);
 radiance=(burn+vec3(.84,.61,.31)*exp(-age*6.))*illum*smoothstep(-1.,3.,at.y);
 float projected=max(0.,length(delta)*lag/(px*width));
 radial=length(at-cameraPosition);
 beam=vec4(position.x,head,position.y,projected);
}`
const trailFragment=`
varying vec4 beam;
varying vec3 radiance;
varying float radial;
void main(){
 float u=clamp(beam.z,0.,1.);
 float r2=beam.x*beam.x+beam.y*beam.y;
 float spark=exp(-beam.w*beam.w*2.2);
 float tail=1.-u;
 float grain=sin(103.*u+radial*2.32+2.4*sin(31.*u+radial*.37));
 float embers=.57+.29*grain+.14*sin(32.*u+radial*1.83);
 float track=pow(tail,1.24)*(.16+.66*exp(-8.*u)+.61*embers);
 float core=exp(-r2*19.)*(track+spark*1.84);
 float glow=exp(-r2*4.3)*(.082*track+.21*spark);
 gl_FragColor=vec4(radiance*(core+glow),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`

// Thousandths of the shell mass detach and travel more slowly than the star.
// These instanced subpixel cinders use four vertices each.
const dustVertex=`
attribute vec4 place,launch,life,rgb;
uniform float clock,heightPx,energy,mist;
varying vec2 uvDisc;
varying vec3 luminanceOut;
void main(){
 float t=mod(clock-place.w+84.,42.);
 if(t>life.x){gl_Position=vec4(2.,2.,2.,1.);return;}
 float k=launch.w;
 float u=t/life.x;
 vec3 breeze=vec3(5.35,0.,-1.91)+vec3(1.3,0.6,.95)*sin(place.yzx*.096+life.w);
 vec3 terminal=breeze-vec3(0.,9.81/k,0.);
 vec3 at=place.xyz+terminal*t+(launch.xyz-terminal)*((1.-exp(-k*t))/k);
 vec4 eye=viewMatrix*vec4(at,1.);
 float px=max(.0001,-2.*eye.z/(projectionMatrix[1][1]*heightPx));
 float flash=sin(life.w+t*(19.+life.w*.3));
 float heat=(.78+.52*flash)*smoothstep(0.,.076,u)*(1.-smoothstep(.37,1.,u));
 float fog=exp(-max(.0,-eye.z-80.)*(.00052+.0029*mist));
 luminanceOut=mix(rgb.rgb,vec3(.78,.13,.02),u*u)*rgb.a*heat*energy*fog*smoothstep(-1.,1.,at.y);
 uvDisc=position.xy;
 eye.xy+=uvDisc*clamp(life.z/px,1.15,3.8)*px;
 gl_Position=projectionMatrix*eye;
}`
const dustFragment=`
varying vec2 uvDisc;
varying vec3 luminanceOut;
void main(){
 float d=dot(uvDisc,uvDisc);
 gl_FragColor=vec4(luminanceOut*(exp(-14.*d)+.076*exp(-3.5*d)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`
const cloudVertex=`
uniform float size,flatten;
varying vec2 coord;
varying vec3 site;
void main(){
 coord=position.xy;
 vec4 at=modelViewMatrix*vec4(0.,0.,0.,1.);
 at.xy+=size*coord*vec2(1.,flatten);
 site=modelMatrix[3].xyz+vec3(size*coord*vec2(1.,flatten),0.)*mat3(viewMatrix);
 gl_Position=projectionMatrix*at;
}`
const cloudFragment=`
varying vec2 coord;
varying vec3 site;
uniform float age,seed,energy,mist;
uniform vec3 hue,source[4],shine[4];
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1013,.1129,.1031));q+=dot(q,q.zxy+19.19);return fract((q.x+q.y)*q.z);}
float noise2(vec2 p){
 vec2 b=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(b),hash(b+vec2(1,0)),f.x),mix(hash(b+vec2(0,1)),hash(b+vec2(1,1)),f.x),f.y);
}
void main(){
 float r2=dot(coord,coord);
 if(r2>1.)discard;
 vec2 q=coord*(3.8+age*.16)+seed;
 float warp=noise2(q*.91+age*.09);
 q+=vec2(.66,1.33)*warp;
 float f=.51*noise2(q)+.26*noise2(2.51*q-age*.23)+.15*noise2(6.1*q+age*.29)+.08*noise2(15.*q+age*.17);
 float volume=smoothstep(.29,.72,f)*exp(-4.2*r2)*(1.-r2);
 vec3 light=vec3(.012,.014,.018);
 for(int i=0;i<4;i++){
  vec3 d=site-source[i];
  light+=(shine[i]+vec3(dot(shine[i],vec3(.095))))*(.66/(1.+dot(d,d)*.00056));
 }
 float glow=exp(-5.3*r2)*(.1+.81*f)*exp(-1.34*age);
 float flare=(exp(-r2*47.)*3.+exp(-r2*3.)*.22)*exp(-7.7*age);
 vec3 smoke=.47*light*volume*(1.-smoothstep(1.3,11.,age));
 vec3 col=smoke+glow*hue*.23+flare*(hue+vec3(.41,.31,.2));
 gl_FragColor=vec4(col*energy,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`

const swatches={
 amber:[0xffa540,0xffca6a,0xff8326],rose:[0xff2752,0xff4969,0xff1639],
 ivory:[0xffe0a7,0xfffff2,0xfff3d9],lake:[0x2bcaff,0x495cff,0x36a7ff],
 jade:[0x15ffab,0x65ffe7,0x38ff75],lilac:[0xad68ff,0xf574ff,0x8b63ff]
}
const additive={transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,forceSinglePass:true}
// time of break, xyz, initial radial speed, style, outside, heart
const cues=[
 [-1.65,-103,112,-305,67,'gold','amber','ivory'],
 [-1.15,141,116,-320,63,'crackle','rose','ivory'],
 [-.68,-9,74,-258,47,'peony','lake','amber'],
 [-.49,-69,64,-281,34,'peony','rose','amber'],
 [-.32,103,95,-303,39,'sphere','ivory','amber'],
 [1.14,81,78,-291,46,'crackle','jade','ivory'],
 [1.82,-119,85,-307,51,'peony','rose','lilac'],
 [2.8,-15,126,-315,68,'crackle','ivory','amber'],
 [4.36,-82,77,-249,42,'sphere','lake','ivory'],
 [4.63,74,81,-257,43,'sphere','lake','ivory'],
 [5.31,2,139,-322,74,'gold','amber','rose'],
 [7.78,126,107,-311,63,'peony','jade','lilac'],
 [8.14,-136,89,-298,53,'ring','rose','jade'],
 [9.5,36,84,-254,40,'crackle','amber','rose'],
 [10.28,-40,126,-297,68,'sphere','lilac','jade'],
 [12.14,-141,115,-318,65,'gold','amber','ivory'],
 [12.52,131,119,-319,64,'gold','amber','ivory'],
 [13.22,6,75,-274,33,'ring','rose','lake'],
 [14.95,-9,144,-332,73,'crackle','rose','ivory'],
 [16.18,97,85,-263,43,'peony','lake','jade'],
 [17.05,-95,99,-283,51,'peony','jade','ivory'],
 [18.03,6,131,-325,66,'gold','amber','lilac'],
 [20.6,-101,125,-305,59,'ring','lake','ivory'],
 [20.91,120,92,-311,55,'sphere','amber','rose'],
 [21.7,-30,92,-265,41,'peony','ivory','jade'],
 [22.51,67,128,-292,56,'crackle','lilac','ivory'],
 [24.04,-117,98,-296,54,'gold','amber','rose'],
 [25.61,106,122,-307,62,'gold','amber','rose'],
 [26.5,-32,103,-257,46,'ring','jade','lake'],
 [27.68,-96,84,-278,44,'peony','rose','ivory'],
 [27.94,122,82,-282,42,'peony','rose','ivory'],
 [28.57,19,136,-295,69,'sphere','amber','lake'],
 [30.58,-133,127,-327,67,'sphere','jade','lilac'],
 [31.28,93,96,-273,47,'ring','lake','ivory'],
 [32.4,4,108,-303,54,'crackle','amber','jade'],
 [33.1,123,128,-326,64,'peony','ivory','rose'],
 [33.88,-116,119,-303,55,'peony','rose','ivory'],
 [34.51,2,91,-261,43,'sphere','lake','lilac'],
 [35.52,-98,89,-298,41,'crackle','amber','ivory'],
 [35.76,104,91,-291,47,'crackle','amber','ivory'],
 [36.1,-10,146,-326,73,'gold','amber','ivory'],
 [36.63,-131,113,-298,57,'gold','amber','ivory'],
 [36.79,132,114,-304,57,'gold','amber','ivory'],
 [37.16,92,68,-249,39,'peony','rose','ivory'],
 [37.23,-87,64,-258,42,'peony','rose','ivory'],
 [38.43,14,94,-277,46,'crackle','amber','ivory']
]

// A pair of working platforms anchors the lift comets above the tide.
// Batch the deck, rub strakes, fenders and launch racks for both pontoons.
function pontoons(stage){
 const pieces={slab:[],post:[],lamp:[]}
 const add=(type,x,y,z,w,h,d,tint,angle=0)=>pieces[type].push({x,y,z,w,h,d,tint,angle})
 const hull=0x333949,steel=0x697581,deck=0x5c5c59,rubber=0x12131c,yellow=0xd78a39
 for(const x of [-63,63]){
  const z=-258
  add('slab',x,-2.53,z,18,1.29,7.1,hull)
  add('slab',x,-1.83,z,18.18,.12,7.25,deck)
  for(const side of [-1,1]){
   const Z=z+side*3.57
   add('slab',x,-2.03,Z,18.11,.12,.14,yellow)
   add('slab',x,-2.22,Z,18.14,.145,.19,rubber)
   add('slab',x,-1.65,Z-side*.27,17.96,.24,.18,hull)
   for(let i=-4;i<=4;i++){
    add('post',x+i*2,-2.38,Z+side*.11,.4,1.25,.4,rubber)
    add('post',x+i*2,-1.71,Z+side*.11,.27,.11,.27,steel)
   }
   for(const sign of [-1,1]){
    const X=x+sign*8.42
    add('post',X,-1.35,Z-side*.58,.25,.82,.25,steel)
    add('post',X,-1.23,Z-side*.58,.266,.18,.266,yellow)
    add('post',X,-.90,Z-side*.58,.37,.09,.37,rubber)
    add('lamp',X,-.73,Z-side*.58,.262,.28,.262,sign===1?0xff4421:0xffcd77)
    add('post',X,-.569,Z-side*.58,.282,.066,.282,steel)
   }
   const center=x+side*7.34
   add('slab',center,-1.11,z,1.77,1.33,3.1,steel)
   add('slab',center,-.42,z,1.86,.12,3.21,hull)
   for(let i=-3;i<=3;i++)add('slab',center+i*.21,-1.11,z+1.554,.042,1.15,.04,rubber)
   for(const sign of [-1,1]){
    const X=x+side*3.51,Z=z+sign*1.39
    add('slab',X,-1.59,Z,3.84,.36,1.31,steel)
    for(let j=-5;j<=5;j++)for(let k=-1;k<2;k++){
     add('post',X+j*.315,-1.15,Z+.34*k,.254,.68,.254,hull,side*-.14)
     add('post',X+j*.315+side*.05,-.81,Z+.34*k,.209,.045,.209,rubber,side*-.14)
    }
    for(let j=0;j<2;j++)add('slab',X,-1.25+j*.227,Z+sign*.57,3.91,.083,.07,j?yellow:hull)
   }
  }
 }
 const batches=[]
 for(const [key,parts] of Object.entries(pieces)){
  const geom=key==='slab'?new T.BoxGeometry():new T.CylinderGeometry(.50,.50,1,10)
  const lamp=key==='lamp'
  const mat=lamp?new T.MeshBasicMaterial({color:new T.Color(8,8,8)}):
    new T.MeshStandardMaterial({metalness:.28,roughness:.64})
  const mesh=new T.InstancedMesh(geom,mat,parts.length)
  const m=new T.Object3D()
  parts.forEach(({x,y,z,w,h,d,tint,angle},i)=>{
   m.position.set(x,y,z);m.rotation.z=angle;m.scale.set(w,h,d);m.updateMatrix()
   mesh.setMatrixAt(i,m.matrix)
   mesh.setColorAt(i,new T.Color(tint))
  })
  mesh.userData.visitOnly=true
  mesh.raycast=()=>{}
  mesh.computeBoundingSphere()
  stage.add(mesh);batches.push(mesh)
 }
 return ()=>{for(const m of batches){m.dispose();m.material.dispose();m.geometry.dispose()}}
}
export function createPyro(world){
 const {s,r}=world
 let seed=960232
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const mix=(a,b)=>a+(b-a)*random()
 const low=world.software||globalThis.matchMedia?.('(pointer:coarse)').matches
 const stage=new T.Group()
 stage.userData.visitOnly=true
 stage.name='Bay fireworks'
 stage.visible=false
 s.add(stage)
 const clearPontoons=pontoons(stage)
 const plane=new T.PlaneGeometry(2,2)
 const uniform={clock:{value:0},energy:{value:1},heightPx:{value:900},mist:{value:0}}
 const material=new T.ShaderMaterial({...additive,vertexShader:trailVertex,fragmentShader:trailFragment,uniforms:uniform})
 const dustMat=new T.ShaderMaterial({...additive,vertexShader:dustVertex,fragmentShader:dustFragment,uniforms:uniform})
 const flashes=Array.from({length:4},()=>({position:v(0,0,0),color:new T.Color(0),power:0}))
 const reflections=Array.from({length:8},()=>({position:v(0,0,0),color:new T.Color(0),power:0}))
 const source={value:flashes.map(f=>f.position)}
 const shine={value:flashes.map(f=>f.color)}
 const strip=[],indices=[]
 const segments=low?11:17
 for(let i=-1;i<=segments;i++){
  const t=Math.max(i/segments,0)**1.72
  strip.push(-1,t,i<0?1:0,1,t,i<0?1:0)
  const n=2*i
  if(i>=0)indices.push(n,n+1,n+2,n+1,n+3,n+2)
 }
 const cross=new T.Float32BufferAttribute(strip,3),index=new T.Uint16BufferAttribute(indices,1)
 function shape(records,dust=false){
  const g=new T.InstancedBufferGeometry()
  g.setAttribute('position',dust?plane.attributes.position:cross)
  g.setIndex(dust?plane.index:index)
  for(const [i,attr] of ['place','launch','life','rgb'].entries())g.setAttribute(attr,new T.InstancedBufferAttribute(new Float32Array(records[i]),4))
  g.instanceCount=records[0].length/4
  const obj=new T.Mesh(g,dust?dustMat:material)
  obj.frustumCulled=false
  obj.renderOrder=9
  obj.raycast=()=>{}
  stage.add(obj)
  return obj
 }
 function spray([start,x,y,z,speed,type,outer,inner]){
  const pick=name=>new T.Color(swatches[name][Math.floor(random()*3)])
  const plume=type==='gold',scatter=type==='crackle',hoop=type==='ring'
  const center=v(x,y,z),hue=pick(outer).lerp(pick(inner),.22)
  const u={energy:uniform.energy,mist:uniform.mist,source,shine,flatten:{value:1},size:{value:0},age:{value:0},seed:{value:random()*99},hue:{value:hue}}
  const smoke=new T.Mesh(plane,new T.ShaderMaterial({...additive,uniforms:u,vertexShader:cloudVertex,fragmentShader:cloudFragment}))
  smoke.frustumCulled=false
  smoke.renderOrder=8
  smoke.raycast=()=>{}
  stage.add(smoke)
  const deposits=[[],[],[],[]]
  let data=[[],[],[],[]]
  function particle(p,delay,s,k,duration,tail,width,c,intensity,dust=false){
   const phase=100*random()
   if(low&&phase<(dust?73:47)&&width<1.3)return
   const rec=dust?deposits:data
   rec[0].push(p.x,p.y,p.z,start+delay)
   rec[1].push(s.x,s.y,s.z,k)
   rec[2].push(duration,tail,width,phase)
   rec[3].push(c.r,c.g,c.b,intensity)
  }
  function unit(){
   const a=random()*tau,m=mix(-1,1),w=Math.sqrt(1-m*m)
   return v(w*Math.cos(a),m,w*Math.sin(a))
  }
  function momentum(speed,k,t){
   const f=Math.exp(-k*t)
   const drift=speed.clone().multiplyScalar(f).addScaledVector(wind,1-f)
   drift.y-=gravity*(1-f)/k
   return drift
  }
  // Detached burning fragments inherit the local tangent but arrest much
  // faster than the dense parent. Their wind drift gives long hanging wakes.
  function cascade(startPoint,offset,vel,k,life,number,color){
   for(let i=0;i<number;i++){
    const t=mix(.025,.99)*life
    const pos=flight(startPoint,vel,k,t)
    const motion=momentum(vel,k,t).multiplyScalar(mix(.19,.87)).addScaledVector(unit(),mix(.31,3.19))
    particle(pos,offset+t,motion,mix(1.85,4.1),mix(.31,1.63),0,mix(.19,.69),pick(color),mix(.53,3.22),true)
   }
  }
  const tilt=mix(-.7,.45)
  const count=hoop?87:plume?141:scatter?111:145
  const drift=v(mix(-8,9),mix(-4,8),mix(-4,4))
  // Several related stars leave each ridge of a fragmented shell. Each
  // shoulder has a distinct opening angle, velocity, color and burn time.
  for(let j=0;j<count;j++){
   const angle=j*2.399963+mix(-.14,.14)
   const dir=hoop&&j<57?v(Math.cos(angle),Math.sin(angle),mix(-.11,.11)).applyAxisAngle(v(1,0,0),tilt):unit()
   if(plume)dir.y=dir.y*.82+.21
   const s0=speed*(hoop?mix(1.02,1.24):plume?mix(.89,1.47):mix(.77,1.59))
   const vel=dir.multiplyScalar(s0).add(drift)
   const k=plume?mix(.77,1.08):mix(.61,.94)
   const end=plume?mix(3.35,6.54):mix(1.47,3.1)
   const tail=plume?mix(1.59,3.1):type==='peony'?mix(.17,.78):mix(.6,1.34)
   const delay=mix(0,.12)
   const col=pick(random()<.14?inner:outer)
   const w=mix(.45,1.03)
   particle(center,delay,vel,k,end,tail,w,col,mix(1.31,3.88))
   if(random()<.5){
    const twin=vel.clone().multiplyScalar(mix(.89,1.08)).addScaledVector(unit(),mix(.8,3.1))
    particle(center,delay+.018,twin,k,end*mix(.62,.98),tail*.7,w*.7,col,mix(.39,1.85))
   }
   cascade(center,delay,vel,k,end,plume?25:9,plume?'amber':j%4?'ivory':outer)
   // At selected points down the flight, a parent opens again into a small
   // irregular sphere. This preserves the local drift and momentum.
   if(j%(scatter?7:plume?17:29)===0){
    const t=plume?mix(1.46,3.61):mix(.64,1.47)
    const offset=delay+t
    const origin=flight(center,vel,k,t)
    const motion=momentum(vel,k,t)
    for(let a=0;a<(scatter?26:12);a++){
     const child=motion.clone().multiplyScalar(.61).addScaledVector(unit(),mix(4,scatter?22:12))
     particle(origin,offset+mix(0,.056),child,1.36,mix(.32,1.08),mix(.08,.37),mix(.36,.83),pick(a%3?inner:'ivory'),mix(.57,3.81))
    }
   }
  }
  // Asymmetric break clusters, displaced from the center by inertia.
  const clusters=plume?2:hoop?1:4
  for(let j=0;j<clusters;j++){
   const d=unit().multiplyScalar(speed*mix(.33,1.13))
   const t=mix(.18,.58)
   const p=flight(center,d,.4,t)
   const color=j===0?inner:j===1?outer:'ivory'
   for(let h=0;h<61;h++){
    const vel=unit().multiplyScalar(mix(6,33)).addScaledVector(d,.21)
    particle(p,t+mix(0,.13),vel,mix(.74,1.24),mix(.56,1.94),mix(.16,.68),mix(.31,.76),pick(color),mix(.72,3.43))
   }
  }
  const stars=shape(data)
  data=[[],[],[],[]]
  // Fan volleys from a common barge lean across one another. Lift comets
  // leave wakes through a low layer of smoke above the launch positions.
  const base=v(Math.sign(x)*63,-1.85,-258)
  const ascent=Math.sqrt(y)*.32,drag=.24,travel=-Math.expm1(-ascent*drag)/drag
  const initial=center.clone().sub(base).addScaledVector(wind,-(ascent-travel))
  initial.y+=gravity*(ascent-travel)/drag
  initial.multiplyScalar(1/travel)
  particle(base,-ascent,initial,drag,ascent,.76,1.32,pick('ivory'),4.5)
  cascade(base,-ascent,initial,drag,ascent,265,'amber')
  if(plume||scatter){
   for(let i=-3;i<=3;i++){
    const t=mix(-1.65,-1.18)
    const vel=v(i*14+mix(-3,3),mix(61,72)-2*Math.abs(i),mix(-24,7))
    const life=mix(1.96,2.76)
    particle(base,t,vel,.64,life,1.16,1.14,pick('amber'),4.98)
    cascade(base,t,vel,.64,life,115,'amber')
    for(let j=0;j<7;j++)particle(base,t+mix(0,.14),vel.clone().addScaledVector(unit(),mix(1,4)),mix(.72,.95),life*mix(.6,1),.79,.54,pick('amber'),mix(.94,2.7))
   }
  }
  const lift=shape(data)
  const dust=shape(deposits,true)
  return {smoke,lift,stars,dust,start,ascent,center,hue,plume,u,speed}
 }
 const shells=cues.map(spray)
 // Slowly dispersing launch clouds lie low above the bay and pick up fresh
 // light from lift sparks. Sample past launch times so seeking stays exact.
 const wakes=[]
 for(const side of [-1,1])for(let layer=0;layer<3;layer++){
  const u={energy:uniform.energy,mist:uniform.mist,source,shine,size:{value:32+layer*17},
   flatten:{value:.36+layer*.11},age:{value:1.28},seed:{value:40+layer*9+side},hue:{value:new T.Color()}}
  const mesh=new T.Mesh(plane,new T.ShaderMaterial({...additive,uniforms:u,vertexShader:cloudVertex,fragmentShader:cloudFragment}))
  mesh.frustumCulled=false
  mesh.renderOrder=8
  mesh.raycast=()=>{}
  stage.add(mesh)
  wakes.push({mesh,side,layer,u})
 }
 const size=new T.Vector2()
 function update(t,enabled,strength=1,fog=0){
  stage.visible=!!enabled&&strength>0
  for(const f of flashes){f.color.setScalar(0);f.power=0}
  for(const f of reflections){f.color.setScalar(0);f.power=0}
  if(!stage.visible)return
  uniform.clock.value=t%period
  uniform.energy.value=strength
  uniform.mist.value=fog
  uniform.heightPx.value=r.getDrawingBufferSize(size).y
  for(const {side,layer,u,mesh} of wakes){
   const phase=uniform.clock.value*tau/period
   const x=side*63+layer*16+Math.sin(phase*4+side+layer)*5
   mesh.position.set(x,3+layer*7+2*Math.sin(phase*3+layer),-260-layer*6)
   let power=0
   for(const {start,ascent,center,plume} of shells){
    if(Math.sign(center.x)!==side)continue
    const dt=(uniform.clock.value-start+84+ascent)%period
    power+=Math.exp(-Math.abs(dt-.22-layer*.57)*2.1)
    if(plume)power+=2*Math.exp(-Math.abs(dt-ascent+1.27-layer*.27)*2.5)
   }
   u.hue.value.setRGB(1.,.48,.14).multiplyScalar(power*(2.73-layer*.56))
   u.seed.value=40+layer*9+side+.28*Math.sin(phase*4+layer)
  }
  for(const shell of shells){
   const {smoke,stars,dust,lift,start,center,hue,ascent,plume,u,speed}=shell
   const age=(uniform.clock.value-start+84+ascent)%period-ascent
   lift.visible=age<1.88
   stars.visible=age>=0&&age<(plume?6.68:3.42)
   dust.visible=age<(plume?8.42:4.92)
   smoke.visible=age>=0&&age<11
   if(!smoke.visible)continue
   smoke.position.copy(center).addScaledVector(wind,age*1.34)
   smoke.position.y+=age*1.75
   u.age.value=age
   u.size.value=23+speed*(1-Math.exp(-1.38*age))+age*4.1
   const power=strength*(1.53*Math.exp(-age*6.7)+.59*Math.exp(-age*(plume?.62:.94)))
   // Water integrates a larger fraction of the sky than an individual
   // smoke cloud. Keep dimmer trails in the mirror as fresh shells open.
   const reflected=strength*(.92*Math.exp(-age*5.9)+.85*Math.exp(-age*(plume?.47:.88)))*(1-Math.exp(-age*17))
   let weakest=reflections[0]
   for(const f of reflections)if(f.power<weakest.power)weakest=f
   if(reflected>weakest.power){
    weakest.position.copy(smoke.position)
    weakest.position.y-=Math.min(45,3.75*age*age)
    weakest.color.copy(hue).multiplyScalar(reflected)
    weakest.power=reflected
   }
   let dim=flashes[0]
   for(const f of flashes)if(f.power<dim.power)dim=f
   if(dim.power>=power)continue
   dim.position.copy(smoke.position)
   dim.color.copy(hue).multiplyScalar(power)
   dim.power=power
  }
 }
 function dispose(){
  stage.removeFromParent()
  clearPontoons()
  for(const {stars,lift,dust,smoke} of shells){stars.geometry.dispose();lift.geometry.dispose();dust.geometry.dispose();smoke.material.dispose()}
  for(const {mesh} of wakes)mesh.material.dispose()
  material.dispose();dustMat.dispose();plane.dispose()
 }
 return {update,dispose,flashes,reflections}
}
