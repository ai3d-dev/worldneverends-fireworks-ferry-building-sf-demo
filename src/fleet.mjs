// Twin waterjet ferry. Local origin at the waterline, bows along -Z.
// Reference dimensions 39.7 m by 10.5 m. Sections are lofted in the browser.
const ferry = `
fn plank(m,y,w,bow,aft,r,y2,w2,bow2,aft2,r2,cap){
  material(m);
  let hub=count();
  if(cap==1){vertex(0,y2,(aft2+bow2)*.5);}
  if(cap==-1){vertex(0,y,(aft+bow)*.5);}
  for i in 0..29{
    let j=i%28;
    let q=floor(j/7);
    let a=(q+j%7/6)*pi/2;
    let sx=1-2*(q>1);let sz=1-2*(q==1||q==2);
    let xx=sin(a)-sx;let zz=cos(a)-sz;
    let k=vertex(sx*w+r*xx,y,lerp(bow,aft,(sz+1)/2)+r*zz);
    vertex(sx*w2+r2*xx,y2,lerp(bow2,aft2,(sz+1)/2)+r2*zz);
    if(i>0){
      quad(k-2,k,k+1,k-1);
      if(cap==1){tri(hub,k-1,k+1);}
      if(cap==-1){tri(hub,k,k-2);}
    }
  }
}
fn plate(m,y,h,w,b,a,r){
  plank(m,y,w,b,a,r,y+h,w,b,a,r,0);
  for j in 0..2{
    let k=count();
    vertex(0,y+h*j,(b+a)*.5);
    for i in 0..29{
      let p=i%28;
      let q=floor(p/7);
      let t=(q+p%7/6)*pi/2;
      let sx=1-2*(q>1);let sz=1-2*(q==1||q==2);
      let v=vertex(sx*(w-r)+r*sin(t),y+h*j,lerp(b,a,(sz+1)/2)+r*(cos(t)-sz));
      if(i>0){if(j==1){tri(k,v-1,v);}else{tri(k,v,v-1);}}
    }
  }
}
// Variable waterplane, fine entries, raked bows and raised chines.
fn hull(m,x,y,w,bow,y2,w2,bow2){
  material(m);
  for j in 0..2{
    let dir=2*j-1;
    for i in 0..27{
      let t=i/26;
      let zs=1-pow(1-t,1.6);
      let taper=1-pow(1-t,5);
      let k=vertex(x+dir*(.022+taper*w),y,lerp(bow,19.73,zs));
      vertex(x+dir*(.022+taper*w2),y2,lerp(bow2,19.73,zs));
      if(i>0){
        if(j==0){quad(k-2,k,k+1,k-1);}else{quad(k-1,k+1,k,k-2);}
      }
    }
  }
  let n=vertex(x-w-.022,y,19.73);vertex(x+w+.022,y,19.73);
  vertex(x+w2+.022,y2,19.73);vertex(x-w2-.022,y2,19.73);quad(n,n+1,n+2,n+3);
}
for j in 0..2{
  let x=(2*j-1)*3.924;
  hull(1,x,-1.31,.68,-18.85,-.06,1.108,-19.37);
  hull(0,x,-.06,1.108,-19.37,.766,1.221,-19.696);
  hull(2,x,.766,1.221,-19.696,.907,1.263,-19.76);
  hull(0,x,.907,1.263,-19.76,1.462,1.302,-19.856);
  hull(3,x,1.462,1.302,-19.856,1.585,1.302,-19.856);
  let k=count();
  material(4);
  for i in 0..27{
    let t=i/26;
    let d=.022+1.302*(1-pow(1-t,5));
    let z=lerp(-19.856,19.73,1-pow(1-t,1.6));
    let p=vertex(x-d,1.585,z);vertex(x+d,1.585,z);
    if(i>0){quad(p-2,p,p+1,p-1);}
  }
  material(0);
  for i in 0..4{
    let y=i*.53;
    let z=-19.393-y*.294;
    let p=vertex(x-.024,y,z);vertex(x+.024,y,z);
    if(i>0){quad(p-2,p,p+1,p-1);}
  }
}
// Metallic rubbing strake and through-deck.
plate(0,1.012,.271,5.01,-16.911,19.31,1.36);
plate(1,1.282,.225,5.227,-16.967,19.43,1.4);
plate(4,1.506,.106,5.17,-16.881,19.359,1.32);
plank(3,1.61,4.79,-14.925,15.6,2.29,2.29,4.738,-14.73,15.6,2.25,0);
plank(5,2.29,4.738,-14.73,15.6,2.25,4.104,4.624,-13.97,15.6,2.21,0);
plank(3,4.104,4.624,-13.97,15.6,2.21,4.332,4.615,-13.89,15.6,2.17,0);
plate(3,4.332,.186,5.124,-14.322,18.64,1.97);
plate(0,4.518,.118,5.131,-14.322,18.64,1.97);
plate(4,4.636,.058,5.027,-14.31,18.58,1.95);
plank(3,4.693,4.456,-13.394,6.045,2.01,5.356,4.423,-13.191,6.045,2.01,0);
plank(5,5.356,4.423,-13.191,6.045,2.01,7.002,4.208,-12.51,6.045,1.95,0);
plate(3,6.997,.302,4.716,-13.142,6.578,2.03);
plate(4,7.299,.066,4.585,-13.021,6.489,2.03);
// Raked wheelhouse glass under a visor, plus an instrument plinth.
plank(3,7.364,3.077,-11.19,-4.36,.69,7.956,3.066,-11.141,-4.36,.68,0);
plank(5,7.956,3.066,-11.141,-4.36,.68,9.385,3.36,-11.661,-4.05,.76,0);
plate(3,9.384,.239,3.673,-12.04,-3.76,.93);
plate(4,9.623,.068,3.54,-11.983,-3.9,.92);
plate(3,9.691,.257,1.951,-8.83,-5.064,.37);
`

