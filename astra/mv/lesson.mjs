// Transparent miniature learning examples for scenes 02 and 03.
// All coefficients are local teaching examples. No commercial model traces.
const {cos,sin,exp,log,sqrt}=Math
export const contextTokens=['One','token','at','a','time',',']
const q=contextTokens.map((_,i)=>[cos(.88*i),sin(.88*i),sin(1.6*i),cos(1.6*i)])
const k=contextTokens.map((_,i)=>[1.4*cos(.88*i-.18),1.4*sin(.88*i-.18),1.02*cos(1.6*i),-1.02*sin(1.6*i)])
const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0)
export function softmax(scores){
 const m=Math.max(...scores)
 const unscaled=scores.map(z=>exp(z-m)),den=unscaled.reduce((a,b)=>a+b,0)
 return unscaled.map(v=>v/den)
}
// Show the last displayed digit without introducing 99 or 101 percent rows.
export function percent(probs){
 const y=probs.map(x=>100*x),v=y.map(Math.floor)
 const order=y.map((n,i)=>[n-v[i],i]).sort((a,b)=>b[0]-a[0])
 const left=100-v.reduce((s,x)=>s+x,0)
 for(let i=0;i<left;i++)v[order[i][1]]++
 return v
}
export const maskDemo=q.map((v,i)=>softmax(k.map((w,j)=>j>i?-Infinity:dot(v,w)/sqrt(v.length))))
export const cells=maskDemo.map(percent)
// Teacher's demonstrated trajectory vs one alternative. Cross entropy of
// the demonstrated path is −log p. Learn its logit by gradient descent.
export function trainDemo(){
 let z=-.62,series=[]
 for(let i=0;i<=6;i++){
  const p=1/(1+exp(-z))
  series.push([p,-log(p)])
  z+=1.44*(1-p)
 }
 return series
}
// Three possible routes with rewards [0,1,0]. Enumerate all actions to
// compute the exact gradient of expected reward, then ascend it.
export function trainReward(){
 const reward=[0,1,0]
 let z=[0,0,0],series=[]
 for(let i=0;i<=5;i++){
  let p=softmax(z),g=dot(p,reward)
  series.push(p)
  z=z.map((v,j)=>v+2.29*p[j]*(reward[j]-g))
 }
 return series
}
export const demo=trainDemo(),policy=trainReward()
export function frameMix(history,u){
 const phase=Math.max(0,Math.min(u,1))*(history.length-1)
 let i=Math.min(history.length-2,Math.floor(phase))
 return history[i].map((v,j)=>v+(phase-i)*(history[i+1][j]-v))
}
