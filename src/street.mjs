// Street level, with the Market crossing at x=0 and two restored F-line PCCs.
// Every road marking, light lens, glazing bar, seam and rail is a solid.
export function street({mat,box,cyl,put,beam,random,feature}){
 const paint=(n,c,r=.45,m=.08)=>mat(n,c,r,m)
 paint('sGreen','#1e6552',.23,.24);paint('sOrange','#da6727',.26,.26);
 paint('sCream','#ffe7b3',.39,.17);paint('sBike','#3d976d',.82,.02);
 paint('sRail','#a4abad',.22,.73);paint('sTire','#19191a',.84,0);
 paint('sBronze','#44453e',.51,.41);paint('sPane','#243c47',.13,.62);
 paint('sBody','#5c7e92',.2,.42);paint('sOak','#8b5135',.7,0);
 paint('sPaving','#afa497',.88,0);paint('sRim','#756862',.88,0);
 paint('sLamp',['#ffedbe',.58],.27,.09);paint('sRed',['#fa4626',.37],.31,.09);
 const pole=(...a)=>put('pole',...a),orb=(...a)=>put('orb',...a);
 const sides=[-1,1],h=Math.PI/2;
 const plaza=[],rails=[],cars=[],signals=[];
 // Sidewalk, curb reveal, granite paving, and edge around the brick forecourt.
 box('sPaving',866,-.36,77.1,1704,.72,5.8);
 box('sPaving',-866,-.36,77.1,1704,.72,5.8);
 box('coping',0,-.09,43.52,3450,.24,.32);
 for(let s of [-1,1])box('coping',s*866,-.09,74.25,1704,.24,.32);
 box('paint',0,-.125,82.33,26.6,.05,.51);
 for(let j=-10;j<=10;j++)box('paint',1.255*j,-.125,77.66,.61,.038,4.98);
 for(let s of sides){
  box('concrete',s*914,-.1,79.95,1798,.19,.46);
  box('lifering',s*47.4,.035,43.57,14.5,.025,.25);
 }
 for(let i=-38;i<=38;i++){
  let x=i*3.12;
  const id=box(i%5===0?'coping':'sRim',x,.005,33.19,i%5===0?.253:.038,.038,20.41);
  if(i%10===0)plaza.push(id);
 }
 for(let i=0;i<15;i++){
  const z=23.52+i*1.36;
  box('sRim',0,.002,z,241,.024,.03);
  if(i%4===0)box('coping',0,.006,z+.18,243,.02,.225);
 }
 box('brick',0,-.028,40.7,246,.091,.87);
 for(let z of [40.18,41.22])box('sRail',0,.012,z,246,.025,.075);
 // Planting grilles and circular tree guards. The palm stem itself lives in vegetation.
 for(const s of sides)for(let i=0;i<7;i++)for(const z of [38.5,58,76.8]){
  if(z===38.5&&i>=6||z===76.8&&i>=5)continue;
  const x=s*(18+20*i),y=z===58?.06:0;
  box('sBronze',x,y+.018,z,2.23,.046,2.23);
  if(z===38.5)for(let j=-3;j<=3;j++)box('iron',x+j*.295,.055,z,.068,.024,2.07);
 }
 for(const s of sides){
  // Tactile curb plates flanking the central crossing.
  for(const z of [43.04,74.78]) {
   box('antiqueGold',s*3.5,.021,z,6.95,.042,.67);
   for(let i=0;i<20;i++)box('sRim',s*(.17+.35*i),.044,z,.029,.014,.51);
  }
  for(let i=0;i<14;i++){
   const x=s*(8.15+i*6.58);
   pole('iron',x,.48,42.03,.218,.99,.218);
   pole('sRail',x,.85,42.03,.235,.094,.235);
   pole('sBronze',x,.07,42.03,.36,.15,.36);
   orb('iron',x,.97,42.03,.244,.107,.244);
  }
  // Bench frames, slats and arm rails at the gaps between palms.
  for(const x0 of [13,34,63,86]){
   const x=x0*s,z=38.7;
   for(let k=0;k<5;k++)box('sOak',x,.472,z+.115*k-.23,2.38,.058,.102);
   for(let k=0;k<4;k++)box('sOak',x,.62+k*.111,z+.226+k*.023,2.38,.095,.058,.2);
   for(const e of sides){
    const u=x+e*.91;
    box('sBronze',u,.235,z,.12,.47,.31);
    box('iron',u,.402,z,.09,.092,.63);
    beam('iron',u,.367,z+.254,u,1.01,z+.386,.07);
    box('sBronze',u,.668,z,.068,.055,.55);
    box('sBronze',u,.542,z-.23,.068,.23,.061);
   }
  }
 }

 // The two tracks straddle the palm row. A narrow steel running head sits over
 // the wider dark channel so rails stay readable from both grazing directions.
 box('sRim',0,-.19,57.7,3460,.5,9.4);
 for(let z of [53.1,62.29])box('coping',0,-.056,z,3460,.262,.26);
 for(let z of [55.47,60.49]){
  for(let dz of [-.7175,.7175]){
   box('iron',0,.052,z+dz,3460,.055,.222);
   rails.push(box('sRail',0,.088,z+dz,3460,.055,.083));
  }
  box('iron',0,5.89,z,3000,.035,.035);
  box('iron',0,6.51,z,3000,.026,.026);
  for(let i=-13;i<=13;i++)box('iron',i*14+7,6.2,z,.03,.64,.025);
 }
 for(let i=-7;i<7;i++){
  const x=i*28+14;
  pole('sBronze',x,3.69,57.18,.165,7.35,.165);
  pole('iron',x,.73,57.18,.276,1.39,.276);
  box('sBronze',x,6.57,57.98,.083,.088,6.86);
  for(const s of sides)beam('iron',x,7.1,57.18,x,6.55,57.98+s*3.15,.039);
 }
 // Bike way, buffered lines, vehicle lanes and crosswalks.
 for(let s of sides){
  box('sBike',s*507.3,-.157,45.17,999,.054,2.89);
  box('paint',s*507.3,-.154,46.65,999,.062,.19);
  for(let j=0;j<=24;j++){
   const x=s*(9.5+j*5.02);
   pole('portWhite',x,.234,46.65,.093,.78,.093);
   pole('sRail',x,.49,46.65,.102,.13,.102);
   pole('sTire',x,-.084,46.65,.237,.15,.237);
  }
  for(let z of [49.91,66.39,70.16]){
   for(let i=0;i<48;i++)box('paint',s*(11.9+i*9.8),-.148,z,3.67,.046,.17);
  }
  for(let z of [52.65,62.7,73.72])box('paint',s*806,-.146,z,1595,.052,.15);
 }
 for(let [z,d] of [[48.26,9.12],[68.3,11.46]]){
  for(let j=-6;j<=6;j++)box('paint',j*1.063,-.138,z,.58,.053,d);
  for(let s of sides)box('paint',s*7.66,-.142,z,.39,.06,d);
 }
 for(let j=-11;j<=11;j++)box('concrete',j*.59,.061,57.74,.56,.026,8.98);
 // Catenary-adjacent street lighting and decorative sidewalk lanterns.
 for(let s of sides)for(let i=0;i<7;i++){
   const x=s*(10+20*i),z=42.5;
   pole('iron',x,3.53,z,.137,7.09,.137);
   pole('sBronze',x,.67,z,.238,1.37,.238);
   pole('iron',x,.12,z,.399,.25,.399);
   for(const y of [1.36,6.41,7.05])pole('iron',x,y,z,.23,.15,.23);
   for(const q of sides){
    beam('iron',x,6.4,z,x+q*.71,6.84,z,.077);
    box('sBronze',x+q*.36,6.91,z,.81,.082,.084);
    pole('iron',x+q*.72,7.05,z,.256,.23,.256);
    orb('sLamp',x+q*.72,7.32,z,.43,.58,.43);
    pole('sBronze',x+q*.72,7.62,z,.18,.089,.18);
   }
   pole('sBronze',x,4.27,75.69,.179,8.59,.179);
   beam('iron',x,8.37,75.69,x,9.3,72.94,.108);
   box('sBronze',x,9.27,72.65,.42,.216,1.1);
   box('sLamp',x,9.16,72.63,.36,.06,.94);
 }
 for(let s of sides){
  const x=s*8.5,z=s>0?43.04:74.78;
  signals.push(pole('sBronze',x,2.87,z,.172,5.77,.172));
  box('iron',x,4.99,z,.29,1.27,.472);
  for(let i=0;i<3;i++){
   const y=5.36-.367*i;
   pole('shade',x,y,z,.369,.54,.369,0,0,h);
   pole(i===0?'sRed':'sPane',x+.276*s,y,z,.267,.037,.267,0,0,h);
  }
  box('iron',x,2.73,z,.584,.532,.237);
  box('sRed',x,2.73,z+s*.123,.203,.204,.027);
  box('antiqueGold',x,1.19,z,.192,.38,.31);
 }

 // The curved PCC nose has separate cream belt rails, lower apron, side skirt,
 // eyebrow glazing, headlamp, folding entry doors and working-height trolley pole.
 function pcc(x,z,dir,livery,trim){
  const b=(m,u,y,v,w,t,d,rx=0,ry=0,rz=0)=>box(m,x+u*dir,y,z+v*dir,w,t,d,rx,ry,rz);
  const c=(m,u,y,v,w,t,d,rz=0)=>cyl(m,x+u*dir,y,z+v*dir,w,t,d,0,0,rz);
  const ids=[];
  ids.push(b('shade',0,.63,0,11.8,.52,1.88));
  for(const q of sides)for(let i of [-.89,.89])for(let e of sides){
   const u=4.04*q+i;
   pole('sTire',x+u,.477,z+e*.718,.72,.198,.72,h);
   pole('sRail',x+u,.477,z+e*.831,.48,.08,.48,h);
  }
  for(const [y,t,m,w] of [[.66,.41,livery,2.38],[1.13,.69,livery,2.51],[1.52,.147,trim,2.54],[1.65,.13,'sCream',2.51],[2.201,.98,'sPane',2.488],[2.79,.26,'sCream',2.54]]){
   ids.push(b(m,0,y,0,11.61,t,w));
   for(const e of sides)c(m,e*5.8,y,0,2.31,t,w);
  }
  c('sCream',0,2.873,0,.72,11.7,2.52,h);
  for(const e of sides){
   orb('sCream',x+e*5.77,2.87,z,2.28,.72,2.52);
   for(let j=-5;j<=5;j++){
    const u=j*1.035;
    b('sCream',u,2.194,e*1.249,.103,1.052,.069);
    b('iron',u+.08,2.19,e*1.252,.043,.961,.072);
   }
   b(livery,0,2.49,e*1.253,11.64,.072,.047);
   b('sRail',0,1.77,e*1.248,11.66,.067,.084);
   b('sCream',0,1.41,e*1.266,11.62,.052,.035);
   b('sRail',0,.617,e*1.222,11.53,.07,.091);
   for(let j=0;j<7;j++){
    const a=Math.PI*(j/6-.5);
    b('sCream',e*(5.8+Math.cos(a)*1.15),2.19,1.239*Math.sin(a),.089,1.03,.096);
   }
   b('iron',e*6.874,.663,0,.315,.208,1.58);
   b('sRail',e*7.019,.701,0,.073,.074,1.49);
   for(const q of sides)c(e===1?'sLamp':'sRed',e*6.852,1.15,q*.516,.155,.13,.155,h);
  }
  for(const u of [5.14,-.56]){
   b('iron',u,1.57,1.267,1.51,2.31,.084);
   for(let i=-1.5;i<2;i++){
    b(livery,u+i*.36,1.58,1.302,.309,2.18,.08);
    b('sPane',u+i*.36,1.993,1.343,.235,1.15,.022);
    b('sPane',u+i*.36,.948,1.343,.224,.694,.022);
   }
   b('sRail',u,.487,1.314,1.51,.076,.104);
  }
  c('sRail',6.98,1.15,0,.427,.153,.427,h);
  c('sLamp',7.07,1.15,0,.341,.074,.341,h);
  b('shade',6.917,2.823,0,.121,.384,1.47);
  // Block type F on the destination blind.
  for(const [v,y,w,t] of [[.516,2.814,.044,.262],[.466,2.94,.15,.044],[.476,2.834,.128,.04]])
   b('sCream',6.986,y,v,.028,t,w);
  const glyphs=['0004 0412 1224 2420','0014 1420 0212 1222','0004 0424 2422 2202 1220','0004 0224 0220','0004 0424 0212 0020','0424 1410'];
  for(const [i,glyph] of glyphs.entries())for(const line of glyph.split(' ')){
    const [u,v,U,V]=[...line].map(Number),X=x+dir*6.985;
    const offset=.312-.157*i;
    beam('sCream',X,2.737+.044*v,z+dir*(offset-u*.051),X,2.737+.044*V,z+dir*(offset-U*.051),.024);
  }
  b('sRail',.5,3.245,0,4.15,.139,.73);
  b('sBronze',-1.42,3.389,0,1.41,.19,.39);
  for(let i=-3;i<=3;i++)b('sRim',1.4+i*.32,3.345,0,.113,.089,.73);
  ids.push(beam('iron',x-1.48*dir,3.41,z,x-6.21*dir,5.86,z,.065));
  b('sBronze',-6.21,5.858,0,.46,.08,.113);
  return ids;
 }
 const green=pcc(-29,55.47,1,'sGreen','antiqueGold');
 const orange=pcc(47,60.49,-1,'sOrange','sGreen');

 // Street traffic. A shallow glasshouse, swept windscreen and filled wheel
 // wells keep each silhouette legible from a tram window or a low fly-through.
 function auto(x,z,dir,m,long){
  const b=(n,u,y,v,w,t,d,tilt=0)=>box(n,x+dir*u,y,z+dir*v,w,t,d,0,0,tilt*dir);
  const base=long?.81:.72,top=long?1.64:1.29,w=long?1.94:1.82,L=long?4.95:4.46;
  cars.push(b(m,0,.405,0,L,.567,w));
  b(m,-.24,.698,0,L-.49,.176,w-.035);
  b('sTire',0,.109,0,L-.41,.196,w-.13);
  b('sPane',-.25,(top+base)/2,0,long?3.22:2.27,top-base,w-.135);
  b(m,-.25,top,0,long?3.26:2.23,.102,w-.133);
  for(let s of sides){
   const p=long?1.61:1.135,wind=long?.32:.67;
   b('sPane',-.25+s*(p+wind/2),(top+base)/2,0,Math.hypot(wind,top-base)+.026,.113,w-.128,-s*Math.atan2(top-base,wind));
   b(m,-.36,(top+base)/2,s*(w/2-.063),.107,top-base,.099);
   b('sRail',-.21,.737,s*(w*.5-.035),2*p+.63,.038,.113);
   b('sTire',s*(L/2+.018),.35,0,.088,.158,w*.92);
   b('paint',s*(L/2+.061),.374,0,.025,.148,.35);
   for(let q of sides){
    b(s===1?'sLamp':'sRed',s*L/2,.557,q*w*.35,.072,.143,.442);
    const axle=x+dir*s*L*.323;
    pole('sTire',axle,.193,z+q*(w/2-.048),.709,.231,.709,h);
    pole('sRail',axle,.193,z+q*(w/2+.071),.422,.035,.422,h);
    b(m,-.25+s*(p+wind/2),(top+base)/2,q*(w/2-.052),Math.hypot(wind,top-base),.089,.072,-s*Math.atan2(top-base,wind));
   }
   b(m,.76,.941,s*(w/2+.035),.26,.111,.197);
  }
  b('iron',L*.5,.554,0,.047,.199,.73);
 }
 const body=['sBody','portWhite','iron','zinc','lifering','shade','antiqueGold'];
 for(const [x,z] of [[-138,51.33],[-112,48.43],[-89,51.39],[-65,48.42],[-42,51.38],[-19,48.35],[24,51.3],[45,48.44],[76,48.43],[115,51.31],[141,51.42],
 [-134,68.21],[-93,64.42],[-58,71.81],[-33,68.3],[16,64.36],[24,67.92],[37,64.33],[63,71.78],[91,67.97],[112,64.41],[127,71.91]]){
   auto(x,z,z<53?-1:1,body[Math.floor(random()*body.length)],random()>.72);
 }
 // Bicycle hoops on the plaza. Frame tubes, stays, tire rings, forks and saddle
 // are physically separated so oblique views retain the negative space.
 for(const s of sides){
   for(let i=0;i<6;i++){
    const x=s*(26+i*1.54),z=35.6;
    for(const e of sides)pole('sRail',x,.41,z+e*.37,.066,.84,.066);
    box('sRail',x,.83,z,.065,.066,.807);
    if(i===1||i===3||i===4)continue;
    const X=x+.165,coat=['sGreen','sBody','lifering','zinc','iron','antiqueGold'][i];
    for(const e of sides){
     const Z=z+e*.537;
     for(let j=0;j<16;j++){
      let a=j*Math.PI/8;
      beam('sTire',X,.339+.33*Math.cos(a),Z+.33*Math.sin(a),X,.339+.33*Math.cos(a+Math.PI/8),Z+.33*Math.sin(a+Math.PI/8),.034);
      if(j%4===0)beam('sRail',X,.339,Z,X,.339+.33*Math.cos(a),Z+.33*Math.sin(a),.012);
     }
    }
    for(const [y,v,Y,V] of [[.34,-.537,.84,-.242],[.34,-.537,.318,-.096],[.318,-.096,.91,-.26],[.318,-.096,.786,.313],[.84,-.242,.834,.32],[.339,.537,.995,.265]]){
      beam(coat,X,y,z+v,X,Y,z+V,.045);
    }
    box('sTire',X,.926,z-.263,.177,.077,.257);
    box('sBronze',X,.995,z+.26,.618,.035,.04);
    pole('sRail',X,.31,z-.102,.193,.051,.193,0,0,h);
   }
 }
 feature('The Embarcadero crossing meets the market promenade beside paired tracks with cream-roofed F Market streetcars, folding doors and poles meeting the wire.',[...green,...orange,...rails,...signals,...plaza.slice(0,3),...cars.slice(0,3)]);
}
