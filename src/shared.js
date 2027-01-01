import { studio, galleries } from './collections.js'
import { chatMessage } from './enquiry.js'

export const icons = {
  menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',
  plus:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  share:'<circle cx="18" cy="5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="19" r="2.8"/><path d="m8 11 8-5M8 13l8 5"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.5" r=".65" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  play:'<path d="M6 3.5v17L20 12z" fill="currentColor" stroke-width="1"/>',
  sun:'<circle cx="12" cy="12" r="4.6" fill="currentColor" stroke="none"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2"/>',
  moon:'<path d="M20 14a8.7 8.7 0 0 1-10-11A9.2 9.2 0 1 0 20 14z"/>',
  chat:'<path d="M15 5H3v9h2v3.8L10 14h6V5zM19 8h2v9h-2v3l-4-3h-4" stroke-width="1.5"/>',
  diagonal:'<path d="M5 19 19 5M6 5h13v13"/>',
}
export const icon = (id, size=24) => `<svg class="icon-${id}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`
export const brand = `<a class="brand inline-flex items-center" aria-label="Kwaku Woods Photography home" href="/">
  <img src="/kwaku-woods.svg" width="289" height="54" alt="Kwaku Woods Photography"></a>`

const navLinks = [['Home','/'], ['About','/about/'], ['Portfolio','/portfolio/'], ['Contact','/contact/'], ['Book Now','/book-now/']]
function nav(path, mobile) {
  return navLinks.map(([label,href])=>{
    const current=path===href
    const portfolio=label==='Portfolio'
    const active=portfolio && path.endsWith('-portfolio/')
    const id=(mobile?'mobile':'desktop')+'-galleries'
    return `<li class="relative flex items-center ${portfolio?'submenu-parent':''}">
      <a href="${href}" class="${label==='Book Now'?'book-link':'nav-link'} ${active?'active':''}" ${current?'aria-current="page"':''}>${label}</a>
      ${portfolio?`<button class="fold grid place-items-center" aria-label="Portfolio categories" aria-expanded="false" aria-controls="${id}"><span></span></button>
      <ul class="submenu" id="${id}" hidden>${galleries.map(g=>`<li><a href="${g.href}" ${path===g.href?'aria-current="page"':''}>${g.name}</a></li>`).join('')}</ul>`:''}
    </li>`
  }).join('')
}
export function header(path) {
  return `<a href="#content" class="skip">Skip to content</a>
    <header id="header"><div class="shell flex items-center justify-between">
      ${brand}<nav class="desktop" aria-label="Main navigation"><ul class="flex items-center">${nav(path,false)}</ul></nav>
      ${features(path)}
      <button id="open-menu" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${icon('menu')}</button>
    </div></header>
    <dialog id="drawer" aria-label="Mobile menu"><div class="flex items-center justify-between">${brand}<button class="close-dialog" aria-label="Close menu">${icon('close')}</button></div>
      <nav aria-label="Mobile navigation"><ul>${nav(path,true)}</ul></nav>
    </dialog>`
}

export const external = 'target="_blank" rel="noopener noreferrer"'
export const whatsapp = `https://wa.me/${studio.number}`
export const phone = `<a href="tel:+${studio.number}">${studio.phone}</a>`
export const email = `<a href="mailto:${studio.email}">${studio.email}</a>`
export const address = `<a href="${studio.map}" ${external}>${studio.address}</a>`
export const instagram = `<a href="${studio.instagram}" ${external}>@kwaku.woodsphotography</a>`
function features(path) {
  const gallery = galleries.find(g=>g.href===path)
  const draft = gallery?.service === 'Wedding'
    ? 'Hello Kwaku, I’ve been looking through your wedding and engagement gallery. Could you share your coverage options and rates?'
    : chatMessage(gallery?.name)
  return `<button id="theme" class="grid place-items-center" aria-label="Switch to dark mode" aria-pressed="false">${icon('sun',30)}${icon('moon',28)}</button>
  <aside id="chat"><div id="chat-card" role="dialog" aria-label="Contact Kwaku Woods Photography" hidden>
    <div class="flex items-center justify-between"><strong>WhatsApp</strong><button aria-label="Close chat">${icon('close',20)}</button></div>
    <p>Welcome to Kwaku Woods Photography. How can we help with your shoot?</p>
    <a href="${whatsapp}?text=${encodeURIComponent(draft)}" ${external}>Open Chat</a></div>
    <button id="chat-button" class="grid place-items-center" aria-controls="chat-card" aria-label="Open WhatsApp chat" aria-expanded="false">${icon('chat',38)}</button>
  </aside>`
}

export const footer = `<footer><div class="shell grid gap-10 md:grid-cols-2 lg:grid-cols-4">
    <section><h2>Contact Information</h2>${phone}${email}${address}</section>
    <section><h2>Portfolio</h2>${galleries.map(g => `<a href="${g.href}">${g.name}</a>`).join('')}</section>
    <section><h2>Studio</h2><a href="/about/">About Us</a><a href="/#faq">FAQs</a><a href="/contact/">Contact Us</a><a href="/book-now/">Book Now</a></section>
    <section><h2>Follow Us</h2><a href="${studio.instagram}" ${external}>${icon('instagram',18)} Instagram</a><a href="${whatsapp}" ${external}>WhatsApp</a></section>
  </div>
  <div class="copyright text-center">
    <span>© <span id="year">${new Date().getFullYear()}</span> Kwaku Woods Photography</span>
    <span>Developed by <a href="https://iamwillz.vercel.app/" ${external}>iamwillz</a></span>
  </div>
</footer>`
