// A location test in addition to rendered comparisons. A room can look
// identical from the opposite wing, so rendering alone cannot guard this.
import * as T from 'three'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {workshop} from './joinery.mjs'
import {interiorRecipe} from './interior.mjs'
import {portico} from './portico.mjs'
import {gallery} from './gallery.mjs'
import {shack} from './shack.mjs'
import {northEntry} from './north-entry.mjs'
import {northWindows,isNorthWindow} from './north-windows.mjs'
import {landing,upper,stair,concertX} from './north-layout.mjs'
import {type} from './lettering.mjs'

process.chdir(import.meta.dirname + '/..')
const recipe=interiorRecipe(JSON.parse(readFileSync('dist/recipe.json')))
const bays=recipe.objects.filter(([k,,x,,z])=>k==='hArcade'&&isNorthWindow(x,z))
assert.equal(bays.length,6)
assert.ok(bays.every(o=>o[2]<0&&o[4]<0))
const wing=sign=>recipe.objects.find(([,mat,x,,z])=>mat==='hShell'&&x===56.46*sign&&z===-13.9)
const top=o=>o[3]+o[6]/2
assert.ok(top(wing(-1))<upper&&top(wing(1))>upper+4)
assert.ok(recipe.views.Market[2]>20&&recipe.views.Bridge[0]>0)
const group=new T.Group()
const model=workshop(group,{material:opacity=>new T.MeshBasicMaterial({side:T.DoubleSide,transparent:opacity<1})})
const api=model.api
api.word=(...args)=>type(api.box,...args)
api.leaf=()=>{}
for(const [level,build] of [[1,portico],[2,gallery],['lobby',northEntry],[3,shack],['windows',northWindows]]){
  model.level(level)
  build(api)
}
model.flush()
group.updateMatrixWorld(true)
const select=level=>group.children.filter(m=>m.userData.level===level)
function bounds(level){
 const b=new T.Box3()
 for(const mesh of select(level))b.expandByObject(mesh)
 return b
}
const office=bounds('lobby'),club=bounds(3)
assert.ok(office.max.x< -92&&office.min.y>5.60&&office.min.y<landing+.05)
assert.ok(club.max.x< -5&&club.min.x< -95&&club.min.y>10)
const solid=group.children.filter(m=>!m.material.transparent)
const v=(...xyz)=>new T.Vector3(...xyz)
function clear(a,b,objects=solid){
 const start=v(...a),dir=v(...b).sub(start),far=dir.length()
 const ray=new T.Raycaster(start,dir.normalize(),.002,far)
 const hit=ray.intersectObjects(objects,false).find(hit=>!hit.object.material.transparent)
 if(hit)throw Error('Obstructed segment '+a+' to '+b+' by '+hit.object.name+' at '+hit.point.toArray())
}
clear([4.8,7.28,9],[4.8,7.28,5.1])
clear([4.8,7.28,5.1],[-93.36,7.28,5.1])
clear([-93.36,7.28,5.1],[-93.36,7.28,.12])
clear([-93.36,7.28,.12],[-96.3,7.28,.12])
clear([-75.665,11.98,0],[-75.665,11.98,-12.82])
// Test the underside of the bar floor above every tread of the switchback.
const rise=(upper-landing)/26,turn=stair.north+1.242
for(const [n,dir,z] of [[11,-1,-2.31],[13,1,-3.74]]){
 for(let k=0;k<n;k++){
   const x=turn+(dir<0?n-k-.5:k+.5)*.256
   const y=landing+rise*(k+(dir<0?1:13))
   clear([x,y+.02,z],[x,y+1.83,z],select('lobby').concat(select(3)))
 }
}
for(const cx of [concertX-9.6,concertX,concertX+9.6]){
 for(const h of [11.2,12.18,13.17])for(const dx of [-1.75,-.42,.42,1.75])
   clear([cx+dx,h,-20.4],[cx+dx,h,-22],select('windows'))
}
console.log('Verified the north wing and south shell, gallery, reception, 24 stair treads, café to lounge and 36 clear window rays.')
