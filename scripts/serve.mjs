import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { resolve, join, sep, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
const port = Number(process.env.PORT || 4277)
const contentTypes = {
  '.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript',
  '.svg':'image/svg+xml','.woff2':'font/woff2','.jpg':'image/jpeg','.webp':'image/webp','.mp4':'video/mp4',
}
await stat(join(root,'index.html'))
const server=createServer(async(req,res)=>{
  try {
    if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end()
    const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    let file=resolve(root,'.'+name)
    if(!file.startsWith(root)&&file!==resolve(root))return res.writeHead(404).end()
    let entry=await stat(file).catch(()=>null)
    if(entry?.isDirectory()) {
      file=join(file,'index.html')
      entry=await stat(file).catch(()=>null)
    }
    let status=200
    if(!entry?.isFile()) {
      status=404
      file=join(root,'404.html')
      entry=await stat(file)
    }
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
    const start=range?Number(range[1]):0
    const end=range?.[2]?Math.min(Number(range[2]),entry.size-1):entry.size-1
    if(start>end)return res.writeHead(416,{'Content-Range':'bytes */'+entry.size}).end()
    const headers={'Content-Type':contentTypes[extname(file)]||'application/octet-stream',
      'Content-Length':end-start+1,'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'}
    if(range&&status===200) {
      status=206
      headers['Content-Range']='bytes '+start+'-'+end+'/'+entry.size
    }
    res.writeHead(status,headers)
    if(req.method==='HEAD')return res.end()
    const stream=createReadStream(file,{start,end})
    stream.on('error',()=>res.destroy())
    res.on('close',()=>stream.destroy())
    stream.pipe(res)
  }catch{res.writeHead(400).end()}
})
server.on('error',e=>{
  console.error(e.code==='EADDRINUSE'?'Port '+port+' is already in use. Set PORT to another number or close the earlier preview.':e.message)
  process.exitCode=1
})
server.listen(port,'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  console.log('Kwaku Woods Photography  '+url)
  if(process.platform==='win32' && process.argv.includes('--open'))
    execFile('rundll32.exe',['url.dll,FileProtocolHandler',url],{windowsHide:true},()=>{})
})
