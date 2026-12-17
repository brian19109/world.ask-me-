// Export the actual source pose of the Revelation frame in square coordinates.
// This deliberately uses the same unmodified plate as the film, without post FX.
import {chromium} from 'playwright-core'
import {startServer, ROOT} from '../../export/server.mjs'
import {writeFileSync,mkdirSync} from 'node:fs'
import path from 'node:path'
const output=path.resolve(ROOT,process.argv[2]||'out/astra-portraits')
mkdirSync(output,{recursive:true})
const {server,url}=await startServer({port:5234})
let browser
try{
 for(const channel of ['chrome','msedge',undefined]){
  try{browser=await chromium.launch({channel,headless:true});break}catch{}
 }
 if(!browser)throw Error('Chrome or Edge is required')
 const p=await browser.newPage()
 await p.goto(url+'/astra/mv/ink/insight.png')
 const pictures=await p.evaluate(async()=>{
  const im=new Image()
  im.src='/astra/mv/ink/insight.png';await im.decode()
  const s=im.naturalWidth
  const crop=822, offsetX=216,offsetY=96
  if(s!==1254 || im.naturalHeight!==s)throw Error('update the framing for this source size')
  let result={}
  for(const [file,style,size]of [['Portrait',0,1644],['Circle',1,1644],['Cutout',2,822],['Icon',0,512],['Small',1,156]]){
    const c=document.createElement('canvas')
    c.width=size;c.height=size
    const g=c.getContext('2d')
    g.scale(size/crop,size/crop);g.imageSmoothingQuality='high'
    if(style===1){g.beginPath();g.arc(411,411,410.9,0,Math.PI*2);g.clip()}
    if(style<2){
     g.fillStyle='#201932';g.fillRect(0,0,822,822)
     g.strokeStyle='#bfa4ee';g.lineWidth=2
     for(const [a,b] of [[-.19,1.48],[1.67,3.31],[3.44,4.62],[4.79,5.996]]){
      g.beginPath();g.arc(411,424,357,a,b);g.stroke()
     }
     for(const [x,y,r] of [[409,66,18],[80,299,12],[741,302,14],[724,276,5],[169,237,5],[91,445,4]]){
      g.save();g.translate(x,y);g.scale(r,r)
      g.fillStyle='#9ee8e1';g.fill(new Path2D('M0 -1 Q .08 -.04 1 0 Q .06 .08 0 1 Q -.08 .06 -1 0 Q -.08 -.06 0 -1Z'));g.restore()
     }
    }
    g.drawImage(im,-offsetX,offsetY)
    result[file]=c.toDataURL('image/png').split(',')[1]
  }
  return result
 })
 for(const [name,encoded] of Object.entries(pictures))writeFileSync(path.join(output,'Astra - Insight - '+name+'.png'),Buffer.from(encoded,'base64'))
 console.log('Exported the source crop and avatar artwork',output)
}finally{await browser?.close();server.close()}
