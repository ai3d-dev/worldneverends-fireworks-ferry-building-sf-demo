import {bread} from './bakery.mjs'
import * as T from 'three'

// Recover the floor area behind the market windows. Operate on the local
// display copy only. Leave the original WNE recipe and distant shops intact.
export function marketRecipe(source){
 const objects=[]
 for(const o of source.objects){
   const [shape,m,x,y,z,w,h,d]=o
   if(shape==='box'&&m.startsWith('h')){
     if(Math.abs(x)>3.5&&Math.abs(x)<34&&Math.abs(z)>5.1&&Math.abs(z)<6.075&&y>0&&y<4.4)continue
     if(m==='hShade'&&Math.abs(z)===11.8&&y===2.625){
       // The room eats into the first 3.25 m of the old solid backing.
       const edge=36.36,far=Math.abs(x)+w/2
       objects.push([shape,m,Math.sign(x)*(far+edge)/2,y,z,far-edge,h,d])
       objects.push([shape,m,Math.sign(x)*(edge+3.245)/2,y,Math.sign(z)*13.425,edge-3.245,h,d-3.25])
       continue
     }
   }
  if(shape==='orb'&&(y===1.223||y===1.245)&&Math.abs(x)<8&&Math.abs(z)<6&&m.startsWith('h'))continue
  objects.push(o)
 }
 const programs={...source.programs}
 programs.hDressings=programs.hDressings.replace('for i in 1..20{ let x=s*(5.94','for i in 7..20{ let x=s*(5.94')
 return {...source,objects,programs}
}

