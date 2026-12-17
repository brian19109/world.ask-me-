// Render beyond the contact sheet to catch transition-only exceptions and test transport.
import {chromium} from 'playwright-core'
import {startServer} from '../../export/server.mjs'
import {strict as assert} from 'node:assert'
const {server,url}=await startServer({port:5198})
let browser
try{
 for(const channel of ['chrome','msedge',undefined]){
  try{browser=await chromium.launch({channel,headless:true,args:['--mute-audio','--ignore-gpu-blocklist','--enable-gpu']});break}catch{}
 }
 if(!browser)throw Error('Chrome or Edge required for the preview test')
 const page=await browser.newPage()
 let faults=[]
 page.on('pageerror',e=>faults.push(String(e)))
 page.on('console',m=>{if(m.type()==='error')faults.push(m.text())})
 page.on('response',r=>{if(r.status()>=400)faults.push(r.url()+' '+r.status())})
 const conf = await (await fetch(url + '/config.json')).json()
 assert.equal((await fetch(url + '/.git/config')).status, 404)
 assert.equal((await fetch(url + '/out/')).status, 404)
 await page.goto(url+'/?t=117.1&w=640&h=360')
 await page.waitForFunction(()=>window.__preview,null,{timeout:60000})
 if(conf.previewAudio) await page.waitForFunction(()=>document.querySelector('audio').readyState>=2)
 await page.getByRole('button',{name:'play',exact:true}).click()
 await page.waitForFunction(()=>Number(document.getElementById('seek').value)>117.4)
 await page.keyboard.press('Space')
 await page.waitForFunction(()=>document.getElementById('play').textContent==='play')
 await page.getByRole('button',{name:'Credits'}).click()
 await page.waitForFunction(()=>document.querySelector('[aria-current]')?.textContent==='Credits')
 await page.getByRole('button',{name:'Backprop'}).click()
 await page.waitForFunction(()=>document.querySelector('[aria-current]')?.textContent==='Backprop')
 const label = await page.locator('#mode').textContent()
 assert.equal(label,conf.previewAudio ? 'Local audio' : 'Silent preview')
 if(conf.availableTracks.length) {
  const menu=page.getByLabel('Soundtrack')
  for (const key of ['silent', ...conf.availableTracks.slice(1), conf.availableTracks[0]]) {
   await menu.selectOption(key)
   await page.waitForFunction(key=>{
    const a=document.querySelector('audio')
    if (key==='silent') return document.getElementById('mode').textContent==='Silent preview'
    return a.readyState>=2 && !a.seeking && Math.abs(a.currentTime-51.48)<.04 && Math.abs(a.duration-211.958)<.05
   },key)
  }
  await page.locator('#play').click()
  await page.waitForFunction(()=>document.querySelector('audio').currentTime>51.62)
  await menu.selectOption('silent')
  await page.waitForFunction(()=>document.querySelector('#seek').valueAsNumber>51.86)
  await menu.selectOption(conf.availableTracks[0])
  await page.waitForFunction(()=>!document.querySelector('audio').paused && document.querySelector('audio').currentTime>52)
  await page.locator('#play').click()
  await page.getByRole('button',{name:'Backprop'}).click()
  await page.waitForFunction(()=>Math.abs(document.querySelector('#seek').valueAsNumber-51.48)<.001)
 }
 const bounds=await page.evaluate(()=>[document.getElementById('seek').valueAsNumber,document.body.scrollWidth])
 await page.keyboard.press('.')
 await page.waitForFunction(()=>document.getElementById('seek').valueAsNumber>51.49)
 assert(Math.abs(bounds[0]-51.48)<.001)
 await page.setViewportSize({width:375,height:820})
 assert((await page.evaluate(()=>document.body.scrollWidth))<=375)
 await page.setViewportSize({width:1280,height:840})
 if (process.env.ASTRA_PREVIEW_SHOT) await page.screenshot({path:process.env.ASTRA_PREVIEW_SHOT, fullPage:true})
 let outcome=await page.evaluate(()=>{
  const {engine}=window.__preview
  const list=engine.scenes.filter(s=>!s.overlay)
  let n=0
  for(let s of list){
   for(let t of [s.start+.001,(s.at+s.start)/2,s.at+.015,(s.at+s.stop)/2,s.end-.021]){
    engine.renderFrame(t);n++
   }
  }
  return {shots:list.length,draws:n,art:Object.keys(engine.art),duration:engine.duration,sound:document.getElementById('mode').textContent,renderer:engine.rendererInfo()}
 })
 console.log(outcome)
 assert(Math.abs(outcome.duration-211.957596)<.002)
 assert.equal(outcome.shots,54)
 assert.equal(outcome.draws,270)
 assert.deepEqual(outcome.art.sort(),['agent-pair','agent-roles','ascent','bust','claude','eye','insight','jakub','luna-sol-terra','mini','profile','reach','researchers','sam-ilya','unfurled'])
 assert.deepEqual(faults,[])
 console.log('PASS | local transport, assets, score cuts, look-ahead and transitions')
}finally{await browser?.close();server.close()}
