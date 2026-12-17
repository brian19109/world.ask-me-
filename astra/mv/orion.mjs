import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import {vostok} from './pioneers.mjs'
import {named,field} from './orion-stars.mjs'

// Tangent plane centred at α = 84°, δ = 0°. Looking out from the Earth,
// north is up and increasing right ascension runs to the left. The
// catalogue positions are modern J2000, not a reconstruction of antiquity.
const rad=PI/180
export const project=(ra,dec)=>[-Math.tan((ra-84)*rad),-Math.tan(dec*rad)/cos((ra-84)*rad)]
const map=Object.fromEntries(Object.entries(named).map(([name,[id,ra,dec,mag]])=>[name,[...project(ra,dec),mag]]))
const faint=field.map(([ra,dec,mag])=>[...project(ra,dec),mag])
const belt=['Alnitak','Alnilam','Mintaka']
const paths=[
 ['Meissa','Betelgeuse',.01,.55],['Meissa','Bellatrix',.14,.57],
 ['Betelgeuse','Alnitak',.47,1.02],['Bellatrix','Mintaka',.61,1.19],
 ['Alnitak','Alnilam',.94,1.14],['Alnilam','Mintaka',1.11,1.34],
 ['Mintaka','Rigel',1.17,1.62],['Alnitak','Saiph',1.08,1.65],['Saiph','Rigel',1.65,2.04]
]
const when={Meissa:-.18,Betelgeuse:.43,Bellatrix:.5,Alnitak:.96,Alnilam:1.04,Mintaka:1.17,Saiph:1.51,Rigel:1.57}
const names=[
 ['Betelgeuse',-1,181.64],['Bellatrix',1,181.97],
 ['Saiph',-1,182.52],['Rigel',1,182.67]
]
function ink(d,name,x,y,sz,t,hit,lift,pass){
 const mag=map[name][2],power=1.12-.138*mag
 const active=name==='Betelgeuse'?'#ffdbe1':name==='Rigel'?'#ddf3ff':P
 const c=belt.includes(name)?A:active
 const r=(name==='Meissa'?14.5:power*28)*sz
 d.disk(x,y,(33+9*hit)*power,c,1.5,.58*sz)
 d.disk(x,y,12*power,c,0,.17*sz)
 if(lift>0)d.disk(x,y,24+52*lift,c,2.8,1-lift)
 if(pass>0)d.disk(x,y,32+14*pass,A,0,.12*pass)
 d.star(x,y,r+8*hit+21*pass,c,.89+.11*sin(t*2.66),.016*sin(t))
 d.disk(x,y,5.5*sz+4*pass,P,0,.96*sz)
}
export function sky(d){
 const {t,age,p}=d
 d.background('#1e1932')
 const start=d.at(40,0)
 const lc=d.lines[40].words.at(-1).notes
 const local=t-start
 const x0=1003,y0=443
 const z=1928+95*ease(t,181.027,184.28)
 const pt=(name)=>[x0+z*map[name][0],y0+z*map[name][1]]
 d.clip(0,0,W,890)
 // No artificial field stars. Keep decorative rules separate from sky positions.
 for(let [j,[x,y,m]]of faint.entries()){
  const xx=x0+x*z,yy=y0+y*z
  if(xx<0||xx>1920||yy<0||yy>880)continue
  const a=(.62+.29*sin(t*1.58+j*3.573))*(xx<540||xx>1483?.53:.86)
  const r=max(.81,(6.92-m)*.985)
  if(m<3.55)d.star(xx,yy,r*2.02,L,a)
  else d.disk(xx,yy,r,j%3?F:L,0,a)
 }
 for(let nm of ['Hatysa','Tabit'])d.star(...pt(nm),8.6,L,.84)
 d.sub(x0,y0)
 compass(d,0,0,412,t*.33,V,.54,false)
 for(let i=1;i<6;i++)d.disk(0,0,83*i,V,1.46,.233)
 for(let i=0;i<24;i++)d.line(74*cos(i*tau/24),74*sin(i*tau/24),409*cos(i*tau/24),409*sin(i*tau/24),V,1.2,.163)
 d.line(-443,0,443,0,V,1.4,.27);d.line(0,-425,0,425,V,1.4,.24)
 d.end()
 // The two shoulders and the two feet define the familiar hourglass.
 for(let [i,[a,b,s,e]]of paths.entries()){
  const u=unit((local-s)/(e-s)),l=pt(a),r=pt(b)
  let bx=mix(l[0],r[0],u),by=mix(l[1],r[1],u)
  const col=i===4||i===5?A:L
  d.line(...l,...r,col,1.5,.14)
  d.line(...l,bx,by,col,i===4||i===5?4:2.89,.95)
  if(u>0&&u<1)d.star(bx,by,12,F)
 }
 for(let [k,nm]of Object.keys(when).entries()){
  const dt=local-when[nm],g=pop(dt+.036,.223),i=belt.indexOf(nm)
  const pass=i>=0?pulse(t-lc[i],.12):0
  ink(d,nm,...pt(nm),.192+.808*g,t,pulse(dt,.22),i<0?0:ease(t,lc[i],lc[i]+.4),pass)
  if(pass>0)comet(d,...pt(nm),t-lc[i],135,18,A)
 }
 for(let [i,[name,side,at]]of names.entries()){
  let [x,y]=pt(name),a=pop(t-at,.26)
  const end=x+side*70
  d.line(x+side*39,y,end,y,L,1.6,a*.84)
  d.text(name,end+side*11,y+1,32,F,serif,600,side===1?'left':'right',a,198,true)
 }
 const born=pop(local+.11,.33),up=ease(t,181.95,182.61)
 d.sub(0,10*(1-born)-137*up,1,0,born)
 d.label('THE HUNTER',106,205,A,25)
 d.text('Orion',94,327-21*up,155-27*up,P,serif,600,'left',1,415)
 d.line(110,442-48*up,504,442-48*up,L,1.8,.49)
 const named=pop(t-d.at(40,1),.27)
 d.text('Homer, Iliad 18.486',108,508-62*up,38,L,serif,600,'left',named,415,true)
 d.text('c. 8th century BCE',109,568-76*up,29,L,mono,400,'left',named)
 d.end()
 d.sub(0,0,1,0,1-up)
 stamp(d,'STARS',113,750,94,L,K,545,.37)
 d.end()
 vostok(d)
 const l=pop(t-d.at(40,4)+.019,.33)
 d.sub(0,0,1,0,l)
 d.label('ORION’S BELT',1518,288,A,23)
 d.line(1517,328,1818,328,V,1.8,.62)
 for(let i=0;i<3;i++){
  const k=2-i,name=belt[k],[x,y]=pt(name),ty=392+i*86
  const hot=pulse(t-lc[k],.156),a=pop(t-182.222-.109*i,.32)
  const col=t>=lc[k]?A:L
  d.poly([[x+26,y],[1260,y],[1444,ty],[1516,ty]],col,1.5+1.3*hot,(.58+.4*hot)*a,false)
  d.star(1516,ty,10+9*hot,col,a)
  d.text(name,1546,ty,44,col,serif,600,'left',a,271,true)
 }
 d.end()
 d.end()
 d.fx.bloomAll=.27;d.fx.streak=.084;d.fx.rays=.126
}
