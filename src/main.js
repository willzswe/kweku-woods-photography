const $ = (sel,parent=document) => parent.querySelector(sel)
const $$ = (sel,parent=document) => [...parent.querySelectorAll(sel)]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

function swipe(element, onSwipe) {
  let start
  element.addEventListener('touchstart', e => {start = e.touches.length===1 ? e.touches[0] : null}, {passive:true})
  element.addEventListener('touchend', e=>{
    if(!start) return
    const point=e.changedTouches[0], x=point.clientX-start.clientX, y=point.clientY-start.clientY
    if(Math.abs(x)>55 && Math.abs(x)>Math.abs(y)*1.5) onSwipe(x<0?1:-1)
    start=null
  },{passive:true})
}

function initNavigation(){
  const header=$('#header'), drawer=$('#drawer'), opener=$('#open-menu')
  let last=scrollY
  window.addEventListener('scroll',()=>{
    if(Math.abs(last-scrollY)<5 && scrollY>0) return
    header.classList.toggle('scrolled',scrollY>header.offsetHeight)
    header.classList.toggle('away',scrollY>130 && last<scrollY)
    last=scrollY
  },{passive:true})
  opener.onclick=()=>{drawer.showModal();opener.setAttribute('aria-expanded','true')}
  drawer.onclose=()=>{opener.setAttribute('aria-expanded','false');opener.focus({preventScroll:true})}
  $('.close-dialog',drawer).onclick=()=>drawer.close()
  drawer.onclick=e=>{if(e.clientX>drawer.getBoundingClientRect().right||e.target.closest('a'))drawer.close()}
  matchMedia('(min-width:901px)').onchange=e=>{if(e.matches)drawer.close()}
  for(const group of $$('.submenu-parent')){
    const btn=$('.fold',group),list=$('.submenu',group)
    function open(state){
      btn.setAttribute('aria-expanded',String(state))
      list.hidden=!state
    }
    btn.onclick=()=>open(list.hidden)
    if(group.closest('.desktop')){
      $('.nav-link',group).onpointerenter=e=>{if(e.pointerType==='mouse')open(true)}
      group.onpointerleave=()=>{if(!group.contains(document.activeElement))open(false)}
      group.onfocusout=e=>{if(!group.contains(e.relatedTarget))open(false)}
    }
    group.onkeydown=e=>{
      if(e.key==='Escape'&&!list.hidden){e.preventDefault();e.stopPropagation();open(false);btn.focus()}
    }
    document.addEventListener('click',e=>{if(!group.contains(e.target))open(false)})
  }
  const theme=$('#theme')
  function update(){
    const dark=document.documentElement.dataset.theme==='dark'
    theme.setAttribute('aria-pressed',String(dark))
    theme.setAttribute('aria-label',`Switch to ${dark?'light':'dark'} mode`)
  }
  theme.onclick=()=>{
    const root=document.documentElement
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
    try{localStorage.setItem('kw-theme',root.dataset.theme)}catch{}
    update()
  }
  update()
  const chat=$('#chat-card'),toggle=$('#chat-button')
  function show(state){
    chat.hidden=!state
    toggle.setAttribute('aria-expanded',String(state))
    toggle.setAttribute('aria-label',state?'Close chat':'Open WhatsApp chat')
    if(state)$('button',chat).focus()
    else toggle.focus({preventScroll:true})
  }
  toggle.onclick=()=>show(chat.hidden)
  $('button',chat).onclick=()=>show(false)
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!chat.hidden)show(false)})
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('#chat')&&!chat.hidden)show(false)})
}

function initHero(hero){
  const slides=$$('.slide',hero), play=$('.pause',hero)
  let current=0, paused=reduced.matches, timer
  function schedule(){
    clearTimeout(timer)
    play.classList.toggle('paused',paused)
    play.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
    if(!paused&&!document.hidden&&!$('dialog[open]')&&!hero.querySelector('a:focus'))timer=setTimeout(()=>move(1),7500)
  }
  function move(step){
    const old=slides[current]
    current=(current+step+slides.length)%slides.length
    const incoming=slides[current]
    for(const slide of slides){
      slide.getAnimations().forEach(a=>a.cancel())
      slide.inert=slide!==incoming
      slide.setAttribute('aria-hidden',String(slide.inert))
      slide.style.visibility=(slide===incoming||slide===old)?'visible':'hidden'
    }
    const transform=n=>({transform:`translateX(${n}%)`})
    const settings={duration:reduced.matches?0:1100,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}
    old.animate([transform(0),transform(-step*100)],settings)
    incoming.animate([transform(step*100),transform(0)],settings)
    schedule()
  }
  play.onclick=()=>{paused=!paused;schedule()}
  $$('[data-step]',hero).forEach(b=>b.onclick=()=>move(Number(b.dataset.step)))
  hero.onkeydown=e=>{
    if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
  }
  swipe(hero,move)
  hero.onfocusin=schedule
  hero.onfocusout=()=>setTimeout(schedule,0)
  document.addEventListener('visibilitychange',schedule)
  new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
  schedule()
}