// Additional retail frontage for the standalone player. Merchant names and
// unit numbers follow the building directory. Their exact adjacent bays and
// contents are composed to suit the model's regular spacing.
export function marketInterior({box,cyl,ball,mat,beam,word,round,mesh}){
 const {loaf,stick}=bread()
 let state=1903
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 const pick=a=>a[Math.floor(rand()*a.length)],pi=Math.PI,pair=[-1,1]
 const colors={
  Cream:'ffedcf',Milk:'fff5df',Wheat:'e0bb78',Kraft:'c79b6a',Sand:'d0b798',Cork:'b68a5a',Smoked:'98664a',
  Wood:'885236',Cedar:'965639',Oak:'b77742',Teak:'5a382a',Grain:'673c29',Cherry:'57262c',
  Gum:'213d35',Moss:'506347',Deep:'153343',Mint:'84b3a1',Blue:'326987',Sky:'53aaca',
  Amber:'bc7236',Honey:'eca833',Brick:'af422c',Wine:'7a2c3b',Rose:'dab2a4',Egg:'ddb778',Paper:'ebdfc5',
  Fruit:'f98527',Lemon:'ffcf3c',Peach:'f3ad6a',Ruby:'c93b25',Pear:'afc544',Herb:'438346',Basil:'88aa35',
  Crust:'bb6931',Loaf:'d5944e',Blond:'e9b566',Rye:'8c4f2b',Cocoa:'5c3329',Black:'23282a',Ink:'181c1c',
  Bean:'39221a',Dark:'2c2424',Steel:'3a4141',Leaf:'245832',Pale:'85a765',Petal:'ffc46a',
  Pink:'df4265',Red:'b01c28',Trout:'ed9477',Ice:'a6d2d6',Plum:'462449',Lime:'95a935',Fish:'738d97'
 }
 const id=m=>'mk'+m
 for(const [m,color] of Object.entries(colors))mat(id(m),'#'+color,.54,.035,.09)
 mat(id('Nickel'),0xced1ce,.24,.75)
 mat(id('Brass'),0xcca771,.32,.59)
 mat(id('Bottle'),0x283923,.19,.24,.08)
 mat(id('Case'),0xaee6e9,.15,.13,.02,.13)
 mat(id('Opal'),0xffe1aa,.29,.03,3.7)
 mat(id('Lit'),0xffe8c0,.49,0,.79)
 mat(id('Stone'),0xd9d4c3,.34,.03)
 mat(id('Slate'),0x867c71,.66)
 mat(id('Pearl'),0xd3cec0,.36,.07)
 mat(id('Wall'),0xbfb7a1,.91)
 mat(id('Sash'),0x313c3c,.39,.52)
 mat(id('Scale'),0x53594e,.46,.45)
 mat(id('Patina'),0xb48a50,.35,.6)
 mat(id('Linen'),0xb5ae95,.84)
 mat(id('Terra'),0x83483b,.75)
 mat(id('Glaze'),0x8fb1ac,.17,.19,.01,.19)
 mat(id('Gunmetal'),0x322f29,.36,.63)
 mat(id('Frost'),0xf9d6a0,.28,0,.36,.5)
 mat(id('Accent'),0xffb052,.44,.02,1.7)
 mat(id('Orb'),0xffcd7d,.41,0,4.8)
 const shades=new Map()
 function turned(m,points,x,y,z,yaw,n=18){
   const key=n+':'+points.flat().join('/')
   if(!shades.has(key))shades.set(key,new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),n))
   mesh(id(m),shades.get(key),x,y,z,0,yaw)
 }
 const rows=[
  [-1,1,[
   [15,'ACME BREAD','LEVAIN','bread','Cherry'],
   [14,'DANDELION','CHOCOLATE','chocolate','Teak'],
   [12,'HEATH','CERAMICS','pottery','Deep'],
   [10,'MIETTE','PATISSERIE','cake','Rose'],
   [8,'HUMPHRY SLOCOMBE','ICE CREAM','icecream','Blue'],
   [7,'BLUE BOTTLE','COFFEE','coffee','Cream'],
   [6,"GOTT'S ROADSIDE",'SOFT SERVE','icecream','Brick']
  ]],
  [-1,-1,[
   [19,"REEM'S",'FLATBREAD','bakery','Blue'],
   [17,'A16 LA PALA','PIZZA','pizza','Red'],
   [16,'TSAR NICOULAI','CAVIAR','caviar','Ink'],
   [13,'FATTED CALF','CHARCUTERIE','deli','Wine'],
   [11,'HOG ISLAND','OYSTERS','fish','Deep'],
   [9,'EPICUREAN TRADER','PANTRY','jars','Gum'],
   [5,'ARQUET','AT THE BAY','wine','Cherry']
  ]],
  [1,1,[
   [28,'STONEHOUSE','OLIVE OIL','oil','Gum'],
   [30,'RECCHIUTI','CONFECTIONS','chocolate','Cocoa'],
   [32,'MARIPOSA','BAKING CO','bread','Brick'],
   [34,'FAR WEST FUNGI','MUSHROOMS','fungi','Moss'],
   ['37A','BOOK PASSAGE','BOOKS','books','Blue'],
   ['37B','FOG CITY FLEA','TRADING POST','goods','Cherry'],
   [39,'BENEDETTA','BOTANICALS','jars','Mint']
  ]],
  [1,-1,[
   [23,'FERRY PLAZA','WINE MERCHANT','wine','Wine'],
   [26,'BERNAL CUTLERY','KNIVES','knives','Black'],
   [27,'IMPERIAL TEA','TEA COURT','jars','Gum'],
   [29,'VILLAGE MARKET','GROCERY','produce','Moss'],
   [31,'NOPA FISH','SEAFOOD','fish','Blue'],
   [33,'LUNETTE','CAMBODIA','deli','Brick'],
   [41,'SENOR SISIG','KITCHEN','deli','Lime']
  ]]
 ]
 function storefront(cx,cz,yaw,unit,title,sub,stock,tone,compact=false){
  const c=Math.cos(yaw),s=Math.sin(yaw),w=compact?2.43:4.37
  let behind=0
  const X=(x,z)=>cx+x*c+s*(z+behind),Z=(x,z)=>cz-x*s+(z+behind)*c
  const b=(m,x,y,z,l,h,d,rx=0,ry=0,rz=0)=>box(id(m),X(x,z),y,Z(x,z),l,h,d,rx,yaw+ry,rz)
  const C=(m,x,y,z,r,R,h)=>cyl(id(m),X(x,z),y,Z(x,z),r,R,h)
  const B=(m,x,y,z,l,h,d)=>ball(id(m),X(x,z),y,Z(x,z),Math.abs(c)*l+Math.abs(s)*d,h,Math.abs(c)*d+Math.abs(s)*l)
  const L=(m,x,y,z,a,H,g,r,d=r)=>beam(id(m),X(x,z),y,Z(x,z),X(a,g),H,Z(a,g),r,d)
  const label=(t,m,x,y,z,h,a=0,spacing=.86,bold=.119)=>word(t,id(m),X(x,z),y,Z(x,z),h,yaw+a,spacing,bold)
  // The shop front is a secondary frame behind the historic posts. Different
  // tenants lease different depths, while the work aisle stays accessible.
  const variant=Number.parseInt(unit,10)||0
  const hero=!compact&&Math.abs(cx)<13
  const depth=compact?0:2.74+.22*(variant%4)
  const wood=pick(['Oak','Wood','Teak','Cedar'])
  const cellar=stock==='wine',oil=stock==='oil',sweet=['cake','chocolate','icecream'].includes(stock)
  const cabinet=cellar?'Teak':oil?'Oak':sweet?'Pearl':stock==='fish'?'Nickel':compact?tone:wood
  const R=(m,x,y,z,a,h,d,r,rx=0,ry=0,rz=0)=>round(id(m),X(x,z),y,Z(x,z),a,h,d,r,rx,yaw+ry,rz)
  const spin=(m,points,x,y,z,n)=>turned(m,points,X(x,z),y,Z(x,z),yaw,n)
  const worktop=cellar?'Teak':sweet?'Milk':oil?'Wood':'Stone'
  const overhang=compact?.704:cellar?.86:oil?.766:.715
  // Plinth, cabinet rails, recessed panel or tambour, projecting bullnose.
  b('Ink',0,.109,.235,w-.09,.151,.625)
  b(cabinet,0,.572,.214,w,.805,.758)
  b('Gunmetal',0,.181,.582,w,.046,.047)
  if(hero||compact)R(worktop,0,1.036,overhang-.51,w+.058,.099,1.02,.018)
  else b(worktop,0,1.036,overhang-.51,w+.061,.099,1.02)
  b('Patina',0,.978,.613,w,.022,.03)
  if(oil||stock==='coffee'||stock==='pottery'){
   const n=hero?53:27
   for(let j=0;j<n;j++)b(pick([wood,wood,wood,'Oak']),w*((j+.5)/n-.5),.583,.619,w/n-.011,.772,.061)
   b('Brass',0,.262,.65,w,.022,.018)
  }else if(sweet||stock==='fish'){
   b('Pearl',0,.58,.621,w,.788,.052)
   for(let j=1;j<6;j++)b('Slate',0,.175+.136*j,.648,w,.005,.006)
   for(let j=0;j<7;j++)b('Slate',w*((j+.5)/7-.5),.58,.648,.005,.788,.006)
   b('Nickel',0,.872,.657,w,.032,.032)
  }else{
   const panels=compact?3:cellar?4:6
   for(let j=0;j<panels;j++){
    const x=w*((j+.5)/panels-.5),m=cellar?'Teak':variant%3===0?wood:tone,l=w/panels-.028
    b(m,x,.57,.604,l,.75,.035)
    for(const q of pair){
     b(cabinet,x+q*(l*.5-.033),.57,.637,.056,.75,.043)
     b(cabinet,x,.57+.325*q,.637,l-.114,.097,.043)
    }
    if(hero)b('Patina',x,.873,.667,.164,.017,.019)
   }
  }
  if(!compact){
   b('Slate',0,.0127,-1.58,w+.31,.037,5.94)
   b('Gunmetal',0,.029,1.384,w+.31,.008,.032)
   b('Wall',0,2.609,-depth-.065,4.68,5.218,.127)
   b('Linen',0,4.944,-depth*.5,4.68,.108,depth+.17)
   b(cabinet,0,.52,-depth+.305,w,.999,.601)
   b('Stone',0,1.038,-depth+.327,w+.065,.061,.653)
   b('Sash',0,4.191,-.022,4.68,1.471,.123)
   for(let j=0;j<5;j++){
    const x=(j-2)*.856
    b(j%2?'Gunmetal':'Scale',x,4.223,.049,.798,1.15,.034)
    b('Glaze',x,4.226,.076,.793,1.146,.019)
    b('Sash',x,4.088,.102,.815,.044,.055)
   }
   for(const q of pair){
    b('Wall',q*2.262,2.419,-depth*.5,.107,4.837,depth)
    b('Teak',q*2.208,1.013,-depth*.5,.026,1.974,depth)
    b('Sash',q*2.209,3.263,-depth*.5,.03,.116,depth)
    b('Sash',q*2.179,1.867,-.059,.11,3.732,.209)
    b('Patina',q*2.171,1.881,.058,.024,2.614,.044)
    for(let i=0;i<3;i++){
     const v=.403+i*.598
     b('Scale',q*2.159,2.191,-v,.06,2.264,.059)
     b('Glaze',q*2.151,2.191,-v-.31,.025,2.218,.545)
    }
   }
   // Recessed work enclosure: rear tile courses, overhead rail and pool of warm light.
   for(let j=0;j<9;j++)b('Slate',0,1.205+.177*j,-depth+.005,w,.005,.016)
   b('Steel',0,3.914,-1.761,4.54,.136,.138)
   for(let j=-1;j<=1;j++){
    const x=j*1.466
    C('Ink',x,3.804,-1.76,.101,.101,.177)
    C('Opal',x,3.705,-1.76,.069,.069,.022)
   }
   b('Opal',0,2.674,-depth+.175,w-.34,.035,.043)
  }else b('Dark',0,1.952,-.001,w,1.904,.11)
  // Broad projecting blade signs, suspended letters and varied sign bands.
  const canopy=!compact&&(stock==='bread'||stock==='produce'||stock==='jars'||stock==='pizza')
  const dark=['Cream','Rose','Mint','Lime'].includes(tone)
  const sign=oil?'Cream':cellar?'Ink':tone
  const ink=oil?'Gum':dark?'Ink':cellar?'Brass':'Milk'
  const face=compact?.09:cellar?.221:oil?.532:variant%2?-.05:.288
  const center=compact?3.285:cellar?3.207:oil?3.392:3.144+(variant%3)*.076
  const hSign=compact?.729:cellar?.58:oil?.485:.754
  b('Steel',0,center,(face-.34)/2,w+.075,hSign+.124,.341+face)
  b(sign,0,center,face,w,hSign,.087)
  for(const q of pair)b(cellar?'Brass':'Sash',0,center+q*(hSign*.5-.022),face+.045,w,.026,.048)
  const single=oil||cellar||canopy
  const dh=Math.min(compact?.178:oil?.211:cellar?.181:.23,(w-.42)/(.96*title.length))
  label(title,ink,0,center+(single?0:.076),face+.056,dh,0,.967,oil?.117:.105)
  if(!single)label(sub,ink,0,center-.172,face+.059,compact?.071:.086,0,1.18,.099)
  if(!compact){
   // Truss the sign from the nearest overhead member.
   for(const q of pair)b('Sash',q*w*.376,(center+3.998)*.5,face-.086,.042,3.998-center,.05)
  }
  const lip=center-hSign/2-.054
  b('Sash',0,lip,face+.162,w+.05,.104,.444)
  b('Accent',0,lip-.058,face+.332,w*.87,.021,.033)
  if(canopy){
   for(let j=0;j<17;j++){
    const x=(j-8)*(w/17)
    b(j%2?'Linen':tone,x,3.518,.601,w/17,.039,1.352,.442)
    b(j%2?'Linen':tone,x,3.179,1.213,w/17,.121,.026)
   }
   b('Ink',0,3.217,1.183,w,.034,.035)
  }
  // Distinct enamel pendants with brass galleries or a lathed milk-glass bell.
  const bulbs=compact?2:cellar?4:oil?3:2
  for(let i=0;i<bulbs;i++){
   const x=w*((i+.5)/bulbs-.5)*.858
   const z=compact?.403:cellar?.674:oil?.749:face+.254
   const y=Math.min(lip-.245,compact?2.354:cellar?2.22:oil?2.48+i*.062:2.39+variant%2*.063)
   b('Gunmetal',x,(lip+y)/2,z,.015,lip-y,.015)
   C('Patina',x,y+.063,z,.047,.056,.124)
   if(hero||compact){
    if(oil||stock==='coffee'){
     spin('Frost',[[.005,-.198],[.065,-.187],[.118,-.16],[.146,-.106],[.141,-.069],[.12,-.033],[.064,.008],[.027,.04]],x,y,z)
     B('Orb',x,y-.079,z,.143,.145,.143)
    }else{
     spin(cellar?'Patina':'Gunmetal',[[.177,-.145],[.188,-.135],[.184,-.119],[.118,-.072],[.061,-.005],[.054,.023]],x,y,z)
     C('Opal',x,y-.145,z,.169,.169,.011)
    }
   }else{
    C('Sash',x,y-.059,z,.044,.161,.128)
    C('Opal',x,y-.126,z,.151,.151,.021)
   }
  }
  if(!compact){
   const x=w*.5-.113,z=1.123,a=variant%4,cy=3.284+.118*a
   const wide=hero||canopy||a===0,material=wide?(oil?'Gum':tone):'Cream'
   const hang=wide?.724:.404,offset=wide?.405:.351
   b('Steel',x,cy+.698,1.038,.058,.079,2.013)
   b('Brass',x,cy+.698,2.054,.092,.148,.074)
   L('Sash',x,cy+.719,.919,x,cy+.963,.08,.038)
   for(const q of pair){
    b('Patina',x,cy+.487,z+q*hang*.64,.026,.422,.028)
    b('Brass',x,cy+q*offset,z,.092,.03,hang*2+.055)
    b('Brass',x,cy,z+q*hang,.092,offset*2,.025)
   }
   b(material,x,cy,z,.074,offset*2-.013,hang*2-.017)
   for(const f of pair){
    if(wide){
     const col=dark?'Ink':'Cream'
     label(title,col,x+f*.047,cy+.077,z,Math.min(.154,1.32/(title.length*.91)),pi*f*.5,.922,.126)
     label(sub,col,x+f*.047,cy-.122,z,Math.min(.083,1.26/(sub.length*.94)),pi*f*.5,.973,.117)
    }else label(String(unit),'Sash',x+f*.047,cy,z,.214,pi*f*.5,.976,.134)
   }
  }
  // Counter and back-bar inventory.
  function bottle(x,y,z,k,oil=false){
   const color=oil?'Bottle':pick(['Bottle','Bottle','Plum','Gum'])
   if(hero&&z>.32){
    spin(color,[[.001,.004],[.04,.002],[.049,.014],[.049,.186],[.044,.211],[.023,.234],[.017,.247],[.017,.306],[.019,.309],[.018,.314],[.013,.316],[0,.316]],x,y,z,14)
    C(k%3?'Wine':'Patina',x,y+.31,z,.02,.021,.046)
    C('Brass',x,y+.285,z,.021,.021,.006)
    C(k%4?'Paper':'Cork',x,y+.118,z,.05,.05,.114)
    b(k%3?'Cherry':'Patina',x,y+.131,z+.051,.021,.022,.003,0,0,.785)
    for(let i=0;i<2;i++)b('Ink',x,y+.085+i*.011,z+.051,.039-.01*i,.004,.003)
    return
   }
   C(color,x,y+.103,z,.049,.049,.206)
   C(color,x,y+.229,z,.021,.049,.047)
   C(color,x,y+.278,z,.019,.019,.057)
   C(k%3?'Cherry':'Amber',x,y+.314,z,.02,.02,.033)
   b(k%4?'Paper':'Cork',x,y+.104,z+.047,.074,.098,.009)
   b(k%3?tone:'Brass',x,y+.11,z+.053,.05,.017,.004)
  }
  function jar(x,y,z,k){
   const color=pick(['Cherry','Amber','Bottle','Cocoa','Moss','Honey'])
   b(color,x,y+.07,z,.12,.14,.122)
   b('Brass',x,y+.151,z,.127,.032,.125)
   b(k%3?'Cream':'Cork',x,y+.066,z+.063,.105,.079,.008)
   b(color,x,y+.068,z+.068,.077,.028,.005)
  }
  function packet(x,y,z,k){
   const color=pick(['Sand','Wheat',tone,'Kraft','Brick','Gum','Blue'])
   const h=.199+.097*rand()
   b(color,x,y+h/2,z,.137,h,.097)
   b('Paper',x,y+h*.49,z+.052,.089,.095,.013)
   b(tone,x,y+h*.54,z+.062,.052,.041,.007)
   b('Cork',x,y+h-.015,z,.145,.026,.107)
  }
  function shelf(x,y,l){
   b(wood,x,y-.032,.18,l,.062,.271)
   b('Brass',x,y-.044,.313,l,.013,.026)
   for(const q of pair)b('Steel',x+q*l*.43,y-.109,.098,.046,.162,.088)
  }
  function loaves(x,y,z,n){
   for(let j=0;j<n;j++){
    const p=x+(j-(n-1)*.5)*.327
    mesh(id(pick(['Loaf','Rye','Crust'])),loaf,X(p,z),y,Z(p,z),0,yaw+.106*Math.sin(j*3.78),0,1,.955+.068*Math.sin(j),1)

   }
  }
  function produce(x,y,z,d){
   b('Teak',x,y+.01,z,.853,.035,.379)
   for(const q of pair){
    b('Cork',x+.428*q,y+.045,z,.032,.102,.4)
    b('Oak',x,y+.046,z+q*.185,.879,.098,.024)
   }
   for(let j=-2;j<=2;j++)for(let k=0;k<2;k++){
    const p=x+j*.162+rand()*.018,r=z+.15*k-.076,v=y+.105+.029*rand()
    B(d,p,v,r,.152,.164,.151)
    b('Leaf',p+.016,v+.083,r,.046,.012,.027,0,rand(),.39)
   }
  }
  function flowers(x,y,z,n=6){
   C('Nickel',x,y+.139,z,.114,.092,.279)
   for(let i=0;i<n;i++){
    const a=i*2.3999,R=.101+.167*rand(),p=x+R*Math.cos(a),r=z+R*Math.sin(a),v=y+.426+rand()*.301
    L('Herb',x,y+.215,z,p,v,r,.014)
    L(pick(['Basil','Leaf','Pale']),x,y+.285,z,p+.066,v-.089,r-.063,.042,.077)
    const m=pick(['Pink','Petal','Red','Milk','Fruit'])
    for(let j=0;j<4;j++){
     const b0=j*1.5708
     b(m,p+.035*Math.cos(b0),v,r+.035*Math.sin(b0),.068,.046,.058,.35,b0,.345)
    }
    B('Honey',p,v+.029,r,.061,.046,.061)
   }
  }

  const bread=['bread','bakery'].includes(stock)
  const wine=['oil','wine'].includes(stock)
  const coffee=stock==='coffee', books=stock==='books'
  // Shelves carry different rhythms. Reserve one side for a framed chalk menu.
  const side=(Number(unit)||0)%2===0?1:-1
  behind=-depth
  const back=side*w*.13
  for(let i=0;i<2;i++){
   const h=1.69+.425*i
   shelf(back,h,.612*w)
   if(bread){
    loaves(back,h,.169,compact?4:7)
   }else if(books){
    for(let k=-12;k<=12;k++){
     let v=.17+.19*rand()
     b(pick([tone,'Cherry','Cream','Gum','Teak','Sand']),back+k*.098,h+v/2,.191,.085,v,.184)
     b('Cream',back+k*.098,h+v*.67,.284,.063,.027,.006)
    }
   }else{
    const n=compact?5:(wine?11:9)
    for(let j=0;j<n;j++){
     const x=back+(j-(n-1)*.5)*w*.556/n
     if(wine)bottle(x,h,.194,j,stock==='oil')
     else if(stock==='pottery')C(pick(['Milk','Rose','Mint','Blue']),x,h+.074,.181,.121,.068,.144)
     else if(stock==='jars'||stock==='caviar'||i===0&&!coffee)jar(x,h,.194,j)
     else packet(x,h,.186,j)
    }
   }
  }
  const menuX=-side*w*.335
  b('Oak',menuX,1.997,.132,.246*w,.877,.094)
  b('Black',menuX,1.997,.184,.225*w,.827,.031)
  for(const q of pair)b('Brass',menuX,1.995+.302*q,.204,.198*w,.016,.019)
  if(!compact&&hero)label(stock==='books'?'STAFF PICKS':coffee?'ESPRESSO':'SPECIALS','Cream',menuX,2.21,.207,.068)
  for(let i=0;i<5;i++){
   const y=2.089-i*.076
   b('Paper',menuX-w*.026,y,.203,w*(.051+.063*rand()),.017,.009)
   b('Wheat',menuX+w*.073,y,.203,.032+.042*rand(),.021,.009)
  }
  behind=0
  const h=1.086
  if(stock==='flowers'){
   for(let j=-2;j<=2;j++)flowers(j*.425,h,.4,9)
  }else if(stock==='produce'){
   for(let j=0;j<4;j++)produce((j-1.5)*.991,h,.421,['Pear','Ruby','Fruit','Lemon'][j])
  }else if(bread){
   const shift=compact?0:.41
   if(!compact){
    for(let i=0;i<2;i++){
     const x=-1.825+i*.495
     C('Wood',x,h+.153,.386,.211,.153,.304)
     for(let j=-2;j<=2;j++){
      const a=.165*j,t=h+.475+.165*rand()
      const rise=t+.298-h-.207,delta=a-j*.051
      const u=x+(a+j*.051)*.5, v=.375+.039*j
      mesh(id(j%2?'Loaf':'Blond'),stick,X(u,v),(h+.207+t+.298)/2,Z(u,v),0,yaw,-Math.atan2(delta,rise),1,Math.hypot(delta,rise),1)

     }
    }
   }
   const l=compact?2.2:2.84
   b('Case',shift,h+.262,.674,l,.516,.013)
   for(const f of pair)b('Nickel',shift+f*l*.5,h+.267,.455,.036,.543,.499)
   b('Case',shift,h+.529,.45,l,.017,.468)
   b('Nickel',shift,h+.542,.676,l,.022,.021)
   for(let j=0;j<=1;j++){
    b('Oak',shift,h+.25*j+.012,.463,l,.026,.405)
    loaves(shift,h+.248*j+.03,.484,compact?6:8)
   }
  }else if(coffee){
   // Espresso boiler, cup warmer, steam wands and grinder.
   const x=compact?-.19:-.37
   b('Nickel',x,h+.238,.4,.827,.443,.537)
   b('Ink',x,h+.176,.639,.776,.274,.145)
   b('Black',x,h+.035,.716,.857,.051,.253)
   b('Nickel',x,h+.382,.687,.898,.147,.201)
   for(let j=-1;j<=1;j++){
    const u=x+j*.247
    C('Steel',u,h+.275,.695,.062,.062,.057)
    b('Black',u+.071,h+.268,.741,.162,.025,.031)
    C('Milk',u,h+.113,.731,.059,.051,.098)
    C('Bean',u,h+.166,.731,.046,.046,.005)
    for(let k=0;k<3;k++)C('Cream',u,h+.504+.065*k,.43,.059,.043,.094)
   }
   for(const f of pair)L('Nickel',x+f*.399,h+.353,.684,x+f*.48,h+.129,.694,.019)
   const g=x+.719
   b('Ink',g,h+.238,.398,.247,.476,.282)
   C('Bean',g,h+.594,.398,.121,.055,.236)
   C('Case',g,h+.594,.398,.139,.062,.248)
   C('Steel',g,h+.724,.398,.139,.139,.029)
   for(let k=0;k<3;k++)packet((compact?.725:1.17)+.17*k,h,.457,k)
   if(!compact)flowers(-1.695,h,.367,6)
  }else if(wine){
   for(let k=-4;k<=4;k++)bottle(.252*k,h,.442,k,stock==='oil')
   flowers(-1.789,h,.363)
   b('Kraft',1.631,h+.126,.371,.549,.247,.406)
   for(const f of pair)bottle(1.639+f*.091,h+.25,.368,f)
  }else if(stock==='knives'){
   for(let k=-5;k<=5;k++){
    const x=.29*k
    b('Wood',x,h+.101,.442,.271,.198,.301)
    b('Nickel',x,h+.332,.442,.095,.278,.018,0,0,-.128)
    b('Black',x+.016,h+.534,.442,.041,.166,.032,0,0,-.128)
   }
  }else if(stock==='pottery'||stock==='jars'){
   for(let k=-6;k<=6;k++){
    const x=.286*k
    if(stock==='jars'){jar(x,h,.367,k);jar(x,h+.166,.367,k)}
    else for(let j=0;j<2+rand()*2;j++)C(pick(['Mint','Rose','Ink','Cream']),x,h+.078*j+.06,.426,.117,.056,.129)
   }
  }else if(books||stock==='goods'){
   for(let k=-3;k<=3;k++)for(let j=0;j<=k+4;j++){
    const x=.48*k+.018*rand()
    b(pick(['Cherry','Gum','Paper','Cork','Blue']),x,h+.047*j+.022,.43,.408,.038,.284,0,.045*rand())
    b('Paper',x,h+.047*j+.022,.563,.39,.027,.028)
   }
  }else{
   // Refrigerated glass case. The contents rest on black enamel trays.
   const l=compact?2.14:3.91,n=compact?3:5
   b('Nickel',0,h+.071,.396,l,.141,.518)
   b('Case',0,h+.311,.668,l,.407,.013)
   b('Case',0,h+.527,.385,l,.018,.56)
   b('Nickel',0,h+.523,.673,l,.031,.027)
   for(let j=0;j<=n;j++)b('Nickel',l*(j/n-.5),h+.309,.667,.021,.411,.024)
   for(let j=0;j<n;j++){
    const x=l*((j+.5)/n-.5),m=l/n
    b('Steel',x,h+.137,.42,m-.031,.063,.397)
    const base=h+.17
    if(stock==='cake'||stock==='pizza'||stock==='caviar'||stock==='deli'){
     const color=stock==='cake'?'Rose':stock==='pizza'?'Brick':stock==='deli'?'Red':'Deep'
     const height=stock==='cake'?.209:.062
     C(stock==='pizza'?'Blond':'Cream',x,base+height/2,.414,.158,.158,height)
     C(color,x,base+height+.012,.414,.151,.151,.023)
     for(let k=0;k<6;k++){
      const a=k*1.0472
      b(k%2?'Cream':stock==='pizza'?'Herb':'Ruby',x+.099*Math.cos(a),base+height+.037,.414+.099*Math.sin(a),.041,.03,.04,0,a)
     }
    }else if(stock==='fungi'){
     for(let k=-2;k<=2;k++){
      const u=x+k*.125,v=.35+.123*rand()
      C('Cream',u,base+.058,v,.027,.036,.116)
      B(j%2?'Smoked':'Blond',u,base+.119,v,.136,.072,.127)
     }
    }else if(stock==='fish'){
     b('Ice',x,base+.017,.416,m-.061,.034,.338)
     for(const q of pair){
      const z=.42+.094*q
      B(j%2?'Fish':'Trout',x,base+.081,z,.442,.114,.137)
      b('Steel',x+.196,base+.08,z,.109,.034,.141,0,.79)
      b('Black',x-.135,base+.125,z,.019,.009,.021)
     }
    }else{
     for(let a=-2;a<=2;a++)for(let k=-1;k<=1;k++)
      b(stock==='icecream'?pick(['Rose','Gum','Mint','Cream']):pick(['Cocoa','Bean','Cream','Rye']),x+m*.171*a,base+.043,.42+k*.112,m*.155,.081,.098)
    }
    b('Cream',x,h+.184,.603,.228,.078,.013,-.25)
    b('Dark',x,h+.191,.617,.132,.012,.006)
   }
  }
  // Projecting merchant displays are attached to the shop side of the
  // carpet line, leaving the whole central route clear. The casks use
  // turned staves and recessed heads. Each band follows the belly.
  if(cellar){
   for(const a of [-1.37,1.49]){
    const z=1.31
    spin('Oak',[[.005,.061],[.268,.061],[.301,.093],[.323,.25],[.341,.436],[.344,.53],[.337,.68],[.3,.899],[.272,.938],[.246,.941],[.244,.902],[.004,.902]],a,0,z,28)
    for(let j=0;j<18;j++){
     const t=j*Math.PI/9,c=Math.cos(t),s=Math.sin(t)
     for(const [lo,hi,r,R] of [[.073,.45,.301,.343],[.45,.629,.344,.343],[.629,.91,.343,.3]])
      L('Teak',a+r*c,lo,z+r*s,a+R*c,hi,z+R*s,.006)
    }
    for(const [v,r] of [[.14,.313],[.345,.342],[.611,.349],[.843,.317]]){
     C('Gunmetal',a,v,z,r+(v>.5?-.004:.004),r+(v>.5?.004:-.004),.048)
     for(let k=-2;k<=2;k++)b('Patina',a+Math.sin(k)*r,v,z+Math.cos(k)*r,.019,.017,.011,0,k)
    }
    C('Wood',a,.949,z,.359,.36,.036)
    C('Teak',a,.97,z,.344,.345,.011)
    for(const q of pair)bottle(a+.113*q,.98,z-.052,q)
    b('Cork',a,1.053,z+.1,.223,.162,.031,-.22)
    b('Paper',a,1.054,z+.119,.208,.14,.013,-.22)
    label('TASTING','Wine',a,1.082,z+.132,.029)
   }
   // Racks in the working aisle have small brass lips and diagonal dividers.
   for(const q of pair){
    b('Teak',q*2.04,1.6,-1.52,.292,1.82,2.56)
    for(let j=0;j<=4;j++){
     const y=.88+.412*j
     b('Oak',q*1.956,y,-1.52,.459,.032,2.58)
     b('Patina',q*1.722,y,-1.52,.019,.026,2.57)
     if(j===4)continue
     for(let k=0;k<6;k++){
      const z=-.465-.419*k
      for(const f of pair)L('Wood',q*1.784,y,z-.205*f,q*1.784,y+.412,z+.205*f,.023,.077)
      for(const u of pair)for(const o of pair){
       const m=pick(['Gum','Bottle','Cherry'])
       cyl(id(m),X(q*1.85,z+.068*u),y+.199+.131*o,Z(q*1.85,z+.068*u),.051,.051,.26,0,yaw,pi/2)
      }
     }
    }
   }
  }else if(oil){
   const xx=-1.33,z=1.25
   C('Gunmetal',xx,.093,z,.275,.31,.116)
   C('Sash',xx,.549,z,.059,.086,.836)
   C('Teak',xx,.931,z,.482,.442,.087)
   C('Oak',xx,.985,z,.49,.491,.039)
   C('Patina',xx,.974,z,.494,.494,.014)
   for(let i=-2;i<=2;i++){
    const x=xx+i*.127
    bottle(x,1.007,z-.11+.022*i*i,i,true)
    spin('Pearl',[[.003,0],[.038,0],[.055,.033],[.071,.046],[.071,.052],[.065,.051],[.036,.017],[0,.015]],x,1.008,z+.169,13)
    C('Honey',x,1.042,z+.169,.044,.041,.003)
   }
   for(const i of [-1,1]){
    const u=i*1.19
    spin('Nickel',[[.006,.013],[.165,.013],[.177,.051],[.176,.426],[.147,.456],[.098,.466],[.008,.466]],u,h,-.033)
    C('Steel',u,h+.47,-.033,.106,.106,.02)
    b('Brass',u,h+.113,.194,.039,.052,.111)
    C('Patina',u,h+.098,.242,.021,.017,.135)
    b('Wood',u,h+.17,.242,.093,.021,.032)
   }
  }else if(!compact&&(stock==='produce'||stock==='bread'||stock==='jars'||stock==='books')){
   const xx=side*1.13,z=1.264
   for(const q of pair)for(const a of pair)b('Steel',xx+.509*q,.456,z+.258*a,.042,.801,.042)
   for(let j=0;j<3;j++){
    const y=.193+j*.349
    b('Oak',xx,y,z,1.14,.052,.66)
    b('Wood',xx,y+.067,z+.311,1.141,.092,.032)
    b('Kraft',xx,y+.068,z+.337,.238,.086,.02)
    if(stock==='produce')produce(xx,y+.032,z,pick(['Pear','Fruit','Ruby','Lemon']))
    else if(stock==='bread')loaves(xx,y+.032,z,3)
    else if(stock==='books')for(let k=-2;k<=2;k++)b(pick(['Moss','Cream','Paper','Black','Brick']),xx+.215*k,y+.146,z,.206,.26,.07,-.19)
    else for(let k=-3;k<=3;k++)jar(xx+.142*k,y+.028,z+.077,k)
   }
  }
 }
 for(const [s,f,stores] of rows)for(const [i,args] of stores.entries()){
  storefront(s*(5.94+i*4.68),5.234*f,f===1?pi:0,...args)
 }
 // Short cabinets occupy only the shop-side margin of the cross foyer.
 // The central 4.1 m stays free, including the view to the departure board.
 for(const [s,z,unit,name,sub,stock,m] of [
   [-1,8.65,'K5','NASH BAKES','PASTRY','bread','Brick'],
   [1,8.65,'K1','MALASADA','ISLAND SWEETS','cake','Mint'],
   [-1,15.17,'K3','FLOWERS','FARM BUNCHES','flowers','Gum'],
   [1,15.17,'46','RED BAY','COFFEE','coffee','Cherry']
 ])storefront(2.867*s,z,-s*pi/2,unit,name,sub,stock,m,true)
 // Historic riveted columns carry steel lintels over the individual tenant
 // sign bands. The cross passage and the nave retain their original openings.
 const column=[[0,.04],[.217,.04],[.217,.155],[.195,.172],[.185,.236],[.16,.257],[.157,.322],[.146,.348],[.143,.689],[.152,.732],[.138,.772],[.115,.796],[.11,3.973],[.13,3.997],[.137,4.044],[.147,4.088],[.173,4.141],[.216,4.174],[.225,4.218],[.22,4.274],[0,4.274]]
 for(const q of pair){
  const z=4.891*q
  box(id('Sash'),0,4.516,z,72.72,.427,.119)
  for(const y of [4.298,4.747])box(id('Sash'),0,y,z,72.84,.05,.439)
  box(id('Patina'),0,4.348,z-.077*q,72.721,.014,.016)
  for(const s of pair){
   for(let j=0;j<8;j++){
    const x=(3.6+4.68*j)*s
    turned('Sash',column,x,0,z,0,j<3?24:12)
    box(id('Scale'),x,4.234,z,.493,.102,.482)
    box(id('Sash'),x,.091,z,.477,.116,.463)
    box(id('Scale'),x,4.525,z-.073*q,.346,.397,.062)
    for(const t of pair){
     beam(id('Sash'),x+t*.092,3.746,z,x+t*.684,4.315,z,.078,.071)
     for(const y of [4.4,4.655])box(id('Nickel'),x+.115*t,y,z-q*.109,.033,.035,.018)
    }
    if(j<3)for(const y of [.722,4.05])cyl(id('Patina'),x,y,z,.155,.155,.029)
   }
   // An infilled clerestory over the stalls, with brass-framed leaded lights.
   for(let j=0;j<7;j++){
    const xx=s*(5.94+j*4.68)
    box(id('Ink'),xx,4.079,q*5.048,4.528,.395,.097)
    for(let k=-3;k<=3;k++){
     const x=xx+.624*k
     box(id(k%2?'Scale':'Sash'),x,4.062,q*4.988,.568,.298,.044)
     box(id('Glaze'),x,4.062,q*4.959,.573,.294,.015)
     if(Math.abs(k)===3)box(id('Patina'),x,4.062,q*4.935,.554,.019,.011)
    }
   }
  }
 }
 // The ducts run behind the longitudinal girders. A line of clamped
 // sprinkler pipes and shallow transverse joists break up the ceiling spans.
 for(const q of pair){
  const z=q*4.438
  cyl(id('Scale'),0,4.778,z,.134,.134,72.715,0,0,pi/2)
  cyl(id('Sash'),0,4.784,q*4.197,.037,.037,72.715,0,0,pi/2)
  for(let j=-14;j<=14;j++){
   const x=j*2.4
   cyl(id('Sash'),x,4.778,z,.15,.15,.048,0,0,pi/2)
   box(id('Sash'),x,5.074,z,.05,.47,.051)
   if(j%2)continue
   box(id('Steel'),x,4.794,q*4.298,.035,.043,.517)
   cyl(id('Patina'),x,4.632,q*4.197,.021,.021,.217)
   cyl(id('Terra'),x,4.506,q*4.197,.042,.027,.059)
  }
 }
 for(let j=-2;j<=2;j++){
  const z=j*1.52
  box(id('Scale'),0,5.215,z,47.991,.155,.046)
  box(id('Sash'),0,5.119,z,47.991,.039,.126)
 }
 for(let j=-4;j<=4;j++){
  const x=j*4.8
  for(const q of pair){
   box(id('Scale'),x+q*.094,5.138,0,.028,.281,5.984)
   for(let k=-4;k<=4;k++)box(id('Steel'),x+q*.108,5.151,k*.694,.019,.044,.046)
  }
 }
 // Terminal corridor around the split-flap housing. Include finished lintels
 // and the lattice at the bay door so the view continues into daylight.
 for(const s of pair){
  const x=s*2.89
  box(id('Sash'),x,4.292,0,.167,.199,38.42)
  box(id('Scale'),x,4.151,0,.214,.057,38.42)
  for(const q of pair)for(let i=0;i<4;i++){
   const z=(7.17+i*3.25)*q
   box(id('Scale'),x,4.106,z,.259,.13,.308)
   beam(id('Steel'),x,3.754,z,x-.587*s,4.926,z,.1,.087)
   for(const dz of [-.047,.047])box(id('Patina'),x-.133*s,4.104,z+dz,.016,.047,.034)
  }
 }
 for(const q of pair){
  const z=17.74*q
  box(id('Sash'),0,3.763,z,6.31,.184,.199)
  box(id('Patina'),0,3.68,z,6.299,.021,.235)
  for(let j=-5;j<=5;j++){
   box(id('Sash'),j*.587,4.533,z,.046,1.371,.114)
   if(j!==5)box(id('Glaze'),(j+.5)*.587,4.533,z,.557,1.346,.016)
  }
  box(id('Sash'),0,4.527,z,6.072,.069,.089)
 }
 // Rhythmic cast-iron pendant stems, opal cones and knurled brass collars.
 for(const s of pair)for(let j=0;j<7;j++){
   const x=s*(5.8+j*4.68)
   for(const f of pair){
    const z=(j<4?3.337:4.059)*f,hi=5.349
    box(id('Steel'),x,(hi+3.896)/2,z,.027,hi-3.896,.027)
    cyl(id('Brass'),x,3.949,z,.068,.068,.143)
    cyl(id('Steel'),x,3.778,z,.094,.239,.217)
    cyl(id('Opal'),x,3.656,z,.221,.221,.039)
    ball(id('Opal'),x,3.623,z,.19,.153,.19)
   }
 }
}
