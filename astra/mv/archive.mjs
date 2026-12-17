import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

const authors=[
 ['Ashish Vaswani','Google Brain'],['Noam Shazeer','Google Brain'],
 ['Niki Parmar','Google Research'],['Jakob Uszkoreit','Google Research'],
 ['Llion Jones','Google Research'],['Aidan N. Gomez','University of Toronto'],
 ['Łukasz Kaiser','Google Brain'],['Illia Polosukhin','']
]
const ink='#231f2b', grape='#624196', byline='"Archive Serif",'+serif
const arxiv='arXiv:1706.03762v1  [cs.CL]'
function lines(d,x,y,ww){
 d.box(x,y,ww,8,ink)
 d.box(x,y+16,ww,2,ink)
}
export function opening(d){
 const {t,u,p,age,g}=d
 paper(d,false,true);d.field(605,0,1276,870,131,L)
 compass(d,1326,457,489,t,L,.46)
 orbit(d,1334,484,690,-.38,1.63,A,.81,3)
 d.label('01   /   ARCHIVE',105,102,L)
 d.line(106,151,730,151,L,1.4,.6)
 d.sub(0,27*(1-pop(t,.32)),1,0,.48+.52*pop(t,.29))
 d.text('2017',91,328,216,P,serif,900)
 d.text('The Transformer',105,497,70,L,serif,400,'left',1,676,true)
 d.label('12 JUN    /    NIPS 2017',111,585,M,23)
 d.end()
 // The three matrices converge into a point on the paper's margin.
 for(let j=0;j<3;j++){
  const x=116+169*j,v=pop(t-.26-j*.234,.25)
  let c=j===2?A:L
  d.box(x,704,124,76,c,.93*v,3)
  d.text(['Q','K','V'][j],x+62,743,39,K,mono,700,'center',v)
  if(v>0){
   const line=new Path2D()
   line.moveTo(x+62,702);line.bezierCurveTo(x+58,555,682,785,777,540)
   d.sub(0,0,1,0,v*.61);g.setLineDash([8,8]);g.lineDashOffset=-40*t;d.path(line,c,2);d.end()
  }
 }
 d.star(777,539,12+13*p,P)
 d.sub(1321+123*(1-pop(age+.06,.69)),447,1+.022*u,.031+.063*(1-pop(age+.07,.73)))
 d.box(-459,-346,917,681,'#8567b8')
 d.box(-479,-363,930,690,P)
 lines(d,-429,-313,831)
 d.text(arxiv,-424,-258,24,grape,mono,700)
 d.text('2017',385,-256,24,grape,mono,700,'right')
 d.text('Attention Is All You Need',-15,-166,62,ink,serif,700,'center',1,827)
 d.line(-423,-100,393,-100,I,2.6)
 // Preserve row-major author order at both image scales.
 for(const [i,[name]] of authors.entries()){
  let y=-34+floor(i/2)*69,x=i%2?187:-217,a=pop(t-.13-.071*i,.16)
  d.text(name,x,y+6*(1-a),34,ink,byline,600,'center',a,381)
 }
 d.line(-423,227,394,227,I,1.4,.52)
 d.text('Neural Information Processing Systems',-16,277,25,grape,serif,600,'center',1,777,true)
 d.end()
 if(t>3.30)comet(d,774,539,t-3.30,181,32,A)
}
export function paperPage(d){
 const {t,age,u,g}=d
 d.background(K)
 d.sub(0,0,1,0,.54);network(d,-91,-108,2073,1115,t,99);d.end()
 d.sub(973,443,1+.025*u,-.043+.026*u)
 d.box(-785,-358,1601,764,V,.57)
 d.box(-806,-371,1600,756,P)
 lines(d,-749,-324,1482)
 d.text(arxiv,-732,-261,26,grape,mono,700)
 d.text('12 Jun 2017',716,-261,26,grape,mono,700,'right')
 const title=['Attention','Is','All','You','Need']
 g.font='700 100px '+serif;const widths=title.map(w=>g.measureText(w).width)
 let xx=-(widths.reduce((a,b)=>a+b,0)+4*32)/2
 for(let j=0;j<5;j++){
  const a=pop(t-d.at(2,j)+.056,.138)
  d.box(xx-8,-198,(widths[j]+16)*a,116,V,.72)
  d.text(title[j],xx,-140,100,ink,serif,700)
  xx+=widths[j]+32
 }
 d.line(-739,-36,719,-36,I,3.5)
 for(const [i,[name,org]] of authors.entries()){
  const x=-558+367*(i%4),y=30+111*floor(i/4)
  d.text(name,x,y,35,I,byline,600,'center',1,343)
  d.text(org,x,y+43,23,'#675d73',sans,400,'center',1,327)
 }
 d.line(-739,230,719,230,I,1.55,.6)
 d.text('NIPS 2017    /    Long Beach, CA',-705,284,22,I,mono,700)
 d.text('31st Conference on Neural Information Processing Systems',-705,333,25,grape,serif,600,'left',1,1117,true)
 const ask=pop(t-10.24,.261)
 d.sub(619,296,.89+.11*ask,-.134,ask)
 d.disk(0,0,61,ink);d.text('?',0,4,82,P,serif,700,'center')
 d.end();d.end()
 d.cursor(367+1158*ease(t,7.706,9.71),354-29*ease(t,7.71,9.67),1.39,pop(t-9.5,.12)*pulse(t-9.53,.15))
}
function sun(d,x,y){
 d.disk(x,y,10,P,2.7)
 for(let j=0;j<8;j++){
  const a=PI/4*j
  d.line(x+16*cos(a),y+16*sin(a),x+22*cos(a),y+22*sin(a),P,2.45)
 }
}
export function bolt(d,x,y,size=1,col=P){
 d.sub(x,y,size);d.path('M3 -21 L-16 3 L-2 3 L-5 19 L16 -6 L0 -6 Z',col,2.1);d.end()
}
function warning(d,x,y){
 d.sub(x,y)
 d.path('M-19 16 Q-23 16 -20 10 L-3 -18 Q0 -22 3 -18 L20 10 Q23 16 19 16 Z',P,2.65)
 d.line(0,-7,0,4,P,2.5);d.disk(0,10,1.96,P);d.end()
}
// Three spar joints for a folding dragon wing. The leading edge swings first and
// the flexible membrane follows, so the silhouette remains visible at the hinge.
function foldWing(d,x,y,side,amount,alpha){
 const {g,t}=d
 let a=ease(amount,.02,.95),b=ease(amount,.18,.99)
 let elbow=[301-138*a,-180+60*a+12*sin(t*5)*(1-a)]
 let wrist=[576-262*a-125*b,-168+122*a-49*b]
 let tip=[739-488*a-202*b,107+135*a-74*b]
 let inner=[87-33*a,124+35*a],outer=[460-360*a,137+29*b]
 let mid=[281-201*a,113+51*a]
 d.sub(x,y,1,0,alpha);g.scale(side,1)
 let p=new Path2D()
 p.moveTo(0,0)
 p.quadraticCurveTo(135-96*a,0,...elbow)
 p.quadraticCurveTo(elbow[0]+61,elbow[1]-49,wrist[0],wrist[1]-25)
 p.quadraticCurveTo(tip[0]+12+107*b,-81+156*b,...tip)
 p.quadraticCurveTo((tip[0]+outer[0])/2,6+39*a,...outer)
 p.quadraticCurveTo((outer[0]+mid[0])/2,19+21*b,...mid)
 p.quadraticCurveTo((mid[0]+inner[0])/2,24+61*b,...inner)
 p.closePath()
 d.path(p,'#f3edff');d.path(p,P,6)
 g.save();g.clip(p)
 for(const pt of [tip,outer,mid,inner,[29,164]]){
  let rib=new Path2D()
  rib.moveTo(...elbow)
  rib.quadraticCurveTo((elbow[0]+pt[0])*.5+48*(1-a),elbow[1]+94,...pt)
  rib.quadraticCurveTo((elbow[0]+pt[0])*.5-85*(1-a),pt[1]-28,...elbow)
  d.path(rib,'#b89be5',0,.74);d.path(rib,'#6b4f95',3.3)
 }
 let ridge=new Path2D()
 ridge.moveTo(-5,-8);ridge.quadraticCurveTo(137-105*a,-10,...elbow)
 ridge.quadraticCurveTo(elbow[0]+50,elbow[1]-43,...wrist)
 d.path(ridge,P,39)
 g.restore();d.path(p,F,4)
 d.star(elbow[0],elbow[1],16,P)
 d.end()
}
export function knot(d,x,y,r,col=P){
 d.sub(x,y,r/50)
 for(let k=0;k<6;k++){
  d.sub(0,0,1,k*PI/3)
  d.path('M-14 -36 C-8 -54 20 -54 27 -35 Q29 -29 28 -18 L28 9 L0 25',col,5.15)
  d.end()
 }
 d.end()
}
export function classic(d){
 const {t,age,u,g}=d
 d.background('#171520')
 const dark='#202123',pane='#343541',bubble='#40414f'
 // The 2022 research preview is recalled before the contemporary Codex scenes.
 const x=81,y=42,sw=326,cx=1123
 const fold=ease(t,11.953,13.971),appear=ease(t,11.45,13.45),enter=ease(t,13.06,14.271)
 d.sub(960,444,.952+.048*appear)
 d.sub(-960,-444)
 d.clip(x,y,1758,801,18)
 d.box(x,y,1758,801,pane)
 d.box(x,y,sw,801,dark)
 d.box(x+19,y+20,sw-38,66,'#797981',1,6,1.5)
 d.cross(139,95,11,P,2.4);d.text('New chat',177,97,26,F,sans,500)
 d.line(110,574,375,574,M,1,.44)
 d.text('Light mode',169,625,22,P,sans,400);d.sub(136,624,.60);sun(d,0,0);d.end()
 d.text('OpenAI Discord',169,684,22,P,sans,400)
 d.box(126,675,22,16,P,1,3,1.7);d.poly([[130,690],[129,697],[139,691]],P,1.6,1,false)
 d.text('Updates & FAQ',169,745,22,P,sans,400);d.icon('paper',136,744,.31,P,5)
 d.text('Log out',169,802,22,P,sans,400);d.line(125,800,146,800,P,2);d.poly([[140,794],[147,800],[140,806]],P,2,1,false)
 d.text('ChatGPT',cx,174,67,F,sans,700,'center',.21+.79*ease(t,12.26,13.18),600)
 let titles=['Examples','Capabilities','Limitations']
 let cells=[['“How does a wing fly?”','“Explain gravity simply”','“Write a poem”'],['Remembers our dialogue','Accepts corrections','Answers follow-ups'],['Can make mistakes','May reflect bias','Limited recent knowledge']]
 for(let j=0;j<3;j++){
   const xx=cx+375*(j-1);[sun,bolt,warning][j](d,xx,294)
   d.text(titles[j],xx,345,31,F,sans,500,'center')
   for(let k=0;k<3;k++){
    let yy=391+82*k
    d.box(xx-177,yy,354,69,bubble,1,10)
    d.text(cells[j][k],xx,yy+36,22,P,sans,400,'center',1,321)
   }
 }
 d.box(537,702,1174,78,bubble,1,9);d.box(537,702,1174,78,M,.55,9,1)
 d.text('Free Research Preview',cx,815,19,'#c3c2ce',sans,400,'center')
 d.poly([[1651,724],[1684,741],[1651,757],[1656,741]],'#b9b9c5',2.6,.92)
 d.line(1657,741,1671,741,M,2)
 d.end()
 d.box(x,y,1758,801,V,.41,18,1.8)
 d.box(x,y,1758,801,K,.65*(1-appear),18)
 d.box(104,185,278,88,'#333440',1,7)
 d.label('30 NOV 2022',127,216,L,21)
 d.text('Research preview',127,248,23,F,sans,500)
 d.end();d.end()
 // Take one wingbeat, fold the struts, glide into the first character slot.
 const path=k=>{
  const xo=1016+108*appear-492*k
  return [xo+81*sin(k*PI),mix(459,740,k)-62*sin(PI*k)+16*(1-k)*sin((t-11.27)*5.27)]
 }
 const [xx,yy]=path(enter)
 const s=(1-.245*fold)*(1-.81*enter)
 const lean=-.065*(1-enter)-.394*sin(PI*enter)
 if(enter>0&&enter<1){
  for(let i=1;i<12;i++){
   let k=enter-.028*i
   if(k<0)continue
   let [x0,y0]=path(k)
   d.star(x0+sin(i*3.42)*15,y0+(i%2?12:-12),11-i*.62,i%2?A:F,(1-i/12)*sin(enter*PI))
  }
 }
 // Fade to the tiny seated avatar as it settles inside the input field.
 const rest=ease(t,14.163,14.42)
 d.sub(xx-36*rest,yy,s*(1+.035*sin(PI*enter)),lean)
 for(let side of [-1,1]){
  let flap=(.127*sin(t*5.4-1.57)-.085)*(1-fold)
  d.sub(119*side,34,.805,-side*flap)
  foldWing(d,0,0,side,fold,1)
  d.end()
 }
 d.picture('mini',0,-269,516)
 d.end()
 if(enter>.934){
  let text='Hello, ChatGPT.'.slice(0,floor(max(0,t-14.254)*45))
  d.text(text,649,741,27,F,sans,400)
  let len=text.length?g.measureText(text).width:0
  d.line(655+len,725,655+len,756,P,2)
 }
 d.cursor(1645+46*(1-appear),723+25*sin(3*age),1.22,pulse(t-14.873))
}
