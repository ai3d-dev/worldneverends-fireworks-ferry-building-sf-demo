// Analytic precipitation, in metres. Every drop has a fixed home coordinate
// in one of three repeating volumes. Only the choice of tile follows the
// camera. Distant drops are importance sampled at lower spatial densities.
import * as T from 'three'

const vertex = /* glsl */ `
attribute vec4 birth;
attribute vec4 traits;
uniform vec2 viewport;
uniform float seconds, storm, darkness, span;
uniform bool primary;
varying vec2 chord;
varying vec4 drop;

// The source model's promenade, track bed, hall, glazed monitor and landing.
// A negative height below the quay means open water. A ray through an open
// doorway can still see rainfall on the other side of the covered arcade.
float surface(vec2 p){
 float x=abs(p.x), z=p.y, az=abs(z);
 if(x<100.7 && az<(x<14.4?23.65:22.23)){
   if(x<5.1 && abs(z-17.)<5.1)return 54.4;
   if(az<7.18)return 20.-.482*az;
   return 15.2;
 }
 if(z<16.9 && !(x<119. && z>=-35.5) && !(x<30.5 && z>=-64.5))return -2.4;
 if(abs(z-27.55)<1.77 && x<95.1){
   float bay=round((x-22.4)/5.9);
   float a=max(abs(x-22.4-5.9*bay),abs(z-27.55));
   if(bay>=0. && bay<=12. && bay!=4. && bay!=8. && a<1.77)return 3.63-.76*a;
 }
 if(z< -39. && z> -56.){
   float a=max(abs(x-6.7-4.38*clamp(round((x-6.7)/4.38),0.,4.)),min(abs(z+41.6),abs(z+54.04)));
   if(a<1.77)return 3.63-.76*a;
 }
 if(z<43.67)return .009;
 if(abs(z-57.7)<4.8)return .06;
 if(z>74.25 && x>14.)return z>80.?.143:.002;
 return -.159;
}

void main(){
 // Cull the reflected camera, which would otherwise repeat foreground rain
 // below the bay. Ordinary scene depth does the remaining occlusion.
 gl_Position=vec4(2.,2.,2.,1.);
 if(!primary)return;
 float activeWeight=smoothstep(0.,.055,storm*1.055-traits.x);
 if(activeWeight<=0.)return;
 float t=seconds;
 float phase=traits.y*6.283185;
 float size=traits.z;
 float speed=5.55+3.65*size;
 // Integrate a coherent prevailing flow and two gust bands. Derivatives
 // of the very same phases give the projected streak its instantaneous tilt.
 float g=.75*t+.32*phase, h=1.88*t+phase;
 vec3 velocity=vec3(1.84+.79*cos(g)+.26*cos(h)+.7*traits.w,-speed,-.96-.36*cos(g)+.13*sin(h));
 vec3 drift=vec3((1.84+.7*traits.w)*t+1.05333*sin(g)+.1383*sin(h),
                 -speed*t, -.96*t-.48*sin(g)-.06915*cos(h));
 vec3 offset=mod((birth.xyz+.5)*span+drift-cameraPosition,span)-.5*span;
 float radial=length(offset);
 if(radial>=.5*span || radial<.68)return;
 vec3 p=cameraPosition+offset;
 float ground=surface(p.xz);
 float age=(ground-p.y)/speed;
 float exposure=.013+.011*birth.w;
 float energy=1.;
 float detail=1.;
 if(position.z>.5 && age<0.)return;
 if(age>=0.){
   // The head of each near drop becomes a microjet as it hits the pavement.
   // Rewind the horizontal drift to the actual crossing and let the ejected
   // bead follow a short ballistic arc, then remove it below the surface.
   float lift=(.43+.87*traits.w)*(1.-position.z*.17);
   if(span>38. || ground<-.5 || ground>1. || age>lift*(2./9.81))return;
   float angle=phase+position.z*2.39996;
   vec2 eject=vec2(cos(angle),sin(angle))*(.24+.6*size);
   p.xz+=(eject-velocity.xz)*age;
   p.y=ground+.005+age*(lift-4.905*age);
   velocity=vec3(eject.x,lift-9.81*age,eject.y);
   exposure=min(age,.022);
   energy=(1.64-.22*position.z)*(1.-smoothstep(.095,.24,age));
   detail=1.65-.2*position.z;
 }
 vec4 a=viewMatrix*vec4(p,1.);
 if(a.z>-.5)return;
 vec4 P=projectionMatrix*a;
 vec4 Q=projectionMatrix*(a-viewMatrix*vec4(velocity*exposure,0.));
 vec2 head=P.xy/P.w;
 if(any(greaterThan(abs(head),vec2(1.5))))return;
 vec2 axis=(Q.xy/Q.w-head)*viewport*.5;
 float stretch=length(axis);
 vec2 normal=stretch<.01?vec2(1.,0.):vec2(-axis.y,axis.x)/stretch;
 // Radius in pixels, widened below a pixel and attenuated to conserve energy.
 float r=(.00053+.00113*size)*detail*projectionMatrix[1][1]*viewport.y*.5/P.w;
 float width=clamp(r+1.01,1.04,3.5);
 float u=position.y;
 vec4 point=mix(P,Q,u);
 point.xy+=normal*width*position.x*2.*point.w/viewport;
 gl_Position=point;
 chord=position.xy;
 float edge=smoothstep(.72,2.,radial)*(1.-smoothstep(.334*span,.5*span,radial));
 float coverage=clamp((r+.054)/width,.07,.8);
 // Nearby globes catch sheets in warm light. The rest of the rain scatters
 // pale skylight, which fades once the sky goes dark.
 vec3 glow=vec3(.98,1.09,1.22)*mix(1.21,.46,darkness);
 if(abs(p.x)<137. && p.y<15.){
   vec2 lamp=vec2(mod(p.x,20.)-10.,p.y-7.33);
   float d=dot(lamp,lamp)+(p.z-42.5)*(p.z-42.5);
   float D=lamp.x*lamp.x+(p.y-9.15)*(p.y-9.15)+(p.z-72.63)*(p.z-72.63);
   glow+=vec3(1.,.72,.38)*(.29+darkness)*8./(2.+min(d,D));
 }
 float gleam=.74+.26*sin(t*7.+phase+dot(p,vec3(.24,.45,.11)));
 float exposureScale=.65+.62*storm;
 drop=vec4(glow,energy*activeWeight*edge*coverage*exposureScale*gleam*(.4+.56*birth.w));
}
`

