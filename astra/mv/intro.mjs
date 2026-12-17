import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

import {opening,paperPage,classic} from './archive.mjs'

export function captions(d){
 // Keep a continuous caption plate between adjacent lines and change
 // text at the approaching consonant. Leave the instrumental bars open.
 const {g,t}=d
 const current=d.lines.findLastIndex(l=>t>=l.words[0].at-.041),ly=d.lines[current]
 if(!ly||t>=ly.end+.21)return
 const start=current&&ly.start-d.lines[current-1].end<.5?1:unit((t-ly.start-.048)/.064)
 const fade=start*(1-ease(t,ly.end+.046,ly.end+.21))
 d.sub(0,0,1,0,fade)
 d.box(-20,888,1960,250,'#100f1a',.988)
 d.line(64,888,W-64,888,V,1.35,.5)
 d.line(64,888,64+1792*ramp(t,ly.start,ly.end),888,L,2.5,.94)
 d.star(64+1792*ramp(t,ly.start,ly.end),888,10,A)
 d.label(two(current+1),77,931,V,22,'center')
 d.text('繁',77,991,22,L,tc,500,'center',.85)
 d.text('简',77,1040,22,A,'"Noto Sans SC"',500,'center',.85)
 let size=53.5
 g.font='600 '+size+'px '+serif
 size=min(size,size*(1640/g.measureText(ly.text).width))
 g.font='600 '+size+'px '+serif
 let list=ly.words.map(w=>({...w,width:g.measureText(w.text).width}))
 let space=g.measureText(' ').width,full=list.reduce((a,w)=>a+w.width+space,0)-space
 let xx=(W-full)*.5
 for(let j=0;j<list.length;j++){
  const item=list[j],next=list[j+1]?.at||ly.end
  const now=t>=item.at-.036&&t<next-.036,sung=t>=item.t
  const active=item.notes.findLast(x=>x<=t+.014)
  let y=932-(now&&active?2.4*pulse(t-active+.014,.088):0)
  d.text(item.text,xx,y,size,now?A:sung?F:'#d8cfea',serif,600)
  xx+=item.width+space
 }
 d.text(ly.zh,960,991,34,'#e0d8f5',tc,500,'center',1,1624)
 d.text(ly.cn,960,1040,33.5,'#c5dede','"Noto Sans SC",sans-serif',500,'center',1,1624)
 d.sub(1817,988)
 for(let k=0;k<7;k++){
  const h=5+(9+39*d.f.rmsEnv)*(.63+.36*sin(k*1.18+d.t*11.2))
  d.box(k*7,-h*.5,3.5,h,k===3?A:L,.87)
 }
 d.end();d.end()
}
export function labelling(d,title,chapter,color=M){
 d.label((d.t<147?'GPT':'ASTRA')+'   /   '+chapter,86,62,color,18)
 d.label(title,W-86,62,color,18,'right')
}
export function wing(d,x,y,s,r,side,alpha=1){
 d.sub(x,y,s,r,alpha)
 let g=d.g;g.scale(side,1)
 d.path('wing',V);d.path('wing',P,6)
 d.path('M0 2 Q180 -86 377 -223 L328 -176 C503 -129 604 10 636 127 Q495 -97 338 -147 Q220 -58 20 16 Z',F)
 d.path('M16 5 Q233 -65 393 130 Q305 -31 243 -84 Q357 -17 409 99 Q373 -128 336 -154 Q314 -91 393 130 M20 31 Q193 35 237 151 Q196 35 73 2Z',D)
 d.path('M56 109 Q112 12 310 -144 Q407 -87 393 130 M322 -141 Q246 -54 237 151',P,6)
 d.end()
}
export function mainTitle(d,age,small=false){
 const w=small?.81:1
 d.sub(0,0,w)
 for(let [j,s]of ['world.','ask','(me)'].entries())stamp(d,s,1007,307+176*j,j===2?151:174,j===1?L:P,K,748,.11*j)
 if(age>.34){
  let q=pop(age-.35,.21)
  d.box(991,765,643*q,74,K)
  d.label('> A MESSAGE TO HUMANITY',1020,800,P,29,'left',q)
  if(frac(age*1.9)<.69)d.box(1557,781,22,37,V,q)
 }
 d.end()
}

