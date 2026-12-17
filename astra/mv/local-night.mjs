import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import land from './land.json' with {type:'json'}

// Pacific-centred equirectangular map. Keep the date-line reference near
// 180° stationary. A *different* marker follows local mean solar midnight.
// The lighted half uses equinox geometry; mapped sleep is an example, not
// a claim that civil time, sunset and sleep always coincide.
export const cities=[
 ['Taipei',121.56,25.03,8],['Tokyo',139.69,35.68,9],
 ['San Francisco',-122.4,37.77,-7],['Mexico City',-99.13,19.43,-6],
 ['São Paulo',-46.6,-23.55,-3],['Dakar',-17.4,14.7,0],
 ['Accra',-.19,5.55,0],['Nairobi',36.8,-1.29,3],
 ['Delhi',77.2,28.6,5.5],['Singapore',103.8,1.29,8],
 ['Sydney',151.2,-33.86,11],['Auckland',174.76,-36.85,13],
 ['Vancouver',-123.12,49.28,-7],['Cairo',31.24,30.05,2],['Jakarta',106.85,-6.21,7],
 ['Paris',2.35,48.86,1],['Hanoi',105.85,21.03,7],
 ['Chicago',-87.62,41.88,-5],['New York',-74,40.7,-4]
]
const steps=[[125.67,14.7],[126.69,17.23],[127.13,18.21],[127.718,22],
 [128.92,23.24],[129.29,24],[130.36,30],[131.14,45.9],[131.48,48],
 [132.12,54],[132.776,70],[133.074,72],[133.41,74.2]]
