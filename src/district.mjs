// Waterfront district in a frame aligned to Market Street. Southwest is local +Z.
// Principal silhouettes are located explicitly. Side streets and infill are seeded.
const faces = `
let c=1;let s=0;
fn side(k){ c=cos(k*pi/2); s=sin(k*pi/2); }
fn pt(x,y,z,b){vertex(c*x+s*z,y,c*z-s*x);color(b,b,b);}
fn face(x,y,z,w,h,b){
  let n=count();
  pt(x-w/2,y,z,b);pt(x+w/2,y,z,b);
  pt(x+w/2,y+h,z,b);pt(x-w/2,y+h,z,b);
  quad(n,n+1,n+2,n+3);
}
fn blade(x,y,z,w,h,d,b){
  face(x,y,z,w,h,b);
  for j in 0..2{
    let xx=x+w*(j-.5); let n=count();
    pt(xx,y,z,b*.59);pt(xx,y,z-d,b*.59);
    pt(xx,y+h,z-d,b*.59);pt(xx,y+h,z,b*.59);
    if(j==0){quad(n+3,n+2,n+1,n);}else{quad(n,n+1,n+2,n+3);}
  }
}
fn roof(w,y,d,b){
  let n=count();
  pt(-w/2,y,-d/2,b);pt(-w/2,y,d/2,b);
  pt(w/2,y,d/2,b);pt(w/2,y,-d/2,b);
  quad(n,n+1,n+2,n+3);
}
`

// Nine bays per side. Each span gets a shared exposure and local blind variations.
// A separate masonry or metal shell behind the panes controls the spandrel tint.
const block = faces+`
for k in 0..4{
 side(k);
 for j in 0..10{
  let row=(.82+.18*rand())*(.62+.038*j);
  for i in 0..9 {
   let b=(.26+rand()*.74)*row;
   if(rand()<.06){b=.99;}
   face((i-4)*4,.85+j*4,18.405,3.78,2.98,b);
  }
 }
}
`

// A single stepped vertical bundle. Four bundles make one office tower at
// Embarcadero Center. Fluted fins project beyond the gray-blue ribbon windows.
const bundle = faces+`
material(0); roof(19,168,38,.64);
for k in 0..4{
 side(k);
 let cols=9;let z=19;
 if(k%2==1){cols=18;z=9.5;}
 let w=cols*19/9;
 material(1);face(0,0,z-.31,w,168,.38);
 for j in 0..40{
  let y=4+j*4;let row=(.57+.38*j/40)*(.84+.16*rand());
  material(2);
  face(0,y,z+.04,w,.87,.78);
  for i in 0..9 {
   material(1);
   let b=(.52+rand()*.48)*row;
   if(rand()<.05){material(3);b=.72;}
   face(((i+.5)/9-.5)*w,y+.87,z,w/9-.016,3.12,b);
  }
 }
 material(0);
 for i in 0..cols+1 {
  let x=(i/cols-.5)*w;
  blade(x,0,z+.49,.45,168,.61,.83+.17*rand());
 }
 face(0,164,z+.12,w,4,.88);
 face(0,0,z+.12,w,2,.62);
}
`

