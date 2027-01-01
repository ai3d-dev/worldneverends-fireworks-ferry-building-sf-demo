import {northEntry} from './north-entry.mjs'
import {northWindows,isNorthWindow} from './north-windows.mjs'
import {portico} from './portico.mjs'
import {workshop} from './joinery.mjs'
import {illumination} from './room-light.mjs'
import {marketInterior,marketRecipe} from './market-interior.mjs'
// Standalone interior pass. Keep the WNE source unmodified.
import * as T from 'three'
import {gallery} from './gallery.mjs'
import {shack} from './shack.mjs'
import {departures} from './board.mjs'
import {type} from './lettering.mjs'

export function interiorRecipe(source){
 source=marketRecipe(source)
 const objects=[]
 for(const o of source.objects){
   const [shape,m,x,y,z,w,h,d]=o,a=Math.abs(z)
   if(shape==='box'&&m.startsWith('h')){
     // Both sides of the central breezeway must be open to the portico.
     if(z>19.8&&z<20.3&&Math.abs(x)>3.3&&Math.abs(x)<10.7&&y<5.3)continue
     // Free the stone stair and landing in the original solid stair bay.
     if(m==='hShell'&&x>0&&z>0&&(y===10.195||y===5.625)){
       const left=x-w/2,right=x+w/2
       for(const [a,b] of [[left,3.31],[6.29,right]])objects.push([shape,m,(a+b)/2,y,z,b-a,h,d])
       if(y===10.195)objects.push([shape,m,4.8,12.66,z,2.98,4.99,d])
       continue
     }
     if(m==='hShade'&&z===13.425){
       const edge=10.58,far=Math.abs(x)+w/2
       objects.push([shape,m,Math.sign(x)*(far+edge)/2,y,z,far-edge,h,d])
       continue
     }
     if(z>=17.55&&z<19.45&&Math.abs(x)<=10.62&&y<5.2){
       if(Math.abs(x)+w/2>10.57){
         const far=Math.abs(x)+w/2
         objects.push([shape,m,Math.sign(x)*(far+10.57)/2,y,z,far-10.57,h,d,...o.slice(8)])
       }
       continue
     }
     if(x===-57.3&&z===-21.6&&y>=14.12&&y<=14.542){
       for(const [a,b] of [[-100.5,-95.7],[-66.9,-14.1]])
         objects.push([shape,m,(a+b)/2,y,z,b-a,h,d])
       continue
     }
     if(m==='hIron'&&x<=-72&&[15.24,16.891].includes(y))continue
     if(a===2.826&&[11.216,6.374,6.09].includes(y))continue
     if(a>5.5&&a<7&&[10.282,10.515,8.93,5.587,5.412,5.79,6.856,6.327,6.32].includes(y))continue
     if(Math.abs(z-6.17)<.09&&y>4.1&&y<5.1&&Math.abs(x)<1.9)continue
     // Cut the solid bay-side mass back to the third-floor slab.
     if(m==='hShell'&&x<0&&z<0&&(y===10.49||y===10.195)){
       const floor=y-h/2
       objects.push([shape,m,x,(10.29+floor)/2,z,w,10.29-floor,d])
       continue
     }
     if(m==='hIron'&&[-97.932,-97.962].includes(x)||m==='hPane'&&x===-98.079)continue
     if(m==='hBase'&&x===-98.77){
       objects.push([shape,m,x,7.14,z,w,6.15,d]);continue
     }
   }
   objects.push(o)
 }
 // The jamb stones are a second procedural pass, independent of hArcade.
 // End them at the new sill instead of leaving them in the glazing.
 const coursing=source.programs.fCoursing.replace('let b=6.576+i*.592; stone(x-.476,x+.476,b,b+.592,',
   'let dh=.592-(cosa<0 && x>66.85 && x<95.75)*.118; let b=6.576+i*dh; stone(x-.476,x+.476,b,b+dh,')
 if(coursing===source.programs.fCoursing)throw Error('Upper arcade courses changed')
 return {...source,programs:{...source.programs,fCoursing:coursing},objects,materials:{...source.materials,hSkylight:['#b6d6e6',.48,.54]}}
}


