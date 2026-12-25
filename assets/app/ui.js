// Small helpers: elements, icons, pages, theme, voice, dialogs.
import { spoken, PHRASES, us } from './words.js'
import { ICONS } from './icons.js'
export { us }
export const h = (tag, props, ...kids) => {
  const [name, ...cls] = tag.split('.'), e = document.createElement(name || 'div')
  if (cls.length) e.className = cls.join(' ')
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v)
    else if (k === 'html') e.innerHTML = v
    else if (k === 'class') e.className += ' ' + v
    else if (k === 'style' && typeof v === 'object') for (const [a, b] of Object.entries(v)) e.style.setProperty(a, b)
    else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v
    else e.setAttribute(k, v === true ? '' : v)
  }
  e.append(...kids.flat(9).filter((x) => x !== null && x !== undefined && x !== false))
  return e
}
export const icon = (name, size = 24) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 256 256'); s.setAttribute('width', size); s.setAttribute('height', size); s.setAttribute('class', 'ic ic-' + name); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<path d="${ICONS[name]}"/>`; return s }
export const STRAND = { Basics: 'shapes', Motion: 'run', Looks: 'palette', Sound: 'sound', Events: 'bolt', Control: 'loop', Sensing: 'eye', Operators: 'calc', Variables: 'box', MyBlocks: 'puzzles', Pen: 'pen', Music: 'note', Design: 'design' }

/* The mark: two blocks snap together into an S, under a graduation cap. */
export const logo = (big) => h('span.logo', { class: big ? 'big' : '', html: `
<svg class="mark" viewBox="0 0 72 76" width="44" height="46" aria-hidden="true"><defs>
<linearGradient id="la" x1="8" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse"><stop stop-color="#FFC531"/><stop offset=".55" stop-color="#FF7A2B"/><stop offset="1" stop-color="#F4427C"/></linearGradient>
<linearGradient id="lb" x1="24" y1="40" x2="58" y2="76" gradientUnits="userSpaceOnUse"><stop stop-color="#A77BFF"/><stop offset=".6" stop-color="#6D5BFF"/><stop offset="1" stop-color="#25C4F5"/></linearGradient>
<linearGradient id="lc" x1="6" y1="2" x2="66" y2="30" gradientUnits="userSpaceOnUse"><stop stop-color="#C9A8FF"/><stop offset="1" stop-color="#7B4BEA"/></linearGradient></defs>
<g class="b1"><path d="M22 20H50a4 4 0 0 1 4 4v6a3 3 0 0 1-3 3H28.500a3.500 3.500 0 0 0 0 7H31v3.200c0 1 .8 1.600 1.700 1.300a4.600 4.600 0 1 1 0 6.200c-.9-.4-1.700.2-1.700 1.200V54h-5A17 17 0 0 1 22 20z" fill="url(#la)"/></g>
<g class="b2"><path d="M34 54v-1c4 2.800 10-.2 10-5.200S38.200 40.500 34 42.600V40h12a17 17 0 0 1 4 34H16a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4h27.500a3.500 3.500 0 0 0 0-7z" fill="url(#lb)"/></g>
<g class="b0"><path d="M33.600 1.500a6 6 0 0 1 4.800 0L67 13.300a3 3 0 0 1 0 5.500L38.400 30.600a6 6 0 0 1-4.800 0L5 18.800a3 3 0 0 1 0-5.500z" fill="url(#lc)" stroke="var(--page)" stroke-width="3" paint-order="stroke"/></g>
<g class="tas"><path d="M36 16l27.500 5v14" fill="none" stroke="#FFC531" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M63.500 34l-4 11h8z" fill="#FFC531" stroke="#FFC531" stroke-width="2" stroke-linejoin="round"/></g></svg>
<span class="word"><span>Scratch</span><b>Academy</b></span>` })

