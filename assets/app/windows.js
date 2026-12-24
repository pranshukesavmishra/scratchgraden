// Windows of the editor: menus, library, variables, make a block, extensions, direction dial.
import { h, icon, btn, ib, sheet, toast } from './ui.js'
import { index, picture } from './library.js'

/* A small menu under a button. items: [text, icon, action, { off, danger, on }] or null for a gap */
let openMenu = null
export function shutMenu() { openMenu?.remove(); openMenu = null }
document.addEventListener('pointerdown', (e) => { if (openMenu && !openMenu.contains(e.target) && !openMenu.from?.contains(e.target)) shutMenu() }, true)
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shutMenu() })
export function menu(at, items, cls = '') { // at: a button, or a pointer event for a right-click menu
  if (openMenu && openMenu.from === at) return shutMenu()
  shutMenu(); const el = h('div.ed-menu', { role: 'menu', class: cls }, items.filter((x) => x !== undefined && x !== false).map((x) => (x === null ? h('hr') : x instanceof Node ? x : h('button', { type: 'button', role: 'menuitem', class: (x[3]?.danger ? 'danger ' : '') + (x[3]?.on ? 'on' : ''), disabled: Boolean(x[3]?.off), onclick: () => { shutMenu(); x[2]() } }, x[1] && icon(x[1], 20), h('span', {}, x[0]), x[3]?.on && icon('check', 16)))))
  document.body.append(el); el.from = at instanceof Node ? at : null; openMenu = el
  const W = innerWidth, H = innerHeight, b = el.getBoundingClientRect(), r = at instanceof Node ? at.getBoundingClientRect() : { left: at.clientX, right: at.clientX, top: at.clientY, bottom: at.clientY }
  let x = r.left, y = r.bottom + 6; if (x + b.width > W - 8) x = Math.max(8, r.right - b.width); if (y + b.height > H - 8) y = Math.max(8, r.top - b.height - 6)
  el.style.left = x + 'px'; el.style.top = y + 'px'; if (at instanceof Node) el.querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); return el
}
/* A window that lets the block editor's own input fields stay on top (a dialog would hide them). */
export function win(title, body, cls = '') {
  const box = h('div.ed-win', { role: 'dialog', 'aria-label': title, class: cls }, h('header', {}, h('h2', {}, title), ib('Close', 'x', () => close())), body), el = h('div.ed-cover', { onpointerdown: (e) => { if (e.target === el) close() } }, box)
  let shut = null; const esc = (e) => { if (e.key === 'Escape') close() }, close = () => { document.removeEventListener('keydown', esc); el.remove(); shut?.() }
  document.addEventListener('keydown', esc); document.body.append(el); return { close, el, onclose: (f) => { shut = f } }
}

/* Name a variable, list or message; for all sprites or only for this one. */
export function askName({ title, message, value = '', scope = false, taken = () => false, ok = 'OK' }) {
  return new Promise((done) => {
    let out = null, all = true
    const field = h('input.field.wide', { value, maxlength: 60, autocomplete: 'off', 'aria-label': message ?? title }), warn = h('p.warn', { role: 'alert' })
    const pick = (v) => h('label.radio', {}, h('input', { type: 'radio', name: 'scope', checked: v === all, onchange: () => { all = v } }), h('i'), v ? 'For all sprites' : 'For this sprite only')
    const s = sheet(title, h('form', { method: 'dialog', onsubmit: (e) => { e.preventDefault(); const name = field.value.trim(); if (!name) return field.focus(); if (name !== value && taken(name, all)) { warn.textContent = 'There is already one with this name.'; return } out = { name, scope: all ? 'global' : 'local' }; s.close() } }, message && h('p.ask-for', {}, message), field, warn, scope && h('div.scope', {}, pick(true), pick(false)), h('div.row.end', {}, btn('Cancel', null, () => s.close(), 'quiet'), h('button.btn.main', {}, ok))), 'small')
    s.el.addEventListener('close', () => done(out)); field.focus(); field.select()
  })
}

