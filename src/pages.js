import { studio, slides, galleries, films, homeFilms } from './collections.js'
import { photographer } from './photographs.js'
import { header, footer, icon, instagram, address, phone, whatsapp, external } from './shared.js'

const action = (href, label, style='solid') => `<a href="${href}" class="action ${style}">${label}${icon('diagonal',16)}</a>`
const hero = `<section class="hero relative overflow-hidden" tabindex="0" aria-roledescription="carousel" aria-label="Featured work">
  ${slides.map((s,i)=>`<article class="slide absolute inset-0 overflow-hidden slide-${i}" aria-label="${i+1} of ${slides.length}" ${i?'inert aria-hidden="true"':''}>
    <picture class="hero-visual">
      <source media="(max-width: 480px) and (max-resolution: 1.5dppx)" srcset="/images/previews/${s.photo}.webp">
      <img src="/images/${s.photo}.jpg" alt="" fetchpriority="${i?'low':'high'}">
    </picture>
    <div class="texture absolute inset-0" aria-hidden="true"></div>
    <div class="shell hero-inner relative flex items-center">
      <div class="hero-copy"><h1>${s.heading}</h1><p>${s.line}</p>
        <div class="flex flex-wrap hero-actions">
          ${action('/book-now/?session='+s.service,'Book a Session','white')}
          ${action(s.link,'Explore Portfolio','corners')}
        </div>
      </div>
    </div>
  </article>`).join('')}
  <div class="slide-controls flex items-center" aria-label="Slideshow controls">
    <button data-step="-1" aria-label="Previous slide">${icon('prev',18)}</button>
    <button class="pause" aria-label="Pause slideshow">${icon('pause',17)}${icon('play',16)}</button>
    <button data-step="1" aria-label="Next slide">${icon('next',18)}</button>
  </div>
</section>`

const summary = `<p>Kwaku Woods Photography is a portrait and event studio in Kumasi, Ghana. We photograph birthdays, graduations, engagements, weddings and cultural celebrations.</p>
  <p>Some sessions begin with a carefully chosen outfit. Others begin with a date that matters to you. Bring us your ideas, whether you have a whole mood board or just one favourite photograph.</p>`

const portfolioCards = `<div class="collections grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
  ${galleries.map(g=>`<a class="collection relative block overflow-hidden" href="${g.href}" aria-label="View ${g.name} gallery">
    <img loading="lazy" alt="" src="${g.photos ? '/images/previews/'+g.cover+'.webp' : '/images/'+g.cover+'.jpg'}">
    <div><h3>${g.name}</h3><span class="inline-flex items-center gap-2">View Gallery ${icon('diagonal',14)}</span></div>
  </a>`).join('')}</div>`

