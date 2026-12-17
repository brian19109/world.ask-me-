import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {bolt,knot} from './archive.mjs'
const gray='#b7b5c2',white='#f6f4fa',card='#302e36',graphite='#211f29',modeInk='#cc9dfc'
function chevron(d,x,y,r,c=gray,dir=0){
 d.sub(x,y,r,dir);d.poly([[-1,-.45],[0,.52],[1,-.45]],c,.24,.89,false);d.end()
}
function infinity(d,x,y,r,c){
 d.sub(x,y,r)
 d.path('M-13 0 C-13 -8 -6 -8 0 0 C6 8 13 8 13 0 C13 -8 6 -8 0 0 C-6 8 -13 8 -13 0 Z',c,2.25)
 d.end()
}
function history(d,x,y){
 d.disk(x,y,13,gray,1.9,.82,13,0,-PI*.79,PI*.64)
 d.poly([[x-12,y-16],[x-10,y-8],[x-3,y-11]],gray,2,.84,false)
 d.line(x,y-6,x,y,gray,1.7);d.line(x,y,x+4,y+4,gray,1.7)
}
// Recreate the controls at film resolution. The control is open in two shots.
export function persistent(d,x,y,scale=1,a=1,slider=1){
 if(a<=0)return
 let g=d.g
 d.sub(x,y+13*(1-a),scale,0,a)
 d.box(0,7,506,185,K,.43,34)
 d.box(0,0,506,183,'#2d2c31',1,33);d.box(0,0,506,183,'#46454c',1,33,2.1)
 d.text('Persistent',253,40,26,modeInk,sans,600,'center')
 d.text('GPT-6.3 Astra',244,77,22,'#d4d1dc',sans,500,'center')
 chevron(d,330,76,5,gray,-PI/2)
 bolt(d,38,42,.56,gray)
 history(d,464,41)
 let grad=g.createLinearGradient(24,112,476,169)
 grad.addColorStop(0,'#321959');grad.addColorStop(.4,'#7956b2');grad.addColorStop(.74,'#5e4186');grad.addColorStop(1,'#3a2265')
 d.box(24,116,457,47,grad,1,26)
 d.clip(24,116,457,47,26)
 for(let i=0;i<51;i++){
  let s=sin(d.t*2.9+i*7.43),x=31+443*frac(rnd(i*91)+d.t*.014),y=117+rnd(i+223)*47
  d.disk(x,y,1.2+.87*rnd(78+i),F,0,.53+.36*s)
 }
 for(let i=1;i<5;i++)d.disk(31+85*i,139,3.1,L,0,.83)
 d.end()
 let xx=51+406*slider
 d.disk(xx,139,30,P);infinity(d,xx,139,.99,'#563581')
 d.end()
}
export function codexHeader(d,x,y,w){
 d.text('Codex',x+58,y+53,39,'#e6e4ea',sans,600)
 chevron(d,x+193,y+54,8,'#a6a3b0')
 // New-thread pencil, split pane and overflow menu.
 let u=x+w-189
 d.box(u-13,y+42,24,24,gray,.89,5,2)
 d.poly([[u-4,y+56],[u+11,y+39],[u+15,y+43],[u-1,y+59],[u-6,y+61]],gray,1.9)
 d.box(u+48,y+40,31,26,gray,.9,4,2)
 d.line(u+68,y+41,u+68,y+65,gray,2)
 for(let k=0;k<3;k++)d.disk(u+119+k*11,y+53,2.55,gray)
 d.line(x+39,y+103,x+w-40,y+103,'#4e495a',1.75,.75)
}
export function base(d,w=940){
 d.background(K)
 d.box(0,0,w,892,graphite)
 d.line(w,0,w,892,V,1.7,.48)
 codexHeader(d,0,0,w)
}
export function human(d,words,at,y=210,w=940,cap=758){
 let a=pop(d.t-at+.05,.22)
 if(a<=0)return
 let g=d.g;g.font='500 36px '+sans
 let len=min(g.measureText(words).width,cap)+67,xx=w-59-len
 d.box(xx,y-46+(1-a)*17,len,96,'#3b364a',a,28)
 d.text(words,w-92,y+5+(1-a)*17,36,P,sans,500,'right',a,cap)
}
export function reply(d,words,at,y=364,w=820){
 let g=d.g
 let text=words.slice(0,max(0,ceil((d.t-at)*31)))
 let a=pop(d.t-at,.2)
 if(a<=0)return
 d.text(text,66,y+8*(1-a),46,F,serif,600,'left',a,w)
 if(text.length<words.length){
  const xx=min(g.measureText(text).width,w);d.box(74+xx,y-18,7,39,L)
 }
}
export function writer(d,x,y,w,msg,at,opening=0){
 const {t,g}=d
 let content=msg.slice(0,max(0,floor((t-at)*21)))
 d.box(x,y,w,167,'#302e39',1,32);d.box(x,y,w,167,'#55515f',.92,32,2)
 d.text(content||'Ask a follow-up',x+35,y+50,30,content?P:'#9691a2',sans,400,'left',1,w-89)
 let tw=content?.length?g.measureText(content).width:0
 if(frac(t*1.58)>.17&&t>=at)d.box(x+41+tw,y+30,2.7,35,L)
 const yy=y+119
 d.cross(x+49,yy,14,white,2.5)
 d.text('GPT-6.3 Astra',x+89,yy,23,white,sans,500)
 d.text('Persistent',x+273,yy,23,modeInk,sans,600)
 chevron(d,x+410,yy,6)
 const send=x+w-52,mic=send-82
 d.box(mic-7,yy-17,14,23,gray,1,8,2.4)
 d.disk(mic,yy-1,13.5,gray,2.3,1,13.5,0,.08,PI-.08);d.line(mic,yy+12,mic,yy+17,gray,2.3)
 d.disk(send,yy,31,content?white:'#6b6578')
 d.line(send,yy+13,send,yy-12,K,3.2)
 d.poly([[send-11,yy-2],[send,yy-13],[send+11,yy-2]],K,3.3,1,false)
 if(opening>0)persistent(d,x+16,y-172,.90,opening,1)
}
export function archiveFollowup(d,x=940){
 // A historical reproduction is explicitly separated from the modern thread.
 const a=pop(d.age-.27),mid=(x+1920)*.5
 d.clip(x,0,W-x,889)
 d.grid(x,0,W-x,890,59,V,.101,-d.t*13,d.t*4)
 d.field(x+28,61,W-x-51,756,67,V)
 d.label('30 NOV 2022',x+87,78,L,22)
 d.sub(mid,462,1+(.04*d.u),0,a)
 d.box(-390,-289,780,582,'#343541',1,13)
 d.box(-390,-289,780,582,'#736c86',.81,13,2)
 d.text('ChatGPT',0,-208,58,P,sans,700,'center')
 let list=[['Can we talk?',-.14],['Yes. What’s on your mind?',1.11],['What if I’m wrong?',2.38]]
 for(let [i,[s,time]]of list.entries()){
  let a=pop(d.age-time,.16),yy=-121+i*116
  if(!a)continue
  if(i===1)d.box(-389,yy,778,116,'#444654')
  d.box(-317,yy+30,53,53,i===1?'#107d65':'#7458a1',a,4)
  if(i===1)knot(d,-290,yy+57,20)
  else d.text('U',-291,yy+58,26,P,sans,600,'center',a)
  d.text(s.slice(0,max(0,ceil((d.age-time)*32))),-231,yy+57,29,F,sans,400,'left',a,514)
 }
 d.end();d.end()
}
