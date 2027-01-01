import * as T from 'three'
import {type} from './lettering.mjs'
// The Grand Hall floor remains intact at its centre. Six atrium wells flank it.
export function gallery({box,cyl,mat,beam,mesh}){
 const pi=Math.PI,sides=[-1,1],draw=new Map()
 const palette={
 Sand:'c6b189',Buff:'deceb0',Skirt:'645a4b',Walnut:'483630',
 Iron:'343938',Beam:'535755',Chrome:'bbc1bb',Brass:'b7955a',
 Tile:'d5bc98',Grit:'c4ab8e',Cream:'f1ddaf',Moss:'626341',Umber:'76412b',Amber:'cf8f49',
 Olive:'888055',Ink:'462f25',Aqua:'8a9d85',Wave:'4f746b',Azure:'b4c0a2',Sepia:'99603b',Black:'382e25'
 }
 for(const [m,h] of Object.entries(palette)){
  const metal=['Brass','Iron','Chrome','Beam'].includes(m)
  mat('ga'+m,'#'+h,m==='Glass'?.23:metal?.34:.48,metal?.54:.015,m==='Glass'?.1:0)
 }
 mat('gaGuard','#98b9b4',.18,.19,.03,.21)
 mat('gaLamp','#ffe5af',.3,.03,3.6)
 const b=(m,...p)=>box('ga'+m,...p),tie=(m,...p)=>beam('ga'+m,...p)
 function girder(x,z,w,d){
  b('Beam',x,5.141,z,w,.347,d)
  for(const y of [4.959,5.315])b('Iron',x,y,z,w+.131,.051,d+.132)
 }
 function rail(x,z,L,v,y=5.65){
  const n=Math.ceil(L/1.64),span=L/n
  const bar=(m,q,h,l,t,d)=>b(m,x+(v?0:q),y+h,z+(v?q:0),v?d:l,t,v?l:d)
  bar('Iron',0,.062,L,.125,.153)
  bar('Chrome',0,.142,L,.075,.094)
  bar('Chrome',0,.972,L,.061,.066)
  bar('Walnut',0,1.079,L+.08,.083,.113)
  for(let j=0;j<=n;j++){
   const q=j*span-L/2
   bar('Chrome',q,.55,.062,1.036,.072)
   bar('Iron',q,.226,.11,.147,.09)
   if(j<n)bar('Guard',q+span/2,.548,span-.072,.796,.02)
  }
 }
 function deck(x,z,w,d){
  b('Buff',x,5.468,z,w,.341,d)
  b('Tile',x,5.634,z,w,.032,d)
  for(let i=1;i<w/1.6;i++)b('Grit',x-w/2+i*1.6,5.649,z,.013,.008,d)
  for(let i=1;i<d/1.6;i++)b('Grit',x,5.649,z-d/2+i*1.6,w,.008,.013)
 }
 deck(0,0,48,13.98)
 for(let i=-5;i<=5;i++)girder(4.8*i,0,.161,13.6)
 for(const s of sides){
  for(const [lo,hi] of [[24,44.4],[46.8,68.4],[70.8,92.4]]){
   const mid=s*(lo+hi)/2,w=hi-lo
   for(const q of sides){
    deck(mid,q*5.45,w,3.1)
    girder(mid,q*4.031,w,.121)
    rail(mid,q*3.994,w,false)
    for(const [d,size,m] of [[4.21,.067,'Umber'],[4.33,.097,'Moss'],[6.04,.071,'Moss']])
     b(m,mid,5.653,q*d,w,.009,size)
   }
   for(const end of [lo,hi])rail(s*end,0,7.989,true)
  }
  for(const [lo,hi] of [[44.4,46.8],[68.4,70.8],[92.4,98]]){
   deck(s*(lo+hi)/2,0,hi-lo,13.98)
   for(const d of [lo+.175,hi-.175])girder(s*d,0,.177,13.68)
  }
  // Two third-floor bridges with exposed edge beams and glass guards.
  const x=28.8*s
  b('Buff',x,10.249,0,4.23,.242,13.98)
  for(let i=-3;i<=3;i++)b('Beam',x,10.054,i*1.9,4.17,.15,.123)
  for(const f of sides){
   b('Iron',x+1.961*f,10.088,0,.135,.422,13.58)
   for(const y of [9.889,10.249])b('Beam',x+1.961*f,y,0,.243,.048,13.58)
   for(let j=-3;j<=3;j++){
    const z=j*1.9
    b('Beam',x+2.039*f,10.074,z,.025,.304,.258)
    for(const d of sides)for(const t of sides)
      heads('Peen',x+2.051*f,10.074+.086*d,z+.076*t,.021,f,true)
   }
   rail(x+2.021*f,0,13.21,true,10.37)
  }
 }
 function tile(m,x,z,w,d,yaw=0,top=5.663){b(m,x,top-.006,z,w,.012,d,0,yaw)}
 for(const q of sides){
  for(const [d,w,m] of [[5.61,.062,'Umber'],[5.449,.131,'Moss'],[5.329,.051,'Umber'],[5.011,.461,'Cream'],[4.72,.068,'Umber'],[4.577,.127,'Moss'],[4.424,.057,'Umber']]){
   tile(m,0,q*d,35.99+2*d,w)
   tile(m,q*(18+d),0,w,2*d-w)
  }
  function border(swap,L,n){
   const place=(m,u,v,w,d,a=0,top=5.67)=>swap?tile(m,q*(23+v),u,d,w,a,top):tile(m,u,q*(5+v),w,d,a,top)
   for(let i=0;i<n;i++){
    const x=(i+.5)*L/n-L*.5
    place('Umber',x,0,.288,.288,pi/4)
    place('Amber',x,0,.167,.167,pi/4,5.675)
    if(i<n-1)place('Moss',x+L/(2*n),0,.13,.13,pi/4)
   }
  }
  border(false,46,72);border(true,9.62,15)
 }
 for(let i=-17;i<=17;i++)for(let j=-3;j<=3;j++)if(Math.hypot(i,j)>3)tile('Sepia',i*1.26,j*1.26,.096,.096,pi/4)

 // The buff brick fanlights occupy two roof panels each. The lattice,
 // intrados and cut masonry share one spring line and radial datum.
 const spring=10.37, R=4.018
 for(const [m,h,r=.72,k=0,e=0] of [
  ['Plaster','ebe3d6'],['Ivory','efe6d4',.45],['Ochre','ccb183'],
  ['Clay','d0b890'],['Brick','bba079'],['Salt','dfc798'],['Joint','947e60'],
  ['Pane','544e44',.23,.26],['Steel','43403b',.43,.55],['Peen','7d776b',.42,.55],
  ['Timber','93663d',.42],['Lit','ffd596',.32,.06,1.62],['Oxide','73604a',.44,.38]
 ])mat('ga'+m,'#'+h,r,k,e)
 // Group panels by finish before submitting them to the interior batch.
 function batch(m){
   if(!draw.has(m))draw.set(m,{p:[],i:[]})
   return draw.get(m)
 }
 function panel(m,a,b,c,d,rev=false){
   const g=batch(m), n=g.p.length/3
   g.p.push(...a,...b,...c,...d)
   if(rev)g.i.push(n,n+2,n+1,n,n+3,n+2)
   else g.i.push(n,n+1,n+2,n,n+2,n+3)
 }
 // Each edge is creased across the profile but shares normals along the curve.
 function sweep(m,profile,point,N,rev=false,start=0,end=pi){
   const g=batch(m)
   for(let j=1;j<profile.length;j++){
     const base=g.p.length/3
     for(let k=0;k<=N;k++){
       const t=start+(end-start)*k/N
       g.p.push(...point(t,...profile[j-1]),...point(t,...profile[j]))
       if(k===N)continue
       const n=base+2*k
       if(rev)g.i.push(n,n+1,n+2,n+1,n+3,n+2)
       else g.i.push(n,n+2,n+1,n+1,n+2,n+3)
     }
   }
 }
 function heads(m,x,y,z,r,s,alongX=false){
   const g=batch(m),n=g.p.length/3
   const at=(u,v,d)=>alongX?[x+d*s,y+u,z+v]:[x+u,y+v,z+d*s]
   g.p.push(...at(0,0,r*.66))
   for(let k=0;k<7;k++){
     const a=k*2*pi/7
     g.p.push(...at(r*Math.cos(a),r*Math.sin(a),0))
     const v=n+k+1,w=n+1+(k+1)%7
     if(s>0)g.i.push(n,v,w)
     else g.i.push(n,w,v)
   }
 }
 function fan(x,s,open=false){
   const map=(a,r,d)=>[x+Math.cos(a)*r,spring+Math.sin(a)*r,s*d]
   const rev=s<0,count=39
   // The ashlar spandrels meet at the brick piers. The rear reveals run
   // all the way to the glass, with a rebated plaster stop against the sash.
   for(let k=0;k<48;k++){
     const a=pi*k/48,d=pi*(k+1)/48
     const p=map(a,R+.37,6.59),q=map(d,R+.37,6.59)
     panel('Clay',p,q,[q[0],15.06,q[2]],[p[0],15.06,p[2]],rev)
   }
   sweep('Joint',[[R,6.86],[R,6.492],[R+.49,6.492]],map,48,rev)
   sweep('Ivory',[[R-.078,6.886],[R-.078,6.71],[R-.058,6.69],[R+.006,6.69]],map,48,rev)
   sweep('Buff',[[R+.36,6.493],[R+.36,6.397],[R+.378,6.386],[R+.431,6.386],
     [R+.455,6.409],[R+.455,6.511]],map,52,rev)
   // True tapered wedge blocks. Both mortar lines subtend the same angle.
   for(let k=0;k<count;k++){
     const key=k===19, a=k*pi/count+.0015,t=(k+1)*pi/count-.0015
     const m=key?'Buff':['Clay','Sand','Clay','Salt','Clay','Ochre'][(k+Math.round(Math.abs(x)*10))%6]
     const r=R-(key?.063:0),w=R+(key?.5:.354),z=key?6.251:6.388-(k%3)*.004
     const profile=[[r,6.513],[r,z+.022],[r+.021,z],[w-.02,z],[w,z+.021],[w,6.516]]
     sweep(m,profile,map,2,rev,a,t)
     for(const u of [a,t])panel('Joint',map(u,r,z+.017),map(u,r,6.51),map(u,w,6.51),map(u,w,z+.017),rev!==(u===t))
   }
   for(const [y,w,h,d] of [[14.376,.233,.068,.16],[14.443,.285,.049,.174],[14.81,.331,.107,.21],[14.899,.418,.066,.268]])
     b('Buff',x,y,s*6.238,w,h,d)
   if(open){
     // Clear bridge openings below a shallow leaded fan. Derive each
     // spoke's crown intersection from its 2.41 m high spring line.
     const sill=2.41, arc=Math.acos(sill/(R-.073))
     b('Ivory',x,spring+sill,s*6.789,2*Math.sqrt((R-.063)**2-sill*sill),.082,.124)
     for(let j=-5;j<=5;j++){
       const a=arc*j/6
       tie('Ivory',x,spring+sill,s*6.804,x+(R-.07)*Math.sin(a),
         spring+(R-.07)*Math.cos(a),s*6.804,.034,.062)
     }
     sweep('Ivory',[[.377,6.834],[.377,6.717],[.431,6.717],[.431,6.836]],
       (a,r,d)=>[x+r*Math.cos(a),spring+sill+r*Math.sin(a),s*d],24,rev)
     return
   }
   // Single clipped fan pane and ivory lattice. Intersections terminate on
   // the curve even at the outermost partial diamonds.
   const rr=R-.047
   const g=batch(s<0?'Guard':'Pane'),n=g.p.length/3
   g.p.push(x,spring,s*6.891)
   for(let i=0;i<=48;i++){
     g.p.push(...map(pi*i/48,rr,6.891))
     if(i)g.i.push(n,rev?n+i:n+i+1,rev?n+i+1:n+i)
   }
   const step=rr/6
   for(let j=-5;j<=5;j++){
     const u=j*step,h=Math.sqrt(rr*rr-u*u)
     b('Ivory',x+u,spring+h/2,s*6.793,j%2?.046:.072,h,.121)
     if(j>0)b('Buff',x,spring+u,s*6.814,2*h,.055,.085)
   }
   for(const sign of sides)for(let j=-2;j<=4;j++){
     const c=step*j*2, f=Math.sqrt(Math.max(0,2*rr*rr-c*c))
     const a=Math.max(-c,(-c-f)/2),t=(f-c)/2
     if(t>a)tie('Ivory',x+a*sign,spring+a+c,s*6.828,x+t*sign,spring+t+c,s*6.828,.035,.041)
   }
 }
 for(const s of sides){
   const face=(m,x,y,z,w,h,d)=>b(m,x,y,z*s,w,h,d)
   // Painted wainscot, deep cornice and dado of the office galleries.
   for(const [m,y,z,h,d] of [
     ['Plaster',7.951,6.83,4.593,.283],['Skirt',5.753,6.645,.192,.126],
     ['Buff',5.884,6.626,.071,.169],['Buff',9.854,6.627,.061,.152],
     ['Plaster',10.046,6.596,.171,.302],['Sand',10.152,6.583,.069,.377],
     ['Ivory',10.264,6.555,.145,.46],['Buff',10.361,6.533,.059,.515]
   ]){
     if(s<0||y>9.7)face(m,0,y,z,196.2,h,d)
     else for(const [a,r] of [[-98.1,3.43],[6.17,98.1]])face(m,(a+r)/2,y,z,r-a,h,d)
   }
   for(const [m,y,z,h,d] of [['Buff',14.963,6.55,.079,.26],['Sand',15.062,6.569,.126,.39],
    ['Buff',15.156,6.519,.092,.464],['Clay',15.249,6.71,.111,.41]])
     face(m,13.37,y,z,169.28,h,d)
   for(let i=-10;i<10;i++){
     const x=(i+.5)*9.6
     if(i>=-7){
       fan(x,s,i===-4||i===2)
       for(const f of sides){
         face('Clay',x+f*4.59,12.724,6.706,.43,4.69,.239)
         face('Buff',x+f*4.46,12.696,6.574,.077,4.65,.115)
       }
       // Framed clerestories between the bearing plates above the cornice.
       for(let j=-2;j<=2;j++){
         const u=x+1.849*j
         face('Clay',u-.911,15.845,6.714,.192,1.135,.208)
         for(const k of [-1,0,1])face('Ivory',u+.525*k,15.848,6.786,.032,1.117,.048)
         for(const q of sides)tie('Buff',u-.529,15.822+.526*q,s*6.782,u+.529,15.822-.526*q,s*6.782,.031)
         face('Ivory',u,15.846,6.774,1.648,.038,.041)
       }
     }
     if(s>0&&i===0){
       for(const d of sides){
         face('Buff',4.8+d*1.403,7.638,6.607,.113,3.976,.198)
         face('Brass',4.8+d*1.339,7.638,6.555,.039,3.976,.096)
       }
       face('Buff',4.8,9.657,6.644,2.973,.159,.187)
       continue
     }
     const entry=i%3===0||i===-1
     const h=entry?3.225:1.93, w=entry?2.5:1.925, y=entry?5.649:6.672
     for(const f of sides){
       face('Sand',x+f*(w*.5+.074),y+h/2,6.645,.149,h,.177)
       face('Brass',x+f*(w*.5+.013),y+h/2,6.552,.037,h,.068)
       face('Timber',x+f*w*.25,y+h/2,6.656,w*.5-.008,h,.094)
       face('Pane',x+f*w*.25,y+h*.54,6.598,w*.5-.147,h*.85,.042)
       face('Brass',x+f*.057,y+h*.442,6.557,.021,h*.838,.076)
       if(entry){
         face('Brass',x+f*.176,y+1.14,6.46,.032,.566,.046)
         for(const k of sides)face('Brass',x+f*.176,y+1.14+k*.23,6.519,.037,.038,.138)
       }
     }
     face('Timber',x,y+h*.838,6.566,w,.073,.059)
     face('Sand',x,y+h+.099,6.628,w+.295,.198,.198)
     face('Buff',x,y+h+.221,6.609,w+.413,.055,.232)
     if(!entry)face('Buff',x,y-.051,6.564,w+.442,.094,.301)
     else if(i===(s>0?-1:0)){
       type(box,s>0?'OFFICE LOBBY':'PORT OF SAN FRANCISCO','gaWalnut',x,9.491,s*6.604,.158,s===1?pi:0)
     }
   }
   face('Clay',97,12.67,6.716,2.09,4.608,.236)
   face('Clay',-69.55,12.67,6.716,4.61,4.608,.236)
   for(let k=-10;k<=10;k++){
     const x=k*9.6
     face('Plaster',x,7.933,6.563,.541,4.541,.369)
     for(const [m,y,w,h,d] of [['Skirt',5.76,.718,.215,.45],['Buff',5.933,.61,.101,.422],
       ['Buff',9.832,.635,.126,.446],['Ivory',10.016,.732,.24,.508],['Sand',10.198,.793,.128,.584],
       ['Buff',10.319,.881,.116,.663]])face(m,x,y,6.533,w,h,d)
     if(k< -7)continue
     // The arch shoes sit on the pilaster capitals. Plinths and tension
     // bolts transfer the ribs to the floor instead of hanging mid-wall.
     face('Steel',x,10.406,6.261,.577,.11,.414)
     face('Iron',x,10.523,6.247,.392,.166,.303)
     face('Beam',x,11.688,6.471,.262,2.458,.221)
     for(const f of sides){
       cyl('gaPeen',x+.217*f,10.505,s*6.193,.039,.039,.097)
       face('Steel',x+.133*f,10.768,6.203,.036,.487,.308)
       for(const h of [10.641,10.819,10.984])heads('Peen',x+.133*f,h,s*6.042,.027,-s)
     }
     face('Oxide',x,7.756,6.339,.195,.535,.108)
     face('Brass',x,7.623,6.222,.061,.068,.246)
     cyl('gaLamp',x,7.823,s*6.143,.071,.071,.407)
     for(const d of sides){
       cyl('gaBrass',x,7.823+d*.221,s*6.143,.094,.094,.056)
       face('Brass',x+d*.068,7.823,6.114,.014,.414,.013)
     }
   }
 }
 // Rolled flanges and web form a single curved I section. Splice plates
 // follow the same ellipse, with two rows of rivets along each cheek.
 for(let k=-7;k<=10;k++){
   const x=k*9.6, rise=5.829, y=10.479
   const point=(a,r,t)=>[x+t,y+(rise+r)*Math.sin(a),(6.184+r)*Math.cos(a)]
   sweep('Iron',[[-.126,-.133],[-.126,.133],[-.094,.133],[-.094,.021],[.094,.021],[.094,.133],
     [.126,.133],[.126,-.133],[.094,-.133],[.094,-.021],[-.094,-.021],[-.094,-.133],[-.126,-.133]],point,68)
   for(const s of sides){
     const f=s<0
     sweep('Beam',[[-.129,.107*s],[-.131,.064*s]],point,64,f)
     for(let j=1;j<=5;j++){
       const a=pi*j/6
       sweep('Beam',[[-.096,s*.035],[.096,s*.035]],point,4,f,a-.039,a+.039)
       for(const t of [-.026,0,.026])for(const r of [-.054,.054])heads('Peen',...point(a+t,r,.035*s),.022,s,true)
     }
     const z=6.21*s
     tie('Steel',x,13.676,5.13*s,x,13.676,z,.135,.13)
     tie('Steel',x,14.577,4.401*s,x,16.318,z,.124,.113)
     tie('Iron',x,15.552,3.07*s,x,18.204,2.876*s,.096)
     tie('Beam',x,15.58,3.07*s,x,18.864,1.535*s,.082)
     tie('Steel',x,16.36,0,x,18.183,2.905*s,.077)
     b('Beam',x,16.262,3.298*s,.229,.062,6.621)
     b('Steel',x,16.406,3.298*s,.077,.244,6.621)
     b('Beam',x,16.534,3.298*s,.231,.056,6.621)
     for(const [h,d] of [[13.683,5.17],[14.612,4.36],[15.604,3.04],[16.361,3.057],[16.367,5.933]]){
       b('Steel',x,h,d*s,.295,.31,.354)
       for(const u of sides)for(const v of sides)heads('Peen',x+.149*s,h+u*.091,d*s+.106*v,.023,s,true)
     }
   }
   for(let j=1;j<=19;j++){
     const a=j*pi/20,p=point(a,-.14,0)
     b('Oxide',...p,.125,.056,.13,a-pi*.5)
     cyl('gaLit',...point(a,-.183,0),.053,.037,.049,pi*.5-a)
   }
   b('Steel',x,17.979,0,.109,3.177,.127)
 }
 // The half-bay roof hangers meet a secondary chord on the odd frames.
 for(let i=-19;i<20;i+=2){
   const x=i*4.8
   b('Beam',x,16.205,0,.089,.114,13.824)
   for(const s of sides){
     tie('Steel',x,16.266,3.274*s,x,19.543,0,.075)
     b('Iron',x,16.186,3.286*s,.189,.191,.262)
   }
 }
 for(const [m,g] of draw){
   const shape=new T.BufferGeometry()
   shape.setAttribute('position',new T.Float32BufferAttribute(g.p,3))
   shape.setIndex(g.i)
   shape.computeVertexNormals()
   mesh('ga'+m,shape)
 }
 seal(tile)
}

