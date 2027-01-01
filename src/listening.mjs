import * as T from 'three'

// A silent listening cabinet, drawn in metres. The local floor is at zero
// and the room faces the positive Z side of the cabinet.
export function listening(api,x,z,yaw=0){
  const pi=Math.PI, both=[-1,1], top=.618
  for(const [name,color,rough=.5,metal=0,glow=0] of [
    ['OakQuarter',0xb77e4d,.42],['OakEnd',0x95633e,.51],['OakHoney',0xd7ad79,.46],
    ['OakShadow',0x432b22,.73],['OakBurl',0x8c4828,.38],['OakIndigo',0x283d49],
    ['OakVermilion',0xbb4826],['OakOchre',0xe3a144],['OakBone',0xf6e5bd],
    ['Vinyl',0x131216,.22,.16],['VinylSheen',0x302e37,.27,.21],
    ['Rubber',0x1b1a18,.72],['Cone',0x3c3835,.76],['Baffle',0x24211e,.45],
    ['SteelAmp',0xd3cabb,.34,.72],['BrassKnob',0xb5955e,.24,.73],
    ['BrassDark',0x81603b,.34,.61],['Meter',0xffc174,.38,0,.68],
    ['Diode',0xf16f35,.37,0,1.3],['Enamel',0x254743,.25,.22],
  ])api.mat('sh'+name,color,rough,metal,glow)
  const vec=(...q)=>new T.Vector3(...q)
  const pose=(a,b,c,rx=0,ry=0,rz=0)=>new T.Matrix4()
    .makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(a,b,c)
  // Nested frames allow a sleeve to lean, or a speaker to toe in, without
  // disconnecting its inlays, drivers and hardware from the backing board.
  function frame(M){
    const p=(u,h,v)=>vec(u,h,v).applyMatrix4(M).toArray()
    const rot=(rx=0,ry=0,rz=0)=>new T.Euler()
      .setFromRotationMatrix(M.clone().multiply(pose(0,0,0,rx,ry,rz)),'YXZ').toArray().slice(0,3)
    const shape=(m,g,u=0,h=0,v=0,...r)=>api.mesh('sh'+m,g,...p(u,h,v),...rot(...r))
    return {
      at:(...args)=>frame(M.clone().multiply(pose(...args))),
      box:(m,u,h,v,w,H,d,...r)=>api.box('sh'+m,...p(u,h,v),w,H,d,...rot(...r)),
      soft:(m,u,h,v,w,H,d,R,...r)=>api.round('sh'+m,...p(u,h,v),w,H,d,R,...rot(...r)),
      drum:(m,u,h,v,a,b,d,...r)=>api.cyl('sh'+m,...p(u,h,v),a,b,d,...rot(...r)),
      disc:(m,u,h,v,a,d)=>api.cyl('sh'+m,...p(u,h,v),a,a,d,...rot(pi/2)),
      shape,
      lathe:(m,u,h,v,profile,n=32,pitch=0)=>{
        // Driver profiles run out from the axis. Wind towards the hub
        // so the cones and the rolled surrounds face the listener.
        const path=pitch&&profile[0][0]<profile.at(-1)[0]?[...profile].reverse():profile
        shape(m,new T.LatheGeometry(path.map(([r,y])=>new T.Vector2(r,y)),n),u,h,v,pitch)
      },
      wire:(m,points,radius,n=12,radial=6)=>shape(m,new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map(a=>vec(...a))),n,radius,radial,false))
    }
  }
  const base=frame(pose(x,10.378,z,0,yaw))
  const {soft,box,drum}=base

  // Mortised oak case with a recessed toe, splayed legs and brass ferrules.
  for(const s of both)for(const d of both){
    const dx=s*.903,dz=d*.164
    drum('BrassDark',dx,.013,dz,.017,.016,.026)
    drum('OakEnd',dx-.008*s,.096,dz-.006*d,.026,.017,.155,-d*.074,0,s*.103)
    drum('Brass',dx-.016*s,.166,dz-.012*d,.028,.028,.012)
  }
  soft('OakEnd',0,.176,0,1.936,.037,.408,.006)
  for(const h of [.209,.603])soft('OakQuarter',0,h,0,2.1,.03,.51,.006)
  box('OakShadow',0,.406,-.238,2.054,.364,.019)
  for(const u of [-1.035,-.532,-.052,.554,1.035]){
    soft('OakQuarter',u,.406,-.007,.026,.364,.484,.003)
    box('OakHoney',u,.406,.235,.021,.362,.002)
  }
  for(const h of [.207,.601])box('OakHoney',0,h,.255,2.083,.004,.001)
  // A tambour door, with a recessed finger pull, conceals the left bay.
  box('OakShadow',-.783,.405,.204,.473,.348,.029)
  for(let i=0;i<29;i++)soft(i%5===1?'OakEnd':'OakQuarter',-1.006+i*.0159,.406,.227,.0148,.353,.028,.005)
  soft('BrassKnob',-.584,.41,.247,.012,.102,.016,.004)
  const sleeves=['OakBone','OakIndigo','Paper','Terra','Teak','Milk','Blue','Olive','Coal','Clay']
  function records(start,count,lean){
    for(let i=0;i<count;i++){
      const w=.008,angle=lean*(1+.08*Math.sin(i*.7)), depth=.207+.012*Math.sin(3*i)
      const name=sleeves[(i*7+Math.floor(i/5))%sleeves.length]
      const a=base.at(start+i*w,.225,depth,0,0,angle)
      a.box(name,0,.158,-.16,w-.0006,.316,.32)
      a.box(i%2?'OakBone':'Coal',0,.255,0,w-.001,.036+.022*Math.sin(i),.0014)
      if(i%4===1)a.box('Brass',0,.042,0,.006,.008,.0014)
    }
  }
  records(-.514,18,-.006)
  records(-.349,14,-.013)
  records(-.213,11,-.154)
  records(.952,9,-.023)

  // Two face-out sleeves. All graphic elements are shallow veneer shapes.
  function sleeve(parent,variant){
    const a=parent
    a.box(variant?'OakBone':'OakIndigo',0,0,0,.315,.315,.008)
    if(variant){
      a.disc('OakVermilion',.037,.04,.0055,.089,.003)
      for(let i=0;i<6;i++){
        const r=.103-i*.013
        a.shape(i%2?'OakIndigo':'OakHoney',new T.RingGeometry(r-.011,r,28,1,0,pi),-.041,-.119,.008)
      }
      for(let j=0;j<3;j++)a.box('OakBurl',-.114+j*.011,.083,.006,.005,.082,.002)
    }else{
      a.disc('OakOchre',-.018,.018,.006,.114,.003)
      a.disc('OakVermilion',.028,-.017,.008,.082,.003)
      a.disc('OakIndigo',.051,-.038,.01,.051,.003)
      for(let i=0;i<7;i++)a.box('OakBone',-.082+.019*i,-.041-.009*i,.013,.117,.004,.002,0,0,.77)
    }
  }
  sleeve(base.at(.753,.383,.189,-.088),1)
  // Slim easel behind the currently displayed jacket.
  soft('OakEnd',.579,top+.013,-.118,.225,.026,.166,.004)
  for(const t of both){
    box('BrassDark',.579+t*.083,top+.104,-.153,.011,.195,.011,-.18)
    box('BrassKnob',.579+t*.083,top+.031,-.101,.012,.028,.01)
  }
  sleeve(base.at(.579,top+.18,-.137,-.182),0)

  // Dual analogue level meters behind a recessed champagne-aluminium face.
  const amp=base.at(.248,.224,.203)
  amp.soft('OakBurl',0,.099,-.174,.531,.17,.349,.008)
  for(const u of [-.19,.19])amp.drum('Rubber',u,.008,-.038,.029,.029,.016)
  amp.soft('SteelAmp',0,.099,.006,.5,.166,.012,.004)
  amp.box('Baffle',-.047,.132,.013,.324,.066,.005)
  for(const u of [-.15,-.038]){
    amp.box('Meter',u,.132,.016,.101,.051,.002)
    for(let i=-6;i<=6;i++){
      const a=i*.128
      amp.box(i>=5?'Terra':'OakIndigo',u+.051*Math.sin(a),.099+.051*Math.cos(a),.0175,.0014,i%3?.003:.006,.001,0,0,-a)
    }
    amp.box('Coal',u-.006,.127,.018,.0018,.039,.002,0,0,.31)
    amp.disc('Baffle',u,.11,.019,.005,.002)
  }
  for(let i=0;i<18;i++)amp.box('Brass',.024+i*.0047,.133,.016,.001,i%4?.009:.018,.001)
  for(const u of [-.159,-.098,-.037,.024,.09,.188]){
    const big=u>.17, h=big?.104:.057,r=big?.052:.018
    amp.disc('Rubber',u,h,.015,r+.003,.008)
    amp.lathe('SteelAmp',u,h,.017,[[r,0],[r,.022],[r-.002,.025],[0,.025]],24,pi/2)
    amp.box('Coal',u-.003,h+r*.657,.0426,.0018,r*.47,.0012,0,0,.23)
    if(big)for(let i=0;i<64;i++){
      const a=i*pi/32
      amp.box('Rim',u+r*Math.sin(a),h+r*Math.cos(a),.028,.0011,.0017,.018,0,0,-a)
    }
    if(big)for(let i=-12;i<=12;i++){
      const a=i*.195
      amp.box('Coal',u+.062*Math.sin(a),h+.062*Math.cos(a),.013,.001,i%3?.004:.007,.001,0,0,-a)
    }
  }
  amp.disc('Brass',-.221,.054,.017,.01,.01)
  amp.disc('Diode',-.23,.15,.013,.004,.003)
  for(let i=0;i<42;i++)amp.box('Baffle',(i-20.5)*.009,.184,-.184,.004,.002,.181)
  box('OakEnd',.249,.443,-.01,.578,.022,.465)
  for(let i=0;i<6;i++){
    const a=base.at(.296,.462+i*.015,.013,0,.045*Math.sin(i*11))
    a.box(sleeves[i],0,0,0,.341,.014,.318)
    a.box('Paper',0,0,.16,.315,.009,.003)
  }
  // Toe-in and short stands isolate the two cabinets from the turntable.
  for(const s of both){
    const a=base.at(.894*s,top,-.014,0,-s*.123)
    a.soft('Rubber',0,.012,0,.17,.024,.218,.004)
    a.soft('OakBurl',0,.211,0,.222,.382,.282,.012)
    a.soft('Baffle',0,.213,.143,.202,.359,.017,.008)
    a.lathe('Iron',0,.162,.15,[[.068,.004],[.077,.012],[.089,.012],[.093,.007],[.093,0]],40,pi/2)
    a.lathe('Rubber',0,.162,.15,[[.062,.009],[.066,.016],[.072,.02],[.078,.017],[.082,.01]],40,pi/2)
    a.lathe('Cone',0,.162,.15,[[.006,.003],[.031,.005],[.052,.011],[.066,.014]],40,pi/2)
    a.lathe('BrassKnob',0,.162,.155,[[0,.021],[.008,.019],[.022,.011],[.026,0]],28,pi/2)
    a.lathe('Iron',0,.308,.151,[[.009,.004],[.022,.005],[.044,.017],[.051,.014],[.055,.001]],28,pi/2)
    a.lathe('Brass',0,.308,.155,[[0,.013],[.009,.01],[.014,.002],[.015,0]],24,pi/2)
    for(let j=0;j<6;j++){
      const t=pi*j/3
      a.disc('Steel',.086*Math.sin(t),.162+.086*Math.cos(t),.163,.003,.002)
    }
    a.soft('BrassDark',0,.053,.153,.047,.014,.003,.001)
    a.box('Coal',0,.053,.155,.026,.002,.001)
  }

  // A 12-inch record with fine lead-out bands, and a balanced offset arm.
  const d=base.at(-.117,top,.016)
  for(const u of both)for(const v of both)d.drum('Rubber',u*.187,.013,v*.141,.021,.019,.026)
  d.soft('OakEnd',0,.052,0,.483,.058,.394,.008)
  d.soft('Baffle',0,.086,0,.477,.013,.389,.004)
  d.drum('Steel',-.048,.108,-.007,.157,.156,.031)
  for(let i=0;i<96;i++){
    const a=i*pi/48
    d.box('Iron',-.048+.1568*Math.sin(a),.108,-.007+.1568*Math.cos(a),.004,.011,.002,0,a)
  }
  d.drum('Rubber',-.048,.126,-.007,.155,.155,.006)
  d.drum('Vinyl',-.048,.131,-.007,.152,.152,.004)
  for(const r of [.064,.066,.076,.089,.092,.107,.128,.145,.148])
    d.shape('VinylSheen',new T.RingGeometry(r-.0008,r,52),-.048,.1335,-.007,-pi/2)
  d.drum('Terra',-.048,.134,-.007,.05,.05,.0014)
  d.drum('Paper',-.048,.135,-.007,.019,.019,.0013)
  d.drum('Nickel',-.048,.139,-.007,.0035,.0035,.012)
  d.drum('Steel',.164,.116,-.127,.032,.032,.048)
  d.drum('Iron',.164,.147,-.127,.021,.023,.016)
  d.drum('BrassKnob',.164,.162,-.127,.012,.012,.018)
  d.drum('Rim',.178,.156,-.158,.019,.019,.038,pi/2,-.4)
  d.wire('Nickel',[[.164,.157,-.127],[.145,.159,-.053],[.103,.159,.031],[.067,.156,.072]],.004,18)
  d.box('Iron',.061,.153,.077,.018,.009,.037,0,-.657)
  d.box('Terra',.056,.142,.084,.012,.011,.016,0,-.657)
  d.box('Nickel',.073,.158,.092,.029,.002,.003,0,-.657)
  d.drum('SteelAmp',-.196,.098,.15,.019,.019,.012)
  d.drum('Diode',-.161,.093,.15,.003,.003,.002)
  d.box('Iron',.208,.096,.028,.009,.01,.143)
  d.box('Steel',.208,.104,.033,.026,.011,.011)
  // The lamp has parallel tension arms, pivot screws, exposed cable and
  // an enamel shade with a turned lip and separate ivory reflector.
  const lamp=base.at(.273,top,-.136)
  lamp.lathe('Enamel',0,0,0,[[.005,0],[.09,0],[.095,.009],[.084,.019],[.026,.033],[.013,.037],[.013,.078]],36)
  lamp.drum('Brass',0,.063,0,.018,.018,.022)
  const hinge=[[0,.081,.001],[.122,.387,.007],[-.159,.581,.031]]
  for(const [u,h,v] of hinge){
    lamp.disc('Enamel',u,h,v,.03,.047)
    lamp.disc('BrassKnob',u,h,v+.029,.014,.013)
    lamp.box('Iron',u,h,v+.036,.021,.002,.001,0,0,.41)
  }
  for(const s of both){
    lamp.wire('BrassDark',[[-.013*s,.081,.002],[-.013*s+.122,.387,.007]],.0065,2,10)
    lamp.wire('BrassKnob',[[.122,.387+s*.013,.007],[-.159,.581+s*.013,.031]],.006,2,10)
  }
  lamp.wire('Cord',[[.005,.04,-.008],[.084,.204,-.02],[.153,.394,-.015],[.063,.457,-.016],[-.153,.61,.014],[-.19,.588,.022]],.0031,30)
  lamp.wire('BrassKnob',[[-.157,.581,.032],[-.216,.574,.052],[-.235,.544,.061]],.012,10,12)
  const shade=lamp.at(-.25,.515,.063,-.311,.202,-.37)
  shade.lathe('Enamel',0,0,0,[[.124,-.073],[.125,-.063],[.081,-.011],[.052,.018],[.029,.024],[.029,.062],[0,.064]],40)
  shade.lathe('Milk',0,0,0,[[.001,.011],[.05,.006],[.117,-.072]],36)
  shade.lathe('BrassKnob',0,0,0,[[.115,-.07],[.118,-.076],[.126,-.076],[.126,-.065]],36)
  shade.drum('Warm',0,-.052,0,.08,.085,.013)

  // Headphones rest on a bent stand, plugged into the amplifier below.
  const phones=base.at(.287,top,.101,0,-.326)
  phones.soft('OakEnd',0,.008,0,.188,.016,.118,.006)
  phones.drum('BrassDark',0,.129,-.038,.006,.008,.227)
  phones.soft('OakBurl',0,.233,-.004,.086,.021,.079,.008)
  const band=Array.from({length:31},(_,i)=>{
    const a=i*pi/30
    return [.096*Math.cos(a),.116+.134*Math.sin(a),0]
  })
  for(const s of both){
    phones.wire('Steel',band.map(([u,h])=>[u,h,s*.013]),.003,32)
    phones.drum('Leather',s*.064,.09,0,.044,.044,.026,0,0,pi/2)
    phones.drum('Rubber',s*.084,.09,0,.045,.045,.017,0,0,pi/2)
    phones.drum('OakBurl',s*.098,.09,0,.037,.04,.017,0,0,pi/2)
    phones.drum('BrassKnob',s*.108,.09,0,.019,.019,.004,0,0,pi/2)
    phones.wire('Iron',[[.098*s,.145,0],[.109*s,.119,0],[.109*s,.09,0]],.004,5)
  }
  for(let j=-2;j<=2;j++)phones.wire('Teak',band.slice(4,-4).map(([u,h])=>[u,h,j*.006]),.005,23)
  amp.disc('Coal',-.221,.054,.041,.006,.041)
  base.wire('Cord',[[.189,.696,.092],[.152,.631,.152],[.137,.623,.243],[.116,.609,.274],
    [.07,.481,.281],[.019,.299,.278],[.027,.278,.263]],.0026,40)
  // Sleeved record and a wooden anti-static brush on the unused side.
  for(let i=0;i<3;i++){
    const pack=base.at(-.563,top+.005+i*.01,0,0,.049*(i-1))
    pack.box(i%2?'OakVermilion':'Paper',0,0,0,.317,.009,.315)
    pack.box('OakIndigo',-.147,.005,0,.018,.002,.312)
  }
  base.drum('Vinyl',-.534,top+.032,0,.151,.151,.003)
  base.drum('OakOchre',-.534,top+.034,0,.049,.049,.002)
  base.drum('Paper',-.534,top+.035,0,.006,.006,.002)
  for(const r of [.06,.082,.099,.112,.131,.145])
    base.shape('VinylSheen',new T.RingGeometry(r-.0009,r,48),-.534,top+.034,0,-pi/2)
  const brush=base.at(-.551,top+.034,.091,0,-.27)
  brush.box('Coal',0,.007,0,.124,.014,.026)
  brush.soft('OakHoney',0,.021,0,.132,.015,.031,.005)
  brush.box('Brass',0,.029,0,.071,.001,.01)
}
