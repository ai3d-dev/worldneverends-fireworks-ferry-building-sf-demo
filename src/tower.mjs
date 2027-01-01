// View axis +Z points toward Market Street. Measurements in metres.
// Each dial is one instanced, open-backed ring. Its numerals, ticks,
// segmented centre glass and both hands are solid geometry.
const dial = `
fn ring(slot,ra,za,rb,zb){
  material(slot);
  for i in 0..121{
    let a=i*pi/60;
    let s=sin(a);let c=cos(a);
    let k=vertex(ra*s,ra*c,za);
    vertex(rb*s,rb*c,zb);
    if(i>0){quad(k-2,k,k+1,k-1);}
  }
}
fn band(slot,ri,ro,back,face){
  ring(slot,ri,back,ri,face);
  ring(slot,ri,face,ro,face);
  ring(slot,ro,face,ro,back);
  ring(slot,ro,back,ri,back);
}
let ca=1;
let sa=0;
fn aim(a){ca=cos(a);sa=sin(a);}
fn pv(x,y,z){return vertex(ca*x+sa*y,ca*y-sa*x,z);}
fn bar(x1,y1,x2,y2,w1,w2,b,f){
  let k=count();
  for j in 0..2{
    let z=lerp(b,f,j);
    pv(x1-w1/2,y1,z);pv(x1+w1/2,y1,z);pv(x2+w2/2,y2,z);pv(x2-w2/2,y2,z);
  }
  quad(k,k+3,k+2,k+1);quad(k+4,k+5,k+6,k+7);
  for j in 0..4{
    let q=k+(j+1)%4;
    let p=k+j;
    let n=vertex(vx(p),vy(p),b);
    vertex(vx(q),vy(q),b);
    vertex(vx(q),vy(q),f);
    vertex(vx(p),vy(p),f);
    quad(n,n+1,n+2,n+3);
  }
}
band(4,2.44,3.215,.01,.248);
band(0,2.46,3.19,.24,.286);
band(1,2.39,2.47,.231,.315);
band(2,3.19,3.22,.244,.31);
band(1,1.73,1.825,-.238,.185);
band(1,1.125,1.207,.12,.183);
fn pane(m,r,t,b,e){
  material(m);
  for i in b..e+1{
    let a=i*pi/60;
    let k=vertex(r*sin(a),r*cos(a),.132);
    vertex(t*sin(a),t*cos(a),.132);
    if(i>b){quad(k-2,k,k+1,k-1);}
  }
}
for j in 0..4{
  let b=j*30;
  pane(3+(j==2),.013,1.167,b,b+30);
  pane(3+(j==0||j==2||j==3),1.167,1.76,b,b+10);
  pane(3+(j==3),1.167,1.76,b+10,b+30);
  aim(j*pi/2);
  material(1);
  bar(0,0,0,1.77,.07,.069,.126,.196);
  aim(j*pi/2+pi/6);
  bar(0,1.18,0,1.76,.058,.071,.126,.19);
  aim(j*pi/2+pi/4);
  bar(0,.08,0,2.478,.024,.032,.199,.223);
}
for i in 0..60{
  aim(i*pi/30);
  material(2);
  if(i%5==0){
    bar(0,3.177,0,3.349,.145,.151,.246,.36);
    bar(0,3.349,0,3.426,.151,.014,.246,.36);
    material(5);
    bar(0,3.251,0,3.287,.036,.036,.358,.376);
  }else{
    bar(0,3.159,0,3.35,.102,.108,.243,.35);
  }
}
fn stroke(x,y,w){bar(x,2.45,y,3.21,w,w*1.18,.282,.345);}
material(2);
for h in 0..12{
  let a=h*pi/6;
  if(h>=1 && h<=4){
    for i in 0..h{aim(a+(i-(h-1)/2)*.066);stroke(0,0,.088);}
  }
  if(h>=5 && h<=8){
    let n=h-5;
    let b=a-n*.033;
    aim(b);
    stroke(0,-.229,.086);stroke(0,.229,.044);
    for i in 0..n{aim(b+.115+i*.066);stroke(0,0,.086);}
  }
  if(h>=9 || h==0){
    let n=h-10;if(h==0){n=2;}
    let b=a-n*.034;
    aim(b);
    stroke(.184,-.238,.089);stroke(-.184,.238,.047);
    for i in 0..abs(n){aim(b+sign(n)*(.116+i*.066));stroke(0,0,.087);}
  }
}
fn hand(a,d,z,w){
  aim(a);
  material(2);
  bar(0,-.12,0,d*.54,w,w*.56,z,z+.063);
  bar(0,d*.54,0,d*.609,w*.6,w*.91,z,z+.064);
  bar(0,d*.609,0,d*.67,w*.91,w*1.04,z,z+.064);
  bar(0,d*.67,0,d,w*1.04,.028,z,z+.064);
  bar(0,d*.498,0,d*.534,w*.87,w*.87,z-.012,z+.077);
}
hand((4+8/60)*pi/6,2.345,.406,.291);
hand(8*pi/30,3.059,.508,.188);
band(2,.026,.178,-.251,.596);
band(5,.002,.077,.59,.636);
`

