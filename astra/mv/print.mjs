import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
export function compass(d,x,y,r,t,col=V,a=.6,labels=false){
 d.sub(x,y,1,t*.091,a)
 const g=d.g
 for(let i=0;i<2;i++)d.disk(0,0,r*(i?1.097:1),col,i?1:1.8,i?.55:.85)
 for(let i=0;i<4;i++)d.disk(0,0,r*.976,col,5,.64,r*.976,t*.11+i*PI/2,0,PI*.257)
 g.beginPath();g.strokeStyle=col;g.lineWidth=1.8
 for(let i=0;i<120;i++){
  const b=i*tau/120,m=i%10?i%5?1.015:1.045:1.082
  g.moveTo(r*cos(b),r*sin(b));g.lineTo(m*r*cos(b),m*r*sin(b))
 }
 g.stroke()
 for(let i=0;i<12;i++){
  d.sub(0,0,1,i*PI/6)
  if(labels)d.label(two(i*2),0,-r*1.148,col,17,'center',.9)
  if(i%3==0)d.poly([[0,-r-17],[-6,-r-34],[6,-r-34]],A)
  d.end()
 }
 d.end()
}
export function beam(d,x,y,r,col,alpha=.18,t=0,n=48){
 let g=d.g
 d.sub(x,y,1,t,alpha);g.fillStyle=col;g.beginPath()
 for(let i=0;i<n;i++){
  let b=i*tau/n,hw=.166*tau/n,R=r*(.64+.36*rnd(220+i))*(1+.03*d.f.lowEnv)
  g.moveTo(cos(b)*r*.096,sin(b)*r*.096);g.lineTo(cos(b+hw)*R,sin(b+hw)*R);g.lineTo(cos(b-hw)*R,sin(b-hw)*R);g.closePath()
 }
 g.fill();d.end()
}
export function wave(d,x,y,w,h,amount=56,col=V,a=1){
 const g=d.g;d.sub(x,y,1,0,a);let sw=w/amount
 g.fillStyle=col
 for(let i=0;i<amount;i++){
  let e=d.spectrum[floor(i/amount*55)]||0;let hh=2+e*e*h*(.54+.46*(.5+.5*sin(3.5*d.t+.6*i)))
  g.fillRect(i*sw,-hh*.5,sw*.63,hh)
 }d.end()
}
export function orbit(d,x,y,r,rot,period=1,c=L,alpha=.74,n=3){
 let b=d.t*period;d.sub(x,y,1,rot,alpha);d.disk(0,0,r,c,1.6,.56,r*.29)
 for(let j=0;j<n;j++){
  let ang=b+j*tau/n,u=r*cos(ang),v=r*.29*sin(ang),a=(1+.4*sin(ang))
  d.disk(u,v,6*a,c);if(j===0)d.star(u,v,22*a,c)
 }d.end()
}
export function comet(d,x,y,age,r=310,n=40,c=A,wide=tau,angle=0){
 if(age<0||age>1.7)return
 d.sub(x,y,1,angle)
 let g=d.g
 for(let i=0;i<n;i++){
  const life=rnd(900+i)*.6+.57,p=age/life
  if(p>=1)continue
  const b=(rnd(i+700)-.5)*wide,dist=(.3+.7*rnd(505+i))*r
  let u=dist*(1-(1-p)**2.28),v=u+(.02+.09*rnd(130+i))*r*(1-p),co=i%3?c:P
  d.line(u*cos(b),u*sin(b),v*cos(b),v*sin(b),co,(i%4)+1,(1-p)*.89)
  if(i%6==0)d.text('01?+*'[i%5],v*cos(b),v*sin(b),19+floor(rnd(i)*22),co,mono,700,'center',1-p)
 }
 d.end()
}
const ramp0='  .:-=+%#@'
function rot(x,y,z,u,v) {
 let xx=x*cos(u)-z*sin(u),z0=x*sin(u)+z*cos(u)
 return [xx,y*cos(v)-z0*sin(v),y*sin(v)+z0*cos(v)]
}
// A rotating 3-D globe sampled in glyph space. All land is built from anonymous points.
export function globe(d,x,y,r,t=d.t,alpha=1,opt={}){
 let {tilt=.29,spin=.29,code=true,filled=true,col=L,land=false,detail=1}=opt
 d.sub(x,y,1,tilt,alpha)
 const g=d.g
 if(filled)d.disk(0,0,r,K)
 d.disk(0,0,r,col,2,.84)
 for(let i=1;i<8;i++){
  let b=i*PI/8,yy=r*cos(b),rr=r*sin(b)
  d.line(-rr,yy,rr,yy,col,1.35,.25)
 }
 for(let i=0;i<8;i++){
  let b=i*PI/8+t*spin
  if(abs(sin(b))>.007)d.disk(0,0,abs(sin(b))*r,col,1.5,.28,r,0,-PI*.5,PI*.5)
  if(abs(sin(b))>.007)d.disk(0,0,abs(sin(b))*r,col,1.5,.28,r,0,PI*.5,1.5*PI)
 }
 const count=min(31,max(11,round(r/13*detail)))
 const scale=2*r/count
 g.textAlign='center';g.font='700 '+scale*.84+'px '+mono;g.textBaseline='middle'
 if(code)for(let j=0;j<count;j++){
  const v=(j+.5)/count,la=(.5-v)*PI,k=cos(la),m=round(count*2.4*k)
  for(let i=0;i<m;i++){
   const b=i*tau/m+t*spin,zz=cos(b),xx=sin(b)*k,yy=sin(la)
   if(zz<.18)continue
   const index=i+j*65,n=rnd(index+64)
   const c=sin(i/m*12*PI+sin(la*5))*cos(la*6+i/m*3)+.33*cos(i/m*29+la*8.3)+.12*(n-.5)
   let dry=land&&c<.12
   const val=unit(.5+.44*c+.29*zz)
   g.fillStyle=dry?col:land&&n>.95?A:col
   g.globalAlpha=alpha*unit(.24+zz*.73)*(.42+.55*n)*(dry?.29:1)
   if(dry)g.fillRect(r*xx,-r*yy,2.4,2.4)
   else g.fillText(land?'01+*=/;?'[floor(n*8)]:ramp0[floor(val*9)],r*xx,-r*yy)
  }
 }
 g.globalAlpha=alpha
 for(let j=0;j<3;j++){
  let b=j*2*PI/3+t*spin
  let path=[]
  for(let i=0;i<6;i++)path.push([1.13*r*cos(b+i*tau/6),1.13*r*sin(b+i*tau/6)])
  if(j===0&&!land)d.poly(path,col,1.8,.6)
 }
 d.end()
}
export function cage(d,x,y,r,t,sides=5,co=L,a=.65){
 d.sub(x,y,1,.19,a)
 let old=null
 for(let k=0;k<=5;k++){
  let c=k*PI/5
  const pts=[]
  for(let i=0;i<sides;i++){
   let b=t*.21+tau/sides*i+k*.14
   let [X,Y,Z]=rot(cos(b)*sin(c),cos(c),sin(b)*sin(c),t*.51,t*.226)
   let m=r*3.4/(3.4+Z)
   pts.push([m*X,m*Y])
  }
  d.poly(pts,co,1.4,.62)
  if(old)for(let i=0;i<sides;i++){d.line(...old[i],...pts[i],co,1.25,.52);d.line(...old[(i+1)%sides],...pts[i],co,1.25,.32);d.disk(...pts[i],2.7,co)}
  old=pts
 }d.end()
}
// Six interlaced ellipses recall the six independent voices.
export function rosette(d,x,y,r,t,col,back=K,alpha=1){
 d.sub(x,y,r,t,alpha)
 for(let i=0;i<6;i++){
  d.sub(0,0,1,i*tau/6)
  d.disk(.37,-.085,.56,back,.212,1,.345,.61)
  d.disk(.37,-.085,.56,col,.108,1,.345,.61)
  d.end()
 }
 d.disk(0,0,.213,back);d.star(0,0,.175,col);d.end()
}
export function dust(d,x,y,spread,streak=false,c=V,n=145){
 const t=d.t
 for(let i=1;i<=n;i++){
  const u=frac(rnd(i+940)+t*.15*(rnd(i+56)+.43)),b=i*2.39996+t*.04,
  a=sin(u*PI),r=spread*mix(.12,1.50,u**1.72),xx=x+r*cos(b)*1.33,yy=y+r*sin(b)
  let col=i%6===0?A:i%3===1?P:c
  if(streak){
   let len=spread*.27*u*u
   d.line(xx,yy,xx+len*cos(b)*1.33,yy+len*sin(b),col,1.35+1.9*u,a*.51)
  }else if(i%3)d.text('+-x01*[ ]'[i%9],xx,yy,14+u*16,col,mono,400,'center',a*.67)
  else d.disk(xx,yy,1.4+u*2.7,col,0,a*.77)
 }
}
export function paper(d,light=false,withgrid=false){
 let c=light?K:V
 d.background(light?'#e6dbff':K)
 if(withgrid)d.grid(0,0,W,H,76,c,.075,d.t*5,0)
 for(let i of [61,1859]){d.line(i,30,i,887,c,1,.25);for(let j=0;j<30;j++)d.line(i-4,39+j*29,i+(j%5?4:13),39+j*29,c,1.1,.52)}
 d.corners(50,41,1820,837,c,16,.52)
}
export function stamp(d,s,x,y,size,col=F,bg=K,w=1190,delay=0,center=false){
 let age=d.age-delay
 if(age<0)return
 let g=d.g;g.font='800 '+size+'px '+mono;let width=min(w,g.measureText(s).width),z=pop(age,.174)
 let left=x-(center?width/2:0)
 d.box(left-16+10,y-size*.535+11,(width+35)*z,size*1.07,V,.48)
 d.box(left-17,y-size*.535,(width+35)*z,size*1.07,bg)
 d.clip(left-17,y-size*.68,(width+38)*z,size*1.39)
 d.text(s,left,y+size*.026,size,col,mono,800,'left',1,w)
 d.end()
}
export function gridtext(d,x,y,cols,rows,t,color=V,alpha=.21,size=16,source='0 1 + . / - * = '){
 for(let j=-1;j<rows+1;j++){
  let str=''
  for(let i=0;i<cols;i++){
   const k=i+j*64,v=rnd(k*1019+floor(t*2+rnd(k)*10))
   str+=v>.71?source[floor(rnd(k)*source.length)]:' '
  }
  d.text(str,x,y+(j+frac(t*.5))*size*1.3,size,color,mono,400,'left',alpha)
 }
}
export function network(d,x,y,w,h,t,n=60,a=1,c=V){
 let v=[]
 for(let i=0;i<n;i++){
  const xx=x+(rnd(i+20)*.84+.08+.071*cos(t*.4+i*31.2))*w
  const yy=y+(.08+.84*rnd(2153+i)+.056*sin(t*.43+i*23.9))*h
  v.push([xx,yy])
 }
 let lim=.263*min(h,w)
 for(let i=0;i<n;i++){
  for(let j=i+1;j<n;j++){
   let r=hypot(v[i][0]-v[j][0],v[i][1]-v[j][1]);if(r>lim)continue
   d.line(...v[i],...v[j],c,1.55,(1-r/lim)*.63*a)
   if((i+j)%4===1){
    let k=frac(t*.28+rnd(j*89+i))
    d.disk(mix(v[i][0],v[j][0],k),mix(v[i][1],v[j][1],k),2.2,c,0,a)
   }
  }
  d.disk(...v[i],2.4+(i%6),i%13?c:A,0,a*(.46+.37*sin(i+t)))
  if(i%9===0)d.star(...v[i],19+i%8,F,.8*a)
 }
}
