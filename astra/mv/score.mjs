import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {Page,loadInks} from './kit.mjs'
import {intro,captions} from './intro.mjs'
export {loadInks}
import {early} from './early.mjs'
import {chorus} from './chorus.mjs'
import {proof} from './proof.mjs'
import {relay} from './relay.mjs'
import {finale} from './finale.mjs'
import {coda} from './coda.mjs'
const clips=[
 [0,'first-token',intro],
 [8,'her-name',intro,'grid',.25],
 [16,'paper',intro,'diag',.235],
 [24,'window',intro,'scan',.22],
 [32,'scatter',intro,'dissolve',.343],
 [44,'title',intro,'glitch',.21],
 [56,'world',intro,'circle',.37],
 [64,'context',early,'winpop',0.23],
 [72,'sentence',early,'cut',0],
 [80,'follow-up',early,'scan',0.154],
 [88,'reward',early,'cut',0],
 [96,'tuning',early,'slices',0.214],
 [104.5,'ranking',early,'push',0.172],
 [110.95,'backward',early,'circle',0.19],
 [119,'understand',early,'cut',0],
 [128,'run',chorus,'grid',0.21],
 [134,'million',chorus,'zoom',0.155],
 [136,'input',chorus,'slices',0.115],
 [142,'see',chorus,'circle',0.206],
 [144,'tokens',chorus,'diag',0.224],
 [149.5,'calculate',chorus,'glitch',0.155],
 [152,'return',chorus,'slices',0.16],
 [160,'flow',chorus,'winclose',0.263],
 [168,'critical',chorus,'scan',0.24],
 [176,'explain',chorus,'zoom',0.215],
 [184,'first',chorus,'diag',0.22],
 [192,'qa',proof,'circle',0.28],
 [199,'check',proof,'grid',0.2],
 [207,'voices',proof,'slices',0.18],
 [216,'qed',proof,'diag',0.245],
 [224,'doubt',proof,'winclose',0.31],
 [232,'inspect',proof,'glitch',0.17],
 [240,'relay',proof,'scan',0.19],
 [253,'onemore',proof,'glitch',0.135],
 [256,'log',relay,'scan',0.12],
 [264,'handoff',relay,'diag',0.185],
 [272,'night',relay,'slices',0.161],
 [288,'dispatch',relay,'fade',0.338],
 [300,'weave',relay,'zoom',0.57],
 [320,'loop',relay,'glitch',0.245],
 [344,'teach',relay,'grid',0.158],
 [352,'together',finale,'slices',0.178],
 [356,'minds',finale,'dissolve',0.186],
 [363.13,'transmit',finale,'zoom',0.167],
 [368,'next',finale,'glitch',0.227],
 [376,'lift',finale,'diag',0.174],
 [384,'drafting',finale,'circle',0.158],
 [392,'sky',finale,'slices',0.206],
 [400,'reason',finale,'scan',0.165],
 [408,'flight',finale,'circle',0.263],
 [415.5,'ascent',coda,'circle',0.197],
 [424,'credits',coda,'winclose',0.408],
 [437,'home',coda,'scan',0.36],
 [446,'ask',coda,'fade',0.22],
]
import {panorama} from './flight.mjs'
export function score(env){
 if(env.lab==='wings')return [{
  id:'wings-print',start:0,end:env.features.duration+.01,
  render(c,t,f){
   c.setPal('on')
   const d=new Page(c,t,f,env)
   d.fx.glow=.116;d.fx.vignette=.6;d.fx.scan=.23;d.fx.aberration=.00006
   panorama(d,t,true)
  }
 }]
 let queue=clips.map(([qn,id,fn,type='cut',dur=0],n)=>{
   let at=qn===0?0:B(qn),stop=n+1===clips.length?env.features.duration+.01:B(clips[n+1][0])
   let info={at,stop,n,id}
   return {...info,start:at-dur,end:stop,enter:{type,dir:(n+2)%4,x:.5,y:.45,bands:12,size:.91},state:'on',moment:id,
    render(c,t,f){
     c.setPal('on')
     let d=new Page(c,t,f,env,info)
     d.background()
     d.fx.glow=.23+.12*f.lowEnv
     d.fx.bloomThreshold=.62
     d.fx.bright=1+.012*f.onsetPulse
     d.fx.scan=.84
     d.fx.aberration=.00034
     fn(d)
    }}
 })
 const hud={id:'vocal clock',start:0,end:env.features.duration+.1,overlay:true,render(c,t,f){
  const d=new Page(c,t,f,env);captions(d)
 }}
 return queue.concat([hud])
}