export function interior(world,fx,recipe){
 const group=new T.Group(),lighting=illumination(world,fx)
 group.name='Ferry Building interior'
 const model=workshop(group,lighting),api=model.api
 const plants=blades(model.finishes)
 api.leaf=plants.leaf
 api.word=(...args)=>type(api.box,...args)
 model.level(1)
 const flip=departures(api,group)
 // Polished concrete follows the existing thresholds and brass strips.
 api.mat('mkConcrete',0x9c9689,.36)
 api.box('mkConcrete',0,.008,0,195.88,.069,10.45)
 api.box('mkConcrete',0,.045,0,6.14,.041,39.26)
 marketInterior(api)
 model.level('tower doors')
 portico(api)
 model.level(2)
 gallery(api)
 northEntry(api)
 model.level(3)
 shack(api)
 plants.finish(api)
 model.level('north glazing')
 northWindows(api)
 const stats=model.flush()
 // These arch units replace the upper halves of six bays, even from the water.
 const facade=group.children.filter(m=>typeof m.userData.level==='string').map(m=>{
   world.s.add(m)
   const local=m.material,transparent=local.transparent
   const g=m.geometry
   if(g.attributes.pigment)g.setAttribute('color',g.attributes.pigment)
   // The exterior has no room probe. Shade the same faces with the global sky.
   const distant=new T.MeshStandardMaterial({vertexColors:!!g.attributes.color,roughness:transparent?.29:.66,
     side:T.DoubleSide,transparent,opacity:transparent?.81:1,depthWrite:!transparent,
     color:transparent?0x4a5f73:0xffffff})
   return {m,local,distant}
 })
 world.s.add(group)
 const market=group.children.filter(m=>m.userData.level===1)
 const windows=[],cuts=[]
 for(const mesh of [...world.s.children]){
   const ids=mesh.userData.objectIndices
   if(!mesh.isInstancedMesh||!ids)continue
   if(ids.some(i=>recipe.objects[i]?.[1]?.startsWith('h')))mesh.layers.enable(3)
   if(mesh.geometry?.userData.name!=='hArcade')continue
   const open=mesh.material.slice()
   for(const slot of [9,10]){
     open[slot]=new T.MeshPhysicalMaterial({color:0xb8d5e0,metalness:.16,roughness:.19,transparent:true,opacity:.059,depthWrite:false})
   }
   windows.push({mesh,open,closed:mesh.material})
   const lower=[]
   ids.forEach((i,j)=>{
     const o=recipe.objects[i]
     if(isNorthWindow(o[2],o[4])){
       const M=new T.Matrix4()
       mesh.getMatrixAt(j,M);lower.push(M)
       mesh.setMatrixAt(j,new T.Matrix4().makeScale(0,0,0))
     }
     if(o[2]===-99.85&&Math.abs(o[4])<=4.81){
       const M=new T.Matrix4()
       mesh.getMatrixAt(j,M)
       cuts.push({mesh,j,M})
     }
   })
   if(lower.length){
     // Keep the street arcade and level-two window fabric in these bays.
     const g=mesh.geometry.clone(),pos=g.attributes.position
     for(let k=0;k<pos.count;k++)pos.setY(k,Math.min(pos.getY(k),10.37))
     const base=new T.InstancedMesh(g,mesh.material,lower.length)
     lower.forEach((M,i)=>base.setMatrixAt(i,M))
     mesh.instanceMatrix.needsUpdate=true
     base.castShadow=mesh.castShadow;base.receiveShadow=true;base.layers.enable(3)
     base.name='North bays below lounge';world.s.add(base)
   }
 }
 // Reuse the renderer's depth-aware circle of confusion. Focus is gated
 // by both camera distance and direction and fades out when flying away.
 const film=world.film.resolveMaterial
 film.defines.FOCUS=1
 film.needsUpdate=true
 const axis=new T.Vector3(),delta=new T.Vector3()
 const targets=[[-81.85,11.207,-17.20],[-95.09,11.075,-16.46],[-81.10,11.33,-17.29],
   [-73.8,11.164,-17.16],[-87.29,11.57,2.62]]
 function optics(near){
   const f=world.film.uniforms.focalPlane.value
   let strength=0
   world.c.getWorldDirection(axis)
   if(near&&world.c.position.y>10.39){
     for(const target of targets){
       delta.fromArray(target).sub(world.c.position)
       const range=delta.length(),depth=delta.dot(axis)
       if(depth<.45||depth>6.5)continue
       const cone=T.MathUtils.smoothstep(depth/range,.905,.992)
       const width=cone*(1-T.MathUtils.smoothstep(range,3.45,6.5))*(.42/(.59+.71*range))
       if(width>strength){strength=width;f.x=depth}
     }
   }
   f.y=strength
 }
 const draw=world.draw,dispose=world.dispose
 let inside=false,clear=false
 const empty=new T.Matrix4().makeScale(.00001,.00001,.00001)
 world.draw=(t,...args)=>{
   const {x,y,z}=world.c.position
   const near=Math.abs(x)<112&&y<22&&Math.abs(z)<33
   group.visible=near
   for(const {m,local,distant} of facade)m.material=near?local:distant
   // The solid upper slab completely occludes the merchant bays from the lounge.
   if(near)for(const m of market)m.visible=!(x< -70&&x> -95.7&&z< -7&&z> -20.85&&y>10.37&&y<14.4)
   for(const w of windows)w.mesh.material=near?w.open:w.closed
   if(near&&Math.abs(x)<32&&y<7)flip(t)
   const through=near&&x< -68&&x> -98.9&&Math.abs(z)<7.1&&y>10.2
   if(through!==clear){
     for(const {mesh,j,M} of cuts){
       mesh.setMatrixAt(j,through?empty:M)
       mesh.instanceMatrix.needsUpdate=true
     }
     clear=through
     world.r.shadowMap.needsUpdate=true
   }
   if(near!==inside){world.r.shadowMap.needsUpdate=true;inside=near}
   optics(near)
   if(near)lighting.update()
   const clip=near?.088:.32
   if(world.c.near!==clip){world.c.near=clip;world.c.updateProjectionMatrix()}
   return draw(t,...args)
 }
 world.dispose=()=>{for(const {distant} of facade)distant.dispose();lighting.dispose();dispose()}
 return {...stats,windows:windows.length,group,lighting}
}

// Thin folded blades taper to a point. The midrib follows a parabolic arch.
function blades(place){
 const positions=[],colors=[],index=[],C=new T.Color()
 function leaf(m,x,y,z,dx,dy,dz,width,droop){
   const u=Math.hypot(dx,dz)||1
   const base=positions.length/3
   for(let j=0;j<=10;j++){
     const s=j/10,k=4*s*(1-s)
     for(let i=-1;i<=1;i++){
       const w=.5*i*width*Math.pow(k,.7)
       positions.push(x+dx*s+w*dz/u,y+s*dy+k*droop-.31*Math.abs(w),z+dz*s-w*dx/u)
       C.copy(place.get(m).color).multiplyScalar((.65+.62*s)*(i===0?1.37:1))
       colors.push(C.r,C.g,C.b)
       const a=base+3*j+i
       if(i> -1&&j<10)index.push(a,a+1,a+3,a+3,a+1,a+4)
     }
   }
 }
 function finish(api){
   if(!positions.length)return
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   g.setIndex(index);g.computeVertexNormals()
   api.mat('shFoliage',0xffffff,.54)
   api.mesh('shFoliage',g)
 }
 return {leaf,finish}
}
