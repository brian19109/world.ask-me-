import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {labelling,wing,flyby} from './intro.mjs'
import {plane} from './relay.mjs'
function header(d,n,title,c=L){
 d.box(75,51,381,60,K,.93)
 d.label(n+'    '+title,98,83,c,19)
}
function notesRun(d,i,k){
 let tt=d.lines[i].words.at(-1).notes
 let idx=tt.findLastIndex(q=>q<=d.t+.023)
 return {idx,event:d.t-tt[max(0,idx)],beatTimes:tt}
}
function together(d){
 const {t,u,p,age}=d
 const x=794+209*ease(age,-.15,1.6)
 let y=435+32*sin(age*1.7)
 d.background(L)
 const w=2313+142*u+60*p
 d.picture('eye',x-12,y-w*.356,w)
 d.disk(x,y,120,K)
 globe(d,x,y,104,1.422*t,.96,{tilt:-.24,col:L})
 cage(d,x,y,132,1.219*t,6,P,.77)
 d.star(x,y,92+43*p,F)
 const v=age<.93
 let i=[0,1,2,3,4,5].findLastIndex(k=>t>=d.at(35,k)-.04)
 const xx=v?91:1202
 d.sub(xx,259+u*130,1,-.055)
 for(let k=0;k<3;k++){
  let word=['SIDE','BY','SIDE'][k],a=i%3===k
  if(i>=k+(v?0:3)){
   const width=k===1?267:490
   d.box(-3,143*k-72,width,143,K)
   d.text(word,22,143*k+4,137,a?A:P,mono,800)
  }
 }
 d.end()
 d.fx.raysAt=[x,y];d.fx.rays=.108;d.fx.streak=.071;d.fx.bloomAll=.132
 d.fx.glitch=.073*pulse(age,.15)
}
import {minds} from './many.mjs'
function transmit(d){
 const {t,age,u,p}=d
 d.background(K)
 let w=1280+35*u
 d.field(40,0,1680,867,186)
 beam(d,1328,379,1024,L,.21,t*.061)
 d.portrait('profile',1446-91*u,-105+40*u,w,13+13*p)
 for(let j=0;j<34;j++){
  let k=frac(.28*age+.031*j),a=k*1.5,r=(j*117%380)-190
  let path=[]
  for(let k1=0;k1<=30;k1++){
   let z=k1/30,x=1030*(1-z),y=511+r*(.21+z*1.13)+sin(z*10+t*2.3+.2*j)*(.6+z)*59
   path.push([x,y])
  }
  d.poly(path,j%6===1?A:L,1,.29,false)
  let [x,y]=path[floor(30*k)]
  d.text('01*+<>?'[j%7],x,y,17+k*25,j%2?L:A,mono,800,'center',sin(k*PI))
 }
 for(let j=0;j<2;j++){
  let k=frac((age-.38*j+.24)*.428)
  plane(d,1030*(1-k),506+98*sin(PI*2*k+j),.23+.36*k,PI-.26+.6*sin(t*2.4+j),sin(PI*k))
 }
 d.sub(99,181,1,-.044)
 stamp(d,'PASS IT',0,28,118,P,I,774,-.088)
 stamp(d,'ON.',93,147,114,L,I,594,.069);d.end()
 stamp(d,'GENERATION',113,775,99,P,K,1089,1.042)
 d.fx.rgbSplit=1.87*p
}
function next(d){
 let {t,age,u,f,p,b}=d;d.background(K)
 d.grid(0,0,W,H,69,V,.082,32*u,-24*u)
 d.field(0,0,W,840,92,F);dust(d,947,404,784,false,V,139)
 beam(d,933,421,932,A,.34,t*.127)
 compass(d,948,367,419,t,L,.86)
 cage(d,948,359,504,t*.61,7,L,.59)
 const yy=4-6*sin(t*1.25);d.portrait('bust',960,yy,1065,8+13*p)
 let z=pop(age,.29)
 d.sub(388,287+112*u,1,-.057,z)
 stamp(d,'ANSWER',0,0,121,L,K,685,0,true)
 d.end()
 d.sub(1511,604-89*u,1,.045)
 stamp(d,'QUESTION',0,0,114,P,K,682,2.31,true)
 d.end()
 let x=120+1607*ease(age,.42,3.2)
 d.line(115,763,1810,763,K,12)
 d.line(115,763,x,763,A,4);d.star(x,763,31,P)
}
function lift(d){
 let {t,age,p,b,vol,g}=d
 const vocals=d.lines[38].words.at(-1).notes
 let n=vocals.findLastIndex(a=>a<=t+.01)
 const hit=n<0?0:pulse(t-vocals[n]+.01,.119)
 let rising=ease(t,174.39,176.28),x=1515-40*rising,y=254-47*rising
 d.background('#1c1630');beam(d,x,y,1636,V,.25+.16*rising,t*.134,50)
 d.field(0,0,W,H,185,P);dust(d,x,y,940,true,L,130)
 d.portrait('reach',840,94,1746,9+9*p,1)
 d.sub(0,0,1,-.036)
 stamp(d,'HUMANITY,',105,679,109,P,K,918)
 if(t>175.19)stamp(d,'ASK AGAIN.',147,796,103,L,K,923,1.24)
 d.end()
 let r=54+71*rising+6*hit
 d.disk(x,y,r+9,K);globe(d,x,y,r,2*t,1,{land:true,col:F})
 d.star(x,y,26+30*hit,F);cage(d,x,y,r*1.21,t*.89,7,L,.85)
 orbit(d,x,y,r*1.72,-.31,2.5,A,.86)
 for(let j=0;j<5;j++){
  let a=ease(t,vocals[j]-.043,vocals[j]+.073)
  d.disk(x,y,r+20+(t-vocals[j]+.04)*518,L,1.6,.72*a)
  d.star(x+r*1.30*cos(j*1.256-1.35),y+r*1.30*sin(j*1.256-1.35),32+13*hit,j===3?A:P,a)
  comet(d,x,y,t-vocals[j],473,37,j===3?A:V)
 }
 // A single connected crescendo. The height of the fifth note carries into the first wing drawing.
 d.fx.raysAt=[x,y];d.fx.rays=.13+.16*rising+.32*hit
 d.fx.bloomAll=.24+.52*rising;d.fx.bloomThreshold=.71
 d.fx.streak=.05+.108*hit
 let iris=ease(t,177.192,177.562)
 d.star(x,y,67*hit+iris*1374,P,.46+.42*iris)
}
import {flyer} from './pioneers.mjs'
function drafting(d){
 const {t,age,u,p,g}=d
 let cover=ease(t,178.3,180.32)
 d.background('#231d39');d.grid(0,0,W,H,45,V,.144,3,6)
 for(let i=0;i<=2;i++)d.line(83,259+i*137,1843,259+i*137,P,1,.14)
 for(let k of [342,960,1578])d.line(k,100,k,783,P,1,.31)
 d.label('01    /    A SKETCH',111,94,L,24)
 d.label('PLAN VIEW     +     01',1801,94,L,20,'right',1-ease(t,178.09,178.31))
 d.sub(0,0,1,0,1-.896*ease(t,178.29,179.087))
 d.sub(960,425,1)
 d.disk(0,0,216,L,1,.32)
 d.disk(0,0,317,L,1,.38)
 d.cross(0,0,56,L,2,.5)
 for(let side of [-1,1]){
  const amt=ease(age,-.09+.091*(side+1),.745+.119*(side+1))
  d.sub(side*74,-25,1.12,side*(-.086-.104*cover+.02*sin(t*3)))
  d.g.scale(side,1)
  d.path('wing',P,1.55,.5)
  d.g.setLineDash([9,10]);d.path('M0 0 L373 -222 L636 127 L62 166 Z M0 0 L636 127',P,1,.68);d.g.setLineDash([])
  d.clip(-4,-253,665*amt,522)
  d.path('wing',L,0,.12+.18*cover)
  d.path('wing',F,3.8)
  g.save()
  g.clip(new Path2D('M-2 2 C85 -5 206 -214 377 -223 C345 -201 326 -188 328 -176 C473 -144 605 -9 636 127 C557 61 458 26 393 130 Q321 51 237 151 Q177 84 63 166 L-2 2 Z'))
  for(let k=0;k<16;k++){
   let v=k/15
   let path=new Path2D();path.moveTo(21,12);path.quadraticCurveTo(207+220*v,-157-163*v,75+540*v,150-91*sin(v*9))
   d.path(path,L,2,.82)
  }
  g.restore()
  d.end();d.end()
  d.line(0,227,side*674,227,L,1.7)
  d.poly([[side*676,227],[side*655,218],[side*655,236]],A)
 }
 d.end()
 d.end()
 const name=pop(age+.107,.2)*(1-ease(t,178.16,178.4))
 d.text('WINGS',960,739,84,P,mono,800,'center',name)
 flyer(d)
}
import {sky} from './orion.mjs'
function reason(d){
 const {t,p,u,age}=d
 d.background('#dbceff')
 d.grid(0,0,W,H,69,I,.16)
 let x=1330,y=420
 beam(d,x,y,998,I,.096,t*.08)
 d.portrait('profile',1482-42*u,-75+19*u,1145,23*pulse(age,.16)+4*p,1)
 d.label('03   /   THE FIRST WORD',106,103,I,24)
 d.text('?',421,427,604,I,serif,900,'center',.19,687)
 let {idx,event}=notesRun(d,41,0)
 d.sub(452,497,1.0+.08*pulse(event,.114),-.047)
 stamp(d,'WHY',0,0,287,P,K,668,1.7,true)
 d.end()
 if(idx>=0)comet(d,472,492,event,597,64,K)
}
import {flight} from './flight.mjs'
export function finale(d){
 switch(d.shot){
 case 'together':together(d);break
 case 'minds':minds(d);break
 case 'transmit':transmit(d);break
 case 'next':next(d);break
 case 'lift':lift(d);break
 case 'drafting':drafting(d);break
 case 'sky':sky(d);break
 case 'reason':reason(d);break
 case 'flight':flight(d);break
 }
}