const questions = [
  ['How do I request a quote?', 'Use our <a href="/contact/">enquiry form</a> to share your preferred date and location. For portraits, tell us how many people will take part. For events, include the hours of coverage you need and whether you’d like photography, film or both.'],
  ['How do I reserve a date?', 'Complete the <a href="/book-now/">booking form</a>, then review and send your request in WhatsApp. We’ll check availability and reply with the next steps. Your date is reserved once we confirm your booking.'],
  ['Where is the studio?', `Our studio is in <a href="${studio.map}" ${external}>Tafo Nhyiaeso, Kumasi</a>. For directions on the day of your session, call us on ${phone}.`],
  ['Do you travel outside Kumasi?', 'Yes. We travel for portraits, weddings and cultural celebrations. Please include the town and venue in your enquiry so we can discuss travel arrangements and any additional costs before you book.'],
  ['How should I prepare for a portrait session?', 'Choose outfits you feel comfortable in and bring any accessories you’d like to feature. For graduation portraits, remember your cap, gown and hood. If you have a particular look in mind, share a few reference photos with us in advance.'],
  ['What details do you need for wedding coverage?', 'Please share your ceremony and reception venues, the order of events and any family portraits or traditions you’d like us to capture. If your engagement and wedding are on separate dates, include both so we can check availability.'],
  ['When will I receive my photographs or film?', 'Editing time depends on the number of photographs or the length of your film. If you need the finished work by a specific date, please mention it when you enquire so we can confirm the delivery schedule before you book.']
]
const faq = `<section id="faq" class="shell section faq"><div class="text-center"><h2>Frequently Asked <em>Questions</em></h2>
  <p>Need help planning your session? <a href="/contact/">Contact the studio</a>.</p></div>
  <div class="questions">${questions.map(([q,a])=>`<details name="questions"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`

function filmCards(items) {
  return `<div class="films grid grid-cols-1 sm:grid-cols-3">${items.map(f=>`
    <a class="film" href="/films/${f.id}.mp4" data-film="${f.id}" data-title="${f.title}" aria-haspopup="dialog" aria-label="Play ${f.title}">
      <div class="poster"><img src="/images/films/${f.id}.jpg" alt="" loading="lazy"><span>${icon('play',25)}</span></div>
      <div class="film-caption"><strong>${f.title}</strong><small>${f.duration}</small></div>
    </a>`).join('')}</div>`
}

const viewer = `<dialog class="viewer" aria-label="Portfolio viewer">
  <div class="toolbar flex items-center">
    <span class="count grow" aria-live="polite"></span>
    <button data-full aria-label="Toggle fullscreen">${icon('expand',21)}</button>
    <button data-zoom aria-label="Zoom in" aria-pressed="false">${icon('plus',22)}</button>
    <button data-share aria-label="Share photograph">${icon('share',22)}</button>
    <button class="close-dialog" aria-label="Close viewer" autofocus>${icon('close',26)}</button>
  </div>
  <div class="stage"></div><button data-prev aria-label="Previous photograph">${icon('prev',30)}</button>
  <button data-next aria-label="Next photograph">${icon('next',30)}</button>
  <p class="viewer-caption"></p>
</dialog>`

function photoLink(photo, eager = false, lead = false) {
  const full = '/images/' + photo.file + '.jpg'
  return `<a href="${full}" class="${lead?'about-photo':photo.wide?'wide':''}" aria-haspopup="dialog" data-photo="${photo.shareId}">
    <picture>
      ${photo.narrow ? `<source media="(max-width: 480px)" srcset="${photo.narrow}">` : ''}
      <img alt="${photo.alt}" loading="${eager?'eager':'lazy'}" src="${lead ? full : photo.preview || full}">
    </picture>
  </a>`
}

function photoGrid(list, eager = false) {
  return `<div class="photos grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    ${list.map((photo,i)=>photoLink(photo,eager && i<4)).join('')}
  </div>`
}

const galleryPage = ({name, service, photos, series}) => `<section class="shell gallery-page text-center">
  <h1>${name} <em>Portfolio</em></h1>
  ${photoGrid(photos, true)}
  ${series ? `<h2 class="second-heading">Studio <em>Series</em></h2>${photoGrid(series)}` : ''}
  ${action('/book-now/?session='+(service||name),'Book a Session')}
</section>${viewer}`

const home = `${hero}
  <section id="about-us" class="shell section intro text-center"><h2>About <em>Us</em></h2><div>${summary}</div></section>
  <section class="shell section collection-section text-center"><h2>Our <em>Portfolio</em></h2>${portfolioCards}</section>
  <section class="shell section home-films text-center"><h2>In <em>Motion</em></h2>${filmCards(homeFilms)}${action('/video-portfolio/','All Films')}</section>${viewer}
  ${faq}`

const about = `<section class="shell about grid items-center gap-12 lg:grid-cols-2">
  ${photoLink(photographer[0],true,true)}
  <div><h1>About <em>Us</em></h1>${summary}
    <p>Our studio is at ${address}. We also travel for events and location shoots.</p>
    ${action('/contact/','Contact Us')}</div></section>
  <section class="shell section text-center"><h2>Meet <em>Kwaku Woods</em></h2>
  <div class="photos studio-strip grid">${photographer.slice(1).map(photo=>photoLink(photo)).join('')}</div>
  ${action('/portfolio/','Explore Portfolio')}</section>${viewer}`

const portfolio = `<section class="shell gallery-page overview text-center"><h1>Our <em>Portfolio</em></h1>${portfolioCards}</section>
  <section class="shell section text-center"><h2>Featured <em>Films</em></h2>${filmCards(films.slice(0,3))}${action('/video-portfolio/','All Films')}</section>${viewer}`
const videos = `<section class="shell gallery-page text-center"><h1>Video <em>Portfolio</em></h1>
  ${filmCards(films)}
  ${action('/book-now/?session=Video','Book a Session')}
