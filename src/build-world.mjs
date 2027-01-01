import {createHash} from 'node:crypto'
import {writeFileSync,existsSync} from 'node:fs'
import {materializeForms} from '../runtime/wne-browser.mjs'
import {Euler,Quaternion,Vector3} from 'three'

process.chdir(import.meta.dirname)
const seed=18980404
let r=seed
const random=()=>((r=Math.imul(r,1664525)+1013904223)>>>0)/4294967296
// The flight player expands the far plane to include the full measured city.
const k=1, units=v=>Number((k*v).toFixed(6)), rot=t=>Number(t.toFixed(7))
const objects=[], materials={}, surfaces={}, slots={}, programs={}, lights=[], features=[], views={}, animation=[]
function mat(name,color,roughness=.65,metalness=0,physical={specularIntensity:.94}){
 if(materials[name])throw Error('duplicate '+name)
 materials[name]=color
 surfaces[name]={kind:'plain',scale:1,bump:0,roughness,metalness,physical}
 return name
}
function put(name,m,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
 const data=[name,m,...[x,y,z,sx,sy,sz].map(units)]
 if(rx||ry||rz)data.push(...[rx,ry,rz].map(rot))
 if(!materials[m]||!data.slice(2).every(Number.isFinite)||Math.min(sx,sy,sz)<=0)throw Error(JSON.stringify(data))
 return objects.push(data)-1
}
const box=(...args)=>put('box',...args),cyl=(...args)=>put('cyl',...args)
function beam(m,x,y,z,X,Y,Z,w,d=w){
 const a=new Vector3(X-x,Y-y,Z-z),len=a.length()
 const q=new Quaternion().setFromUnitVectors(new Vector3(0,1,0),a.normalize())
 const e=new Euler().setFromQuaternion(q)
 return box(m,(X+x)/2,(Y+y)/2,(Z+z)/2,w,len,d,e.x,e.y,e.z)
}
function program(name,m,s){
 if(programs[name])throw Error('duplicate '+name)
 if(m.length)slots[name]=m
 programs[name]=s.replace(/\/\/[^\n]*/g,'').replace(/\s+/g,' ').trim()
 return name
}
function feature(description,indices){
 if(indices.length)features.push({description,objects:Array.from(new Set(indices)).slice(0,30)})
}
function view(name,x,y,z,X,Y,Z){
 views[name]=[...[x,y,z].map(units),rot(Math.atan2(x-X,z-Z)),rot(Math.atan2(Y-y,Math.hypot(z-Z,x-X)))]
}
const api={mat,box,cyl,put,program,beam,feature,view,random,objects,animation}
const modules={

 coast:'Piers and ferry slips project out from the apron behind the building, with marine piles and timber fenders.',
 street:'The Embarcadero runs along the front of the building, with an island between the rails and broad pedestrian crosswalks.',
 vegetation:'Feather palms line the divided roadway and plaza opposite the Ferry Building.',
 market:'Farmers market tents',
 fleet:'Passenger ferries berth by the terminal, their high white wheelhouses over dark hulls.',
 bridge:'The western suspension crossing of the Bay Bridge rises south of the terminal.',
 hall:'Arched wings flank the entrance pavilion and continue the length of the marketplace.',
 tower:'Four clock dials face out from the square shaft below the stepped belfry and spire.',
 finish:'The clock shaft rises in courses of dressed stone above a standing seam roof with flashing and clerestory glazing bars.',
 district:'The Embarcadero Center and Financial District rise behind the west end of the Market Street axis.'
}
const counts={}
for(const [name,desc] of Object.entries(modules)){
 if(!existsSync(name+'.mjs')){if(!process.env.PARTIAL)throw Error('Missing '+name);continue}
 const start=objects.length,n=features.length
 if(process.env.OMIT?.split(',').includes(name))continue; const mod=await import('./'+name+'.mjs')
 r=seed+name.charCodeAt(0);mod[name](api)
 const ids=objects.slice(start).map((o,i)=>start+i)
 counts[name]=[start,objects.length]
 if(features.length===n){
  const picks=new Set()
  for(const i of ids)if(programs[objects[i][0]]&&!Array.from(picks).some(j=>objects[j][0]===objects[i][0]))picks.add(i)
  for(let j=0;j<14;j++)picks.add(ids[Math.floor(j/14*ids.length)])
  feature(desc,[...picks])
 }
}
const forms='units("mm")\nbox = box(1000,1000,1000)\ncyl = cyl(500,1000,segs=24)\npole = cyl(500,1000,segs=8)\ncap = cone(707.106781,0,1000,segs=4) | rot(0,0,45)\norb = sphere(500,segs=10,rings=6)\n'
const entry='forms.pipe'
const contribution={name:'OpenAI Codex',model:'gpt-6.3-astra',role:'Reference research, procedural architecture, city blocks, palms, transit, vessels, waterfront, lighting and flight views'}
view('Arrival',-76,30,133,0,30,12)
view('Garden',-9,8.15,45,-21,10.6,38.5)
view('Market',-2,1.66,123,0,30,22)
view('Arcade',15,1.67,31,-5,5,21)
view('Passage',0,1.65,17,0,3,-20)
view('Close',0,38,32.35,0,38,22)
view('Side',16.5,42.2,37,0,38,22)
view('Destination',0,11,-163,0,33,0)
view('Waterline',-36,2,-114,-8,21,0)
view('Nave',0,1.8,0,40,5.41,0)
view('Port',0,12.8,-67.6,0,17.2,-21.55)
view('Piers',138,62,-137,3,14,10)
view('Boulevard',110,6,49,5,11,40)
view('Financial',-202,115,-190,-60,68,225)
view('Rincon',312,130,12,240,68,450)
view('Embarcadero',-374,85,-52,-160,66,193)
view('Stalls',-13,1.68,34,-36,3.18,26)
view('Ferry',76,14,-171,-1,35,0)
view('Crown',59,49,116,-3,37,10)
view('Bridge',160,38,-70,814,39,-330)
const point=views.Arrival, spawn=[point[0],point[1]-1.6,...point.slice(2)]
const lighting={preset:'world',azimuth:236,elevation:29,key:146,fill:81,tint:'#ffdfb6',zenith:'#1367ae',horizon:'#c8dce8',clouds:17,haze:5,shadow:97,softness:95,ev:0,contact:100,bloom:27,rays:12,fog:0}
const recipe={version:1,coord:'0,-3',title:'San Francisco · The Ferry Building',description:'Fly over the Embarcadero, follow the streetcars to the clock tower and cross the market hall to the ferry slips. A procedural interpretation of the San Francisco waterfront at full scale, with a condensed skyline and surrounding streets.',credit:'Procedural reconstruction with OpenAI Codex',citation:{ai:[contribution]},rights:'Original procedural reconstruction. Scene sources and recipe are released under the MIT license.',editPolicy:'open',parent:null,engine:'wne-forms-v1',seed,units:'m',entry,sources:{[entry]:forms},hashes:{[entry]:createHash('sha256').update(forms).digest('hex')},
 references:[{kind:'github',url:'https://github.com/diffusionstudio/procedural-webgpu-vegitation/tree/0aa45e9ddb3008472da2518be7f75d680aa9022c'},...['https://tile.loc.gov/storage-services/master/pnp/habshaer/ca/ca0600/ca0641/data/ca0641data.pdf','https://www.sfport.com/media/9505/download','https://commons.wikimedia.org/wiki/File:Clock_of_Ferry_Building_in_San_Francisco.jpg','https://commons.wikimedia.org/wiki/File:Ferry_Building_from_Coit_Tower.jpg'].map(url=>({kind:'website',url}))],
 materials,surfaces,programs,slots,objects,lights,animation,lighting,style:{version:1,preset:'cinematic',palette:'original',framing:[46,0]},environment:{sky:'#bddcfa',sun:'#ffe3b2',haze:.00075,ambient:1.4,exposure:1},
 physics:{pools:[],flight:{speed:24,zones:[{center:[0,20,4],size:[216,104,72],speed:4.2,transition:72}]}},
 navigation:'fly',spawn,views,floors:[[0,0,201,45.6,0],[0,34,240,22.4,0],[0,-34,232,22.4,0]],walls:[],mini:[0,21.6,4,192,.6,.28]}
if(surfaces.ocean){delete surfaces.ocean.physical;surfaces.ocean.kind='water'}
const {parts: compiled}=materializeForms({source:forms,programs,seed})
const parts=new Map(compiled.map(p=>[p.name,p]))
let fuel=0,vertices=0
for(const p of parts.values())if(p.fuel){fuel+=p.fuel; vertices+=p.position.length/3; console.log(p.name,p.fuel,p.position.length/3,p.index.length/3)}
for(const [name,[a,b]] of Object.entries(counts))console.log(name,a,b-a,objects.slice(a,b).reduce((v,o)=>v+parts.get(o[0]).index.length/3,0))
console.log({fuel,vertices,materials:Object.keys(materials).length,objects:objects.length,programs:JSON.stringify(programs).length,bytes:JSON.stringify(recipe).length})
writeFileSync('../'+entry,forms)
const {sources,...manifest}=recipe
writeFileSync('../world.json',JSON.stringify(manifest)+'\n')
