// Instance repeated stock and join shaped profiles with normals intact.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export function workshop(group,shader){
 const finishes=new Map(),batches=new Map(),shapes=new Map(),custom=new Map()
 const obj=new T.Object3D(),up=new T.Vector3(0,1,0),dir=new T.Vector3()
 const mat=(name,hex,roughness=.7,metalness=0,emission=0,opacity=1)=>{
   let category=0
   if(/^(sh|mk|ga)(Ash|Oak|Teak|Walnut|Grain|Barley|Wood|Cedar|Timber|Cherry|Veneer)/.test(name))category=1
   if(name==="mkLinen"||/^sh(Pearl|Moss|Linen|Blue|Wool|Rug|Graphite|Slate|Parchment|Marigold|Rose|Sand|Thread)/.test(name))category=2
   if(/^sh(Leather|Tobacco|Espresso)/.test(name))category=3
   if(/^(sh|mk)(Stone|Marble|Quartz)/.test(name))category=4
   if(/^(sh|mk|ga)(Steel|Rim|Nickel|Chrome|Brass|Copper|Inox|Polish|Sash|Scale|Patina|Gunmetal)/.test(name))category=5
   if(/^ga(Clay|Brick|Salt)/.test(name)||name==='shClay')category=6
   if(/^ga(Tile|Grit|Mosaic)/.test(name)||name==='shFloor')category=7
   if(/^gaGlass/.test(name))category=8
   if(opacity<1)category=9
   if(/^sh(Plaster|Buff)/.test(name))category=10
   if(/^shFoliage/.test(name))category=11
   if(name==='mkConcrete')category=12
   if(/^(sh|mk)(Loaf|Rye|Blond|Crust|Toast)$/.test(name))category=13
   if(/^shPly/.test(name))category=name==='shPlyEdge'?15:name==='shPlyLeg'?16:14
   if(name==='shKilim')category=17
   if(name==='shIvories')category=18
   finishes.set(name,{color:new T.Color(hex),params:[roughness,metalness,emission,category],opacity})
   return name
 }
 let count=0,triangles=0,zone=0,frame=null
 function get(id){
   const f=finishes.get(id)
   if(!f)throw Error('Unknown interior finish '+id)
   return f
 }
 function pose(x,y,z,w,h,d,rx,ry,rz,q){
   obj.position.set(x,y,z);obj.scale.set(w,h,d)
   if(q)obj.quaternion.copy(q)
   else obj.rotation.set(rx,ry,rz,'YXZ')
   obj.updateMatrix();count++
   if(frame)obj.matrix.premultiply(frame)
   return obj.matrix
 }
 function place(kind,id,x,y,z,w,h,d,rx,ry,rz,q){
   const finish=get(id),key=zone+'/'+kind+'/'+finish.opacity
   let batch=batches.get(key)
   if(!batch){batch={matrices:[],colors:[],data:[],kind,opacity:finish.opacity,zone};batches.set(key,batch)}
   pose(x,y,z,w,h,d,rx,ry,rz,q).toArray(batch.matrices,batch.matrices.length)
   finish.color.toArray(batch.colors,batch.colors.length)
   batch.data.push(...finish.params)
 }
 const box=(m,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>place('box',m,x,y,z,w,h,d,rx,ry,rz)
 const ball=(m,x,y,z,w,h,d)=>place('ball',m,x,y,z,w,h,d,0,0,0)
 const cyl=(m,x,y,z,r,R,h,rx=0,ry=0,rz=0)=>{
   const scale=Math.max(r,R)
   if(scale>0)place('c'+Math.round(r/scale*20)+':'+Math.round(R/scale*20)+(scale>.15?':big':''),m,x,y,z,scale,h,scale,rx,ry,rz)
 }
 const q=new T.Quaternion()
 function beam(m,x,y,z,X,Y,Z,w,d=w){
   const h=dir.set(X-x,Y-y,Z-z).length()
   if(h>0)place('box',m,(x+X)/2,(y+Y)/2,(z+Z)/2,w,h,d,0,0,0,q.setFromUnitVectors(up,dir.normalize()))
 }
 function mesh(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){
   if(!g.attributes.normal)g.computeVertexNormals()
   const f=get(m),key=zone+'/'+f.opacity
   let batch=custom.get(key)
   if(!batch){batch={items:[],opacity:f.opacity,zone,vertices:0,indices:0};custom.set(key,batch)}
   batch.items.push({g,f,M:pose(x,y,z,sx,sy,sz,rx,ry,rz).clone()})
   batch.vertices+=g.attributes.position.count
   batch.indices+=g.index?.count??g.attributes.position.count
 }
 function round(m,x,y,z,w,h,d,r,rx=0,ry=0,rz=0){
   if(r<=.0001)return box(m,x,y,z,w,h,d,rx,ry,rz)
   const key=['r',w,h,d,r].join(':')
   if(!shapes.has(key))shapes.set(key,new RoundedBoxGeometry(w,h,d,r<.01?1:2,Math.min(w*.49,h*.49,d*.49,r)))
   mesh(m,shapes.get(key),x,y,z,rx,ry,rz)
 }
 function add(o,zone,opacity){
   o.receiveShadow=true;o.castShadow=opacity===1
   o.userData.level=zone;o.name='Terminal storey '+zone
   o.layers.enable(3)
   if(opacity===1)o.layers.enable(4)
   group.add(o)
   triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)
 }
 const vec=new T.Vector3(),N=new T.Matrix3()
 function flush(){
   for(const {matrices,colors,kind,opacity,zone,data} of batches.values()){
     if(!shapes.has(kind)){
       const [r,R]=kind.slice(1).split(':').map(Number)
       shapes.set(kind,kind==='box'?new T.BoxGeometry():kind==='ball'?new T.SphereGeometry(.5,16,10):new T.CylinderGeometry(r/20,R/20,1,kind.endsWith(':big')?40:16))
     }
     const g=shapes.get(kind).clone()
     g.setAttribute('patina',new T.InstancedBufferAttribute(new Float32Array(data),4))
     const o=new T.InstancedMesh(g,shader.material(opacity),matrices.length/16)
     o.instanceMatrix.array.set(matrices)
     o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3)
     add(o,zone,opacity)
   }
   for(const {items,opacity,zone,vertices,indices} of custom.values()){
     const g=new T.BufferGeometry(),position=new Float32Array(vertices*3),normal=new Float32Array(vertices*3)
     const rgb=new Float32Array(vertices*3),attrs=new Float32Array(vertices*4),index=new Uint32Array(indices)
     let n=0,j=0
     for(const {g:shape,f,M} of items){
       const a=shape.attributes
       N.getNormalMatrix(M)
       const len=shape.index?.count??a.position.count
       for(let k=0;k<len;k++)index[j++]=n+(shape.index?shape.index.getX(k):k)
       for(let i=0;i<a.position.count;i++,n++){
         vec.fromBufferAttribute(a.position,i).applyMatrix4(M).toArray(position,3*n)
         vec.fromBufferAttribute(a.normal,i).applyNormalMatrix(N).toArray(normal,3*n)
         vec.copy(f.colorVec??(f.colorVec=new T.Vector3(f.color.r,f.color.g,f.color.b)))
         if(a.color){vec.x*=a.color.getX(i);vec.y*=a.color.getY(i);vec.z*=a.color.getZ(i)}
         vec.toArray(rgb,3*n);attrs.set(f.params,4*n)
       }
     }
     for(const [name,a,d] of [['position',position,3],['normal',normal,3],['pigment',rgb,3],['patina',attrs,4]])g.setAttribute(name,new T.BufferAttribute(a,d))
     g.setIndex(new T.BufferAttribute(index,1))
     add(new T.Mesh(g,shader.material(opacity)),zone,opacity)
   }
   custom.clear();batches.clear();shapes.clear()
   return {count,triangles}
 }
 return {api:{mat,box,cyl,beam,ball,mesh,round,placement:m=>{frame=m}},finishes,flush,level:n=>{zone=n}}
}