// Coloured inlay, modelled as thin solid courses. The central vignette is
// a simplified interpretation of Minerva, bear, bay, peaks and sailing ships.
function seal(tile){
 const pi=Math.PI
 function ring(m,r,w,y=5.68,N=144){
  for(let i=0;i<N;i++){
   let a=i*2*pi/N
   tile(m,r*Math.sin(a),-r*Math.cos(a),2*(r+w/2)*Math.tan(pi/N),w,-a,y)
  }
 }
 for(const [m,r,w] of [['Umber',2.639,.07],['Cream',2.551,.115],['Ink',2.45,.076],
  ['Sepia',2.231,.392],['Umber',2.017,.065],['Cream',1.953,.071],['Ink',1.893,.059]])ring(m,r,w)
 const art=[]
 const poly=(m,...p)=>art.push([m,p])
 function inside(x,z,P){
  let hit=false
  for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)
   if((P[i+1]>z)!=(P[j+1]>z)&&x<P[i]+(P[j]-P[i])*(z-P[i+1])/(P[j+1]-P[i+1]))hit=!hit
  return hit
 }
 poly('Olive',-100,5,-90,-25,-61,-32,-36,-19,-25,-32,1,-16,20,-38,34,-32,48,-45,67,-27,82,-33,99,-11,99,6)
 poly('Cream',19,-38,34,-32,48,-45,67,-27,48,-37,40,-28,30,-26)
 poly('Moss',-98,9,-98,-22,-64,-15,-18,4,40,8,57,-4,100,-16,100,12)
 poly('Umber',-100,16,-61,18,4,36,46,36,96,25,96,100,-100,100)
 poly('Amber',-45,23,-22,22,10,43,55,45,99,21,95,58,13,71,-49,46)
 for(const [x,z,L] of [[16,4,12],[44,13,18],[67,2,14]]){
  poly('Ink',x-L,z,x+L,z,x+.5*L,z+5,x-.55*L,z+5)
  poly('Cream',x-2,z-2*L,x-2,z-2,x-L,z-4)
  poly('Cream',x,z-1.7*L,x+L,z-4,x,z-2)
 }
 // Shield and seated figure, helmet and raised spear.
 poly('Ink',-78,4,-57,-8,-52,-30,-61,-34,-56,-49,-60,-59,-31,-56,-17,-39,-36,-43,-31,-29,-40,-22,-33,-14,-30,0,-12,-6,-6,-1,-33,11,-28,20,0,21,7,36,34,60,24,65,-9,44,-53,59,-82,21)
 poly('Amber',-59,-46,-56,-56,-33,-53,-25,-46,-50,-43,-60,-27)
 poly('Cream',-50,-39,-39,-43,-35,-32,-43,-27,-45,-18,-51,-23)
 poly('Grit',-57,-11,-49,-20,-41,-17,-36,-7,-33,4,-12,-3,-33,9,-54,3)
 poly('Cream',-68,9,-49,-12,-45,14,-31,23,-1,24,3,33,18,53,-12,36,-29,45,-41,31,-54,45)
 poly('Olive',-55,9,-48,16,-35,27,-4,28,-26,35,-42,32)
 poly('Ink',-8,-66,-5,-52,-8,-54,-16,30,-19,31,-10,-54,-13,-52)
 // Grizzly facing the ships.
 poly('Black',-70,47,-61,39,-41,40,-30,44,-19,41,-13,37,-10,42,-1,48,12,51,11,57,-6,62,-14,59,-12,77,-4,80,-25,81,-32,63,-44,67,-50,76,-61,71,-57,61,-68,64)
 poly('Umber',-64,46,-57,44,-39,46,-29,49,-20,45,2,53,-14,54,-29,57,-50,53,-63,60)
 poly('Cream',-12,47,-9,47,-9,50,-12,50)
 function sample(x,z){
   if(x*x+z*z>10000)return ''
   for(let i=art.length-1;i>=0;i--)if(inside(x,z,art[i][1]))return art[i][0]
   if(z>30)return 'Moss'
   if(z>0)return Math.sin(x*.09+z*2)<-.44?'Aqua':'Wave'
   return z> -38?'Cream':'Azure'
 }
 // Consecutive stones of each colour share a single solid.
 for(let j=-80;j<80;j++){
  let last='',start=-80
  for(let i=-80;i<=80;i++){
    const m=sample((i+.5)*1.25,(j+.5)*1.25)
    if(m===last)continue
    if(last)tile(last,.0236*(start+i)/2,.0236*(j+.5),.0236*(i-start),.02355,0,5.669)
    last=m;start=i
  }
 }
 const arc='THE GREAT SEAL OF THE STATE OF CALIFORNIA'
 for(let i=0;i<arc.length;i++){
   const a=5.75*(i/(arc.length-1)-.5),c=Math.cos(a),s=Math.sin(a)
   type((m,x,y,z,w,h,d,rx,ry,rz)=>tile(m,x*c+(2.236+y)*s,x*s-(2.236+y)*c,w,h,rz-a,5.69),arc[i],'Cream',0,0,0,.273)
 }
 type((m,x,y,z,w,h,d,rx,ry,rz)=>tile(m,x,-y-1.309,w,h,rz,5.679),'EUREKA','Ink',0,0,0,.172)
 for(let j=-15;j<=15;j++){
  const a=j*.0692
  const x=1.71*Math.sin(a),z=-1.71*Math.cos(a)
  for(let k=0;k<3;k++)tile('Cream',x,z,.094,.023,a+pi*k/3,5.68+k*.001)
 }
 for(let k=0;k<5;k++)tile('Amber',0,2.23,.31,.069,pi*k/5,5.688+k*.001)
}
