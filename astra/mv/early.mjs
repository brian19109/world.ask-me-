import {learning} from './gradients.mjs'
import {training} from './training.mjs'
import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {labelling} from './intro.mjs'
import {conversation,follow} from './classicStudy.mjs'
import {cells,contextTokens} from './lesson.mjs'
function right(d,w=940){
 d.clip(w,0,W-w,892);d.grid(w,0,W-w,892,59,V,.106,d.t*-13,d.t*4)
 d.field(w,60,W-w,732,50,V)
 d.label('MODEL VIEW   /   EXAMPLE',w+55,64,V,19)
 d.label(time(d.t),1858,64,M,19,'right')
 d.corners(w+39,104,W-w-78,708,L,16,.4)
}
function chain(d,ix,x,y,k=0){
 const seq=contextTokens.map((text,i)=>{
  const word=d.lines[ix].words[min(i,4)]
  if(i===4)return {...word,text,end:word.end-.087}
  if(i===5)return {...word,text,at:word.end-.087,t:word.end-.087}
  return {...word,text}
 }),g=d.g
 let xx=x
 for(let [j,w]of seq.entries()){
  let q=pop(d.t-w.t+.105,.168),active=d.t>=w.at&&d.t<w.end
  let size=32
  g.font='700 '+size+'px '+mono
  let v=g.measureText(w.text).width+32
  d.box(xx,y+9*(1-q),v,63,active?L:D,q,7)
  d.text(w.text,xx+16,y+33+9*(1-q),size,active?K:F,mono,700,'left',q)
  xx+=v+9
 }
}
export function early(d){
 const {t,q,age,u,g,p,b,vol}=d
 switch(d.shot){
 case 'context':{
  conversation(d,0)
  chain(d,4,163,395)
  right(d)
  const names=contextTokens
  d.sub(1420,427,1,.0)
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   let x=-181+j*82,y=-151+i*75
   const k=unit((age-.12-i*.197)*4)
   const val=cells[i][j]/100,h=j<=i?.16+.82*sqrt(val):.036
   d.box(x-31,y-26,67,62,i===j?A:L,h*k,3)
   if(j<=i)d.text(val===1?'1.00':val.toFixed(2).slice(1),x+2,y+6,21,h<.55?P:K,mono,700,'center',k*.88)
  }
  for(let j=0;j<6;j++){
   d.text(names[j],-246,-146+j*75,28,P,serif,600,'right',pop(age-.14*j))
   d.text(names[j],-179+j*82,-227,25,L,serif,400,'center',pop(age-.14*j))
  }
  let k=pop(age-2.13,.65)
  d.box(-225,-189,491,464,L,k,5,2)
  d.label('MASKED SELF-ATTENTION',15,326,L,22,'center')
  d.text('softmax(QKᵀ / √d + mask)',15,361,24,A,'"Cambria Math",serif',500,'center')
  d.end();d.end();break}
 case 'sentence':{
  conversation(d,1)
  let idx=age<1.14?0:age<2.18?1:2,words=['atoms.','history.','questions.']
  right(d)
  let x=1091,y=453
  for(let i=0;i<3;i++){
   let yy=267+i*182,ww=[282,355,434][i],hit=i===idx
   let alpha=pop(age-.21*i,.36)*(hit?1:.43)
   let path=new Path2D();path.moveTo(x,y);path.bezierCurveTo(x+153,y,1151,yy,1278,yy)
   d.path(path,hit?A:V,hit?5:2,alpha)
   d.box(1288,yy-50,ww,100,hit?L:I,alpha,15)
   d.box(1288,yy-50,ww,100,L,alpha,15,2)
   d.text(words[i],1322,yy,40,hit?K:P,mono,700,'left',alpha)
   if(hit)d.star(1315+ww,yy,31+4*d.on,A)
  }
  d.disk(x,y,20,P);d.disk(x,y,9,K)
  d.end()
  break}
 case 'follow-up':{
  conversation(d,2)
  right(d);follow(d);d.end()
  break}
 case 'reward':{
  conversation(d,3)
  const c=pop(t-42.55)
  right(d)
  const hit=ease(t,42.13,42.81)
  d.label('HUMAN FEEDBACK',1420,226,L,26,'center')
  d.text(hit>.65?'+1':'0',1420,443+24*(1-c),260,hit>.65?A:P,mono,800,'center')
  comet(d,1420,445,t-42.77,449,96,A)
  const pts=[];for(let j=0;j<=138;j++){
   let m=(j/138)*3.5-age
   pts.push([1087+j*4.9,691-52*exp(-1*((m+1.53)/.36)**2)*hit-96*exp(-1*((m+.06)/.09)**2)*hit+15*sin(6*m)])
  }d.poly(pts,L,4,1,false);d.end()
  break}
 case 'tuning':training(d);break
 case 'ranking':{
  paper(d);labelling(d,'PAIRWISE COMPARISON','03')
  d.text('“I spread my ____.”',112,199,85,P,serif,600,'left',1,917,true)
  d.label('HOW WOULD A DRAGON SAY IT?',1784,212,L,25,'right')
  const at=[d.at(9,5),d.at(9,7),d.at(9,8),d.at(9,10)]
  let active=at.findLastIndex(s=>t>=s-.016)
  for(let k=0;k<4;k++){
   let x=151+k*422+floor(k/2)*40,m=age-.117*k
   d.sub(x,325+36*(1-pop(m)),1,0,pop(m))
   let col=k<2?V:A,y=-26*pulse(t-at[k],.17),sel=active===k
   d.box(12,y+15,336,388,col,.32,10)
   d.box(0,y,336,388,sel?col:I,1,10)
   d.box(0,y,336,388,col,.85,10,2)
   d.text('ABCD'[k],168,y+147,176,sel?K:P,serif,700,'center')
   d.line(44,y+247,292,y+247,sel?K:col,1.8,.56)
   d.text(['hands','pages','arms','wings'][k],168,y+308,47,sel?K:col,serif,600,'center',1,300,true)
   if(k===0&&t>at[1])d.icon('tick',284,y+54,1.15,L,4.8,pop(t-at[1],.126))
   if(k===3&&sel)d.icon('tick',284,y+54,1.15,K,4.8,pop(t-at[3],.091))
   d.end()
  }
  let x=300+422*ease(t,50.105,50.39)+462*ease(t,50.637,50.87)+422*ease(t,51.079,51.33)
  d.cursor(x+125,525+51*sin(4*t),1.53,active<0?0:pulse(t-at[active]))
  d.label('01    /    HUMAN PREFERENCE',960,821,F,21,'center')
  break}
 case 'backward':case 'understand':learning(d);break
 }
}
