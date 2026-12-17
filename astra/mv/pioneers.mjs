import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

// Two silhouettes drawn directly in the same three printing inks as the
// other shots. X points to the nose, Y is spanwise, Z is height in feet.
const white='#fcf8ff',pale='#d5c1fd',shade='#211933',lilac='#ac8adb'
function frame(d,az,el,scale){
 const {g}=d
 const ax=cos(az),ay=sin(az),ez=cos(el),ed=sin(el)
 const tasks=[]
 function eye([x,y,z]){
  const h=x*ay-y*ax,v=h*ez+z*ed
  const k=scale*110/(110-v)
  return [k*(x*ax+y*ay),k*(h*ed-z*ez),v]
 }
 function queue(list,fill,col,width,opacity=1,bias=0){
  const data=list.map(eye),pts=data.map(([x,y])=>[x,y])
  let z=data.reduce((s,a)=>a[2]+s,0)/data.length
  tasks.push({pts,fill,col,width,opacity,z:z+bias})
 }
 function rod(a,b,r=.104,col=white,alpha=1,shift=0){
  queue([a,b],null,col,r*scale,alpha,shift)
 }
 function sheet(pts,fill=white,col=pale,stroke=1.6,alpha=1,bias=0){
  queue(pts,fill,col,stroke,alpha,bias)
 }
 function paint(){
  g.lineJoin='round';g.lineCap='round'
  tasks.sort((a,b)=>a.z-b.z)
  for(let {pts,fill,col,width,opacity} of tasks){
   if(fill)d.poly(pts,fill,0,opacity)
   if(col&&width>0)d.poly(pts,col,width,opacity,!!fill)
  }
 }
 return {eye,rod,sheet,paint}
}

