import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

// A trillion is a lyric, not a telemetry readout. Show many independently
// paced fragments becoming one mathematical expression.
const pool=[' ∇',' p','dt','/','x','∂',' =',' 0','if',' ∫',' dy','+',' t',' 1',' u','Σ',' ?',' ρ',' −',' g',' a',' b',' ν','π']
export function tokens(d){
 const {t,age,p,g}=d,pc=pop(t-d.at(14,3)+.045,.25)
 const tok=pop(t-d.at(14,4)+.075,.26),single=pop(t-d.at(14,7)+.13,.285)
 const cx=1364,cy=440
 paper(d,false,true)
 d.field(700,0,1184,852,132,P)
 d.label('GPT    /    04',91,69,M,20)
 d.label('ONE CALCULATION',1835,69,A,19,'right')
 compass(d,cx,cy,372,t,V,.68)
 d.sub(cx,cy,1,-.14)
 for(let j=0;j<5;j++){
  const a=j*tau/5+.37*age
  const path=f=>{
   const r=498-413*f,b=a+1.42*f
   return [cos(b)*r,sin(b)*r*.77]
  }
  d.poly(Array.from({length:79},(_,i)=>path(i/78)),V,1.34,.31,false)
  for(let i=0;i<8;i++){
   let k=(i+9*j),f=frac(i/8+.378*age+.022*j+.122*tok)
   let [x,y]=path(f),alpha=sin(PI*f)**.48,sc=1.08-.47*f
   let c=k%7===0?A:k%3?L:P
   if(alpha<=0)continue
   d.sub(x,y,sc,.14+.062*sin(f*PI+j),alpha)
   d.box(-35,-25,70,50,K,.88,7)
   d.box(-35,-25,70,50,c,.8,7,1.5)
   d.text(pool[(i+7*j)%pool.length].trim(),0,1,30,c,'"Cambria Math",'+mono,600,'center')
   d.end()
  }
 }
 d.end()
 const symbol=single>.5?'1':'Σ'
 d.disk(cx,cy,110,K);d.disk(cx,cy,101+7*p,A,2.84)
 d.disk(cx,cy,90,I)
 d.text(symbol,cx,cy,127+11*p,single>.5?A:P,serif,600,'center')
 if(single>0)comet(d,cx,cy,t-d.at(14,7),385,45,A)
 d.text('I’d spend',128,190,60,L,serif,600,'left',pop(age+.116,.27),625,true)
 d.text('a trillion',109,363+13*(1-pc),157,P,serif,600,'left',.26+.74*pc,681)
 d.text('tokens',120,531+16*(1-tok),156,A,serif,600,'left',.24+.76*tok,631,true)
 d.line(134,663,765,663,V,1.63,.71)
 const digits='1,000,000,000,000'
 let j=0
 for(let i=0;i<digits.length;i++){
  const k=digits[i],phase=ease(t,66.804+j*.075,67.237+j*.068)
  d.text(k===','?k:phase<1?String(floor(rnd(floor(t*22)+j*73)*10)):k,155+34*i,736,k===','?31:47,phase===1?L:M,mono,700,'center',.38+.62*phase)
  if(k!==',')j++
 }
 d.star(746,729,27+14*d.p,A,tok)
}
