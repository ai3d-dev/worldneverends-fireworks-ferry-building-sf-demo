// Freeform coffee island and bentwood stools. The service opening is at
// the rear right. Oiled oak floats over the colder folded sheet-metal worktop.
import * as T from 'three'
const pi=Math.PI
export function coffeeIsland({mesh,round}, {b,c,l,o,coffee,logo}){
  const Y=10.37
  const at=(m,g,x,y,z,...args)=>mesh('sh'+m,g,x,Y+y,z,...args)
  const slab=(m,path,y,h,r)=>{
    const g=new T.ExtrudeGeometry(path,{depth:h-2*r,curveSegments:18,bevelEnabled:true,
      bevelThickness:r,bevelSize:r,bevelSegments:3,steps:1})
    g.rotateX(-pi/2)
    at(m,g,0,y+r,0)
  }
  // Outline in (x,-z). Both the stainless lip and the shadow gap follow
  // the tangent-continuous bends of the main counter.
  function island(d=0){
    const p=new T.Shape()
    p.moveTo(88.15-d,-3.32)
    p.bezierCurveTo(88.15-d,-3.75,87.85,-4.12-d,87.28,-4.12-d)
    p.bezierCurveTo(86.48,-4.12-d,86.23-d,-3.32,86.23-d,-2.82)
    p.bezierCurveTo(86.23-d,-1.12,87.20-d,.10,87.20-d,1.42)
    p.lineTo(87.20-d,3.17)
    p.bezierCurveTo(87.20-d,3.80,87.58,4.06+d,88.27,4.06+d)
    p.lineTo(90.04,4.06+d)
    p.bezierCurveTo(90.75,4.06+d,91.02+d,3.64,91.02+d,2.86)
    p.lineTo(91.02+d,-2.49)
    p.bezierCurveTo(91.02+d,-3.28,90.06-d,-3.28,90.06-d,-2.49)
    p.lineTo(90.06-d,2.46)
    p.bezierCurveTo(90.06-d,2.98,89.76,3.11-d,89.14,3.11-d)
    p.bezierCurveTo(88.45,3.11-d,88.15+d,2.80,88.15+d,2.26)
    p.closePath()
    return p
  }
  slab('Coal',island(-.093),0,.15,.011)
  slab('Rim',island(-.077),.057,.062,.009)
  slab('Steel',island(),.125,.787,.017)
  slab('Iron',island(.004),.91,.031,.005)
  slab('Nickel',island(.055),.94,.061,.012)
  // Quarter-sawn tambour wrap. Evaluate the offset using the actual normal
  // so the vertical staves run continuously around both ends.
  const pieces=island().curves.slice(0,3)
  const edge=new T.CurvePath()
  pieces.forEach(k=>edge.add(k))
  const n=Math.ceil(edge.getLength()/.046)
  for(let i=0;i<n;i++){
    const v=(i+.5)/n, q=edge.getPoint(v), D=edge.getTangent(v)
    b(['Walnut','Walnut','Teak','Walnut','Walnut','Oak','Walnut'][i%7],
      q.x-D.y*.012,.521,-q.y-D.x*.012,.039,.776,.028,0,Math.atan2(D.y,D.x))
  }
  // Laminated oak top curves back on itself around the steel service island.
  const top=new T.Shape()
  top.moveTo(86.3,1.24)
  top.bezierCurveTo(85.97,.58,85.68,-1.22,85.68,-2.85)
  top.bezierCurveTo(85.68,-4.09,86.24,-4.58,87.18,-4.58)
  top.bezierCurveTo(88.13,-4.58,88.39,-3.79,88.03,-3.62)
  top.bezierCurveTo(87.4,-3.33,87.16,-3.42,87.12,-2.58)
  top.bezierCurveTo(87.06,-1.28,87.74,.71,87.42,1.21)
  top.bezierCurveTo(87.15,1.63,86.53,1.7,86.3,1.24)
  slab('Walnut',top,1.001,.031,.007)
  slab('Oak',top,1.032,.071,.014)
  // Continuous foot rail, distance from veneer tailored for the curve.
  const rail=new T.CatmullRomCurve3([[86.83,-1.29],[86.42,-.46],[86.03,.64],[85.78,1.82],[85.74,2.94],[86.04,3.96],[86.81,4.46],[87.67,4.38]].map(([x,z])=>new T.Vector3(x,.195,z)))
  at('Brass',new T.TubeGeometry(rail,54,.024,12,false),0,0,0)
  for(let i=0;i<=6;i++){
    const p=rail.getPointAt(i/6)
    c('Brass',p.x,.102,p.z,.02,.021,.191)
    c('Rim',p.x,.009,p.z,.061,.067,.018)
    o('Brass',p.x,.195,p.z,.06,.06,.06)
  }
  // Flush refrigerator doors tucked into the straight bay.
  for(const s of [-1,1]){
    const z=-2.288+s*.414
    round('shNickel',87.174,Y+.529,z,.046,.736,.812,.016)
    b('Coal',87.145,.529,z,.015,.651,.739)
    for(let j=0;j<3;j++){
      const y=.221+j*.196
      b('Rim',87.092,y,z,.095,.014,.703)
      for(let k=0;k<7;k++){
        const dz=z+.092*(k-3),m=['Bottle','Amber','Olive','Steel'][(j+(s+1))%4]
        c(m,87.091,y+.07,dz,.033,.033,.13)
        c(m,87.091,y+.142,dz,.012,.033,.027)
        c(m,87.091,y+.17,dz,.012,.012,.031)
        c('Paper',87.091,y+.078,dz,.034,.034,.054)
      }
    }
    b('Light',87.066,.836,z,.021,.012,.676)
    b('Glass',87.035,.529,z,.005,.65,.738)
    for(const f of [-1,1])b('Rim',87.084,.53,z+.376*f,.149,.677,.022)
    b('Chrome',87.013,.776,z,.022,.013,.453)
    for(const f of [-1,1])b('Chrome',87.081,.776,z+f*.215,.15,.022,.018)
  }
  function lathe(points,n=24){
    return new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),n)
  }
  const seat=lathe([[0,-.05],[.19,-.05],[.213,-.04],[.226,-.024],[.226,-.007],[.214,.003],[.172,.003],[.098,-.011],[0,-.014]],36)
  const pad=lathe([[0,-.012],[.17,-.006],[.186,.003],[.19,.009],[.184,.017],[.149,.024],[.081,.023],[0,.021]],36)
  const hoop=new T.TorusGeometry(.206,.009,8,40).rotateX(pi*.5)
  function chair(x,z,a){
    const dx=Math.cos(a),dz=Math.sin(a)
    at('Walnut',seat,x,.747,z)
    at('Leather',pad,x,.747,z)
    at('Brass',hoop,x,.237,z)
    // Through-tenons, turned legs, small brass ferrules and floor glides.
    for(let j=0;j<4;j++){
      const u=a+pi*(j+.5)*.5,p=Math.cos(u),q=Math.sin(u)
      const X=x+.23*p,Z=z+.23*q
      c('Coal',X,.006,Z,.017,.018,.012)
      c('Brass',X,.027,Z,.018,.018,.034,.109,u===0?0:pi*.5-u)
      c('Teak',x+.19*p,.368,z+.19*q,.022,.015,.676,-.113,pi*.5-u)
      c('Oak',x+.15*p,.692,z+.15*q,.033,.023,.039,-.113,pi*.5-u)
      if(j===0||j===3){
        l('Teak',x+.15*p,.68,z+.15*q,x+.185*p+.05*dx,.969,z+.185*q+.05*dz,.025,.022)
      }
    }
    // The curved backs follow the counter tangent independently of seat position.
    const path=new T.Shape()
    path.absarc(0,0,.264,-1.04,1.04,false)
    path.absarc(0,0,.238,1.04,-1.04,true)
    path.closePath()
    const back=new T.ExtrudeGeometry(path,{depth:.098,curveSegments:12,bevelSegments:2,bevelThickness:.005,bevelSize:.004})
    back.rotateX(-pi/2)
    at('Walnut',back,x-.073*dx,.898,z-.073*dz,0,-a,0)
  }
  const positions=[[85.91,-1.02,.128],[85.52,-.30,.21],[85.34,.46,.05],[85.16,1.25,-.06],
    [85.12,2.17,.08],[85.13,3.12,-.18],[85.4,4.02,-.59],[86.18,4.79,-1.19]]
  for(const [x,z,a] of positions)chair(x,z,pi+a)
  for(const [x,z] of [[86.64,-.68],[86.12,1.25],[86.23,3.26]])coffee(x,z,1.104)
  // Slim menu block, handrail fixings and brass reveal under the leading edge.
  round('shTeak',86.435,Y+1.124,.176,.154,.039,.266,.009)
  b('Paper',86.432,1.239,.176,.007,.218,.231,0,0,-.13)
  for(let j=0;j<6;j++)b('Coal',86.413+j*.002,1.303-.017*j,.176,.004,.003,j?.153:.093)
  // Heated lettering is confined to the reception desk. The café mark is a metal inlay.
  b('Teak',86.965,.552,.411,.018,.268,1.162)
  logo(86.948,.552,.411,.134,-pi/2,'Brass')
}