function initViewer(dialog) {
  const photos=$$('[data-photo]'), stage=$('.stage',dialog), caption=$('.viewer-caption',dialog)
  const zoom=$('[data-zoom]'), full=$('[data-full]'), share=$('[data-share]'), count=$('.count',dialog)
  let index=0, lastFocus, currentTitle=''
  function open(){
    if(dialog.open)return
    lastFocus=document.activeElement
    dialog.showModal()
    full.hidden=!document.fullscreenEnabled
    for(const item of [zoom,share,$('[data-prev]'),$('[data-next]')])item.hidden=!photos.length
  }
  function magnify(on){
    stage.classList.toggle('zoomed',on)
    zoom.setAttribute('aria-pressed',String(on))
    zoom.setAttribute('aria-label',on?'Zoom out':'Zoom in')
    const image=$('img',stage)
    if(image)image.style.transformOrigin='center'
  }
  function display(n){
    index=(n+photos.length)%photos.length
    const link=photos[index],image=new Image()
    image.src=link.href
    image.alt=$('img',link).alt
    image.draggable=false
    stage.replaceChildren(image)
    open()
    magnify(false)
    currentTitle=caption.textContent=image.alt
    count.textContent=`${index+1} / ${photos.length}`
    image.onclick=()=>magnify(!stage.classList.contains('zoomed'))
    image.onpointermove=e=>{
      if(!stage.classList.contains('zoomed'))return
      const r=stage.getBoundingClientRect()
      image.style.transformOrigin=`${100*(e.clientX-r.x)/r.width}% ${100*(e.clientY-r.y)/r.height}%`
    }
    history.replaceState(null,'','#'+link.dataset.photo)
  }
  photos.forEach((link,i)=>link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return
    e.preventDefault()
    display(i)
  })
  $('[data-prev]').onclick=()=>display(index-1)
  $('[data-next]').onclick=()=>display(index+1)
  zoom.onclick=()=>magnify(!stage.classList.contains('zoomed'))
  full.onclick=async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen()
      else await dialog.requestFullscreen()
    }catch{full.hidden=true}
  }
  share.onclick=async()=>{
    try{
      if(navigator.share)await navigator.share({title:currentTitle,url:location.href})
      else{
        await navigator.clipboard.writeText(location.href)
        caption.textContent='Link copied'
        setTimeout(()=>{caption.textContent=currentTitle},2000)
      }
    }catch(error){if(error.name!=='AbortError')window.prompt('Copy the photo link',location.href)}
  }
  $$('[data-film]').forEach(link=>link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    const video=document.createElement('video')
    const {title}=link.dataset
    video.src=link.href
    video.poster=$('img',link).src
    video.controls=true
    video.playsInline=true
    video.setAttribute('aria-label',title)
    stage.replaceChildren(video)
    count.textContent=title
    caption.textContent=''
    video.onerror=()=>{
      if(!video.isConnected)return
      const source=document.createElement('a')
      source.href=link.href
      source.textContent='Open the MP4'
      caption.replaceChildren('Playback unavailable. ',source)
    }
    open()
    video.play().catch(()=>{})
  })
  dialog.onkeydown=e=>{
    if(!photos.length)return
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      display(index+(e.key==='ArrowRight'?1:-1))
    }
  }
  swipe(stage,d=>{if(photos.length&&!stage.classList.contains('zoomed'))display(index+d)})
  $('.close-dialog',dialog).onclick=()=>dialog.close()
  stage.onclick=e=>{if(e.target===stage)dialog.close()}
  dialog.onclose=()=>{
    if(document.fullscreenElement===dialog)document.exitFullscreen().catch(()=>{})
    $('video',stage)?.pause()
    stage.replaceChildren()
    if(photos.length)history.replaceState(null,'',location.pathname+location.search)
    lastFocus?.focus({preventScroll:true})
  }
  const deepLink=()=>{
    const target=photos.findIndex(link=>link.dataset.photo===location.hash.slice(1))
    if(target!==-1)display(target)
  }
  deepLink()
  window.addEventListener('hashchange',deepLink)
}

function initForm(form){
  const chosen=new URLSearchParams(location.search).get('session')
  const service=form.elements.session, date=form.elements.date
  if([...service.options].some(o=>o.value===chosen))service.value=chosen
  if(date)date.min=new Date().toISOString().slice(0,10)
  const result=$('.result'),copy=$('#copy-enquiry'),text=$('textarea',result)
  form.oninput=e=>{
    e.target.setCustomValidity('')
    if(e.target!==text)result.hidden=true
  }
  form.onsubmit=e=>{
    e.preventDefault()
    const fields=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]))
    for(const field of $$('[required]',form)){
      if(!fields[field.name])field.setCustomValidity('Please complete this field.')
    }
    if(!/^[+()\d\s.-]+$/.test(fields.phone)||!(/^\d{7,15}$/.test(fields.phone.replace(/\D/g,''))))
      form.elements.phone.setCustomValidity('Enter a valid phone number including your area or country code.')
    if(!form.reportValidity())return
    const lines=[`Hello Kwaku Woods Photography, I’m ${fields.name}.`, `Phone: ${fields.phone}`]
    if(date){
      const day=new Intl.DateTimeFormat('en-GB',{dateStyle:'long',timeZone:'UTC'}).format(new Date(fields.date+'T12:00:00Z'))
      lines.push(`I’d like to book a session.`, `Session: ${fields.session}`, `Preferred date: ${day}`,`Location: ${fields.location}`)
    }else lines.push(`Enquiry: ${fields.session}`)
    if(fields.message)lines.push(fields.message)
    text.value=lines.join('\n')
    const link=$('a',result)
    const target=new URL(form.action)
    target.searchParams.set('text',text.value)
    link.href=target.href
    copy.textContent='copy the message'
    result.hidden=false
    text.hidden=true
    window.open(link.href,'_blank','noopener,noreferrer')
  }
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(text.value);copy.textContent='message copied'}
    catch{text.hidden=false;text.select()}
  }
}

initNavigation()
if($('.hero'))initHero($('.hero'))
if($('.viewer'))initViewer($('.viewer'))
if($('#enquiry'))initForm($('#enquiry'))

