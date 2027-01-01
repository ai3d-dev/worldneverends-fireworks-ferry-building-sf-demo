// Double deck western span, four trussed steel towers, paired cable catenaries,
// vertical suspenders and the heavy central anchorage.
export function bridge({mat,beam,box,feature}){
 const steel=mat('truss','#73808a',.5,.32), edge=mat('span','#adbac1',.36,.43)
 const anchors=[]
 const b=(m,x,y,z,w,h,d)=>box(m,943+x,y,z,w,h,d)
 const l=(m,x,y,z,X,Y,Z,w,d)=>beam(m,943+x,y,z,943+X,Y,Z,w,d)
 for(const z of [-246,-842,-1320,-1916]){
  anchors.push(b('wharf',0,4,z,43,15,26))
  b('coping',0,11,z,46,2.6,29)
  for(let s of [-1,1]){
   l(steel,s*18,11,z,s*13,155,z,4.5,6.8)
   l(edge,s*16.5,13,z+3.6,s*11.5,154,z+3.6,.66,.64)
   b(steel,s*13,155,z,4,5.9,8.5)
   b('lifering',s*13,158,z,1,.9,1)
  }
  for(let i=0;i<7;i++){
   let y=12+i*20,w=17-.64*i
   b(steel,0,y,z,w*2,2.57,4)
   for(let s of [-1,1])l(steel,s*w,y,z,-s*(w-.64),y+20,z,1.44,3.6)
  }
  b(edge,0,150,z,25,3.6,4.1)
 }
 b('wharf',0,36,-1081,47,80,55);b('coping',0,78,-1081,48,5,55)
 b('zinc',0,60,-980,28,2,2430)
 b('iron',0,53,-980,28,2.1,2430)
 for(let s of [-1,1]){
  const x=13.89*s
  for(const z of [165,63,-46,-163])b(steel,s*10,26,z,4,54,5)
  for(let i=0;i<193;i++){
   const z=211-i*12.5
   l(edge,x,54,z,x,59,z-6.25,.66)
   l(steel,x,54,z-12.5,x,59,z-6.25,.68)
  }
  for(let [a,b,y1,y2,sag,num] of [[125,-246,61,155,22,24],[-246,-842,155,155,83,52],[-842,-1081,155,78,15,21],[-1081,-1320,78,155,15,21],[-1320,-1916,155,155,83,48],[-1916,-2170,155,61,20,17]]){
   const height=t=>y1+(y2-y1)*t-4*sag*t*(1-t)
   for(let i=0;i<num;i++){
    let t=i/num,u=(i+1)/num,z=a+(b-a)*t
    l(edge,x,height(t),z,x,height(u),a+(b-a)*u,1.16)
    if(height(t)>62)l(steel,x,61,z,x,height(t),z,.31)
   }
  }
 }
 feature('Four braced towers on the western Bay Bridge carry paired suspension cables above a double deck.',anchors)
}