/* ---- Pages ---- */
export const framed = (() => { try { return window.self !== window.top } catch { return true } })()
let path = (!framed && location.hash.replace(/^#/, '')) || '/'
let onRoute = () => {}
const trail = []
export const route = () => path
export function go(p, replace = false) { if (p === path) return; if (!replace) trail.push(path); path = p; if (!framed) replace ? history.replaceState(null, '', '#' + p) : history.pushState(null, '', '#' + p); onRoute() }
export const goBack = (fallback = '/') => { const p = trail.pop(); path = p ?? fallback; if (!framed) history.replaceState(null, '', '#' + path); onRoute() }
export const routing = (f) => { onRoute = f; window.addEventListener('hashchange', () => { const p = location.hash.replace(/^#/, '') || '/'; if (p !== path) { path = p; f() } }); window.addEventListener('popstate', () => { const p = location.hash.replace(/^#/, '') || '/'; if (p !== path) { path = p; f() } }) }

/* ---- Kept on this device ---- */
export const keep = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private window */ } } }
export const isLight = () => document.documentElement.dataset.theme === 'light'
export function setTheme(t) { document.documentElement.dataset.theme = t; keep.set('sa_theme', t); document.dispatchEvent(new Event('theme')) }

/* ---- Voice: recorded, natural, American ---- */
const vbase = new URL('../voice/', import.meta.url).href
let vindex = null, ctx = null, src = null, turn = 0
const vpacks = new Map()
export const voiceOn = () => keep.get('sa_voice', true)
export const setVoice = (v) => { keep.set('sa_voice', v); if (!v) hush() }
export const unlock = () => { try { ctx ??= new (window.AudioContext ?? window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume() } catch { /* no sound */ } }
const clips = () => (vindex ??= fetch(vbase + 'index.json').then((r) => { if (!r.ok) throw 0; return r.json() }).then((l) => new Map(l.map((r) => [r.text, r]))).catch((e) => { setTimeout(() => { vindex = null }, 30000); throw e }))
async function clip(text) {
  const c = (await clips()).get(spoken(text)); if (!c) return null
  if (!vpacks.has(c.pack)) { const p = fetch(vbase + c.pack + '.mp3').then((r) => r.arrayBuffer()); vpacks.set(c.pack, p); p.catch(() => vpacks.delete(c.pack)) }
  return ctx.decodeAudioData((await vpacks.get(c.pack)).slice(c.at, c.at + c.size))
}
export function hush() { turn++; if (src) { src.onended = null; try { src.stop() } catch { /* over */ } src = null } }
export async function say(...texts) { // one after the other; resolves when finished
  hush(); const mine = turn
  if (!voiceOn() || !ctx) return
  for (const t of texts.flat().filter(Boolean)) {
    const buf = await clip(t).catch(() => null)
    if (mine !== turn) return
    if (!buf) continue
    await new Promise((r) => { src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination); src.onended = r; src.start() })
    if (mine !== turn) return
    await new Promise((r) => setTimeout(r, 220))
    if (mine !== turn) return
  }
}
export const phrase = (k) => { const p = PHRASES[k]; return Array.isArray(p) ? p[Math.floor(Math.random() * p.length)] : p }

/* ---- Pieces ---- */
export const btn = (label, ic, onclick, cls = '') => h('button', { type: 'button', class: 'btn ' + cls, onclick }, ic && !/after/.test(cls) && icon(ic, 21), label && h('span', {}, label), ic && /after/.test(cls) && icon(ic, 21))
export const ib = (label, ic, onclick, cls = '', size = 24) => h('button', { type: 'button', class: 'ib ' + cls, 'aria-label': label, title: label, onclick }, icon(ic, size))
export const ring = (value, size, stroke, inner) => { const r = 50 - stroke / 2; return h('div.ring', { style: { width: size + 'px', height: size + 'px' } }, h('div.ring-svg', { html: `<svg viewBox="0 0 100 100"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FFC83D"/><stop offset=".5" stop-color="#F472B6"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--faint)" stroke-width="${stroke}"/>${value > 0 ? `<circle class="arc" pathLength="100" cx="50" cy="50" r="${r}" fill="none" stroke="url(#rg)" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${Math.max(0.01, value * 100)} 100" transform="rotate(-90 50 50)"/>` : ''}</svg>` }), h('div.ring-in', {}, inner)) }
export function count(e, to, ms = 900) { const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / ms); e.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1 && e.isConnected !== false) requestAnimationFrame(f) }; if (matchMedia('(prefers-reduced-motion: reduce)').matches) e.textContent = to; else requestAnimationFrame(f); return e }
// Bold and `code` marks of the course text.
export const rich = (t) => { const e = h('span'); us(t).split(/(\*\*.+?\*\*|`[^`]+`)/).forEach((p) => e.append(p.startsWith('**') ? h('b', {}, p.slice(2, -2)) : p.startsWith('`') ? h('code', {}, p.slice(1, -1)) : p)); return e }
export function sheet(title, body, cls = '') { // a dialog; returns { close, el }
  const el = h('dialog.sheet', { class: cls }, h('header', {}, h('h2', {}, title), ib('Close', 'x', () => close())), body)
  const close = () => { el.classList.add('out'); setTimeout(() => { el.close(); el.remove() }, 160) }
  el.addEventListener('cancel', (e) => { e.preventDefault(); close() }); el.addEventListener('click', (e) => { if (e.target === el) close() })
  document.body.append(el); el.showModal(); return { close, el }
}
export function ask({ title, value = '', inputs, yes, only, place = '', digits }) { // name something, or yes/no
  return new Promise((done) => {
    let out = null, n = 0
    const field = !yes && !only && h('input.field', { value, placeholder: place, maxlength: 40, type: digits ? 'password' : 'text', inputmode: digits ? 'numeric' : null, autocomplete: 'off', 'aria-label': title })
    const counts = inputs && h('div.pick', {}, h('span', {}, 'Inputs'), [0, 1, 2].map((i) => h('button', { type: 'button', class: i === 0 ? 'on' : '', onclick: (e) => { n = i; [...e.target.parentNode.children].forEach((c) => c.classList.toggle('on', c === e.target)) } }, String(i))))
    const s = sheet(title, h('form', { method: 'dialog', onsubmit: (e) => { e.preventDefault(); out = field ? (field.value.trim() ? (inputs ? { name: field.value.trim(), inputs: n } : field.value.trim()) : null) : true; s.close() } }, field, counts, h('div.row.end', {}, !only && btn(yes ? 'No' : 'Cancel', null, () => s.close(), 'quiet'), h('button.btn.main', {}, yes ? 'Yes' : only ? 'OK' : 'Save'))), 'small')
    s.el.addEventListener('close', () => done(out)); if (field) { field.focus(); field.select() }
  })
}
export function toast(t, ic) { document.querySelector('.toast')?.remove(); const e = h('div.toast', { role: 'status' }, ic && icon(ic, 26), t); document.body.append(e); setTimeout(() => e.remove(), 2600) }
export function confetti(host = document.body) { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c = h('div.confetti', { 'aria-hidden': 'true' }); for (let i = 0; i < 70; i++) c.append(h('i', { style: { left: Math.random() * 100 + '%', background: ['#FFC83D', '#F472B6', '#38BDF8', '#34D399', '#A78BFA'][i % 5], 'animation-delay': Math.random() * 0.5 + 's', '--dx': (Math.random() * 200 - 100) + 'px', '--r': Math.random() * 900 + 'deg' } })); host.append(c); setTimeout(() => c.remove(), 3600) }