/* Make a Block: the real one, with number, yes or no, and label parts. */
export function makeBlock(B, mutation, media, back) {
  return new Promise((done) => {
    let out = null, ws = null, root = null
    const host = h('div.mb-host'), fast = h('input', { type: 'checkbox', onchange: () => root.setWarp(fast.checked) })
    const add = (label, small, ic, f) => h('button.mb-add', { type: 'button', onclick: f }, h('i', { class: ic }, ic === 'num' ? '10' : ic === 'yes' ? '' : 'abc'), h('b', {}, label), h('small', {}, small))
    const w = win('Make a Block', h('div.mb', {}, host, h('div.mb-adds', {}, add('Add an input', 'number or text', 'num', () => root.addStringNumberExternal()), add('Add an input', 'yes or no', 'yes', () => root.addBooleanExternal()), add('Add a label', 'words on the block', 'lab', () => root.addLabelExternal())),
      h('label.check', {}, fast, h('i', {}, icon('check', 14)), 'Run without screen refresh'), h('div.row.end', {}, btn('Cancel', null, () => w.close(), 'quiet'), btn('OK', null, () => { out = root.mutationToDom(true); w.close() }, 'main'))), 'mb-win')
    const old = B.Blocks.defaultToolbox; B.Blocks.defaultToolbox = null
    ws = B.inject(host, { media, zoom: { controls: false, wheel: false, startScale: 0.9 }, comments: false, collapse: false, scrollbars: true, sounds: false }); B.Blocks.defaultToolbox = old
    root = ws.newBlock('procedures_declaration'); root.setMovable(false); root.setDeletable(false); root.contextMenu = false
    ws.addChangeListener(() => { root.onChangeFn(); const m = ws.getMetrics(), { x, y } = root.getRelativeToSurfaceXY(); if (!m) return; const dx = root.width > m.viewWidth ? m.viewWidth - root.width - x : m.viewWidth / 2 - root.width / 2 - x; root.moveBy(dx, m.viewHeight / 2 - root.height / 2 - y) })
    root.domToMutation(mutation); root.initSvg(); root.render(); fast.checked = root.getWarp(); setTimeout(() => { try { root.focusLastEditor_() } catch { /* nothing to edit yet */ } })
    w.onclose(() => { B.WidgetDiv.hide(true); B.DropDownDiv.hideWithoutAnimation(); try { ws.dispose() } catch { /* gone */ } B.mainWorkspace = back; done(out) })
  })
}

/* Extensions that work without extra hardware or outside services. */
export const EXTENSIONS = [
  ['music', 'Music', 'Play notes and drums on 21 instruments.', 'music', '#22C55E'],
  ['pen', 'Pen', 'Draw with your sprites and stamp them.', 'pen', '#FF7A1A'],
  ['text2speech', 'Text to Speech', 'Let your sprites talk out loud.', 'speech', '#7F5DF9'],
  ['videoSensing', 'Video Sensing', 'Play with your hands in front of the camera.', 'video', '#F5007E'],
  ['makeymakey', 'Makey Makey', 'Turn fruit and other things into keys.', 'keys', '#0EA5E9'],
]
export const chooseExtension = (vm) => new Promise((done) => {
  let out = null
  const s = sheet('Add an extension', h('div.ext', {}, EXTENSIONS.map(([id, name, what, ic, c]) => { const has = vm.extensionManager.isExtensionLoaded(id); return h('button', { type: 'button', style: { '--c': c }, onclick: () => { out = id; s.close() } }, h('i', {}, icon(ic, 46)), h('b', {}, name, has && icon('check', 18)), h('span', {}, what)) })), 'wide')
  s.el.addEventListener('close', () => done(out))
})

