import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
// An illustrative periodic 2D Taylor–Green flow, not the theorem pictured
// earlier. Passive tracers follow the exact decaying velocity field.
// dτ/dt = exp(-2νt) removes the scalar decay term from the path ODE.
const nu=.024,step=.05,count=2260,samples=222
export const flow2=(x,y)=>[sin(x)*cos(y),-cos(x)*sin(y)]
function rk4(x,y){
 const [a,b]=flow2(x,y),[c,d]=flow2(x+a*step/2,y+b*step/2)
 const [e,f]=flow2(x+c*step/2,y+d*step/2)
 const [g,h]=flow2(x+e*step,y+f*step)
 return [x+step*(a+2*c+2*e+g)/6,y+step*(b+2*d+2*f+h)/6]
}

// Companion to the decaying test case. The exact field is u = a(t) w,
// w = flow2, a = 1 − exp(−t). Then f = (a' + 2νa) w, and the
// nonlinear term cancels ∇p. Integrate at τ = t − 1 + exp(−t).
// This scene only illustrates forcing. It does not simulate the 3D theorem.
export function forced(d){
 const time=max(0,d.age)*2.05
 const scale=144,alpha=1-exp(-time)
 const frame=(time-1+exp(-time))/step
 const n=floor(frame),f=frame-n,paths=advect()
 d.clip(782,133,1138,435)
 d.sub(1340,359,scale)
 const g=d.g
 g.lineCap='round'
 for(let k=0;k<6;k++){
  const c=[A,P,V,L,P,V][k]
  g.beginPath()
  for(let i=k;i<paths.length;i+=6){
   const a=paths[i],j0=max(0,n-13)
   for(let j=j0;j<=n;j++){
    const x=mix(a[2*j],a[2*j+2],f),y=-mix(a[2*j+1],a[2*j+3],f)
    if(j===j0)g.moveTo(x,y);else g.lineTo(x,y)
   }
  }
  g.lineWidth=(k%3===0?2.96:1.86)/scale;g.globalAlpha=(k<3?.82:.55)*alpha;g.strokeStyle=c;g.stroke();g.globalAlpha=1
 }
 for(let i=0;i<paths.length;i+=2){
  const a=paths[i],x=mix(a[2*n],a[2*n+2],f),y=-mix(a[2*n+1],a[2*n+3],f)
  d.disk(x,y,(i%11?2.4:4)/scale,i%3?P:A,0,.78)
 }
 d.end();d.end()
 d.text('FROM REST   /   FORCED 2D FLOW',846,89,25,L,mono,700)
 d.label('t = '+time.toFixed(2),1849,88,A,22,'right')
}
let tracers
function advect(){
 if(tracers)return tracers
 tracers=Array.from({length:count},(_,i)=>{
  let x=(rnd(i*13+17)-.5)*15.17,y=(rnd(i*37+89)-.5)*7.38
  let pts=new Float32Array(2*samples)
  for(let k=0;k<samples;k++){
   pts[k*2]=x;pts[k*2+1]=y
   ;[x,y]=rk4(x,y)
  }
  return pts
 })
 return tracers
}
export function dispatch(d){
 const {t,u,g,b,age}=d
 const time=max(0,age)*1.83,idx=13+(1-exp(-2*nu*time))/(2*nu*step)
 const n=floor(idx),f=idx-n
 const start=ease(age,-.30,.68),spread=ease(age,.08,5.48)
 const cx=960+96*spread,cy=526-62*spread,w=124+48*spread
 d.background(K)
 d.clip(76,148,1768,765)
 d.grid(0,0,1920,952,76,V,.086,26*t,14*t)
 d.field(80,166,1754,702,139,P,.7)
 d.sub(cx,cy,1,-.117*spread)
 // The mesh follows the stagnation lines. Batch the strokes by ink so
 // the dynamics are independent of GPU readback speed.
 for(let i=-3;i<4;i++){
  let a=PI*w*i
  d.line(a,-607,a,614,V,1.51,.24)
  d.line(-1179,a,1182,a,V,1.51,.24)
  for(let j=-1;j<2;j++)d.cross(a,j*w*PI,9,F,2,.81)
 }
 const bank=advect()
 const col=[P,A,V,L,F,T]
 g.lineCap='round';g.lineJoin='round'
 for(let c=0;c<6;c++){
  const ink=col[c],z=(c===0?1.22:c===1?1:.7)*(.43+.57*start)
  const length=c===0?13:c===1?11:c===2?9:6
  for(let tail=0;tail<2;tail++){
   g.beginPath()
   for(let i=c;i<count;i+=6){
    const pts=bank[i]
    const beg=tail===0?n-length:n-3,last=tail===0?n-3:n
    for(let q=beg;q<=last;q++){
     const x=mix(pts[2*q],pts[2*q+2],f)*w,y=-mix(pts[2*q+1],pts[2*q+3],f)*w
     if(q===beg)g.moveTo(x,y)
     else g.lineTo(x,y)
    }
   }
   g.globalAlpha=tail===0?.44*z:.85*z
   g.strokeStyle=ink;g.lineWidth=(tail?.98:1.86)*(c<3?1.42:1.03)
   g.stroke();g.globalAlpha=1
  }
 }
 for(let i=0;i<count;i+=7){
  const pts=bank[i],x=mix(pts[n*2],pts[n*2+2],f)*w,y=-mix(pts[n*2+1],pts[n*2+3],f)*w
  if(i%11===0)d.star(x,y,10+7*d.p,P,.89)
  else if(i%3===0)d.text('0+1='[i%4],x,y,15,A,mono,700,'center',.87)
  else d.disk(x,y,2.52,L)
 }
 d.end();d.end()
 d.corners(76,148,1768,765,P,26,.85)
 d.label('NAVIER–STOKES   /   2D STUDY',103,79,L,24)
 d.text('Taylor–Green vortex',964,82,53,P,serif,600,'center',1,810,true)
 d.text('∇ · u = 0',1811,82,41,A,'"Cambria Math",serif',400,'right')
 d.line(104,964,1816,964,M,1.5,.37);d.line(104,964,104+1712*u,964,A,3)
 d.star(104+1712*u,964,13,A)
 d.label('t  =  '+time.toFixed(3),104,1013,F,25)
 d.label('ENERGY    '+(100*exp(-4*nu*time)).toFixed(1)+'%',1812,1013,A,23,'right')
 for(let j=0;j<12;j++){
  const a=ease(d.q,287.78+j,288.07+j)
  d.box(700+j*44,1009,30,8,M,.32)
  d.box(700+j*44,1009,30,8,j%2?A:L,a)
 }
}
