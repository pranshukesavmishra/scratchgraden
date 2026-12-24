// The stage: canvas, readouts of variables and lists, questions, mouse, keys, color picking, camera.
import { h, icon, ib, unlock, toast } from './ui.js'
import { createMachine, wakeSound, loadEngine } from './engine.js'
import { project } from './library.js'

const NAME = { sensing_answer: 'answer', sensing_timer: 'timer', sensing_loudness: 'loudness', sensing_username: 'username', sensing_dayssince2000: 'days since 2000', motion_xposition: 'x position', motion_yposition: 'y position', motion_direction: 'direction', looks_size: 'size', sound_volume: 'volume', music_getTempo: 'tempo', videoSensing_videoOn: 'video motion' }
const label = (m) => m.params?.VARIABLE ?? m.params?.LIST ?? (m.opcode === 'looks_costumenumbername' ? 'costume ' + (m.params?.NUMBER_NAME ?? 'number') : m.opcode === 'looks_backdropnumbername' ? 'backdrop ' + (m.params?.NUMBER_NAME ?? 'number') : m.opcode === 'sensing_current' ? String(m.params?.CURRENTMENU ?? 'year').toLowerCase() : NAME[m.opcode] ?? m.opcode.split('_')[1])
const short = (v) => (typeof v === 'number' ? String(Math.round(v * 1e6) / 1e6) : typeof v === 'boolean' ? String(v) : String(v ?? ''))

/* The camera for the video blocks: hands frames to the engine. */
class Camera {
  constructor() { this.on = null; this.canvas = document.createElement('canvas'); this.canvas.width = 480; this.canvas.height = 360; this.g = this.canvas.getContext('2d', { willReadFrequently: true }) }
  get video() { return this.el ?? null }
  enableVideo() { return (this.on ??= navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 480 }, height: { ideal: 360 } } }).then((s) => { this.stream = s; const v = document.createElement('video'); v.srcObject = s; v.muted = true; v.playsInline = true; return v.play().then(() => { this.el = v; return this }) }).catch((e) => { this.on = null; toast('The camera is not available here', 'camera'); throw e })) }
  disableVideo() { this.stream?.getTracks().forEach((t) => t.stop()); this.el = this.stream = this.on = null }
  getFrame({ dimensions = [480, 360], mirror = true, format = 'image-data' } = {}) { if (!this.el?.videoWidth) return null; const [w, k] = dimensions, g = this.g; if (this.canvas.width !== w || this.canvas.height !== k) { this.canvas.width = w; this.canvas.height = k } g.save(); if (mirror) { g.translate(w, 0); g.scale(-1, 1) } g.drawImage(this.el, 0, 0, w, k); g.restore(); return format === 'canvas' ? this.canvas : g.getImageData(0, 0, w, k) }
}

