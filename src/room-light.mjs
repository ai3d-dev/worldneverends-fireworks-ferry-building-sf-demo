// Local radiance and depth from actual, generated surfaces.
import * as T from 'three'
import {vertexShader,fragmentShader} from './room-material.mjs'
const unit=value=>({value})
export function illumination(world,fx){
 const {s,r,c}=world
 const uniforms={
   daylight:unit(1),damp:unit(0),source:unit(new T.Vector3()),capturing:unit(false),
   fieldA:unit(null),fieldB:unit(null),feet:unit(null),apertureA:unit(new T.Matrix4()),apertureB:unit(new T.Matrix4()),
   radiance:unit(null),anchor:unit(new T.Vector3()),halfRoom:unit(new T.Vector3()),
   shadowSpan:unit(24),shadowHeight:unit(11),room:unit(0)
 }
 const materials=new Map()
 function material(alpha){
   if(!materials.has(alpha))materials.set(alpha,new T.ShaderMaterial({
     uniforms:{...uniforms,alpha:unit(alpha)},vertexShader,fragmentShader,
     transparent:alpha<1,depthWrite:alpha===1,side:T.DoubleSide,forceSinglePass:true
   }))
   return materials.get(alpha)
 }
 const dim=world.software?768:2048
 const depth=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide})
 const sun=new T.OrthographicCamera(-1,1,1,-1,.05,30)
 sun.layers.set(4);sun.up.set(0,0,-1)
 const target=n=>new T.WebGLRenderTarget(n,n,{depthTexture:new T.DepthTexture(n,n,T.UnsignedIntType),generateMipmaps:false})
 const primary=target(dim),secondary=target(dim*.5),contact=target(dim)
 uniforms.feet.value=contact.depthTexture;uniforms.fieldA.value=primary.depthTexture;uniforms.fieldB.value=secondary.depthTexture
 const cube=new T.WebGLCubeRenderTarget(world.software?64:256,{
   type:r.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
 })
 const probe=new T.CubeCamera(.09,68,cube)
 probe.layers.set(3)
 const origin=new T.Vector3()
 // Shear the camera so the upper cut remains horizontal even for oblique light.
 function cast(dst,M,dx,dz,span,lo,hi,x,z){
   const size=span*.5,far=hi-lo
   Object.assign(sun,{left:-size,right:size,bottom:-size,top:size,near:0,far})
   sun.position.set(x,hi,z);sun.lookAt(origin.set(x,lo,z))
   sun.updateMatrixWorld(true);sun.updateProjectionMatrix()
   const a=sun.projectionMatrix.elements
   a[8]=-dx/size;a[9]=dz/size
   a[12]=-dx*far/size;a[13]=dz*far/size
   sun.projectionMatrixInverse.copy(sun.projectionMatrix).invert()
   M.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse)
   r.setRenderTarget(dst);r.clear();r.render(s,sun)
 }
 let last='',updates=0
 function update(){
   const {light,rain,fog}=fx.state
   const {x,y,z}=c.position
   const room=y<5.32?0:y<10.15||x> -5.9||z>6.95||x> -71&&z> -6.96?1:z< -6.96?3:2
   const day=light==='night'?0:light==='world'?1:light==='low'?.54:.82
   const cloud=Math.min(1,rain*.85+fog*.5)
   uniforms.daylight.value=day;uniforms.damp.value=cloud
   const keyX=room===2?-84:room===3&&x< -69?(x< -88?-91:-80):Math.round(x/12)*12
   const keyZ=room===3?-15.3:room===0?Math.round(z/14)*14:0
   const id=[room,keyX,keyZ,light,Math.round(cloud*3)].join('/')
   if(id===last)return
   const lo=[-.42,5.23,10,10][room],hi=[4.89,18.3,17.67,13.78][room],span=[32,40,32,23][room]
   uniforms.shadowSpan.value=span;uniforms.shadowHeight.value=hi-lo
   const morning=light==='east',warm=light==='low'
   const dir=uniforms.source.value
   if(room===3)dir.set(morning?.75:-.53,1,morning?-2.084:-1.91)
   else if(room===0)dir.set(.22,1,-.43)
   else dir.set(morning?.72:-.49,1,morning?-.46:warm?.61:.37)
   probe.position.set(room===2?-83.5:room===3&&keyX===-80?-81.5:keyX,lo+(room===1?3.12:2.13),keyZ)
   uniforms.anchor.value.copy(probe.position)
   uniforms.halfRoom.value.set(span*.44,room===0?2.75:room===3?2.43:6.6,room===0?6:7.3)
   uniforms.room.value=room
   const prev=r.getRenderTarget(),bg=s.background,old=s.overrideMaterial,sh=r.shadowMap.enabled,auto=r.autoClear
   try{
     r.autoClear=true;r.shadowMap.enabled=false
     s.overrideMaterial=depth;s.background=null
     cast(primary,uniforms.apertureA.value,dir.x,dir.z,span,lo,hi,keyX,keyZ)
     // Isolate ground contact from anything above the seating and counters.
     cast(secondary,uniforms.apertureB.value,0,0,span,lo,lo+2,keyX,keyZ)
     if(room===3)cast(contact,new T.Matrix4(),0,0,span,10.30,10.63,keyX,keyZ)
     s.overrideMaterial=null
     uniforms.capturing.value=true;uniforms.radiance.value=null
     s.background=new T.Color().setRGB(.025+day*.86,.033+day*1.04,.058+day*1.33)
     probe.update(r,s)
     updates++;last=id
   }finally{
     r.setRenderTarget(prev);s.background=bg;s.overrideMaterial=old;r.autoClear=auto;r.shadowMap.enabled=sh
     uniforms.capturing.value=false;uniforms.radiance.value=cube.texture
   }
 }
 return {material,uniforms,update,get updates(){return updates},dispose(){primary.dispose();secondary.dispose();contact.dispose();cube.dispose();depth.dispose()}}
}
