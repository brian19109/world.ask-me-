import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'

// Hand-drawn lettering for this film only. The research institution and
// the model are credited separately from the article's author line.
const studio=[
 'M50 -73 C9 -77 -17 5 17 2 C59 -2 85 -75 51 -69 C29 -65 40 -22 73 -45',
 'M62 -27 C80 -53 79 -45 62 10 C58 22 51 29 49 24 Q47 17 67 -9 C73 -27 98 -58 100 -35 C102 -15 79 5 70 -3 Q68 -6 79 -6 C98 -4 115 -17 124 -27',
 'M110 -16 C122 -15 141 -42 127 -42 C111 -40 97 -1 117 -1 C126 -1 140 -12 149 -23 L158 -42 L143 -1 C149 -10 171 -44 179 -42 C189 -38 162 0 177 -2 Q190 -4 203 -26',
 'M185 -2 C205 1 237 -66 255 -83 C244 -44 233 6 255 -5',
 'M199 -24 Q229 -27 264 -30',
 'M268 -66 Q296 -77 317 -75',
 'M294 -70 Q279 -47 268 -6',
 'M248 0 Q279 -7 306 -4',
 'M99 17 C139 3 229 9 310 9'
]
const astra=[
 'M-9 3 C11 9 37 -57 56 -72 Q39 -1 58 -7',
 'M3 -22 Q26 -29 66 -30',
 'M114 -55 C125 -86 76 -63 76 -46 C76 -28 117 -34 104 -13 C91 9 42 6 66 -12 Q71 -16 78 -14',
 'M122 -61 Q145 -73 185 -67',
 'M153 -60 C140 -36 141 -5 127 1 Q120 4 123 -6',
 'M190 -51 C181 -24 175 -6 171 -1',
 'M168 -57 C191 -78 240 -73 218 -43 Q211 -33 188 -32 Q206 -26 219 -5 Q226 6 236 -7',
 'M219 -2 Q232 5 278 -75 C269 -31 254 8 294 -12',
 'M232 -24 Q251 -31 286 -29',
 'M37 12 Q170 -2 295 9 T329 1'
]
const cache=new Map()
function paths(list){
 if(cache.has(list))return cache.get(list)
 let segments=[],len=0
 for(let stroke of list){
  const p=document.createElementNS('http://www.w3.org/2000/svg','path')
  p.setAttribute('d',stroke)
  const l=p.getTotalLength(),n=ceil(l/2.3)
  for(let j=0;j<n;j++){
   const a=p.getPointAtLength(l*j/n),b=p.getPointAtLength(l*(j+1)/n)
   let pressure=(.68+1.24*abs(b.y-a.y)/2.3)*(.44+.56*pow(sin(PI*(j+.5)/n),.32))
   segments.push({x:a.x,y:a.y,x1:b.x,y1:b.y,w:1.34+1.45*pressure,at:len+l*j/n})
  }
  len+=l+8
 }
 const obj={segments,len}
 cache.set(list,obj);return obj
}
export function writeName(d,i,v,c,pen){
 const {segments,len}=paths(i?astra:studio)
 let last
 d.sub(i?-28:-36,19,i?.995:.994,-.028)
 d.g.lineCap='round'
 for(let k of segments){
  if(k.at>len*v)break
  d.line(k.x,k.y,k.x1,k.y1,c,k.w);last=k
 }
 if(last&&v<1)pen(d,last.x1,last.y1,c)
 d.end()
}
