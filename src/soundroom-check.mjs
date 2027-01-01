import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {grand} from './piano.mjs'
import {workshop} from './joinery.mjs'
import {shack} from './shack.mjs'
process.chdir(import.meta.dirname + '/..')
const model=workshop(new T.Group(),{material:()=>new T.MeshBasicMaterial()})
const api=model.api, positions=[],casters=[],sharps=[],white=[],seatFeet=[]
api.word=()=>{}
api.leaf=()=>{}
shack(api)
const track={...api}
for(const key of ['box','cyl','round','mesh','beam','ball']){
 track[key]=(name,...args)=>{
   api[key](name,...args)
   if(name==='shIvories'&&key==='mesh')white.push(args[1])
   if(name==='shBlackwood'&&key==='round'&&args[3]===.0125)sharps.push(args[0])
   if(name==='shBrass'&&key==='cyl'&&args[3]===.026&&args[5]===.019)casters.push(args[1]-.026)
   if(name==='shBrass'&&key==='round'&&args[3]===.044)seatFeet.push(args[1]-args[4]/2)
   positions.push(name)
 }
}
grand(track,0,0,0)
assert.equal(white.length,52)
assert.equal(sharps.length,36)
assert.equal(casters.length,6)
assert.equal(seatFeet.length,4)
for(const y of [...casters,...seatFeet])assert.ok(Math.abs(y-(10.378+.014))<1e-6)
const groups=[0]
for(const x of sharps){
 const i=white.findIndex(w=>w>x)
 assert.ok(i>0)
 assert.ok(Math.abs(x-(white[i-1]+white[i])*.5)<1e-6)
 if(i>1&&!sharps.some(p=>Math.abs(p-x+1.22/52)<1.e-6))groups.push(0)
 groups[groups.length-1]++
}
assert.deepEqual(groups,[1,...Array.from({length:7},()=>[2,3]).flat()])
model.flush()
const group=new T.Group(),room=workshop(group,{material:()=>new T.MeshBasicMaterial()})
room.api.word=()=>{}
room.api.leaf=()=>{}
shack(room.api)
room.flush()
for(const o of group.children){
 for(const a of Object.values(o.geometry.attributes))assert.ok(a.array.every(Number.isFinite))
 if(o.instanceMatrix)assert.ok(o.instanceMatrix.array.every(Number.isFinite))
}
const html=readFileSync('dist/index.html','utf8')
assert.ok(!/data:image\/|<img\s|<script[^>]+src=/i.test(html))
const recipe=JSON.parse(readFileSync('dist/recipe.json','utf8'))
assert.ok(!recipe.textureSets&&Object.values(recipe.surfaces).every(s=>['water','plain'].includes(s.kind)&&!s.layer&&!s.textureSet&&!s.bump))
console.log('88 keys, sharp groups, casters, bench contact, finite positions, map-free materials. Piano placements',positions.length)
