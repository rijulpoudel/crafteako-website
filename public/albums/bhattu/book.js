import { mediaSizes } from './media.js'
import { rolls, cues } from './roll.js'
import { shareAlbum } from '../../album-share.js'

const one = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const gallery = one('#gallery')
const viewer = one('#viewer')
const stage = one('#stage')
const roll = one('#roll')
const contents = one('#contents')
const albumUrl = one('link[rel="canonical"]').href
all('.album-share').forEach(button => {
  button.onclick = () => shareAlbum('For Bhattu, from all of us', albumUrl)
})
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const catalog = new Map()
const pad = n => String(n).padStart(2, '0')
const duration = seconds => Math.floor(seconds / 60) + ':' + pad(Math.round(seconds) % 60)
const template = (tag, cls, text) => {
  const el = document.createElement(tag)
  if (cls) el.className = cls
  if (text) el.textContent = text
  return el
}

rolls.forEach(([, entries], section) => {
  entries.forEach(([id, alt, tag]) => {
    const [width, height, length] = mediaSizes[id]
    const friends = tag === 'friends' || [0,3,5,6].includes(section)
    catalog.set(id, {id, alt, width, height, length, friends, section, portrait:tag === 'portrait'})
  })
})
const items = [...catalog.values()]
const alternate = new Map([
  ['c9736','p007'], ['c9787e','p038'], ['c9815','p048'], ['c9895','p003'],
  ...all('[data-back]').map(button => [button.dataset.item, button.dataset.back])
])
const angle = one('#angle')
let secondView = false
const filters = {
  all: () => true,
  portraits: item => item.portrait,
  friends: item => item.friends,
  camera: item => item.id[0] === 'c',
  pocket: item => item.id[0] === 'p',
  films: item => !!item.length
}

const root = '/albums/bhattu/'

function mediaButton(button, id) {
  const {width,height,alt,length} = catalog.get(id)
  const image = new Image(width,height)
  image.alt = alt
  image.decoding = 'async'
  if (button.hasAttribute('data-cover')) image.fetchPriority = 'high'
  else image.loading = 'lazy'
  image.src = root + 'previews/' + id + '.jpg'
  button.dataset.item = id
  button.style.setProperty('--ratio',width/height)
  button.setAttribute('aria-label',(length ? 'Play video · ' : 'Open photo · ') + alt)
  button.replaceChildren(image)
  if (length) {
    button.classList.add('movie')
    button.append(template('span','play',duration(length)))
  }
  return button
}
all('[data-item]').forEach(btn => mediaButton(btn,btn.dataset.item))

// The picture and its flip control are separate so both angles always open full frame.
all('.flip').forEach(control => {
  const print = control.closest('figure')
  const photo = print.querySelector('[data-back]')
  const front = photo.dataset.item
  const back = photo.dataset.back
  function label(turned) {
    control.setAttribute('aria-pressed',String(turned))
    control.querySelector('span').textContent = turned ? 'Turn back' : 'Turn over'
  }
  label(false)
  control.addEventListener('click', () => {
    const turned = print.classList.toggle('turned')
    const id = turned ? back : front
    label(turned)
    if (!reduce.matches) print.animate(
      [{transform:'perspective(700px) rotateY(-83deg)'},{transform:'perspective(700px) rotateY(0) rotate(var(--tilt))'}],
      {duration:350,easing:'ease-out'})
    mediaButton(photo,id)
  })
})

function showRoll(filter) {
  const chosen = items.filter(filters[filter])
  const page = document.createDocumentFragment()
  rolls.forEach(([title],section) => {
    const list = chosen.filter(item => item.section === section)
    if (!list.length) return
    const block = template('section')
    const batch = template('div','batch')
    block.append(template('h3','',title),batch)
    list.forEach(item => batch.append(mediaButton(template('button'),item.id)))
    page.append(block)
  })
  all('[data-filter]').forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.filter === filter)))
  roll.replaceChildren(page)
  gallery.dataset.filter = filter
  if (!gallery.open) gallery.showModal()
  gallery.scrollTop = 0
}
all('[data-gallery]').forEach(btn => btn.onclick = () => showRoll(btn.dataset.gallery))
all('[data-filter]').forEach(btn => btn.onclick = () => showRoll(btn.dataset.filter))
all('.dismiss').forEach(btn => btn.onclick = () => btn.closest('dialog').close())

