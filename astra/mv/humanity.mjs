import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'

// A symbolic figure sampled as a collection of tapered 3D surfaces.
// The viewer looks along -Z. Nothing in this shot is a portrait.
const add=(a,b)=>a.map((q,j)=>q+b[j])
const sub=(a,b)=>a.map((q,j)=>q-b[j])
const mul=(a,k)=>a.map(q=>q*k)
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const length=a=>hypot(...a)
const norm=a=>mul(a,1/max(.00001,length(a)))
const head=[
 [0,148,0,6,6],[0,152,1,6.8,6.3],[0,155,3,6.2,7.1],[0,157,2,7.7,8.2],
 [0,161,1,8.7,10.4],[0,165,0,9.9,11.2],[0,169,-.8,10.1,11.4],
 [0,173,-1,9.45,10.7],[0,176,-1,7.3,8.6],[0,178,-1,4.52,5.5],[0,179,-1,.48,.72]]
const trunk=[
 [0,76,0,8,6],[0,79,-1,13.4,9],[0,85,-1,16.3,10.72],[0,92,-1,17.3,11.45],
 [0,98,0,16.1,11.04],[0,104,.13,14.55,10.33],[0,110,0,14.1,10.11],
 [0,116,.15,15.9,11.01],[0,122,-.17,17.7,11.57],[0,128,-.35,18.75,12.66],
 [0,133,-.49,19.5,13.04],[0,139,-.44,21,12.5],[0,144,-.3,21.7,10.45],
 [0,147,-.44,17.5,8.73],[0,150,-.47,10.12,7.22],[0,152,0,6,6]]
