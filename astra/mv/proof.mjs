import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {labelling} from './intro.mjs'
import {base,human,reply,writer} from './codex.mjs'
function card(d,x,y,w,h,c,alpha=1){
 d.box(x+10,y+12,w,h,c,.21*alpha,13)
 d.box(x,y,w,h,I,alpha,13)
 d.box(x,y,w,h,c,.65*alpha,13,2)
 d.line(x,y+58,x+w,y+58,c,1,.6*alpha)
}
function sheet(d,x,y,w,h,tag,c,active=1){
 d.sub(x,y+53*(1-active),1,0,active)
 card(d,0,0,w,h,c)
 d.label(tag,30,30,c,20)
 for(let j=0;j<3;j++)d.disk(w-91+j*24,29,5,j===0?c:M)
 d.end()
}
import {shared} from './shared.mjs'
import {sign,checks} from './navier.mjs'
// Separate math display from Lean. Set operator limits and norm indices
// manually so the renderer never depends on an inline LaTeX substitution.
function condition(d,i,math,col,y){
 const font='"Cambria Math","Times New Roman",serif'
 const large=i===2?31:34,active=i===4?col:P
 if(!math){
  const lines=[null,null,'Positive viscosity',null,'as t approaches 1']
  d.text(checks[i][0],118,y-(lines[i]?12:0),large,active,serif,600,'left',1,420)
  if(lines[i])d.text(lines[i],119,y+22,24,i===4?A:L,serif,400,'left',.94,404,true)
  return
 }
 if(i<2){d.text(checks[i][1],118,y,39,P,font,400);return}
 if(i===2){
  d.text(checks[i][1],118,y,37,F,font)
  const x=118+d.g.measureText(checks[i][1]).width
  d.text('∞',x+2,y-17,23,L,font);d.text('c',x+2,y+14,22,L,font)
  return
 }
 const finite=i===3,x=finite?157:172
 d.text(checks[i][1],x,y-8,34,active,font,400,'center')
 d.text(finite?'0 ≤ t < 1':'t ↑ 1',x,y+22,22,finite?L:col,font,400,'center')
 const norm=finite?216:250
 d.text('‖u(t)‖',norm,y,37,active,font)
 const l=norm+d.g.measureText('‖u(t)‖').width+2
 d.text('L',l,y+15,23,active,font)
 d.text(finite?'2':'∞',l+13,y+3,18,active,font)
 d.text('(ℝ³)',l+(finite?24:29),y+15,22,active,font)
 d.text(finite?'< ∞':'= ∞',l+81,y,37,active,font)
}
function check(d){
 let {t,u,p,age}=d
 paper(d,false,true);labelling(d,'CROSS-CHECK   /   THEOREM 1.1','06')
 let a=pop(age,.31),b=pop(t-92.81,.35)
 for(let j=0;j<2;j++){
  let col=j?L:A,x=j?1024:137
  sheet(d,x,168,753,527,j?'02  /  ASTRA  ·  MATHEMATICAL NOTATION':'01  /  HUMAN  ·  IN WORDS',col,j?b:a)
  d.sub(x,168,1,0,j?b:a)
  for(let i=0;i<5;i++){
   d.text('0'+(i+1),42,126+i*80,22,M)
   condition(d,i,j,col,130+i*80)
   let tick=[92.391,93.461][j]+.127*i
   if(t>tick){d.line(566,128+i*80,613,128+i*80,col,2,.63)
    d.icon('tick',672,128+i*80,.76,col,4,pop(t-tick,.118))}
  }
  d.end()
 }
 let q=pop(t-94.59,.22)
 d.sub(960,430,.75+.25*q,0,q);d.disk(0,0,86,L)
 d.text('=',0,4,108,K,mono,800,'center');d.end()
 d.text('We agree.',960,785,84,L,serif,600,'center',pop(t-94.85),0,true)
}
function turn(d){
 let {age,t,p,shot}=d
 let one=shot==='qa'
 const ats=one?[1,3,5,7].map(i=>d.at(20,i)):[1,3,5,7].map(i=>d.at(22,i))
 let state=ats.findLastIndex(s=>t>s-.022)
 let val=one?['Q','A','you','me']:['I','you','you','we']
 let i=max(0,state)
 const change=state<0?0:pulse(t-ats[i],.164), m=state>1
 paper(d);labelling(d,one?'INPUT    /    OUTPUT':'PRONOUNS','06')
 for(let j of [0,1]){
  let active=i===j+(m?2:0)&&state>=0,jj=m?j+2:j
  let x=j?1409:511,c=j?L:A
  d.sub(x,440,1+.044*(active?change:0))
  d.disk(0,0,317,c,0,active?.174:.046)
  compass(d,0,0,291,t*(j?1:-1),c,active?.82:.36)
  const label=val[jj]
  const phase=pop(t-ats[jj]+.012,.13)
  d.text(label,0,4-(1-phase)*19,label.length>1?183:282,active?P:c,serif,600,'center',.26+.74*phase,483,true)
  if(active)comet(d,0,0,t-ats[jj],425,34,c)
  if(!one&&state===3){
    orbit(d,0,0,387,j?.65:-.65,1.1,c,.7,2)
  }
  d.end()
 }
 const a=state<0?0:ease(t,ats[m?2:0]+.068,ats[m?3:1])
 d.line(830,445,1094,445,M,2);d.line(830,445,830+265*a,445,P,4)
 d.poly([[1071,422],[1096,445],[1071,468]],P,4,1,false)
 d.star(830+265*a,445,27,P)
 d.label(one?(m?'THE RECEIVER':'THE ANSWER'):(state===3?'TOGETHER':'VOICE EXCHANGE'),960,810,L,21,'center')
}
function doubt(d){
 const {t,p,age,u}=d
 base(d,1016)
 human(d,'What if we missed something?',103.65,214,1016,878)
 reply(d,'Let’s check the assumptions.',104.41,371,882)
 let k=pop(age-2.10)
 d.box(80,503,812,89,'#34263a',k,17)
 d.box(80,503,812,89,X,k*.66,17,2)
 d.label('?   IS THE FORCING SMOOTH?',117,549,X,26,'left',k)
 writer(d,61,663,890,'Run another test.',105.83)
 d.clip(1017,0,903,891);d.grid(1018,0,903,879,55,V,.134)
 for(let j=0;j<5;j++){
  let f=pop(age-.25*j,.44)
  d.sub(1478,421+(1-f)*81,1,.027*(j-2),f)
  d.box(-346+j*25,-231+j*24,586,422,j===4?P:I,1,8)
  d.box(-346+j*25,-231+j*24,586,422,L,.81,8,2)
  if(j===4){
   d.text('Q.E.D.',47,-2,106,K,serif,700,'center')
   d.line(-187,86,265,86,I,2)
   d.line(-128,70,-128+351*k,70,X,5)
   d.text('?',54,184,131,'#ba4f43',serif,900,'center',k)
  }
  d.end()
 }
 d.end();d.fx.glitch=.13*pulse(t-105.583,.14)
}
function inspect(d){
 const {t,age,u}=d
 paper(d,false,true);labelling(d,'RERUN  /  ASSUMPTIONS','07')
 d.text('Does it hold?',107,176,91,F,serif,600)
 for(let i=0;i<6;i++){
  let x=126+i*280,h=pop(age-i*.24,.34)
  d.box(x,333,254,297,I,1,7);d.box(x,333,254,297,i===2?X:M,.41,7,1.81)
  d.label('TEST '+two(i+1),x+24,374,V)
  d.sub(x+125,483,.81+.193*h,0,h)
  if(i===2){
   d.disk(0,0,62,X,3.8);d.text('?',0,1,82,X,mono,800,'center')
  }else{d.disk(0,0,62,L,2);d.icon('tick',0,0,1.62,P,3)}
  d.end()
  d.label(i===2?'REOPEN':'PASS',x+126,597,i===2?X:T,18,'center',h)
 }
 const x=525+286*ease(age,1.01,1.49)+33*sin(t*1.45),y=467+75*sin(t*1.53)
 d.disk(x,y,153,A,7);d.disk(x,y,145,L,0,.13);d.line(x+108,y+108,x+197,y+190,A,17);d.line(x+108,y+108,x+146,y+140,K,5)
 let a=ease(t,109.39,110.84)
 d.label('CALLING AGENTS',122,757,L,23,'left',a);for(let i=0;i<6;i++)d.disk(433+46*i,756,9,A,0,pop(t-109.92-.143*i))
}
const roles=['ASTRA','CHECKER','SCOUT','BUILDER','CRITIC','WITNESS']
function agent(d){
 let {t,g,age,u,vol,p}=d,at=[d.at(26,1),d.at(26,3),d.at(26,5),d.at(27,0),d.at(27,2),d.at(27,4)]
 let turn=at.findLastIndex(v=>t>=v-.033),n=max(0,turn)
 d.background(K);d.grid(0,0,W,H,61,L,.068,-t*16)
 d.label('AGENT RELAY',102,82,A,23)
 d.label('06 CONNECTED',1815,82,V,23,'right')
 const c=[L,A,T,F,'#f792aa','#b2d9fe']
 for(let i=0;i<6;i++){
  const x=102+i*285+70*(i>=3),a=pop(age+.14-.066*i,.164),v=i===turn,hit=pulse(t-at[i],.114),l=pop(t-at[i]+.03,.12)
  d.sub(x,214+(1-a)*30-23*(v?hit:0),1,0,a)
  d.box(0,0,253,379,v?c[i]:I,1,11);d.box(0,0,253,379,c[i],.57,11,v?3:1.8)
  const col=v?K:c[i]
  d.label(two(i+1),21,34,col,24);if(!v)d.disk(219,34,6.4,col)
  const y=164-8*hit
  d.disk(126,y,104,v?I:D,0,v?.86:.44)
  d.disk(126,y,105,col,1.75,v?.46:.35)
  const sz=198+17*(v?1:0)+10*hit
  d.sub(126,y,1,.032*hit*(i%2?1:-1),v?1:.84)
  if(i===1||i===4){
   const pair=d.art['agent-pair'].original
   const half=pair.naturalWidth/2,h=pair.naturalHeight
   d.g.drawImage(pair,i===4?half:0,0,half,h,-sz/2,-sz/2,sz,sz)
  }else d.g.drawImage(d.art['agent-roles'].original,(i%3)*512,floor(i/3)*512,512,512,-sz/2,-sz/2,sz,sz)
  d.end()
  if(v){
   d.star(36,83,14+hit*10,col,.91)
   d.star(217,236,12+hit*9,col,.87)
   for(let j=0;j<5;j++){
    let h=5+12*abs(sin(13*t+.71*j))
    d.box(186+8*j,40-h,4,h,col,.8)
   }
  }
  d.label(roles[i],126,296,col,20,'center')
  d.box(20,342,211,5,col,.23);d.box(20,342,211*l,5,col,.91)
  d.end()
 }
 d.text('try again',960,731,137,n>=0?c[n]:F,serif,600,'center',.97,1037,true)
 if(turn>=0){d.label('× '+two(turn+1),1433,736,F,52);comet(d,226+285*n+(n>=3?70:0),207,t-at[n],138,16,c[n],2.13,-1.57)}
}
function oneMore(d){
 const {t,p}=d
 d.background('#281f3b');gridtext(d,0,0,198,51,t*1.21,V,.18,17,'0110:++;<=>')
 let times=d.lines[27].words.slice(6).flatMap(w=>w.notes)
 let hit=times.findLastIndex(s=>t>=s-.015)
 for(let i=0;i<6;i++){
  let a=pop(t-times[i]+.018,.074),col=i<2?A:V
  d.box(143+273*i,744,250,13,col,.16);d.box(143+273*i,744,250*a,13,col)
 }
 d.text('ONE',647,252,127,P,mono,800,'center',pop(t-times[0]+.05,.088))
 d.text('MORE',1216,252,127,P,mono,800,'center',pop(t-times[1]+.033,.105))
 let parts=['I','TE','RA','TION'],size=242
 for(let i=0,k=0;i<4;i++){
  let s=parts[i],x=960+(k-4.5)*size*.60
  d.text(s,x,533+19*pulse(t-times[i+2],.08),size,hit===i+2?P:L,mono,800,'left',.09+.91*pop(t-times[i+2]+.067,.115))
  k+=s.length
 }
 if(hit>=0)comet(d,261+273*hit,751,t-times[hit],346,28,P,2.71,-PI/2)
}
export function proof(d){
 switch(d.shot){
 case 'qa':turn(d);break
 case 'voices':shared(d);break
 case 'check':check(d);break
 case 'qed':sign(d);break
 case 'doubt':doubt(d);break
 case 'inspect':inspect(d);break
 case 'relay':agent(d);break
 case 'onemore':oneMore(d);break
 }
}
