import * as T from 'three'

// All dimensions here are metres, in the local frame of a piece of furniture.
// The upholstery is a welded six-patch surface. The hollow of the seat, rolls
// of filling and the cord along the edge use the same deformed pattern.
const {sin,cos,abs,PI}=Math, pair=[-1,1], floor=10.37, rugTop=.029
const vec=(...a)=>new T.Vector3(...a)
function geometry(positions,index){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}
function padded(size,radius,panel,seed,level){
  const n=size.map((w,k)=>level===2? (k===panel?8:w>.62?20:14) : level===1?(k===panel?6:12): (k===panel?4:6))
  const half=size.map(w=>w*.5), r=Math.min(...half,radius)
  const pos=[],idx=[],cache=new Map(),u=(panel+1)%3,v=(panel+2)%3
  function vertex(I){
    const key=I[0]+I[1]*64+I[2]*4096
    if(cache.has(key))return cache.get(key)
    const s=I.map((i,k)=>sin(PI*(i/n[k]-.5)))
    const core=s.map((p,k)=>T.MathUtils.clamp(p*half[k],r-half[k],half[k]-r))
    const q=s.map((p,k)=>p*half[k]-core[k])
    const len=Math.hypot(...q), a=s[u], b=s[v]
    const depth=half[panel], front=s[panel]
    const puff=(1-a*a)*(1-b*b), edge=Math.max(abs(a),abs(b))
    const pleat=sin(27*a+seed+3*b)*sin(b*17+seed-a*1.3)
    const fold=(.0018+.0027*abs(a*b))*pleat*edge**3
    const dart=.0065*Math.exp(-((abs(a)-.78)**2)*29-((abs(b)-.85)**2)*36)
    const shell=r+fold-dart
    const p=core.map((val,k)=>val+q[k]*shell/len)
    // A shallow depression in the middle, with the filling collecting at the welt.
    const rise=panel===1?.115:.275
    p[panel]+=front*depth*puff*(rise+.031*sin(seed+6*a-3*b))
    if(panel===1&&front>0)p[panel]-=front*.026*Math.exp(-5*(a*a+b*b))
    if(panel===2){
      p[2]+=.011*puff*sin(3.5*a-1.2*b+seed)
      p[1]-=.012*(1-a*a)*(1-b*b)
    }
    const j=pos.length/3
    pos.push(...p); cache.set(key,j)
    return j
  }
  for(let k=0;k<3;k++)for(const s of pair){
    const m=(k+1)%3,t=(k+2)%3
    const get=(a,b)=>{
      const I=[0,0,0]; I[k]=s===1?n[k]:0; I[m]=a; I[t]=b
      return vertex(I)
    }
    for(let j=0;j<n[t];j++)for(let i=0;i<n[m];i++){
      const a=get(i,j),b=get(i+1,j),c=get(i+1,j+1),d=get(i,j+1)
      if(s===1)idx.push(a,b,d,d,b,c)
      else idx.push(a,d,b,d,c,b)
    }
  }
  const border=[]
  if(level){
    for(let j=0;j<4;j++){
      const axis=j%2===0?u:v, length=n[axis]
      for(let i=0;i<length;i++){
        const p=[0,0,0]
        p[panel]=n[panel]
        p[u]=[i,n[u],n[u]-i,0][j]
        p[v]=[0,i,n[v],n[v]-i][j]
        const off=vertex(p)*3
        const pt=vec().fromArray(pos,off)
        pt.setComponent(panel,pt.getComponent(panel)+.0019)
        border.push(pt)
      }
    }
  }
  return {body:geometry(pos,idx),border}
}
function cord(points,r,segments,loop=false){
  return new T.TubeGeometry(new T.CatmullRomCurve3(points,loop),segments,r,5,loop)
}
// The back of the chair is a continuous padded horseshoe. Its two ends follow
// the lower arm height while the middle curves upward to support the shoulders.
function shell(hi){
  const pos=[],index=[],lip=[],hem=[]
  const count=hi?60:24,steps=hi?16:10
  const sp=(p)=>Math.sign(p)*Math.pow(abs(p),.56)
  for(let i=0;i<=count;i++){
    const a=(i/count-.5)*4.33, x=.418*sin(a),z=-.381*cos(a)-.013
    const h=.652+.173*Math.max(0,cos(a))**2
    const y=.501+.021*cos(a),r=.068
    const f=Math.min(i,count-i), end=f===0?.66:f===1?.92:1
    for(let j=0;j<steps;j++){
      const t=2*PI*j/steps,v=sp(sin(t)),k=r*sp(cos(t))*end+.013*v
      const p=[x+k*sin(a),(y+h)/2+(h-y)*.5*v*end,z-k*cos(a)]
      pos.push(...p)
      if(j===Math.round(.155*steps))lip.push(vec(...p))
      if(j===Math.round(.86*steps))hem.push(vec(...p))
      const q=i*steps+j,u=i*steps+(j+1)%steps
      if(i<count)index.push(q,u,q+steps,u,u+steps,q+steps)
    }
  }
  const last=steps*count
  for(let j=1;j<steps-1;j++)index.push(0,j+1,j,last,last+j,last+j+1)
  return {body:geometry(pos,index),lip,hem}
}
export function lounge(api) {
  const {mesh,mat,box,cyl,beam,round,ball,leaf}=api
  for(const [name,color,rough=.92,metal=0,emission=0] of [
    ['Graphite',0x454447],['Slate',0x605f61],['Parchment',0xe4ddcb],
    ['Marigold',0xc89a5d],['Rose',0xb57257],['Sand',0xcab99c],
    ['Thread',0x9c8c79],['Espresso',0x332920],['InkBlue',0x253749],
    ['Biscuit',0xc2aa91],['Binder',0x982f23],['Coffee',0x372013,.35],
    ['LampGlass',0xffebc4,.39,0,1.21],['Copper',0xb77d45,.28,.68],
    ['ClayPot',0x8e8277,.81],['Ivory',0xf6f0df,.27],['Bronzed',0x342c28,.35,.43],
  ])mat('sh'+name,color,rough,metal,emission)
  // Explicit local frames keep feet and upholstery together as chairs turn.
  const frame=(x,z,yaw=0)=>{
    const m=new T.Matrix4().makeRotationY(yaw)
    m.setPosition(x,floor,z)
    const pt=(u,y,v)=>[x+u*cos(yaw)+v*sin(yaw),floor+y,z+v*cos(yaw)-u*sin(yaw)]
    const put=(name,g,u=0,y=0,v=0,pitch=0,roll=0)=>{
      const transform=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,0,roll,'YXZ'))
      transform.setPosition(u,y,v)
      mesh('sh'+name,g.applyMatrix4(transform.premultiply(m)))
    }
    function pad(name,u,y,v,w,h,d,r,panel,pitch,roll,level,piping){
      const {body,border}=padded([w,h,d],r,panel,x+u*2+v,level)
      put(name,body,u,y,v,pitch,roll)
      if(level&&piping)put(piping,cord(border,.0048,level===2?76:44,true),u,y,v,pitch,roll)
    }
    return {pt,put,pad,
      line:(name,u,y,v,a,b,c,w,d=w)=>beam('sh'+name,...pt(u,y,v),...pt(a,b,c),w,d),
      rect:(name,u,y,v,w,h,d)=>box('sh'+name,...pt(u,y,v),w,h,d,0,yaw),
      soft:(name,u,y,v,w,h,d,r,pitch=0)=>round('sh'+name,...pt(u,y,v),w,h,d,r,pitch,yaw),
      pole:(name,u,y,v,r,R,h)=>cyl('sh'+name,...pt(u,y,v),r,R,h)
    }
  }
  // A folded throw rides up the outside of one sofa arm and turns down on
  // the other side. The roll over the arm compresses the longitudinal folds.
  function throwOverArm(f,edge){
    const path=new T.CatmullRomCurve3([
      vec(-.081,.237,0),vec(-.054,.402,0),vec(-.039,.593,0),vec(-.034,.672,0),
      vec(-.009,.732,0),vec(.062,.758,0),vec(.139,.756,0),vec(.201,.742,0),
      vec(.226,.687,0),vec(.232,.592,0),vec(.254,.503,0),vec(.331,.493,0)
    ])
    const surface=(u,v)=>{
      const p=path.getPointAt(u), a=path.getTangentAt(u)
      const t=2*PI*(3.37*v+.115*sin(u*5.1)+.035*cos(13*v+u))
      const loft=(.019*cos(t)+.008*sin(t*2.1))*(.49+.48*a.y*a.y)
      const hem=(1-u)**9
      return vec(edge+p.x-a.y*loft,p.y+a.x*loft+hem*(.018*sin(9*v)+.009*cos(15*v)),
        .103+.351*v-.047*hem+.019*sin(9*u+v*3))
    }
    const stride=41,points=[],indices=[]
    for(let j=0;j<=44;j++)for(let i=0;i<stride;i++){
      points.push(...surface(j/44,i/40).toArray())
      const a=j*stride+i
      if(j<44&&i<40)indices.push(a,a+1,a+stride,a+stride,a+1,a+stride+1)
    }
    f.put('Parchment',geometry(points,indices))
    for(const v of [0,.017,.98,1]){
      const rim=Array.from({length:45},(_,j)=>surface(j/44,v))
      f.put(v===0||v===1?'Sand':'Thread',cord(rim,.0032,72))
    }
    for(const u of [.026,.038,.065]){
      const row=Array.from({length:41},(_,i)=>surface(u,i/40))
      f.put('Thread',cord(row,.0035,66))
    }
    for(let j=0;j<=39;j++){
      const p=surface(0,j/39)
      f.put('Parchment',cord([p,p.clone().add(vec(-.002,-.021,.002)),
        p.clone().add(vec(-.009,-.047-.008*cos(6*j),.005*sin(8*j)))],.0038,5))
    }
  }
  function settee(x,z,flip,fabric,level,key){
    const f=frame(x,z,flip<0?0:PI)
    const {soft,pad,rect,line}=f, w=key%3===2?2.45:2.84
    const cordColor=fabric==='Graphite'?'Espresso':fabric==='Linen'?'Thread':'Wool'
    for(const s of pair)for(const d of pair){
      line('Teak',s*(w/2-.14),rugTop,.389*d,s*(w/2-.165),.191,.359*d,.06)
      rect('Brass',s*(w/2-.14),.041,.389*d,.061,.016,.061)
    }
    rect('Teak',0,.169,0,w-.08,.054,.911)
    soft(fabric,0,.249,0,w,.145,1.014,.048)
    soft(fabric,0,.509,-.419,w,.647,.178,.065,-.066)
    for(const s of pair){
      soft(fabric,s*(w*.5-.096),.453,.024,.194,.545,.958,.073)
      if(level){
        const u=s*(w*.5-.096)
        f.put(cordColor,cord([vec(u,.712,-.387),vec(u,.705,.434),vec(u,.641,.503),vec(u,.24,.503)],.0045,34))
      }
    }
    const n=key%3===1?2:3, pitch=(w-.379)/n
    for(let j=0;j<n;j++){
      const u=(j-(n-1)*.5)*pitch
      pad(fabric,u,.39,.107,pitch-.009,.166,.827,.063,1,-.013,0,level,cordColor)
      pad(fabric,u,.669,-.206,pitch-.002,.531,.245,.092,2,-.194+.022*sin(3*j),.014*cos(j*2),level,cordColor)
    }
    for(const s of pair){
      const u=(w/2-.452)*s
      const accent=s<0?'Parchment':key%2?'Sand':'Rose'
      pad(accent,u,.677,.051,.464,.462,.171,.079,2,-.33,.166*s,level,s<0?'Thread':'Wool')
    }
    if(level){
      pad('Blue',w*.5-.671,.602,.19,.564,.267,.153,.068,2,-.241,-.065,level,'Graphite')
    }
    if(level===2)throwOverArm(f,-w*.5)
  }
  function chair(x,z,yaw,kind,level){
    const f=frame(x,z,yaw),{put,pad,line,pole,soft}=f
    const pale=kind===0, m=pale?'Pearl':kind===1?'Leather':'Linen'
    const trim=kind===1?'Tobacco':'Thread', timber=kind===2?'Ash':'Bronzed'
    // Lacquered steel sled and woven wool shell, or a low leather sling on an oak frame.
    if(pale){
      const {body,lip,hem}=shell(level>0)
      put(m,body)
      if(level){
        put('Thread',cord(lip,.0037,70))
        put('Thread',cord(hem,.0037,70))
      }
      for(const s of pair){
        for(const d of pair){
          const u=d>0?.377:.296
          line(timber,s*u,rugTop,.231*d,s*u,d>0?.588:.681,.231*d,.025)
          pole('Brass',s*u,.046,.231*d,.016,.016,.031)
        }
        line(timber,.377*s,.225,.231,.296*s,.225,-.231,.025)
        line(timber,.377*s,.222,.231,0,.222,-.232,.022)
      }
      line(timber,.297,.223,-.231,-.297,.223,-.231,.027)
      pad('Linen',0,.266,.035,.79,.082,.734,.041,1,-.035,0,level,'Thread')
      pad(m,0,.371,.057,.821,.153,.731,.075,1,-.041,0,level,trim)
    }else{
      const open=kind===1
      for(const s of pair){
        for(const d of pair)line(timber,.349*s,rugTop,.313*d,.326*s,.244,.267*d,.043,.041)
        line(timber,.324*s,.222,.353,.324*s,.222,-.375,.035,.059)
        line(timber,.336*s,.211,-.291,.336*s,.757,-.43,.034,.044)
        if(!open){
          line('Ash',.371*s,.081,.298,.371*s,.604,.241,.042,.048)
          soft('Ash',.371*s,.612,-.042,.073,.046,.774,.017,.051)
          pole('Brass',.37*s,.638,-.37,.015,.015,.009)
        }
      }
      for(const d of pair)line(timber,-.343,.218,d*.286,.343,.218,d*.286,.039)
      line(timber,-.35,.696,-.413,.35,.696,-.413,.041)
      pad(m,0,.329,.057,.758,.202,.718,.095,1,-.087,.001,level,trim)
      pad(m,0,.584,-.285,.748,.492,.166,.074,2,-.242,-.008,level,trim)
      if(level&&open){
        // Shallow welt around the perimeter of the side facing the aisle.
        soft('Tobacco',0,.298,.036,.756,.132,.724,.064,-.061)
      }
    }
  }
  function vessel(m,x,y,z,profile,steps=28){
    const g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),steps)
    mesh('sh'+m,g,x,floor+y,z)
  }
  function sideTable(x,z,level){
    const n=level?32:14
    vessel('Oak',x,.029,z,[[0,0],[.166,0],[.18,.016],[.171,.034],[.108,.332],[.126,.392],[.28,.411],[.295,.434],[.29,.465],[0,.465]],n)
    vessel('Brass',x,.494,z,[[0,0],[.134,0],[.142,.013],[.135,.028],[.026,.037],[.017,.233],[.058,.255],[.06,.263],[0,.27]],n)
    vessel('LampGlass',x,.742,z,[[0,0],[.174,.02],[.174,.028],[0,.049]],n)
    vessel('Brass',x,.763,z,[[.18,.002],[.179,.047],[.17,.084],[.143,.125],[.088,.156],[.057,.164],[0,.165]],n)
  }
  function tea(x,z,h,level){
    const n=level?28:12
    vessel('Ivory',x,h,z,[[.001,0],[.05,0],[.092,.012],[.098,.02],[.091,.021],[.052,.011],[.001,.011]],n)
    vessel('Ivory',x,h+.011,z,[[.001,0],[.033,0],[.037,.016],[.048,.029],[.055,.075],[.05,.076],[.047,.058],[.001,.058]],n)
    cyl('shCoffee',x,floor+h+.079,z,.049,.049,.003)
    if(level){
      const f=frame(x,z,.369)
      f.put('Ivory',cord([vec(.042,.07,0),vec(.073,.071,0),vec(.074,.053,0),vec(.042,.032,0)],.006,14),0,h)
      f.put('Barley',cord(Array.from({length:29},(_,j)=>{
        const a=j*.57,r=.00115*j
        return vec(r*sin(a),.081,r*cos(a))
      }),.002,42),0,h)
    }
  }
  function library(x,z,h,angle,level){
    for(let j=0;j<3;j++){
      const f=frame(x+.022*j,z-.007*j,angle+.169*j),w=.375-j*.038,d=.272-j*.018
      const cover=['InkBlue','Biscuit','Binder'][j],t=.036-j*.004
      for(const dy of [.002,t-.002])f.rect(cover,0,h+dy,0,w,.004,d)
      f.rect('Paper',0,h+t/2,-.002,w-.008,t-.008,d-.015)
      f.rect(cover,0,h+t/2,d/2-.005,w,t,.009)
      if(level){
        for(let k=-1;k<=1;k+=2)f.rect('Copper',k*w*.397,h+t/2,d/2,.003,t*.86,.002)
        f.rect('Paper',0,h+t/2,d/2,.116,.004,.002)
      }
      h+=t
    }
    const f=frame(x+.044,z-.014,angle+.338)
    f.rect('Paper',.043,h+.001,-.007,.122,.002,.159)
    f.rect('Terra',.043,h+.003,-.007,.111,.002,.149)
    for(let j=-2;j<=2;j++)f.rect('Barley',.043+j*.017,h+.005,-.007,.009,.002,.115-.017*abs(j))
  }
  function vase(x,z,h,level){
    vessel('ClayPot',x,h,z,[[.001,0],[.092,0],[.103,.009],[.111,.125],[.096,.182],[.045,.218],[.04,.267],[.029,.267],[.028,.21]],level?32:12)
    vessel('Ivory',x,h+.025,z,[[.095,0],[.103,.001],[.108,.035],[.106,.037]],level?32:12)
    for(let j=0;j<(level?13:5);j++){
      const a=2.4*j+x, u=.166*cos(a),v=.166*sin(a),H=h+.445+.085*cos(j*3.7)
      const name=j%2?'shJade':'shLeaf'
      beam(name,x,floor+h+.234,z,x+u,floor+H,z+v,.004)
      for(const t of pair)leaf(name,x+u*.56,floor+(H+h+.19)*.5,z+v*.56,u*.47+t*v*.34,.055,v*.47-t*u*.34,.044,.037)
      if(j%3!==0){
        const color=j%2?'shParchment':'shMarigold'
        ball(color,x+u,floor+H,z+v,.062,.048,.061)
        if(level)for(let i=0;i<5;i++)ball('shPaper',x+u+.03*cos(i*1.256),floor+H-.01,z+v+.03*sin(i*1.256),.037,.035,.038)
      }
    }
  }
  function coffeeTable(x,z,r,h,finish,level){
    const n=level?56:20
    vessel(finish,x,h-.055,z,[[.002,0],[r-.024,0],[r-.005,.011],[r,.018],[r,.043],[r-.003,.051],[r-.013,.055],[.002,.055]],n)
    for(let j=0;j<3;j++){
      const a=j*2.094+.421, f=frame(x+.57*r*sin(a),z+.57*r*cos(a),a)
      f.soft(finish==='Stone'?'Oak':'Teak',0,(h-.055+rugTop)/2,0,.223,h-.055-rugTop,.068,.019)
      f.rect('Bronzed',0,h-.07,0,.211,.028,.088)
    }
  }
  function carpet(x,z,level,key){
    const {rect}=frame(x,z)
    const col=key%3===1?'Thread':'Sand'
    rect(col,0,.018,0,5.96,.022,4.51)
    for(const s of pair){
      for(const [pos,w,m] of [[.021,.017,'Wool'],[.052,.008,'Paper'],[.118,.025,'Rug'],[.148,.008,'Wool'],[.173,.006,'Paper']]){
        rect(m,0,.0298,s*(2.255-pos),5.96-pos*2,.0016,w)
        rect(m,s*(2.98-pos),.0298,0,w,.0016,4.51-pos*2)
      }
      if(level){
        for(let j=0;j<136;j++){
          rect(j%3?'Biscuit':'Rug',s*3.004,.019,-2.221+j*.0328,.065+.017*sin(j*3.14+x),.009,.013)
        }
        for(let k=-23;k<=23;k++){
          const u=.117*k
          // Flatwoven chevrons sewn into the narrow border.
          for(const d of pair)beam('shThread',x+u,floor+.0304,z+s*1.996,x+u+d*.051,floor+.0304,z+s*2.054,.009,.002)
        }
      }
    }
  }
  function cluster(x,z,flip,m){
    const key=Math.round((abs(x)-11.6)/9.6),level=abs(x+73.8)<.4?2:(x< -65?1:0)
    const fabric=x< -65?m:key%3===2?'Slate':m
    carpet(x,z,level,key)
    settee(x,z+flip*1.541,flip,fabric,level,key)
    for(const s of pair){
      const kind=level===2?(s<0?0:1):(key+(s<0?2:0))%3
      chair(x+s*2.151,z-flip*(.134+.15*sin(x*s)),-s*(PI*.5-flip*.263+.15*cos(x*s)),kind,level)
    }
    sideTable(x+(key%3===1?1:-1)*1.937,z+flip*1.53,level)
    const twin=key%2===1
    if(twin){
      coffeeTable(x+.293,z-.149,.637,.445,'Stone',level)
      coffeeTable(x-.533,z+.268,.424,.351,'Stone',level)
      tea(x+.583,z+.095,.445,level)
      library(x-.63,z+.31,.351,-.167,level)
      vase(x+.301,z-.244,.445,level)
      vessel('Brass',x+.084,.445,z+.171,[[0,0],[.078,0],[.081,.029],[.069,.049],[0,.049]],24)
      ball('shLampGlass',x+.084,floor+.601,z+.171,.241,.241,.241)
    }else{
      coffeeTable(x,z,.751,.406,'Ash',level)
      tea(x-.439,z+.173,.406,level)
      library(x+.272,z+.115,.406,.238,level)
      vase(x-.032,z-.223,.406,level)
    }
  }
  return {cluster}
}
