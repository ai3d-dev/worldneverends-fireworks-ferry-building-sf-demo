import {cafePose} from './north-layout.mjs'
import {interior,interiorRecipe} from './interior.mjs'
import {waterfrontWeather} from './weather.mjs'
import {composeVisit} from 'wne-scene'
import {finishMaterials} from './detail.mjs'
import {breeze} from './breeze.mjs'
import * as T from 'three'
const by=id=>document.getElementById(id)
const recipe=JSON.parse(by('recipe').textContent)
const moods={
 world:{preset:'world'},east:{...recipe.lighting,azimuth:63,elevation:19,key:145,fill:79,tint:'#ffda9e',zenith:'#246db0',horizon:'#b6d0de',clouds:23,haze:7},
 low:{...recipe.lighting,azimuth:245,elevation:13,key:162,fill:68,tint:'#ffba78',zenith:'#43648c',horizon:'#ffd0a0',clouds:24,haze:8,bloom:45}
}
async function visit(){
 const shown=interiorRecipe(recipe)
 const world=await composeVisit(shown)
 const {s,r,c}=world,el=r.domElement
 const fx=waterfrontWeather(world,recipe,moods)
 const details=finishMaterials(world,recipe,fx.lens)
 const trees=await breeze(world,recipe)
 const inside=interior(world,fx,shown)
 const aim=(x,y,z,X,Y,Z)=>[x,y,z,Math.atan2(x-X,z-Z),Math.atan2(Y-y,Math.hypot(x-X,z-Z))]
 const shots={
   Show:aim(-31,65,153,-14,48,-6),
   Jetty:aim(12,16,-68,8,71,-313),
   Quay:aim(-13.1,1.64,38.28,13,4.16,27.5),
   Bank:aim(82,71,-217,0,37,40),
   Board:aim(.24,1.74,.48,0,3.43,-3.97),
   Nave:recipe.views.Nave,
   Bakery:aim(-3.15,1.58,1.05,-7.3,1.62,5.46),
   Atrium:aim(37.95,1.68,-1.76,21.84,4.7,.8),
   Grand:aim(-17,7.35,1,10,10,0),
   Seal:aim(0,12.85,2.2,0,5.65,0),
   Gallery:aim(42,7.23,4.9,18,8.9,0),
   Office:aim(.06,1.71,31.93,0,3.4,19.99),
   Lift:aim(-7.0,1.686,24.66,-7.1,1.775,14),
   Stair:aim(4.811,1.686,18.56,4.816,4.33,11),
   Landing:aim(4.78,7.25,8.53,4.79,7.69,0),
   North:aim(3.8,7.29,5.1,-22,8.6,1.4),
   Walk:aim(-53.3,7.297,5.12,-92,7.81,3.34),
   Reception:aim(-93.37,7.146,.075,-96.34,6.922,.105),
   Rise:aim(-92.99,7.18,-2.388,-96.02,8.01,-2.624),
   Upper:aim(-94.89,10.846,-3.711,-90.124,12,-1.92),
   Shack:aim(...cafePose([80.1,11.98,-.7,89.8,12.58,0])),
   Counter:aim(...cafePose([81.54,11.84,-3.42,87.85,11.69,-.36])),
   Joinery:aim(...cafePose([82.1,11.91,3.31,87.82,11.55,.15])),
   Case:aim(...cafePose([85.96,11.73,-3.7,87.53,11.48,-2.69])),
   Threshold:aim(-75.82,11.87,1.228,-75.55,11.95,-13.13),
   Lounge:aim(-81.28,11.94,-13.445,-81.41,11.785,-17.34),
   Piano:aim(-83.73,11.774,-14.19,-81.44,11.51,-17.42),
   Keys:aim(-82.3,11.568,-16.359,-81.751,11.145,-17.386),
   Strings:aim(-81.563,12.052,-15.669,-81.26,11.259,-17.29),
   Bent:aim(-80.13,11.957,-14.7,-81.381,11.283,-17.375),
   Stereo:aim(-93.66,11.62,-18.24,-95.21,11.06,-16.42),
   Salon:aim(-84.05,11.755,-13.493,-81.82,11.722,-18.13),
   Seated:aim(-75.79,11.56,-14.8,-73.43,11.34,-17.54),
   Table:aim(-74.92,11.47,-15.49,-73.66,11.02,-17.23),
   ...recipe.views,
   Passage:aim(.05,1.69,15.94,.01,2.63,-4.0)}
 const keys=new Set(),names=Object.keys(shots)
 const labels={Piano:'3 · Plywood grand',Keys:'3 · Keyboard',Strings:'3 · Soundboard',Bent:'3 · Curved rim',Stereo:'3 · Record cabinet',Salon:'3 · Listening lounge',Bakery:'1 · Bread counter',Atrium:'1 · Under the skylight',Counter:'3 · Coffee island',Joinery:'3 · Oak counter',Case:'3 · Pastry case',Seated:'3 · Lounge seating',Table:'3 · Coffee table',Board:'1 · Ferry departures',Grand:'2 · Grand Hall',Seal:'2 · Great Seal',Gallery:'2 · Overlook',Office:'1 · Clock tower entrances',Lift:'1 · Office lobby',Stair:'1 · Grand stair',Landing:'2 · Grand Hall landing',North:'2 · Turn left · North',Walk:'2 · North gallery',Reception:'2 · SHACK15 lobby',Rise:'2 · Club staircase',Upper:'3 · Stair landing',Shack:'3 · SHACK15 café',Threshold:'3 · Through the arch',Lounge:'3 · Bay lounge',Show:'Tower and bay',Jetty:'Open water',Quay:'Along the arcade',Bank:'Above the fog',Arrival:'The Embarcadero',Garden:'Palm canopy',Market:'Market Street',Close:'Clock face',Side:'Bell tower',Destination:'Ferry Plaza',Arcade:'The portico',Piers:'South terminal',Waterline:'At the waterline',Financial:'Financial District',Rincon:'Rincon Hill',Boulevard:'F Line',Bridge:'Bay Bridge',Ferry:'Golden Gate ferries',Embarcadero:'Embarcadero Center',Port:'Port of San Francisco',Nave:'1 · Marketplace',Passage:'Market entrance',Crown:'The lantern',Stalls:'Farmers market'}
 const hidden=()=>{
   const h=document.body.classList.toggle('hide')
   for(const panel of document.querySelectorAll('header,footer'))panel.inert=h
   if(h)document.activeElement?.blur()
 }
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let t=3.93,active=0,pause=reduced.matches,dirty=true,last=0,pointer=null
 const velocity=new T.Vector3(),dest=new T.Vector3()
 const lens=()=>{
  const name=names[active]
  const beam=({Jetty:59,Shack:54,Office:61,Lift:57,Stair:68,Landing:68,Threshold:64,North:60,Walk:61,Grand:61,Reception:64,Rise:66,Upper:64,Gallery:61,Lounge:59,Nave:61,
    Piano:52,Keys:40,Strings:42,Bent:47,Stereo:44,Salon:52,Bakery:57,Atrium:62,Counter:56,Joinery:55,Case:43,Seated:51,Table:41})[name]||46
  const frame=name==='Jetty'?.87:name==='Board'?.36:.56
  c.fov=Math.min(99,Math.max(beam,2*Math.atan(frame/c.aspect)*180/Math.PI))
  c.updateProjectionMatrix()
 }
 const aspect=()=>{
  const w=innerWidth,h=innerHeight
  const k=Math.min(devicePixelRatio,Math.sqrt(2457600/(w*h)))
  r.setSize(Math.round(w*k),Math.round(h*k),false)
  c.aspect=w/h
  c.near=.32
  lens()
  dirty=true
 }
 const select=by('stop')
 for(const key of names)select.add(new Option(labels[key]||key,key))
 function go(index){
  active=(index+names.length)%names.length
  const name=names[active],p=shots[name]
  lens()
  select.value=name
  const step={
    Office:'Facing the Ferry Building · North is on your left',
    Lift:'Office elevators · Left of the marketplace',
    Stair:'The stone staircase also leads to the second floor',
    Landing:'Turn left as you enter the Grand Hall',
    North:'Look north along the second-floor gallery',
    Walk:'Keep going along the gallery to the far end of the hall',
    Reception:'SHACK15 · Second-floor reception',
    Rise:'The stairs beside reception lead to the upper floor',
    Upper:'Upper floor · Café and bay lounge'
  }[name]
  by('hint').textContent=step?step+'   →':defaultHint
  by('hint').classList.toggle('route',!!step)
  by('idx').textContent=String(active+1).padStart(2,'0')+' / '+names.length
  c.position.set(...p.slice(0,3))
  c.rotation.set(p[4],p[3],0,'YXZ')
  velocity.set(0,0,0)
  dirty=true
 }
 function play(value){
  pause=value;by('pause').textContent=pause?'Play':'Pause';dirty=true
 }
 function light(key){
  weather({light:key})
  dirty=true
 }
 const state=fx.state
 function weather(values={},preview=false){
   fx.set(values,t,preview)
   by('light').value=state.light
   for(const id of ['fog','rain']){
     by(id).value=Math.round(state[id]*100)
     by(id+'Val').textContent=by(id).value+'%'
     by(id+'Toggle').setAttribute('aria-pressed',String(state[id]>0))
     by(id).style.setProperty('--pct',by(id).value+'%')
   }
   by('fireworks').setAttribute('aria-pressed',String(state.fireworks))
   dirty=true
 }
 function toggleShow(){
    const on=!state.fireworks
    weather({fireworks:on,...on?{light:'night'}:{}})
    if(on&&!['Jetty','Show','Market','Arrival','Crown'].includes(names[active]))go(0)
 }
 function toggle(k){weather({[k]:state[k]>0?0:(k==='fog'?.59:.86)})}
 for(const id of ['fog','rain']){
   by(id+'Toggle').onclick=()=>toggle(id)
   by(id).oninput=e=>weather({[id]:Number(e.target.value)/100},true)
   by(id).onchange=()=>weather()
 }
 by('fireworks').onclick=toggleShow
 by('replay').onclick=()=>{weather({fireworks:true,light:'night',restart:true});go(0);play(false)}
 by('clear').onclick=()=>{weather({fireworks:false,rain:0,fog:0,light:'world'});go(names.indexOf('Arrival'))}
 document.body.prepend(el)
 function visitHall(){
   weather({light:'world',rain:0,fog:0,fireworks:false})
   go(names.indexOf('Board'))
 }
 by('inside').onclick=visitHall
 by('club').onclick=()=>{
   weather({light:'world',rain:0,fog:0,fireworks:false})
   go(names.indexOf('Office'))
 }
 by('prev').onclick=()=>go(active-1)
 by('next').onclick=()=>go(active+1)
 select.onchange=()=>go(names.indexOf(select.value))
 by('pause').onclick=()=>play(!pause)
 by('hide').onclick=hidden
 by('light').onchange=e=>light(e.target.value)
 window.addEventListener('resize',aspect)
 window.addEventListener('blur',()=>{keys.clear();pointer=null})
 el.onpointerdown=e=>{pointer=[e.clientX,e.clientY,e.pointerId,e.clientX,e.clientY];el.setPointerCapture(e.pointerId);document.activeElement?.blur()}
 el.onpointermove=e=>{
  if(!pointer||pointer[2]!==e.pointerId)return
  c.rotation.y-=(e.clientX-pointer[0])*.0028
  c.rotation.x=T.MathUtils.clamp(c.rotation.x-(e.clientY-pointer[1])*.0028,-1.53,1.53)
  pointer=[e.clientX,e.clientY,e.pointerId,pointer[3],pointer[4]]
  dirty=true
 }
 el.onpointerup=e=>{
  if(pointer&&document.body.classList.contains('hide')&&Math.hypot(pointer[3]-e.clientX,pointer[4]-e.clientY)<3)hidden()
  pointer=null
 }
 el.onpointercancel=()=>{pointer=null}
 el.addEventListener('wheel',e=>{
  e.preventDefault()
  const speed=c.position.distanceTo(new T.Vector3(0,22,0))<64?.009:.038
  c.translateZ(T.MathUtils.clamp(e.deltaY,-180,180)*speed)
  dirty=true
 },{passive:false})
 window.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return
  if(['SELECT','INPUT'].includes(e.target.tagName)&&!['KeyH','KeyI','KeyF','Space'].includes(e.code))return
  if(e.code==='Space'&&e.target.tagName==='BUTTON')return
  if(e.repeat&&['Space','KeyH','KeyF','KeyR','KeyG','ArrowRight','ArrowLeft'].includes(e.code))return
  if(e.code==='KeyH')hidden()
  if(e.code==='KeyI')visitHall()
  if(e.code==='KeyF')toggleShow()
  if(e.code==='KeyR')toggle('rain')
  if(e.code==='KeyG')toggle('fog')
  if(e.code==='Space'){e.preventDefault();play(!pause)}
  if(e.code==='ArrowLeft')go(active-1)
  if(e.code==='ArrowRight')go(active+1)
  if(e.code==='Home')go(0)
  if(/^Digit[1-9]$/.test(e.code))go(Number(e.key)-1)
  keys.add(e.code)
 }
 window.onkeyup=e=>keys.delete(e.code)
 const pressed=k=>+keys.has('Key'+k)
 let frames=0
 function frame(now){
  const dt=Math.min(Math.max(0,(now-last)/1000),.065);last=now
  dest.set(pressed('D')-pressed('A'),0,pressed('S')-pressed('W')).applyQuaternion(c.quaternion)
  dest.y+=pressed('E')-pressed('Q')
  const pos=c.position,near=Math.max(Math.abs(pos.x)-102,Math.abs(pos.z)-25,pos.y-72)
  const speed=(3+Math.max(0,Math.min(near*.195,18)))*(keys.has('ShiftLeft')||keys.has('ShiftRight')?4:1)
  velocity.lerp(dest.normalize().multiplyScalar(speed),reduced.matches?1:1-Math.exp(-dt*10))
  if(velocity.lengthSq()>.0001){
   pos.addScaledVector(velocity,dt)
   dirty=true
  }
  pos.y=Math.max(pos.y,pos.z< -36?-1.42:.65)
  if(dirty||!pause){
   if(!pause){t+=dt;trees.update(t)}
   world.draw(t,false,false)
   frames++
   dirty=false
  }
  requestAnimationFrame(frame)
 }
 if(matchMedia('(pointer:coarse)').matches)by('hint').textContent='Drag to look · Choose a view below · Tap the scene to restore hidden controls'
 const defaultHint=by('hint').textContent
 const studio=document.body.hasAttribute('data-studio')
 const entry=names.includes(location.hash.slice(1))?location.hash.slice(1):studio?'Piano':'Show'
 aspect();go(names.indexOf(entry))
 weather(studio||labels[entry]?.match(/^[123] ·/)?{light:'world',fireworks:false}:{})
 play(pause)
 frame(performance.now())
 by('load').hidden=true
 window.addEventListener('pagehide',e=>{if(!e.persisted){fx.dispose();trees.dispose();world.dispose()}})
 window.harbor={world,inside,trees,go,play,names,light,details,fx,weather,shots,get frames(){return frames},get time(){return t},get paused(){return pause}}
}
visit().catch(e=>{by('status').textContent='Could not start the waterfront. '+e.message;console.error(e)})
