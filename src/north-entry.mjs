// End of the second-floor Grand Hall. The order of glass, reception and stair
// follows the lobby photographs. The dimensions fit this study's last bay.
import * as T from 'three'
import {type} from './lettering.mjs'

export function northEntry(api){
  const {box,cyl,round,beam,mat,mesh}=api
  const floor=5.65, ceiling=10.15, halfTurn=Math.PI/2
  const signs=[-1,1]
  const frame=mat('gaEntryFrame',0x403e39,.38,.48)
  const trim=mat('gaBrassEntry',0xb18d54,.31,.76)
  const rail=mat('gaOakEntry',0xb78451,.39)
  const milk=mat('shPlasterFoyer',0xd8d2c6,.68)
  const ash=mat('gaAshLanding',0xe1ba85,.41)
  const pane=mat('gaEntryClear',0xa4bbbf,.18,.03,.015,.102)
  const glow=mat('gaEntryGlow',0xffdc9e,.22,.12,1.91)
  const letter=mat('gaEntryLetter',0xffedd2,.22,.08,1.34)
  const ink=mat('gaEntryBronze',0x392a1b,.41,.36)
  const marble=mat('shMarbleEntry',0xf6f2ea,.33)
  const b=(m,x,y,z,w,h,d)=>box(m,x,floor+y,z,w,h,d)
  const r=(m,x,y,z,w,h,d,l,...a)=>round(m,x,floor+y,z,w,h,d,l,...a)
  const rod=(m,x,y,z,r,h)=>cyl(m,x,floor+y,z,r,r,h)

  // Recessed rear lining and concealed light cove. A vertical shadow gap
  // separates each flush panel. The closure meets the end of the hall floor.
  b(frame,-98.093,2.25,0,.16,4.5,12.99)
  for(let j=-5;j<=5;j++){
    b(milk,-97.96,2.21,j*1.174,.112,4.235,1.169)
    b(ash,-97.924,.053,j*1.174,.088,.105,1.17)
  }
  for(let j=-5;j<=5;j++)b(trim,-97.894,2.264,j*1.174+.583,.014,4.02,.009)
  b(glow,-97.964,4.342,0,.037,.022,12.886)
  b(milk,-97.919,4.441,0,.226,.118,12.92)
  b('gaTile',-95.967,.006,.036,3.82,.012,12.73)
  b(trim,-94.049,.008,.036,.016,.016,12.73)
  b(trim,-97.88,.008,.036,.016,.016,12.73)

  // Fixed glazed panels and an open pair of doors along the Grand Hall axis.
  // The stair to the right stays open at its foot and has a separate guard.
  const X=-94.04
  for(const z of [-6.353,-5.45,-4.52,-1.537,-1.15,1.15,2.453,3.756,5.059,6.362]){
    b(frame,X,2.245,z,.079,4.486,.047)
    b(trim,X+.041,2.255,z,.006,4.434,.013)
  }
  for(const [z1,z2] of [[-6.353,-5.45],[-5.45,-4.52],[-1.537,-1.15],[-1.15,1.15],
      [1.15,2.453],[2.453,3.756],[3.756,5.059],[5.059,6.362]]){
    const z=(z1+z2)/2,d=z2-z1,door=z1===-1.15
    b(frame,X,4.45,z,.1,.099,d)
    b(pane,X,3.531,z,.014,1.76,d-.046)
    b(frame,X,2.619,z,.105,.08,d)
    if(door)continue
    b(pane,X,1.312,z,.014,2.548,d-.046)
    b(frame,X,.04,z,.104,.071,d)
  }
  // Clear, inward-open pivot leaves in the reveal. Polished pulls, foot
  // shoes and spindle caps are separate pieces at hand height.
  for(const s of signs){
    const z=s*1.103
    b(pane,X-.562,1.304,z,1.095,2.485,.014)
    for(const y of [.065,2.539])b(frame,X-.562,y,z,1.099,.079,.041)
    for(const x of [X-.033,X-1.092])b(frame,x,1.304,z,.034,2.409,.04)
    for(const f of signs){
      rod(trim,X-.958,1.156,z+f*.07,.013,.698)
      for(const h of [.883,1.429])b(trim,X-.958,h,z+f*.044,.018,.021,.073)
    }
    for(const y of [.046,2.55])rod(trim,X-.048,y,z,.034,.074)
  }

  // Pale veined counter, recessed toe lighting and individually raised letters.
  const cx=-96.658,cz=.51
  r(ink,cx,.078,cz,.804,.132,3.644,.009)
  r(glow,cx,.136,cz,.858,.021,3.713,.005)
  r(marble,cx,.569,cz,.939,.846,3.815,.012)
  r(trim,cx,.994,cz,.941,.006,3.817,.002)
  r(marble,cx,1.017,cz,.967,.041,3.847,.009)
  for(const s of signs)b('gaSand',cx+.47,.57,cz+s*1.256,.003,.838,.004)
  type(box,'SHACK15',ink,cx+.479,floor+.593,cz,.262,halfTurn,.993,.152)
  type(box,'SHACK15',letter,cx+.496,floor+.594,cz,.262,halfTurn,.993,.095)
  // Slim brass dome lamp and a dark tablet cradle on the guest side.
  const shade=[[.002,0],[.203,0],[.201,.028],[.177,.059],[.141,.091],[.086,.113],[.025,.125],[0,.126]]
  mesh(trim,new T.LatheGeometry(shade.map(p=>new T.Vector2(...p)),40),cx,floor+1.427,1.964)
  rod(glow,cx,1.422,1.964,.195,.012)
  rod(trim,cx,1.239,1.964,.015,.381)
  rod(trim,cx,1.05,1.964,.129,.025)
  r(frame,cx+.156,1.057,-.834,.176,.039,.242,.008)
  r(ink,cx+.136,1.121,-.834,.037,.181,.258,.007,0,0,.54)
  r('gaPane',cx+.157,1.133,-.834,.008,.16,.237,.002,0,0,.54)
  for(const z of [-1.254,2.268,4.613]){
    rod(frame,-96.65,ceiling-floor-.045,z,.116,.09)
    rod(glow,-96.65,ceiling-floor-.094,z,.094,.009)
  }

  // Two low lounge chairs and a pedestal table sit behind the left sidelight.
  const felt=mat('shPearlFoyer',0xbbad97,.91)
  for(const s of signs){
    const z=4.488+s*.937
    for(const u of signs)for(const v of signs)rod(ink,-96.76+u*.282,.109,z+v*.302,.021,.197)
    r(rail,-96.76,.208,z,.731,.051,.721,.02)
    r(felt,-96.71,.319,z,.784,.195,.823,.085)
    r(felt,-97.028,.545,z,.172,.57,.82,.081,0,0,.158)
    for(const v of signs)r(felt,-96.751,.436,z+v*.374,.617,.295,.129,.06)
  }
  rod(frame,-96.599,.027,4.488,.222,.029)
  rod(trim,-96.599,.232,4.488,.032,.39)
  rod(marble,-96.599,.443,4.488,.333,.048)

  // Switchback within the matching opening in the upper floor. The lower
  // flight starts farther back to preserve the crossing behind the atrium.
  const rise=(10.37-floor)/26, tread=.256, x0=-96.178
  const mid=12*rise, top=26*rise
  const guard=(x1,h1,z1,x2,h2,z2,n)=>{
    const a=(m,t,y,d)=>b(m,x1+(x2-x1)*t,h1+(h2-h1)*t+y,z1+(z2-z1)*t,.027,d,.027)
    for(let k=0;k<=n;k++)a(frame,k/n,.515,1.038)
    for(let k=0;k<n;k++)for(let i=1;i<=3;i++)a(frame,(k+i*.25)/n,.522,.876)
    for(const [m,y,d] of [[frame,.09,.027],[frame,.964,.027],[rail,1.045,.057]]){
      beam(m,x1,floor+h1+y,z1,x2,floor+h2+y,z2,d,d)
    }
  }
  b(milk,-96.799,mid-.114,-3.025,1.242,.189,2.85)
  b(ash,-96.799,mid-.0195,-3.025,1.242,.039,2.85)
  for(const s of signs)b(milk,-96.799,(mid-.205)/2,-3.025+s*1.329,1.242,mid-.205,.143)
  for(const [dir,count,z] of [[-1,11,-2.313],[1,13,-3.737]]){
    const low=dir<0?0:mid, start=dir<0?x0+tread*count:x0
    for(let k=0;k<count;k++){
      const x=start+dir*(k+.5)*tread,h=low+(k+1)*rise
      b(milk,x,h-.132,z,tread,.188,1.412)
      b(ash,x-dir*.01,h-.019,z,tread+.019,.038,1.407)
      b(ink,x-dir*.119,h+.0005,z,.014,.001,1.35)
    }
    const end=start+dir*count*tread
    b(milk,end+dir*.018,low+(count+.5)*rise,z,.036,rise,1.41)
    for(const sign of signs){
      const edge=z+sign*.661
      guard(start,low+rise,edge,end,low+(count+1)*rise,edge,4)
      beam(milk,start,floor+low+.022,edge,end,floor+low+count*rise+.022,edge,.156,.062)
    }
  }
  guard(-97.385,mid,-4.399,-97.385,mid,-1.651,4)
  for(const z of [-1.651,-4.399])guard(-97.385,mid,z,x0,mid,z,2)
  // Rails on the café slab border the well except at the upper step-off.
  for(const z of [-4.488,-1.562])guard(-97.438,top,z,-92.816,top,z,6)
  guard(-97.438,top,-4.488,-97.438,top,-1.562,4)
  guard(-92.816,top,-3.069,-92.816,top,-1.562,2)
}