// One Market and masonry neighbors. Recess window assemblies and model the
// arched piano nobile with individual intrados strips and a projecting keystone.
const historic=faces+`
material(0);roof(68,42,37,.62);
for k in 0..4{
 side(k);
 let cols=16;let z=18.5;let w=68;
 if(k%2==1){cols=9;z=34;w=37;}
 let span=w/cols;
 material(0);face(0,0,z-.16,w,42,.83);
 for i in 0..cols{
  let x=((i+.5)/cols-.5)*w;
  for f in 0..8{
   let y=9.2+4*f;
   material(1);
   if(rand()<.22){material(2);}
   face(x,y,z,2.53,2.99,.68+rand()*.32);
   material(3);
   face(x,y,z+.08,.119,2.99,.79);
   face(x,y+2,z+.08,2.53,.12,.97);
   face(x,y-.22,z+.15,2.93,.22,.96);
  }
  material(1);
  face(x,0,z,3,5.2,.43);
  let n=count();
  pt(x,5.2,z,.43);
  for p in 0..11{
    let a=p*pi/10;
    pt(x+1.5*cos(a),5.2+1.5*sin(a),z,.45);
    if(p>0){tri(n,n+p,n+p+1);}
  }
  material(3);
  for p in 0..10 {
   let a=p*pi/10;let a1=(p+1)*pi/10;
   n=count();
   pt(x+1.5*cos(a),5.2+1.5*sin(a),z+.49,.89);
   pt(x+1.96*cos(a),5.2+1.96*sin(a),z+.49,.89);
   pt(x+1.96*cos(a1),5.2+1.96*sin(a1),z+.49,.89);
   pt(x+1.5*cos(a1),5.2+1.5*sin(a1),z+.49,.89);
   pt(x+1.5*cos(a),5.2+1.5*sin(a),z-.14,.48);
   pt(x+1.5*cos(a1),5.2+1.5*sin(a1),z-.14,.48);
   quad(n,n+1,n+2,n+3);quad(n+3,n+5,n+4,n);
  }
  blade(x,6.39,z+.67,.37,1.12,.81,.92);
  blade(x,0,z+.09,.21,5.21,.13,.68);
  face(x,3.6,z+.1,3,.21,.78);
 }
 material(3);
 for i in 0..cols+1{
   let x=w*(i/cols-.5);
   blade(x,0,z+.55,span-3,5.3,.72,.85);
   blade(x,5.28,z+.33,.48,36.3,.54,.82);
   face(x,4.82,z+.67,1.6,.36,.96);
 }
 face(0,7.8,z+.41,w,.45,.86);face(0,8.26,z+.63,w,.31,1);
 face(0,40.16,z+.48,w,.43,.69);face(0,40.6,z+.79,w,.77,.93);
 face(0,41.57,z+.91,w+.32,.48,.99);
}
`

// The elliptical curtain wall and luminous crown of Salesforce, plus the
// ribbed taper and setbacks of the Transamerica Pyramid in one district frame.
const peaks=`
fn point(x,y,z,b){vertex(x,y,z);color(b,b,b);}
fn ring(a,y,r,b){
 let d=34-2*y/326-11*pow(y/326,3)+r;
 let x=cos(a);let z=sin(a);
 point(296+d*sign(x)*pow(abs(x),.77),y,614+d*sign(z)*pow(abs(z),.77),b);
}
fn panel(a,a1,y,y1,r,b){
 let n=count();
 ring(a,y,r,b);ring(a,y1,r,b);ring(a1,y1,r,b);ring(a1,y,r,b);
 quad(n,n+1,n+2,n+3);
}
for j in 0..70{
 let y=j*4.65857143; let b=.54+.46*j/70;
 for i in 0..32{
  let a=i*pi/16;let a1=(i+1)*pi/16;
  material(0);if(j>=63){material(2);}
  panel(a,a1,y,y+4.65857143,0,b*(.66+.34*rand()));
  material(1);panel(a,a1,y,y+.79,.28,.93);
 }
}
for i in 0..32{
 let a=i*pi/16;
 let n=count();
 point(296,326.1,614,.89);
 ring(a+pi/16,326.1,0,.94);ring(a,326.1,0,.94);
 tri(n,n+1,n+2);
}
fn tip(k,x,y,d,b){
 let a=k*pi/2-.53;let z=(260-y)*.11+.34+d;
 point(-488+x*cos(a)+z*sin(a),y,630-x*sin(a)+z*cos(a),b);
}
for k in 0..4{
 material(1);
 for j in 0..2{
  let y=j*194;let h=194-j*128;
  let r=28.94-.11*y;let n=count();
  tip(k,-r,y,0,.98);tip(k,r,y,0,.98);tip(k,r-.11*h,y+h,0,.96);tip(k,.11*h-r,y+h,0,.96);
  quad(n,n+1,n+2,n+3);
 }
 material(3);
 for j in 0..46{
  let y=11+j*4;
  let cols=floor((28.94-.11*(y+3))*.71);
  for i in 0..cols{
   let x=(i-cols/2)*2.8;let n=count();
   let b=.52+.48*rand();
   tip(k,x+.47,y,.14,b);tip(k,x+2.33,y,.14,b);tip(k,x+2.33,y+2.4,.14,b);tip(k,x+.47,y+2.4,.14,b);
   quad(n,n+1,n+2,n+3);
  }
 }
}
`

