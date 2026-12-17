import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {icons} from './kit.mjs'
import {wing} from './intro.mjs'
const versions=['GPT-3','GPT-4','GPT-5','GPT-6 Astra']
const years=['2020','2023','2025','2026']
const names=['The next word','Words and images','A path through the problem','Working together']
const shade=[L,T,'#a6c5ff',P]
const once=(t,a,d=.233)=>ease(t,a,a+d)
function genTime(d){return [d.at(31),d.at(32),d.at(33),d.at(33,3)]}
function strip(d,n){
 const y=765,starts=genTime(d)
 d.box(0,y-55,W,184,K,.98)
 const X=[255,695,1135,1574]
 for(let i=0;i<3;i++){
  const l=X[i]+24,r=X[i+1]-24
  let f=ease(d.t,starts[i],starts[i+1])
  d.line(l,y,r,y,V,2,.34)
  if(f>0)d.line(l,y,l+(r-l)*f,y,L,3.6)
  d.poly([[r-10,y-9],[r,y],[r-10,y+9]],n>i?L:M,2,1,false)
 }
 for(let i=0;i<4;i++){
  const x=X[i],active=i===n,c=i<=n?shade[i]:M,m=active?pulse(d.t-starts[i],.252):0
  d.disk(x,y,15+9*m,c,2.35,i<=n?1:.6)
  if(n>=i)d.star(x,y,12+m*10,c)
  d.text(years[i],x-42,y+60,28,c,mono,500,'right',i<=n?1:.68)
  d.line(x-19,y+47,x-19,y+70,M,1,.88)
  d.text(versions[i],x+2,y+60,30,c,sans,active?700:500,'left',i<=n?1:.68)
  if(active)comet(d,x,y,d.t-starts[i],159,16,c,tau/2,-PI/2)
 }
}
function field(d,x,y,w,h){
 const {t}=d
 d.clip(x,y,w,h)
 d.grid(x,y,w,h,44,V,.112,-7*t,.55*t)
 for(let i=0;i<19;i++){
  let row=i+floor(t*2)
  const label=('0000'+(row*1711).toString(16)).slice(-5)
  d.text('0x'+label,x+6,y+(i-frac(t*2))*31,15,L,mono,400,'left',.38)
  d.text([0,1,1,0,1,0][row%6].toString(),x+w-17,y+(i-frac(t*2.4))*34,17,V,mono,700,'left',.38)
 }
 d.end()
}
function simulate(d,k,sceneAge,dyn){
 const {t,g,p}=d
 d.sub(1408,346)
 // One question, four ways of answering it. A word, its image, paired paths, a voice.
 if(k===0){
  const visible=pop(sceneAge,.45)
  d.label('TEXT IN',-348,-161,M,19)
  d.text('What if we could',-349,-75,65,P,serif,600,'left',visible,689)
  let seq=['fly?','talk?','learn?'],n=sceneAge<.91?1:sceneAge<1.77?2:0
  for(let j=0;j<3;j++){
   let a=pop(sceneAge-.14*j,.24)
   const ww=170+30*j,x=[-350,-156,68][j]
   d.box(x,21,ww,93,j===n?L:D,a,9)
   d.text(seq[j],x+ww/2,68,40,j===n?K:P,mono,700,'center',a)
   d.box(x,144,ww,7,V,.25)
   d.box(x,144,ww*(j===n?.89:.19)*a,7,j===n?P:V)
  }
  d.line(-347,202,298,202,M,1.6,.59)
  d.label('NEXT TOKEN',-347,245,V,20)
  if(t*2%1<.68)d.box(280,233,14,23,L)
 }else if(k===1){
  d.sub(-295,-30,.953,0)
  d.path('wing',L,2.2,.96)
  g.save();g.clip(new Path2D(icons.wing))
  const line=ease(sceneAge,0,3.12)*670
  d.box(0,-230,line,430,V,.18)
  for(let i=0;i<16;i++){
   let term=' wing(s)   ∂   0x01   fly   '
   let row=term.repeat(3)
   d.text(row.slice(i,44+i),-55,-223+i*28+frac(t*.8)*27,22,T,mono,700,'left',.83)
  }
  d.clip(0,-260,line,540);wing(d,0,0,1,0,1);d.end()
  g.restore()
  d.end()
  let x=-302+638*ease(sceneAge,0,3.12)
  d.line(x,-262,x,160,T,3)
  d.star(x,157,13,T)
  d.corners(-329,-277,674,446,T)
  d.text('“wing”',15,237,61,P,serif,600,'center',1,340,true)
 }else if(k===2){
  // Competing routes bend around the obstacle. The simulated agent selects the viable path.
  for(let i=0;i<9;i++){
   const best=i===3,z=.21+i*.08,m=ease(sceneAge,.18,2.22)
   const f=u=>[-347+u*638,(i-4)*45*sin(PI*u)+sin(u*tau*1.21+i*.38)*35-68*sin(PI*u)]
   const points=[]
   for(let j=0;j<=48;j++)points.push(f(j/48))
   d.poly(points,best?A:L,best?5:1.64,best?1:.57-m*.33,false)
   let h=best?ease(sceneAge,.27,2.67):frac(sceneAge*.64+z)*.78
   d.disk(...f(h),best?12:4,best?P:L)
   if(best)d.star(...f(h),26,P)
  }
  d.disk(300,36,48,A,2.4)
  d.star(300,36,24,A)
  d.disk(-347,0,12,F)
  d.box(-254,202,513,69,I,.97,10)
  d.label(sceneAge<1.55?'SEARCH':'PATH FOUND',0,236,A,23,'center')
 }else{
  d.sub(0,3,1+.005*p)
  beam(d,0,0,581,L,.25,t*.112,48)
  cage(d,0,0,363,t*1.46,7,V,.84)
  d.field(-392,-284,798,631,98,P)
  // Use the approved line art intact. Only punctuation and the surrounding
  // mechanical halo move, so the raised hand and the resting hand remain stable.
  d.portrait('insight',-58,-328,850,2.8+13*pulse(sceneAge,.095))
  const hit=d.at(33,3,2),aha=pop(t-hit+.104,.168)
  const x=146,y=-123
  for(let i=0;i<2;i++){
   const a=pop(sceneAge+.021-.155*i,.137)*(1-aha)
   d.disk(x+39*i,y,9,A,0,a)
  }
  if(aha>0){
   d.sub(x+9,y-8,aha*(1+.139*pulse(t-hit,.1)),.179,aha)
   d.path('M-9 -27 L-15 -99 Q0 -114 15 -99 L8 -27Z',K,11)
   d.path('M-9 -27 L-15 -99 Q0 -114 15 -99 L8 -27Z',A)
   d.disk(0,0,15,K);d.disk(0,0,11,A)
   d.star(46,-78,16,P)
   d.end()
  }
  d.end()
 }
 d.end()
}
function generation(d,k,epoch,signal=0){
 const {g,t}=d
 d.background('#151320')
 d.field(37,0,1820,705,124,V,.61)
 d.clip(963,0,957,712)
 field(d,1002,79,863,557)
 simulate(d,k,t-epoch,signal)
 d.end()
 d.line(963,57,963,664,L,1.6,.43)
 d.label('MODEL HISTORY',100,87,M,24)
 d.label(years[k],876,87,shade[k],26,'right')
 const enter=ease(t,epoch-.058,epoch+.154)
 const s=k===3?'GPT-6':versions[k]
 d.text(s,84,257+16*(1-enter),202,shade[k],mono,800,'left',1,762)
 if(k===3)d.text('Astra',93,437,118,L,serif,600,'left',1,712,true)
 else d.text(names[k],101,440,58,P,serif,600,'left',1,762,true)
 d.line(102,527,873,527,V,1.73,.72)
 strip(d,k)
}
export function loop(d){
 const {t,g,q,p}=d
 const cues=d.lines.slice(31,34).flatMap(l=>l.words)
 const j=max(0,cues.findLastIndex(w=>t>=w.t-.016))
 const k=j===11?3:floor(j/4),began=genTime(d)[k]
 let word=cues[j],step=max(0,word.notes.findLastIndex(y=>y<t+.016)),dt=t-word.t
 generation(d,k,began,step)
 let parts=['CAL CU LA TION','CON TRA DIC TION','I TE RA TION','REV E LA TION'][j===11?3:min(2,j%4)].split(' ')
 let x=108
 const c=j===11?A:j%4===1?X:L
 d.text('>',x,611,54,A,mono,800)
 x+=63
 for(let i=0;i<4;i++){
  let w=parts[i].length*50*.60
  d.text(parts[i],x,610-4*pulse(t-word.notes[i],.098),50,i===step?c:i<step?P:M,mono,800)
  if(i===step)d.line(x,646,x+w,646,c,4)
  x+=w
 }
 for(let i=0;i<4;i++)d.box(690+i*48,607,32,9,i<=j%4?c:M,i<=j%4?1:.28)
 d.fx.glitch=.14*pulse(dt,.117)
 d.fx.rgbSplit=2*pulse(dt,.069)
 if(j===11){comet(d,1578,171,dt-.38,343,23,A,1.9,-.65);d.fx.rays=.11*pulse(dt,.209)}
}
import {humanity} from './humanity.mjs'
export function exchange(d){
 const {t,p,age}=d
 let times=d.lines[34].words.map(w=>w.t),j=max(0,times.findLastIndex(w=>w<=t+.018))
 const dir=j<3
 d.background(K)
 d.field(0,0,W,730,173,L)
 beam(d,960,325,635,V,.097,t*.21)
 const hand=humanity(d)
 compass(d,367,310,224,t,A,.47)
 d.text('Humanity',366,604,53,A,serif,600,'center',1,463,true)
 compass(d,1545,310,205,-t,L,.78)
 d.sub(1545,310)
 d.g.beginPath();d.g.arc(0,0,195,0,tau);d.g.clip()
 beam(d,0,0,405,L,.31,t*.091)
 d.picture('insight',-20,-179,511)
 d.end()
 d.text('GPT-6 Astra',1545,604,53,L,serif,600,'center',1,465,true)
 const m=j===6?1:ease(t,dir?times[0]:times[3],dir?times[2]+.15:times[5]+.15)
 function arrow(sign,a,active){
  const left=hand[0]+9,reach=hand[1],right=1305
  const arc=q=>[mix(left,right,q),mix(reach,sign===1?243:409,q)+(sign===1?-101:198)*sin(PI*q)]
  const f=u=>arc(sign>0?u:1-u)
  const all=Array.from({length:72},(_,i)=>f(i/71))
  const trace=Array.from({length:72},(_,i)=>f(i/71*a))
  const c=sign>0?A:L
  d.poly(all,M,1.6,.51,false);d.poly(trace,c,3.6,active?1:.49,false)
  if(active){d.disk(...f(a),9,c);d.star(...f(a),22,P)}
  let [x,y]=f(1),[bx,by]=f(.958)
  d.sub(x,y,1,Math.atan2(y-by,x-bx))
  d.poly([[-20,-11],[0,0],[-20,11]],c,2.91,.91,false)
  d.end()
 }
 arrow(1,dir?m:1,dir)
 arrow(-1,dir?0:m,!dir&&j<6)
 if(j<6){
  const s=d.lines[34].words[j].text.replace('.','').toUpperCase()
  d.text(s,960,335-7*pulse(t-times[j],.106),149,j%3===1?P:(j===0||j===5)?A:L,mono,800,'center',1,619)
 }else{
  const a=pop(t-times[6]+.02,.15)
  d.sub(960,339,1+.12*(1-a),-.02,a)
  d.box(-342,-77,684,154,L)
  d.text('EVOLUTION',0,6,114,K,mono,800,'center')
  d.end()
  comet(d,960,375,t-times[6],766,95,F)
 }
 strip(d,3)
}