let current = []
let index = 0
let trackURL
let startPoint
function release() {
  const video = stage.querySelector('video')
  if (video) {
    video.onerror = null
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
  if (trackURL) {
    URL.revokeObjectURL(trackURL)
    trackURL = null
  }
  const image = stage.querySelector('img')
  if (image) image.onerror = null
  stage.replaceChildren()
  stage.classList.remove('zoomed')
  startPoint = null
}
function vttTime(seconds) {
  return '00:' + pad(Math.floor(seconds/60)) + ':' + (seconds%60).toFixed(3).padStart(6,'0')
}
function player(item,path) {
  const video = template('video')
  video.controls = true
  video.playsInline = true
  video.poster = root + 'previews/' + item.id + '.jpg'
  video.setAttribute('aria-label',item.alt)
  const track = template('track')
  track.kind = 'captions'
  track.label = 'English'
  track.srclang = 'en'
  track.default = true
  const lines = cues[item.id].map(([a,b,line]) => vttTime(a) + ' --> ' + vttTime(b) + '\n' + line)
  trackURL = URL.createObjectURL(new Blob(['WEBVTT\n\n'+lines.join('\n\n')+'\n\n'], {type:'text/vtt'}))
  track.src = trackURL
  video.append(track)
  video.src = path
  return video
}
function toggleZoom(event){
  const img = event.currentTarget
  const fit = Math.min(img.clientWidth/img.naturalWidth, img.clientHeight/img.naturalHeight)
  const fraction = (offset, size, actual) => .5 + (offset - size/2)/(fit*actual)
  const x = fraction(event.offsetX,img.clientWidth,img.naturalWidth)
  const y = fraction(event.offsetY,img.clientHeight,img.naturalHeight)
  if (!stage.classList.toggle('zoomed')) return
  stage.scrollTo(img.clientWidth * x - stage.clientWidth/2, img.clientHeight * y - stage.clientHeight/2)
}
function display(next, play = false, otherSide = false) {
  release()
  index = (next + current.length) % current.length
  const front = current[index]
  const back = alternate.get(front.id)
  secondView = otherSide && !!back
  const item = secondView ? catalog.get(back) : front
  angle.hidden = !back
  angle.querySelector('span').textContent = secondView ? 'Back to photo' : 'Behind the shot'
  const file = item.length ? 'films/'+item.id+'.mp4' : 'photos/'+item.id+'.jpg'
  const save = one('#save')
  const url = root + file
  save.href = url
  save.download = 'Bhattu-'+file.split('/')[1]
  one('#counter').textContent = (index+1) + ' / ' + current.length
  one('#caption').textContent = item.alt
  if (!viewer.open) viewer.showModal()
  function retry() {
    const button = template('button','pill','Couldn’t load this file. Try again')
    button.onclick = () => display(index,play,secondView)
    stage.replaceChildren(button)
  }
  if (item.length) {
    const video = player(item,url)
    video.onerror = retry
    stage.append(video)
    if (play) video.play().catch(()=>{}) // The native play control is always available.
  } else {
    const image = new Image()
    image.onerror = retry
    image.alt = item.alt
    image.src = url
    image.onclick = toggleZoom
    image.draggable = false
    image.title = 'Click to zoom'
    stage.append(image)
  }
}
angle.onclick = () => display(index,false,!secondView)
document.addEventListener('click', event => {
  if (!contents.contains(event.target)) contents.open = false
  const button = event.target.closest('[data-item]')
  if (!button) return
  current = gallery.open ? items.filter(filters[gallery.dataset.filter]) : items
  display(current.findIndex(item => item.id === button.dataset.item),true)
})
// Old share links redirect here. Leave only the public URL in the address bar.
if (/^#[A-Za-z0-9_-]{43}$/.test(location.hash)) {
  history.replaceState(null, '', location.pathname + location.search)
}
const shared = new URLSearchParams(location.search).get('frame')
if (catalog.has(shared)) {
  current = items
  display(items.findIndex(item => item.id === shared))
}
viewer.addEventListener('close', () => {
  release()
  if (shared) history.replaceState(null, '', location.pathname + location.hash)
})
one('#viewer .prev').onclick = () => display(index-1)
one('#viewer .next').onclick = () => display(index+1)
document.addEventListener('keydown', event => {
  if (event.target.closest('.album-share-dialog')) return
  if (event.key === 'Escape' && contents.open) {
    contents.open = false
    contents.querySelector('summary').focus()
  }
  if (!viewer.open || event.target.tagName === 'VIDEO') return
  if (['ArrowRight','ArrowLeft'].includes(event.key)) {
    event.preventDefault()
    display(index + (event.key === 'ArrowRight' ? 1 : -1))
  }
})
stage.addEventListener('touchstart', e => {
  startPoint = !stage.classList.contains('zoomed') && e.touches.length===1 && e.target.tagName==='IMG'
    ? e.touches[0] : null
}, {passive:true})
stage.addEventListener('touchend', e => {
  if (!startPoint) return
  const dx = e.changedTouches[0].clientX - startPoint.clientX
  const dy = e.changedTouches[0].clientY - startPoint.clientY
  if (Math.abs(dx)>52 && Math.abs(dx)>Math.abs(dy)*1.5) display(index + (dx<0 ? 1 : -1))
  startPoint = null
}, {passive:true})

const strip = one('.strip')
const prev = one('.strip-nav .prev')
const next = one('.strip-nav .next')
function scrollStrip(direction) {
  strip.scrollBy({left:direction*strip.clientWidth*.78,behavior:reduce.matches?'instant':'smooth'})
}
function bounds() {
  prev.disabled = strip.scrollLeft <= 1
  next.disabled = strip.scrollLeft + strip.clientWidth + 2 >= strip.scrollWidth
}
prev.onclick = () => scrollStrip(-1)
next.onclick = () => scrollStrip(1)
strip.addEventListener('scroll',bounds,{passive:true})
new ResizeObserver(bounds).observe(strip)
bounds()

const hold = one('#hold')
hold.onclick = () => {
  const oops = one('#bowl').classList.toggle('oops')
  one('#spill').hidden = !oops
  hold.setAttribute('aria-expanded',String(oops))
  hold.textContent = oops ? 'Put it back' : 'Hold the bowl'
}
const bus = one('#bus')
function sunday() {
  one('.ticket').classList.add('missed')
  one('#sunday').hidden = false
  bus.setAttribute('aria-expanded','true')
  bus.textContent = 'One more day ↓'
}
bus.onclick = () => {
  if (!one('#sunday').hidden) return one('#sunday').scrollIntoView()
  sunday()
  if (one('#sunday').getBoundingClientRect().top > innerHeight*.75) {
    one('.ticket').scrollIntoView({block:'start'})
  } else if (one('#sunday').getBoundingClientRect().top < 0) {
    one('#sunday').scrollIntoView()
  }
}
if (location.hash === '#sunday') sunday()
contents.querySelector('.menu').addEventListener('click', () => {contents.open=false})
function progress() {
  one('#progress').style.transform = 'scaleX('+ Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight))) +')'
}
window.addEventListener('scroll',progress,{passive:true})
window.addEventListener('resize',progress)
progress()
