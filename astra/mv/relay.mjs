import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {labelling} from './intro.mjs'
import {night} from './local-night.mjs'
export function plane(d,x,y,s,angle=0,a=1){
 d.sub(x,y,s,angle,a)
 d.poly([[153,-27],[-122,-96],[-72,-7],[-94,88]],P)
 d.poly([[153,-27],[-72,-7],[-35,51]],V)
 d.poly([[-72,-7],[-34,50],[-46,15],[153,-27]],I)
 d.poly([[-46,15],[-18,74],[153,-27]],A)
 d.end()
}
// Four readings on the path to the 2017 page that opens the film.
const stack=[
 ['1950','Computing Machinery and Intelligence','Alan M. Turing','MIND   /   LIX'],
 ['1986','Learning representations by back-propagating errors','D. E. Rumelhart, G. E. Hinton, R. J. Williams','NATURE   /   323'],
 ['2012','ImageNet Classification with Deep Convolutional Neural Networks','A. Krizhevsky, I. Sutskever, G. E. Hinton','NIPS   /   25'],
 ['2017','Attention Is All You Need','A. Vaswani, N. Shazeer, N. Parmar et al.','NIPS   /   30']
]
function slip(d,x,y,id,s,theta,alpha,sweep=0){
 const [year,title,authors,vol]=stack[id]
 d.sub(x,y,s,theta,alpha)
 d.box(-555,-67,1130,157,V,.44)
 d.box(-565,-79,1130,157,P)
 d.line(-407,-55,-407,52,I,1.4,.39)
 d.text(year,-488,-8,43,I,serif,700,'center',1,129)
 d.label('0'+(id+1),-489,38,'#15665f',18,'center')
 d.text(title,-377,-24,id===2?34:39,I,serif,700,'left',1,904)
 d.text(authors,-375,33,25,D,serif,400,'left',1,626,true)
 d.label(vol,530,33,'#614290',17,'right')
 d.line(-377,7,528,7,M,1.4,.62)
 if(sweep>0)d.line(-377,7,-377+905*sweep,7,'#15665f',3.2)
 d.end()
}
function log(d){
 const {t,age}=d
 paper(d,false,true)
 d.field(57,80,576,747,48,L)
 labelling(d,'RESEARCH ARCHIVE','08')
 const a=pop(t-d.at(28,0)+.079,.38),b=pop(t-d.at(28,3)+.055,.37)
 d.text('Every path.',106,309+22*(1-a),91,P,serif,600,'left',a,526)
 d.text('Every year.',111,435+22*(1-b),90,L,serif,600,'left',b,538,true)
 d.line(114,543,589,543,V,1.75,.67)
 d.icon('paper',148,624,.97,A,3,a)
 d.label('1950   —   2017',214,626,A,32,'left',a)
 for(let j=0;j<4;j++){
  let visible=pop(age+.087-j*.225,.35)
  if(visible===0)continue
  const v=ease(t,d.at(28,6)+j*.345,d.at(28,6)+j*.345+.414)
  slip(d,1245+220*(1-visible),193+177*j+23*(1-visible),j,.963,[.007,-.009,.008,-.006][j]+.054*(1-visible),visible,v)
  if(v>0&&v<1)d.cursor(882+865*v,199+177*j,.91)
  d.box(118+122*j,734,95,7,V,.36)
  d.box(118+122*j,734,95*v,7,A)
 }
}
function crystal(d,x,y,s,rot,alpha){
 d.sub(x,y,s,rot,alpha)
 for(let i=0;i<6;i++){
  d.sub(0,0,1,i*PI/3)
  d.line(0,0,0,-29,T,2.24)
  d.poly([[-7,-21],[0,-14],[7,-21]],T,2.1,1,false)
  d.end()
 }
 d.end()
}
const winter=[
 [167,472,'1950','Turing'],[473,563,'1974–1980','AI WINTER I'],[800,463,'1986','Backpropagation'],
 [1122,563,'1987–1993','AI WINTER II'],[1462,446,'2012','ImageNet'],[1753,425,'2017','Attention']
]
function handoff(d){
 const {t,u,age}=d
 d.background(K);d.field(0,0,W,890,149,P)
 d.grid(0,0,W,890,74,V,.064)
 let fold=ease(age,.016,.487),z=ease(t,122.57,125.89)
 const route=f=>[177+1567*f,308-119*sin(PI*f)+37*sin(tau*f+.35)]
 const [px,py]=route(z)
 d.label('08   /   THE YEARS BETWEEN',101,83,V,22)
 d.label('1950     —     2017',1822,83,L,22,'right')
 // Winter spans stay legible as the plane crosses them. The earlier
 // research reappears as points of light on the second half of the route.
 for(let i of [1,3]){
  let [cx,cy]=winter[i]
  const living=ease(px,cx-157,cx+255),snow=1-.74*living
  for(let k=0;k<38;k++){
   const x=cx+(rnd(k+671*i)-.5)*336+23*sin(k*83+t*.84)
   const p=frac(t*(.16+.1*rnd(k*7))+rnd(k+372)),y=97+p*413,op=sin(p*PI)*snow
   if(k%7===0)crystal(d,x,y,.37+.34*rnd(k*131),k+t*.55,op*.9)
   else d.disk(x,y,1.67+2*rnd(k+734),T,0,op*.85)
  }
 }
 let path=[]
 for(let j=0;j<=99;j++)path.push(route(j/99))
 d.g.setLineDash([9,12]);d.g.lineDashOffset=-59*t;d.poly(path,L,2.5,.62,false);d.g.setLineDash([])
 d.poly(Array.from({length:91},(_,i)=>route(z*i/90)),A,3.67,.96*fold,false)
 const pts=winter.map(([x,y])=>[x,y])
 d.poly(pts,V,1.95,.59,false)
 for(let i=1;i<pts.length;i++){
  let [x0,y0]=pts[i-1],[x,y]=pts[i]
  let h=ramp(px,x0,x)
  d.line(x0,y0,mix(x0,x,h),mix(y0,y,h),A,3.5)
 }
 for(let [i,[x,y,date,key]] of winter.entries()){
  let ice=i===1||i===3,passed=px>=x,co=passed?A:ice?T:L
  let k=ease(px,x-56,x+36),twinkle=sin(k*PI)
  d.disk(x,y,30,K);d.disk(x,y,30,co,2.66)
  if(ice)crystal(d,x,y,.73,t*.27,.94)
  else d.star(x,y,17+8*k,co)
  if(twinkle>0)d.disk(x,y,35+31*k,P,2,twinkle)
  d.text(date,x,y+79,ice?40:35,co,mono,700,'center')
  if(ice)d.label(key,x,y+134,P,24,'center')
  else d.text(key,x,y+128,33,P,serif,600,'center',1,294,true)
 }
 if(fold<1)slip(d,369-176*fold,276,3,.473*(1-fold),-.16-.21*fold,1-fold)
 plane(d,px,py,fold*(.89+.26*sin(z*PI)),.11-.15*cos(z*PI)+.13*cos(tau*z+.35))
 d.text('No one starts from scratch.',960,805,60,P,serif,600,'center',pop(age+.04,.31),1530,true)
}
function weave(d){
 const {t,u,age,q,p}=d
 d.background(K)
 const x=960,y=531
 dust(d,x,y,977,true,L,171)
 const v=ease(t,139.82,141.5),open=ease(t,145.73,148.08)
 for(let j=0;j<14;j++){
  const a=frac(j/14+.187*age),len=1031*a**2.3
  const width=2*len*1.68,height=2*len
  d.sub(x,y,1,.036*age+(a-.5)*.18)
  d.box(-width/2,-height/2,width,height,j%4?V:A,.84*sin(a*PI),12,a*4)
  if(j%3===0){
   let c=j%2?A:L;d.label(two(1+j)+' / SAVED',-width/2+9,-height/2+28,c,a*29+2,'left',a)
  }
  d.end()
 }
 const m=pop(age-.44,.77),fall=1-ease(t,145.61,146.33)
 d.sub(x,y,1.16-m*.16,0,m*fall)
 d.box(-526,-216,1052,432,K,.97,18);d.box(-526,-216,1052,432,V,.86,18,3)
 d.disk(-452,-151,8,A)
 d.label('GPT    /    OVERNIGHT RUN',-418,-151,L,23)
 d.label('COMPLETE',470,-151,A,22,'right',pop(age-1.4,.41))
 d.line(-467,-101,467,-101,L,1.45,.55)
 d.text('Good morning.',0,-6,84,P,serif,600,'center',v,844)
 const saved=pop(age-2.77,.54)
 d.text('I saved every step.',0,107,59,A,serif,600,'center',saved,883,true)
 d.end()
 let paperclip=pop(t-144.61,.45)
 const up=ease(t,145.83,147.865)
 let a=up*tau*.91
 let px=518+1045*up+291*sin(a),py=818-414*up-136*sin(PI*up)-199*sin(a*.76)
 let route=[]
 for(let k=0;k<75;k++){
  let j=up*k/74,r=j*tau*.91
  route.push([518+1045*j+291*sin(r),818-414*j-136*sin(PI*j)-199*sin(r*.76)])
 }
 d.poly(route,A,3,1-open,false)
 const dir=Math.atan2(py-route[73][1],px-route[73][0])
 if(paperclip>0)plane(d,px,py,.43+1.09*open,.1+dir,paperclip)
 d.fx.rgbSplit=.81+1.72*d.p;d.fx.glitch=.077*pulse(age-.08)+.115*ease(t,146.71,147.91)
}
import {dispatch} from './vortex.mjs'
import {loop,exchange as teach} from './evolution.mjs'
export function relay(d){
 switch(d.shot){
 case 'log':log(d);break
 case 'handoff':handoff(d);break
 case 'night':night(d);break
 case 'dispatch':dispatch(d);break
 case 'weave':weave(d);break
 case 'loop':loop(d);break
 case 'teach':teach(d);break
 }
}
