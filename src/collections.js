import { portraits, birthdays, graduations, weddings, cultural } from './photographs.js'

export const studio = {
  name: "Kwaku Woods Photography",
  phone: "055 014 4528",
  number: "233550144528",
  email: "nhyirakwaku582@gmail.com",
  instagram: "https://www.instagram.com/kwaku.woodsphotography/",
  address: "Tafo Nhyiaeso Homeopatic Clinic, Kumasi, Ghana",
  map: "https://www.google.com/maps/search/?api=1&query=Kwaku+Woods+Photography+Tafo+Nhyiaeso+Homeopatic+Clinic+Kumasi+Ghana",
}

export const slides = [
  {
    photo: 'portrait/193', heading: 'Portraits That<br>Feel Like You',
    line: 'Portrait and event photography in Kumasi, Ghana.',
    link: '/portrait-portfolio/', service: 'Portrait',
  },
  {
    photo: 'birthday/13', heading: 'Your Birthday,<br>Your Style',
    line: 'Bring your favourite outfit to the studio for a birthday portrait.',
    link: '/birthday-portfolio/', service: 'Birthday',
  },
  {
    photo: 'wedding/393', heading: 'Weddings &amp;<br>Engagements',
    line: 'From your engagement portraits to your first dance together.',
    link: '/wedding-portfolio/', service: 'Wedding',
  },
  {
    photo: 'graduation/242', heading: 'Graduation<br>Portraits',
    line: 'Celebrate your graduation in the studio or on campus.',
    link: '/graduation-portfolio/', service: 'Graduation',
  },
  {
    photo: 'cultural/433', heading: 'Cultural<br>Portraits',
    line: 'Bring the cloth, beads and colours that tell your family’s story.',
    link: '/cultural-portfolio/', service: 'Cultural',
  },
]

// Keep existing #photo-N links tied to the original studio sittings.
function series(folder, photos) {
  return photos.map(([num, alt], i) => ({
    file: folder + '-' + String(num).padStart(2, '0'), alt, shareId: 'photo-' + (i + 1),
  }))
}

const portraitSeries = series('portrait', [
  [14, 'Over-the-shoulder portrait with sculpted braids and gold earrings'],
  [3, 'A seated portrait in sunglasses beside a studio light'],
  [16, 'Black tailoring against a warm brown backdrop'],
  [12, 'A seated portrait framed by a pool of amber light'],
  [8, 'A close-up adjusting black sunglasses'],
  [1, 'Looking back over a black blazer'],
  [11, 'Wide view of a portrait sitting and the studio set'],
  [7, 'Leaning into the light in a black suit'],
  [5, 'Profile in warm side lighting'],
  [19, 'Close portrait with one hand on the hip'],
  [15, 'Studio portrait with dark glasses against a deep brown background'],
  [9, 'Front-facing portrait with hands behind the back'],
  [4, 'Seated in a black suit, hand on the lapel'],
  [17, 'Full-length portrait on the studio floor'],
  [2, 'Side profile showing the braided hairstyle and floral earring'],
  [10, 'A smile in mirrored sunglasses'],
  [20, 'Sunglasses catching the studio light'],
  [6, 'Full-length portrait leaning back in a tailored jacket'],
  [13, 'A seated pose viewed from above'],
  [18, 'A tilted pose in dark shades']
])
const birthdaySeries = series('birthday', [
  [1, 'Birthday portrait in a patterned shirt with a hand under the chin'],
  [2, 'Leaning on a wooden chair in a printed shirt'],
  [3, 'Seated birthday portrait against warm canvas'],
  [4, 'Full-length birthday portrait in black trousers and a patterned shirt']
])

export const galleries = [
  { name: 'Portrait', cover: 'portrait/376', href: '/portrait-portfolio/', photos: portraits, series: portraitSeries },
  { name: 'Birthday', cover: 'birthday/253', href: '/birthday-portfolio/', photos: birthdays, series: birthdaySeries },
  { name: 'Wedding &amp; Engagement', cover: 'wedding/295', href: '/wedding-portfolio/', photos: weddings, service: 'Wedding' },
  { name: 'Graduation', cover: 'graduation/261', href: '/graduation-portfolio/', photos: graduations },
  { name: 'Cultural', cover: 'cultural/429', href: '/cultural-portfolio/', photos: cultural },
  { name: 'Video', cover: 'films/emmanuel-and-beverly', href: '/video-portfolio/' },
]

export const films = [
  { id:'in-the-studio', title:'In the Studio', duration:'0:27' },
  { id:'emmanuel-and-beverly', title:'Emmanuel &amp; Beverly', duration:'0:28' },
  { id:'man-in-motion', title:'Man in Motion', duration:'0:28' },
  { id:'bridal-campaign', title:'Bridal Campaign', duration:'1:00' },
  { id:'graduation', title:'Graduation', duration:'0:32' },
  { id:'work-of-art', title:'Work of Art', duration:'1:00' },
  { id:'wedding', title:'Wedding Film 1', duration:'1:00' },
  { id:'bridal-moment', title:'Bridal Moment', duration:'0:40' },
  { id:'wedding-2', title:'Wedding Film 2', duration:'0:39' },
]

export const homeFilms = ['graduation', 'wedding', 'man-in-motion'].map(id=>films.find(f=>f.id===id))


