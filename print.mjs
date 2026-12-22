import {chromium} from 'playwright-core'
import {serve} from './dev.mjs'
import {once} from 'node:events'
import sharp from 'sharp'

const browser=await chromium.launch({channel:'chrome'})
const server=serve()
await once(server,'listening')
try {
  const page=await browser.newPage({viewport:{width:1200,height:630}})
  for(const lang of ['', 'en/']){
    const suffix=lang?'-en':''
    const url='http://127.0.0.1:'+server.address().port+'/'+lang
    await page.goto(url)
    await page.addStyleTag({content:'header,.actions,.skills,main>section:not(.hero),footer{display:none}.intro{height:630px}.copy{animation:none}'})
    await page.evaluate(()=>document.fonts.ready)
    await page.screenshot({path:'images/share'+suffix+'.jpg',quality:92})
  }
  await page.goto('http://127.0.0.1:'+server.address().port)
  for(const width of [1440,390]){
    await page.setViewportSize({width,height:width===390?1000:1140})
    await page.emulateMedia({reducedMotion:'reduce'})
    await sharp(await page.screenshot()).resize(Math.min(width,1000)).png().toFile('node_modules/view'+width+'.png')
  }
} finally {
  await browser.close()
  server.close()
}