// Break up the hard edge along the lawn with branched, open, irregular crowns.
// This placement shares the district coordinate frame and its single draw origin.
const plazaTrees=`
fn branch(x,y,z,dx,h,dz,r) {
 material(5);
 let k=count();
 for b in 0..2{
  for j in 0..5{
   let a=1.25664*j;let w=r*(1-.64*b);
   point(x+cos(a)*w+dx*b,y+h*b,z+sin(a)*w+dz*b,.72+.2*b);
   if(b==1){let l=k+(j+1)%5;quad(k+j,k+5+j,l+5,l);}
  }
 }
}
fn london(x,z,scale){
 let base=.121; let top=scale*3.54;
 let u=(rand()-.5)*.49;
 branch(x,base,z,u,top,0,.271*scale);
 for j in 0..8{
  let a=2.39996*j+1.32*rand();let d=scale*(2.59-.246*j);
  let dx=cos(a)*d;let dz=sin(a)*d;
  let h=(1.57+.37*j+rand()*.73)*scale;
  let cx=x+u+dx;let cy=base+top+h;let cz=z+dz;
  branch(x+u,base+top-.13,z,dx,h,dz,.117*scale);
  material(4);
  let hue=.56+rand()*.42;
  let rad=(1.65+.65*rand())*scale;
  for b in 0..4{
   for i in 0..7{
    let angle=(i%6)*pi/3+.43*b;
    let w=rad*(.73+rand()*.55);
    if(i%6==0 || b==0 || b==3){w=rad;}
    let r=w*.90;
    if(b==0 || b==3){r=0;}
    let f=hue*(.26+.204*b)*(.65+.52*rand());
    let k=vertex(cx+r*cos(angle),cy+(b-1.5)*.63*w,cz+r*sin(angle));
    color(f,min(1,f*1.04),f*.73);
    if(b*i>0){
     if(b==1){tri(k-8,k-1,k);}
     if(b==2){quad(k-8,k-1,k,k-7);}
     if(b==3){tri(k-8,k,k-7);}
    }
   }
  }
  material(6);
  for g in 0..21{
   let a1=g*2.39996;let slope=rand()*2-1;
   let R=rad*(.88+.26*rand());let pR=R*sqrt(1-slope*slope);
   let X=cx+cos(a1)*pR;let Z=cz+sin(a1)*pR;let Y=cy+slope*R;
   let b0=hue*(.64+.27*slope);let k0=count();
   point(X-.41,Y-.29,Z-.26,b0*.54);
   point(X+.21,Y+.34,Z-.16,b0);
   point(X+.31,Y-.19,Z+.34,b0*.74);
   tri(k0,k0+1,k0+2);
  }
 }
}
for j in 0..13{
 london(-308+j*14.26,86+rand()*3,.89+.38*rand());
}
for j in 0..9{
 london(-306+j*16.24,117+12*rand(),.81+.41*rand());
}
for j in 0..6{
 london(-93+j*14.81,142+rand()*2,.8+.33*rand());
}
`