export class Stage {
  constructor({ audio = true, edit = false } = {}) {
    this.canvas = h('canvas.st-canvas', { width: 480, height: 360, tabindex: 0, 'aria-label': 'Stage' })
    this.mons = h('div.st-mons'); this.over = h('div.st-over')
    this.el = h('div.st', {}, this.canvas, this.mons, this.over)
    this.vm = createMachine(this.canvas, { audio }); this.edit = edit; this.off = []
    const vm = this.vm; vm.setVideoProvider?.(new Camera())
    vm.on('MONITORS_UPDATE', (m) => this.monitors(m)); vm.runtime.on('QUESTION', (q) => this.question(q))
    vm.on('PROJECT_RUN_START', () => this.onRun?.(true)); vm.on('PROJECT_RUN_STOP', () => this.onRun?.(false))
    this.size = new ResizeObserver(() => { const w = this.el.clientWidth, k = w / 480; if (!w) return; this.el.style.setProperty('--k', k); vm.renderer.resize(w, w * 0.75); vm.renderer.draw() }); this.size.observe(this.el)
    const at = (e) => { const r = this.canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, canvasWidth: r.width, canvasHeight: r.height } }
    const lis = (t, n, f, o) => { t.addEventListener(n, f, o); this.off.push(() => t.removeEventListener(n, f, o)) }
    let drag = null
    lis(this.canvas, 'pointerdown', (e) => {
      if (this.picking) return
      const p = at(e); this.canvas.focus({ preventScroll: true }); this.canvas.setPointerCapture?.(e.pointerId); wakeSound()
      const d = vm.renderer.pick(p.x, p.y), id = d >= 0 ? vm.getTargetIdForDrawableId(d) : null, t = id && vm.runtime.getTargetById(id)
      if (t && !t.isStage && (this.edit && !this.running || t.draggable)) { const s = this.point(p); drag = { t, dx: t.x - s.x, dy: t.y - s.y, moved: false }; vm.startDrag(t.id) }
      vm.postIOData('mouse', { ...p, isDown: true })
    })
    lis(window, 'pointermove', (e) => { const p = at(e); vm.postIOData('mouse', p); this.onPoint?.(p.x >= 0 && p.y >= 0 && p.x <= p.canvasWidth && p.y <= p.canvasHeight ? this.point(p) : null); if (drag) { const s = this.point(p); drag.moved = true; drag.t.setXY(s.x + drag.dx, s.y + drag.dy, true) } })
    lis(window, 'pointerup', (e) => { vm.postIOData('mouse', { ...at(e), isDown: false, wasDragged: Boolean(drag?.moved) }); if (drag) { vm.stopDrag(drag.t.id); if (this.edit && !this.running) vm.setEditingTarget((vm.runtime.targets.find((t) => t.isOriginal && t.sprite === drag.t.sprite) ?? drag.t).id); drag = null; this.onMoved?.() } })
    lis(this.canvas, 'wheel', (e) => { vm.postIOData('mouseWheel', { deltaY: e.deltaY }) }, { passive: true })
    const typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? '')
    lis(document, 'keydown', (e) => { if (typing() || e.ctrlKey || e.metaKey) return; vm.postIOData('keyboard', { key: e.key, isDown: true }); if (/^(Arrow| )/.test(e.key) && !document.activeElement?.closest?.('button, dialog')) e.preventDefault() })
    lis(document, 'keyup', (e) => vm.postIOData('keyboard', { key: e.key, isDown: false }))
    lis(window, 'blur', () => vm.runtime.ioDevices.keyboard._keysPressed.slice().forEach((k) => vm.postIOData('keyboard', { key: k, isDown: false })))
    vm.start()
  }
  point(p) { return { x: (p.x / p.canvasWidth - 0.5) * 480, y: (0.5 - p.y / p.canvasHeight) * 360 } }
  flag() { unlock(); wakeSound(); this.running = true; this.over.replaceChildren(); this.vm.greenFlag(); this.canvas.focus({ preventScroll: true }) }
  stop() { this.running = false; this.vm.stopAll(); this.over.replaceChildren() }
  pickColor() { // click a place on the stage, get its color as #rrggbb, or null
    return new Promise((done) => {
      this.picking = true; const glass = h('canvas.st-glass', { width: 110, height: 110 }), r = 5; this.el.classList.add('picking'); this.el.append(glass); let hex = null
      const look = (e) => {
        const b = this.canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; if (x < 0 || y < 0 || x > b.width || y > b.height) { glass.hidden = true; return false }
        this.vm.renderer.draw(); const c = this.vm.renderer.extractColor(x, y, r), g = glass.getContext('2d'), t = document.createElement('canvas'); t.width = c.width; t.height = c.height; t.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(c.data), c.width, c.height), 0, 0); g.imageSmoothingEnabled = false; g.save(); g.translate(0, 110); g.scale(1, -1); g.drawImage(t, 0, 0, 110, 110); g.restore()
        hex = '#' + [c.color.r, c.color.g, c.color.b].map((v) => v.toString(16).padStart(2, '0')).join(''); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(48, 48, 14, 14); g.strokeStyle = '#2D1151'; g.lineWidth = 1; g.strokeRect(46.500, 46.500, 17, 17)
        glass.hidden = false; glass.style.setProperty('--gx', x + 'px'); glass.style.setProperty('--gy', y + 'px'); glass.style.borderColor = hex; return true
      }
      const end = (v) => { document.removeEventListener('pointermove', look, true); document.removeEventListener('pointerdown', pick, true); document.removeEventListener('keydown', esc, true); glass.remove(); this.el.classList.remove('picking'); setTimeout(() => { this.picking = false }, 50); done(v) }
      const pick = (e) => { e.preventDefault(); e.stopPropagation(); end(look(e) ? hex : null) }, esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); end(null) } }
      setTimeout(() => { document.addEventListener('pointermove', look, true); document.addEventListener('pointerdown', pick, true); document.addEventListener('keydown', esc, true) }, 30)
    })
  }

  /* ---- readouts ---- */
  variable(m) { const t = m.targetId ? this.vm.runtime.getTargetById(m.targetId) : this.vm.runtime.getTargetForStage(); return t?.variables[m.id] }
  tell(id, data) { this.vm.runtime.requestUpdateMonitor?.(new Map([['id', id], ...Object.entries(data)])); this.onMoved?.() }
  free(e) { // first free place in columns from the left top
    const boxes = [...this.mons.children].filter((c) => c !== e).map((c) => [Number(c.style.getPropertyValue('--x')), Number(c.style.getPropertyValue('--y')), c.offsetWidth, c.offsetHeight]), w = e.offsetWidth || 90, k = e.offsetHeight || 24
    for (let x = 5; x < 400; x += 10) for (let y = 5; y + k < 355; y += 6) if (!boxes.some(([a, b, c, d]) => x < a + c + 4 && x + w + 4 > a && y < b + d + 4 && y + k + 4 > b)) return [x, y]
    return [5, 5]
  }
  monitors(map) {
    const seen = new Set()
    map.forEach((m) => {
      if (!m.visible) return
      seen.add(m.id); let e = [...this.mons.children].find((c) => c.dataset.id === m.id)
      if (e && e.dataset.mode !== m.mode) { e.remove(); e = null }
      if (!e) e = this.monitor(m)
      e.m = m
      const name = (m.spriteName ? m.spriteName + ': ' : '') + label(m); if (e.head.textContent !== name) e.head.textContent = name
      if (m.mode === 'list') { if (!e.contains(document.activeElement) || document.activeElement.tagName !== 'INPUT') e.fill(m.value ?? []) } else { const v = short(m.value); if (e.val.textContent !== v) { e.val.textContent = v; if (e.range && document.activeElement !== e.range) e.range.value = m.value } }
    });
    [...this.mons.children].forEach((c) => seen.has(c.dataset.id) || c.remove())
  }
  monitor(m) {
    const list = m.mode === 'list', kind = m.opcode.split('_')[0], e = h('div.mon', { class: `${m.mode} k-${m.opcode === 'data_listcontents' ? 'list' : kind}` }); e.dataset.id = m.id; e.dataset.mode = m.mode; e.head = h('span')
    if (list) this.listBody(e, m); else { e.val = h('b'); e.append(e.head, e.val); if (m.mode === 'slider') { e.range = h('input', { type: 'range', min: String(m.sliderMin ?? 0), max: String(m.sliderMax ?? 100), step: m.isDiscrete === false ? '0.01' : '1', 'aria-label': label(m), oninput: (ev) => { const v = this.variable(e.m); if (v) v.value = Number(ev.target.value); e.val.textContent = ev.target.value } }); e.append(e.range) } }
    this.mons.append(e); const [fx, fy] = m.x === null || m.x === undefined || m.y === null || m.y === undefined ? this.free(e) : [m.x, m.y]; e.style.setProperty('--x', fx); e.style.setProperty('--y', fy); if (m.x === null || m.x === undefined) setTimeout(() => this.vm.runtime.requestUpdateMonitor?.(new Map([['id', m.id], ['x', fx], ['y', fy]])))
    let from = null
    e.addEventListener('pointerdown', (ev) => { if (/INPUT|BUTTON/.test(ev.target.tagName) || ev.target.closest('.m-size, button')) return; from = { x: ev.clientX, y: ev.clientY, a: Number(e.style.getPropertyValue('--x')), b: Number(e.style.getPropertyValue('--y')), moved: false } })
    e.addEventListener('pointermove', (ev) => { if (!from) return; if (!from.moved && Math.hypot(ev.clientX - from.x, ev.clientY - from.y) < 4) return; if (!from.moved) { from.moved = true; e.setPointerCapture(ev.pointerId) } const k = this.el.clientWidth / 480; e.style.setProperty('--x', Math.max(0, Math.min(478 - e.offsetWidth, from.a + (ev.clientX - from.x) / k))); e.style.setProperty('--y', Math.max(0, Math.min(358 - e.offsetHeight, from.b + (ev.clientY - from.y) / k))) })
    const drop = () => { if (from?.moved) this.tell(m.id, { x: Math.round(e.style.getPropertyValue('--x')), y: Math.round(e.style.getPropertyValue('--y')) }); from = null }
    e.addEventListener('pointerup', drop); e.addEventListener('pointercancel', drop)
    if (this.edit) {
      e.title = list ? '' : 'Double-click to change how it looks'
      e.addEventListener('contextmenu', (ev) => { ev.preventDefault(); this.onMonitorMenu?.(e.m, ev, e) })
      if (!list && kind === 'data') e.addEventListener('dblclick', () => this.tell(m.id, { mode: { default: 'large', large: 'slider', slider: 'default' }[m.mode] ?? 'default' }))
    }
    return e
  }
  listBody(e, m) { // only the rows that can be seen are drawn, so long lists stay fast
    const ROW = 24, rows = h('div.m-rows'), box = h('div.m-list', {}, rows), foot = h('footer', {}), count = h('small'); let data = [], open = -1
    e.append(e.head, box, foot)
    const change = (f) => { const v = this.variable(e.m); if (!v) return; const a = [...v.value]; f(a); v.value = a; v._monitorUpToDate = false; data = a; draw() }
    const row = (i) => {
      const val = short(data[i])
      if (i !== open) return h('div.m-row', { style: { top: i * ROW + 'px' }, onclick: () => { if (this.edit) { open = i; draw(true) } } }, h('i', {}, String(i + 1)), h('b', {}, val))
      const keep = () => { if (field.value !== short(data[i])) change((a) => { a[i] = field.value }) }
      const field = h('input', { value: val, 'aria-label': 'Item ' + (i + 1), onblur: () => { keep(); if (open === i) { open = -1; setTimeout(draw) } }, onkeydown: (ev) => { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); keep(); open = i + 1; change((a) => { a.splice(i + 1, 0, '') }); draw(true) } else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); keep(); open = Math.max(0, Math.min(data.length - 1, i + (ev.key === 'ArrowDown' ? 1 : -1))); draw(true) } else if (ev.key === 'Escape') { open = -1; draw() } } })
      return h('div.m-row.on', { style: { top: i * ROW + 'px' } }, h('i', {}, String(i + 1)), field, h('button', { type: 'button', 'aria-label': 'Delete item', onpointerdown: (ev) => { ev.preventDefault(); open = -1; change((a) => { a.splice(i, 1) }) } }, icon('x', 11)))
    }
    const draw = (focus) => { const top = box.scrollTop, a = Math.max(0, Math.floor(top / ROW) - 3), b = Math.min(data.length, Math.ceil((top + box.clientHeight) / ROW) + 3); rows.style.height = data.length * ROW + 'px'; rows.replaceChildren(...(data.length ? Array.from({ length: Math.max(0, b - a) }, (_, k) => row(a + k)) : [h('p', {}, '(empty)')])); count.textContent = 'length ' + data.length; if (focus) { const f = rows.querySelector('input'); if (f) { f.focus({ preventScroll: true }); f.select(); const y = open * ROW; if (y < top || y + ROW > top + box.clientHeight) box.scrollTop = Math.max(0, y - box.clientHeight / 2) } } }
    box.addEventListener('scroll', () => { if (open < 0) draw() }, { passive: true })
    let last = ''; e.fill = (v) => { const key = v.length + '|' + (v.length < 400 ? v.join('\u0001') : v.slice(0, 200).join('\u0001') + v[v.length - 1]); if (key === last) return; last = key; data = v; if (open < 0) draw() }
    if (this.edit) foot.append(h('button', { type: 'button', 'aria-label': 'Add an item', onclick: () => { open = data.length; change((a) => a.push('')); draw(true) } }, icon('plus', 13)))
    foot.append(count); const grip = h('span.m-size', { 'aria-hidden': 'true' }); foot.append(grip)
    e.style.setProperty('--w', m.width || 110); e.style.setProperty('--h', m.height || 180); let from = null
    grip.addEventListener('pointerdown', (ev) => { from = [ev.clientX, ev.clientY, e.offsetWidth, e.offsetHeight]; grip.setPointerCapture(ev.pointerId) })
    grip.addEventListener('pointermove', (ev) => { if (!from) return; const k = this.el.clientWidth / 480; e.style.setProperty('--w', Math.max(80, Math.min(470, from[2] + (ev.clientX - from[0]) / k))); e.style.setProperty('--h', Math.max(70, Math.min(350, from[3] + (ev.clientY - from[1]) / k))); draw() })
    grip.addEventListener('pointerup', () => { if (from) this.tell(m.id, { width: Math.round(e.style.getPropertyValue('--w')), height: Math.round(e.style.getPropertyValue('--h')) }); from = null })
    requestAnimationFrame(() => draw())
  }
  question(q) {
    this.over.replaceChildren(); if (q === null) return
    const i = h('input.field', { 'aria-label': q || 'Your answer', autocomplete: 'off' })
    this.over.append(h('form.st-ask', { onsubmit: (e) => { e.preventDefault(); this.over.replaceChildren(); this.vm.runtime.emit('ANSWER', i.value); this.canvas.focus({ preventScroll: true }) } }, q && h('b', {}, q), i, h('button.ib.go', { 'aria-label': 'Send' }, icon('check', 24)))); i.focus({ preventScroll: true })
  }
  picture() { return new Promise((r) => { const f = () => this.vm.renderer.requestSnapshot(r); f(); this.vm.renderer.draw() }) }
  dispose() { this.off.forEach((f) => f()); this.size.disconnect(); try { this.vm.stopAll(); this.vm.quit?.(); this.vm.runtime.ioDevices.video.disableVideo?.(); clearInterval(this.vm.runtime._steppingInterval); this.vm.runtime.dispose?.(); this.vm.renderer.gl.getExtension('WEBGL_lose_context')?.loseContext() } catch { /* already gone */ } this.el.remove() }
}
export function controls(stage, extra = []) {
  const flag = ib('Green flag', 'flag', () => stage.flag(), 'flag', 30), stop = ib('Stop', 'stop', () => stage.stop(), 'stop', 27)
  stage.onRun = (r) => { flag.classList.toggle('on', r); if (!r) stage.running = false }
  const full = ib('Big stage', 'full', () => { const on = document.body.classList.toggle('st-big'); full.setAttribute('aria-pressed', on); if (on) { const esc = (e) => { if (e.key === 'Escape') { document.body.classList.remove('st-big'); document.removeEventListener('keydown', esc) } }; document.addEventListener('keydown', esc) } }, 'full')
  return h('div.st-bar', {}, flag, stop, h('span.grow'), extra, full)
}
// Arrow keys and space for phones and tablets.
export const pad = (vm) => { const k = (key, text, cls) => { const f = (d) => (e) => { e.preventDefault(); wakeSound(); vm.postIOData('keyboard', { key, isDown: d }) }; return h('button', { type: 'button', class: cls, 'aria-label': key === ' ' ? 'Space' : key.slice(5), onpointerdown: f(true), onpointerup: f(false), onpointerleave: f(false), oncontextmenu: (e) => e.preventDefault() }, text) }; return h('div.pad', {}, k('ArrowLeft', icon('left', 26), 'l'), k('ArrowUp', icon('up', 26), 'u'), k('ArrowDown', icon('down', 26), 'd'), k('ArrowRight', icon('right', 26), 'r'), k(' ', 'space', 's')) }

/* Only the stage: play a finished project. */
export async function player(host, key, opening) {
  host.replaceChildren(opening ?? '')
  const data = await project(key); await loadEngine(false)
  if (!host.isConnected) return { dispose() {} }
  const s = new Stage(); host.replaceChildren(h('div.player', {}, controls(s), s.el, pad(s.vm)))
  await s.vm.loadProject(data)
  return s
}
