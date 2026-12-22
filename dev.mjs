import {createServer} from 'node:http'
import {readFile, watch} from 'node:fs'
import {extname} from 'node:path'
import {exec} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const types={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',woff2:'font/woff2',pdf:'application/pdf',webp:'image/webp',jpg:'image/jpeg',ico:'image/x-icon',xml:'application/xml',txt:'text/plain'}
export function serve(port=0){
  return createServer((req,res)=>{
    let path=req.url.split('?')[0].slice(1)
    if(!path || path.endsWith('/')) path+='index.html'
    const type=types[extname(path).slice(1)]
    if(!type || !/^(?:(?:en|images|css|js)\/)?[\w.-]+$/.test(path) || path.includes('..')){
      path='404.html'
    }
    readFile(path,(err,data)=>{
      if(err || path==='404.html'){
        res.writeHead(404,{'Content-Type':'text/html'})
        readFile('404.html',(_,html)=>res.end(html))
      } else {
        res.writeHead(200,{'Content-Type':type})
        res.end(data)
      }
    })
  }).listen(port,'127.0.0.1')
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  serve(4173)
  console.log('http://127.0.0.1:4173')
  let timer
  for(const file of ['build.mjs','art.mjs','json/projecten.json','css/input.css']){
    watch(file,()=>{
      clearTimeout(timer)
      timer=setTimeout(()=>exec('npm run build',(err,out)=>console.log(err||out)),200)
    })
  }
}

