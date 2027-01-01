import {marineLens} from './marine.mjs'
import {createPyro} from './pyro.mjs'
import {createRain} from './rain.mjs'
import * as T from 'three'

const unit=x=>Math.max(0,Math.min(1,x))
export function waterfrontWeather(world,recipe,moods){
 const pyro=createPyro(world),rain=createRain(world,recipe),lens=marineLens(world,pyro)
 const state={light:'night',fog:0,rain:0,fireworks:true}
 const night={preset:'night',azimuth:252,elevation:29,key:16,fill:31,shadow:78,softness:128,
   tint:'#9bbdff',zenith:'#04081a',horizon:'#203456',clouds:21,haze:6,stars:27,rays:0,bloom:148,ev:0,contact:93}
 moods.night=night
 const mix=(a,b,t)=>a+(b-a)*t
 const hue=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString()
 const halos=world.s.children.filter(o=>o.isSprite&&o.userData.glowIndex!==undefined)
 let showStart=3.93,lightingKey='',pending=false
 function set(values={},time=3.93,preview=false){
   if(Object.hasOwn(moods,values.light))state.light=values.light
   for(const k of ['rain','fog'])if(Number.isFinite(values[k]))state[k]=unit(values[k])
   if(typeof values.fireworks==='boolean'){
     if(!state.fireworks&&values.fireworks)showStart=time
     if(state.fireworks!==values.fireworks)world.invalidateReflection?.()
     state.fireworks=values.fireworks
   }
   if(values.restart){showStart=time;world.invalidateReflection?.()}
   const {light,rain,fog}=state,dark=light==='night'
   const key=[light,rain,fog].join('/')
   if(key===lightingKey){
     if(!preview&&pending){world.lighting.commit();pending=false}
     return
   }
   lightingKey=key
   const base=light==='world'?recipe.lighting:moods[light]
   const overcast=unit(.88*rain+.45*fog)
   const p={...base}
   if(overcast){
     p.zenith=hue(base.zenith,dark?'#0d1726':'#3e566f',overcast)
     p.horizon=hue(base.horizon,dark?'#263759':'#becdd5',overcast)
     p.tint=hue(base.tint,dark?'#b9d6ff':'#cddbeb',overcast)
     p.key=mix(base.key,dark?4:12,Math.sqrt(overcast))
     p.fill=mix(base.fill,dark?36:111,overcast)
     p.clouds=mix(base.clouds,98,Math.sqrt(overcast))
     p.stars=(base.stars||0)*(1-overcast)
     p.rays=(base.rays||0)*(1-overcast)
     p.shadow=mix(base.shadow,22,overcast)
     p.haze=mix(base.haze,14,overcast)
     p.bloom=mix(base.bloom,dark?132:58,overcast)
   }
   world.lighting.apply(p,preview)
   if(!preview)world.lighting.commit()
   pending=preview
   for(const o of halos)o.material.opacity=dark?.54:.29
   world.r.shadowMap.needsUpdate=true
 }
 function update(t){
   const night=+(state.light==='night')
   const power=state.rain*(.92+.05*Math.sin(t*.71)+.03*Math.sin(t*1.31))
   rain.update(t,power,night)
   pyro.update(t-showStart,state.fireworks,night?1:1.31,state.fog)
   lens.update(t,state)
 }
 function dispose(){rain.dispose();pyro.dispose()}
 const draw=world.draw
 world.draw=(time,...args)=>{update(time);return draw(time,...args)}
 set()
 return {state,set,update,dispose,lens,pyro,get start(){return showStart}}
}
