// Low-poly commuters use sculpted cross-sections and a contrapposto stride.
// Per-vertex linear colours preserve the clothing as instance pigments change.
const visitor=`
let rr=1;let gg=1;let bb=1;
fn tint(r,g,b){rr=r;gg=g;bb=b;}
fn row(start,x,y,z,w,d){
 for i in 0..9{
  let t=i*pi/4;
  let k=vertex(x+w*sin(t),y,z+d*cos(t));color(rr,gg,bb);
  if(start==0 && i>0){quad(k-10,k-9,k,k-1);}
 }
}
for j in 0..2{
 let s=j*2-1;
 tint(.043,.038,.03);
 row(1,s*.099,.007,s*.165+.05,.047,.111);
 row(0,s*.099,.054,s*.165+.05,.058,.141);
 row(0,s*.099,.135,s*.165,.042,.067);
 tint(.046,.066,.11);
 row(1,s*.099,.082,s*.165,.062,.074);
 row(0,s*.099,.283,s*.115,.073,.083);
 row(0,s*.099,.476,s*.09+.073,.065,.086);
 row(0,s*.089,.672,s*.035+.039,.086,.094);
 row(0,s*.086,.938,0,.096,.12);
 tint(.84,.79,.69);
 row(1,s*.16,1.45,.027,.057,.051);
 row(0,s*.20,1.376,.018,.082,.081);
 row(0,s*.239,1.112,-s*.087,.059,.068);
 row(0,s*.23,.906,.082-s*.143,.051,.055);
 tint(.54,.32,.21);
 row(1,s*.23,.923,.082-s*.143,.037,.045);
 row(0,s*.224,.803,.096-s*.143,.031,.028);
 row(0,s*.224,.78,.097-s*.143,.004,.004);
}
tint(.55,.33,.19);
row(1,0,1.38,.04,.064,.069);
row(0,0,1.538,.062,.063,.064);
row(1,0,1.483,.111,.034,.046);
row(0,0,1.548,.079,.087,.098);
row(0,0,1.624,.078,.094,.102);
tint(.047,.032,.02);
row(0,0,1.659,.069,.103,.119);
row(0,0,1.718,.059,.084,.089);
row(0,0,1.752,.059,.02,.024);
tint(.8,.74,.68);
row(1,0,.828,0,.19,.121);
row(0,0,.941,0,.184,.122);
row(0,0,1.032,.01,.157,.103);
row(0,0,1.276,.021,.196,.133);
row(0,0,1.406,.022,.223,.105);
row(0,0,1.466,.03,.097,.086);
row(0,0,1.45,.03,.032,.041);
`
export function market({random,mat,program,box,put,feature}){
 mat('portraitAmber','#c18964');mat('portraitUmber','#87523a');mat('portraitOchre','#e8ae88')
 mat('denim','#4f87aa');mat('saffron','#ffb34a');mat('wine','#bd5247')
 mat('eucalyptus','#53a597');mat('moleskin','#6b6c80');mat('oakSeat','#915635')
 mat('navy','#325269');mat('canvas','#fbf6ea',.78)
 const cloth=['canvas','canvas','canvas','portWhite','navy','wine','eucalyptus','canopy']
 const outfits=['denim','saffron','wine','eucalyptus','moleskin','canopy','navy','canvas','zinc','concrete']
 const pick=a=>a[Math.floor(random()*a.length)]
 program('commuter',[],visitor)
 function person(x,z,a=random()*Math.PI*2,y=0){
  const h=.89+.2*random(),w=.85+.27*random()
  put('commuter',pick(outfits),x,y,z,w,h,w,0,a,0)
  const face=['portraitAmber','portraitUmber','portraitOchre'][Math.floor(w*231)%3]
  put('orb',face,x+Math.sin(a)*.092*w,y+1.568*h,z+Math.cos(a)*.092*w,.201*w,.194*h,.221*w,0,a,0)
 }
 const tents=[]
 function stall(x,z,s){
  let roof=pick(cloth)
  tents.push(put('cap',roof,x,2.96,z,3.5,1.34,3.5))
  box(roof,x,2.25,z,3.5,.24,3.5)
  for(let a of [-1,1])for(let b of [-1,1])box('zinc',x+1.56*a,1.13,z+1.56*b,.062,2.26,.062)
  box('oakSeat',x,.45,z+1.1*s,3,.9,.75)
  box('canopy',x,.91,z+1.1*s,3.1,.095,.84)
  for(let j=-2;j<=2;j++){
   box('dry',x+.565*j,1.01,z+1.1*s,.54,.136,.706)
   box(pick(['lifering','saffron','hedge','blade','wine']),x+.565*j,1.1,z+1.1*s,.48,.14+random()*.21,.63)
  }
  box('canvas',x,1.69,z-1.55*s,2.8,.61,.039)
  box('navy',x,1.51,z-1.48*s,2.1,.055,.039)
  if(random()>.24)person(x+.36,z,s===1?0:Math.PI)
 }
 for(let s of [-1,1]){
  for(let j=0;j<13;j++)if(j!==4&&j!==8){
   const x=s*(22.4+j*5.9)
   stall(x,27.55,1)
   if(j%2===0)person(x-.1,30.22,3.22)
  }
  for(let j=0;j<5;j++)for(let k=0;k<2;k++)stall(s*(6.7+j*4.38),-41.6-k*12.44,k===0?-1:1)
  for(let i=0;i<12;i++)person(s*(5+random()*92),32+random()*4,Math.PI*.5*s)
  for(let i=0;i<8;i++)person(s*(8+random()*90),-31+random()*4.4)
  for(let i=0;i<7;i++)person(s*(1.9+random()*16),-49+random()*3)
  for(let i=0;i<9;i++)person(s*(15+random()*70),85+random()*11,random()*5,.145)
  for(let i=0;i<5;i++)person(s*(14+random()*65),.6+random()*2.3,Math.PI*.52*s)
  for(let i=0;i<3;i++)person(s*(2.3+random()*5),24+random()*7)
 }
 // Slatted benches with frames and profile cuts, and planter boxes.
 for(let x of [-83,-65,-47,-29,-11,11,29,47,65,83]){
  for(let z of [-31.7]){
   const sign=Math.sign(z)
   for(let i=0;i<5;i++)box('oakSeat',x,.471,z+(i-2)*.119,2.83,.066,.101)
   for(let i=0;i<3;i++)box('oakSeat',x,.65+i*.15,z+sign*(.297+i*.028),2.83,.133,.048,-.17*sign)
   for(let s of [-1,1]){
    box('iron',x+s*1.11,.222,z,.1,.46,.524)
    box('iron',x+s*1.11,.68,z+sign*.367,.063,.718,.068,-.17*sign)
   }
  }
 }
 feature('Canvas produce stalls occupy the approach and both sides of the plaza behind the clock tower.',tents.filter((_,i)=>i%3===0))
}