// Slope-limited Hermite interpolation keeps the clock monotone even in
// the fast timelapse between two consecutive nights.
export function localHours(t){
 const n=min(steps.length-2,max(0,steps.findLastIndex(a=>t>=a[0])))
 const [s0,x0]=steps[n],[s1,x1]=steps[n+1]
 const delta=i=>(steps[i+1][1]-steps[i][1])/(steps[i+1][0]-steps[i][0])
 const slope=i=>i<=0?delta(0):i>=steps.length-1?delta(i-1):2/(1/delta(i-1)+1/delta(i))
 const u=ramp(t,s0,s1),m=(s1-s0)*u*(1-u)
 return mix(x0,x1,smooth(u))+m*((1-u)*slope(n)-u*slope(n+1))
}
export const longitude=v=>((v%360)+360)%360
export const nightLongitude=h=>longitude((8-h)*15)
export const daylightAt=(lon,h)=>cos((longitude(lon)-nightLongitude(h))*PI/180)<0
export function sleeping(hours,tz=8){
 const local=24*frac((hours-8+tz)/24)
 return local>=22||local<6
}
let paths
function continents(){
 if(paths)return paths
 // Existing geographic rings end at ±180°. Two copies wrap at Greenwich.
 const p=new Path2D()
 for(let ar of land)for(let extra of [0,360]){
  for(let j=0;j<ar.length;j++){
   const [lon,lat]=ar[j]
   if(!j)p.moveTo(lon+extra,90-lat);else p.lineTo(lon+extra,90-lat)
  }
  p.closePath()
 }
 return paths=p
}
function face(d,x,y,on){
 d.sub(x,y)
 if(on){
  d.disk(0,0,15,L)
  d.disk(6,-5,14,I)
 }else{
  d.disk(0,0,8,A)
  for(let j=0;j<8;j++)d.line(cos(tau*j/8)*12,sin(tau*j/8)*12,cos(tau*j/8)*17,sin(tau*j/8)*17,A,2.4)
 }
 d.end()
}
const math='"Cambria Math","Times New Roman",serif'
function link(d,x,y,x1,y1,lane,alpha,show){
 const a=alpha*show
 if(a<=0)return
 const height=106+12*(lane%5)
 const f=q=>[mix(x,x1,q),mix(y,y1,q)-height*4*q*(1-q)]
 d.poly(Array.from({length:53},(_,k)=>f(k/52)),lane%2?L:A,lane?1.48:3.1,(lane?.55:1)*a,false)
 for(let j=0;j<(lane?1:4);j++){
  const v=frac(.965*d.t+j*.25+lane*.713)
  const [dx,dy]=f(v)
  d.disk(dx,dy,lane?3.72:5.8, P,0,a)
  if(!lane)d.star(dx,dy,17,A,a)
 }
}
export function night(d){
 const {t,g,p}=d
 const h=localHours(t),mid=nightLongitude(h)
 const call=d.at(30,5),slumber=d.at(30,4)
 const glide=ease(t,slumber+.101,call+.081),arrive=ease(t,slumber+.29,call-.025)
 const w=1482-402*glide,cx=960-306*glide,cy=406-31*glide
 const sc=w/360,hh=144*sc,y0=cy-hh/2,l=cx-w/2
 const here=(lon,lat)=>[l+longitude(lon)*sc,y0+(78-lat)*sc]
 const isNight=sleeping(h)
 d.background(K);d.field(0,0,W,885,138,F,.53)
 d.label('08   /   LOCAL NIGHT',94,68,V,21)
 d.label('TAIPEI    /    UTC+8',1777-464*glide,67,L,19,'right')
 const today=floor(h/24)+1
 const wallH=floor(h)%24,wallM=floor(frac(h)*60)
 d.sub(954-271*glide,68)
 d.label('DAY  '+two(today),-36,0,F,23,'right')
 d.text(two(wallH)+':'+two(wallM),12,0,44,isNight?L:A,mono,700)
 d.end()
 d.sub(l,y0,sc);d.clip(0,0,360,144);g.translate(0,-12)
 const world=continents()
 d.box(0,12,360,144,'#162b36',.60)
 d.path(world,A,0,.42);d.path(world,'#b6f6e7',.22,.83)
 // The geometric day and night each span 180°. Keep the edges soft.
 for(let z of [mid-360,mid,mid+360]){
  if(z+94<0||z-94>360)continue
  const left=z-90
  const grad=g.createLinearGradient(left-3,0,left+183,0)
  grad.addColorStop(0,'rgba(20,15,36,0)');grad.addColorStop(.034,'#17132b')
  grad.addColorStop(.966,'#17132b');grad.addColorStop(1,'rgba(20,15,36,0)')
  d.box(left-3,12,186,144,grad,.98)
  g.save();g.beginPath();g.rect(left,12,180,144);g.clip()
  d.path(world,V,0,.28);d.path(world,L,.19,.62)
  g.restore()
  for(let k of [-90,90])d.line(z+k,12,z+k,156,V,.41,.66)
 }
 for(let j=1;j<24;j++)d.line(j*15,12,j*15,156,L,.143,.19)
 for(let j=1;j<11;j++)d.line(0,j*15,360,j*15,L,.14,.21)
 g.save();g.clip(world)
 g.font='600 2.31px '+mono;g.textAlign='left'
 for(let j=0;j<57;j++){
  let q=''
  for(let i=0;i<130;i++)q+=rnd(j*71+i*37)<.45?'0':'1'
  g.fillStyle=P;g.globalAlpha=.21;g.fillText(q+q+q,0,j*3+2+frac(t*.225)*3)
 }
 g.restore()
 // Explicitly labelled 180-degree approximation, not a border atlas.
 g.setLineDash([2.2,2.4]);d.line(180,12,180,156,P,.511,.96);g.setLineDash([])
 d.line(mid,12,mid,156,A,.83)
 d.line(mid+.76,12,mid+.76,156,F,.28,.45)
 d.end();d.end()
 d.corners(l-5,y0-5,w+10,hh+10,L,14,.65)
 d.sub(cx,y0+20)
 d.box(-152,-18,304,36,I,.92,3)
 d.text('DATE LINE  ≈  180°',0,1,21,F,mono,700,'center')
 d.end()
 const marker=l+sc*mid
 d.poly([[marker-9,y0+hh+1],[marker+9,y0+hh+1],[marker,y0+hh-14]],A)
 const mx=max(l+45,min(l+w-45,marker))
 d.text('00:00',mx,y0+hh+23,23,A,mono,700,'center')
 // At the featured user's bedtime we first follow the local handoff, then
 // fan out across cities as each independent example user goes to sleep.
 const tx=1526,ty=364,rx=216
 for(let [k,[town,lon,lat,tz]]of cities.entries()){
  let [x,y]=here(lon,lat)
  const q=24*frac((h-8+tz)/24)
  const dark=sleeping(h,tz)
  const sleepingAmount=smooth(unit(min(q>=18?q-22:q+2,q>=18?30-q:6-q)*1.88))
  d.disk(x,y,6.8,K)
  if(!dark)d.star(x,y,12+5*p,P)
  else d.disk(x,y,5.19,V,1.91,.91)
  if(k!==0)link(d,x,y,tx-rx*.736,ty+rx*.72,k,sleepingAmount*(k%3===0?.86:.37),ease(t,call+.27,call+.73))
 }
 const [ux,uy]=here(121.56,25.03)
 d.disk(ux,uy,20,K);d.disk(ux,uy,18,isNight?L:A,2.52)
 d.star(ux,uy,13+4*p,isNight?L:A)
 d.line(ux,uy+21,ux-38,uy+80,F,1.8)
 const bx=ux-97,by=uy+105
 d.box(bx-129,by-30,266,61,I,.966,9)
 d.box(bx-129,by-30,266,61,isNight?L:A,.8,9,1.52)
 face(d,bx-99,by,isNight)
 d.label(isNight?'YOU  /  ASLEEP':'YOU  /  AWAKE',bx+24,by+1,isNight?L:A,20,'center')
 if(arrive>.001){
  link(d,ux+22,uy,tx-rx*.743,ty+rx*.704,0,isNight?1:.0,arrive)
  d.sub(tx,ty,.63+.37*arrive,0,arrive)
  compass(d,0,0,rx+14,t,L,.73)
  d.disk(0,0,rx,K);d.sub(0,0)
  g.beginPath();g.arc(0,0,rx-2,0,tau);g.clip()
  beam(d,0,0,345,L,.175,t*.074,30)
  d.picture('profile',22,-rx+10,rx*2.35)
  d.end()
  d.star(-rx*.743,rx*.704,32+9*p,A)
  d.end()
  d.label('GPT    /    RUNNING',tx,653,A,22,'center',arrive)
 }
 const nightWord=pop(t-125.94,.446)*(1-ease(t,call-.15,call+.29))
 d.text(t<slumber?'Your world.':'While you sleep…',cx,802-56*glide,59,P,serif,600,'center',nightWord,768,true)
 const draw=pop(t-call+.044,.445)
 if(draw>0){
  d.sub(960,756+32*(1-draw),1,0,draw)
  d.box(-824,-64,1648,144,K,.96)
  d.line(-823,-63,822,-63,V,1.65,.6)
  d.label('NAVIER–STOKES',-797,6,A,23)
  d.text('∂ₜu + (u · ∇)u − νΔu + ∇p = f',56,6,55,P,math,400,'center',1,878)
  for(let j=0;j<3;j++)d.disk(656+j*44,7,8+j,A,0,.35+.62*unit(.5+.5*cos(t*6.1-j*1.15)))
  d.line(-823,74,822,74,V,1.7,.58)
  d.line(-823,74,-823+1645*ease(t,129.11,133.27),74,A,3.2)
  d.end()
 }
}
