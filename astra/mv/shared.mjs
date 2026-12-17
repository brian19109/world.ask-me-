import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

// Camera pans between the two sides of one proof. The three human
// portraits are based on the photographs supplied for this video. The same lead stays visible throughout.
const shade='#221936'
function sprite(d,id,x,y,size,op=1){
 if(op<=0||size<2)return
 // Use the three independent cells of the model sheet. The two portrait
 // sheets are the credited human subjects, shown in sequence then together.
 if(id>=3){
  const pair=d.art['sam-ilya'].original
  const im=id===5?d.art.jakub.original:pair
  const w=id===5?im.naturalWidth:im.naturalWidth*.5,h=im.naturalHeight
  const left=id===4?w:0
  d.sub(x,y,1,0,op)
  if(id===3)d.g.scale(-1,1)
  d.g.drawImage(im,left,0,w,h,-size*.5,-size*.5,size,size)
  d.end()
  return
 }
 const im=d.art['luna-sol-terra'].original,g=d.g
 const width=im.naturalWidth/3,height=im.naturalHeight
 d.sub(x,y,1,0,op)
 g.drawImage(im,id*width,0,width,height,-size*.5,-size*.5,size,size)
 d.end()
}
function echo(d,x,y,w,c,angle,op){
 d.sub(x,y,1,angle,op)
 d.disk(0,0,w*.445,K)
 d.disk(0,0,w*.45,c,2,.85)
 d.disk(0,0,w*.407,c,1.4,.61)
 d.disk(0,0,w*.41,c,0,.132)
 for(let j=0;j<9;j++){
  const h=j*tau/9
  d.star(w*.436*cos(h),w*.436*sin(h),j%3===0?15:6,c)
 }
 d.end()
}
function wire(d,from,to,z,c,a=1,arc=0){
 const f=u=>[mix(from[0],to[0],u),mix(from[1],to[1],u)+arc*sin(PI*u)]
 const pts=Array.from({length:45},(_,i)=>f(i/44))
 d.poly(pts,c,1.9,a*.34,false)
 if(z<=0)return
 d.poly(Array.from({length:30},(_,i)=>f(z*i/29)),c,3.35,a*.99,false)
 d.star(...f(z),16+8*d.p,c,a)
}
function evidence(d,x,y,s,progress,alpha=1){
 d.sub(x,y,s,-.052+.059*progress,alpha)
 d.box(-146,-71,302,167,V,.64,2)
 d.box(-154,-79,302,167,P,1,2)
 d.box(-125,-57,240,4,K)
 d.text('∇ · u = 0',-28,0,44,I,'"Cambria Math",serif',600,'center')
 d.line(-124,42,110,42,I,2,.67)
 d.line(-124,58,-7,58,D,2,.47)
 d.disk(99,0,29,'#21655c',2.8,progress)
 d.icon('tick',99,0,.91,'#21655c',5,progress)
 d.end()
}
export function shared(d){
 const {t,g,p}=d
 const [me,you,all,we]=[1,3,5,7].map(i=>d.at(22,i))
 const arrive=pop(t-you+.192,.37),research=ease(t,all-.246,all+.212)
 const agency=ease(t,all-.01,we+.046),together=ease(t,we-.153,we+.135)
 const show=pop(t-me+.53,.36),deliver=ease(t,me+.238,you+.07)
 const xL=480-45*agency,xR=1460+18*research
 const yL=432-66*agency,yR=432-80*research
 const wL=675-117*agency,wR=693-187*research
 paper(d,false,true)
 d.field(84,94,1734,672,145,L,.32)
 d.label('ASTRA    /    GPT MODELS',99,67,V,20)
 d.label('OPENAI    /    THEN AND NOW',1811,67,A,20,'right',arrive)
 // The lead and a single researcher first exchange the same page.
 echo(d,xL,yL,wL,L,t*.094,show)
 echo(d,xR,yR,wR,A,-t*.094,arrive)
 d.sub(xL,yL,1,0,show)
 g.beginPath();g.arc(0,0,.438*wL,0,tau);g.clip()
 beam(d,0,0,wL*.7,L,.28,t*.063,38)
 d.portrait('bust',0,-wL*.413,wL*.964,3.8+7.6*pulse(t-me,.20))
 d.end()
 d.sub(xR,yR,1,0,arrive)
 g.beginPath();g.arc(0,0,wR*.44,0,tau);g.clip()
 beam(d,0,0,wR*.7,A,.157,-t*.059,43)
 sprite(d,3,-wR*.038,wR*.003,wR*.844)
 d.end()
 const c1=pop(t-all+.281,.351),c2=pop(t-all+.077,.309)
 const people=[[1272,588,348,c1],[1665,582,356,c2]]
 for(let i=0;i<2;i++){
  let [x,y,w,a]=people[i]
  d.sub(x,y+54*(1-a),.79+.21*a,0,a)
  echo(d,0,0,w,A,t*.14+i,1)
  d.sub(0,0);g.beginPath();g.arc(0,0,w*.44,0,tau);g.clip()
  sprite(d,4+i,0,2,w*(i===0?.858:.889))
  d.end();d.end()
 }
 // Three more named models arrive on the way to the final pronoun.
 const branches=[[211,592,236],[433,641,252],[655,584,241]]
 for(let i=0;i<3;i++){
  const [x,y,w]=branches[i]
  const born=all+.107+i*.185,h=pop(t-born,.298)
  if(!h)continue
  const dx=mix(xL,x,h),dy=mix(yL+135,y,h)+11*sin(3.9*t+i)
  wire(d,[xL+123*(i-1),yL+111],[x,y-54],h,L,h,-78)
  d.sub(dx,dy,.48+.52*h,0,h)
  echo(d,0,0,w*1.15,[L,'#ffed91',A][i],t*.22+i,1)
  sprite(d,i,0,0,w)
  d.end()
  d.star(x+86,y-79,13+15*pulse(t-born-.13),A,h)
 }
 if(t>=we-.40){
  let f=ease(t,we-.4,we+.075)
  for(let [x,y] of [[738,616],[1178,616]])wire(d,[x,y],[960,669],f,x<960?L:A,f,24)
 }
 const state=t<you-.072?0:t<all-.083?1:t<we-.048?2:3
 const stampAt=[me,you,all,we][state],age=t-stampAt
 const col=state===0?L:state===3?P:A
 d.sub(956,393-20*together,1+.052*pulse(age,.129))
 d.disk(0,0,185,K)
 d.disk(0,0,184,col,2.9,.91)
 d.disk(0,0,197,col,1.45,.4)
 d.disk(0,0,209+37*pulse(age),col,2,.35*pulse(age))
 d.text(['I','you','you','we'][state],0,-2,state===0?211:state===3?145:121,col,serif,600,'center',show,321,true)
 d.end()
 // The equation leaves the lead, receives its check, then returns to the shared centre.
 const returning=ease(t,all-.43,all+.343)
 const xx=mix(mix(621,1241,deliver),960,returning)
 const yy=mix(604+106*sin(deliver*PI),670,returning)
 evidence(d,xx,yy,mix(.57,.96,returning),pop(t-you-.08,.26),pop(t-me+.004,.21))
 for(let j=0;j<3;j++){
  const high=t-(me-.045+j*.143),a=pop(high,.19)
  d.star(904+54*j,117,10+14*pulse(t-we+.014+j*.077),j===1?A:L,a)
 }
 if(together>0){
  comet(d,955,371,t-we,412,56,A)
  d.star(960,172,24+14*p,A,together)
 }
 d.text('Astra',428,816,32,L,sans,600,'center',show*(1-agency))
 for(let i=0;i<3;i++){
  const x=branches[i][0]
  d.text(['Luna','Sol','Terra'][i],x,819,30,[L,'#ffed91',A][i],sans,600,'center',agency)
 }
 d.text('Sam Altman',1480,816,32,A,sans,600,'center',arrive*(1-research),476)
 d.text('Ilya Sutskever    /    Sam Altman    /    Jakub Pachocki',1468,819,26,A,sans,500,'center',research,720)
}
