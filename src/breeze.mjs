import * as T from 'three'
import {createWind} from './wind.mjs'

function generatedGeometry(wasm,seed){
 const n=wasm.generate(seed),bytes=wasm.memory.buffer
 const attrs=new T.InterleavedBuffer(new Float32Array(bytes,wasm.vertices(),10*n).slice(),10)
 const g=new T.BufferGeometry()
 for(const [name,size,offset] of [['position',3,0],['normal',3,3],['color',3,6],['bend',1,9]])
   g.setAttribute(name,new T.InterleavedBufferAttribute(attrs,size,offset))
 g.setIndex(new T.BufferAttribute(new Uint32Array(bytes,wasm.triangles(),wasm.index_count()).slice(),1))
 return g
}
const deformation=`
 attribute float bend;
 attribute vec4 wind;
 uniform float bayTime;
`
const move=`
 #include <begin_vertex>
 float phase=bayTime*4.35+instanceMatrix[3].x*.96+position.z*2.1+position.y*.8;
 vec3 flow=transpose(mat3(instanceMatrix))*wind.xyz;
 transformed+=bend*(flow+vec3(.027*cos(phase),.05*sin(phase),.06*sin(.72*phase))*wind.w);
`
function waveMaterial(clock){
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.61})
 mat.shadowSide=T.DoubleSide
 const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
 for(const m of [mat,depth])m.onBeforeCompile=shader=>{
  shader.uniforms.bayTime=clock
  shader.vertexShader=deformation+shader.vertexShader.replace('#include <begin_vertex>',move)
  if(m===mat)shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*(gl_FrontFacing?.10:.32)*vec3(1.1,1.,.68);
  `)
 }
 return {mat,depth}
}
export async function breeze(world,recipe){
 const clock={value:0},trees=recipe.objects.filter(o=>o[0]==='datePalm')
 const centers=trees.map(o=>o.slice(2,5))
 centers.push([0,77,17],[-13.35,22,23],[0,23,23],[13.35,22,23])
 const wind=await createWind(centers),groups=[],flags=[]
 const encoded=document.querySelector('#palm').textContent
 let wasm
 try{
  if(encoded&&!world.software)wasm=(await WebAssembly.instantiate(Uint8Array.from(atob(encoded),c=>c.charCodeAt(0)))).instance.exports
 }catch(e){console.warn(e)}
 const source=world.s.children.find(o=>o.geometry?.userData.name==='datePalm')
 if(wasm&&source){
  const {mat,depth}=waveMaterial(clock)
  const num=8
  for(let j=0;j<num;j++){
   const members=trees.map((_,i)=>i).filter(i=>i%num===j)
   const g=generatedGeometry(wasm,recipe.seed+3107*j),batch=new T.InstancedMesh(g,mat,members.length)
   const values=new T.InstancedBufferAttribute(new Float32Array(members.length*4),4).setUsage(T.DynamicDrawUsage)
   g.setAttribute('wind',values)
   const dummy=new T.Object3D()
   members.forEach((i,id)=>{
    const [,,x,y,z,w,h,d,rx=0,ry=0,rz=0]=trees[i]
    dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,rz);dummy.scale.set(w,h,d)
    dummy.updateMatrix()
    batch.setMatrixAt(id,dummy.matrix)
   })
   batch.castShadow=batch.receiveShadow=true
   batch.customDepthMaterial=depth
   batch.computeBoundingSphere();batch.boundingSphere.radius+=1
   groups.push({values,members,batch});world.s.add(batch)
  }
  source.visible=false
  // Extend the approach beyond the terminal with the leaner recipe palms.
  // Keep the two sides separate so off-camera crowns can be culled together.
  for(const side of [-1,1]){
   const count=12
   const grove=new T.InstancedMesh(source.geometry,source.material,2*count)
   const m=new T.Object3D()
   for(let j=0;j<2*count;j++){
    const x=side*(158+20*Math.floor(j/2)),z=j%2?58:38.5
    const h=10.8+1.44*Math.sin(2.28*j+side),w=.94+.12*Math.sin(3.71*j)
    m.position.set(x,h+(z===58?.06:0),z)
    m.rotation.y=j*2.39
    m.scale.set(w,h/11,w)
    m.updateMatrix()
    grove.setMatrixAt(j,m.matrix)
   }
   grove.castShadow=grove.receiveShadow=true
   world.s.add(grove)
  }
 }
 // Deform the surfaces and the raised star geometry in the same continuous field.
 for(const obj of world.s.children){
  const g=obj.geometry, tower=g?.userData.name==='tEnsign'
  if(!tower&&g?.userData.name!=='hDressings')continue
  const pos=g.attributes.position, rest=pos.array.slice(),rows=[]
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i)
   if(!tower&&y<20)continue
   const n=tower?0:Math.round(x/13.35)+2
   const u=Math.max(0,(x-(tower?0:(n-2)*13.35))/(tower?4.91:3.92))
   rows.push([3*i,4*(trees.length+n),u,y])
  }
  pos.setUsage(T.DynamicDrawUsage)
  flags.push({pos,rest,rows})
 }
 let previous=-100
 return {wind,trees:groups.reduce((n,g)=>n+g.batch.geometry.index.count*g.members.length/3,0),
 update(t){
  wind.update(t);clock.value=t
  for(const {values,members} of groups){
   for(let i=0;i<members.length;i++){
    let a=members[i]*4
    for(let k=0;k<4;k++)values.array[i*4+k]=wind.data[a+k]
   }
   values.needsUpdate=true
  }
  for(const {pos,rest,rows} of flags){
   for(const [i,a,u,y] of rows){
    const a0=9*u-4.1*t+.53*y, ripple=Math.sin(a0)+.26*Math.sin(2.24*a0+.22*y)
    pos.array[i]=rest[i]+u*(.24*wind.data[a]-.044*ripple)
    pos.array[i+1]=rest[i+1]+u*(wind.data[a+1]+.125*Math.cos(a0*.87))
    pos.array[i+2]=rest[i+2]+u*(.37*ripple+wind.data[a+2]+.11*wind.data[a+3])
   }
   pos.needsUpdate=true
  }
  if(t-previous>.175){world.r.shadowMap.needsUpdate=true;previous=t}
 },dispose(){wind.dispose()}}
}
