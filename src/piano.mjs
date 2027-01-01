import * as T from 'three'
import {concertX} from './north-layout.mjs'
// Baby grand. +z toward the player, keyboard fronts at +.741 m.
const {sin,cos,PI,abs}=Math
const v=(x,y,z)=>new T.Vector3(x,y,z)
function sheet(shape,h,r=.001,n=20){
 const g=new T.ExtrudeGeometry(shape,{depth:h-2*r,steps:1,bevelEnabled:r>0,bevelThickness:r,
   bevelSize:r,bevelSegments:2,curveSegments:n})
 g.rotateX(-PI/2);g.translate(0,r,0)
 return g
}
function crown(t=0,front=.49){
 const p=new T.Shape()
 // The same spine, round tail and reverse curve govern lid, bridge and rim.
 p.moveTo(-.746+t,-front)
 p.lineTo(-.746+t,.598)
 p.bezierCurveTo(-.746+t,.828-t,-.635,.973-t,-.358,.973-t)
 p.bezierCurveTo(.036,.973-t,.011,.569-t,.284,.475-t)
 p.bezierCurveTo(.54,.387-t,.746-t,.34-t,.746-t,.01)
 p.lineTo(.746-t,-front)
 return p
}
const turn=(profile,n=24)=>new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n)
export function grand(api,X=concertX,Z=-17.35,yaw=-1.34){
 const {mesh,mat,round,box,cyl,beam,ball}=api
 const Y=10.392,side=[-1,1],a=cos(yaw),b=sin(yaw)
 function at(x,y,z){return [X+a*x+b*z,Y+y,Z-b*x+a*z]}
 function put(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
   mesh('sh'+m,g,...at(x,y,z),rx,yaw+ry,rz)
 }
 function block(m,x,y,z,w,h,d,r=0,rx=0,ry=0,rz=0){
   if(r)round('sh'+m,...at(x,y,z),w,h,d,r,rx,yaw+ry,rz)
   else box('sh'+m,...at(x,y,z),w,h,d,rx,yaw+ry,rz)
 }
 const rod=(m,x,y,z,r,R,h,rx=0,ry=0,rz=0)=>cyl('sh'+m,...at(x,y,z),r,R,h,rx,yaw+ry,rz)
 const line=(m,x,y,z,u,t,w,s,d=s)=>beam('sh'+m,...at(x,y,z),...at(u,t,w),s,d)
 const bead=(m,x,y,z,w,h,d)=>ball('sh'+m,...at(x,y,z),w,h,d)
 for(const [id,hex,r,metal=0,lit=0] of [
   ['Ply',0xd3ad79,.34],['PlyEdge',0xd5a966,.43],['PlyPale',0xe8cda1,.35],
   ['PlyCase',0xcfab77,.34],['PlyLeg',0xd3b282,.39],['PlyDesk',0xe2ba7d,.28],
   ['Blackwood',0x1e1816,.27],['Ivories',0xf4f0df,.25],['Felt',0x791927,.96],
   ['BrassCasting',0xcf9d54,.34,.71],['BrassWire',0xe2c489,.29,.76],
   ['NickelWire',0xc9c4b2,.31,.79],['LeatherSeat',0x54362a,.55],
   ['LeatherCord',0x956842,.52],['LampIvory',0xffdc94,.31,.05,2.3]
 ])mat('sh'+id,hex,r,metal,lit)
 for(const [t,h,y,m,f] of [[.013,.034,.615,'PlyEdge',.49],[.026,.011,.649,'Blackwood',.48],
   [.018,.109,.657,'PlyCase',.49],[.041,.024,.764,'PlyPale',.465]]){
   put(m,sheet(crown(t,f),h,.002),0,y,0)
 }
 function rim(t,w,h,y,m){
   const outside=crown(t).getPoints(32),inside=crown(t+w).getPoints(32)
   const path=new T.Shape([...outside,...inside.reverse(),outside[0]])
   put(m,sheet(path,h,.0012),0,y,0)
 }
 rim(0,.054,.279,.655,'PlyCase')
 rim(-.001,.057,.009,.647,'PlyEdge')
 rim(-.001,.057,.017,.934,'PlyEdge')
 rim(.051,.019,.136,.781,'Walnut')
 rim(.074,.011,.012,.815,'BrassCasting')
 block('PlyEdge',0,.628,.583,1.49,.068,.348,.008)
 block('Walnut',0,.591,.566,1.438,.014,.314,.004)
 block('Blackwood',0,.666,.599,1.343,.017,.262,.003)
 block('PlyPale',0,.637,.763,1.486,.049,.016,.005)
 block('Brass',0,.621,.772,1.438,.0025,.002)
 const cheek=new T.Shape()
 cheek.moveTo(.37,.63);cheek.lineTo(.772,.63);cheek.lineTo(.772,.728)
 cheek.bezierCurveTo(.768,.803,.645,.749,.591,.849)
 cheek.bezierCurveTo(.568,.889,.593,.946,.501,.946)
 cheek.lineTo(.37,.946);cheek.closePath()
 const end=sheet(cheek,.068,.003,18).rotateX(PI/2).rotateY(-PI/2)
 for(const s of side){
   put('PlyCase',end,s*.708+.034,0,0)
   block('Ply',.642*s,.704,.61,.061,.092,.276,.005)
   block('Blackwood',s*.612,.705,.61,.007,.076,.275,.001)
 }
 // 88 keyed surfaces including notches either side of every sharp.
 const width=1.22/52,accidentals=new Set([1,3,6,8,10]),white=[]
 let countBlack=0
 for(let midi=21;midi<=108;midi++)if(!accidentals.has(midi%12))white.push(midi)
 const keyShape=new Map()
 for(let i=0;i<white.length;i++){
   const note=white[i],x=(i-25.5)*width
   const left=i>0&&accidentals.has((note-1)%12),right=i<51&&accidentals.has((note+1)%12)
   const code=2*left+right
   if(!keyShape.has(code)){
     const k=new T.Shape(),e=width*.5-.00053,L=left?-.0044:-e,R=right?.0044:e
     k.moveTo(-e,-.079);k.lineTo(e,-.079);k.lineTo(e,-.028)
     if(right){k.lineTo(R,-.028);k.lineTo(R,.087)}else k.lineTo(e,.087)
     k.lineTo(L,.087)
     if(left){k.lineTo(L,-.028);k.lineTo(-e,-.028)}
     k.closePath()
     keyShape.set(code,sheet(k,.024,.00025))
   }
   put('Ivories',keyShape.get(code),x,.698,.662)
   block('Ivories',x,.686,.737,width-.0014,.024,.006)
   if(right){
     const u=x+width*.5
     block('Blackwood',u,.726,.634,.0125,.024,.107,.0012)
     block('Blackwood',u,.738,.632,.0111,.004,.103,.0009)
     countBlack++
   }
 }
 if(white.length!==52||countBlack!==36)throw Error('Piano compass')
 block('Felt',0,.728,.581,1.222,.008,.009)
 block('PlyDesk',0,.808,.546,1.346,.175,.033,.007,-.115)
 block('PlyPale',0,.893,.534,1.362,.025,.049,.006)
 rod('Brass',0,.88,.56,.004,.004,1.332,0,0,PI/2)
 for(const s of side){
   block('Blackwood',s*.658,.853,.54,.013,.095,.069,.003)
   rod('Brass',s*.635,.863,.566,.006,.006,.004,PI/2)
 }
 // Pin block, exposed plate, felt termination strips and crossed string choirs.
 block('Ply',0,.828,.477,1.34,.145,.13,.009)
 block('BrassCasting',0,.815,.338,1.34,.052,.154,.009)
 block('Felt',0,.851,.334,1.32,.014,.022,.002)
 const ridge=new T.CatmullRomCurve3([[-.603,.863,-.783],[-.415,.864,-.735],[-.165,.864,-.514],[.141,.864,-.317],[.467,.864,-.132],[.63,.864,.046]].map(p=>v(...p)))
 put('Walnut',new T.TubeGeometry(ridge,44,.021,9,false))
 const peg=turn([[.005,0],[.005,.017],[.003,.02],[0,.02]],7)
 for(let i=0;i<88;i++){
   const x=-.624+i*.01436,u=i/87,tail=ridge.getPoint(u),bass=i<25
   const z=.346+.026*(i%2),higher=bass?.024:0
   const stop=tail.x+(bass?.07*(1-u*3):0)
   const wires=i<12?1:i<29?2:3
   for(let k=0;k<wires;k++){
     const shift=(k-(wires-1)/2)*.0035
     line(bass?'Copper':'NickelWire',x+shift,.867+higher,z,stop+shift,.887+higher,tail.z,bass?.0021:.00115)
   }
   put('NickelWire',peg,x,.854+higher,z)
   rod('BrassWire',stop,.877,tail.z,.003,.003,.026)
 }
 for(const [x,u] of [[-.65,0],[-.28,.24],[.125,.53],[.453,.81],[.648,1]]){
   const p=ridge.getPoint(u)
   line('BrassCasting',x,.914,.386,p.x,.923,p.z,.025,.033)
   block('BrassCasting',x,.878,.378,.051,.083,.061,.007)
   rod('Nickel',x,.922,.378,.009,.01,.014)
   rod('BrassCasting',p.x,.865,p.z,.022,.029,.116)
 }
 // Raised lid. The hinge axis is fixed on the outside of the straight spine.
 const theta=.512,pivot=-.751,hinge=.962
 const hingePoint=(x,y,z)=>[pivot+cos(theta)*(x-pivot)-sin(theta)*y,hinge+sin(theta)*(x-pivot)+cos(theta)*y,z]
 for(const [m,base,h,r] of [['PlyPale',0,.003,.0007],['PlyEdge',.003,.023,.001],['Ply',.026,.003,.0008]]){
   const piece=sheet(crown(-.014,.29),h,r,32)
   piece.translate(-pivot,base,0)
   // Deliberate changes of fibre direction at the exposed plies.
   put(m,piece,pivot,hinge,0,0,0,theta)
 }
 for(const z of [-.49,-.17,.19]){
   rod('Brass',pivot,.962,z,.008,.008,.136,PI/2)
   block('Brass',pivot,.948,z,.006,.037,.134)
   for(const d of side)rod('Blackwood',pivot-.004,.94,z+d*.036,.002,.002,.003,0,0,PI/2)
 }
 const socket=hingePoint(.465,-.006,.196)
 line('Walnut',.686,.941,.228,...socket,.023,.027)
 bead('Brass',...socket,.047,.02,.046)
 rod('Brass',.688,.945,.228,.015,.015,.048,0,0,PI/2)
 // Folding music rack and its brass knuckles, left empty to expose the strings.
 block('PlyEdge',0,.968,.43,.832,.021,.152,.004)
 block('Blackwood',0,.981,.49,.773,.008,.012,.001)
 for(const s of side){
    block('Ply',.392*s,1.087,.39,.04,.239,.02,.003,-.271)
    rod('Brass',.377*s,.976,.424,.008,.008,.084,0,0,PI/2)
    block('Blackwood',s*.39,.934,.459,.075,.069,.105,.005)
 }
 for(const [y,z,h] of [[1.187,.363,.04],[1.014,.411,.045]])block('Ply',0,y,z,.76,h,.022,.003,-.271)
 for(let i=-4;i<=4;i++)block('Ply',i*.078,1.1,.386,.013,.144,.018,.003,-.271)
 // Small inlaid maker's lozenge and brass lock, without a brand claim.
 block('Brass',0,.831,.563,.025,.025,.002,0,0,0,PI/4)
 block('Walnut',0,.831,.565,.016,.016,.002,0,0,0,PI/4)
 for(const s of side)block('Brass',s*.064,.831,.563,.059,.0017,.002)
 block('Brass',0,.644,.773,.061,.018,.004,.002)
 rod('Blackwood',0,.644,.775,.004,.004,.003,PI/2)
 // Tapered laminated legs. Twin wheels run on the floor, not on the brass forks.
 const leg=new T.CylinderGeometry(.078,.041,.474,4,1).rotateY(PI/4)
 for(const [x,z] of [[-.637,.559],[.637,.559],[-.386,-.795]]){
   block('PlyCase',x,.577,z,.14,.076,.149,.009)
   block('PlyEdge',x,.544,z,.119,.028,.129,.004)
   put('PlyLeg',leg,x,.302,z)
   block('Brass',x,.085,z,.067,.047,.065,.005)
   rod('Blackwood',x,.058,z,.025,.026,.021)
   for(const t of side){
     rod('Brass',x+t*.017,.026,z,.026,.026,.019,0,0,PI/2)
     rod('Steel',x+t*.028,.026,z,.011,.011,.004,0,0,PI/2)
     block('Brass',x+t*.005,.041,z,.004,.041,.026,.001)
   }
 }
 for(const s of side){
   line('PlyLeg',s*.099,.552,.458,s*.07,.144,.474,.035,.05)
   line('Brass',s*.077,.16,.458,s*.173,.609,.021,.01)
   rod('Brass',s*.095,.496,.467,.024,.024,.009)
 }
 block('PlyCase',0,.56,.46,.277,.066,.12,.006)
 block('PlyCase',0,.126,.476,.235,.065,.107,.006)
 block('Blackwood',0,.105,.532,.21,.02,.004)
 for(const x of [-.065,0,.065]){
   rod('Brass',x,.337,.457,.006,.006,.386)
   line('Brass',x,.103,.49,x,.066,.629,.014,.013)
   bead('Brass',x,.068,.64,.046,.019,.083)
 }
 // Hooded reading light clamped to the music rack.
 for(const s of side){
   rod('Brass',s*.091,1.198,.369,.009,.009,.061)
   line('Brass',s*.091,1.219,.369,s*.091,1.249,.482,.009)
 }
 rod('BrassDark',0,1.24,.485,.019,.019,.416,0,0,PI/2)
 block('LampIvory',0,1.223,.486,.394,.006,.021)
 for(const s of side)rod('Brass',s*.207,1.24,.485,.021,.021,.01,0,0,PI/2)
 // A hand-buttoned hide bench. Dent each diamond into the actual seat.
 const zSeat=1.109
 for(const s of side)for(const d of side){
   const x=.279*s,z=zSeat+.131*d
   block('Walnut',x,.211,z,.042,.397,.044,.003)
   block('Brass',x,.018,z,.044,.036,.046,.003)
 }
 block('Blackwood',0,.388,zSeat,.654,.078,.35,.008)
 block('Walnut',0,.426,zSeat,.683,.026,.367,.008)
 for(const s of side){
   rod('Brass',s*.341,.389,zSeat,.01,.01,.04,0,0,PI/2)
   rod('Blackwood',s*.36,.389,zSeat,.029,.029,.017,0,0,PI/2)
 }
 block('LeatherSeat',0,.453,zSeat,.692,.053,.365,.019)
 const cushion=new T.PlaneGeometry(.694,.364,76,42).rotateX(-PI/2)
 const p=cushion.attributes.position
 for(let j=0;j<p.count;j++){
   const x=p.getX(j),z=p.getZ(j)
   const u=x/.139,w=z/.156
   const dx=u-Math.round(u),dz=abs(w)-.5
   const edge=Math.max(abs(x)/.347,abs(z)/.182)
   const crease=(.5+.5*cos(2*PI*(u+w+.5)))**10+(.5+.5*cos(2*PI*(u-w+.5)))**10
   const y=.494-.029*edge**12-.026*Math.exp(-25*(dx*dx+dz*dz))-.0028*crease
   p.setY(j,y)
 }
 cushion.computeVertexNormals()
 put('LeatherSeat',cushion,0,0,zSeat)
 for(const s of side){
   for(let j=-2;j<=2;j++)bead('LeatherCord',j*.139,.468,zSeat+s*.078,.017,.008,.017)
   rod('LeatherCord',0,.462,zSeat+s*.182,.0026,.0026,.69,0,0,PI/2)
   rod('LeatherCord',s*.346,.462,zSeat,.0026,.0026,.364,PI/2)
 }
}
