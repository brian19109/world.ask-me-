import {Art} from '../../src/engine/art.js'
// Coordinates are the v4 engine's virtual 1920 by 1080 printing surface.
export const W=1920,H=1080,tau=2*Math.PI,beat=60/130,B=n=>.344+n*beat
export const {sin,cos,pow,floor,ceil,abs,PI,round,max,min,exp,sqrt,hypot}=Math
export const unit=v=>max(0,min(1,v)),frac=q=>q-floor(q),mix=(a,b,p)=>a+(b-a)*p
export const ramp=(t,a,b)=>unit((t-a)/(b-a)),smooth=q=>q*q*(3-2*q),ease=(t,a,b)=>smooth(ramp(t,a,b))
export const out=q=>1-(1-unit(q))**3,pop=(t,d=.25)=>out(t/d),pulse=(t,d=.2)=>t<0?0:exp(-t/d)
export const rnd=n=>{let x=Math.imul(n+113,0x45d9f3b);x=Math.imul(x^(x>>>16),0x45d9f3b);return ((x^(x>>>16))>>>0)/4294967296}
export const K='#13111e',I='#211c32',D='#33284b',V='#bba1ed',L='#d5c2ff',A='#76e3d2',P='#fff8f1',F='#f7f5ff',M='#988eab',X='#fd756e',T='#9ae7ff'
export const mono='"JetBrains Mono",monospace',serif='"Source Serif 4",serif',sans='"Inter",sans-serif',tc='"Noto Sans TC",sans-serif'
export const two=n=>String(n).padStart(2,'0')
export const time=t=>two(floor(t/60))+':'+two(floor(t%60))+'.'+two(floor(frac(t)*60))
export const starPath=(n=4,r=1,inner=.24)=>Array.from({length:2*n},(_,j)=>[cos(j*PI/n)*(j%2?inner:1)*r,sin(j*PI/n)*(j%2?inner:1)*r])
export const icons={
  arrow:'M0 0 L3 38 L13 28 L22 47 L30 43 L21 25 L36 25 Z',
  tick:'M-17 -1 L-5 12 L18 -14',
  paper:'M-28 -38 L7 -38 L28 -17 L28 38 L-28 38 Z M6 -38 L6 -16 L28 -16 M-16 -6 L14 -6 M-16 5 L14 5 M-16 16 L4 16',
  globe:'M-23 0 A23 23 0 1 0 23 0 A23 23 0 1 0 -23 0 M0 -23 C14 -16 14 16 0 23 C-14 16 -14 -16 0 -23 M-23 0 H23 M-19 -12 H19 M-19 12 H19',
  wing:'M-2 2 C85 -5 206 -214 377 -223 C345 -201 326 -188 328 -176 C473 -144 605 -9 636 127 C557 61 458 26 393 130 Q321 51 237 151 Q177 84 63 166 L-2 2 Z',
  ink:'M0 -218 C-23 -117 -154 -9 -154 82 A154 154 0 0 0 154 82 C154 -4 22 -116 0 -218Z',
  feather:'M-167 100 Q-181 -11 -37 -50 L-44 -34 Q23 -95 195 -99 Q85 -8 68 7 L100 -1 Q35 53 -30 59 L-5 49 Q-95 86 -167 100 Z'
}
const paths=new Map()
export class Page {
 constructor(ctx,t,f,env,info={}) {
  this.c=ctx;this.g=ctx.g;this.fx=ctx.fx;this.t=t;this.f=f;this.art=env.art;this.lines=env.lyrics.lines
  this.q=(t-.344)/beat;this.p=f.beatPulse;this.b=f.barPulse;this.vol=f.rms;this.spectrum=f.src.spectrum(t);this.on=f.onsetPulse
  this.i=env.lyrics.indexAt(t);this.ly=this.lines[this.i];this.show=this.ly&&t<this.ly.end
  this.age=t-(info.at||0);this.u=ramp(t,info.at||0,info.stop||1);this.index=info.n;this.shot=info.id
  this.dark=1;this.alpha=1
  this.g.textBaseline='middle'
 }
 at(i,k=0,n=0){return this.lines[i].words[k].notes[n]}
 sub(x,y,scale=1,rot=0,alpha=1){
  let g=this.g;g.save();g.translate(x,y);if(rot)g.rotate(rot);if(scale!==1)g.scale(scale,scale);if(alpha!==1)g.globalAlpha*=unit(alpha)
 }
 end(){this.g.restore()}
 clip(x,y,w,h,r=0){
  let g=this.g;g.save();g.beginPath();if(r)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.clip()
 }
 box(x,y,w,h,col,a=1,r=0,stroke=0){
  if(!(a>0))return
  let g=this.g,oa=g.globalAlpha;g.globalAlpha=oa*unit(a)
  if(!r&&!stroke){g.fillStyle=col;g.fillRect(x,y,w,h)}
  else{g.beginPath();g.roundRect(x,y,w,h,r)
   if(stroke){g.strokeStyle=col;g.lineWidth=stroke;g.stroke()}else{g.fillStyle=col;g.fill()}}
  g.globalAlpha=oa
 }
 text(s,x,y,size,col=F,font=mono,weight=400,align='left',a=1,width=0,ital=false,tracking=0){
  if(!s||a<=0||size<=0)return 0
  let g=this.g;let oa=g.globalAlpha;g.globalAlpha=oa*unit(a)
  g.font=(ital?'italic ':'')+weight+' '+size+'px '+font;g.textAlign=align;g.textBaseline='middle';g.fillStyle=col
  if(tracking)g.letterSpacing=tracking+'px'
  if(width>0)g.fillText(s,x,y,width);else g.fillText(s,x,y)
  if(tracking)g.letterSpacing='0px'
  g.globalAlpha=oa
 }
 label(s,x,y,col=M,size=19,align='left',a=1){this.text(s,x,y,size,col,mono,700,align,a,0,false,size*.091)}
 line(x,y,x1,y1,c,w=2,a=1){
  if(!(a>0))return
  let g=this.g,oa=g.globalAlpha;g.globalAlpha=oa*unit(a);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.stroke();g.globalAlpha=oa
 }
 disk(x,y,r,col,w=0,a=1,ry=r,rot=0,start=0,stop=tau){
  if(!(a>0)||r<=0||ry<=0)return
  let g=this.g,oa=g.globalAlpha;g.globalAlpha=oa*unit(a);g.beginPath();g.ellipse(x,y,r,ry,rot,start,stop)
  if(w){g.lineWidth=w;g.strokeStyle=col;g.stroke()}else{g.fillStyle=col;g.fill()}g.globalAlpha=oa
 }
 path(ref,col,width=0,a=1){
  if(a<=0)return
  let p=typeof ref==='string'?paths.get(ref):ref
  if(!p){p=new Path2D(icons[ref]||ref);paths.set(ref,p)}
  let g=this.g,oa=g.globalAlpha;g.globalAlpha=oa*unit(a)
  if(width){g.strokeStyle=col;g.lineWidth=width;g.stroke(p)}else{g.fillStyle=col;g.fill(p)}
  g.globalAlpha=oa
 }
 poly(pts,col,w=0,a=1,close=true){
  if(!pts.length||a<=0)return
  let g=this.g,oa=g.globalAlpha;g.globalAlpha=oa*unit(a);g.beginPath();g.moveTo(...pts[0])
  for(let j=1;j<pts.length;j++)g.lineTo(...pts[j]);if(close)g.closePath()
  if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke()}else{g.fillStyle=col;g.fill()}g.globalAlpha=oa
 }
 icon(k,x,y,size,col,w=0,a=1,r=0){this.sub(x,y,size,r,a);this.path(k,col,w);this.end()}
 cross(x,y,r,c=M,w=1.5,a=.83){this.line(x-r,y,x+r,y,c,w,a);this.line(x,y-r,x,y+r,c,w,a)}
 star(x,y,r,c=F,a=1,rot=0){
  if(!(a>0)||r<=0)return
  this.sub(x,y,r,rot,a);this.path('M0 -1 Q.057 -.067 1 0 Q.057 .067 0 1 Q-.057 .067 -1 0 Q-.057 -.067 0 -1Z',c);this.end()
 }
 cursor(x,y,z=1,press=0){
  this.sub(x,y,z*(1-.15*press),-.18);this.disk(0,0,10+33*press,A,2,press)
  this.path('arrow',K,7);this.path('arrow',A);this.end()
 }
 picture(name,x,y,w,h=null,opacity=1,ink='original',anchor=.5){
  let im=this.art[name][ink],g=this.g;h=h||w*im.height/im.width
  if(opacity<=0)return
  let oa=g.globalAlpha;g.globalAlpha=oa*unit(opacity);g.drawImage(im,x-w*anchor,y,w,h);g.globalAlpha=oa
 }
 portrait(name,x,y,w,off=0,alpha=1,print='original'){
  if(off>0){this.picture(name,x-off,y+off*.18,w,null,.67*alpha,'violet')
    this.picture(name,x+off*.58,y-off*.26,w,null,.64*alpha,'coral')}
  this.picture(name,x,y,w,null,alpha,print)
 }
 grid(x,y,w,h,step=62,col=V,a=.12,offx=0,offy=0){
  let g=this.g;g.save();g.globalAlpha*=a;g.beginPath();g.lineWidth=1.;g.strokeStyle=col
  for(let i=x+((offx%step)+step)%step;i<x+w;i+=step){g.moveTo(i,y);g.lineTo(i,y+h)}
  for(let i=y+((offy%step)+step)%step;i<y+h;i+=step){g.moveTo(x,i);g.lineTo(x+w,i)}
  g.stroke();g.restore()
 }
 corners(x=53,y=48,w=W-106,h=855,c=M,r=16,a=.72){
  for(let i of [0,1])for(let j of [0,1]){
   this.line(x+w*i,y+h*j,x+w*i+(i?-1:1)*r,y+h*j,c,2,a)
   this.line(x+w*i,y+h*j,x+w*i,y+h*j+(j?-1:1)*r,c,2,a)
  }
 }
 field(x,y,w,h,n=80,col=F,z=1){
  for(let k=0;k<n;k++){
   let xx=x+frac(rnd(k*7+90)+this.t*.003*(1+(k%4)*.5)*z)*w
   let yy=y+frac(rnd(k+989)-this.t*.016*(rnd(k+29)+.25)*z)*h
   let a=.38+.34*sin(this.t*1.71+k*4.77)
   if(k%15==1)this.star(xx,yy,12+4*a,col,a+.22,this.t*.03)
   else this.disk(xx,yy,(k%3)*.8+1.05,col,0,a)
  }
 }
 background(col=K){this.box(-10,-10,W+20,H+20,col)}
}
export function loadInks(cfg,step){
 let bank={}
 // The surname Łukasz uses Latin Extended-A. Load it before typesetting the paper.
 const ext=new FontFace('Archive Serif','url("/node_modules/@fontsource/source-serif-4/files/source-serif-4-latin-ext-600-normal.woff2")',{weight:'600',unicodeRange:'U+0141-0142'})
 const imgs=Promise.all(['bust','profile','unfurled','reach','eye','insight','claude','researchers','ascent','sam-ilya','jakub','mini','agent-roles','agent-pair','luna-sol-terra'].map(async key=>{
  let im=new Image()
  im.src=key==='claude'?'/assets/character/f_reach.png':'/'+cfg.paths.art+'/'+key+'.png';await im.decode()
  const d=bank[key]={original:im}
  if(key==='unfurled'){
   d.plates=new Art()
   // v4 cumulative masks, keyed to the same white, lilac and ink as the profile.
   d.plates._prepareInk(key,im,[[252,249,252],[186,154,225],[35,27,51]])
  }
  if(!['eye','unfurled','researchers','ascent','sam-ilya','jakub','mini','agent-roles','agent-pair','luna-sol-terra'].includes(key))for(let [ink,col] of [['violet','#9572ea'],['coral','#71e8da'],['shadow',K],['milk',P]]){
   const s=document.createElement('canvas');s.width=im.naturalWidth;s.height=im.naturalHeight
   const g=s.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in'
   g.fillStyle=col;g.fillRect(0,0,s.width,s.height)
   d[ink]=s
  }
  await step('astra / '+key)
 }))
 return Promise.all([ext.load().then(f=>document.fonts.add(f)),imgs]).then(()=>bank)
}
