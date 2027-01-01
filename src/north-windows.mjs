import * as T from 'three'

// The lounge photos show floor-level semicircles with straight glazing bars.
// Fit the three openings to the arcade rhythm of this study. The dimensions
// are inferred, in metres, in the same world space as the waterfront facade.
const centres=[-90.9,-81.3,-71.7], pitch=9.6
const floor=10.378, spring=10.52, radius=3.77, glassZ=-21.10
export function isNorthWindow(x,z){
  return Math.abs(z+21.55)<.02 && centres.some(c=>Math.abs(Math.abs(x-c)-pitch/4)<.02)
}

export function northWindows({mat,box,round,mesh}){
  const stucco=mat('shPlasterReveal',0xeeeae3,.77)
  const stone=mat('shNorthLimestone',0xc7c6bc,.78)
  const bead=mat('shSashCap',0x595d5e,.34,.48)
  const frame=mat('shSashNorth',0x343c40,.43,.42)
  const rubber=mat('shRebate',0x222527,.75)
  const oak=mat('shOakSill',0xc19970,.45)
  const glass=mat('shLoungeGlass',0xbed7de,.095,.17,0,.052)
  const pi=Math.PI
  const extrude=(path,depth)=>new T.ExtrudeGeometry(path,{depth,bevelEnabled:false,curveSegments:48})
  const shelf=(r,top)=>{
    const p=new T.Shape()
    p.moveTo(-pitch/2,0)
    p.lineTo(-r,0)
    p.absarc(0,0,r,pi,0,true)
    p.lineTo(pitch/2,0)
    p.lineTo(pitch/2,top-spring)
    p.lineTo(-pitch/2,top-spring)
    p.closePath()
    return p
  }
  const ring=(r,R,d)=>{
    const p=new T.Shape()
    p.absarc(0,0,R,0,pi,false)
    p.absarc(0,0,r,pi,0,true)
    p.closePath()
    return extrude(p,d)
  }
  const pane=new T.Shape()
  pane.absarc(0,0,radius+.012,0,pi,false)
  pane.closePath()
  const profiles=[
    [stone,extrude(shelf(3.884,14.58),.571),-21.67],
    [stucco,extrude(shelf(3.912,14.678),.492),-21.10],
    [stone,ring(3.865,3.996,.141),-21.757],
    [frame,ring(radius,3.92,.167),-21.19],
    [rubber,ring(radius-.008,radius+.013,.038),glassZ-.019],
    [bead,ring(radius+.015,radius+.043,.023),-21.029],
    [stucco,ring(3.862,3.936,.412),-21.039],
    [stucco,ring(3.872,3.961,.047),-20.636],
    [glass,new T.ShapeGeometry(pane,48),glassZ]
  ]
  for(const x of centres){
    for(const [m,g,z] of profiles)mesh(m,g,x,spring,z)
    // A shallow plinth and capping stone meet the two neighbouring bays.
    box(stone,x,(floor+spring)/2,-21.14,pitch,spring-floor,1.06)
    box(stone,x,14.538,-21.61,pitch,.072,.83)
    box(stucco,x,10.429,-20.532,pitch,.102,.16)
    round(oak,x,10.501,-20.746,7.895,.04,.643,.006)
    box(frame,x,spring+.033,glassZ,radius*2+.12,.076,.173)
    box(bead,x,spring+.048,glassZ+.086,radius*2,.038,.022)

    // The two transoms and five uprights terminate inside the curved sash.
    // Keep each section's cover proud of its web and the glazing compound.
    const chord=q=>Math.sqrt((radius+.018)**2-q*q)
    for(let j=-2;j<=2;j++){
      const u=j*1.25, h=chord(u), w=j===0?.079:.055
      box(rubber,x+u,spring+h/2,glassZ,w+.016,h,.032)
      box(frame,x+u,spring+h/2,glassZ+.013,w,h,.119)
      box(bead,x+u,spring+h/2,glassZ+.079,w-.017,h,.018)
    }
    for(const v of [1.09,2.18]){
      const w=2*chord(v)
      box(rubber,x,spring+v,glassZ,w,.061,.027)
      box(frame,x,spring+v,glassZ+.004,w,.046,.089)
      box(bead,x,spring+v,glassZ+.053,w,.025,.015)
    }
  }
}