const fragment = /* glsl */ `
varying vec2 chord;
varying vec4 drop;
void main(){
 float end=smoothstep(0.,.11,chord.y)*(1.-smoothstep(.66,1.,chord.y));
 float line=1.-smoothstep(.04,1.,abs(chord.x));
 gl_FragColor=vec4(drop.rgb,min(.84,drop.a*line*end));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`

export function createRain(world,recipe) {
 const {s,r,c}=world
 let seed=(recipe.seed^0x45445a94)>>>0
 const unit=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const uniforms={seconds:{value:0},storm:{value:0},darkness:{value:0},viewport:{value:new T.Vector2()},primary:{value:true}}
 const meshes=[]
 for(const [span,total] of [[14,6100],[36,15500],[92,19400]]){
   const count=world.software?Math.floor(total*.34):total
   const geo=new T.InstancedBufferGeometry()
   // Close drops fan into three independently directed beads at impact.
   // Give only the nearest volume the extra vertices for this effect.
   const corners=[],indices=[]
   for(let j=0;j<(span<15?3:1);j++){
     const i=4*j
     corners.push(-1,0,j, 1,0,j, 1,1,j, -1,1,j)
     indices.push(i,i+1,i+2,i,i+2,i+3)
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(corners,3))
   geo.setIndex(indices)
   const birth=new Float32Array(count*4),traits=new Float32Array(count*4)
   for(let i=0;i<count*4;i++){birth[i]=unit();traits[i]=unit()}
   geo.setAttribute('birth',new T.InstancedBufferAttribute(birth,4))
   geo.setAttribute('traits',new T.InstancedBufferAttribute(traits,4))
   geo.instanceCount=count
   const mat=new T.ShaderMaterial({
    uniforms:{...uniforms,span:{value:span}},vertexShader:vertex,fragmentShader:fragment,
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true
   })
   const mesh=new T.Mesh(geo,mat)
   mesh.name='Rain '+span+' m'
   mesh.frustumCulled=false
   mesh.renderOrder=240-span
   mesh.raycast=()=>{}
   mesh.onBeforeRender=(_renderer,_scene,camera)=>{uniforms.primary.value=camera===c}
   mesh.visible=false
   s.add(mesh)
   meshes.push(mesh)
 }
 return {
   update(t,intensity,night=0){
    uniforms.seconds.value=t
    uniforms.storm.value=T.MathUtils.clamp(intensity,0,1)
    uniforms.darkness.value=T.MathUtils.clamp(night,0,1)
    r.getDrawingBufferSize(uniforms.viewport.value)
    for(const m of meshes)m.visible=intensity>0
   },
   dispose(){
    for(const m of meshes){m.removeFromParent();m.geometry.dispose();m.material.dispose()}
    meshes.length=0
   }
 }
}
