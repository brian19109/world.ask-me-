import {W,H,K,I,D,V,L,A,P,F,M,X,T,mono,serif,sans,tc,tau,beat,B,two,time,unit,mix,frac,ramp,smooth,ease,out,pop,pulse,rnd,sin,cos,pow,ceil,floor,round,min,max,abs,PI,sqrt,exp,hypot} from './kit.mjs'
import {compass,beam,wave,orbit,comet,globe,cage,rosette,dust,paper,stamp,gridtext,network} from './print.mjs'

import {writeName} from './lettering.mjs'
const eq='∂ₜu + (u · ∇)u − νΔu + ∇p = f'
const math='"Cambria Math","Times New Roman",serif'
const name='Finite Time Blowup for Navier–Stokes'
const teal='#13655f',violet='#633f9f',black='#1e172c'
// A proof certificate rather than fictitious Lean stating global regularity.
// Identifiers are taken from the published Comparator challenge.
export function certificate(d,x,y,elapsed){
 const code=[
  ['import NavierStokes.ComparatorSolution',P],
  ['open NavierStokes.Comparator',L],
  ['',L],
  ['#check navier_stokes_breakdown_R3',A],
  ['#check navier_stokes_breakdown_periodic',A]
 ]
 d.sub(x,y)
 for(const [i,[s,col]]of code.entries()){
  let a=pop(elapsed-i*.127,.22)
  d.text(two(i+1),0,i*45,18,M,mono,400,'left',a*.81)
  d.text(s.slice(0,max(0,ceil((elapsed-.127*i)*66))),46,i*45,25,col,mono,400,'left',a,619)
 }
 d.line(0,224,646,224,M,1,.74)
 const labels=['Whole space','Periodic domain']
 for(let i=0;i<2;i++){
  let hit=pop(elapsed-1.91-.37*i,.23)
  d.icon('tick',14,274+60*i,.64,T,5,hit)
  d.text(labels[i],58,273+60*i,28,P,sans,500,'left',hit)
  d.label('LEAN 4',636,273+60*i,L,19,'right',hit)
 }
 d.end()
}
export function mathPanel(d){
 d.box(835,596,1053,158,K,.94,8)
 d.text(eq,1360,649,53,P,math,400,'center')
 d.text('∇ · u = 0       u(·, 0) = 0      ν > 0',1360,712,35,L,math,400,'center')
}
export const checks=[
 ['Start at rest','u(·, 0) = 0'],
 ['Incompressible flow','∇ · u = 0'],
 ['Smooth, localized force','ν > 0,   f ∈ C'],
 ['Bounded energy','sup'],
 ['Unbounded peak speed','lim sup']
]
function tip(d,x,y,col){
 d.sub(x,y,.59,-.89)
 d.path('M0 0 L-15 -32 L-9 -72 L9 -72 L15 -32 Z',col)
 d.path('M-9 -72 H9 V-120 H-9Z',black)
 d.line(0,-2,0,-36,P,2.4);d.disk(0,-36,3.5,P)
 d.end()
}
function scribble(d,x,y,i,age){
 const c=i?violet:teal
 const v=ease(age,.004+i*.705,1.04+i*.648)
 d.sub(x,y)
 if(v>0)writeName(d,i,v,c,tip)
 d.line(-67,44,308,44,black,1.3,.67)
 const alpha=pop(age-.13-.62*i,.25)
 d.label(i?'LEAN VERIFICATION':'RESEARCH',121,78,c,20,'center',alpha)
 d.end()
}
function seal(d){
 const {t}=d
 const notes=d.lines[23].words.at(-1).notes
 const a=pop(t-notes[0]+.014,.093)
 if(a<=0)return
 d.sub(484,195,1+.088*pulse(t-notes[0],.1),-.121,a)
 d.box(-199,-82,398,164,violet,1,12,6)
 d.box(-187,-70,374,140,violet,1,8,1.5)
 for(let i=0;i<3;i++){
  const k=pop(t-notes[i]+.006,.08)
  d.text('QED'[i]+'.',-114+i*115,7,96,violet,serif,900,'center',k)
  if(k)comet(d,-127+115*i,-14,t-notes[i],135,9,violet)
 }
 d.end()
 d.fx.rgbSplit=1.27*pulse(t-notes[2],.053)
}
export function sign(d){
 const {t,u,age,g}=d
 paper(d,false,true)
 d.field(0,0,W,864,108,L)
 d.sub(960,443,1.0+.019*u,-.029+.019*u)
 d.box(-751,-351,1558,745,V,.92)
 d.box(-775,-365,1552,736,P)
 d.text('08 SEP 2026    /    ARTIST’S TRIBUTE',-704,-305,23,black,mono,700)
 d.text('NAVIER–STOKES     /     THEOREM 1.1',701,-305,22,violet,mono,700,'right')
 d.line(-705,-264,701,-264,I,5)
 d.text(name,0,-192,65,black,serif,700,'center',1,1408)
 d.text('OpenAI',0,-114,39,black,serif,600,'center')
 d.line(-705,-69,701,-69,I,1.89)
 d.text(eq,-44,-3,51,black,math,400,'center')
 d.text('(1.1)',664,0,30,black,serif,400,'right')
 // Chalk on the left marks the initial condition. The second pen closes the Lean check.
 let scrib=ease(age,.36,.94)
 d.text('∇ · u = 0',-512,72,36,teal,math,400,'center',scrib)
 d.text('u(·, 0) = 0',-211,72,36,teal,math,400,'center',scrib)
 d.line(-183,29,-183+348*scrib,29,teal,3.65,.74)
 let cert=pop(age-1.13,.237)
 d.icon('tick',92,74,.63,violet,5.5,cert)
 d.text('Verified in Lean',124,75,28,violet,sans,600,'left',cert)
 scribble(d,-654,189,0,age)
 scribble(d,-201,189,1,age)
 seal(d)
 d.line(-704,299,698,299,black,1,.64)
 d.text('Lean formalization and verification    /    GPT-6 Astra',-699,333,23,black,mono,400,'left',1,1185)
 d.text('1 / 166',692,333,22,black,mono,400,'right')
 d.end()
}
