// Domain checks for the teaching illustrations. Nothing here attempts
// to verify a Millennium proof: only the quantities pictured are tested.
import {strict as assert} from 'node:assert'
import {predict} from './observe.mjs'
import {cells,maskDemo,policy,demo,percent,frameMix} from './lesson.mjs'
import {sleeping,localHours,nightLongitude,daylightAt} from './local-night.mjs'
import {flow2} from './vortex.mjs'
import {example} from './gradients.mjs'
import zeta from './zeta.json' with {type:'json'}

assert(Math.abs(predict(.5).updated-.53)<1e-13)
assert.equal(predict(.5).sigma,0)
assert(Math.abs(predict(0).updated-predict(0).old)<.002)
assert(predict(.65).sigma>predict(.55).sigma)
let previous=0,nights=0
for(let frame=7552;frame<=7996;frame++){
 const hr=localHours(frame/60)
 assert(hr>=previous)
 if(sleeping(hr)&&!sleeping(previous))nights++
 for(let i=0;i<12;i++)assert.notEqual(daylightAt(i*15+.17,hr),daylightAt(i*15+180.17,hr))
 previous=hr
}
assert.equal(nights,3)
assert.equal(nightLongitude(24),120)
assert.equal(nightLongitude(48),120)
assert(!sleeping(21.99)&&sleeping(22)&&sleeping(29.99)&&!sleeping(30))
const sum=a=>a.reduce((p,v)=>p+v,0)
for(let [i,p]of maskDemo.entries()){
 assert(Math.abs(sum(p)-1)<1e-12)
 assert(p.slice(i+1).every(v=>v===0))
 assert.equal(sum(cells[i]),100)
}
for(let [i,[p,loss]]of demo.entries()){
 assert(Math.abs(loss+Math.log(p))<1e-12)
 if(i)assert(loss<demo[i-1][1])
}
for(let [i,p]of policy.entries()){
 assert(Math.abs(sum(p)-1)<1e-12)
 if(i)assert(p[1]>policy[i-1][1])
}
for(const trace of [policy,example.map(e=>e.a[4])]){
 for(let k=0;k<=120;k++){
  const p=frameMix(trace,k/120)
  assert(p.every(v=>v>=0&&v<=1))
  assert(Math.abs(sum(p)-1)<1e-12)
  assert.equal(sum(percent(p)),100)
 }
}
assert.equal(zeta.grid.length,zeta.width*zeta.height)
assert.equal(zeta.zeros.length,10)
assert(zeta.zeros.every((x,i)=>x>zeta.low&&x<zeta.high&&(!i||x>zeta.zeros[i-1])))
assert(Math.abs(zeta.zeros[0]-14.1347251417347)<1e-11)

const {exp,sin,cos,max,abs}=Math
// A forced and an unforced velocity on a 2π-periodic square. Verify both
// momentum components at each point using finite differences, not the
// analytic cancellations used to design the velocity.
let peakDivergence=0,peakMomentum=0
const nu=.024,h=.000127
for(let forced of [false,true]){
 const amp=t=>forced?1-exp(-t):exp(-2*nu*t)
 const velocity=(x,y,t)=>flow2(x,y).map(v=>v*amp(t))
 const p=(x,y,t)=>.25*amp(t)**2*(cos(2*x)+cos(2*y))
 for(let i=0;i<97;i++){
  const x=i*.478,y=i*.313,t=i*.076
  const u=velocity(x,y,t)
  const px=velocity(x+h,y,t),mx=velocity(x-h,y,t),py=velocity(x,y+h,t),my=velocity(x,y-h,t)
  peakDivergence=max(peakDivergence,abs((px[0]-mx[0]+py[1]-my[1])/(2*h)))
  for(let k=0;k<2;k++){
   const ut=(velocity(x,y,t+h)[k]-velocity(x,y,t-h)[k])/(2*h)
   const unabla=(u[0]*(px[k]-mx[k])+u[1]*(py[k]-my[k]))/(2*h)
   const lap=(px[k]+mx[k]+py[k]+my[k]-4*u[k])/(h*h)
   const grad=(k?(p(x,y+h,t)-p(x,y-h,t)):(p(x+h,y,t)-p(x-h,y,t)))/(2*h)
   const force=forced?(exp(-t)+2*nu*amp(t))*flow2(x,y)[k]:0
   peakMomentum=max(peakMomentum,abs(ut+unabla-nu*lap+grad-force))
  }
 }
 if(forced)assert.equal(amp(0),0)
 else assert.equal((100*amp(2.47)**2).toFixed(1),'78.9')
}
assert(peakDivergence<1e-8&&peakMomentum<1e-6)
console.log('PASS | masked attention / cross-entropy / expected reward / zeta data')
console.log('PASS | peak numerical errors, divergence',peakDivergence,'momentum',peakMomentum)
