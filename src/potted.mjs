import * as T from 'three'

// Three offsets of Strelitzia, each opening in an alternating fan.
// Local design height is 1.85 m; taller specimens keep the same footprint.
export function potted(api,x,z,h=1.85,seed=41){
  const {mat,mesh}=api, V=T.Vector3, C=T.Color, tau=2*Math.PI
  const ry=h/1.85,rad=Math.min(1.04,ry),y=10.378
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const jitter=r=>(2*random()-1)*r
  const leaf=mat('shFoliageBlade',0xffffff,.41)
  const stalk=mat('shFoliageStalk',0xffffff,.57)
  const clay=mat('shPlasterPlanter',0xd9cbb6,.78)
  const foot=mat('shFootRing',0x806651,.8)
  const loam=mat('shCompost',0x39291e,.96)
  const bark=mat('shMulch',0x79543a,.95)
  const grit=mat('shPumice',0xb8a993,.95)
  function add(m,g,dx=0,dy=0,dz=0,sx=1,sy=1,sz=1,angle=0){
    mesh(m,g,x+dx*rad,y+dy*ry,z+dz*rad,0,angle,0,sx*rad,sy*ry,sz*rad)
  }
  function turned(material,profile,n=44){
    add(material,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n))
  }
  // Recessed collection dish on three fired-clay pads. The lower body
  // rounds out from a narrow foot and turns inward behind a rolled lip.
  const pad=new T.CylinderGeometry(.025,.022,.013,12)
  for(let i=0;i<3;i++)add(foot,pad,.12*Math.cos(i*tau/3),.0065,.12*Math.sin(i*tau/3))
  turned(clay,[[.001,.013],[.168,.013],[.196,.017],[.207,.023],[.211,.043],[.209,.048],[.202,.049],[.198,.045],[.192,.031],[.001,.029]])
  turned(foot,[[.138,.029],[.152,.029],[.152,.041],[.146,.044]])
  turned(clay,[[.132,.041],[.155,.041],[.163,.044],[.173,.054],[.183,.073],[.192,.102],[.205,.164],[.214,.244],[.218,.339],[.217,.381],[.218,.397],[.217,.403],[.214,.406],[.207,.407],[.202,.404],[.2,.397],[.198,.35],[.177,.237]])
  turned(loam,[[.201,.366],[.174,.369],[.099,.376],[.001,.373]],32)
  const chip=new T.DodecahedronGeometry(1),flake=new T.IcosahedronGeometry(1)
  for(let i=0;i<49;i++){
    const a=tau*random(),r=.185*Math.sqrt(random()),s=.003+random()*.008
    add(i%7?bark:grit,i%2?chip:flake,r*Math.cos(a),.377-.048*r,r*Math.sin(a),s*1.38,s*.49,s*.67,a*9)
  }

  function surface(material,generate){
    const p=[],rgb=[],indices=[]
    function vertex(point,tint,light=1){
      p.push(point.x,point.y,point.z)
      rgb.push(tint.r*light,tint.g*light,tint.b*light)
      return p.length/3-1
    }
    function quad(a,b,c,d){indices.push(a,b,c,a,c,d)}
    generate(vertex,quad)
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setIndex(indices)
    g.computeVertexNormals()
    add(material,g)
  }
  function shaft(path,side,start,end,steps,sides,radius){
    surface(stalk,(vertex,quad)=>{
      for(let i=0;i<=steps;i++){
        const t=i/steps,axis=path(t),r=radius(t)
        const front=path(t+.0001).sub(path(t-.0001)).normalize().cross(side)
        const tint=start.clone().lerp(end,t)
        for(let j=0;j<sides;j++){
          const a=j*tau/sides,u=Math.cos(a),v=Math.sin(a)
          const k=vertex(axis.clone().addScaledVector(side,u*r).addScaledVector(front,v*r*.82),tint,.88+.12*v)
          if(i){
            const next=k+(j===sides-1?1-sides:1)
            quad(k-sides,next-sides,next,k)
          }
        }
      }
    })
  }

  // Height at the petiole joint, height at tip, horizontal radii of both,
  // arch above chord and blade half-width. The oldest leaves hang lowest.
  const leaves=[
    [1.19,1.85,.089,.22,.044,.092],
    [1.13,1.71,.13,.397,.082,.126],
    [.99,1.36,.20,.555,.128,.142],
    [.80,.798,.253,.597,.132,.119],
    [1.12,1.656,.138,.298,.069,.103],
    [.965,1.409,.208,.527,.11,.131],
    [.843,1.06,.229,.58,.129,.121],
    [.705,.664,.231,.542,.122,.095],
    [.99,1.474,.127,.344,.073,.109],
    [.891,1.221,.171,.511,.119,.128],
    [.756,.915,.209,.546,.133,.121],
    [.622,.604,.191,.442,.096,.086]
  ]
  const angle=tau*random()
  const colorways=[0x437244,0x32643e,0x285841,0x456534,0x355835,0x245238]
  for(const [i,shape] of leaves.entries()){
    const fan=Math.floor(i/4),rank=i%4
    const [joint,tip,baseR,tipR,arch,width]=shape
    const a=angle+fan*Math.PI/3+(rank%2)*Math.PI+(rank>1?.51:-.13)+jitter(.19)
    const across=new V(-Math.sin(a),0,Math.cos(a)),out=new V(Math.cos(a),0,Math.sin(a))
    const rootAngle=angle+tau*fan/3
    const root=new V(.059*Math.cos(rootAngle),.356,.059*Math.sin(rootAngle))
    const start=root.addScaledVector(out,.01*(rank+1)),jointY=joint+jitter(.035)
    const endR=tipR+jitter(.019),endY=i?tip+jitter(.04):tip
    const rise=endY-jointY,reach=endR-baseR
    const petiole=t=>start.clone().multiplyScalar(1-t*t)
      .addScaledVector(out,baseR*t*t).setY(.356+(jointY-.356)*t)
    const axis=t=>out.clone().multiplyScalar(baseR+reach*t).setY(jointY+rise*t+4*arch*t*(1-t))
    const young=rank===0
    shaft(petiole,across,new C(0x473e23),new C(young?0x8d9d51:0x678045),10,8,
      t=>.009+.013*(1-t)**3+.002*(1-t))
    shaft(axis,across,new C(0x98aa68),new C(0x60803e),24,5,t=>.0005+.0077*(1-t)**1.3)
    const green=new C(young?0x548444:colorways[Math.floor(random()*colorways.length)])
    const border=green.clone().lerp(new C(0xa6993c),rank===3?.23:.063)
    const twist=jitter(.64),bank=jitter(.29),freq=20+random()*10
    const phase=random()*tau,cup=young?.55:.32
    // Each secondary nerve has a short raised highlight followed by a
    // broad trough. Separate the two banks of a tear beyond its origin.
    surface(leaf,(vertex,quad)=>{
      const n=19,columns=[0,.055,.24,.49,.74,.92,1]
      for(const side of [-1,1]){
        const tear=young?-1:Math.floor(6+random()*10)
        const extra=rank===3?Math.floor(2+random()*4):-1
        const splitFrom=.19+random()*.47,asym=1+jitter(.08)
        let previous
        for(let j=0;j<=2*n;j++){
          const row=[],t0=(Math.floor(j/2)+(j%2)*.23)/n
          const split=Math.floor(j/2)===tear||Math.floor(j/2)===extra
          const broken=split&&j%2===1
          for(const [k,u] of columns.entries()){
            const cut=split?Math.max(0,(u-splitFrom)/(1-splitFrom)):0
            const t=t0+Math.sin(Math.PI*t0)*.118*u**1.3+(broken?.018:-.006)*cut
            const normal=out.clone().multiplyScalar(-(rise+4*arch*(1-2*t))).setY(reach).normalize()
            const wave=Math.sin(freq*t+phase+side*.61)
            const w=width*(.031+Math.pow(Math.max(0,Math.sin(Math.PI*t)),.58))*(1.08-.23*t)
            const span=w*u*asym*(1+.045*wave*u)
            const roll=bank+twist*t+side*(cup*(1.48-t)-.36*u+.12*wave*u)
            const crease=(j%2?-.0011:.00095)*Math.sin(Math.PI*u*.96)*Math.sin(Math.PI*t)
            const ripple=.009*Math.sin(t*freq*1.65+side)*u**4*w/width
            const point=axis(t).addScaledVector(across,side*span*Math.cos(roll))
              .addScaledVector(normal,side*span*Math.sin(roll)+crease+ripple+cut*(broken?.012:-.009))
            const shade=(.76+.27*t+.085*u+(j%2?-.045:.06))*(k===1?1.21:1)
            row.push(vertex(point,u===1?border:green,shade))
            if(previous&&k&&!(broken&&columns[k-1]>=splitFrom)){
              if(side>0)quad(previous[k-1],previous[k],row[k],row[k-1])
              else quad(previous[k],previous[k-1],row[k-1],row[k])
            }
          }
          previous=row
        }
      }
    })
  }
}