</section>${viewer}`

function contact(booking=false) {
  return `<section class="shell inquiry grid">
    <div><p class="studio-label">Kwaku Woods Photography</p>
    <h1>${booking?'Book a <em>Session</em>':'Get in <em>Touch</em>'}</h1>
    <dl><dt>Call us</dt><dd>${phone}</dd><dt>Visit the studio</dt><dd>${address}</dd><dt>Instagram</dt><dd>${instagram}</dd></dl></div>
    <form action="${whatsapp}" method="get" id="enquiry" class="grid grid-cols-1 sm:grid-cols-2" data-mode="${booking?'booking':'contact'}">
      <label>Your name<input type="text" name="name" autocomplete="name" maxlength="80" placeholder="Full name" required></label>
      <label>Phone number<input type="tel" name="phone" autocomplete="tel" inputmode="tel" maxlength="28" placeholder="Your mobile number" required></label>
      <label class="full">Session type<select required name="session">
        <option disabled selected value="">Select a session</option>${['Portrait','Birthday','Wedding','Engagement','Graduation','Cultural','Event','Video','Other'].map(s=>`<option>${s}</option>`).join('')}
      </select></label>
      ${booking?`<label>Preferred date<input type="date" name="date" required></label>
        <label>Location<input name="location" type="text" maxlength="130" placeholder="Studio or venue" required></label>`:''}
      <label class="full">${booking?'Additional details (optional)':'Message'}<textarea name="message" placeholder="Tell us about your shoot" rows="5" maxlength="900" ${booking?'':'required'}></textarea></label>
      <div class="full"><p class="hint">${booking?'Send your request in WhatsApp. The studio will reply to confirm availability.':'Review your message in WhatsApp before sending it.'}</p>
      <button class="action solid" type="submit">Continue to WhatsApp ${icon('diagonal',16)}</button></div>
      <div class="full result" aria-live="polite" hidden><p>Your message is ready. <a target="_blank" rel="noopener noreferrer">Reopen WhatsApp</a> or <button type="button" id="copy-enquiry">copy the message</button> to send it on Instagram.</p>
      <textarea readonly aria-label="Your enquiry" hidden></textarea></div>
    </form>
  </section>`
}

const pages = {
  '/': ['Kwaku Woods Photography | Kumasi, Ghana', home],
  '/about/': ['About', about],
  '/portfolio/': ['Portfolio', portfolio],
  ...Object.fromEntries(galleries.filter(g=>g.photos).map(g=>[g.href, [g.name+' Portfolio', galleryPage(g)]])),
  '/video-portfolio/': ['Video Portfolio', videos],
  '/contact/': ['Contact', contact()],
  '/book-now/': ['Book Now', contact(true)]
}
function render(template, path) {
  const route='/'+path.replace(/index\.html$/,'').split('/').filter(Boolean).map(s=>s+'/').join('')
  const [title, body] = pages[route] || ['Page not found',`<section class="shell gallery-page text-center"><h1>Page not found</h1>${action('/','Home')}</section>`]
  const cover = galleries.find(g=>g.href===route)?.cover || (route==='/about/' ? photographer[0].file : slides[0].photo)
  const meta=`<title>${route==='/'?title:title+' | '+studio.name}</title>
    <meta name="description" content="Kwaku Woods Photography in Kumasi, Ghana. Explore portraits, birthday sessions, graduations, cultural photography, engagements, weddings and films.">
    <meta property="og:title" content="${route==='/'?title:title+' | '+studio.name}">
    <meta property="og:type" content="website"><meta property="og:image" content="/images/${cover}.jpg">
    <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:studio.name,telephone:'+'+studio.number,address:{'@type':'PostalAddress',streetAddress:'Tafo Nhyiaeso Homeopatic Clinic',addressLocality:'Kumasi',addressCountry:'GH'},sameAs:[studio.instagram]})}</script>`
  return template.replace('<!--site-meta-->',meta).replace('<!--site-body-->',()=>header(route)+'<main id="content">'+body+'</main>'+footer)
}

export { pages, render }