export function district({mat,box,cyl,put,program,beam}){
 const palette={
   dPortland:['#c6bbac',.77],dStucco:['#d4cdc5',.81],dSand:['#bda489',.75],
   dPorcelain:['#e1dfd6',.57,.19],dTerra:['#a2715e',.72],dTile:['#9b573d',.67],
   dDark:['#393c44',.43,.27],dSteel:['#7e8992',.37,.49],dBlue:['#677d8b',.38,.36],
   dFog:['#a8b1b3',.6,.25],dHotel:['#9c9488',.79],dBrown:['#584342',.57,.25],
   dRoof:['#888481',.87],dTrim:['#ddd2bb',.67],dBay:['#7695a9',.24,.51],
   dPewter:['#586978',.25,.48],dCyan:['#729697',.19,.42],dMirror:['#9fb7c0',.17,.42],
   dGold:['#ab9682',.28,.47],dAqua:['#69939c',.2,.57],dWindow:['#4c5960',.28,.41],
   dCrown:[['#c1d3dd',.17],.38,.24],dSidewalk:['#aaa59d',.92],dBrick:['#9a7058',.93],
   dJoints:['#6c625d',.86],dGrass:['#647d46',.91],dStream:['#526f74',.31,.36],
   dStripe:['#d4d1be',.78],dOchre:['#d7ac56',.7],dSoil:['#584f40',.85]
 };
 for(const [n,v] of Object.entries(palette)) mat(n,...v);
 program('dBlock',[],block);
 program('dCenter',['dPortland','dPewter','dSteel','dGold'],bundle);
 program('dMarket',['dSand','dWindow','dGold','dTrim'],historic);
 program('dPeaks',['dBay','dPorcelain','dCrown','dPewter','hedge','bark','blade'],peaks+plazaTrees);
 let seed=391;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const pick=a=>a[Math.floor(a.length*rand())],angle=-.53;
 function frame(x,z,a=0){
  const point=(u,v)=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)];
  const b=(m,u,y,v,w,h,d)=>{const [X,Z]=point(u,v);box(m,X,y,Z,w,h,d,0,a,0)};
  return {point,b};
 }
 function pad(x,z,w,d,a=0,m='dSidewalk'){box(m,x,m==="dGrass"?-.2:-.16,z,w,.61,d,0,a,0)}
 function plant(x,z,y,w,d,a){
  const {b}=frame(x,z,a);
  b('dRoof',0,y+.17,0,w+.55,.45,d+.55);
  b('dHotel',w*.08,y+1.8,d*.11,w*.43,3.3,d*.41);
  b('dSteel',w*.08,y+3.6,d*.11,w*.46,.36,d*.43);
  for(let i=0;i<3;i++) b('dFog',-w*.26,y+.94,(i-1)*.21*d,w*.136,1.5,d*.13);
 }
 const walls=['dPortland','dStucco','dHotel','dTerra','dBlue','dFog','dSteel','dBrown'];
 const glass=['dBay','dCyan','dPewter','dMirror','dWindow','dGold'];
 function office(x,z,w,d,h,a=0,m=pick(walls),g=pick(glass),ornament=0){
  const {b}=frame(x,z,a);
  b(m,0,h*.5,0,w,h,d);
  const tiers=Math.max(1,Math.round(h/45));
  for(let j=0;j<tiers;j++) put('dBlock',g,x,j*h/tiers,z,w/36,h/tiers/40,d/36,0,a,0);
  if(h>=60||ornament)plant(x,z,h,w,d,a);
  else b('dRoof',0,h+.13,0,w+.51,.46,d+.51);
  if(ornament===1){
   for(const q of [-1,1])for(let i=-4;i<=4;i++){
    b(m,i*w/9,h*.5,q*d*.5,.55,h+.7,1.3);
    b(m,q*w*.5,h*.5,i*d/9,1.3,h+.7,.55);
   }
  }else if(ornament===2){
   for(let j=0;j<tiers*10;j++) b(m,0,(j+.12)*h/(tiers*10),0,w+1.2,.78,d+1.2);
  }else if(ornament===3){
    for(let j=1;j<=4;j++)b(m,0,h+2*j,0,w*(1-j*.135),3.3,d*(1-j*.135));
    b('dSteel',0,h+14,0,.69,19,.69);
  }
 }

 // Financial District skyline and two different block grids meeting along Market.
 put('dPeaks','dBay',0,0,0);
 const pyramid=frame(-488,630,angle);
 pad(-488,630,82,84,angle);
 for(const sign of [-1,1]){
  pyramid.b('dStucco',sign*13,132,0,5.8,96,8.7);
  pyramid.b('dSteel',sign*13,180,0,5.4,2,8.3);
  pyramid.b('dPorcelain',sign*13,177,0,6.4,3,9.1);
 }
 function exoskeleton(x,z,w,d,h,m,a=0){
  const {point}=frame(x,z,a);
  for(let k=0;k<4;k++){
   const side=(t,f)=>{const [X,Z]=point(w*(Math.cos(k*Math.PI/2)*t+Math.sin(k*Math.PI/2))*.507,d*(Math.cos(k*Math.PI/2)-Math.sin(k*Math.PI/2)*t)*.507);return [X,f*h,Z]};
   for(let j=0;j<3;j++){
    beam(m,...side(-1,j/3),...side(1,(j+1)/3),1.17);
    beam(m,...side(1,j/3),...side(-1,(j+1)/3),1.17);
    beam(m,...side(-1,j/3),...side(1,j/3),1.52);
   }
   beam(m,...side(1,0),...side(1,1),1.58);
  }
 }
 office(409,526,41,39,210,0,'dSteel','dBay');
 exoskeleton(409,526,41,39,210,'dPorcelain');
 beam('dPorcelain',429,208,506,429,246.9,506,1.32);
 beam('dPorcelain',389,209,506,429,246.9,506,.95);
 beam('dPorcelain',429,209,546,429,246.9,506,.95);
 // 555 California, 101 California, One Maritime Plaza and Golden Gateway.
 office(-345,824,67,47,234,angle,'dBrown','dWindow',1);
 office(-184,454,52,50,181,angle,'dSteel','dMirror',2);
 office(-345,322,48,53,121,angle,'dDark','dPewter');
 exoskeleton(-345,322,48,53,121,'dSteel',angle);
 for(let i=0;i<3;i++) office(-319-62*i,154+42*i,56,29,76+5*i,angle,'dPortland','dPewter',2);
 // Stepped four-tower silhouette and connected podium.
 for(let i=0;i<4;i++){
  const [x,z]=frame(-169,181,angle).point(0,i*128);
  const {b,point}=frame(x,z,angle);
  pad(x,z,99,113,angle);
  b('dWindow',0,5.95,0,92,11.8,107);
  for(let k=0;k<3;k++)b('dPortland',0,3.69+4*k,0,94,1,110);
  for(let k=-6;k<=6;k++)b('dPortland',k*7.4,5.75,-53.73,.89,11.5,1.6);
  if(i<3)b('dPortland',0,7.9,64,20,2,25);
  for(let j=0;j<4;j++){
   const [X,Z]=point((j-1.5)*19.12,(j-1.5)*6.18);
   const h=[154,168,163,145][j]-(i===1||i===2?48:0);
   put('dCenter','dPortland',X,11.8,Z,1,(h-6)/168,1,0,angle,0);
   plant(X,Z,h+5.8,18.5,36,angle);
  }
 }

 // Hyatt Regency steps down to the plaza. Each terrace is a recessed room
 // ribbon behind a cantilevered concrete balcony, with staggered screens.
 pad(-58,210,83,119);
 box('dWindow',-58,5,208,75,10,110);
 box('dHotel',-58,10,208,79,1.7,114);
 for(let k=0;k<15;k++){
   const z=154+3.53*k,depth=259-z;
   box('dPewter',-57,12.65+k*3.75,z+depth*.5,71,3.8,depth);
   box('dPortland',-57,11.55+k*3.75,z+depth*.5-1.15,74,1.37,depth+3.4);
   box('dDark',-57,12.34+k*3.75,z-2.78,74,.16,.27);
   for(let j=-9;j<=9;j++){
    const x=-57+j*3.66;
    box('dPortland',x,12.65+k*3.75,z-1.48,.36,3.75,3.01);
    if(rand()>.63)box('dGold',x+1.83,12.65+k*3.75,z-.12,3.32,3.16,.14);
   }
 }
 for(const q of [-1,1]){
  box('dHotel',-57+q*34,34,234,5,68,55);
  for(let j=0;j<10;j++)box('dPortland',-57+q*36.58,35,210+j*5,.86,65,1.13);
 }
 box('dPortland',-57,67,232,74,1.2,55);
 cyl('dPewter',-55,71,232,34,9,34);
 for(let i=0;i<=2;i++)cyl('dStucco',-55,68.45+i*3.65,232,36,.91,36);
 for(let i=0;i<30;i++){
  let a=i*Math.PI/15;
  box('dHotel',-55+16.88*Math.cos(a),72,232+16.88*Math.sin(a),.53,7.45,.6);
 }
 // Plaza, fountain and park.
 pad(-58,115,98,70,0,'dBrick');
 for(let i=0;i<=9;i++)box('dJoints',-103+i*10,.148,115,.1,.03,70);
 for(let i=0;i<=6;i++)box('dJoints',-58,.149,85+10*i,98,.036,.1);
 box('dPortland',-103,.45,119,18,1.2,29);
 box('dStream',-103,1.08,119,16,.12,27);
 for(let i=0;i<10;i++){
  const u=-109+rand()*11,v=109+rand()*18,h=2.4+rand()*5;
  box('dHotel',u,h*.5+.59,v,1.41,h,1.44);
  box('dPortland',u+2,h+.4,v,5.43,1.4,1.45);
  box('dHotel',u+4,h-.35,v,1.43,1.36,1.46);
 }
 pad(-218,116,200,70,0,'dGrass');
 for(let i=0;i<5;i++)box('dSidewalk',-301+i*37,.15,116,4,.08,72);
 // South of Market. The landmark Southern Pacific building and twin One Market towers.
 for(const [x,z,w,h,d,a] of [[57,170,64,44,41,0],[149,113,60,26,35,0],[254,111,69,24,35,0],[-72,315,55,42,52,angle]]){
   pad(x,z,w+11,d+11,a);
   put('dMarket','dSand',x,0,z,w/68,h/42,d/37,0,a,0);
   plant(x,z,h,w,d,a);
 }
 pad(85,239,135,78);
 box('dStucco',85,9,239,120,18,69);
 office(52,238,49,60,167,0,'dStucco','dWindow',1);
 office(118,238,48,56,127,0,'dStucco','dWindow',1);
 // Street canyon extending inland.
 for(const s of [-1,1]){
  box('dOchre',s*.22,-.154,820,.15,.08,1480);
  box('dStripe',s*13,-.152,820,.18,.08,1480);
  for(let i=0;i<76;i++)box('dStripe',s*6.7,-.152,86+i*13,.23,.08,4.5);
  for(let i=0;i<26;i++){
   const z=109+i*18;
   cyl('dSteel',s*14.45,4.4,z,.26,9.2,.26);
   box('dDark',s*13.5,8.87,z,2.12,.21,.37);
   box('dCrown',s*12.66,8.69,z,.91,.21,.44);
  }
 }
 // Rincon Hill and the Transbay high-rises. Avoid placing tall volumes in the
 // projected view corridor of the bridge and the Ferry Building.
 for(const [x,z,w,d,h,m,g,r] of [
  [53,348,51,52,117,'dBlue','dAqua',2],[118,340,47,56,84,'dTerra','dWindow',0],
  [187,312,44,41,99,'dDark','dWindow',3],[283,328,47,42,188,'dFog','dMirror',2],
  [362,325,47,38,145,'dPorcelain','dBay',1],[458,328,39,37,132,'dSteel','dCyan',2],
  [519,303,43,41,150,'dFog','dMirror',1],[589,358,39,40,183,'dSteel','dBay',2],
  [648,281,42,41,161,'dStucco','dMirror',1],[707,402,39,48,193,'dPorcelain','dAqua',3],
  [53,468,48,58,101,'dHotel','dPewter',3],[145,472,52,50,164,'dFog','dBay',2],
  [233,467,48,41,158,'dSteel','dMirror',2],[325,475,44,40,196,'dDark','dBay',0],
  [513,456,40,42,121,'dStucco','dCyan',1],[614,474,46,45,94,'dTerra','dWindow',0],
  [56,614,52,48,144,'dPortland','dWindow',1],[131,614,52,47,163,'dFog','dAqua',0],
  [212,617,44,39,197,'dBlue','dMirror',2],[520,617,39,36,166,'dSteel','dAqua',0]
 ]){
  pad(x,z,w+9,d+10);office(x,z,w,d,h,0,m,g,r);
 }
 // Roof garden along the linear transit center.
 box('dPorcelain',376,12,732,65,24,359);
 box('dGrass',376,24,732,61,1,353);
 box('dSidewalk',376,24.49,732,7,.16,336);
 for(let j=0;j<18;j++)box('dWindow',376,12,564+j*18,65.55,11,15);
 // Waterfront warehouses, flats and offices on the rectilinear SoMa grid.
 for(let j=0;j<2;j++)for(let i=0;i<11;i++){
   const x=(j===0?355:207)+92*i,z=120+104*j;
   if(j===1&&i===5)continue;
   pad(x,z,80,73);
   office(x-17,z,37,55,20+rand()*27,0,pick(['dTerra','dHotel','dPortland']),pick(glass));
   office(x+19,z,31,48,17+rand()*22);
 }
 for(let i=0;i<9;i++)for(let j=0;j<7;j++){
   const x=63+99*i,z=764+j*120;
   if(i===3&&j<2)continue;
   const h=31+rand()*Math.max(18,155-j*22-i*10);
   pad(x,z,79,97);
   office(x,z,43+rand()*21,49+rand()*26,h,0,undefined,undefined,rand()>.8?3:0);
 }
 // North side street grid and sloping low-rise backdrop.
 for(let j=0;j<12;j++)for(let i=-10;i<6;i++){
   const [x,z]=frame(-169,181,angle).point(i*101,j*128);
   if(x>-59||z<126||x< -1360||z>1580)continue;
   if(i===0&&j<4||i===-1&&j<3||z<272&&x>-485)continue;
   if([[-488,630],[-345,824],[-184,454],[-345,322],[-72,315]].some(([u,v])=>Math.hypot(x-u,z-v)<87))continue;
   let h=19+rand()*Math.max(13,164-Math.hypot((x+207)*.24,(z-764)*.16));
   if(x< -650)h=20+rand()*27;
   pad(x,z,82,107,angle);
   office(x,z,46+rand()*22,44+rand()*38,h,angle,undefined,undefined,rand()>.82?3:0);
 }
}
