// Colusa sandstone, fluted portico, glazed nave and independent market bays.
// All dimensions are in metres. The local street-facing normal is +Z.
export function hall({mat,box,cyl,put,program,beam}) {
  const colors={
    Ash:['#bdbbb1'], Shell:['#a7a599'], Limestone:['#d3cec0'], Coping:['#e5e1d4'],
    Base:['#858887'], Recess:['#535554'], Frame:['#243439',.32,.55], Iron:['#405251',.45,.4],
    Bronze:['#866c44',.28,.68], Glass:['#486372',.15,.31,{clearcoat:1,clearcoatRoughness:.08}],
    Pane:['#7c939e',.14,.31], Shade:['#34464b',.29,.23], Skylight:[['#8fa8b2',.12],.2,.38],
    Roof:['#787f7d',.68,.23], Zinc:['#62706e',.48,.49], Maroon:['#933c28'],
    Lamp:[['#ffc77c',2.8]], Red:[['#ef4932',.78],.35,.1],
    Letter:['#87261f',.47,.2], Canvas:['#ecdfc6'], Oak:['#876343'],
    Ink:['#263850'], Brick:['#936851'], Plaster:['#d4c4a4'], Sage:['#446453'],
    Banner:['#bd3330'], Porcelain:['#faf5e9'], Ground:['#807768']
  }
  for(const [name,params] of Object.entries(colors)) mat('h'+name,...params)
  const slots=['Ash','Shell','Limestone','Coping','Base','Recess','Frame','Iron','Bronze','Glass','Pane','Shade','Lamp','Oak','Plaster','Zinc'].map(n=>'h'+n)
  // Indexed facade generator. Extrude the four corners of each stone in winding order.
  const prism=`
    fn panel(a,b,c,d,e,f,g,h,i,j,k,l){
      let n=vertex(a,b,c);vertex(d,e,f);vertex(g,h,i);vertex(j,k,l);
      quad(n,n+1,n+2,n+3);
    }
    fn prism(m,a,b,c,d,e,f,g,h,z,t){
      material(m);
      panel(a,b,t,c,d,t,e,f,t,g,h,t);
      panel(g,h,z,e,f,z,c,d,z,a,b,z);
      panel(a,b,z,c,d,z,c,d,t,a,b,t);
      panel(c,d,z,e,f,z,e,f,t,c,d,t);
      panel(e,f,z,g,h,z,g,h,t,e,f,t);
      panel(g,h,z,a,b,z,a,b,t,g,h,t);
    }
    fn slab(m,x,y,z,w,h,d){
      let a=x-w/2; let b=y-h/2;
      prism(m,a,b,a+w,b,a+w,b+h,a,b+h,z-d/2,z+d/2);
    }
    fn bar(m,a,b,c,d,z,w,t){
      let r=atan2(d-b,c-a);let u=-sin(r)*w/2;let v=cos(r)*w/2;
      prism(m,a-u,b-v,c-u,d-v,c+u,d+v,a+u,b+v,z-t/2,z+t/2);
    }
  `
  const masonry=`
    fn ring(y,r,h,w,z,t,n,m,g){
      for i in 0..n {
        let a=pi*i/n+g; let b=pi*(i+1)/n-g;
        let u=cos(a);let v=sin(a);let p=cos(b);let q=sin(b);
        prism(m+(m==0 && i%5==1),u*r,y+v*h,u*(r+w),y+v*(h+w),p*(r+w),y+q*(h+w),p*r,y+q*h,z,t);
      }
    }
    fn arch(y,r,h,half,cap,z,t){
      for i in 0..20 {
        let a=pi*i/20;let b=pi*(i+1)/20;
        let x=cos(a)*r;let s=cos(b)*r;
        prism(0,s,y+h*sin(b),x,y+h*sin(a),x,cap,s,cap,z,t);
      }
      for j in 0..2 { slab(0,(j-.5)*(r+half),(y+cap)/2,(z+t)/2,half-r,cap-y,t-z); }
    }
    fn fan(y,r,h,z,n){
      for i in 1..n { let a=pi*i/n;
        bar(6,0,y,r*cos(a),y+h*sin(a),z,.047,.07); }
      ring(y,r*.49,h*.49,.051,z-.025,z+.03,14,6,0);
      ring(y,r-.08,h-.08,.085,z-.04,z+.045,24,6,0);
    }
  `
  program('hArcade',slots,prism+masonry+`
    arch(3.13,1.87,1.8,2.4,5.62,-.75,.12);
    ring(3.13,1.87,1.8,.32,.11,.195,15,0,.0028);
    ring(3.13,1.85,1.78,.055,.125,.24,16,2,0);
    ring(3.13,2.18,2.11,.055,.125,.22,16,2,0);
    prism(2,-.14,4.86,.14,4.86,.21,5.38,-.21,5.38,.12,.31);
    for j in 0..2 {
      let s=2*j-1;
      slab(5,s*2.14,1.55,-.32,.48,3.1,.85);
      for i in 0..6 {slab((i%4==1),s*2.135,.72+.395*i,-.32,.53,.385,.91);}
      slab(4,s*2.1,.27,-.32,.6,.54,.99);
      slab(2,s*2.1,.553,-.32,.6,.07,1.03);
      slab(2,s*2.08,3.065,-.31,.64,.15,1.06);
      slab(3,s*2.055,3.145,-.31,.69,.055,1.1);
      slab(2,s*2.135,8.7,-.29,.53,5.9,.82);
      slab(0,s*2.16,8.79,.14,.48,5.25,.16);
      slab(1,s*2.09,6.28,.19,.62,.42,.24);
      slab(2,s*2.07,6.51,.19,.66,.11,.28);
      slab(2,s*2.1,11.375,.17,.6,.18,.28);
      slab(2,s*2.05,11.55,.17,.7,.15,.38);
      slab(3,s*2.015,11.65,.17,.77,.065,.43);
    }
    arch(11.66,1.87,1.85,2.4,14.17,-.69,.12);
    ring(11.66,1.87,1.85,.29,.115,.22,17,0,.002);
    ring(11.66,1.846,1.826,.08,.12,.27,18,2,0);
    ring(11.66,2.14,2.12,.065,.12,.26,18,2,0);
    prism(2,-.115,13.43,.115,13.43,.17,13.93,-.17,13.93,.12,.33);
    slab(9,0,9.92,-.71,3.8,7.43,.095);
    slab(10,0,11.8,-.645,3.76,3.55,.035);
    fan(11.66,1.87,1.85,-.55,10);
    slab(6,0,10.27,-.55,3.76,.52,.19);
    slab(7,0,10.04,-.445,3.76,.075,.12);
    slab(7,0,10.51,-.445,3.76,.075,.12);
    for i in 0..4 {
      let x=(i-1.5)*1.2;
      slab(6,x,8.93,-.536,.126,5.48,.24);
      slab(7,x,8.93,-.39,.053,5.48,.061);
    }
    for i in 0..3 {slab(6,(i-1)*1.2,8.91,-.55,.036,5.48,.06);}
    for i in 0..6 {slab(6,0,6.95+i*.81,-.535,3.74,.051,.09);}
    slab(6,0,11.65,-.48,3.76,.12,.17);
    slab(2,0,6.35,-.19,3.77,.3,1.03);
    slab(3,0,6.5,-.19,3.8,.075,1.1);
    for i in 0..8 {slab(2,(i-3.5)*.6,14.125,.245,.23,.215,.31);}
  `)
  program('hPortal',slots,prism+masonry+`
    arch(9.95,2.94,3.02,3.53,14.35,-1.37,.19);
    ring(9.95,2.94,3.02,.5,.18,.305,29,0,.0018);
    ring(9.95,2.92,3,.095,.195,.395,32,2,0);
    ring(9.95,3.37,3.45,.1,.195,.376,32,2,0);
    prism(2,-.22,12.91,.22,12.91,.305,13.72,-.305,13.72,.19,.485);
    for i in 0..2 {
      let s=i*2-1;
      slab(1,s*3.25,4.975,-.59,.56,9.95,1.53);
      for j in 0..17 {slab(0,s*3.235,.293+.585*j,-.55,.59,.575,1.49);}
      slab(2,s*3.165,9.87,-.51,.73,.16,1.58);
      slab(3,s*3.115,9.985,-.51,.83,.09,1.69);
    }
    slab(9,0,9.24,-1.55,6.07,7.74,.23);
    fan(9.95,2.94,3.02,-1.407,12);
    for i in 0..9 {
      let x=(i-4)*.715;
      slab(6,x,7.595,-1.37,.069,4.72,.15);
      if(i%2==0){slab(7,x,7.595,-1.27,.119,4.72,.145);}
    }
    for i in 0..6 {slab(6,0,5.3+.92*i,-1.375,5.9,.088,.18);}
    slab(7,0,9.925,-1.37,5.91,.182,.22);
    slab(1,0,5.46,-1.37,5.93,.59,.86);
    slab(2,0,5.758,-1.37,5.98,.13,1.02);
    slab(5,0,5.21,-1.37,5.96,.105,.96);
  `)
  // The street colonnade and the waterside gallery share their cut stone and sashes.
  const wingHalf=14.1
  const bands=[
    ['Shell',5.56,.18,.47],['Limestone',5.704,.12,.71],['Coping',5.8,.084,.935],
    ['Recess',5.882,.09,.41],['Ash',6.048,.25,.46],['Limestone',6.18,.07,.63],
    ['Shell',14.12,.27,.35],['Limestone',14.32,.19,.79],['Coping',14.46,.1,1.135],
    ['Base',14.542,.06,.82],['Ash',14.945,.75,.5],['Coping',15.353,.12,.71]
  ]
  for(const s of [-1,1]){
    for(const f of [-1,1]){
      const wX=s*57.3, angle=f<0?Math.PI:0
      for(let i=0;i<18;i++){
        const x=s*(wingHalf+2.4+4.8*i)
        put('hArcade','hAsh',x,0,f*21.55,1,1,1,0,angle)
        // Vary the amount of sun shade dropped behind the upper sashes.
        if((i+f*s+2)%3!==1) {
          const h=.55+1.2*((i*13+s*f+20)%7)/7
          box(i%3?'hShade':'hPane',x+.6*s,10-h/2,20.93*f,1.13,h,.024)
        }
      }
      for(const [n,y,h,d] of bands)box('h'+n,wX,y,f*21.6,86.4,h,d)
      box('hShell',wX-.84*s,10.49,13.9*f,84.72,9.19,13.5)
      box('hRoof',wX-.28*s,15.039,14.17*f,85.84,.13,14.6)
      box('hShell',wX-.81*s,5.59,14.2*f,84.78,.66,14.55)
      box('hShade',s*50.68,2.625,11.8*f,94.87,5.25,11.52)
    }
    for(let i=-4;i<=4;i++)put('hArcade','hAsh',99.85*s,0,i*4.8,1,1,1,0,s*Math.PI*.5)
    for(const [n,y,h,d] of bands)box('h'+n,99.9*s,y,0,d,h,43.24)
    box('hBase',98.77*s,9.55,0,.49,10.97,42.61)
    box('hShade',98.25*s,2.64,0,.4,5.28,12.22)
    for(const f of [-1,1]){
      box('hLimestone',s*100.02,7.54,f*21.2,.98,15.08,1.34)
      box('hShell',s*8.57,10.195,f*13.58,11.05,9.92,12.46)
      box('hRoof',s*7.04,15.155,f*14.347,14.1,.11,14.64)
      box('hShell',s*7.04,5.625,f*13.4,14.1,.85,14.48)
    }
  }
  // Three archways between giant-order fluted columns and paired return columns.
  program('hOrder',slots,`
   fn course(y,r,f,m) {
     let base=count(); material(m);
     for i in 0..96 {
       let a=2*pi*i/96;
       let u=r-f*(1-cos(a*24));
       vertex(u*cos(a),y,u*sin(a));
       if(base>0){let j=base+i;let k=base+(i+1)%96;quad(j-96,j,k,k-96);}
     }
   }
   course(.77,.72,0,4);course(.87,.72,0,2);course(.91,.68,0,0);
   course(.947,.59,0,0);course(1.035,.652,0,2);course(1.13,.575,0,2);
   course(1.2,.56,0,1);course(1.26,.56,0,0);course(1.31,.528,.013,0);
   course(4,.525,.016,2);course(11.72,.448,.014,2);course(11.8,.46,0,0);
   course(11.84,.51,0,2);course(11.93,.5,0,1);course(11.96,.466,0,1);
   course(12.35,.53,0,0);course(12.77,.66,0,2);course(12.85,.68,0,0);
   for i in 0..12 {
     let a=i*pi/6;
     for j in 0..2 {
       let b=a+j*pi/12;let y=11.96+j*.36;let r=.48+.075*j;
       let n=vertex(r*cos(b),y,r*sin(b));
       vertex((r+.084)*cos(b+.207),y+.31,(r+.084)*sin(b+.207));
       vertex((r+.284)*cos(b),y+.387,(r+.284)*sin(b));
       vertex((r+.084)*cos(b-.207),y+.31,(r+.084)*sin(b-.207));
       vertex((r+.189)*cos(b),y+.495,(r+.189)*sin(b));
       material(2);tri(n,n+1,n+2);tri(n,n+2,n+3);tri(n+2,n+1,n+4);tri(n+2,n+4,n+3);
     }
   }
  `)
  for(const x of [-7.06,0,7.06]){
    put('hPortal','hAsh',x,0,22.226)
    if(x!==0)box('hShade',x,2.6,19.92,6.93,5.2,.3)
    box('hAsh',x,10.23,19.55,7.06,9.08,1.16)
  }
  for(const s of [-1,1]){
    for(const xx of [3.53,10.59,13.3]){
      const x=s*xx
      put('hOrder','hAsh',x,0,22.89)
      for(const [n,y,w,h] of [['Base',.145,1.61,.29],['Ash',.48,1.42,.39],['Limestone',.727,1.54,.132],
        ['Limestone',12.88,1.34,.114],['Coping',12.98,1.49,.096],['Ash',13.41,1.53,.796],
        ['Limestone',13.871,1.625,.13],['Coping',13.994,1.75,.13]]){
        box('h'+n,x,y,22.89,w,h,w)
      }
    }
    box('hShell',s*12.35,7.25,20.07,3.55,14.5,3.355)
    for(let j=0;j<19;j++)box((j%7===2)?'hShell':'hAsh',s*12.295,.375+j*.74,21.985,3.41,.728,.49)
    for(let j=0;j<3;j++){
      const y=2.93+4.08*j
      box('hRecess',s*11.923,y,22.242,1.35,2.55,.07)
      box('hGlass',s*11.923,y,22.299,1.13,2.347,.074)
      box('hIron',s*11.923,y,22.344,.065,2.38,.072)
      box('hIron',s*11.923,y+.295,22.344,1.17,.07,.072)
      box('hLimestone',s*11.923,y-1.3,22.37,1.74,.17,.36)
    }
    for(let j=0;j<3;j++){
      const x=s*(2.62+3.24*j)
      cyl('hFrame',x,4.9,20.393,.106,1.1,.106)
      cyl('hBronze',x,4.368,20.393,.433,.151,.433)
      cyl('hLamp',x,4.062,20.393,.336,.47,.336)
      cyl('hFrame',x,3.81,20.393,.35,.055,.35)
    }
  }
  for(const [n,y,w,h,d] of [['Ash',14.13,28.21,.24,3.45],['Coping',14.295,28.58,.103,3.97],
      ['Recess',14.4,28.22,.14,3.05],['Ash',14.976,28.21,1.072,3.28],
      ['Limestone',15.573,28.61,.215,3.68],['Coping',15.731,28.84,.105,3.89]]){
    box('h'+n,0,y,21.925,w,h,d)
  }
  for(let i=-29;i<=29;i++)box('hLimestone',i*.472,14.075,23.65,.184,.191,.333)
  // Bayside breezeway. The wider central arch spans an unobstructed path.
  for(const s of [-1,1])for(let j=0;j<2;j++) {
    put('hArcade','hAsh',s*(3.53+(j+.5)*5.285),0,-21.55,5.285/4.8,1,1,0,Math.PI)
  }
  put('hPortal','hAsh',0,0,-21.55,1,1,1,0,Math.PI)
  box('hShell',0,10.544,-18.045,7.17,9.28,3.83)
  for(const [n,y,h,d] of bands)if(y>13)box('h'+n,0,y,-21.6,28.2,h,d)
  else for(const s of [-1,1])box('h'+n,s*8.815,y,-21.6,10.57,h,d)
  // Folded red letter channels and luminous inserts, read from the water.
  // Each pair of digits is a vertex of a 6 by 9 drafting grid.
  const letters={
    P:'00095968655404', O:'010819596861501001', R:'00095968655404 3460',
    T:'0969 3930', F:'000969 0454', S:'685919080615556461501001',
    B:'00095968655404 5463615000', E:'69090060 0454', Y:'093569 3530', U:'090110506169',
    G:'68591908011050616434', D:'00093968513000', L:'090060', M:'0009356960', K:'0900 0469 0460',
    A:'003960 1454', N:'00096069', C:'6859190801105061', I:'1959 3930 1050', H:'0009 6069 0464'
  }
  const text='PORT OF SAN FRANCISCO'
  const centers=[]
  let offset=0
  for(const letter of text){
    const width=letter===' '?2.12:letter==='I'?1.98:2.754
    centers.push(offset+width*.5)
    offset+=width+.577
  }
  const line=offset-.577
  for(let i=0;i<text.length;i++) {
    const x=line/2-centers[i]
    if(text[i]===' ') continue
    for(const stroke of letters[text[i]].split(' ')) {
      const points=stroke.match(/../g).map(([u,v])=>[x-(u-3)*.39,16.02+.38*v])
      for(let j=1;j<points.length;j++) {
        const [a,b]=points[j-1], [c,d]=points[j]
        const l=Math.hypot(c-a,d-b)
        const r=Math.atan2(d-b,c-a)
        box('hLetter',(a+c)/2,(b+d)/2,-21.495,l+.244,.386,.322,0,0,r)
        box('hRed',(a+c)/2,(b+d)/2,-21.678,l+.071,.177,.061,0,0,r)
      }
    }
    for(const u of [-1.12,1.12])box('hIron',x+u,17.155,-21.245,.051,4.012,.067)
    beam('hZinc',x-1.12,15.11,-17.59,x-1.12,18.79,-21.19,.066)
  }
  for(const y of [16.22,17.66,19.145])box('hIron',0,y,-21.166,line,.06,.074)
  // A single decorative mesh for hand-sized details. The canton and stars follow the cloth.
  program('hDressings',['hBanner','hPorcelain','hInk','hBronze','hSage','hCanvas','hOak','hBrick','hMaroon','hGlass','hFrame','hIron','hLamp','hPlaster'],prism+`
   fn pin(x,y,z,u,v,a) {
     return vertex(x+u*3.92,y+v*2.28-u*(.18+.11*v)+.155*u*sin(u*10+a),z-(1.78-.89*(a==1))*u+.36*sqrt(u)*sin(u*11+a+v));
   }
   for k in 0..3 {
     let x=(k-1)*13.35;
     let y=21.34+(k==1)*1.08;
     for i in 0..38 {for j in 0..26 {
       let u=i/38; let v=j/26;
       if(k==1){
         material(floor(j/2)%2); if(i<15 && j>=12){ material(2); }
       }else{
         material(1);
         if(k==0){
           if(j<4 || (i>=4 && i<=5 && j>=20 && j<=21)){material(0);}
           if(i>=7 && i<=29 && j==7){material(4);}
           if((i>=11 && i<=25 && j>=11 && j<=14+sin((i-12)/3)*2)
             || ((i==12 || i==14 || i==22 || i==24) && j>=9 && j<11)
             || (i>=8 && i<12 && j>=11 && j<=13)){material(3);}
         }else{
           if(j<2 || j>=24 || i<1 || i>=37){material(3);}
           if(abs(i-19)+2*abs(j-13)<5 || (j>=13 && j<=17 && abs(i-19)<=j-12)){material(2);}
           if(j>=13 && j<=16 && abs(i-19)>=4 && abs(i-19)<11){material(3);}
         }
       }
       let n=pin(x,y,23.245,u,v,k);pin(x,y,23.245,(i+1)/38,v,k);
       pin(x,y,23.245,(i+1)/38,(j+1)/26,k);pin(x,y,23.245,u,(j+1)/26,k);
       quad(n,n+1,n+2,n+3);
     }}
   }
   material(1);
   for row in 0..9 {for col in 0..6-row%2 {
     let u=(col+.5+.5*(row%2))*15/228;
     let v=(row+8.32)/17;
     let center=pin(0,22.42,23.262,u,v,1);
     for j in 0..10 {
       let a=j*2*pi/10;let r=.014-.008*(j%2);
       pin(0,22.42,23.262,u+r*sin(a),v+1.65*r*cos(a),1);
       tri(center,center+1+(j+1)%10,center+1+j);
     }
   }}
   // Batches of cans, display shelves and planed counter boards.
   for ii in 0..2 {
     let f=ii*2-1;
     for j in 0..2 {
       let s=j*2-1;
       for i in 1..20{
         let x=s*(5.94+i*4.68);
         let z=5.728*f;
         slab(6,x,1.86,z,4.01,.083,.44);
         slab(3,x,2.703,z,3.98,.052,.474);
         slab(11,x,.467,5.398*f,.07,.86,.068);
         slab(3,x,.114,5.381*f,4.287,.087,.055);
         for k in 0..6 {
           let q=.24+.284*rand();
           slab(3+floor(rand()*6),x-.962+k*.376,1.9015+q*.5,z,.237,q,.23);
         }
         if(i%3==1){
           slab(10,x-1.384,1.476,z,.554,.928,.333);
           slab(13,x-1.384,1.476,z-.183*f,.447,.714,.018);
           slab(7,x+1.498,2.088,z,.405,.386,.228);
         }
       }
     }
   }
  `)
  put('hDressings','hPorcelain',0,0,0,1,1,1)
  for(const x of [-13.35,0,13.35]){
    const h=x===0?9.37:8.29
    cyl('hPorcelain',x,15.62+h/2,23.245,.107,h,.107)
    cyl('hBronze',x,15.62+h,23.245,.17,.17,.17)
    box('hLimestone',x,15.93,23.245,.78,.56,.716)
  }
  // Nave monitor and ribbed, glazed pitched skylight.
  for(const s of [-1,1]){
    const slope=Math.atan(3.43/7.12)
    box('hSkylight',0,18.14,s*3.56,198.95,.157,7.94,s*slope)
    box('hFrame',0,15.524,s*7.02,199.35,1.835,.28)
    box('hSkylight',0,15.83,s*7.038,198.44,1.19,.332)
    box('hZinc',0,16.369,s*7.109,199.39,.263,.58)
    for(let i=1;i<=3;i++)box('hZinc',0,20.03-3.43*i/4,s*7.12*i/4,199,.136,.129,s*slope)
    for(let i=-20;i<=20;i++){
      const x=i*4.8
      beam('hZinc',x,20.009,0,x,16.553,7.16*s,.13,.2)
      box('hIron',x,15.7,s*7.063,.144,1.573,.456)
      // Exposed trusses tie the upper gallery to each roof rib.
      beam('hIron',x,19.638,0,x,16.24,7.022*s,.18,.174)
      beam('hIron',x,13.02,6.643*s,x,17.46,4.214*s,.131)
      beam('hIron',x,16.17,3.293*s,x,17.612,3.293*s,.084)
      box('hFrame',x,10.282,6.79*s,.226,10.9,.348)
      box('hGlass',x,10.515,6.908*s,4.45,7.45,.415)
      box('hIron',x,10.515,6.653*s,4.54,.289,.394)
      box('hPlaster',x,8.93,6.586*s,.123,4.03,.25)
      if(i%2===0){
        box('hIron',x,16.239,3.465*s,.167,.234,6.95)
        box('hIron',x,11.216,2.826*s,.032,9.887,.032)
        box('hBronze',x,6.374,2.826*s,.408,.19,.408)
        box('hLamp',x,6.09,2.826*s,.309,.395,.309)
      }
    }
    for(const [n,y,w,h,z] of [
      ['Shell',5.587,1.97,.459,6.576],['Iron',5.412,.385,.159,5.574],
      ['Plaster',5.79,.31,.11,5.548],['Frame',6.856,.094,.107,5.548],
      ['Bronze',6.327,.072,.056,5.548],['Iron',14.579,.584,.238,6.81]
    ])box('h'+n,0,y,z*s,198.95,h,w)
    for(let i=-62;i<=62;i++)box('hIron',i*1.57,6.32,s*5.542,.048,1.08,.056)
    // Gable infill at Market Hall ends
    for(let i=-17;i<=17;i++){
      const h=4.65-.193*Math.abs(i)
      box(i%4===0?'hIron':'hGlass',s*99.11,15.05+h/2,.398*i,.191,h,.399)
    }
    // Vault and soffits of the short cross passage.
    box('hLimestone',0,5.465,11.686*s,6.573,.376,11.563)
    for(let i=0;i<4;i++){
      const z=(7.17+i*3.25)*s
      box('hIron',0,5.22,z,6.19,.265,.216)
      box('hBronze',0,5.02,z,1.198,.234,.344)
      box('hLamp',0,4.86,z,1.091,.1,.315)
      for(const f of [-1,1]){
        box('hIron',3.1*f,2.596,z,.232,5.192,.227)
        box('hShell',3.08*f,.59,z,.327,1.18,.319)
        box('hOak',3.122*f,2.412,z+1.407*s,.11,3.342,2.464)
        box('hGlass',3.04*f,2.27,z+1.42*s,.076,2.79,2.234)
        box('hFrame',2.992*f,2.118,z+1.42*s,.04,.12,2.296)
      }
    }
    for(const f of [-1,1]){
      // Street and indoor shop glazing. The repeating frame is offset by variations in
      // the brass fittings, shade drop, clerestory units, canvas colors and counter lights.
      for(let i=0;i<20;i++){
        const x=s*(5.94+i*4.68)
        const u=(i*17+7*f+3*s+58)%23
        const shade=['hSage','hMaroon','hInk','hPlaster'][u%4]
        box(u%3===1?'hPane':'hGlass',x,2.59,17.622*f,4.534,4.915,.109)
        box('hFrame',x,2.49,17.737*f,.146,4.98,.124)
        box('hIron',x,3.3,17.748*f,4.534,.299,.165)
        box('hBronze',x,.498,17.754*f,4.534,.088,.162)
        box('hFrame',x-2.32*s,2.615,17.701*f,.189,5.23,.309)
        box('hLamp',x,3.04,17.787*f,u%2?.615:1.152,.062,.07)
        if(u%5===1 || u%5===3){
          box(shade,x,3.473,18.398*f,4.485,.066,1.654,.376*f)
          box(shade,x,3.087,19.141*f,4.496,.178,.093)
          box('hCanvas',x,3.012,19.194*f,4.527,.038,.055)
        }
        box('hPlaster',x,3.95,5.982*f,4.653,2.436,.15)
        box('hGlass',x,2.07,5.994*f,4.628,3.864,.172)
        box(shade,x,3.332,5.805*f,4.626,.81,.414)
        box('hOak',x,.485,5.749*f,4.536,.97,.681)
        box('hLimestone',x,1.006,5.703*f,4.603,.087,.84)
        box('hLamp',x,2.916,5.827*f,u%3===0?3.4:2.18,.06,.124)
        box('hIron',x-2.327*s,2.665,5.805*f,.194,5.33,.274)
        box('hShell',x-2.327*s,.48,5.784*f,.39,.96,.454)
        if(u%2 && i>0){
          box('hBrick',x,1.25,5.61*f,2.943,.418,.5)
          box('hCanvas',x,1.483,5.566*f,2.76,.104,.414)
        }
      }
    }
    for(const f of [-1,1]){
      for(let j=0;j<4;j++)box('hIron',s*(4.666+j*1.516),2.604,f>0?20.122:-17.867,.159,5.202,.298)
      box('hIron',s*6.921,3.074,f>0?20.122:-17.867,7.548,.445,.286)
      box('hBronze',s*6.921,2.824,f>0?20.122:-17.867,7.548,.061,.3)
    }
  }
  box('hZinc',0,19.985,0,199.03,.229,.438)
  // Cast brass lettering and transom dividers across the portal.
  function legend(label,y,z,size,ink,f=1){
    let x=-((label.length-1)*9.2+6)*size/2
    for(const c of label){
      if(c!==' ') for(const s of letters[c].split(' ')){
        const path=s.match(/../g).map(([u,v])=>[x+u*size,y+v*size])
        for(let k=1;k<path.length;k++){
          const [a,b]=path[k-1],[c,d]=path[k]
          box(ink,f*(a+c)/2,(b+d)/2,z,Math.hypot(c-a,d-b)+size*.79,size*.982,size*1.65,0,0,Math.atan2(d-b,f*(c-a)))
        }
      }
      x+=9.2*size
    }
  }
  legend('FERRY BUILDING',14.62,23.651,.074,'hBronze')
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      const x=s*(4.666+i*1.516)
      for(const f of [-1,1]){
        box('hGlass',x+.754*s,1.493,f>0?20.081:-17.795,1.365,2.51,.057)
        box('hBronze',x+.758*s,1.04,f>0?20.138:-17.851,1.37,.053,.062)
        box('hIron',x+.758*s,.17,f>0?20.111:-17.827,1.38,.298,.104)
        box('hBronze',x+s*(i%2?.218:1.289),1.094,f>0?20.189:-17.879,.066,.493,.157)
      }
    }
  }
  // The breezeway floor is laid in bands to lead the eye through the hall.
  box('hGround',0,.012,0,6.14,.092,44.175)
  for(const s of [-1,1]){
    box('hLimestone',s*2.627,.06,0,.215,.04,44.17)
    box('hInk',s*2.434,.06,0,.119,.04,44.17)
    box('hBronze',s*2.32,.065,0,.036,.036,44.17)
    for(let i=-13;i<=13;i++)box('hIron',s*1.134,.061,1.61*i,2.246,.021,.019)
  }

  // Suspended wayfinding blade inside the cross passage, letter strokes face each arrival.
  for(const f of [-1,1]){
    const z=f*6.17
    box('hInk',0,4.538,z,3.634,.742,.125)
    for(const s of [-1,1]){
      box('hBronze',s*1.373,4.987,z,.059,.62,.059)
      box('hBronze',0,4.538+.33*s,z,3.5,.049,.135)
    }
    legend(f<0?'FERRY BUILDING':'MARKET HALL',4.372,z+.082*f,f<0?.026:.032,'hCanvas',f)
    // Brass window channels and kick plates, varied winding and panel height.
    for(const s of [-1,1])for(let i=0;i<4;i++){
      const zz=(8.59+i*3.25)*f
      box('hIron',2.977*s,.522,zz,.135,.862,2.778)
      box('hBronze',2.894*s,.86,zz,.044,.069,2.789)
      box('hBronze',2.985*s,3.712,zz,.082,.065,2.58)
      box('hBronze',2.984*s,2.21,zz,.061,.029,2.234)
      for(const h of [-1,1]){
        box('hIron',2.963*s,2.32,zz+.63*h,.095,2.88,.068)
        box('hBronze',2.955*s,2.26,zz+1.1*h,.093,2.876,.044)
        box('hBronze',2.911*s,.481,zz+.68*h,.068,.436,.92)
        box('hIron',2.88*s,.481,zz+.68*h,.022,.387,.856)
      }
    }
    for(const s of [-1,1]){
      // Fruit, bread and preserves occupy the first four merchant counters.
      const cx=5.91*s
      box('hBronze',cx,2.646,5.53*f,3.62,.045,.66)
      box('hOak',cx,1.82,5.79*f,3.76,.086,.319)
      for(let i=0;i<13;i++){
        const x=cx+s*(i-6)*.223
        const h=.168+.077*((i*3+f*s+11)%4)
        const m=['hMaroon','hBronze','hSage'][(i+f*s+4)%3]
        box(m,x,1.862+h*.5,5.713*f,.139,h,.152)
        box('hPlaster',x,1.876+h*.4,5.631*f,.108,h*.459,.023)
        box('hBronze',x,1.882+h,5.713*f,.134,.04,.134)
      }
      for(let k=0;k<3;k++){
        const x=cx+s*(k-1)*1.12
        box('hOak',x,1.098,5.585*f,1.047,.112,.638)
        for(const a of [-1,1]){
          box('hBrick',x+.491*a,1.152,5.586*f,.061,.189,.63)
          box('hBrick',x,1.162,(5.585+.295*a)*f,1.041,.14,.058)
        }
        for(let j=0;j<4;j++)for(let i=0;i<3;i++){
          let w=.138+.016*((j*i+k)%3)
          const m=['hMaroon','hSage','hCanvas','hBrick'][(k+f+2*s+4)%4]
          put('orb',m,x+(.215*j-.325),1.223+.022*((i+j)%2),(5.412+.17*i)*f,w*1.2,w*1.12,w)
        }
      }
    }
  }
  // End lights and the paving that turns at the cross passage.
  for(const s of [-1,1]){
    box('hPane',98.079*s,9.814,0,.16,8.473,12.527)
    for(let i=-5;i<=5;i++)box('hIron',97.962*s,9.814,1.197*i,.128,8.5,.12)
    for(let i=0;i<8;i++)box('hIron',97.932*s,5.62+1.187*i,0,.118,.107,12.596)
    for(const f of [-1,1]){
      box('hLimestone',50.522*s,.024,f*3.857,94.9,.053,.184)
      box('hIron',50.522*s,.024,f*3.647,94.9,.051,.088)
      box('hGround',50.522*s,.009,f*1.806,94.9,.042,3.611)
      for(let i=0;i<24;i++)box('hBase',s*(3.4+i*4.078),.026,1.814*f,.048,.025,3.614)
    }
  }
  // Roof divides the span into leaded panes with standing seams along the wings.
  for(const s of [-1,1]){
    for(let j=-19;j<20;j++){
      const x=5*j
      if(s===1 && Math.abs(x)<8)continue
      box('hZinc',x,15.152,s*14.398,.059,.152,13.621)
      if(j%4===2){
        box('hZinc',x+.832,15.353,s*10.68,1.26,.568,2.289)
        box('hFrame',x+.832,15.662,s*10.68,1.041,.057,2.065)
        for(let k=0;k<8;k++)box('hRoof',x+.832,15.711,s*(9.78+k*.25),1.104,.071,.109)
      }
    }
  }
}
