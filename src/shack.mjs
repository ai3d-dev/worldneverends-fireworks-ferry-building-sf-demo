import {stair} from './north-layout.mjs'
import {musicBay} from './music-bay.mjs'
import {potted} from './potted.mjs'
import {pastries} from './bakery.mjs'
import * as T from 'three'
import {coffeeIsland} from './cafe.mjs'
import {vault} from './cafe-hall.mjs'
import {lounge} from './lounge.mjs'
// Based on the Gensler project photographs by Jason O'Rear.
// The furnishings and room divisions are fitted to this model's bay spacing.
export function shack(api){
  const {box,cyl,ball,beam,mat,word,mesh,round}=api
  let {leaf}=api
  const Y=10.37, pi=Math.PI, pair=[-1,1]
  const colors={
    Walnut:[0x78442c,.382], Chrome:[0xe8e9e1,.15,.91], Warm:[0xffc286,.43,0,1.63],
    Cord:[0x24231e,.47], Sand:[0xc8a589], PaleBrick:[0xbd7955], Brick:[0x9a5943], Mortar:[0x716657],
    Ceramic:[0x38403b,.28,.14], Blush:[0xed9988,.61],Plaster:[0xf3ede3], Milk:[0xfffaf2,.52], Clay:[0xbb7c61], Buff:[0xcbaa7e],
    Barley:[0xe4c79d], Oak:[0xc39466,.48], Ash:[0xd2aa82,.54], Grain:[0xdbb590,.53],
    Floor:[0xa79f94,.40], Tobacco:[0x975c3c,.61], Leather:[0xb77242,.54],
    Linen:[0xc7c2b9,.95], Pearl:[0xdcd7cb,.97], Moss:[0x787c65,.88], Blue:[0x475b60,.79],
    Rug:[0xb2a08b,1], Wool:[0x766b62,1], Teak:[0x654732,.5], Coal:[0x242421,.48],
    Iron:[0x39393a,.44,.42], Brass:[0xcaa565,.31,.68], Nickel:[0xe5e3da,.21,.84],
    Steel:[0xadb3b3,.24,.71], Rim:[0x838785,.19,.65], Stone:[0xeeeae2,.3,.12],
    Crystal:[0xcedad7,.107,.118,.02,.31], Cognac:[0xae641e,.16,.213], Smoke:[0x38454b,.15,.24],
    Porcelain:[0xd9ceb9,.24,.02], Bottle:[0x234644,.17,.23], Amber:[0x92431a,.23,.15], Olive:[0x666639,.22,.2],
    Jade:[0x254631], Sage:[0x819447], Leaf:[0x4a742f], Terra:[0xb54a30],
    Skin:[0xbe815f,.72], Honey:[0xde9f74,.75], Shade:[0x88533b], Hair:[0x281d1b,.71],
    Jean:[0x354353], Shirt:[0xf2ede6], Apron:[0x49605d], Pot:[0xc6bfaf], Lip:[0x974935],
    Paper:[0xf0e4ca], Lit:[0xffdaa1,.38,0,2.4], Opal:[0xffecd0,.3,0,3.08],
    Light:[0xffc274,.6,0,1.15], Glass:[0xa0c2c9,.15,.2,0,.11]
  }
  for(const [name,args] of Object.entries(colors))mat('sh'+name,...args)
  const {cluster}=lounge(api)
  const b=(m,x,y,z,...rest)=>box('sh'+m,x,Y+y,z,...rest)
  const c=(m,x,y,z,...rest)=>cyl('sh'+m,x,Y+y,z,...rest)
  const l=(m,x,y,z,X,H,Z,...rest)=>beam('sh'+m,x,Y+y,z,X,Y+H,Z,...rest)
  const o=(m,x,y,z,...rest)=>ball('sh'+m,x,Y+y,z,...rest)
  function logo(x,y,z,scale,angle,finish='Opal'){
    const t=Math.cos(angle), s=Math.sin(angle)
    for (const d of pair) for(const k of [0,.26]){
      const a=-3.28, u=a+d*.66
      l(finish,x+t*a*scale,y+(.43-k)*scale,z-s*a*scale,
        x+t*u*scale,y-(.29+k)*scale,z-s*u*scale,.105*scale)
    }
    word('SHACK15','sh'+finish,x+.55*t*scale,Y+y,z-.55*s*scale,scale,angle)
  }
  function plant(x,z,h) {
    c('Pot',x,h*.019,z,h*.097,h*.087,h*.033)
    c('Stone',x,h*.138,z,h*.119,h*.096,h*.218)
    c('Pot',x,h*.247,z,h*.119,h*.119,.017)
    c('Teak',x,h*.248,z,h*.107,h*.107,.021)
    for(let j=0;j<24;j++){
      const a=j*2.4+x, f=j/24, r=h*(.163-.102*f+.029*Math.sin(a*3))
      const y=h*(.339+.47*f),u=Math.cos(a),v=Math.sin(a), m=['Sage','Leaf','Jade','Leaf'][j%4]
      const endX=x+r*u,endZ=z+r*v, reach=h*(.19+.066*Math.sin(3*j))
      l('Jade',x+u*.035,h*.245,z+v*.035,endX,y,endZ,.011)
      leaf('sh'+m,endX,Y+y,endZ,reach*u,h*(.29*f-.083),reach*v,h*(.060+.016*Math.cos(j)),h*.082)
    }
  }
  const china=points=>new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),22)
  const saucer=china([[0,0],[.036,0],[.078,.009],[.081,.015],[.074,.016],[.042,.009],[0,.009]])
  const mug=china([[0,0],[.031,0],[.031,.009],[.038,.015],[.047,.037],[.05,.068],[.046,.069],[.042,.034],[0,.018]])
  const handle=new T.TorusGeometry(.019,.004,6,18,pi).rotateZ(-pi*.5)
  function coffee(x,z,h) {
    mesh('shMilk',saucer,x,Y+h,z)
    mesh('shMilk',mug,x,Y+h+.009,z)
    mesh('shMilk',handle,x+.045,Y+h+.053,z)
    c('Espresso',x,h+.069,z,.045,.045,.004)
    c('Barley',x,h+.071,z,.034,.032,.002)
  }
  function sofa(x,z,s,m){
    // Upholstered frame, a plump one-piece seat and separate down cushions.
    const soft=(M,u,y,v,w,h,d,r,tilt=0,turn=0,roll=0)=>
      round('sh'+M,x+u,Y+y,z+s*v,w,h,d,r,s*tilt,s*turn,roll)
    for(const t of pair)for(const f of pair){
      c('Teak',x+1.198*t,.078,z+f*.374,.041,.029,.155)
      c('Brass',x+1.198*t,.017,z+f*.374,.031,.031,.029)
    }
    soft('Teak',0,.145,0,2.68,.067,.91,.018)
    soft(m,0,.228,0,2.75,.165,.983,.069)
    soft(m,0,.51,-.379,2.69,.584,.225,.099,-.082)
    for(const t of pair){
      soft(m,t*1.276,.477,.014,.219,.459,.971,.093)
      soft(m,t*1.276,.666,.027,.209,.103,.896,.05)
    }
    soft(m,0,.389,.105,2.33,.194,.755,.083)
    // Narrow piping follows the seat's rounded perimeter.
    const rim=new T.Shape()
    rim.moveTo(-1.069,-.371);rim.lineTo(1.069,-.371)
    rim.quadraticCurveTo(1.16,-.371,1.16,-.28)
    rim.lineTo(1.16,.28);rim.quadraticCurveTo(1.16,.371,1.069,.371)
    rim.lineTo(-1.069,.371);rim.quadraticCurveTo(-1.16,.371,-1.16,.28)
    rim.lineTo(-1.16,-.28);rim.quadraticCurveTo(-1.16,-.371,-1.069,-.371)
    const path=rim.getPoints(9).slice(0,-1).map(p=>new T.Vector3(p.x,0,p.y))
    mesh('shThread',new T.TubeGeometry(new T.CatmullRomCurve3(path,true),112,.004,5,true),x,Y+.435,z+.105*s)
    for(const t of pair){
      soft(m,t*.583,.683,-.227,1.152,.513,.227,.107,-.21,.018*t,.016*t)
      soft((t*s>0?'Blue':'Marigold'),t*.903,.681,-.017,.462,.454,.208,.101,-.269,-t*.21,-t*.108)
    }
    soft(s>0?'Rose':'Moss',s*.501,.589,.057,.501,.252,.202,.099,-.14,s*.107,.083)
  }
  function stool(x,z,h=.76,back=0) {
    c(back?'Leather':'Ash',x,h-.022,z,.197,.185,.049)
    for(const s of pair) {
      for(const t of pair)l(back?'Iron':'Oak',x+s*.162,.003,z+t*.162,x+s*.118,h-.043,z+t*.118,.028)
      b('Oak',x,h*.34,z+s*.148,.301,.02,.02)
      b('Oak',x+s*.148,h*.34,z,.02,.022,.308)
      if(back)l('Iron',x+s*.14,h-.05,z+back*.14,x+s*.14,h+.31,z+back*.25,.02)
    }
    if(back)b('Leather',x,h+.249,z+back*.23,.434,.181,.046,.22*back)
  }
  function work(x,z){
    b('Oak',x,.716,z,4.6,.062,1.26)
    b('Ash',x,.754,z,4.64,.014,1.28)
    for(const s of pair){
      b('Teak',x+1.84*s,.346,z,.116,.69,1.05)
      for(let i=0;i<5;i++)stool(x+(i-2)*.913,z+s*.874,.46,s)
      b('Coal',x+s*.96,.777,z,.349,.036,.082)
      b('Steel',x+s*.91,.776,z+s*.37,.33,.02,.231)
      b('Steel',x+s*.91,.875,z+s*.242,.33,.205,.012,-s*.22)
      b('Blue',x+s*.91,.875,z+s*.253,.318,.183,.012,-s*.22)
      coffee(x-s*1.76,z+s*.32,.762)
    }
    for(const d of pair)b('Iron',x+d*1.64,3.25,z,.011,1.96,.011)
    b('Iron',x,2.26,z,3.89,.07,.086)
    b('Lit',x,2.218,z,3.84,.017,.076)
  }
  // The lounge runs north from the clock, beside the bay.
  const start=-95.7,end=-6,mid=(start+end)/2,length=end-start
  b('Teak',mid,-.054,-13.79,length,.1,13.66)
  for(let i=0;i<62;i++)for(let j=0;j<13;j++)b(['Ash','Grain','Grain','Ash','Barley'][(i*7+j*13)%5],
    start+3.45+6.9*j,.002,-7.07-i*.219,6.896,.012,.216)
  b('Plaster',mid,4.32,-13.79,length,.1,13.66)
  for(const z of [-9.7,-16.3])c('Milk',mid,3.775,z,.21,.21,length,0,0,pi/2)
  for(let i=0;i<19;i++){
    const x=-8.9-4.8*i
    for(const y of [3.42,4.14])b('Milk',x,y,-13.7,.105,.105,13.44)
    for(let j=0;j<10;j++)l('Milk',x,3.42+(j%2)*.72,-7.02-j*1.33,x,4.14-(j%2)*.72,-8.35-j*1.33,.057)
    for(const z of [-9.7,-16.3]){
      c('Plaster',x,3.775,z,.226,.226,.083,0,0,pi/2)
      c('Milk',x,3.51,z,.123,.22,.2)
      c('Iron',x,3.4,z,.156,.15,.018)
      c('Milk',x,3.382,z,.11,.11,.019)
    }
    b('Lit',x,3.352,-13.68,.073,.037,2.9)
  }
  for(const x of [end-.07,start+.07])b('Plaster',x,2.16,-13.79,.13,4.31,13.66)
  for(const x of [-11.6,-21.2,-30.8,-40.4,-50,-59.6,-66.9,-76.5,-86.1]){
    b('Milk',x,1.701,-13.69,.22,3.404,.22)
    b('Plaster',x,3.31,-13.69,.43,.19,.43)
    if(x< -65)potted(api,x+.59,-13.97,1.76+.29*Math.sin(x),Math.floor(-x*11))
    else plant(x+.53,-13.94,1.56-x%1)
  }
  for(const x of [-11.6,-21.2,-40.4,-59.6,-66.9,-73.8,-89.35])
    cluster(x,-17,-1,x> -41?'Moss':'Linen')
  for(const x of [-30.8,-50])work(x,-17.23)
  for(const x of [-11.6,-21.2,-30.8,-40.4,-50,-59.6,-68]){
    work(x,-9.56)
    if(x< -41)continue
    for(const j of [-1,1])b('Plaster',x+j*4.73,1.93,-9.53,.11,3.86,5.04)
    b('Glass',x,1.6,-12.05,9.44,3.2,.014)
    for(let j=-4;j<=4;j++)b('Coal',x+j*1.17,1.6,-12.05,.048,3.2,.04)
    for(const y of [.03,.76,2.38,3.19])b('Coal',x,y,-12.05,9.41,.048,.045)
    b('Milk',x,3.73,-12.05,9.46,1.05,.113)
    for(const s of pair)b('Brass',x+.115*s,1.24,-12.11,.027,.41,.032)
  }
  cluster(-81.3,-10.48,1,'Linen')
  work(-89.8,-10.44)
  plant(-94.82,-8.23,2.1)
  musicBay(api)

  // Rotate the bar and its vault together. Leaf vertices are accumulated
  // separately by the builder, so commit those in world coordinates.
  const foliage=api.leaf
  leaf=(m,x,y,z,u,v,w,...tail)=>foliage(m,-x,y,-z,-u,v,-w,...tail)
  api={...api,leaf}
  api.placement(new T.Matrix4().makeRotationY(pi))
  // Cut the stairwell out of the slab, including its floor joints.
  const x0=71.10,x1=98.38,z0=-6.965,z1=6.965
  const a=-stair.south,d=-stair.north,f=-stair.street,g=-stair.bay
  for(const [u,v,r,t] of [[x0,a,z0,z1],[d,x1,z0,z1],[a,d,z0,f],[a,d,g,z1]]){
    b('Floor',(u+v)/2,-.11,(r+t)/2,v-u,.22,t-r)
  }
  for(let j=0;j<10;j++){
    const x=72.1+j*2.8
    if(x<a||x>d)b('Wool',x,.001,0,.009,.002,13.5)
    else for(const [r,t] of [[-6.75,f],[g,6.75]])b('Wool',x,.001,(r+t)/2,.009,.002,t-r)
  }
  for(let j=-2;j<=2;j++)for(const [r,t] of j===1?[[x0,a],[d,x1]]:[[x0,x1]])
    b('Wool',(r+t)/2,.001,j*2.8,t-r,.002,.009)
  const helpers={b,c,l,o,coffee,logo,plant}
  vault(api,helpers)
  b('Glass',71.11,3.21,0,.02,6.42,13.26)
  for(let j=-3;j<=3;j++)b('Iron',71.11,3.18,j*2.14,.065,6.36,.067)
  for(const y of [.04,2.42,4.64])b('Iron',71.11,y,0,.081,.086,13.34)
  potted(api,72.97,-5.59,2.18,72)
  coffeeIsland(api,helpers)
  // Pastry case, slate labels, and a pair of burr grinders.
  b('Teak',87.54,1.022,-2.684,.68,.048,1.793)
  for(const t of pair){
    b('Glass',87.54,1.245,-2.684+t*.883,.68,.414,.009)
    b('Glass',87.54+t*.331,1.245,-2.684,.009,.414,1.77)
    for(const s of pair)b('Brass',87.54+t*.33,1.245,-2.684+s*.884,.014,.434,.014)
    b('Brass',87.54+t*.331,1.457,-2.684,.018,.016,1.792)
  }
  b('Glass',87.54,1.46,-2.684,.68,.014,1.788)
  pastries(api,helpers)
  for(const z of [-3.07,-2.734]){
    c('Coal',90.38,1.193,z,.103,.124,.387)
    b('Coal',90.25,1.304,z,.17,.105,.123)
    c('Teak',90.38,1.503,z,.139,.073,.235)
    c('Rim',90.38,1.632,z,.141,.141,.026)
  }
  for(const z of [-2.21,-1.89,-1.67,-1.42])for(let j=0;j<3;j++)
    c('Milk',90.43,1.603+j*.057,z,.039,.051,.09)
  for(const z of [2.14,2.31,2.48])for(let j=0;j<8;j++)
    c('Paper',87.47,1.072+j*.018,z,.049,.036,.144)
  // Glass silhouettes come from turns of the same shoulders and punt.
  const turn=(pts,n=14)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n)
  const stock=[
    [.042,.205,.312,'Bottle','Brass','Paper',.013],
    [.051,.134,.209,'Cognac','Walnut','InkBlue',.021],
    [.039,.162,.301,'Olive','Binder','Parchment',.013],
    [.045,.143,.252,'Smoke','InkBlue','Blush',.016],
    [.038,.208,.343,'Espresso','Copper','Sand',.014],
    [.056,.105,.191,'Blush','Brass','Binder',.018],
    [.044,.18,.278,'Amber','Graphite','Marigold',.018],
    [.039,.142,.226,'Porcelain','Rim','Blue',.019],
  ].map(([r,body,h,glass,cap,paper,neck],i)=>{
    const roundShoulder=i%2===0?.047:.025,top=body+roundShoulder
    const vessel=turn([[.001,.008],[r-.01,0],[r-.003,.002],[r,.01],[r,body-.013],
      [r*.967,body],[r*.753,body+roundShoulder*.48],[neck*1.16,top-.006],
      [neck,top+.003],[neck,h-.019],[neck*1.15,h-.016],[neck*1.15,h-.011]])
    const height=body*(.359+i%3*.103)
    const label=new T.CylinderGeometry(r+.001,r+.001,height,11,1,true,-1.23,2.46)
    const stripe=new T.CylinderGeometry(r+.0016,r+.0016,.006,8,1,true,-.755,1.51)
    return (x,y,z,t,s=1)=>{
      const put=(m,g,h)=>mesh('sh'+m,g,x,Y+y+h*s,z,0,t,0,s,s,s)
      put(glass,vessel,0)
      c(cap,x,y+(h-.004)*s,z,neck*1.19*s,neck*1.22*s,.018*s)
      if(i%3===0)c('Brass',x,y+(h-.036)*s,z,neck*1.07*s,neck*1.07*s,.008*s)
      put(paper,label,body*.53)
      put(i===0||i===2?'Binder':'Brass',stripe,body*.53+height*.17)
    }
  })
  const crystal=[
    turn([[.001,0],[.031,0],[.037,.003],[.038,.009],[.041,.101],[.039,.101],[.035,.013],[.001,.013]]),
    turn([[.001,0],[.038,0],[.038,.003],[.005,.009],[.003,.08],[.008,.091],
      [.036,.102],[.046,.121],[.045,.162],[.035,.189],[.033,.189],[.042,.154],[.043,.12],[.032,.107],[.001,.096]]),
    turn([[.001,0],[.031,0],[.031,.003],[.004,.008],[.003,.101],[.048,.153],[.045,.153],[.001,.106]]),
    turn([[.001,0],[.038,.002],[.044,.019],[.046,.141],[.039,.166],[.022,.19],[.022,.242],[.029,.271],[.026,.271],[.018,.224],[.018,.188],[.042,.141],[.041,.019],[.001,.019]]),
  ]
  const glint=crystal.map((_,k)=>new T.TorusGeometry([.04,.034,.047,.027][k],.0017,4,16).rotateX(pi/2))
  function stem(x,y,z,k){
    mesh('shCrystal',crystal[k],x,Y+y,z)
    mesh('shNickel',glint[k],x,Y+y+[.101,.189,.153,.271][k],z)
  }
  const pick=t=>Math.sin(t*5.17)*.5+.5
  // Adjacent shelves carry families of labels, interrupted by the glasses,
  // decanters and ceramic pieces required at the café.
  const shelves=[
    [[-1.641,'1211'],[-.907,'SSSSS'],[.455,'035'],[1.203,'0110']],
    [[-1.542,'44332'],[-.446,'55'],[.209,'TTTT'],[1.128,'7123']],
    [[-1.327,'010'],[-.498,'67'],[.171,'DSS'],[.967,'4411']],
    [[-1.626,'777'],[-.832,'DDD'],[-.181,'1115'],[.871,'SSSSSS']],
    [[-1.533,'22166'],[-.638,'WWW'],[.116,'00'],[.734,'60553']],
    [[-1.398,'DT'],[-.863,'111'],[.396,'WWW'],[1.014,'427']],
  ]
  function arrange(x,y,row){
    let n=0
    for(const [u,code] of shelves[row]){
      for(let j=0;j<code.length;j++){
        const key=code[j],kind='TSWD'.indexOf(key)
        const t=n++ + row*4,X=x+u+j*.125+.009*pick(t),z=6.43+pick(t+4)*.094
        if(kind>=0)stem(X,y,z,kind)
        else stock[+key](X,y,z,pi-.55+pick(t+1)*.497,.937+.151*pick(t+2))
      }
    }
  }
  // Blackened metal and brass backbar in the blind arcade.
  for(const x of [84.785,93.905]){
    b('Teak',x,.498,6.448,4.59,.857,.593)
    b('Stone',x,.941,6.428,4.65,.044,.68)
    for(let i=-3;i<=3;i++){
      b('Oak',x+i*.643,.511,6.131,.634,.794,.036)
      b('Brass',x+i*.643,.773,6.103,.173,.021,.027)
    }
    for(const u of [-1.82,0,1.82])b('Iron',x+u,1.861,6.61,.029,1.796,.032)
    for(const [shelf,y] of [1.363,1.938,2.443].entries()){
      b('Iron',x,y,6.484,3.94,.036,.292)
      b('Light',x,y-.024,6.398,3.82,.015,.03)
      arrange(x,y+.018,shelf+(x>90?3:0))
    }
  }
  for(const z of [-2.26,-1.48]){
    b('Coal',90.4,1.052,z,.55,.115,.68)
    b('Steel',90.57,1.29,z,.207,.43,.664)
    b('Coal',90.34,1.472,z,.579,.129,.688)
    b('Nickel',90.31,1.543,z,.666,.024,.705)
    for(const d of pair){
      c('Nickel',90.16,1.376,z+d*.133,.058,.045,.07)
      b('Coal',90.058,1.375,z+d*.133,.192,.026,.026)
      coffee(90.161,z+d*.133,1.111)
    }
  }
  for(const z of [-1.67,2.947]){
    b('Iron',87.67,1.006,z,.403,.018,.587)
    c('Nickel',87.965,1.137,z,.021,.021,.291)
    for(let i=0;i<10;i++){
      const a=i*pi/10,v=a+pi/10
      l('Nickel',87.799+.166*Math.cos(a),1.28+.17*Math.sin(a),z,87.799+.166*Math.cos(v),1.28+.17*Math.sin(v),z,.03)
    }
  }
  // One carafe, an empty tumbler and a clipping of fresh olive, set out
  // on a small silver-edged tray where the oak counter bends.
  const tray=turn([[.001,0],[.228,.002],[.241,.006],[.246,.024],[.243,.024],[.233,.009],[.001,.009]],28)
  mesh('shBrass',tray,86.345,Y+1.104,2.095)
  c('Walnut',86.345,1.115,2.095,.233,.232,.009)
  stem(86.378,1.12,2.009,3)
  stem(86.234,1.12,2.036,0)
  const bud=turn([[.001,0],[.044,0],[.066,.031],[.071,.064],[.054,.09],[.025,.115],[.026,.144],[.019,.146],[.018,.116]],24)
  mesh('shPorcelain',bud,86.356,Y+1.12,2.191)
  for(let i=0;i<4;i++){
    const u=.083*Math.cos(2.41*i),v=.078*Math.sin(2.41*i),h=1.47+.072*Math.cos(1.66*i)
    l('Olive',86.356,1.242,2.191,86.356+u,h,2.191+v,.0037)
    for(let j=0;j<5;j++){
      const a=i*2.13+j*2.41,k=.30+j*.175
      leaf('sh'+(j%2?'Leaf':'Jade'),86.356+k*u,Y+1.242+k*(h-1.242),2.191+k*v,.084*Math.cos(a),.033,.084*Math.sin(a),.031,.023)
    }
  }
  for(const [x,z,h] of [[90.51,1.66,1.003],[90.74,2.186,1.003]]){
    for(let k=0;k<3;k++)stock[(k+(z>2?3:0))%stock.length](x,h,z+k*.122,-pi*.46+.092*k)
  }
  for(const z of [-4.55,4.55]) {
    const s=Math.sign(z)
    sofa(81.91,z,s>0?-1:1,'Linen')
    c('Teak',81.91,.174,z-s*1.17,.215,.262,.348)
    c('Stone',81.91,.369,z-s*1.17,.565,.56,.043)
    coffee(81.77,z-s*1.42,.391)
    potted(api,83.74,z+s*.63,1.96,s>0?71:64)
  }
  plant(96.96,-4.83,1.92)
  api.placement(null)
}
