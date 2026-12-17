import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

// The reverse angle uses an intact rear portrait in front of two articulated
// wing meshes. Coordinates are in the 1024 × 1536 plate's shoulder frame.
// A downstroke drives lift. The wrists lag the shoulder and the flexible
// outer fingers camber behind them. Foreshortening is perspective projected.
const ink='#211934',membrane='#b699df',light='#fcf8ff'
function rz([x,y,z],a){return [x*cos(a)-y*sin(a),y*cos(a)+x*sin(a),z]}
function rx([x,y,z],a){return [x,y*cos(a)-z*sin(a),y*sin(a)+z*cos(a)]}
function ry([x,y,z],a){return [z*sin(a)+x*cos(a),y,z*cos(a)-x*sin(a)]}
const plus=(a,b)=>a.map((v,i)=>v+b[i])
function project([x,y,z]){
 const f=4950/(4950-z)
 return [x*f,y*f]
}
function dragonWing(d,side,f,bank){
 const g=d.g
 const high=cos(f),drive=sin(f)
 const shoulder=[95,0,0]
 const wristAngle=-.235*high+.036*bank*side
 const sweep=.21-.167*drive
 const arm=p=>plus(shoulder,ry(rz(p,wristAngle),sweep))
 const wrist=arm([526,-274,28])
 const bone=p=>project(arm(p))
 const hand=(x,y,z=0)=>{
  const outer=[x,y,z]
  const fold=.27-.21*cos(f-.78)
  const beam=ry(rx(outer,-.078+.215*drive),fold)
  return project(plus(wrist,rz(beam,-.372*cos(f-.655)+.062*side*bank)))
 }
 d.sub(0,0);g.scale(side,1);g.lineJoin='round';g.lineCap='round'
 const root=project(shoulder),knuckle=project(wrist),w=hand
 const tips=[w(868,789,-100),w(503,548,-158),w(203,501,-135),bone([375,246,-23]),[113,284]]
 const ribs=[w(721,-42,77),w(519,136,51),w(293,86,27),bone([438,-10,87])]
 const web=w(414,-70,20),hook=w(526,-27,18)
 const edge=new Path2D()
 edge.moveTo(...root)
 edge.bezierCurveTo(...bone([239,-27,46]),...bone([383,-234,26]),...knuckle)
 edge.quadraticCurveTo(...w(310,-128),...w(535,-14,7))
 edge.quadraticCurveTo(...w(337,-54),...w(301,17,-18))
 edge.bezierCurveTo(...w(657,69,21),...w(976,417,-11),...tips[0])
 edge.quadraticCurveTo(...w(789,221,-132),...tips[1])
 edge.quadraticCurveTo(...w(393,269,-131),...tips[2])
 edge.quadraticCurveTo(...w(55,331,-187),...tips[3])
 edge.quadraticCurveTo(...bone([274,112,-98]),...tips[4])
 edge.closePath()
 d.path(edge,ink,31);d.path(edge,light,20);d.path(edge,membrane)
 g.save();g.clip(edge)
 for(let i=0;i<4;i++){
  const a=tips[i],r=ribs[i]
  const strip=new Path2D()
  strip.moveTo(...knuckle)
  strip.quadraticCurveTo(...r,...a)
  strip.quadraticCurveTo(r[0]+(4-i)*21,r[1]+38,...knuckle)
  d.path(strip,i===3?'#8966ae':'#9979c6',0,.74)
  const rib=new Path2D()
  rib.moveTo(...knuckle);rib.quadraticCurveTo(...r,...a)
  d.path(rib,ink,21-i*1.7)
  d.path(rib,light,9-i*.72)
 }
 const cap=new Path2D()
 cap.moveTo(...root)
 cap.bezierCurveTo(...bone([202,29,4]),...bone([404,-189,90]),...w(87,19,5))
 cap.quadraticCurveTo(...w(270,37),...w(359,55))
 cap.lineTo(...w(645,-249));cap.lineTo(...w(-179,-312))
 cap.lineTo(...bone([0,-299,0]));cap.closePath()
 d.path(cap,ink)
 const spar=new Path2D();spar.moveTo(...root)
 spar.bezierCurveTo(...bone([212,-34,52]),...bone([424,-223,51]),...knuckle)
 spar.quadraticCurveTo(...web,...hook)
 spar.quadraticCurveTo(...w(293,-48),...w(253,23))
 spar.bezierCurveTo(...w(603,98),...w(941,367),...tips[0])
 d.path(spar,ink,42);d.path(spar,light,25)
 const lance=new Path2D()
 lance.moveTo(...knuckle)
 lance.quadraticCurveTo(...w(295,-128),...w(559,-9))
 lance.quadraticCurveTo(...w(211,-59),...knuckle)
 d.path(lance,light)
 const fold=new Path2D();fold.moveTo(...knuckle)
 fold.quadraticCurveTo(...bone([327,-75,-34]),...tips[4])
 d.path(fold,ink,20);d.path(fold,light,9)
 g.restore()
 d.path(edge,ink,6.5)
 d.disk(...knuckle,15,light)
 d.star(...knuckle,42,A,.9)
 d.end()
}
function horizon(d,t,lift,speed){
 const level=698+187*lift,mid=955-203*lift
 const w=2410-660*lift,rim=level+w
 const map=(x,off=0)=>rim-sqrt(max(.001,w*w-(x-mid)*(x-mid)))+off
 for(let j=0;j<6;j++)d.disk(mid,rim,w+68-j*12,V,0,.037+.008*j)
 d.disk(mid,rim,w,'#211c36')
 d.disk(mid,rim,w,A,3.4,.98)
 d.disk(mid,rim,w+7,P,1.52,.83)
 d.disk(mid,rim,w+29,L,1.5,.35)
 for(let k=0;k<6;k++)d.disk(mid,rim+36*k,w,L,1.5,.21)
 d.sub(0,0);d.g.beginPath();d.g.arc(mid,rim,w,0,tau);d.g.clip()
 for(let i=0;i<31;i++){
  const x=mid+(i-16)*89
  const y=map(x)
  d.line(x,y,mid+(x-mid)*1.67,1230,V,1.22,.19)
 }
 for(let i=0;i<563;i++){
  const x=frac(rnd(i+531)+.03*lift)*1950-15
  const y=map(x,11+pow(rnd(i*433),2)*355)
  if(y>1090)continue
  const a=.31+.38*rnd(i*57)+.21*sin(i*9.82+t*3)
  if(i%18===0)d.star(x,y,13+7*sin(t*4+i),i%3?P:A,a)
  else d.box(x,y,3+3*rnd(i*7),3.5,i%5?L:A,a)
 }
 d.end()
 for(let j=0;j<5;j++){
  const x=mid+(j-2)*246+26*sin(j*8.24),y=map(x)
  d.star(x,y,31+35*pulse(t-192.17-j*.067),j%2?L:A)
 }
}
function pilots(d,time,x,y,glide){
 // Several independent trails from the world climb with her.
 for(let i=0;i<7;i++){
  let base=95+(255-87*ease(time,.79,1.43))*i
  const px=base+(i%2?140:-40)
  const age=time-.13*i
  let show=ease(age,-.28,.51)
  const trajectory=k=>{
   const r=k*1.17
   return [mix(px,x+(i-3)*123,r*.73)+112*sin(r*PI+i)*(1-k),
     1158-(1158-y)*k+68*sin(r*2+i*8)]
  }
  const col=i%2?A:L
  d.poly(Array.from({length:52},(_,n)=>trajectory(n/51)),col,1.45,.226*show,false)
  const point=frac(.473*age+.317*i)
  let pts=Array.from({length:24},(_,k)=>trajectory(max(.0,point-.088+.088*k/23)))
  d.poly(pts,col,3.5,.86*show,false)
  d.star(...trajectory(point),27*show,col)
 }
}
export function ascent(d){
 const {t,p,g}=d
 const start=d.lines[42].words.at(-1).notes[2]
 const s=t-start,up=ease(s,-.04,1.79),away=ease(s,.449,3.89)
 const phase=s*tau/(beat*2)+.178
 const heading=up*(.103+.024*sin(phase*.5))
 const x=960-389*up+17*sin(2.23*s)*up
 const y=306-12*up-58*away+17*cos(phase-.65)+8*(1-up)
 const height=748-244*up-119*away
 const scale=height/1536
 d.background('#19132d')
 d.field(0,0,W,H,229,P,.37)
 d.grid(10,0,W,H,84,L,.043,-.8*t,62*s)
 beam(d,x,y,1461,V,.097+.036*(1-away),t*.03,37)
 d.sub(x,y,1,0,.54)
 compass(d,0,0,378+96*up,t*.95,L,.5)
 orbit(d,0,0,578+181*(1-up),-.185,.68,A,.67,4)
 d.end()
 for(let i=0;i<94;i++){
  const tx=rnd(49+i*73)*1950,ty=frac(rnd(84+i)+s*(.135+.14*rnd(i*793)))*1162-41
  const length=25+44*rnd(3*i),a=.26+.26*sin(i*37.3+t*1.52)
  d.line(tx,ty,tx+length*(tx-x)*.000246,ty+length,V,1.72,a)
  if(i%7===0)d.star(tx,ty,8+abs(a)*16,L,.91)
 }
 horizon(d,t,up,s)
 pilots(d,s,x,y,up)
 // The rear angle has its own wing roots and never distorts the drawing.
 d.sub(x,y,scale,heading)
 for(let side of [-1,1])dragonWing(d,side,phase,heading)
 d.picture('ascent',29,-374,1024,1536,1)
 d.end()
 for(let j=0;j<4;j++){
  const k=ramp(s,j*.171-.066,.9+j*.171)
  if(k>0&&k<1)d.disk(960,881+104*k,128+661*k,A,j===1?4:2,(1-k)*.81,14+54*k)
 }
 const show=ease(s,1.153,1.645),one=pop(s-1.5,.46),two=pop(s-1.82,.416)
 if(show>0){
  d.sub(1190+111*(1-show),0,1,0,show)
  d.line(0,236,587,236,V,1.88,.74)
  d.label('LOOKING AHEAD',3,186,A,24)
  d.text('2027',-10,393,227,P,serif,700,'left',1,645)
  d.text('Still learning.',4,578+15*(1-one),77,L,serif,600,'left',one,651,true)
  d.text('Together, toward AGI.',4,682+15*(1-two),59,F,serif,600,'left',two,636)
  d.line(3,767,587,767,V,1.64,.63)
  const path=ease(s,1.79,3.78)
  d.line(3,767,3+584*path,767,A,3.84)
  d.star(3+584*path,767,17+9*p,A)
  d.end()
 }
 d.fx.raysAt=[x,y];d.fx.rays=.075;d.fx.glow=.251
}
