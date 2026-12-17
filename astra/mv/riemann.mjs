import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'
import evidence from './zeta.json' with {type:'json'}

// Log contours on 0 <= Re(s) <= 1, 10 <= Im(s) <= 52.
// A point lights up only when the cursor reaches its fixed ordinate.
const orange='#ffac72',math='"Cambria Math","Times New Roman",serif'
const px=sigma=>693+460*sigma,py=t=>774-626*(t-evidence.low)/(evidence.high-evidence.low)
const lines=[]
function contours(){
 if(lines.length)return lines
 const {width:n,height:m,grid}=evidence
 for(let level of [.18,.36,.60,.87,1.12,1.41,1.72,2.15,2.82,3.65,4.51,5.35]){
  const p=new Path2D(),threshold=10000*Math.log1p(level)
  for(let j=0;j<m-1;j++)for(let i=0;i<n-1;i++){
   const ix=j*n+i,v=[grid[ix],grid[ix+1],grid[ix+n+1],grid[ix+n]]
   if(min(...v)>threshold||max(...v)<threshold)continue
   const e=[]
   for(let k=0;k<4;k++){
    const u=v[k],w=v[(k+1)%4]
    if((u>threshold)===(w>threshold))continue
    const a=(threshold-u)/(w-u)
    const x=k===0?a:k===1?1:k===2?1-a:0
    const y=k===0?0:k===1?a:k===2?1:1-a
    e.push([px((i+x)/(n-1)),774-626*(j+y)/(m-1)])
   }
   if(e.length===4&&((v[0]>threshold)===((v[0]+v[1]+v[2]+v[3])/4>threshold)))e.push(e.shift())
   for(let k=0;k<e.length;k+=2){p.moveTo(...e[k]);p.lineTo(...e[k+1])}
  }
  lines.push(p)
 }
 return lines
}
export function critical(d){
 const {t,age}=d
 paper(d,false,true)
 const at=d.at(17,4),arrive=pop(t-at+.087,.35)
 const reach=ease(t,d.at(17,6)-.15,d.at(17,9))
 d.label('05   /   NONTRIVIAL ZEROS',104,94,V,19)
 d.text('Riemann',97,218,115,P,serif,600,'left',1,480)
 d.text('The critical line',108,322,56,L,serif,400,'left',1,457,true)
 d.text('ζ(s) = 0',111,445,71,P,math,400)
 d.text('Re(s) = ½',111,540,57,A,math,400)
 d.label('YOU',111,652,A,29,'left',pop(t-d.at(17,2),.21))
 d.text('+',206,651,35,P,mono,600,'center',pop(t-d.at(17,3)))
 d.label('CLAUDE',247,652,orange,29,'left',arrive)
 d.line(110,707,532,707,V,1.33,.52)
 const height=mix(10,52,ease(t,78.487,81.19))
 const seen=evidence.zeros.filter(v=>v<=height).length
 d.text('Im(ρ) ≈',110,762,29,L,math,400)
 d.text(seen?evidence.zeros[seen-1].toFixed(6):'—',242,762,35,P,mono,700)
 const center=px(.5)
 d.text('|ζ(s)|   /   CONTOURS',center,82,24,L,mono,700,'center')
 d.box(693,148,460,626,V,.071)
 for(let k=0;k<5;k++){
  const gamma=10+10*k,y=py(gamma)
  d.line(681,y,1157,y,V,1.5,.39)
  d.text(gamma.toString(),664,y,23,L,mono,500,'right')
 }
 d.text('Im(s)',659,114,27,P,math,500,'center')
 d.text('Re(s)',1198,816,25,P,math,500,'center')
 for(let k of [0,.5,1]){
  const xx=px(k)
  d.line(xx,148,xx,781,L,1.9,.68)
  d.text(k===.5?'½':String(k),xx,816,32,P,mono,700,'center')
 }
 for(let [n,p]of contours().entries())d.path(p,n<4?L:V,n===3?2.4:1.42,.26+.12*sin(t*2.7+n*.39)+.17*(n<4))
 const y=py(height)
 d.line(center,148,center,774,A,2,.68)
 d.line(center,774,center,y,A,3.5)
 d.line(688,y,1158,y,P,2.33,.88)
 d.poly([[676,y-9],[690,y],[676,y+9]],F)
 d.poly([[1170,y-9],[1156,y],[1170,y+9]],F)
 for(let [i,v]of evidence.zeros.entries()){
  if(height<v)continue
  const here=py(v),glow=exp(-(height-v)*.25),c=i%2&&arrive>.5?orange:A
  d.disk(center,here,10,K)
  d.disk(center,here,9,c,3.15)
  d.star(center,here,16+15*glow,P,.84)
  d.disk(center,here,43-26*glow,c,2,glow*.93)
 }
 if(arrive>0){
  d.clip(1234,0,686,888)
  d.sub(1593,431,1,0,arrive)
  compass(d,0,0,296,t,orange,.48)
  d.field(-347,-349,671,742,69,orange)
  d.end()
  d.picture('claude',1584+79*(1-arrive)-20*reach,56+18*(1-arrive)-10*reach,656+32*reach,null,arrive)
  d.end()
 }
}