const limb=(a,b,rs)=>rs.map(([p,w,h])=>[...add(mul(a,1-p),mul(b,p)),w,h||w])
const upper=[[0,4],[.12,6.7],[.24,6.2],[.43,5.6],[.59,5.7],[.85,4.3],[1,3.88]]
const lower=[[0,3.82],[.2,4.81],[.34,4.6],[.5,4.01],[.77,3.14],[1,2.55]]
const thigh=[[0,7.1,8.9],[.11,8.6,9.45],[.29,8.11,9.08],[.54,7.03,7.93],[.79,5.55,5.93],[1,4.79,5.22]]
const shin=[[0,4.79,5.21],[.17,5.55,5.77],[.35,5.68,5.95],[.49,5.01,5.51],[.80,3.11,3.71],[1,2.91,3.09]]
function skeleton(time){
 const breathing=.88*sin(time*2.22)
 const a=.35*sin(.94*time)
 const chest=trunk.map(([x,y,z,w,r])=>[x,y+breathing*ramp(y,97,150),z,w,r+.41*breathing*ramp(y,91,126)])
 let surfaces=[[chest,16],[head.map(([x,y,z,w,r])=>[x,y+breathing,z+.83*a,w,r]),14]]
 for(let side of [-1,1]){
  const hip=[side*8.44,87,-1]
  const knee=[side*10.8,47,3+side*3]
  const ankle=[side*14,6,side*5-1]
  surfaces.push([limb(hip,knee,thigh),10],[limb(knee,ankle,shin),9])
  surfaces.push([[[ankle[0],8,ankle[2],2.55,3],[ankle[0],4.1,ankle[2]+2.31,3.41,6.55],[ankle[0]+side,2.75,ankle[2]+5.7,3.67,9.55],[ankle[0]+side,1.26,ankle[2]+5.83,3.4,10.6]],9,true])
 }
 const right=[19.6,142+breathing,.68]
 const gesture=.19*sin(time*2.1-.775)
 const elbow=add(right,[27*cos(.5),-27*sin(.5),6.77])
 const wrist=add(elbow,[25.42*cos(.329+gesture),25.42*sin(.329+gesture),9.4])
 const palm=add(wrist,[12.15,2.2,2.64])
 const fingers=add(palm,[6.7,3.1,-.18])
 const r=limb(right,elbow,upper),u=limb(elbow,wrist,lower)
 surfaces.push([r,10],[u,9],[limb(wrist,palm,[[0,2.43,2.51],[.28,2.11,3.88],[.72,1.67,4.36],[1,1.41,3.92]]),8])
 surfaces.push([limb(palm,fingers,[[0,1.36,3.66],[.71,.94,3.05],[1,.36,1.92]]),7])
 surfaces.push([limb(add(wrist,[3.44,0,2.52]),add(wrist,[10.42,4.25,5.49]),[[0,1.59],[.6,1.2],[1,.79]]),6])
 const left=[-19.1,142+breathing,.2],b=[-28.71,115,1.5],c=[-40.6,90,6.71]
 surfaces.push([limb(left,b,upper),10],[limb(b,c,lower),9],[limb(c,[-43.2,73,11],[[0,2.48],[.28,3.59,2.19],[.57,3.72,2.03],[.84,2.47,1.72],[1,.92,1.21]]),8])
 return {surfaces,point:add(palm,[3,10,1.21])}
}
// Coordinate frames follow the limb axis. Each ring has two radii.
export function modelFrame(t){
 const {surfaces,point}=skeleton(t-159)
 const yaw=.31+.391*sin((t-159.54)*1.226)
 const rot=([x,y,z])=>[x*cos(yaw)+z*sin(yaw),y,z*cos(yaw)-x*sin(yaw)]
 const project=p=>{
  const [x,y,z]=rot(p),s=2.29*644/(644-z)
  return [341+s*x,309-(y-90)*s,z]
 }
 let rings=[]
 for(let [row,n,fixed]of surfaces){
  let last
  for(let [j,info] of row.entries()){
   const midpoint=info.slice(0,3)
   const tangent=norm(sub(row[min(j+1,row.length-1)].slice(0,3),row[max(0,j-1)].slice(0,3)))
   const axis=fixed?[1,0,0]:norm(cross(tangent,[0,0,1]))
   const axis2=fixed?[0,0,1]:norm(cross(axis,tangent))
   const ring=Array.from({length:n},(_,i)=>{
    let a=tau*i/n
    let rr=add(mul(axis,info[3]*cos(a)),mul(axis2,info[4]*sin(a)))
    const p=project(add(midpoint,rr)),light=rot(norm(rr))[2]
    return [...p,light]
   })
   rings.push([ring,last]);last=ring
  }
 }
 return {rings,hand:project(point)}
}
export function humanity(d){
 const {rings,hand}=modelFrame(d.t),g=d.g
 const hues=[A,'#8ee7dc','#befcf3']
 const lanes=[[],[],[],[],[]]
 const dots=[],skin=new Path2D()
 function segment(a,b,weight){
  const lit=.5*(a[3]+b[3])
  const n=lit<-.42?0:lit<0?1:lit<.22?4:lit>.67?3:2
  lanes[weight&&n>1?n-1:n].push([a,b])
 }
 for(let [j,[r,prev]]of rings.entries())for(let i=0;i<r.length;i++){
  let a=r[i],b=r[(i+1)%r.length]
  segment(a,b,false)
  if(prev){
   if(a[3]+b[3]>.02){skin.moveTo(...a.slice(0,2));skin.lineTo(b[0],b[1]);skin.lineTo(prev[(i+1)%r.length][0],prev[(i+1)%r.length][1]);skin.lineTo(prev[i][0],prev[i][1]);skin.closePath()}
   segment(a,prev[i],false)
   if((j+i)%5===0)segment(a,prev[(i+1)%r.length],true)
  }
  if(a[3]>-.04)dots.push([a,i+j*17])
 }
 d.path(skin,A,0,.095)
 g.save();g.lineJoin='round'
 for(let [k,batch]of lanes.entries()){
  g.beginPath()
  for(let [a,b]of batch){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}
  g.strokeStyle=k===4?hues[2]:k===3?hues[1]:A
  g.globalAlpha=[.093,.174,.58,.39,.91][k]
  g.lineWidth=[1.04,1.3,1.53,1.3,2.07][k]
  g.stroke()
 }
 g.restore()
 const scan=frac((d.t-159)*.42)
 for(let [[x,y,z,light],seed]of dots){
  const hi=exp(-(((y-530+scan*456)/48)**2))
  const a=.28+.53*rnd(seed+21)
  if(seed%5===1)d.text(rnd(seed+170+floor(3*d.t))>.49?'1':'0',x,y,11.11+1.74*hi,A,mono,700,'center',a*.85)
  else if(seed%51===4&&abs(310-y)>40)d.star(x,y,5.3+2.83*hi,L,.74)
  else d.disk(x,y,1.24+.75*hi,hi>.45?P:A,0,.41+.35*a)
 }
 d.disk(hand[0],hand[1],9,A,1.9,.8)
 d.star(hand[0],hand[1],17+6*d.p,P)
 return hand
}