// A turned lantern sits above two square, progressively narrowing belfries.
const lantern = `
fn turn(m,x,z,r0,y0,r1,y1,n){
  material(m);
  for i in 0..n+1{
    let a=2*pi*i/n;
    let s=sin(a);let c=cos(a);
    let k=vertex(x+s*r0,y0,z+c*r0);
    vertex(x+s*r1,y1,z+c*r1);
    if(i>0){quad(k-2,k,k+1,k-1);}
  }
}
fn mould(m,r,b,t){
  turn(m,0,0,r*.84,b,r,b,48);
  turn(m,0,0,r,b,r,t,48);
  turn(m,0,0,r,t,.001,t,48);
}
fn pavilion(base,top,rad,k,d){
  mould(0,rad+d*1.32,base,base+.2);
  mould(2,rad*.685,base+.18,top);
  for j in 0..k{
    let a=(j+.5)*2*pi/k;
    let x=rad*sin(a);
    let z=rad*cos(a);
    turn(1,x,z,d*1.19,base+.198,d*1.19,base+.35,12);
    turn(0,x,z,d*1.19,base+.35,d,base+.47,12);
    turn(0,x,z,d,base+.47,d*.871,top-.28,12);
    turn(1,x,z,d*.871,top-.28,d*1.29,top-.13,12);
    turn(0,x,z,d*1.29,top-.13,d*1.29,top+.02,12);
  }
  turn(1,0,0,.01,top,rad+1.4*d,top,48);
  turn(0,0,0,rad+1.4*d,top,rad+2*d,top+.203,48);
  mould(0,rad+2*d,top+.2,top+.315);
}
pavilion(61.49,64.85,1.532,12,.184);
mould(1,1.86,65.16,65.36);
mould(0,2.115,65.36,65.56);
for i in 0..42{
  let a=i*pi/21;
  turn(0,1.96*sin(a),1.96*cos(a),.049,65.55,.049,66.34,6);
}
turn(0,0,0,1.91,66.282,2.021,66.282,48);
turn(0,0,0,2.021,66.282,2.021,66.372,48);
turn(0,0,0,2.021,66.372,1.91,66.372,48);
pavilion(65.56,68.14,1.06,12,.113);
mould(1,1.22,68.446,68.67);
mould(3,1.286,68.664,68.79);
for j in 0..97{
  let a=j*pi/48;
  let r=1.22+.035*(j%6==0);
  for i in 0..16{
    let t=i*pi/32;
    let k=vertex(r*cos(t)*sin(a),68.79+1.36*sin(t),r*cos(t)*cos(a));
    material(3+(j%6==1));
    if(i>0 && j>0){quad(k-17,k-1,k,k-16);}
  }
}
mould(4,.373,70.101,70.264);
turn(3,0,0,.328,70.263,.117,70.765,24);
for j in 0..9{
  let a=(j-4)*pi/9;
  let b=(j-3)*pi/9;
  turn(4,0,0,.292*cos(a),71.018+.292*sin(a),.292*cos(b),71.018+.292*sin(b),24);
}
turn(3,0,0,.199,71.222,.081,71.6,24);
`

// Draped, two-sided cloth with 13 stripes and five-point stars in staggered rows.
const ensign = `
fn point(u,v,d,s){
  let a=8.6*u-1.6*v+1.14*sin(u*7);
  let x=u*4.91+.126*u*sin(v*5.5+u);
  let y=-2.66*v-u*.42+u*.173*sin(5*u+v*3);
  let z=.32*sqrt(u)*sin(a)+.12*u*sin(24*u+v*1.2);
  return vertex(x,y,z+d*s);
}
for j in 0..2{
  let s=2*j-1;
  for iy in 0..27{
    for ix in 0..51{
      let k=point(ix/50,iy/26,.004,s);
      if(iy>0 && ix>0){
        material(floor((iy-1)/2)%2);
        if(ix<=20 && iy<=14){material(2);}
        if(j==1){quad(k-52,k-1,k,k-51);}else{quad(k-52,k-51,k,k-1);}
      }
    }
  }
  material(1);
  for iy in 0..9{
    for ix in 0..6-iy%2{
      let u=(ix*2+1+iy%2)/30;
      let v=(iy+1)*7/130;
      let k=point(u,v,.022,s);
      for n in 0..11{
        let a=n*pi/5;
        let r=.015-.008*(n%2);
        let p=point(u+r*sin(a),v-r*1.83*cos(a),.022,s);
        if(n>0){if(j==1){tri(k,p,p-1);}else{tri(k,p-1,p);}}
      }
    }
  }
}
`

