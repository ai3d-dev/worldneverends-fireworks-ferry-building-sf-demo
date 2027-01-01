import {concertX} from './north-layout.mjs'
import * as T from 'three'
import {listening} from './listening.mjs'
import {grand} from './piano.mjs'
import {potted} from './potted.mjs'

// The setting is a study of a listening nook, fitted to this model's window bays.
export function musicBay(api){
 const {box,mat,round,mesh,cyl,beam}=api
 const pi=Math.PI,pair=[-1,1],y=10.378
 const block=(m,x,h,z,w,t,d,...angles)=>box('sh'+m,x,h+y,z,w,t,d,...angles)
 const bar=(m,x,h,z,u,H,w,r)=>beam('sh'+m,x,h+y,z,u,H+y,w,r)
 const drum=(m,x,h,z,r,R,t,...angles)=>cyl('sh'+m,x,h+y,z,r,R,t,...angles)
 listening(api,-95.24,-16.42,pi/2)
 potted(api,-94.7,-18.745,1.915,13)
 potted(api,-85.28,-19.11,1.815,19)
 grand(api)
 mat('shKilim',0xc4a888,.87)
 // Narrow binding and knotted flax fringe on the two selvedges.
 block('Kilim',concertX,.007,-17.35,4.2,.014,3.12)
 for(const s of pair){
   block('Wool',concertX+2.095*s,.009,-17.35,.012,.012,3.12)
   for(let k=-122;k<=122;k++){
     const z=-17.35+k*.01265,x=concertX+2.094*s
     bar(k%5?'Linen':'Sand',x,.011,z,x+s*(.046+.01*Math.sin(1.83*k)),.004,z+.002*Math.cos(k),.006)
   }
 }
 // White oak slats frame a floating panel. Each skyline contour is a separate
 // cut relief, like the rise and fall of the hills beyond the windows.
 const wall=-95.56,centre=-16.42
 const panel=(m,u,h,r,w,t,d)=>block(m,wall+r,h,centre-u,d,t,w)
 panel('Walnut',0,1.94,.007,4.88,3.88,.013)
 for(let k=-39;k<=39;k++)if(Math.abs(k)>21){
   panel(k%4?'OakQuarter':'OakHoney',k*.061,1.94,.035,.041,3.88,.051)
 }
 mat('shBaffleBay',0x415450,.91)
 panel('BaffleBay',0,1.94,.018,2.628,3.88,.027)
 panel('Teak',0,.051,.049,4.88,.101,.075)
 for(const [m,w,t,d] of [['Teak',1.93,1.113,.076],['Brass',1.893,1.079,.10],['Paper',1.872,1.061,.105]]){
   panel(m,0,1.947,d,w,t,.037)
 }
 const painting=(m,g,u,h,r)=>mesh('sh'+m,g,wall+r,y+h,centre-u,0,pi/2)
 painting('OakVermilion',new T.CylinderGeometry(.205,.205,.005,60).rotateX(pi/2),.375,2.099,.129)
 for(let k=0;k<5;k++){
   const shape=new T.Shape()
   shape.moveTo(-.83,-.423)
   for(let i=0;i<=86;i++){
     const u=i/86*1.66-.83
     const h=.139-.101*k+.087*Math.sin(5*u+2.82*k)+.022*Math.cos(19*u-1.3*k)+.009*Math.cos(54*u+3.2*k)
     shape.lineTo(u,h)
   }
   shape.lineTo(.83,-.423);shape.closePath()
   const g=new T.ExtrudeGeometry(shape,{depth:.003,bevelEnabled:false})
   painting(['OakHoney','OakOchre','OakVermilion','BaffleBay','OakIndigo'][k],g,0,1.947,.132+.004*k)
 }
 panel('BrassDark',0,2.638,.067,.317,.066,.061)
 for(const u of pair)bar('BrassDark',wall+.061,2.64,centre+u*.126,wall+.365,2.727,centre+u*.177,.016)
 drum('BrassDark',wall+.365,2.728,centre,.034,.034,.869,pi/2)
 panel('LampIvory',0,2.699,.353,.827,.009,.029)
 // Three adjustable narrow-beam fixtures on an exposed track.
 for(const u of pair)block('Milk',concertX+.182+u*1.88,3.818,-17.14,.016,.923,.016)
 block('Milk',concertX+.182,3.347,-17.14,4.3,.061,.044)
 for(const x of [concertX-1.27,concertX+.01,concertX+1.4]){
   drum('Milk',x,3.273,-17.14,.035,.035,.12)
   drum('Milk',x,3.15,-17.14,.062,.062,.173)
   drum('Iron',x,3.066,-17.14,.058,.058,.009)
   drum('LampIvory',x,3.06,-17.14,.048,.048,.008)
 }
}
