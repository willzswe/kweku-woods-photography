import { readFile, stat, readdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { pages } from '../src/pages.js'
import { films, galleries, homeFilms } from '../src/collections.js'
import { photographer } from '../src/photographs.js'
const checks=new Set()
let photoCount=0
const booking=await readFile('dist/book-now/index.html','utf8')
for (const route of Object.keys(pages)){
  const html=await readFile(`dist${route}index.html`,'utf8')
  assert(!/wizzypro|pricing|payments?|instalments|site-body|site-meta|undefined/i.test(html),route)
  assert(html.includes('tel:+233550144528')&&html.includes('https://wa.me/233550144528'))
  assert(html.includes('https://www.instagram.com/kwaku.woodsphotography/'))
  const nav=html.match(/<nav class="desktop".*?<\/nav>/s)[0]
  assert.equal(html.match(/src="\/kwaku-woods\.svg"/g)?.length,2,`Header and mobile menu logo on ${route}`)
  assert(html.includes('href="/monogram.svg"'),route)
  for(const label of ['Home','About','Portfolio','Contact','Book Now'])assert(nav.includes('>'+label+'<'))
  for(const gallery of galleries)assert(nav.includes(`href="${gallery.href}"`),gallery.href)
  const gallery=galleries.find(g=>g.href===route)
  const photos=route==='/about/' ? photographer : [...(gallery?.photos||[]),...(gallery?.series||[])]
  const links=[...html.matchAll(/<a href="\/images\/([^"]+)\.jpg"[^>]+data-photo="([^"]+)"/g)]
  assert.deepEqual(links.map(([,file,id])=>[file,id]),photos.map(p=>[p.file,p.shareId]),route)
  assert.equal(new Set(photos.map(p=>p.shareId)).size,photos.length,route)
  for(const photo of photos)assert(photo.alt.trim() && html.includes(`alt="${photo.alt}"`),photo.file)
  photoCount+=photos.length
  const expectedFilms=route==='/' ? homeFilms : route==='/video-portfolio/' ? films : route==='/portfolio/' ? films.slice(0,3) : []
  if(route==='/'){
    assert.deepEqual([...html.matchAll(/data-title="([^"]+)"/g)].map(m=>m[1]),['Graduation','Wedding Film 1','Man in Motion'])
    assert(html.indexOf('home-films') < html.indexOf('id="faq"'))
    assert.match(html,/<section id="faq"[^>]*>(?:(?!<section)[\s\S])*<\/section>\s*<\/main>\s*<footer>/)
  }
  assert.deepEqual([...html.matchAll(/data-film="([^"]+)"/g)].map(m=>m[1]),expectedFilms.map(f=>f.id),route)
  assert(!html.includes('instagram.com/reel/'),route)
  for (const film of expectedFilms) {
    assert(html.includes(`href="/films/${film.id}.mp4"`),film.id)
    assert(html.includes(`src="/images/films/${film.id}.jpg"`),film.id)
  }
  for(const [,service] of html.matchAll(/href="\/book-now\/\?session=([^"]+)"/g)){
    assert(booking.includes(`<option>${service}</option>`),service)
  }
  for(const [,path] of html.matchAll(/(?:href|src|srcset|content)="(\/[^"]+)"/g)){
    const name=path.split(/[?#]/)[0]
    checks.add('dist'+name+(name.endsWith('/')?'index.html':''))
  }
}
for(const path of checks)assert((await stat(path)).size>0,path)
for(const folder of await readdir('dist/images/previews')){
  for(const file of await readdir('dist/images/'+folder)){
    const original='dist/images/'+folder+'/'+file
    const preview='dist/images/previews/'+folder+'/'+file.replace('.jpg','.webp')
    assert(checks.has(original)||checks.has(preview),`Unused image: ${original}`)
  }
}
assert.deepEqual((await readdir('dist/films')).filter(f=>f.endsWith('.mp4')).sort(),films.map(f=>f.id+'.mp4').sort())
for(const film of films){
  const bytes=await readFile('dist/films/'+film.id+'.mp4')
  const metadata=bytes.subarray(bytes.indexOf('moov'),bytes.indexOf('mdat'))
  assert(metadata.includes('avc1')&&metadata.includes('mp4a'),film.id)
  const header=metadata.indexOf('mvhd')
  assert(header>=0,film.id)
  const seconds=Math.round(metadata.readUInt32BE(header+20)/metadata.readUInt32BE(header+16))
  assert.equal(film.duration,`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`,film.id)
}
assert(!(await readdir('dist')).includes('layout-test.html'))
console.log(`Checked ${Object.keys(pages).length} pages, ${checks.size} linked files, ${photoCount} viewer entries and ${films.length} local films.`)
