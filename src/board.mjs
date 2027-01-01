import * as T from 'three'
import {type} from './lettering.mjs'

// A Solari-style 8 ft × 5 ft cabinet. Times are illustrative, never live.
export function departures({box:b,word,cyl,mat},group){
 const black=mat('dBody',0x101316,.47,.33)
 const edge=mat('dEdge',0x353938,.41,.42)
 const hinge=mat('dHinge',0x67665d,.42,.62)
 const face=mat('dTop',0x242628,.78)
 const base=mat('dBottom',0x181b1c,.75)
 const ink=mat('dPorcelain',0xfffaeb,.7,.02,.69)
 const sand=mat('dCream',0xffe7bc,.69,0,.55)
 const Y=3.65,Z=-3.97
 for(const s of [-1,1]){
   cyl(edge,.89*s,4.863,Z,.026,.026,1.04)
   cyl(black,.89*s,4.432,Z,.052,.052,.093)
   b(black,.89*s,5.29,Z,.148,.16,.235)
 }
 b(black,0,Y,Z,2.438,1.524,.28)
 b(edge,0,Y,Z+.148,2.422,1.513,.023)
 b(black,0,Y,Z+.163,2.394,1.488,.02)
 for(const s of [-1,1]){
   b(edge,0,Y+.747*s,Z+.17,2.42,.009,.021)
   b(hinge,0,Y+.739*s,Z+.18,2.413,.004,.006)
   for(let j=-3;j<=3;j++)cyl(hinge,1.189*s,Y+j*.233,Z+.178,.006,.006,.009,Math.PI/2)
 }
 const top=Y+.605
 word('FERRY TO',ink,-.619,top,Z+.18,.082,0,.91,.145)
 word('GATE',ink,.309,top,Z+.18,.063,0,.92,.14)
 word('DEPARTURE',ink,.806,top,Z+.18,.068,0,.9,.14)
 b(hinge,0,Y+.505,Z+.179,2.31,.007,.01)
 word('SAN FRANCISCO',hinge,0,Y,Z-.148,.117,Math.PI,1)
 // Small ship silhouette set into the title.
 b(ink,-1.027,top+.016,Z+.181,.104,.026,.006)
 b(ink,-1.027,top+.038,Z+.181,.071,.015,.006)
 for(let j=0;j<4;j++)b(black,-1.063+.024*j,top+.016,Z+.185,.014,.012,.009)
 b(ink,-1.027,top-.009,Z+.181,.141,.014,.006)
 b(ink,-1.027,top-.024,Z+.181,.113,.014,.006)
 for(let j=0;j<7;j++)b(sand,-1.087+.02*j,top-.045,Z+.181,.024,.006,.005,0,0,j%2?-.24:.24)
 const rows=[
   ['VALLEJO','B',12,45],['SAUSALITO','C',20,50],['LARKSPUR','D',25,55],
   ['ALAMEDA OAKLAND','G',30,60],['TIBURON','B',35,75],['HARBOR BAY','F',40,80],['RICHMOND','E',50,95]
 ]
 const cells=[]
 const pitch=.083
 function panel(x,y,w=pitch){
   for(const side of [-1,1]){
     b(side===1?face:base,x,y+side*.0336,Z+.183,w-.005,.064,.013)
     b(hinge,x+side*w*.462,y,Z+.192,.005,.012,.006)
   }
 }
 for(const [i,[port,gate,start,next]] of rows.entries()){
   const y=Y+.413-.154*i
   for(let j=0;j<16;j++){
     const x=-1.1175+pitch*j
     panel(x,y)
     if(port[j])word(port[j],ink,x,y,Z+.194,.084,0,.85,.123)
   }
   panel(.31,y,.14)
   word(gate,sand,.31,y,Z+.194,.089)
   for(let j=0;j<5;j++){
     const x=.487+.088*j
     panel(x,y,.088)
     if(j===1)word(':',ink,x,y,Z+.194,.095)
     else if(j===4){
       word('PM',ink,x,y,Z+.194,.038)
     }else cells.push({x,y,j,i,start,next})
   }
   // Slits in front of the fixed type separate the two metal leaves.
   b(black,-.5,y,Z+.199,1.321,.003,.002)
   b(black,.31,y,Z+.199,.134,.003,.002)
   b(black,.975,y,Z+.183,.006,.135,.005)
   const dots=7-i
   for(let j=0;j<dots;j++) b(j<2?sand:face,1.014+.021*j,y,Z+.184,.013,.028,.005)
 }
 b(edge,0,Y-.600,Z+.18,2.304,.005,.008)
 word('SAN FRANCISCO BAY',ink,-.802,Y-.652,Z+.18,.039,0,1.1)
 word('SAMPLE TIMES',sand,.868,Y-.652,Z+.18,.042,0,1.09)
 const block=new T.BoxGeometry(),holder=new T.Object3D()
 const parts=new T.InstancedMesh(block,new T.MeshBasicMaterial({color:0xf7efe0}),cells.length*18)
 const leaves=new T.InstancedMesh(block,new T.MeshStandardMaterial({color:0x515250,roughness:.56}),cells.length)
 group.add(parts,leaves)
 for(const m of [parts,leaves]){m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage)}
 // An accelerated dispatch cycle. Each click pivots a leaf outwards about its lower lip.
 return function update(t){
   let count=0,advancing=0
   const strip=(_,x,y,z,w,h,d,rx,ry,rz)=>{
     holder.position.set(x,y,z);holder.scale.set(w,h,d)
     holder.rotation.set(rx,ry,rz)
     holder.updateMatrix()
     parts.setMatrixAt(count++,holder.matrix)
   }
   for(const {x,y,j,i,start,next} of cells){
     const time=t-4.6-i*2.55-j*.084
     const cycle=Math.floor(time/24),age=time-cycle*24
     const n=cycle%2===0?next:start
     const c=String(400+Math.floor(n/60)*100+n%60)[Math.max(0,j-1)]
     const ticks=5+(i+j)%4,until=ticks-Math.floor(age*9)
     type(strip,until>0?(Number(c)+until)%10:c,0,x,y,Z+.194,.09,0,.86,.129)
     if(until<=0)continue
     const a=(age*9%1)*Math.PI
     holder.rotation.set(a,0,0)
     holder.position.set(x,y+.032*Math.cos(a),Z+.201+.032*Math.sin(a))
     holder.scale.set(.081,.064,.004)
     holder.updateMatrix()
     leaves.setMatrixAt(advancing++,holder.matrix)
   }
   parts.count=count;leaves.count=advancing
   parts.instanceMatrix.needsUpdate=leaves.instanceMatrix.needsUpdate=true
 }
}