export function tower({mat,box,cyl,put,program}) {
  const skin='tColusa', trim='tCornice', deep='tBed', shell='tShell', ink='tIron'
  const glass='tVent', gold='tBrass', bronze='tBronze', copper='tCap', opal='tOpal'
  mat(skin,'#c7c5be',.75)
  mat(trim,'#dedad0',.69)
  mat(deep,'#979892',.84)
  mat(shell,'#b9b8b1',.79)
  mat(ink,'#191818',.41,.31)
  mat(glass,'#263137',.26,.38)
  mat(gold,'#bc914c',.35,.67)
  mat(bronze,'#504c43',.47,.58)
  mat(copper,'#817460',.45,.55)
  mat(opal,'#ece7dc',.39,.13)
  mat('tMilk','#c4cfc9',.27,.1,{clearcoat:.44,clearcoatRoughness:.22})
  mat('tSmoke','#bab49f',.33,.11)
  mat('tRed','#b41e33',.86)
  mat('tBlue','#243d67',.86)
  program('tDial',[opal,trim,ink,'tMilk','tSmoke',gold],dial)
  program('tLantern',[trim,shell,bronze,copper,gold],lantern)
  program('tEnsign',['tRed',opal,'tBlue'],ensign)
  const z0=17
  const slab=(m,b,t,w)=>box(m,0,(b+t)/2,z0,w,t-b,w)
  const steps=(start,arr)=>{for(const [y,w,m=skin] of arr){slab(m,start,y,w);start=y}}
  // Inset shaft with recessed panels and staggered stair windows.
  slab(deep,15.5,43.12,8.98)
  steps(15.5,[[16.38,10.21,shell],[16.49,10.45,trim],[16.65,10.34,skin]])
  steps(42.97,[[43.18,9.8],[43.25,9.93,deep],[43.4,10.22],[43.53,10.46,trim],
    [43.66,10.03,shell],[45.11,9.55,deep],[45.29,9.95],[45.42,10.16,deep],
    [45.74,10.33],[45.88,10.55],[46,10.94,trim],[46.19,11.37],[46.33,11.49,trim],
    [46.42,11.3,bronze],[46.98,9.89],[47.14,10.16,trim],[47.34,9.85,shell]])
  // Two open bell stages with louvers set back behind the colonnades.
  slab(bronze,47.31,51.37,5.28)
  steps(51.33,[[51.49,9.91],[51.59,10.02,trim],[51.73,9.91,shell],[52.34,9.8],
    [52.46,10.12,deep],[52.65,10.28],[52.74,10.56],[52.89,10.82,trim],[52.95,10.72,bronze],
    [53.55,9.8],[53.7,9.97,trim],[53.82,9.84,shell],[54.31,7.71],[54.44,7.95,trim],
    [54.79,7.7],[54.92,8.16],[55.08,8.4,trim],[55.13,8.33,bronze],[55.59,5.86],
    [55.73,6.12,trim],[55.9,5.8,shell]])
  slab(bronze,55.87,59.34,3.06)
  steps(59.26,[[59.47,5.85,trim],[59.84,5.8],[59.97,6.08,deep],[60.07,6.22],
    [60.22,6.53,trim],[60.29,6.42,bronze],[60.77,5.82],[60.91,5.95,trim],[61.51,3.84,shell]])

  for(let side=0;side<4;side++) {
    const a=side*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
    const at=(x,y,z)=>[x*c+z*s,y,z0+z*c-x*s]
    const block=(m,x,y,z,w,h,d)=>box(m,...at(x,y,z),w,h,d,0,a)
    const facing=(m,x,b,t,front,w,back=4.43)=>block(m,x,(b+t)/2,(front+back)/2,w,t-b,front-back)
    const pilaster=(x,base,top,z,r)=>{
      const row=(m,b,t,w)=>block(m,x,(b+t)/2,z,w,t-b,w)
      row(skin,base,base+.226,r*1.42)
      row(trim,base+.225,base+.328,r*1.27)
      row(skin,base+.327,top-.298,r)
      row(shell,top-.33,top-.27,r*1.134)
      row(trim,top-.269,top-.157,r*1.23)
      row(skin,top-.157,top,r*1.42)
    }
    // Wrap a single corner per rotation to avoid doubled faces.
    block(skin,4.25,29.81,4.25,1.26,26.36,1.26)
    for(const sign of [-1,1])facing(skin,sign*1.25,16.61,41.385,4.88,.51)
    facing(skin,0,41.385,42.997,4.88,7.24)
    for(const sign of [-1,0,1]){
      const x=2.5625*sign
      const w=sign===0?1.99:2.115
      for(const dir of [-1,1])facing(skin,x+dir*(w/2-.11),16.6,41.385,4.793,.22)
      facing(skin,x,41.064,41.385,4.793,w-.44)
      const width=w-.44
      const voids=sign===0?[19.93,31.38]:[25.66]
      let y=16.61
      for(const h of voids){
        facing(skin,x,y,h-1.19,4.717,width)
        for(const dir of [-1,1]) {
          facing(skin,x+dir*(width+.626)/4,h-1.19,h+1.19,4.717,(width-.626)/2)
          block(shell,x+dir*.286,h,4.641,.054,2.38,.195)
        }
        block(glass,x,h,4.511,.55,2.38,.079)
        for(const off of [-1.067,0,1.067])block(ink,x,h+off,4.562,.53,.064,.064)
        block(trim,x,h-1.145,4.653,.66,.116,.364)
        block(shell,x,h+1.142,4.625,.642,.098,.183)
        y=h+1.19
      }
      facing(skin,x,y,41.064,4.717,width)
      if(sign===0)facing(shell,x,35.89,36.15,4.803,width)
    }
    // Brackets beneath the clock frame and stayed spindle.
    for(let i=0;i<12;i++){
      const u=i*Math.PI/6
      block(bronze,2.783*Math.sin(u),38+2.783*Math.cos(u),4.884,.128,.123,.452)
    }
    put('tDial',opal,...at(0,38,4.946),1,1,1,0,a)
    for(const sign of [-1,1])block(skin,sign*4.264,44.38,4.685,1.23,1.443,.38)
    for(let j=-3;j<=3;j++){
      const x=j*1.031
      block(glass,x,44.377,4.79,.809,1.15,.041)
      for(const y of [43.81,44.957])block(trim,x,y,4.876,1.029,.3,.254)
      for(const dx of [-.457,.457])block(skin,x+dx,44.382,4.875,.105,1,.25)
      if(j===0){
        cyl(bronze,...at(0,44.38,4.93),.752,.23,.752,Math.PI/2,0,-a)
        cyl(gold,...at(0,44.38,5.063),.443,.06,.443,Math.PI/2,0,-a)
      } else for(const dx of [-.19,0,.19])block(bronze,x+dx,44.38,4.826,.033,.91,.052)
    }
    for(const [y,n,z,w,h,d] of [[45.939,23,5.314,.251,.22,.41],[52.698,22,5.183,.189,.182,.27],[60.055,15,3.154,.144,.139,.24]]){
      for(let i=0;i<n;i++)block(trim,z*2*((i+.5)/n-.5),y,z,w,h,d)
    }
    for(const [base,top,offset,r] of [[47.327,51.347,4.324,1.114],[55.89,59.33,2.312,1.106]]){
      const mid=(base+top)/2
      block(skin,offset,mid,offset,r,top-base,r)
      block(trim,offset,base+.162,offset,r+.089,.324,r+.089)
      block(trim,offset,top-.188,offset,r+.118,.376,r+.118)
      const lower=base<50
      for(const x of lower?[-3.51,-2.106,-.702,.702,2.106,3.51]:[-.635,.635]){
        pilaster(x,base,top,offset+.162,lower?.36:.288)
      }
      for(let i=0;i<17;i++){
        const y=base+.142+(top-base-.21)*i/17
        block(i%3===1?bronze:glass,0,y,lower?2.723:1.604,lower?5.29:3.04,.103,.24)
      }
    }
    for(const [base,r,mul] of [[53.68,4.421,1],[55.072,3.586,.965],[60.87,2.55,.826]]){
      block(shell,r,base+.162,r,.54*mul,.36,.54*mul)
      cyl(bronze,...at(r,base+.389,r),.391*mul,.144,.391*mul)
      put('orb',copper,...at(r,base+.643*mul,r),.504*mul,.547*mul,.504*mul)
      cyl(gold,...at(r,base+.94*mul,r),.121,.295,.121)
    }
  }
  put('tLantern',trim,0,0,z0)
  cyl(deep,0,74.882,z0,.175,7.202,.175)
  put('orb',gold,0,78.488,z0,.233,.231,.233)
  put('tEnsign','tRed',0,78.199,z0,1,1,1,0,.487)
  for(const y of [75.54,78.18])cyl(bronze,0,y,z0,.186,.101,.186)
}