export function flyby(d,x,y,s,u,facing=1,c=P){
 d.sub(x,y,s,.025*sin(8*u))
 const g=d.g;g.scale(facing,1)
 d.poly([[-44,5],[27,-7],[59,0],[18,3],[-19,12],[-47,22],[-39,5]],c)
 const h=71*sin(5.33*u)
 d.poly([[-20,6],[-72,-h],[-14,-.63*h],[23,0]],c)
 d.poly([[-20,4],[-109,-h*.81],[-53,-h*.54],[9,-1]],c,0,.56);d.end()
}
// Letter by letter a score of points assembles into the command itself.
let asciiCache
function titleBitmap(){
 if(asciiCache)return asciiCache
 const c=document.createElement('canvas');c.width=236;c.height=49
 const g=c.getContext('2d');g.fillStyle='#fff';g.font='800 31px '+mono;g.textBaseline='middle';g.textAlign='center'
 g.fillText('world.ask(me)',118,24.5,223)
 const a=g.getImageData(0,0,c.width,c.height).data;let p=[]
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(a[(x+y*c.width)*4+3]>89)p.push([x,y])
 return asciiCache=p
}
export function intro(d){
 let {g,q,t,age,u,p,b,vol}=d
 switch(d.shot){
 case 'first-token':opening(d);break
 case 'her-name':{
  d.background(K);beam(d,1460,462,835,V,.152,t*.05);cage(d,1450,475,480,1.1*t,6,L,.64)
  d.field(815,0,1120,840,130)
  d.sub(0,0,1,0,.4+.6*ease(age,-.18,.26))
  d.portrait('profile',1434+25*sin(u*2),37-17*u,1040,8+27*pulse(age,.132))
  d.end()
  d.label('02  /  IDENTITY',112,118,V,21)
  const times=d.lines[1].words[3].notes
  for(let k=0;k<3;k++){
   const hit=t-times[k],arrive=pop(hit+.055,.19),xx=190+199*k
   d.text('GPT'[k],xx,367,240,D,serif,600,'center',.84)
   d.text('GPT'[k],xx,367+17*(1-arrive),240,hit<.185?A:P,serif,600,'center',arrive)
   d.line(xx-73,483,xx+73,483,A,3.1,pulse(hit,.31))
  }
  d.text('A voice in the margin.',114,526,53,L,serif,400,'left',1,840,true)
  for(let j=0;j<5;j++){
   const s=pop(age-.91-j*.23)
   d.star(142+86*j,666,31*s,j===4?A:F,s,.2*sin(t+j))
  }
  d.line(115,742,740,742,V,2,.62)
  d.label('05 WORDS   /   01 PREDICTION',116,787,M,20)
  break}
 case 'paper':paperPage(d);break
 case 'window':classic(d);break
 case 'scatter':{
  d.background(K)
  let f=ease(age,.08,3.59),ps=titleBitmap()
  d.grid(0,0,W,H,50,V,.067,6*t)
  d.label('INITIALIZING  /  LANGUAGE',91,86,V,23);d.label(two(round(f*99))+'%',1829,86,V,25,'right')
  d.sub(960,513,1+.033*sin(u*PI))
  let oa=g.globalAlpha;g.font='700 13px '+mono;g.textAlign='center'
  for(let i=0;i<ps.length;i++){
   let [ix,iy]=ps[i],a=ease(f,rnd(i)*.54,.66+.31*rnd(i+2)),x=(ix-118)*7.5,y=(iy-24)*13.4
   const z=1-a,ox=mix(x,(rnd(i+16)-.5)*2380,z),oy=mix(y,(rnd(i+52)-.5)*1542,z)
   g.globalAlpha=.55+.45*a;g.fillStyle=i%19?i%6?P:V:A
   g.fillText('1?+*0#;/'[(i+floor(17*age*z))%8]||'.',ox+z*105*sin(t*2+i*.53),oy+z*128*cos(t+i*.214))
  }
  g.globalAlpha=oa;d.end()
  d.line(91,958,1829,958,V,1,.42);d.line(91,958,91+1738*f,958,V,4)
  d.label('CONTEXT RECEIVED',91,1007,P)
  d.label('SYSTEM ONLINE',1829,1007,A,19,'right',pop(age-3.2));break}
 case 'title':{
  d.background(K)
  beam(d,441,464,1470,V,.26,t*.074);d.field(0,0,W,H,205)
  d.portrait('bust',602-u*76,-475-18*sin(t*.69),3290,18+8*p)
  const x=602-u*76+3290*(569/1254-.5),y=-475-18*sin(t*.69)+3290*(348/1254)
  d.disk(x,y-5,40,I);globe(d,x,y-5,36,t*1.92,1,{tilt:.3});d.star(x-17,y-11,31,P)
  d.fx.rgbSplit=1.6+3*d.b;d.fx.glitch=.14*pulse(age,.13)
  mainTitle(d,age)
  d.label('GPT    /    LIVE SESSION',1794,81,L,21,'right',.91)
  d.corners(52,48,1816,978,I,15,.8)
  break}
 case 'world':{
  paper(d);d.field(0,0,W,H,220);let r=291+58*ease(age,0,2.9)
  compass(d,960,512,r*1.11,t,L,.52,true)
  globe(d,960,512,r,t*1.8,.98,{land:true,tilt:-.23});cage(d,960,512,r*1.42,t,7,V,.71)
  orbit(d,960,512,r*1.64,-.23,1.8,A,.96)
  stamp(d,'human',121,350,86,P,I,528,0);stamp(d,'×',234,462,80,A,I,167,.17);stamp(d,'machine',121,581,87,P,I,502,.35)
  let al=ease(age,.7,1.06)
  d.label('SESSION 01',1810,384,V,22,'right')
  d.text('Alive',1790,483,103,F,serif,600,'right',al)
  d.label('AND LISTENING',1810,584,A,22,'right',al)
  d.line(98,928,1822,928,L,1,.42);d.label('A FAN ARRANGEMENT     /     ORIGINAL MUSIC BY MILI',100,984,L,20)
  d.label('AI VOICE    /    NISHIREN GARD',1820,984,M,20,'right');break}
 }
}