/* Library of sprites, backdrops and sounds. Our own pictures come first. */
const place = (i, cols, rows) => ({ '--bx': cols > 1 ? (i % cols) / (cols - 1) * 100 + '%' : '0%', '--by': rows > 1 ? Math.floor(i / cols) / (rows - 1) * 100 + '%' : '0%', '--rows': rows })
const TAGS = { sprites: ['new', 'animals', 'people', 'fantasy', 'space', 'food', 'sports', 'music', 'dance', 'fashion', 'letters', 'platform', 'puzzle', 'buttons', 'effects'], backdrops: ['new', 'outdoors', 'indoors', 'space', 'fantasy', 'sports', 'music', 'underwater', 'patterns'], sounds: ['animals', 'effects', 'loops', 'notes', 'percussion', 'space', 'sports', 'voice', 'wacky'] }
const isTag = (x, t) => (t === 'new' ? x.tags.includes('gradenext') : x.tags.some((g) => g.toLowerCase().includes(t)))
export async function choose(kind, title) {
  const ix = await index(), cols = kind === 'sprites' ? 16 : 10, rows = Math.ceil(ix[kind].length / cols), list = ix[kind].map((x, i) => ({ x, i })).sort((a, b) => isTag(b.x, 'new') - isTag(a.x, 'new') || a.i - b.i)
  return new Promise((done) => {
    let out = null, tag = '', audio = null, timer = 0
    const box = h('div.lib', { class: kind }), find = h('input.field', { placeholder: 'Search', 'aria-label': 'Search', type: 'search' })
    const tabs = h('div.chips', {}, ['all', ...TAGS[kind]].map((t) => h('button', { type: 'button', class: t === 'all' ? 'on' : '', onclick: (e) => { tag = t === 'all' ? '' : t;[...tabs.children].forEach((c) => c.classList.toggle('on', c === e.currentTarget)); show() } }, t)))
    const hush = () => { audio?.pause(); audio = null }, hear = async (x) => { hush(); const a = (audio = new Audio(await picture(x.md5ext))); if (audio === a) a.play().catch(() => {}) }
    const take = (x) => { out = x; w.close() }
    const card = ({ x, i }) => {
      if (kind === 'sounds') return h('button.ls', { type: 'button', onclick: () => take(x), onpointerenter: (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(() => hear(x), 140) } }, onpointerleave: () => { clearTimeout(timer); hush() } }, h('i', { role: 'button', 'aria-label': 'Listen to ' + x.name, onclick: (e) => { e.stopPropagation(); hear(x) } }, icon('play', 26)), h('span', {}, x.name))
      const pic = h('i', { style: place(i, cols, rows) }), e = h('button', { type: 'button', onclick: () => take(x) }, pic, h('span', {}, x.name)); let turn = 0
      if (kind === 'sprites' && x.costumes.length > 1) { // costumes play while the mouse is on it
        const stop = () => { clearInterval(turn); turn = 0; pic.style.backgroundImage = ''; pic.classList.remove('live') }
        e.addEventListener('pointerenter', (ev) => { if (ev.pointerType !== 'mouse') return; let k = 0; turn = setInterval(async () => { k = (k + 1) % x.costumes.length; const u = await picture(x.costumes[k].md5ext); if (turn) { pic.classList.add('live'); pic.style.backgroundImage = `url(${u})` } }, 330) }); e.addEventListener('pointerleave', stop)
      }
      return e
    }
    const show = () => { const q = find.value.trim().toLowerCase(); const l = list.filter(({ x }) => (!tag || isTag(x, tag)) && (!q || x.name.toLowerCase().includes(q) || x.tags.some((t) => t.toLowerCase().includes(q)))); box.replaceChildren(...l.map(card)); if (!l.length) box.append(h('p.none', {}, 'Nothing found')); box.scrollTop = 0 }
    find.addEventListener('input', show); show()
    const w = sheet(title ?? { sprites: 'Choose a sprite', backdrops: 'Choose a backdrop', sounds: 'Choose a sound' }[kind], h('div.lib-in', {}, h('div.lib-top', {}, h('label.find', {}, icon('search', 20), find), tabs), box), 'wide lib-sheet')
    w.el.addEventListener('close', () => { hush(); clearTimeout(timer); done(out) }); if (matchMedia('(pointer: fine)').matches) find.focus()
  })
}
export const surprise = async (kind) => { const l = (await index())[kind], pool = kind === 'sounds' ? l : l.filter((x) => !/walls|level|panels|scrolling/.test(x.tags.join())); return pool[Math.floor(Math.random() * pool.length)] }

/* Direction: a dial, the number and the three turning styles. */
export function dial(at, { direction, style }, change) {
  const R = 46, knob = h('span.d-knob', {}, icon('right', 18)), face = h('div.d-face', {}, h('i'), knob), num = h('input', { type: 'number', value: String(Math.round(direction)), 'aria-label': 'Direction' })
  const set = (d, tell = true) => { d = ((Math.round(d) + 179) % 360 + 360) % 360 - 179; direction = d; knob.style.transform = `translate(-50%, -50%) rotate(${d - 90}deg) translateX(${R}px)`; if (document.activeElement !== num) num.value = String(d); if (tell) change({ direction: d }) }
  const styles = [['all around', 'turnround', 'All around'], ['left-right', 'flip', 'Left and right'], ["don't rotate", 'fixed', 'Do not turn']], row = h('div.d-styles', {}, styles.map(([k, ic, t]) => h('button', { type: 'button', title: t, 'aria-label': t, class: k === style ? 'on' : '', onclick: (e) => { [...row.children].forEach((c) => c.classList.toggle('on', c === e.currentTarget)); change({ rotationStyle: k }) } }, icon(ic, 22))))
  let on = false; const turn = (e) => { const b = face.getBoundingClientRect(); let d = Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) * 180 / Math.PI; if (!e.shiftKey) d = Math.round(d / 5) * 5; set(d) }
  face.addEventListener('pointerdown', (e) => { on = true; face.setPointerCapture(e.pointerId); turn(e) }); face.addEventListener('pointermove', (e) => on && turn(e)); face.addEventListener('pointerup', () => { on = false })
  num.addEventListener('input', () => num.value !== '' && set(Number(num.value))); num.addEventListener('keydown', (e) => e.key === 'Enter' && shutMenu())
  menu(at, [h('div.dial', {}, face, h('label', {}, num, h('span', {}, '°')), row)], 'dial-menu'); set(direction, false)
}
void toast
