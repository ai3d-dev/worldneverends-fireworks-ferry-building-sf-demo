// The bulkhead, finger piers, ferry landing floats and distant rim of the bay.
export function coast({mat,box,cyl,put,program,beam,random,feature}){
 const paint=(n,c,r=.69,m=.0)=>mat(n,c,r,m)
 paint('ocean','#165366',.14,.19)
 paint('wharf','#968c82');paint('asphalt','#555454',.86);paint('coping','#cabdab')
 paint('piles','#41362f');paint('wear','#69625e');paint('iron','#283335',.35,.63)
 paint('seaGlass','#264857',.16,.53);paint('lettuce','#587262',.72)
 paint('portWhite','#ede9dd',.36,.08);paint('shade','#1a252a');paint('zinc','#7e8b8a',.42,.34)
 paint('antiqueGold','#eda837',.38,.32);paint('lifering','#c74726');paint('canopy','#f8ecce')
 paint('brick','#975c4b');paint('concrete','#b6ada0');paint('paint','#ebe5cd')
 box('ocean',0,-2.48,-940,5200,.16,3200)
 box('asphalt',0,-2.18,1041,4400,4.04,2050)
 box('wharf',0,-1.57,30.3,4300,3.12,26.6)
 box('coping',0,-.38,16.6,3400,.8,.9)
 box('wharf',0,-.63,-9,238,1.24,53)
 box('concrete',0,-.56,-50,61,1.1,29)
 box('shade',0,-1.35,-50,59,.52,27)
 const pierIds=[]
 function piles(x,z,n,step,axis=0,cap=true){
   for(let i=0;i<n;i++){
     const X=x+step*i*(1-axis),Z=z+step*i*axis
     const y=cap?.38+random()*.13:-.48
     const id=put('pole','piles',X,(y-4)/2,Z,.56,4+y,.56)
     if(i===0)pierIds.push(id)
     if(cap)put('pole','wear',X,y-.1,Z,.61,.18,.61)
   }
 }
 piles(-115,-35.57,47,5)
 for(let s of [-1,1]){
  piles(30.56*s,-63,6,5,1)
  piles(118.95*s,-34,11,5,1)
  box('coping',s*30,-.16,-50,.56,.43,29)
  box('iron',s*30,1,-50,.09,.1,29)
  for(let z=-64;z<-34;z+=2)box('iron',s*30,.52,z,.075,1.04,.075)
  box('coping',s*74.5,-.21,-35.32,89,.52,.43)
  for(let b=0;b<4;b++){
   let x=s*(39+b*22)
   for(let h of [.44,1.04])box('iron',x,h,-35.2,15,.072,.078)
   for(let j=-3;j<=3;j++)box('iron',x+2.43*j,.535,-35.2,.077,1.05,.08)
  }
 }
 piles(-30,-64.5,13,5)
 for(let x of [-97,-52,52,96,139]){
  const start=x===139?16:-35,L=x===139?96:54
  const end=start-L
  box('zinc',x,-.75,start-L/2,4.8,.46,L+1,-1.02/L)
  box('shade',x,-1.97,end-3,9.6,1.42,28)
  box('concrete',x,-1.24,end-3,9.74,.2,28)
  for(let s of [-1,1]){
   for(let i=0;i<=6;i++){
    const z=start-i*L/6
    box('portWhite',x+2.26*s,1.4-i*.17,z,.17,3.9,.17)
    if(i<6)beam('portWhite',x+2.28*s,-.05-i*.17,z,x+2.28*s,1.03-i*.17,z-L/6,.094)
   }
   for(let h of [.14,.86,3.04])box('portWhite',x+2.27*s,h-.51,start-L/2,.13,.14,L,-1.02/L)
   box('zinc',x+s*1.38,3,start-L/2,2.84,.18,L,-1.02/L,0,-s*.18)
   for(let z=end-15;z<=end+11;z+=8){
    cyl('iron',x+s*4.38,-.68,z,.69,5.44,.69);cyl('portWhite',x+s*4.38,2.07,z,.74,.26,.74)
    box('antiqueGold',x+s*4.74,-1.75,z,.29,1,.88)
   }
  }
  box('concrete',x,3.87,start,6.15,1.35,1.55)
  box('seaGlass',x,3.86,start-.81,4.78,.73,.045)
  for(let s of [-1,1])box('concrete',x+s*2.75,1.75,start,.72,3.66,1.55)
 }
 feature('A pile-supported apron and central plaza step out over the bay between the passenger berths.',pierIds)
 // The long shed roofs and clerestories of the finger piers.
 for(let [x,w,len] of [[-196,52,216],[-337,70,183],[-436,32,226],[-663,61,154],[-759,36,213],[-903,67,173],[-1053,77,234],[-1180,71,267],[242,59,142],[425,45,180],[688,79,261],[877,56,236],[1140,87,240]]){
  const z=17-len/2,side=x<0?-1:1, h=x===242?5.5:8+random()*3
  box('wharf',x,-1.17,z,w+9,2.26,len)
  box('shade',x,-2.29,z,w+7,.42,len-2)
  box(x<0?'concrete':'brick',x,h/2,z+1,w,h,len-14)
  for(let s of [-1,1]){
   box('zinc',x+s*w*.25,h+1.15,z+1,w*.515,.4,len-13,0,0,-s*Math.atan(5/w))
   box('seaGlass',x+s*w*.502,h*.7,z+1,.29,2.4,len-16)
   box('zinc',x+s*w*.502,h*.53,z+1,.6,.2,len-16)
   for(let j=0;j<13;j++)box('coping',x+s*w*.503,h/2,z+1+(j-6)*(len-15)/12,.57,h,.59)
  }
  box('seaGlass',x,h+2.43,z,9,1.44,len-32);box('portWhite',x,h+3.18,z,10,.25,len-31)
  box('wharf',x,h*.56,z-len/2+7,w+1,h*1.13,.76)
  for(let i=-2;i<=2;i++)box('iron',x+i*w/5,h*.44,z-len/2+6.45,w/6,h*.82,.37)
  piles(x-w/2-3,z-len/2,8,(w+6)/7,0,false)
 }
 // Pier 7 open timber promenade and the shorter public pier to the south.
 for(const [x,l] of [[-522,231],[318,132]]){
  box('piles',x,-.42,17-l/2,11,.72,l)
  for(let s of [-1,1]){
   box('iron',x+s*5,1,17-l/2,.13,.12,l)
   piles(x+s*5,18-l,Math.floor(l/7),7,1,false)
   for(let i=0;i<l-5;i+=8)box('iron',x+s*5,1.9,18-l+i,.18,3.82,.18)
  }
 }
 // Long ridges use octave noise and a falloff at the waterline. No height maps.
 program('bayHills',['lettuce'],`
 for j in 0..23{
  for i in 0..157{
    let u=i/156;let v=j/22;let a=u*6.2831853;
    let rad=0.48*pow(v,.7);
    let x=rad*sin(a);let z=rad*cos(a);
    let n=noise(x*6,3,z*7)*.44+noise(x*15,1,z*16)*.29+noise(x*54,9,z*57)*.16;
    let h=(1-v*v)*(.52+n)*(.87+.15*sin(4*a))-.04;
    let q=vertex(x,h,z);color(.47+n*.63,.55+n*.5,.51+n*.25);
    if(i>0&&j>0){quad(q-158,q-1,q,q-157);}
  }
 }`)
 for(let i=-5;i<=5;i++)put('bayHills','lettuce',i*392,-3,-1510+random()*116,1040,46+random()*71,522,0,random()*.4,0)
 put('bayHills','lettuce',-456,-4,-1083,675,64,375)
 put('bayHills','lettuce',-998,-5,-705,635,51,398)
 put('bayHills','lettuce',-1352,-6,-500,445,99,483)
}
