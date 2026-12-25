import {chromium} from 'playwright-core'
import {once} from 'node:events'
import {strict as assert} from 'node:assert'
import {readFileSync,existsSync} from 'node:fs'
import {serve} from './dev.mjs'

const browser=await chromium.launch({channel:'chrome'})
const server=serve()
await once(server,'listening')
const origin='http://127.0.0.1:'+server.address().port
const errors=[]
try {
  const page=await browser.newPage({reducedMotion:'reduce'})
  await page.route('https://**',route=>route.abort())
  page.on('pageerror',err=>errors.push(err.message))
  page.on('response',resp=>{
    if(resp.status()>=400 && !resp.url().endsWith('/missing/page')) errors.push(resp.url())
  })
  const urls=[...readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
  for(const path of [...urls,'/bedankt.html','/en/bedankt.html','/missing/page']){
    const response=await page.goto(origin+path)
    assert.equal(response.status(),path==='/missing/page'?404:200)
    assert.equal(await page.locator('h1').count(),1)
    for(const href of await page.locator('a').evaluateAll(nodes=>nodes.map(a=>a.href))){
      if(!href.startsWith(origin)) continue
      const file=new URL(href).pathname.slice(1)
      if(new URL(href).hash && '/'+file===path) { assert.equal(await page.locator(new URL(href).hash).count(),1); continue }
      if(!existsSync(file||'index.html')) errors.push([path,file])
    }
    await page.evaluate(()=>document.fonts.ready)
    for(const width of [320,390,768,821,1024,1440]){
      await page.setViewportSize({width,height:820})
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
      if(overflow) errors.push({path,width,overflow})
    }
  }
  await page.goto(origin)
  await page.setViewportSize({width:390,height:844})
  await page.click('#theme')
  await page.click('#menu')
  await page.click('nav a[href="portfolio.html"]')
  await page.waitForSelector('.filters')
  assert.equal(await page.getAttribute('html','data-theme'),'light')
  for(const [i,count] of [[1,3],[2,1],[3,2],[4,2],[5,1],[0,9]]){
    await page.locator('.filters button').nth(i).click()
    assert.equal(await page.locator('.card:visible').count(),count)
  }
  await page.click('a[hreflang=en]')
  assert.equal(await page.getAttribute('html','lang'),'en')
  await page.goto(origin+'/contact.html')
  assert.equal(await page.locator('form').evaluate(f=>f.checkValidity()),false)
  for(const id of ['voornaam','achternaam','email','onderwerp','text']){
    await page.fill('[name='+id+']',id==='email'?'test@example.com':'test')
  }
  assert.equal(await page.locator('form').evaluate(f=>f.checkValidity()),true)
  assert.deepEqual(errors,[])
  console.log(`Passed: ${urls.length+3} pages, 6 widths, links, menu, filters, theme, language, form validation`)
} finally {
  await browser.close()
  server.close()
}
