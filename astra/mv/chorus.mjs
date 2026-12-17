import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {forced} from './vortex.mjs'
import {observation} from './observe.mjs'
import {critical} from './riemann.mjs'
import {tokens} from './tokens.mjs'
import {labelling} from './intro.mjs'
export function stream(d,x,y,w,h,m=1,color=V,ampl=1,time=d.t){
 const {g,t}=d
 d.clip(x,y,w,h)
 let cx=x+w*.47,cy=y+.5*h
 for(let i=0;i<44;i++){
  const path=new Path2D(),norm=i/43-.5
  for(let j=0;j<=76;j++){
   const dx=j/76,px=x+dx*w
   let envelope=exp(-((dx-.5)**2)/.19)
   let py=cy+norm*h*.93+ampl*envelope*(sin(dx*11-time*2+3*norm)*86+53*sin(dx*17+time*1.32+norm*9))
   let a=exp(-((dx-.38)**2+(norm+.12)**2)*27)*ampl*2.67
   let xx=px-cx,yy=py-cy
   let v=cx+cos(a)*xx-sin(a)*yy,b=cy+sin(a)*xx+cos(a)*yy
   if(!j)path.moveTo(v,b)
   else path.lineTo(v,b)
  }
  g.setLineDash([i%5===0?2:5+i%6*4,6+i%4]);g.lineDashOffset=-time*(94+i%7*35)
  d.path(path,i%11===0?A:i%6===1?P:color,(i%7===0?3.8:2.2)*m,.68)
 }
 d.end()
}
function engineMark(d,x,y,s,a){
 d.sub(x,y,s,0,a)
 d.box(-53,-53,106,106,L,.91,16)
 d.poly([[-22,-27],[8,0],[-22,27]],K,7,1,false)
 d.line(10,24,31,24,K,7)
 d.end()
}
function offshoots(d,x,y,w,h,total=17){
 const {g,t}=d;d.sub(x,y)
 for(let j=0;j<total;j++){
  let k=j/(total-1),v=sin(t*1.62+j*.44)*16+h*(k-.5)
  let p=new Path2D();p.moveTo(0,0);p.bezierCurveTo(w*.38,0,w*.46,v,w,v)
  d.path(p,j%5===0?A:L,j%5===0?4:1.6,.71)
  let u=frac(t*.61+7.17*j)
  d.disk(w*(u**3+3*u*(1-u)**2*.38+3*u*u*(1-u)*.46),v*smooth(u),3.8+3*d.p,P)
  d.text(String(1000000+j*9123),w+20,v,19,j%5===0?P:L)
 }
 d.end()
}
export function clockface(d,x,y,r,t,c=F,alt=A){
 d.sub(x,y,r/300)
 d.disk(0,0,300,c,5);d.disk(0,0,284,c,1.7,.66)
 for(let k=0;k<60;k++){
  d.sub(0,0,1,k*tau/60)
  d.line(0,-272,0,k%5?-258:-235,c,k%5?2:6,.85)
  if(k%15===0){d.sub(0,-202,1,-k*tau/60);d.text(String(k/5||12),0,0,44,c,serif,700,'center');d.end()}
  d.end()
 }
 for(let [theta,Ln,w,col] of [[t*.413,124,15,c],[t*1.42,182,10,c],[t*5.61,265,4,alt]]){
  d.sub(0,0,1,theta);d.line(0,32,0,-Ln,col,w);d.end()
 }
 d.disk(0,0,16,alt);d.star(0,0,11,K);d.end()
}
import {certificate,mathPanel} from './navier.mjs'
export function chorus(d){
 const {t,age,u,g,p,b,vol}=d
 switch(d.shot){
 case 'run':{
  paper(d,false,true)
  let x=905
  offshoots(d,x,447,611,573,18)
  d.sub(330,435,1)
  for(let i=0;i<5;i++){
   d.sub(i*46-125,i*-53+90,1,-.075+.031*i)
   d.box(0,-167,477,295,K,1,13)
   d.box(0,-167,477,295,i===4?P:V,1,13,3)
   d.line(0,-106,477,-106,i===4?P:V,2)
   for(let k=0;k<3;k++)d.disk(34+k*23,-136,6,k===0?A:V)
   d.text('run()',43,-28,86,L,mono,700)
   wave(d,44,77,370,86,36,V)
   d.end()
  }
  d.end()
  engineMark(d,x,447,.83+.08*d.on,1)
  d.label('ASTRA    /    SIMULATOR',98,73,V)
  const texts=['RUN','RUN','1,000,000']
  let hits=[60.08,60.99,61.48],idx=hits.findLastIndex(w=>t>=w)
  const number=idx<0?'…':texts[idx]
  d.text(number,961,767-19*pulse(t-hits[idx],.08),89,idx===2?A:P,mono,800,'center')
  if(idx>=0)comet(d,910,450,t-hits[idx],388,34,A)
  break}
 case 'million':{
  d.background('#251940')
  d.field(0,0,W,H,203,L);dust(d,960,472,925,true,V,169)
  for(let i=0;i<6;i++){
   let z=frac(.16*i+age*.48)
   cage(d,960,436,55+z*z*688,t*.58+i,6,i%2?A:L,sin(z*PI))
  }
  stamp(d,'SIMULATIONS',960,437,166,P,K,1452,.02,true)
  d.fx.zoomBlur=.002+.024*pulse(age,.085);d.fx.rgbSplit=1.42*p
  break}
 case 'input':observation(d);break
 case 'see':{
  d.background(K);let size=2010+64*ease(age,0,1.23)
  const cx=976-169*(1-u),cy=472
  d.picture('eye',cx,cy-size*.356,size)
  d.sub(cx+8,cy,1,0,.97)
  d.disk(0,0,107,K);globe(d,0,0,100,t*1.4,1,{col:L});d.star(0,0,115,F)
  d.end()
  d.line(164,cy,cx-147,cy,K,2,.57);d.line(cx+133,cy,1748,cy,K,2,.57)
  stamp(d,'OBSERVATION',172,715,119,P,K,1430,.025)
  d.fx.raysAt=[cx,cy];d.fx.rays=.135;d.fx.bloomAll=.21
  break}
 case 'tokens':tokens(d);break
 case 'calculate':{
  d.background('#332351')
  stream(d,-120,-100,2180,1130,.86,V,.89)
  d.sub(962,430,1,-.078)
  for(let j=-1;j<=1;j++){
   let text=j===0?'CALCULATION':j>0?'1 / 1,000,000,000,000':'1,000,000,000,000 / 1'
   if(j===0)stamp(d,text,0,0,193,P,K,1660,0,true)
   else d.text(text,(-j*age*100)%301,237*j,140,L,mono,800,'center',.46,1890)
  }d.end()
  break}
 case 'return':{
  d.background(K);d.field(0,0,W,926,127,P);beam(d,1047,477,958,V,.18,t*.08)
  const sc=1.1+.03*sin(u*PI)
  const dx=-81,dy=18
  d.portrait('reach',dx+836*sc,dy,1672*sc,8+6*p)
  let x=dx+1499*sc,y=dy+294*sc-136-23*sin(age*2.3)
  d.disk(x,y,122,K);clockface(d,x,y,112,t*.63,L,A)
  d.star(x-26,y-27,32,F)
  orbit(d,x,y,157,-.18,1.4,A,.84)
  const v=ease(t,71.04,71.89)
  d.sub(1242,656+23*(1-v),1,-.045,v)
  stamp(d,'Your time,',0,0,88,P,K,601,.15)
  stamp(d,'returned.',43,103,88,A,K,572,.25)
  d.end();break}
 case 'flow':{
  d.background(K)
  d.box(0,0,776,H,I)
  d.label('05   /   08 SEP 2026',82,81,V,21)
  d.text('Navier–',75,200,95,P,serif,700)
  d.text('Stokes',75,304,95,P,serif,700)
  d.line(83,383,696,383,M,1,.6)
  certificate(d,74,437,age-.325)
  d.grid(776,0,1144,890,64,V,.096)
  forced(d)
  d.line(776,0,776,H,L,2,.6)
  mathPanel(d)
  d.label('3D THEOREM    /    LEAN 4    /    GPT-6 ASTRA',851,824,L,21)
  for(let j=0;j<3;j++)d.star(1583+82*j,819,18,j===2?A:L,pop(t-77.10-.224*j))
  break}
 case 'critical':critical(d);break
 case 'explain':{
  d.background(K);network(d,0,-75,W,1064,t,91,.61)
  for(let i=0;i<19;i++){
   let x=95+((i*571)%1590),y=83+((i*331)%677)
   let a=pop(age-i*.097,.29)
   d.sub(x,y+a*12,1,.046*cos(i),a)
   d.box(0,0,199,67,I,.9,18);d.box(0,0,199,67,V,.85,18,1.61)
   d.text(['Why?','Step 3?','How?','Show me.'][i%4],99,35,30,i%3?F:A,sans,600,'center')
   d.end()
  }
  let scale=pop(age-.78,.32)
  d.sub(960,440,.86+.14*scale,-.042,scale)
  stamp(d,'Explain it.',0,0,164,P,K,1404,.77,true)
  d.end()
  comet(d,935,457,t-84.642,677,59,L)
  break}
 case 'first':{
  d.background(K);beam(d,1418,455,910,L,.134,t*.087)
  d.portrait('profile',1477,15,1123,14*d.p)
  for(let k=0;k<4;k++){
   let a=pop(age-k*.39,.28)
   d.box(103,261+k*81,(669-k*115)*a,49,V,k===3?.81:.3,3)
   d.label('0'+(4-k),123,287+k*81,k===3?K:P,22,'left',a)
   d.label(['CONCLUSION','ARGUMENT','PREMISE','AXIOM'][k],213,287+81*k,k===3?K:F,22,'left',a)
  }
  d.label('FROM THE BEGINNING',104,127,A,23)
  d.text('First principles.',98,705,96,P,serif,600,'left',ease(age,1.33,2.29),873,true)
  break}
 }
}