export function fleet({mat,box,put,beam,program}) {
  const navy='fNavy',red='fVermilion',rubber='fRubber',deck='fDeck',glass='fSaloon'
  const white='portWhite', steel='zinc', blue='fAzure'
  mat(navy,'#193b5b',.33,.27)
  mat(red,'#d05237',.41,.14)
  mat(rubber,'#21282b',.85,.03)
  mat(deck,'#9da8ac',.68,.15)
  mat(glass,'#243e4a',.113,.41,{clearcoat:.66,clearcoatRoughness:.11})
  mat(blue,'#106194',.38,.27)
  mat('fFoam','#c3e2df',.62)
  mat('fWash','#77a8aa',.53)
  mat('fGreen',['#68da8e',1.3])
  mat('fRed',['#ff4940',1.3])
  program('fCatamaran',[navy,rubber,red,white,deck,glass],ferry)
  const vessels=[
    [-63,-87,0,1,red,1], [63,-85,0,.944,blue,-1],
    [108,-92,0,1.07,'antiqueGold',-1], [-208,-321,-.98,1.025,red,0]
  ]
  for(const [x,z,yaw,k,accent,berth] of vessels){
    const s=Math.sin(yaw),c=Math.cos(yaw)
    const at=(u,v,w)=>[x+c*u+s*w*k,v-2.4,z-s*u+c*w*k]
    const part=(m,u,v,w,a,b,d)=>box(m,...at(u,v,w),a,b,d*k,0,yaw)
    const rod=(m,u,v,w,h,r)=>put('pole',m,...at(u,v,w),r,h,r)
    const line=(m,u,v,w,U,V,W,d,h=d)=>beam(m,...at(u,v,w),...at(U,V,W),d,h)
    put('fCatamaran',navy,x,-2.4,z,1,1,k,0,yaw)
    for(const side of [-1,1]){
      const u=side*4.892
      // Deck rails, rubbing strips, and double banks of windows.
      part(accent,side*4.746,2.153,1.074,.075,.189,24.966)
      part(accent,side*4.452,5.142,-3.526,.067,.127,14.731)
      part(white,side*5.193,1.554,2.194,.113,.148,30.54)
      part(navy,side*4.701,3.976,1.46,.094,.15,23.34)
      for(let i=0;i<16;i++){
        const q=-11.373+i*1.634
        line(i%4===0?white:rubber,side*4.766,2.26,q,side*4.643,4.131,q,.094,.134)
      }
      for(let i=0;i<10;i++){
        const q=-10.404+i*1.591
        line(i%3===0?white:rubber,side*4.441,5.347,q,side*4.233,7.059,q,.094,.143)
      }
      for(let i=0;i<5;i++){
        const q=-10.19+i*1.26
        line(white,side*3.079,7.945,q,side*3.376,9.417,q,.11,.096)
      }
      for(const y of [5.21,5.682])part(white,u,y,11.466,.067,.065,12.82)
      for(let j=0;j<12;j++)rod(white,u,5.196,5.087+j*1.157,.997,.083)
      for(const y of [2.079,2.582]){
        line(white,u,y,-11.67,u,y,-14.891,.077)
        line(white,u,y,-14.891,side*3.947,y,-16.47,.077)
        line(white,u,y,14.98,u,y,18.07,.077)
      }
      for(const w of [-14.891,-13.42,-11.67,14.98,16.48,18.07])rod(white,u,2.083,w,.991,.085)
      for(const w of [-10.012,11.428]){
        part(white,side*4.775,2.747,w,.142,2.259,1.297)
        part(glass,side*4.857,3.038,w,.073,1.29,.901)
        part(steel,side*4.891,2.284,w+.433,.077,.085,.271)
        part(rubber,side*5.137,1.419,w,.247,.39,1.746)
      }
      for(let i=0;i<6;i++){
        const w=7.364+1.363*i
        part(navy,side*2.855,5.162,w,2.206,.184,.516)
        part(blue,side*2.855,5.431,w+.262,2.206,.616,.121)
        for(const dx of [-.768,.768])part(steel,side*2.855+dx,4.926,w,.126,.496,.331)
      }
      // Aft stanchions and ventilation cowls.
      for(const w of [16.219,18.049])rod(white,side*4.48,2.981,w,2.771,.193)
      part(white,side*3.11,6.213,4.878,1.307,3.013,1.679)
      part(accent,side*3.11,7.702,4.878,1.399,.48,1.71)
      part(rubber,side*3.11,7.974,4.878,1.173,.16,1.411)
      for(let j=0;j<4;j++)part(rubber,side*3.11,6.32+j*.216,5.74,1.171,.103,.072)
      // Upper walk-around railing and equipment.
      for(let j=0;j<10;j++)rod(white,side*4.413,7.798,-10.716+j*1.656,.922,.063)
      for(const y of [7.852,8.245])part(white,side*4.412,y,-3.271,.06,.063,14.991)
      part(side<0?'fRed':'fGreen',side*3.6,9.642,-9.768,.228,.239,.407)
      rod(white,side*2.126,9.984,-6.391,.675,.694)
      put('orb',white,...at(side*2.126,10.261,-6.391),.688,.561,.688)
      line(steel,side*1.421,9.902,-7.02,0,11.839,-6.782,.097)
      for(const w of [-9.691,-6.221])rod(steel,side*2.71,10.711,w,2.051,.037)
      rod(rubber,side*3.863,1.911,-16.144,.538,.239)
      part(rubber,side*3.86,2.163,-16.146,.237,.106,.69)
      // Twin jet housings, stern lights, and liferaft packs.
      part(rubber,side*3.961,.226,19.901,1.071,.786,.531)
      part(accent,side*3.41,6.028,6.085,1.881,.492,.174)
      for(let j=0;j<3;j++){
        const w=-.731+j*1.583
        part(white,side*3.274,7.768,w,1.274,.746,1.286)
        part(steel,side*3.274,7.767,w,.127,.782,1.315)
      }
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3
        line('lifering',u,5.145+Math.sin(a)*.372,15.92+Math.cos(a)*.372,u,5.145+Math.sin(a+Math.PI/3)*.372,15.92+Math.cos(a+Math.PI/3)*.372,.141)
      }
    }
    for(let i=-2;i<=2;i++){
      line(white,i*1.061,7.923,-11.171,i*1.079,9.422,-11.708,.102)
      line(white,i*1.09,5.322,-13.247,i*1.035,7.018,-12.532,.113)
      line(white,i*1.14,2.278,-14.764,i*1.105,4.111,-14.015,.139)
      part(white,1.79*i,3.24,15.655,.113,1.897,.147)
      part(white,1.07*i,6.07,6.064,.113,1.927,.105)
      part(white,1.023*i,8.71,-4.177,.116,1.399,.312)
    }
    for(let j=0;j<9;j++){
      rod(white,j*.976-3.904,2.099,-16.46,.999,.072)
      rod(white,j*1.141-4.564,5.202,17.822,1.015,.072)
    }
    for(const y of [2.079,2.582])part(white,0,y,-16.461,7.931,.07,.07)
    for(const y of [5.21,5.682])part(white,0,y,17.822,9.804,.068,.066)
    part(accent,0,4.468,-14.349,5.211,.185,.091)
    part(accent,0,7.143,-13.146,5.312,.174,.079)
    part(accent,0,7.128,6.589,4.932,.184,.094)
    rod(white,0,11.329,-6.8,3.391,.216)
    rod(steel,0,13.274,-6.8,1.07,.079)
    part(white,0,12.717,-6.819,2.557,.167,.27)
    part(steel,0,11.92,-6.803,3.09,.123,.096)
    put('orb',white,...at(0,13.86,-6.817),.233,.27,.233)
    for(let j=0;j<10;j++){
      const w=15.906+j*.249
      part(deck,0,1.746+j*.294,w,1.931,.158,.315)
    }
    if(berth) {
      const dock=x<0?-52:x===63?52:96
      for(const w of [-10.012,11.428]){
        const end=z+w*k
        if(end<=-105.7||end>=-78.4||Math.abs(end+80)<1.16)continue
        const walk=dock-berth*3.127
        const ship=x+berth*4.821
        beam(deck,ship,-.776,end,walk,-1.088,end,.141,1.38)
        for(const dz of [-.64,.64]){
          beam(white,ship,.204,end+dz,walk,-.093,end+dz,.067)
          beam(white,ship,-.773,end+dz,ship,.208,end+dz,.071)
          beam(white,walk,-1.123,end+dz,walk,-.094,end+dz,.071)
        }
      }
      for(const dir of [-1,1]){
        beam('piles',...at(berth*4.811,1.701,dir*14.987),dock-berth*4.38,-.832,dir===1?-80:-104,.061)
      }
    }else{
      // Short, irregular crests taper into the disturbed water behind the stern.
      for(const dir of [-1,1])for(let j=0;j<31;j++){
        const q=15+j*2.54
        const u=dir*(3.661+j*.626+Math.sin(j*1.7)*.994)
        const w=1.107-j*.027
        box('fWash',...at(u,.031,q),w,.056,3.256,0,yaw+dir*.258)
        box('fFoam',...at(u+dir*.343,.054,q+Math.sin(j*6)),w*.328,.068,1.281+.606*Math.cos(j*5.26),0,yaw+dir*.305)
        box('fWash',...at(u*.482,.018,q+6),w*.674,.046,2.074,0,yaw+dir*.133)
      }
    }
  }
}
