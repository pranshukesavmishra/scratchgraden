// Scratch Academy polish, part 2: moving pictures for every block, the recorded voice, soft counters.
import { Demo, demoCode, demoStart, SCENE_OF } from '../app/demo.js'
import { draw } from '../app/blocks.js'
import { say, hush, unlock, setVoice } from '../app/ui.js'

const P = window.GN_PLATFORM, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
setVoice(true)
window.GNP.hush = hush
window.GNP.read = (parts, done) => { unlock(); say(parts).then(done) }

/* ---- each block and each example runs in a small scene ---- */
const running = new Map() // card -> demo; only cards on screen are running
const see = new IntersectionObserver((list) => list.forEach((e) => (e.isIntersecting ? start(e.target) : stop(e.target))), { rootMargin: '60px 0px' })
function start(card) {
  if (running.has(card) || !card.isConnected) return
  const { code, scene } = card.gn, stage = card.querySelector('.demo-stage'), blocks = card.querySelector('.gp-blocks')
  try {
    const d = new Demo(blocks, stage, code, { start: demoStart(code), scene, onState: (on) => stage.classList.toggle('paused', !on) })
    running.set(card, d)
    const tap = document.createElement('button')
    tap.type = 'button'; tap.className = 'demo-tap'; tap.setAttribute('aria-label', 'Play or pause'); tap.onclick = (e) => { e.preventDefault(); d.playing ? d.stop() : d.play() }
    stage.append(tap); calm ? stage.classList.add('paused') : d.play()
  } catch (e) { console.warn('demo', code, e); card.querySelector('.gp-view')?.remove() }
}
function stop(card) { const d = running.get(card); if (d) { d.destroy(); running.delete(card) } if (!card.isConnected) see.unobserve(card) }

function dress(card) {
  if (card.gn) return
  const key = card.dataset.demo, b = key && P.blocks[key]
  card.gn = { code: b ? demoCode(key, b.example) : card.dataset.code, scene: SCENE_OF[b ? b.category : card.dataset.cat] }
  const old = card.querySelector('.sb-stack'), view = document.createElement('div')
  view.className = 'gp-view'; view.innerHTML = '<div class="demo-stage"></div><div class="gp-blocks"></div>'
  if (old) old.replaceWith(view); else card.append(view)
  if (b) {
    const talk = document.createElement('button')
    talk.type = 'button'; talk.className = 'gp-say'; talk.title = 'Listen'; talk.setAttribute('aria-label', 'Listen'); talk.innerHTML = window.GNP.ui('sound')
    talk.onclick = () => { const on = talk.classList.contains('on'); document.querySelectorAll('.gp-say.on').forEach((x) => x.classList.remove('on')); hush(); if (on) return; unlock(); talk.classList.add('on'); say(b.what, b.tip).then(() => talk.classList.remove('on')) }
    card.querySelector('.bcard-top')?.append(talk)
  }
  see.observe(card)
}

/* ---- numbers count up once ---- */
function count(e) {
  if (e.gn || calm) return
  e.gn = 1
  const m = /^(\d+)(\D.*)?$/.exec(e.textContent.trim()); if (!m || m[1] === '0' || e.children.length) return
  const to = Number(m[1]), t0 = performance.now(), f = (t) => { const k = Math.min(1, (t - t0) / 900); e.textContent = Math.round(to * (1 - (1 - k) ** 3)) + (m[2] ?? ''); if (k < 1) requestAnimationFrame(f) }
  requestAnimationFrame(f)
}

function look() {
  for (const c of running.keys()) if (!c.isConnected) stop(c)
  document.querySelectorAll('[data-demo], [data-code]').forEach(dress)
  document.querySelectorAll('[data-blocks]').forEach((e) => { if (!e.gn) { e.gn = 1; const s = draw(e.dataset.blocks); s.setAttribute('width', s.dataset.w * 0.8); s.removeAttribute('height'); e.append(s) } })
  document.querySelectorAll('.tile-n, .rep-num b').forEach(count)
}
let soon = 0
new MutationObserver((l) => { if (!soon && l.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && !n.closest?.('.demo-stage, .gp-blocks, #boot')))) soon = requestAnimationFrame(() => { soon = 0; look() }) }).observe(document.body, { childList: true, subtree: true })
look()
document.body.classList.add('fresh'); setTimeout(() => document.body.classList.remove('fresh'), 1500)
