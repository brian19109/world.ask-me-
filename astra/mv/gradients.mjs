import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {percent} from './lesson.mjs'
import {wing} from './intro.mjs'

// A four-class toy example. Its one input is fixed so it can be
// replayed at any frame rate. No claim about the weights of an actual GPT.
const sizes=[3,5,6,5,4],answers=['hands','pages','arms','wings']
export function pass(model){
 const a=[[.62,-.8,.93]],g=[],del=[]
 for(let l=0;l<4;l++){
  let z=model[l].map(row=>row.reduce((v,w,i)=>v+w*a[l][i],0))
  if(l!==3)a.push(z.map(Math.tanh))
  else{
   const total=z.reduce((sum,w)=>sum+exp(w),0)
   a.push(z.map(w=>exp(w)/total))
  }
 }
 del[4]=a[4].map((v,i)=>v-(i===3?1:0))
 for(let l=3;l>=0;l--){
  g[l]=model[l].map((row,i)=>row.map((w,j)=>del[l+1][i]*a[l][j]))
  del[l]=a[l].map((v,j)=>model[l].reduce((n,row,i)=>n+row[j]*del[l+1][i],0)*(l===0?1:1-v*v))
 }
 return {a,del,g,loss:-Math.log(a[4][3]),model}
}
function learn(seed,lr){
 let n=seed
 let w=sizes.slice(1).map((r,i)=>Array.from({length:r},()=>Array.from({length:sizes[i]},()=>1.75*(rnd(++n)-.5))))
 const history=[]
 for(let e=0;e<4;e++){
  let state=pass(w);history.push(state)
  w=w.map((mat,l)=>mat.map((row,i)=>row.map((value,j)=>value-lr*state.g[l][i][j])))
 }
 return history
}
export const example=learn(439,.46)
const columns=[220,444,666,891,1112,1670]
const caption=['CONTEXT','LAYER 01','LAYER 02','LAYER 03','PREDICTION','LOSS']
function node(i,j){return [columns[i],463+(j-(sizes[i]-1)*.5)*[116,91,81,91,119][i]]}
function stroke(d,a,b,start,end,n,col,w=3,dx=0){
 const v=ramp(d.t,start,end)
 if(!v||v===1)return
 const point=t=>[mix(a[0],b[0],t)+dx,mix(a[1],b[1],t)]
 const x=point(v),y=point(max(0,v-.27))
 d.line(...x,...y,col,w,.92)
 if(col===A)d.disk(...x,10+5*n,A,0,.18)
 d.star(...x,(col===A?12+7*n:7+4*n)*sin(v*PI)**.43,col,.98)
}
function arrow(d,x,y,right,col,v){
 const sign=right?1:-1
 if(v<=0)return
 d.line(x-51*sign,y,x+38*sign,y,col,3,v)
 d.poly([[x+20*sign,y-17],[x+39*sign,y],[x+20*sign,y+17]],col,3,v,false)
}
function net(d,t,vis,move){
 const back=d.at(10,2),go=d.at(10,0),step=d.lines[11].words.slice(0,3).map(w=>w.t)
 const r=[d.at(10,6),d.at(10,5),d.at(10,4,1),d.at(10,4,0),d.at(10,3),back]
 const f=[go,go+.23,go+.47,go+.69,go+.92,go+1.2]
 let evo=step.reduce((s,k)=>s+ease(t,k-.022,k+.262),0)
 let e=min(2,floor(evo)),part=evo-e,prev=example[e],next=example[e+1]
 const lerp=(a,b)=>mix(a,b,part)
 let prob=prev.a[4].map((v,i)=>lerp(v,next.a[4][i]))
 const values=percent(prob),swap=prob.indexOf(max(...prob))
 const flow=t>=back-.05&&t<step[0]-.04,upd=t>=step[0]-.04
 const hot=max(...step.map(k=>pulse(t-k,.152)))
 d.sub(960,447,1+.07*move,0,vis);d.sub(-960,-447)
 d.corners(65,102,1790,692,V,19,.63)
 d.grid(66,103,1788,689,54,L,.047,-3*t,0)
 d.label('03   /   TRAINING EXAMPLE',86,62,V,19)
 d.label(upd?'UPDATE WEIGHTS':flow?'BACKPROPAGATION':'FORWARD PASS',1834,62,flow?A:L,22,'right')
 // A single prompt stays in view until it has been learned.
 d.text('I spread my',104,169,58,P,serif,600)
 d.text('wings.',441,169,60,A,serif,600,'left',.50+.50*ease(t,r[5]-.67,r[5]-.35),0,true)
 d.label('SUPERVISED TARGET',667,171,A,21)
 d.line(961,173,1802,173,M,1.45,.45)
 for(let i=0;i<5;i++){
  let q=flow?ease(t,r[i+1]-.04,r[i+1]+.085):ease(t,f[i]-.1,f[i]+.11)
  arrow(d,i===4?1540:(columns[i]+columns[i+1])/2,222,!flow,flow?A:V,q*.93)
 }
 const glows=[]
 for(let i=0;i<6;i++){
  const x=i===4?1294:columns[i],a=t<back?pulse(t-f[i],.35):upd?hot:pulse(t-r[i],.37)
  glows.push(a)
  let col=t>=r[i]||upd?A:L
  d.text(caption[i],x,749,23,col,mono,700,'center',.59+.41*a)
  d.line(x-58,771,x+58,771,col,2.7,.1+.81*a)
 }
 // Weights set stroke thickness, local gradients set the reverse impulses.
 for(let l=0;l<4;l++)for(let i=0;i<sizes[l+1];i++)for(let j=0;j<sizes[l];j++){
  const a=node(l,j),b=node(l+1,i),w=lerp(prev.model[l][i][j],next.model[l][i][j])
  const g=abs(example[0].g[l][i][j])
  const seen=ease(t,r[l+1]-.03,r[l]+.025)
  let col=seen>.4?A:V
  d.line(...a,...b,col,1.05+2.32*abs(w),.142+.21*abs(w)+.24*hot*g)
  if(t<back)stroke(d,a,b,f[l],f[l+1],abs(w),P,2+2*abs(w))
  else if(g>.012)stroke(d,b,a,r[l+1],r[l],min(g*4,1),A,2.55+g*5)
 }
 for(let i=0;i<4;i++){
  const a=[1451,node(4,i)[1]],b=[1670,463]
  d.line(...a,...b,V,2,.45)
  if(t<back)stroke(d,a,b,f[4],f[5],1,L,4)
  else stroke(d,b,a,r[5],r[4],1,A,4)
 }
 for(let l=0;l<5;l++)for(let i=0;i<sizes[l];i++){
  const [x,y]=node(l,i),a=glows[l]
  const val=abs(lerp(prev.a[l][i],next.a[l][i]))
  const grad=abs(example[0].del[l][i]),co=t>r[l]?A:L
  if(l===0){
   d.text(['I','spread','my'][i],176,y,37,P,serif,600,'right')
  }
  if(l!==4){
   d.disk(x,y,25+a*7,K)
   d.disk(x,y,20+a*7,co,2.35,.65+.35*a)
   d.disk(x,y,5+10*val+7*a,co)
   if(flow&&grad>.06)d.disk(x,y,28+21*(1-a),P,1.65,a*.79)
  }else{
   const hi=i===swap,bg=hi?i===3?A:L:I
   d.box(x-10,y-45,351,90,bg,1,7)
   d.box(x-10,y-45,351,90,i===3?A:L,1,7,i===3?2.85:1.7)
   d.text(answers[i],x+14,y-6,38,hi?K:i===3?A:P,serif,600)
   d.text(values[i]+'%',x+313,y-6,34,hi?K:F,mono,700,'right')
   d.box(x+15,y+24,292,4,hi?K:V,.23)
   d.box(x+15,y+24,292*prob[i],5,hi?K:co,.94)
  }
 }
 const loss=-Math.log(prob[3])
 const l=ease(t,f[4]-.09,f[5])
 d.disk(1670,463,132,K)
 d.disk(1670,463,127,V,3,.4)
 d.disk(1670,463,127,A,7,.96,127,-PI*.5,0,tau*max(.01,loss/2.6)*(.012+.988*l))
 d.text('loss',1670,417,31,L,serif,600,'center',.99,0,true)
 d.text(l<=.04?'–':loss.toFixed(2),1670,489,65,F,mono,700,'center')
 if(flow)d.disk(1670,463,126+44*(1-glows[5]),A,3,glows[5])
 d.text(upd?'step 0'+min(3,ceil(evo)):flow?'∂L / ∂W':'−log p',1670,642,34,flow?A:P,mono,600,'center')
 d.end();d.end()
}
export function learning(d){
 const {t}=d
 d.background(K);d.field(24,35,1867,810,185,V,.83)
 const dissolve=ease(t,d.at(11,4)-.03,d.at(11,6)+.026)
 if(dissolve<1)net(d,t,1-dissolve,dissolve)
 if(dissolve>.001){
  let spread=ease(t,56.96,58.27)
  const a=ease(t,56.83,57.71)
  const x=960,y=452
  const link=pop(t-57.418,.76)
  const sz=155+98*a
  for(let j=0;j<43;j++){
   const col=j%2?A:L,w=j%5,k=rnd(j+867),ang=k*tau+1.6*(1-a)
   let [u,v]=node(w,j%sizes[w]),r=1.02*sz+72*rnd(j+932)
   const s=ease(t,56.82+(.29*k),57.39+.57*k)
   let xx=mix(u,x+r*cos(ang),s),yy=mix(v,y+r*sin(ang),s)
   d.star(xx,yy,13-5*k,col,dissolve*(1-.97*link),ang)
  }
  for(let side of [-1,1]){
   const op=.19+.68*spread
   wing(d,x+side*(98+74*spread),y-18-21*spread,op,side*(-.72+.55*spread-.012*sin(t*5)),side,dissolve)
  }
  d.disk(x,y,sz+26,K,0,dissolve);d.disk(x,y,sz+28,V,2.4,dissolve)
  globe(d,x,y,sz,t,dissolve,{spin:.54,land:true,col:L})
  orbit(d,x,y,sz*1.66,-.27,1.27,A,.96*link)
  comet(d,x,y,t-58.183,405,78,P)
  d.label('03   /   OUR WORLD',86,62,L,19,'left',link)
  d.label('BIT BY BIT',1832,62,V,19,'right',link)
  for(let i=0;i<5;i++)d.star(x-104+52*i,806,11+8*pulse(t-57.3-.25*i),i===4?A:L,link)
 }
}
