import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {codexHeader,writer,persistent} from './codex.mjs'
import {ascent} from './ascent.mjs'
function credits(d){
 let {t,u,age}=d
 d.background(K);d.grid(0,0,W,H,66,L,.052)
 d.field(829,0,1102,1002,157,V)
 d.label('ASTRA   /   world.ask(me)',109,66,V,21)
 d.text('Side by side.',103,153,83,P,serif,600,'left',1,935,true)
 d.line(109,218,1034,218,L,1.7,.36)
 const latin='"Inter","Noto Sans TC",sans-serif'
 const han='"Inter","Noto Sans SC",sans-serif'
 const rows=[
  ['ORIGINAL SONG','world.execute(me);   /   Mili'],
  ['INSTRUMENTAL','Fey Lord Robin'],
  ['MIDI REFERENCE','acelessx'],
  ['AI VOCAL','Nishiren Gard   /   Gardanana'],
  ['LYRICS / MV','米米卡滋   /   GPT 6.3 Astra'],
  ['ASCII REFERENCE','yym8224961'],
 ]
 for(let i=0;i<rows.length;i++){
  let y=266+52*i,a=pop(age-i*.042,.186)
  d.label(rows[i][0],112,y,M,20,'left',a)
  d.text(rows[i][1],404,y,33,F,latin,500,'left',a,645)
 }
 const ack=pop(age-.14,.265)
 d.sub(0,0,1,0,ack)
 d.label('SPECIAL THANKS',110,603,L,26)
 d.line(404,602,1035,602,L,1.8,.53)
 d.label('OPEN SOURCE',112,667,M,20)
 d.text('真寻Mahiro',404,667,33,F,han,500)
 d.text('Claude art   /   CC BY-NC-SA 4.0',1034,669,21,M,sans,500,'right',1,408)
 d.label('INSPIRATION',112,728,M,20)
 d.text('西西弗斯的风车（MisakaZentai）',404,728,33,F,han,500,'left',1,648)
 d.text('RedStoneMan',404,783,33,F,sans,500)
 d.text('To OpenAI and everyone who has contributed to AI.',111,880,40,P,serif,600,'left',1,929,true)
 d.end()
 d.line(109,940,1034,940,V,1.8,.4)
 d.label('UNOFFICIAL FAN MV    /    AI-ASSISTED LYRICS, VOCALS & ART',109,993,L,20)
 const x=1544-52*u,y=508
 compass(d,x,y,406,t,L,.68)
 d.clip(1104,67,778,953)
 d.portrait('profile',1604-51*u,136+11*sin(t*.8),946,7)
 d.end()
 d.box(1104,67,778,953,V,.82,0,1.6)
}
function home(d){
 const {u,t,age}=d
 d.background(K);d.field(24,32,W-48,H-64,170,L)
 d.grid(0,0,W,H,75,V,.063)
 const y=135+36*(1-ease(age,-.24,.52))
 d.box(297,y,1326,788,'#222029',.995,26)
 d.box(297,y,1326,788,M,.47,26,1.67)
 codexHeader(d,297,y,1326)
 d.text('What shall we ask next?',960,y+236,68,P,serif,600,'center',pop(age),1212)
 writer(d,412,y+507,1096,'One more question.',204.98)
 let opening=pop(age-.24,.264)*(1-ease(t,204.42,204.74))
 persistent(d,438,y+301,1,opening,.14+.86*ease(age,.53,1.21))
 let go=ease(t,204.37,205.40)
 d.cursor(517+390*ease(age,.53,1.21)+544*go,y+459+172*go,1.18,pulse(t-206.12))
 d.label('WORLD.ASK    /    ONE LAST TURN',960,1003,L,21,'center')
}
function ask(d){
 const {t,age,p}=d
 d.background('#181325')
 d.field(0,0,W,H,156,F)
 const a=pop(age,.24)
 beam(d,1402,468,912,L,.14,t*.051)
 compass(d,1420,488,379,t,L,.61)
 // The arc turns the square portrait plate into a curved aperture.
 d.disk(1460,611,588,V,1.6,.49)
 d.sub(0,0)
 d.g.beginPath();d.g.arc(1460,611,574,0,tau);d.g.clip()
 d.portrait('bust',1414,80,1083,5+2*p)
 d.end()
 d.disk(1460,611,574,L,2.6,.73)
 d.star(1001,956,21,L,.95)
 d.label('ASTRA    /    01 MESSAGE',110,148,V,24)
 d.line(110,211,825,211,V,1.6,.55)
 let vals=[['One',119,363],['more',297,363],['question.',107,554]]
 for(let [i,[v,x,y]]of vals.entries()){
  let hit=pop(t-d.at(43,i)+.039,.15)
  d.text(v,100+(i===1?269:0),y+21*(1-hit),i===2?166:121,i===2?L:P,serif,600,'left',hit,823,i===2)
 }
 d.line(109,718,824,718,L,2,.52)
 d.label('AWAITING YOUR REPLY',111,813,M,23,'left',ease(t,207.26,207.91))
 d.box(485,796,15,31,A,frac((t-207.55)*1.7)<.63&&t>207.55?1:0)
 d.box(0,0,W,H,K,ease(t,211.15,211.97))
}
export function coda(d){
 if(d.shot==='ascent')ascent(d)
 else if(d.shot==='credits')credits(d)
 else if(d.shot==='home')home(d)
 else ask(d)
}
