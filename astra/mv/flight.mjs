import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

// Climax. The same circular type, cream paper, symbols and misregistered
// inks as the eye and the hand. The camera pulls back, the figure never warps.
const ink='#221b32',violet='#ba9def',paperWhite='#fcf9ff'
function ring(d,x,y,r,t,a){
 d.sub(x,y,r/418,t*.069,a)
 for(let i=0;i<3;i++)d.disk(0,0,363+i*30,L,i===2?2.3:1.15,i===1?.45:.86)
 for(let i=0;i<96;i++){
  const u=i/96*tau,k=i%8===0?443:i%4===0?427:410
  d.line(cos(u)*393,sin(u)*393,cos(u)*k,sin(u)*k,L,i%8?1.31:2.5,i%8?.56:1.)
  if(i%8===0)d.star(cos(u)*440,sin(u)*440,15,P,1,-t*.069)
 }
 d.end()
}
function wake(d,x,y,side,progress){
 const u=unit(progress)
 if(u<=0||u>=1)return
 let at=p=>[x+side*(165+775*p),y+207*sin(p*PI)-256*p]
 let points=[]
 for(let j=0;j<=29;j++)points.push(at(max(0,u-.438+j*.438/29)))
 const c=side>0?L:A,a=sin(u*PI)
 for(let n=0;n<29;n++)d.line(...points[n],...points[n+1],c,.82+n*.14,a*(n+1)/29)
 let [xx,yy]=points[29]
 d.star(xx,yy,40,c,a)
 d.star(xx,yy,16,P,a)
}
function signals(d,t,x,y,saved){
 const {g}=d
 let n=saved?93:140
 for(let i=0;i<n;i++){
  let u=frac(i*.61803399+t*.088)
  let b=i*2.399963+t*.104,mag=181+746*u*u
  let px=x+cos(b)*mag*1.71,py=y+sin(b)*mag
  const a=sin(PI*u)*.69,c=i%7===0?A:i%2===0?L:F
  if(i%4)d.text('0?1+*'[(i*7)%5],px,py,9+12*u,c,mono,700,'center',a)
  else d.star(px,py,6+u*12,c,a,t*.19)
 }
}
function glyphscreen(d,t,rect){
 // The letters drift through the shadow plate, cut by the actual ink outline.
 const {g}=d,bank=d.art.unfurled.plates
 bank.inkClip(d.c,'unfurled',rect,()=>{
  for(let i=0;i<41;i++){
   const x=rect.x-100,y=rect.y+21*i-21*frac(t*1.32)
   let code=['  world.ask(me) -> listen()   ','  sketch     /    test    /    learn    ','  01  10  01  10    +    01    ','  side_by_side()     *     fly()     '][i%4].repeat(9)
   d.text(code.slice(i,i+256),x,y,15,L,mono,400,'left',.264)
  }
 },{ink:'black'})
}
function strikes(d,side,rect,notes,t){
 const ox=rect.x+rect.w*(side===-1?.304:.708)
 const oy=rect.y+rect.h*(side===-1?.051:.054)
 const a=.4+.31*sin(t*3+1.2*side)
 d.star(ox,oy,19+12*a,P,.77)
 for(let i=0;i<3;i++){
  let v=unit((t-notes[i]+.008)/.593)
  if(v===1||v===0)continue
  for(let j=0;j<12;j++){
   let angle=rnd(i*25+j)*1.47-.4,rad=(.67+.5*rnd(204+j))*318*out(v)
   let x=ox+side*rad*cos(angle),y=oy+63*v+rad*sin(angle)
   if(j%4)d.text('01?+'[(i+j)%4],x,y,22,side<0?P:A,mono,600,'center',1-v)
   else d.star(x,y,28*(1-.61*v),i%2?P:A,1-v)
  }
 }
}
function stampWords(d,t){
 const pulseAt=(at,x,y,s,sz,c,side)=>{
  let delta=t-at
  if(delta<-.055)return
  let l=pop(delta+.061,.173),w=sz*.601*s.length
  d.sub(x+side*65*(1-l),y+6*pulse(delta,.095),1,side*.049,l)
  d.box(-w/2-14+7,-sz*.524+7,w+28,sz*1.068,side>0?A:V,.85)
  d.box(-w/2-14,-sz*.524,w+28,sz*1.068,K)
  d.text(s,0,sz*.023,sz,c,mono,800,'center')
  d.end()
 }
 const a=1-ease(t,192.195,192.48)
 d.sub(0,0,1,0,a)
 for(let [i,w]of ['SIDE','BY','SIDE','WE','ALL','FLY'].entries()){
  let left=i<3,x=left?178:1749,k=i%3,y=[569,667,764][k]
  let hit=d.lines[42].words[4+i]
  let size=[94,91,94,95,96,98][i],c=[P,L,P,P,P,A][i]
  pulseAt(hit.t,x+(k-1)*(left?15:-15),y,w,size,c,left?-1:1)
 }
 d.end()
}
export function panorama(d,t,saved=false){
 let k=saved?1:ease(t,188.635,190.07),opening=ease(t,189.08,191.583)
 const at=d.lines[42].words.at(-1).notes
 const hits=saved?0:at.reduce((s,a)=>s+pulse(t-a,.12),0)
 const settle=saved?1:ease(t,192.11,192.355)
 const p=saved?0:d.p
 const x=960,y=saved?527:425
 d.background('#1e1832')
 d.grid(0,0,W,H,82,V,.048,6*t,0)
 beam(d,x,y,1476,L,.228+.054*opening+.02*p,.061*t,47)
 d.field(0,0,W,H,144,P,.79)
 signals(d,t,x,y,saved)
 ring(d,x,y,475+58*(1-k),t,.95)
 cage(d,x,y,545+(1-k)*124,t*.88,8,V,.53)
 globe(d,x,y,365+12*p,t*.5,.59,{tilt:-.36,col:L,filled:false})
 orbit(d,x,y,882,-.283,1.73,A,.82,4)
 // Start in close on her face. The open silhouette resolves on "side by side".
 const ww=saved?1654:mix(2733,1409,k)+53*(1-opening)+7*hits
 const launch=26*ease(t,at[0]-.129,at[0]+.145)-92*ease(t,at[1]-.026,at[2]+.124)
 const hh=ww*941/1672,cy=saved?531:mix(850,438,k)-5*sin(2.09*t)+launch
 const cx=saved?960:960-141*(1-k)+9*cos(2.93*t)*sin(k*PI)
 const dst={x:cx-ww/2,y:cy-hh/2,w:ww,h:hh}
 let inkPress=d.art.unfurled.plates
 let drift=(1-settle)*(2.2+1.83*p+1.24*hits)
 // The old orange slot carries violet. A small mint offset echoes the human colour from the duet.
 const roles={cream:paperWhite,orange:violet,black:ink}
 if(!saved&&drift>0)inkPress.inks(d.c,'unfurled',dst,{plates:[{ink:'all',role:A,offset:[-drift*2.29,drift*.63],alpha:.64}]})
 inkPress.inks(d.c,'unfurled',dst,{
   roles,offset:{cream:[drift*1.23,drift*.58],orange:[-.34*drift,0],black:[0,0]},
   keyline:{color:violet,width:saved?1.7:1.87,alpha:.83}
 })
 if(!saved&&settle<.7)glyphscreen(d,t,dst)
 for(let side of [-1,1]){
  strikes(d,side,dst,at,saved?194:t)
  if(!saved)wake(d,x,506,side,(t-(side<0?190.032:190.49))/1.94)
 }
 if(!saved){
  stampWords(d,t)
  d.fx.raysAt=[x,y];d.fx.rays=.101+.046*hits
  d.fx.streak=.046+.022*hits
  d.fx.bloomAll=.16+.05*hits;d.fx.bloomThreshold=.721
  d.fx.glow=.235
 }
}
export function flight(d){panorama(d,d.t)}
export function saveArt(d,x,y,w){
 d.sub(x,y,w/1920);d.sub(-960,-540)
 panorama(d,192.53,true)
 d.end();d.end()
}