// Vostok 3KA in orbit, after separation from its launch vehicle.
// +X is the forward end. The sphere is the return module, the larger
// truncated cones are the equipment module. No wings or solar panels.
function vessel(d,time){
 const ink='#221b36',rim='#faf7ff',surface='#cebaf4',dark='#6c548d'
 const {g}=d
 g.lineCap='round';g.lineJoin='round'
 // Aerials, support lattice, cold gas nozzles and retro-engine bell.
 for(let side of [-1,1]){
  d.sub(0,0);g.scale(1,side)
  d.poly([[-83,90],[-18,129],[11,120],[61,81]],rim,5,1,false)
  d.line(-107,104,-178,169,P,3);d.line(-151,150,-182,172,P,5)
  d.line(75,96,70,177,rim,4);d.line(78,92,138,155,rim,3)
  d.line(147,83,244,116,surface,3)
  d.poly([[139,81],[155,96],[131,103],[123,87]],surface)
  d.line(-183,54,-230,91,P,5)
  d.end()
 }
 d.poly([[-188,-26],[-203,-24],[-229,-37],[-229,37],[-203,24],[-188,26]],rim)
 d.poly([[-214,-27],[-226,-32],[-226,32],[-214,27]],dark)
 d.poly([[-192,-75],[-132,-115],[-78,-115],[40,-75],[40,75],[-78,115],[-132,115],[-192,75]],surface)
 d.poly([[-192,7],[-132,10],[-83,8],[36,5],[36,75],[-82,115],[-132,115],[-192,75]],dark)
 d.poly([[-191,-74],[-132,-113],[-77,-113],[18,-80],[22,-46],[-87,-75],[-132,-75],[-191,-50]],rim)
 for(let k=0;k<10;k++){
  let y=cos(PI*k/9)
  d.poly([[-190,76*y],[-133,115*y],[-79,115*y],[36,74*y]],ink,k%3?1.7:4,.57,false)
 }
 for(let [x,r]of [[-190,77],[-135,114],[-83,116],[-74,113],[-28,98]]){
  d.disk(x,0,11,ink,0,.9,r);d.disk(x+2,0,7,P,2.9,.85,r)
 }
 d.poly([[-192,-75],[-132,-115],[-78,-115],[40,-75],[40,75],[-78,115],[-132,115],[-192,75]],rim,4)
 d.box(-124,-112,30,225,ink,1,3)
 for(let i=0;i<9;i++)d.box(-119,-99+24*i,18,12,i%2?L:rim,.84,2)
 // The near face of the bottle ring frames the neck of the sphere.
 for(let i=-4;i<=4;i++){
  let theta=i*PI/8,x=-7+14*cos(theta),y=112*sin(theta)
  let r=16.6+4*cos(theta)
  d.disk(x,y,r+2,ink)
  d.disk(x,y,r,surface)
  d.disk(x+3,y+3,r-4,dark)
  d.disk(x-3,y-5,r*.38,P)
 }
 d.disk(114,0,112,ink)
 d.disk(114,0,109,rim)
 d.disk(117,2,102,surface)
 d.sub(114,0)
 g.beginPath();g.arc(0,0,105,0,tau);g.clip()
 d.path('M-102 -109 Q-84 57 102 69 L97 114 H-111 V-112Z',dark)
 d.path('M-93 -85 C-94 -2 -31 73 99 75 L67 109 L-92 121 L-129 -81Z',ink,0,.67)
 // Shallow straps describe the surface without soft shading.
 for(let side of [-1,1]){
  d.sub(0,0);g.scale(1,side)
  d.path('M-99 54 C-51 40 32 37 108 60',ink,5,.89)
  d.path('M-99 49 C-51 35 32 32 108 55',rim,2.4,.68)
  d.end()
 }
 d.path('M35 -113 Q-4 -17 43 116 M-57 -102 Q-81 -17 -57 93',ink,4,.84)
 d.end()
 // Forward hatch, viewing port, external optical and radio equipment.
 d.disk(123,-10,51,ink,0,1,54)
 d.disk(123,-10,43,rim,0,.96,46)
 d.disk(124,-10,37,surface,0,1,41)
 d.disk(110,-7,13,ink);d.disk(112,-9,7,dark)
 d.star(113,-10,4+1.2*sin(time*4),P)
 d.box(125,-26,17,31,dark,.85,2)
 for(let j=0;j<3;j++)d.line(129,-20+j*8,138,-20+j*8,P,1.6)
 for(let j=0;j<9;j++){
  let a=tau*j/9
  d.disk(123+47*cos(a),-10+50*sin(a),2.37,L)
 }
 d.disk(206,6,11,ink,0,.96,31);d.disk(206,6,6,P,2,.88,24)
 d.box(76,-118,41,18,rim,1,4);d.box(82,-119,29,9,ink,1,3)
 d.line(86,-112,52,-181,rim,3.7)
 d.line(202,-58,263,-70,rim,4)
 d.line(186,75,223,137,rim,3)
 d.box(-155,-138,19,26,rim,1,2)
}
export function vostok(d){
 const {t,g}=d
 const start=d.at(40,4)-.14
 if(t<start-.17)return
 let v=ramp(t,start-.16,185.05),arc=1-(1-v)**1.7
 const point=p=>[-138+607*p,644-95*p-26*sin(p*PI)-24*p*p]
 const path=Array.from({length:78},(_,i)=>point(arc*i/77))
 const [x,y]=point(arc)
 let f=pop(t-start+.14,.34)
 d.sub(0,0,1,0,f)
 d.g.setLineDash([13,10]);d.g.lineDashOffset=-31*t
 d.poly(path,L,2,.62,false);d.g.setLineDash([])
 const ttl=ease(t,start-.075,start+.37)
 d.sub(0,10*(1-ttl),1,0,ttl)
 d.text('Vostok 1',107,745,81,P,serif,600,'left',1,452,true)
 d.label('12 APR 1961    /    YURI GAGARIN',111,816,A,20)
 d.end()
 d.sub(x,y,.494+.106*arc,-.445-.09*arc,1)
 vessel(d,t)
 d.end()
 d.end()
}
function mainplanes(r){
 const bays=[-20,-15.3,-10.52,-5.65,-1.02,1.02,5.94,10.75,15.59,20+1/3]
 const panel=(s,y,top)=>{
  const edge=max(0,abs(y)-(y>0?19.53:19.20))
  // The light fabric surface has 1:20 camber, with slight anhedral at the tips.
  return [3.25-6.5*s+(.5-s)*(-1.6*edge*edge),y,(top?3.04:-3.04)+1.30*s*(1-s)+.386*(.5-s)-.832*(y/20.2)**2]
 }
 for(let i=0;i<bays.length;i++){
  const y=bays[i]
  const front=panel(.11,y,0),rear=panel(.84,y,0),topfront=panel(.11,y,1),toprear=panel(.84,y,1)
  r.rod(front,topfront,.129,white);r.rod(rear,toprear,.092,pale)
  for(let [a,b]of [[front,topfront],[rear,toprear]])for(let t of [0,.936]){
   const h=a[2]+(b[2]-a[2])*t
   r.rod([a[0],y,h],[a[0],y,h+.322],.166,lilac)
  }
  if(i===0||i===bays.length-1){
   r.rod(toprear,front,.036);r.rod(topfront,rear,.036)
  }
  if(!i)continue
  let y0=bays[i-1]
  r.rod(panel(.11,y0,0),topfront,.032,white,.91)
  r.rod(panel(.11,y0,1),front,.032,white,.91)
  r.rod(panel(.84,y0,1),rear,.023,pale,.71)
  r.rod(panel(.84,y0,0),toprear,.023,pale,.71)
  for(let top of [0,1]){
   const face=top?white:pale
   const N=6
   for(let j=0;j<N;j++){
    const s=j/N,t=(j+1)/N
    r.sheet([panel(s,y0,top),panel(t,y0,top),panel(t,y,top),panel(s,y,top)],face,face,.94)
   }
   for(let a of [0,1]){
    r.rod(panel(a,y0,top),panel(a,y,top),.092,top?white:L)
   }
   const count=i===5?2:5
   for(let j=0;j<count;j++){
    const u=mix(y0,y,j/count)
    r.rod(panel(0,u,top),panel(.34,u,top),.041,shade,.37,1.85)
    r.rod(panel(.34,u,top),panel(1,u,top),.031,shade,.28,2)
   }
   for(let s of [.09,.84])r.rod(panel(s,y0,top),panel(s,y,top),.041,shade,.34,.59)
  }
 }
}
function canardAndSkids(r){
 for(let side of [-1,1]){
  const y=1.23*side
  // Twin long runners curve up into the braces for the front elevator.
  const pts=[[-3.55,y,-4.48],[4.7,y,-4.48],[6.37,y,-4.39],[7.63,y,-4.11],[8.83,y,-3.55],[9.56,y,-2.71],[9.97,y,-1.58],[10.13,y,-.30]]
  for(let j=1;j<pts.length;j++)r.rod(pts[j-1],pts[j],.159,white)
  r.rod([2.54,y,3.14],[10.13,y,1.18],.139,white)
  r.rod([3.17,y,-3],[10.15,y,-.68],.095,pale)
  r.rod([2.51,y,-2.88],[2.62,y,-4.48],.14)
  r.rod([-2.23,y,-2.75],[-2.45,y,-4.48],.14)
  r.rod([2.52,y,-3.06],[-2.4,y,-4.47],.066)
  r.rod([-.74,y,-3.04],[6.62,y,-4.32],.057)
  r.rod([2.47,y,3.18],[7.87,y,-3.96],.038)
  r.rod([6.38,y,2.16],[6.38,y,-4.38],.094)
  r.rod([10.06,y,-1.39],[10.06,y,1.12],.149)
  for(let z of [-1.05,1.08])r.rod([10,y,z],[10,5.96*side,z],.107)
  for(let i of [3.68,5.86])r.rod([10,side*i,-1.05],[10,side*i,1.08],.11)
  // Pair of vertical rudders on the rear booms.
  const rear=.68*side
  for(let z of [-2.74,2.74])r.rod([-2.65,y,z],[-8.10,rear,z*.737],.109,white)
  r.rod([-2.36,y,-2.84],[-8.1,rear,2.1],.049,pale)
  r.sheet([[-7.8,rear,-2.18],[-10,rear,-2.18],[-10,rear,2.19],[-7.8,rear,2.19]],side<0?white:lilac,L,1.52)
  for(let z of [-1.12,0,1.12])r.rod([-7.86,rear,z],[-9.96,rear,z],.041,shade,.63,.45)
 }
 for(let z of [-1.05,1.08]){
  r.sheet([[9,-6,z-.08],[11,-6,z+.1],[11,6,z+.1],[9,6,z-.08]],white,L,2)
  for(let y=-5;y<6;y++)r.rod([9,y,z],[11,y,z+.107],.038,I,.45,.7)
  r.rod([11,-6,z+.11],[11,6,z+.11],.071)
 }
 for(let z of [-2.05,2.05])r.rod([-9,-.7,z],[-9,.7,z],.098)
}
function motors(r,t){
 // Shallow paired wooden pusher blades, in counter-rotation. Their
 // apparent speed is reduced to stay readable between 60 Hz frames.
 for(let side of [-1,1]){
  const cy=5*side,cz=-.46
  for(let z of [-2.85,3.02]){
   r.rod([-2.41,side*5.1,z],[-4.14,cy,cz],.117,pale)
   r.rod([-4.05,cy,cz],[1.6,.48,-2.18],.065,white)
  }
  r.rod([-2,cy,cz],[-4.85,cy,cz],.135,white)
  for(let j=0;j<2;j++){
   const turn=side*(t-178.49)*9.62+.61+PI*j
   const point=(a,b,add=0)=>[-4.87,cy+a*cos(turn+add)-b*sin(turn+add),cz+a*sin(turn+add)+b*cos(turn+add)]
   for(let k=2;k>=0;k--){
    const p=(a,b)=>point(a,b,-k*side*.09)
    r.sheet([p(0,-.12),p(1.72,-.22),p(3.9,-.24),p(4.25,-.08),p(4.09,.12),p(3,.32),p(1.43,.22),p(0,.1)],k===0?A:L,null,0,k?.12:1)
   }
  }
 }
 const cushion=[[-1.94,.06,-2.94],[.84,.06,-2.94],[.87,.06,-1.93],[-1.78,.06,-1.93]]
 r.sheet(cushion,white,L)
 r.sheet([[-1.81,-1.38,-2.94],[.81,-1.38,-2.94],[.85,-1.38,-1.87],[-1.78,-1.38,-1.87]],L,white)
 for(let j=0;j<4;j++){
  const x=-1.54+.628*j
  r.rod([x,-1.38,-2.48],[x,-1.38,-1.63],.41,white)
  r.rod([x,-1.38,-1.69],[x+.24,-1.82,-1.55],.094,K)
 }
 r.rod([2.37,-1.18,-2.71],[2.37,-1.18,.48],.43,P)
 r.rod([2.49,-1.18,.36],[2.49,-1.18,1.93],.24,A)
}
export function flyer(d){
 const {t}=d,appear=ease(t,178.324,179.316),roll=ease(t,178.51,181.52)
 if(appear<=0)return
 const action=ease(t,180.287,181.437)
 const beats=d.lines[39].words.at(-1).notes
 const power=beats.reduce((z,a)=>z+pulse(t-a,.106),0)
 const x=865+241*roll+101*action,y=395-58*action
 d.clip(0,0,1920,886)
 d.sub(0,0,1,0,pop(t-178.282,.38))
 d.label('17 DEC 1903',1808,94,L,22,'right')
 d.text('Wright Flyer',108,726,76,P,serif,600,'left',1,628,true)
 d.label('ORVILLE & WILBUR WRIGHT',113,802,A,23)
 // The launch rail and its shadow stay on the paper as the biplane climbs.
 d.line(701,717,1819,717,L,1.59,.48)
 for(let j=0;j<34;j++)d.line(701+33.8*j,717,701+33.8*j,717-(j%4?9:19),L,1.55,.58)
 d.line(701,717,701+1104*roll,717,A,3.07,.8)
 d.star(701+1104*roll,717,12+12*power,A)
 d.end()
 d.sub(x,y,1,-.006-.051*action,1)
 const r=frame(d,.721-.196*roll,.103+.041*roll,37.84+2.47*roll)
 mainplanes(r);canardAndSkids(r);motors(r,t)
 d.sub(0,0,1,0,appear)
 r.paint()
 d.end();d.end()
 for(let i=0;i<3;i++){
  const m=pulse(t-beats[i],.18)
  if(!m)continue
  let xx=1416+i*144,yy=566-i*94
  d.star(xx,yy,37*m,A)
  comet(d,xx,yy,t-beats[i],204,18,P,1.92,-.55)
 }
 d.end()
}
