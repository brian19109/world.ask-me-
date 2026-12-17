// Validate the score and the 12,717-frame time domain, without loading a voice model.
import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {pass,example} from './gradients.mjs'
import {project} from './orion.mjs'
import {named,field} from './orion-stars.mjs'
import './academic.mjs'
import {modelFrame} from './humanity.mjs'
import {flow2} from './vortex.mjs'
import {score} from './score.mjs'
import {useAstra} from './preset.mjs'
import {Features} from '../../src/engine/features.js'
import {Lyrics} from '../../src/engine/lyrics.js'
const root=new URL('../../',import.meta.url)
const read=rel=>readFileSync(new URL(rel,root),'utf8')
const json=rel=>JSON.parse(read(rel))
const cfg=useAstra(json('config.json'))
const data=json(cfg.paths.features), words=json(cfg.paths.lyrics)
const features=new Features(data,cfg),lyrics=new Lyrics(words,cfg,features)
const all=score({features,lyrics,cfg}).filter(v=>!v.overlay)
const english=read('astra/English.txt').replaceAll('-y-y','').split(/\r?\n/).filter(Boolean)
const zh=read('astra/zh-Hant.txt').split(/\r?\n/).filter(Boolean)
const cn=read('astra/zh-Hans.txt').split(/\r?\n/).filter(Boolean)
assert.equal(cn.length,44)
assert.equal(words.lines.length,44)
assert.equal(all.length,new Set(all.map(s=>s.id)).size)
assert.equal(words.lines.flatMap(l=>l.phrases).length,128)
const events=words.lines.flatMap(l=>l.words.flatMap(w=>w.notes))
assert.equal(events.length,574)
assert(events.every((t,j)=>!j||t>events[j-1]))
assert.equal(data.meta.frames,Math.round(features.duration*60))
assert.equal(data.spectrum.length,data.meta.frames*data.meta.spectrumBands)
for(let i=0;i<words.lines.length;i++){
  const l=words.lines[i]
  assert.equal(l.text,english[i])
  assert.equal(l.zh,zh[i])
  assert.equal(l.cn,cn[i])
  assert(l.zh!==l.cn)
  assert.equal(l.words.map(w=>w.text).join(' '),l.text)
  assert(l.start<l.words[0].t&&l.end>=l.words.at(-1).t)
  assert(l.words.every(w=>w.t>=w.at&&w.t<w.end))
}
assert.equal(words.lines[1].words[3].notes.length,3)
assert.equal(words.lines[10].words[0].text,'Gradients')
assert.equal(words.lines[10].words[0].notes.length,3)
assert.equal(words.lines[11].words.at(-1).text,'see.')
assert.equal(words.lines[30].words[1].text,'your')
assert.equal(words.lines[30].words[2].text,'whole')
assert.equal(words.lines[30].words.map(w=>w.notes.length).reduce((s,n)=>s+n,0),15)
assert.deepEqual([...new Set(words.lines.slice(26,28).flatMap(l=>l.words.map(w=>w.voice)))],['Astra','Checker','Scout','Builder','Critic','Witness'])
for(let l of words.lines.slice(39,43))assert.equal(l.words.at(-1).notes.length,3)
assert.deepEqual(words.lines[8].words.slice(-2).map(w=>w.notes.length),[3,3])
const ch=Array.from(read(cfg.paths.chapters).matchAll(/START=(\d+)\s+END=(\d+)\s+title=([^\r\n]+)/g))
assert.equal(ch.length,18)
for(let i=0;i<ch.length;i++){
 assert(+ch[i][1]===+(ch[i-1]?.[2]??0)&&+ch[i][2]>+ch[i][1])
}
assert(Math.abs(ch.at(-1)[2]/1000-features.duration)<1/60)
assert.equal(ch.at(-2)[3],'Credits')
const credits=read('astra/mv/coda.mjs')
for(let token of ["['LYRICS / MV','米米卡滋   /   GPT 6.3 Astra']",'真寻Mahiro','西西弗斯的风车（MisakaZentai）','RedStoneMan','SPECIAL THANKS','To OpenAI and everyone who has contributed to AI.'])assert(credits.includes(token),token)
assert(!credits.includes('Nyankomint'))
// Check every weight on all four visible frames of the three-step example.
for(let [k,state]of example.entries()){
 const {model,a,g,loss}=state
 if(k)assert(loss<example[k-1].loss)
 assert(Math.abs(a[4].reduce((s,v)=>s+v,0)-1)<1e-10)
 assert.equal(Math.round(100*a[4][3]),[10,35,66,81][k])
 const untouched=structuredClone(model),h=1e-6
 for(let [l,layer]of untouched.entries())for(let [i,row] of layer.entries())for(let [j,w] of row.entries()){
  row[j]=w+h
  let plus=pass(untouched).loss
  row[j]=w-h
  let minus=pass(untouched).loss
  row[j]=w
  assert(Math.abs((plus-minus)/(2*h)-g[l][i][j])<1e-7)
 }
}
for(let i=0;i<50;i++){
 let x=.39*i,y=.51*i,h=1e-4
 const div=(flow2(x+h,y)[0]-flow2(x-h,y)[0]+flow2(x,y+h)[1]-flow2(x,y-h)[1])/(2*h)
 assert(Math.abs(div)<1e-9)
}
const xy=name=>project(...named[name].slice(1,3))
assert(xy('Betelgeuse')[0]<0&&xy('Betelgeuse')[1]<0)
assert(xy('Rigel')[0]>0&&xy('Rigel')[1]>0)
const belt=['Alnitak','Alnilam','Mintaka'].map(xy)
assert(belt.slice(1).every(([x,y],i)=>x>belt[i][0]&&y<belt[i][1]))
assert.equal(words.lines[40].words.at(-1).notes.length,belt.length)
assert(read('astra/mv/pioneers.mjs').includes('17 DEC 1903'))
assert(read('astra/mv/pioneers.mjs').includes('12 APR 1961'))
assert(read('astra/mv/chapters.ffmeta').includes('Orion and Vostok 1'))
assert.equal(field.length,351)
assert(field.every(([ra,dec])=>project(ra,dec).every(Number.isFinite)))
console.log('PASS | 18 chapters / 380 gradient checks / divergence-free flow / Orion triplet')
assert.equal(words.lines[14].text,'I’d spend a trillion tokens on a single calculation')
assert.deepEqual(words.lines[14].words.slice(3,5).map(w=>w.notes.length),[2,2])
for(const [j,tt] of words.lines[29].words.flatMap(w=>w.notes).slice(-8).entries()){
 assert(Math.abs(tt-features.beatTime(268+j/2))<.019)
}
assert(words.lines[35].text.includes('a billion minds'))
assert(words.lines[35].zh.includes('十億縷思緒')&&words.lines[35].cn.includes('十亿缕思绪'))
for(let i=0;i<220;i++){
 const {rings,hand}=modelFrame(159.10+i/60)
 assert(rings.length>80&&hand.every(Number.isFinite))
 for(let [ring]of rings)for(let v of ring)assert(v.every(Number.isFinite))
}
let tag=words.lines[27].words.slice(-3)
assert.equal(tag.map(k=>k.text).join(' '),'One more iteration.')
tag.flatMap(w=>w.notes).forEach((t,i)=>assert(Math.abs(features.beatTime(253+i/2)-t)<.028))
assert.equal(words.lines[38].words.at(-1).notes.length,5)
for(let i=0;i<data.meta.frames;i++){
 const t=i/60
 const live=all.filter(sc=>sc.start<=t&&sc.end>t)
 assert(live.length>0&&live.length<=2)
 const f=features.sample(t)
 for(const k of ['lowEnv','rms','onsetPulse','beatPhase'])assert(Number.isFinite(f[k]))
}
console.log('PASS | '+all.length+' shots / '+data.meta.frames+' frame times / '+events.length+' notes / '+words.lines.length+' three-line captions / '+words.lines.flatMap(x=>x.words).length+' words')
