import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {demo,policy,percent,frameMix} from './lesson.mjs'
import {plane} from './relay.mjs'
function letters(d,idx,x,y,word,notes,color){
 const {t}=d
 for(let j=0;j<3;j++){
  let dt=t-notes[j],p=pop(dt+.026,.116),xx=x+119*j
  d.box(xx-52,y-55,104,110,color,.1,8)
  d.box(xx-52,y-55,104,110,color,.82,8,1.5)
  d.box(xx-52,y+55-110*p,104,110*p,color,.96,6)
  d.text(word[j],xx,y+3-5*pulse(dt,.083),78,p>.51?K:P,mono,800,'center')
 }
}
function target(d,x,y,col,win=0){
 d.disk(x,y,42,K);d.disk(x,y,42,col,2.3)
 d.disk(x,y,31,col,2);d.disk(x,y,19,col,1.7)
 d.star(x,y,16+18*win,col)
}
function course(d,point,amount,col,width,alpha=1,dashed=false){
 let g=d.g,points=[]
 for(let j=0;j<=72;j++)points.push(point(amount*j/72))
 d.sub(0,0,1,0,alpha)
 if(dashed){g.setLineDash([12,11]);g.lineDashOffset=-26*d.t}
 d.poly(points,col,width,1,false);d.end()
}
function atPlane(d,point,u,s,a=1){
 let [x,y]=point(u),[px,py]=point(u+.002)
 plane(d,x,y,s,.107+Math.atan2(py-y,px-x),a)
}
function weight(d,x,y,w,value,a,col){
 d.box(x,y-5,w,10,I,1,4)
 d.box(x,y-4,w*value,8,col,a,4)
 d.disk(x+value*w,y,8,col,0,a)
}
function demonstration(d,at){
 const t=d.t
 // The teacher lays down the desired path. The second trace converges to it.
 const v=ease(t,44.65,45.756)
 const learn=ease(t,45.694,at[2]+.07),match=ease(t,at[0]-.52,at[2])
 const [prob]=frameMix(demo,match),loss=-Math.log(prob)
 const ideal=r=>[149+553*r,506-100*sin(PI*r)+44*sin(tau*r)]
 const model=r=>{
  let [x,y]=ideal(r)
  return [x,y+(1-prob)*198*sin(r*PI)*(.86+.22*cos(tau*r))]
 }
 d.label('01    /    HUMAN EXAMPLE',137,109,A,20)
 letters(d,0,291,218,'SFT',at,L)
 d.text('Supervised fine-tuning',410,313,35,P,serif,600,'center',1,684)
 d.line(112,607,698,607,V,1,.29)
 for(let i=0;i<14;i++)d.line(127+43*i,598,127+43*i,607,V,1.6,.48)
 d.grid(114,355,598,244,39,V,.081,0,-25)
 d.disk(...ideal(0),10,A)
 course(d,ideal,1,M,1.75,.46,true)
 course(d,ideal,v,A,5,.93)
 target(d,...ideal(1),A,learn)
 let h=ideal(v)
 if(v<1)d.cursor(...h,1.12)
 if(v>=.76){
  let a=pop(t-45.58,.24)
  course(d,model,1,V,3.5,a*.88,true)
  course(d,model,learn,L,6,.96)
  atPlane(d,model,learn,.31,a)
  comet(d,...ideal(1),t-at[2],108,19,P)
 }
 d.label('MATCH THE PATH',129,674,L,22)
 d.text('loss',133,758,30,F,mono,400)
 weight(d,253,758,335,loss/demo[0][1],1,V)
 d.text(loss.toFixed(2),712,758,30,P,mono,700,'right')
}
function selection(d,at){
 const {t}=d
 const x=1220
 const born=ease(t,45.76,at[0]-.012)
 const award=pop(t-at[0]+.04,.27),learn=ease(t,at[1]-.023,at[2]+.24)
 const probs=frameMix(policy,learn),values=percent(probs)
 d.label('02    /    REWARD',1211,109,A,20)
 letters(d,0,1344,218,'RFT',at,A)
 d.text('Reinforcement fine-tuning',1473,313,35,P,serif,600,'center',1,684)
 d.grid(1208,351,593,255,39,L,.09)
 for(let k=0;k<3;k++){
  const best=k===1
  const f=r=>[x+421*r,485+(k-1)*95*(.5-.5*cos(r*PI))+sin(r*PI)*(k-1)*16+11*sin(tau*r)]
  let [xx,yy]=f(1),c=best?T:M
  course(d,f,1,L,2.5,.35,true)
  if(best)target(d,xx,yy,award?T:A,learn*.42)
  course(d,f,born,best?L:V,best?4.5:2.9,1-learn*(best?.02:.7))
  if(best)course(d,f,learn,A,5.71,1)
  if(born>.01)atPlane(d,f,born,best?.291:.224,(1-(best?0:learn*.66))*(best?1:unit((born-.23)/.32)))
  if(learn>0&&best)atPlane(d,f,learn,.188,.93)
  const show=pop(t-at[0]+.049-.042*k,.127)
  d.box(1702,yy-26,102,52,c,.09+.9*show,8)
  d.text(best?'+1':'0',1753,yy+2,32,K,mono,800,'center',show)
  if(!best&&show>.04)d.line(xx+38,yy-9,xx+56,yy+10,X,3,show)
  if(!best&&show>.04)d.line(xx+38,yy+10,xx+56,yy-9,X,3,show)
  let px=1229+k*191
  weight(d,px,739,142,probs[k],.95,best?A:M)
  d.text(values[k]+'%',px+71,778,24,best?A:L,mono,700,'center')
 }
 d.disk(x,485,8,P)
 d.label('ROUTE PROBABILITIES',1211,674,A,22)
 const reply=u=>[1645-530*u,532+65*sin(PI*u)+9*u]
 if(award>0){
  course(d,reply,learn,T,2.4,.87,true)
  if(learn>0)d.star(...reply(learn),21,T)
 }
}
export function training(d){
 const {t,p,g}=d,at=d.lines[8].words.slice(4).flatMap(w=>w.notes)
 d.background(K)
 d.field(0,0,1920,890,122,L,.51)
 d.box(83,66,662,748,'#211d31',.94,24)
 d.box(1175,66,662,748,'#211d31',.94,24)
 for(let i=0;i<2;i++){
  let x=i?1175:83,a=i?ease(t,45.7,46.94):1-ease(t,46.64,47.12)
  d.box(x,66,662,748,i?A:V,.24+.74*a,24,2.5)
 }
 demonstration(d,at.slice(0,3));selection(d,at.slice(3))
 const x=960,y=441
 d.disk(x,y,198,K)
 compass(d,x,y,164,2*t,V,.74)
 d.sub(x,y);g.beginPath();g.arc(0,0,156,0,tau);g.clip()
 beam(d,0,0,272,L,.25,t*.06,24)
 d.picture('bust',0,-143,353,null,1)
 d.end()
 for(let i=0;i<6;i++){
  const theta=-PI/2+tau*i/6,rr=179
  const pt=[x+rr*cos(theta),y+rr*sin(theta)]
  d.disk(...pt,13,K)
  d.disk(...pt,8+3*pulse(t-at[i]),t<at[i]?M:i<3?L:A)
 }
 d.label('TRAINING DEMO',960,684,L,19,'center')
 // Tuned weights, represented by paths of unequal thickness at the next update.
 for(let i=0;i<3;i++) {
  const learned=frameMix(demo,ease(t,at[0]-.52,at[2]))[0]
  const k=frameMix(policy,ease(t,at[4]-.023,at[5]+.24))[i]
  let x0=x-55+55*i,y0=194
  d.line(x0,y0-58,x0,y0+49,M,3,.66)
  d.disk(x0,y0+43-(86*k+19*(learned-.65)),10,A)
 }
 d.fx.glow=.29+.08*p
}
