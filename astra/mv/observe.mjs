import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

// Zero-noise 1-D Gaussian process update with a nonzero prior mean.
// Only the normalised input x is charted; no empirical data is implied.
const mu=x=>-.70*cos((x-.5)*tau*2.02)
const observed=.53,sd=.215
export function predict(x){
 const k=exp(-.5*((x-.5)/.137)**2)
 return {old:mu(x),updated:mu(x)+k*(observed-mu(.5)),sigma:sd*sqrt(max(0,1-k*k))}
}
export function observation(d){
 const {t,p,g}=d
 d.background(K);d.grid(0,0,W,H,68,V,.094,-t*5)
 network(d,105,62,1650,736,t,75,.28)
 const arrive=d.at(13,2),reveal=d.at(13,5)
 const drop=ease(t,arrive-.091,arrive+.236)
 const update=ease(t,reveal-.335,reveal+.165)
 const x=i=>155+1610*i,y=v=>462-187*v
 const old=[],fresh=[],upper=[],lower=[]
 for(let j=0;j<=180;j++){
  const a=j/180,{old:f0,updated:f1,sigma}=predict(a),f=mix(f0,f1,update)
  old.push([x(a),y(f0)]);fresh.push([x(a),y(f)])
  const s=mix(sd,sigma,update)
  upper.push([x(a),y(f+s)]);lower.push([x(a),y(f-s)])
 }
 d.poly([...upper,...lower.reverse()],update>.02?A:V,0,.097)
 d.sub(0,0);g.setLineDash([13,11]);d.poly(old,L,3.5,.86,false);d.end()
 for(let j=0;j<=20;j++){
  const a=j/20
  d.disk(x(a),y(mu(a)),8+3*(1-update),V,0,.71)
 }
 if(update>0){
  d.poly(fresh,A,5,unit(update*3),false)
  for(let j=0;j<=20;j++){
   const a=j/20,r=predict(a)
   d.disk(x(a),y(mix(r.old,r.updated,update)),8,A,0,update)
  }
 }
 const h=y(observed),oldY=y(mu(.5))
 const m=pop(t-arrive+.084,.262)
 if(m>0){
  d.sub(0,0);g.setLineDash([7,9]);d.line(960,h,960,oldY,F,2.4,.91*m);d.end()
  d.disk(960,oldY,19,L,2.31,m)
  d.disk(960,h,24+31*pulse(t-arrive,.191),A,3,m)
  d.disk(960,h,12,P,0,m);d.star(960,h,23+17*pulse(t-arrive,.17),P,m)
  d.label('OBSERVATION',960,h-54,A,24,'center',m)
  if(update<1)d.star(960,mix(oldY,h,update),18,A)
 }
 d.cursor(1076-107*drop+95*update,226+148*drop+189*update,1.33,pulse(t-arrive-.208))
 d.sub(109,724)
 d.line(0,16,104,16,L,3);d.disk(54,16,7,L)
 d.label('PRIOR',132,16,L,24)
 d.line(287,16,391,16,A,4,update);d.disk(338,16,7,A,0,update)
 d.label('UPDATED',418,16,A,24,'left',update)
 d.end()
 d.label('ONE OBSERVATION',1804,739,A,27,'right',drop)
 d.label('PREDICTION   /   EXAMPLE',1806,797,M,19,'right')
 stamp(d,'CHANGE',101,169,106,P,K,720)
}
