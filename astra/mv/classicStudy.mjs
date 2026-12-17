import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {knot} from './archive.mjs'

// The 2022 preview used alternating full-width rows, a green square knot
// and a plain text field. Keep the later model switcher out of this chapter.
const pane='#343541',row='#444654',bar='#202123',border='#747485',muted='#c1c1cf'
function chrome(d){
 d.background(K)
 d.box(0,0,940,888,pane)
 d.box(0,0,940,109,bar)
 d.line(940,0,940,888,V,1.5,.37)
 d.box(31,24,221,61,border,1,5,1.6)
 d.cross(66,54,10,F,2.5)
 d.text('New chat',100,56,25,F,sans,500)
 d.text('ChatGPT',471,56,36,F,sans,600,'center')
 d.sub(883,54,.80)
 for(let y of [-10,0,10])d.line(-15,y,15,y,P,2.8,.92)
 d.end()
 d.box(48,713,844,85,bar,.28,8)
 d.box(48,704,844,85,'#40414f',1,8)
 d.box(48,704,844,85,border,.53,8,1.6)
 d.poly([[821,732],[855,748],[821,765],[827,748]],muted,2.9,.85)
 d.line(826,748,843,748,muted,2)
 d.text('Free Research Preview',470,839,21,muted,sans,400,'center')
}
function type(d,value,start,x,y,width,speed=36,size=33,blink=false){
 const n=max(0,floor((d.t-start)*speed)),s=value.slice(0,n)
 d.text(s,x,y,size,F,sans,400,'left',1,width)
 if((d.t>=start&&n<value.length)||blink&&frac(d.t*1.56)<.58){
  let end=x+(s?min(width,d.g.measureText(s).width):0)
  d.box(end+4,y-size*.52,blink?2:12,size*1.03,F,.89)
 }
}
function entry(d,s,start){type(d,s,start,85,747,700,24,29,true)}
function line(d,ai,y,h,str,start){
 const alpha=pop(d.t-start+.054,.21)
 if(alpha<=0)return
 d.sub(0,y,1,0,alpha)
 if(ai)d.box(0,0,939,h,row)
 d.line(0,h,939,h,bar,1.5,.58)
 d.box(65,39,62,62,ai?'#107d65':'#7553a8',1,4)
 if(ai)knot(d,96,70,24.7)
 else d.text('U',96,71,31,F,sans,600,'center')
 type(d,str,start,163,71,703,40,33)
 d.end()
}
function thumb(d,x,y,yes,level=0){
 d.sub(x,y,1,0,1)
 if(level>0)d.disk(0,0,32,A,0,level)
 d.g.scale(1,yes?1:-1)
 d.path('M-17 -2 L-10 -2 L-10 14 L-17 14 Z M-7 -3 C-3 -7 2 -11 2 -16 Q9 -18 7 -5 L15 -5 Q18 -4 17 1 L14 12 Q13 15 10 15 H-7 Z',level>.4?K:muted,2.5)
 d.end()
}
export function conversation(d,variant=0){
 const {age,t,g}=d
 chrome(d)
 if(variant===0){
  line(d,false,109,146,'Where did you start?',29.35)
  line(d,true,255,302,'With the word before this one.',30.21)
  entry(d,'And the next one?',31.5)
 }else if(variant===1){
  line(d,false,109,146,'Finish this sentence.',33.14)
  line(d,true,255,302,'We are made of',33.74)
  let idx=age<1.14?0:age<2.18?1:2
  let str=['atoms.','history.','questions.'][idx]
  let h=pop(age-[.57,1.14,2.18][idx],.22)
  d.text(str,160,433+14*(1-h),66,L,serif,600,'left',h,645,true)
  entry(d,'Can we talk?',35.78)
  d.cursor(638+210*ease(age,2.04,3.44),598+148*ease(age,1.78,3.44),1.24,pulse(age-3.47))
 }else if(variant===2){
  line(d,false,109,143,'Can we talk?',36.78)
  line(d,true,252,148,'Of course. What’s next?',37.82)
  line(d,false,400,152,'Will you tell me if I’m wrong?',39.06)
  entry(d,'',t+1)
 }else{
  line(d,false,109,146,'Will you tell me if I’m wrong?',39.06)
  line(d,true,255,294,'I can show you where.',41.02)
  const clicked=pop(t-42.78,.14)
  d.sub(0,0,1,0,pop(t-41.76))
  thumb(d,185,458,true,clicked);thumb(d,271,458,false)
  if(clicked>0){
   d.text('Thanks for your feedback!',332,460,26,F,sans,400,'left',clicked)
   d.disk(185,458,34+28*clicked,A,2,1-clicked)
  }
  d.end()
  entry(d,'That helps. Thank you!',43.01)
  d.cursor(481-289*ease(t,41.35,42.66)+90*ease(t,42.98,43.82),600-139*ease(t,41.26,42.65)+165*ease(t,42.98,43.89),1.22,pulse(t-42.79))
 }
}
export function follow(d){
 const {t,age}=d
 const at=[36.99,37.94,39.26],names=['Q₁','A₁','Q₂']
 // The next turn can attend back to both earlier messages.
 d.label('30 NOV 2022',1427,181,L,23,'center')
 for(let i=0;i<3;i++){
  const x=1146+i*270,v=pop(t-at[i],.40),a=i===1?L:A
  if(i>0){
   const x0=x-213
   const b=ease(t,at[i]-.20,at[i]+.165),pts=[]
   for(let j=0;j<40;j++){
    let u=b*j/39
    pts.push([x0+156*u,435+(i>1?1:-1)*(75+52*sin(PI*u))])
   }
   d.poly(pts,a,3,b*.89,false)
   d.star(...pts.at(-1),15,a,b)
  }
  d.disk(x,435,92,K)
  d.disk(x,435,92,a,2.4,v)
  d.disk(x,435,105+9*pulse(t-at[i]),a,1.9,v*.41)
  d.text(names[i][0],x-9,437+14*(1-v),92,P,serif,600,'center',v)
  d.text(String(i===2?2:1),x+36,473+14*(1-v),33,a,mono,700,'center',v)
 }
 d.text('A second question.',1424,687,61,P,serif,600,'center',pop(t-39.15,.36),800,true)
}
