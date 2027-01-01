// All evaluation is analytic. No images, atlas coordinates, sampled noise or
// material maps. The renderer still manages its own lighting and depth targets.
const helpers=`
varying vec3 quayWorld;
uniform float nightLevel,wetLevel;
float salt(vec3 p){
 p=fract(p*vec3(.1031,.11369,.13787));
 p+=dot(p,p.yxz+19.19);return fract((p.x+p.y)*p.z);
}
float field(vec3 p){
 vec3 q=floor(p),a=fract(p);a=a*a*(3.-2.*a);
 vec2 e=vec2(0.,1.);
 return mix(mix(mix(salt(q),salt(q+e.yxx),a.x),mix(salt(q+e.xyx),salt(q+e.yyx),a.x),a.y),
            mix(mix(salt(q+e.xxy),salt(q+e.yxy),a.x),mix(salt(q+e.xyy),salt(q+e.yyy),a.x),a.y),a.z);
}
float stripe(float u,float thick){
 float k=max(0.0002,fwidth(u));
 return (1.-smoothstep(max(0.,thick-k*.47),thick+k*.65,abs(fract(u+.5)-.5)))*min(1.,thick*2.2/k);
}
`
const stone=`
vec3 q=quayWorld;
float pixel=max(length(dFdx(q)),length(dFdy(q)));
vec3 N=normalize(cross(dFdx(q),dFdy(q)));
vec2 panel=abs(N.y)>.75?q.xz:vec2(abs(N.z)>.65?q.x:q.z,q.y);
float patina=field(q*.48)*.49+field(q*2.7)*.29+field(q*13.8)*.22;
float band=field(vec3(panel.x*4.,q.y*.24,panel.y*.24));
float grain=(field(q*55.)-.5)*(1.-smoothstep(.01,.085,pixel));
float warm=patina-.5;
float shade=1.;
if(abs(N.y)>.90 && q.y<.19){
 float road=step(q.y,-.055);
 float runoff=field(q*vec3(.051,1.,1.26));
 float stains=field(q*.117);
 float joint=max(stripe(q.x/1.55,.0033),stripe(q.z/.82,.005));
 float aggregate=salt(vec3(floor(q.xz*129.),16.))-.5;
 float slab=salt(vec3(floor(q.x/1.55),floor(q.z/.82),2.))-.5;
 float treads=exp(-8.*pow(abs(abs(mod(q.z+1.84,3.68)-1.84)-.85),2.));
 shade=mix(1.-.4*joint+.17*slab,1.-.18*treads+.24*(runoff-.5),road);
 shade*=.83+.27*stains+.32*aggregate*(1.-smoothstep(.01,.09,pixel));
 warm*=2.;
}else if(abs(N.y)<.45 && abs(q.x)<110. && abs(q.z)<24. && q.y>0. && (q.y<18. || abs(q.x)>5.4)){
 float rows=panel.y/.484;
 float cols=panel.x/1.169+floor(rows)*.5;
 float stoneID=salt(vec3(floor(rows),floor(cols),3.));
 float joint=max(stripe(rows,.006),stripe(cols,.0024));
 float algae=1.-smoothstep(0.,.87+patina*.67,q.y);
 shade=.922+.135*stoneID-.29*joint-.25*algae;
 shade*=.947+.14*band;
 shade*=1.-.085*smoothstep(.7,.91,band)*smoothstep(0.,.5,fract(rows));
}
if(q.y<.25&&abs(N.y)>.88&&(abs(q.z)>22.9||abs(q.x)>101.))shade*=1.-wetLevel*.34;
diffuseColor.rgb*=max(.36,shade*(.99+.24*warm+.22*grain))*vec3(1.+.07*warm,1.,1.-.12*warm);
`
const glass=`
// Each pane reflects an approximate opposing street canyon and a brighter
// strip of sky. Interior shades sit behind the face at varying heights.
vec3 q=quayWorld;
vec3 N=normalize(cross(dFdx(q),dFdy(q)));
vec3 eye=normalize(q-cameraPosition);
vec3 ray=reflect(eye,N);
float across=abs(N.x)>.67?q.z:q.x;
float geo=step(65.,q.z);
float pitch=mix(1.22,3.86,geo);
vec2 row=vec2(across/pitch,q.y/pitch);
float key=salt(vec3(floor(row),floor(dot(abs(N),q)*.72)));
float storey=salt(vec3(floor(row.y),floor(dot(N,q)),1.));
float glint=field(q*.114);
float angle=atan(ray.x,ray.z);
float r1=floor(angle*18.);
float skyline=.026+.138*salt(vec3(r1,2.,6.))+.11*field(vec3(r1*.2,8.,4.));
skyline*=1.-smoothstep(45.,185.,q.y);
float clearSky=smoothstep(skyline-.03,skyline+.03,ray.y+q.y*.0028);
float v=fract(row.y);
float blind=step(.78,key)*smoothstep(.38+.3*storey,.405+.3*storey,v);
float fresnel=pow(1.-clamp(dot(-eye,N),0.,1.),4.);
float detail=1.-smoothstep(.22,.89,fwidth(row.x)+fwidth(row.y));
float mullion=max(stripe(row.x*2.,.016),stripe(row.y,.009))*detail;
float lamp=step(.957,key)*step(.45,storey);
float streak=field(vec3(across*2.6,q.y*.23,1.));
diffuseColor.rgb*=vec3(.83,.99,1.07)*(.75+.34*glint+.18*streak+.3*storey);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.4,.355,.28),.33*blind*detail);
diffuseColor.rgb*=1.-.32*mullion;
vec3 facade=vec3(.04,.068,.093)*(.52+glint);
vec3 horizon=vec3(.41,.62,.86)*(.8+.3*key);
vec3 echo=mix(facade,horizon,clearSky)*(.11+.42*fresnel);
echo+=vec3(.34,.205,.088)*lamp*detail*(.42+.38*blind);
if(nightLevel>0.){
  float office=step(75.,q.z);
  float occupied=step(mix(.27,.73,office),key*.72+storey*.28);
  vec3 lights=mix(vec3(1.,.478,.146),vec3(.68,.79,1.),smoothstep(.63,.87,storey));
  float strip=smoothstep(.55,.63,v)*(1.-smoothstep(.81,.87,v));
  float panes=.16+.84*occupied;
  float block=step(.22,fract(across/pitch*2.))*.57+.43;
  echo=echo*.12+lights*panes*block*(.049+.63*strip+.21*blind)*(.46+.81*key);
}
echo*=1.-.67*mullion;
`
export function finishMaterials(world,recipe,lens){
 const changed=new Set()
 world.s.traverse(obj=>{
  if(!obj.isInstancedMesh || !obj.userData.objectIndices)return
  for(const mat of [].concat(obj.material)){
   if(changed.has(mat)||mat.userData.water||mat.userData.pathEmission||mat.transparent)continue
   const pane=mat.roughness<.3 && mat.metalness>.28
   const dial=mat.metalness<.15&&mat.roughness<.4
   if(!pane&&!dial&&!(mat.roughness>.54))continue
   if(['tEnsign','datePalm','commuter','hDressings'].includes(obj.geometry.userData.name))continue
   const old=mat.onBeforeCompile, key=mat.customProgramCacheKey()
   mat.customProgramCacheKey=()=>key+(pane?'/canyon':dial?'/dial':'/mineral')
   mat.onBeforeCompile=function(shader,renderer){
    old.call(this,shader,renderer)
    shader.uniforms.nightLevel=lens.night
    shader.uniforms.wetLevel=lens.rain
    shader.vertexShader='varying vec3 quayWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     quayWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    `)
    shader.fragmentShader=helpers+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(pane?glass:stone))
    if(dial)shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      if(abs(q.x)<5.5&&abs(q.z-17.)<5.5&&abs(q.y-38.)<3.6){
        totalEmissiveRadiance+=nightLevel*diffuseColor.rgb*vec3(1.55,1.04,.56);
      }
    `)
    if(!pane&&!dial)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      if(q.y<.26&&N.y>.84&&(abs(q.z)>22.9||abs(q.x)>101.))
        roughnessFactor=mix(roughnessFactor,.16+.12*patina,wetLevel);
    `).replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      if(nightLevel>.0&&abs(q.x)<102.&&abs(q.z)<24.&&q.y>0.){
        float height=q.y;
        float wall=step(.1,abs(N.z)+abs(N.x));
        float x=abs(q.x);
        float above=step(17.,height);
        float arc=exp(-.11*abs(height-6.7));
        float column=.42+.42*pow(abs(cos(.39*q.x)),6.);
        float halo=exp(-.002*pow(abs(height-41.),2.));
        float feature=above*step(x,5.7)*wall*(.58+.42*abs(N.z))*(.26+.39*halo)*(.86+.14*cos(.79*q.x));
        float warm=.62*arc*column*wall*(1.-above);
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.07,.68,.36)*(feature+warm)*nightLevel;
      }
    `)
    if(pane)shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=echo;')
   }
   changed.add(mat)
  }
 })
 return changed.size
}
