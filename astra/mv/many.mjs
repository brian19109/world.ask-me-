import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {plane} from './relay.mjs'

// A field of agents looking at one question. Repeated cells represent
// parallel work; the lyric's billion is not a measured process count.
const fg='#271d39',plum='#603d97',green='#17625f'
const maths='"Cambria Math","Times New Roman",serif'
function pool(d){
 const {t}=d
 const born=d.at(35,6)
 const ag=d.art.researchers.original
 for(let i=0;i<3;i++){
  const stride=89+i*19
  for(let k=0;k<22;k++){
   const x=-60+frac(k/22+t*.012*(i%2?1:-1))*2050
   for(let side of [-1,1]){
    const y=444+side*(99+stride*i+33*sin(x*.005+side*.44+t*.7+i))
    const alpha=pop(t-born+.13-.2*rnd(k*14+i+303),.347)
    const w=(40+15*i)*(.93+.09*sin(k+i+2.9*t))
    const which=(k+i*7+(side===1?2:1))%3
    d.sub(x,y,1,0,alpha*(i===0?.117:i===1?.125:.163))
    d.g.drawImage(ag,512*which,0,512,512,-w/2,-w/2,w,w)
    d.end()
   }
  }
 }
}
function seat(d,x,y,k,size,angle,a){
 d.sub(x,y,1,angle*.025,a)
 d.disk(0,0,size*.548,K)
 d.disk(0,0,size*.536,k===2?A:V,1.85)
 d.disk(0,0,size*.51,I)
 d.g.drawImage(d.art.researchers.original,k*512,0,512,512,-size*.5,-size*.5,size,size)
 d.star(size*.374,-size*.397,size*.075+5*d.p,k===2?A:P)
 d.end()
}
function constellation(d,away){
 const {t}=d
 pool(d)
 for(let side of [-1,1]){
  for(let i=0;i<7;i++){
   const edge=i%2===0
   const turn=pop(t-d.at(35,6)+.102-.031*i,.318)
   const xx=960+side*(edge?767:604)+side*48*away
   const yy=153+i*98+9*sin(t*2+i+side)
   const e=turn*(1-away)
   const end=[960+side*175,462+(i-3)*25]
   const line=p=>[mix(xx,end[0],p),mix(yy,end[1],p)+77*sin(PI*p)*(i-3)/3]
   const k=(i+(side<0?0:2))%3
   const s=edge?143:117
   let progress=frac((t-d.at(35,6))*.95-.101*i-(side>0?.113:0))
   d.poly(Array.from({length:25},(_,j)=>line(j/24)),k===2?A:V,1.72,.62*e,false)
   if(progress<.89){
    const sample=line(progress)
    d.star(...sample,14+6*d.p,k===2?A:P,e)
   }
   seat(d,xx,yy,k,s*(.57+.43*turn),sin(t*1.87+i),e)
  }
 }
}
function axis(d,grow){
 const x=-307,delta=-79,y=117
 d.text('Δ > 0 ?',139,-32,76,green,maths,600,'center',1,311)
 d.text('H ≥ 0',-191,-37,46,plum,maths,600,'center')
 d.line(x,y,335,y,fg,2)
 d.poly([[335,y],[315,y-9],[315,y+9]],fg)
 d.text('E',357,y,27,fg,maths,600)
 d.disk(x,y,7,fg);d.text('0',x,y+32,24,fg,mono,600,'center')
 d.line(delta,y-16,delta,y+11,green,3)
 d.text('Δ',delta,y+32,29,green,maths,600,'center')
 d.line(x,y-34,x,y-70,green,2.2)
 d.line(delta,y-34,delta,y-70,green,2.2)
 d.line(x,y-50,mix(x,delta,grow),y-50,green,3.2)
 if(grow>.85)d.poly([[delta,y-50],[delta-14,y-57],[delta-14,y-43]],green)
 d.label('GAP?',(x+delta)/2,y-74,green,18,'center',grow)
 d.text('spec(H) ∩ (0, Δ) = ∅',137,y-48,33,fg,maths,400,'center',1,359)
}
function manuscript(d,appear,fold){
 const {t}=d
 const w=898,h=623,turn=pop(t-d.at(35,10,1),.326)
 d.sub(960+110*fold,442-153*fold,.93*appear*(1-.82*fold),-.019+.68*fold,appear*(1-ease(fold,.68,.99)))
 d.box(-434,-296,w,h,V,.64)
 d.box(-451,-315,w,h,P)
 d.box(-408,-274,809,6,fg)
 d.label('NEXT QUESTION',-403,-224,green,22)
 d.label('MILLENNIUM PROBLEM',399,-224,plum,19,'right')
 d.text('Yang–Mills',-1,-147,94,fg,serif,700,'center',1,787)
 d.text('Existence and Mass Gap',-1,-63,48,plum,serif,600,'center',1,788,true)
 d.line(-401,-14,400,-14,fg,1.8,.59)
 d.sub(0,90);axis(d,turn);d.end()
 d.line(-400,267,400,267,fg,2,.58)
 d.text('Quantum theory on ℝ⁴',0,286,22,plum,maths,600,'center')
 if(fold>0){
  d.poly([[-449,-314],[-449,308],[-449+883*fold,-313+329*fold]],L,0,fold)
  d.poly([[447,-314],[447,308],[446-878*fold,-313+306*fold]],V,0,fold)
 }
 d.end()
}
export function minds(d){
 const {t,age,p}=d
 d.background(K)
 d.grid(0,0,1920,895,72,V,.065,11*t,-t*4)
 d.field(31,57,1865,787,135,L,.37)
 const one=d.at(35,9),pass=d.at(36),pass2=d.at(36,3)
 const focus=ease(t,one-.102,one+.191),away=ease(t,pass2+.012,pass2+.453)
 constellation(d,away)
 const v=1-ease(t,one-.138,one+.061)
 if(v>0){
  d.sub(960,443,1+.033*p,0,v)
  d.box(-491,-171,982,342,K,.936,3)
  d.corners(-481,-161,962,322,L,21,.85)
  d.text('1,000,000,000',0,-45,114,P,mono,800,'center',1,890)
  d.label('MINDS',0,86,A,50,'center',pop(t-d.at(35,7)+.092,.23))
  d.end()
 }
 if(focus>0)manuscript(d,focus,away)
 d.label('ONE EQUATION',960,83,L,27,'center',focus*(1-away))
 const send=pop(t-pass+.05,.20)
 if(send>0)d.text('Pass it on.',960,808,63,A,serif,600,'center',send,684,true)
 if(away>0){
  plane(d,1070-442*away,282+100*away,.17+1.22*away,PI-.176,away)
 }
}
