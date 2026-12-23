// The studio: blocks, stage, sprites, costumes, sounds and the build steps, on one screen.
import { h, icon, btn, ib, ask, sheet, toast, keep, framed, unlock, hush, isLight } from './ui.js'
import { loadEngine, createMachine, Blocks, blankProject, wakeSound } from './engine.js'
import { index, project, picture, asset, has } from './library.js'

/* ---- Saved projects: IndexedDB, one row per project ---- */
let db = null
const store = (mode) => (db ??= new Promise((ok, no) => { const r = indexedDB.open('scratch-academy', 1); r.onupgradeneeded = () => r.result.createObjectStore('projects', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })).then((d) => d.transaction('projects', mode).objectStore('projects'))
const wait = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })
const memory = new Map() // when the browser keeps nothing
const loading = () => { const d = h('div.loading'); d.innerHTML = window.GN_LOADING?.('st') ?? ''; return d }
export const saved = { get: (id) => store('readonly').then((s) => wait(s.get(id))).catch(() => memory.get(id)), put: (row) => store('readwrite').then((s) => wait(s.put(row))).catch(() => memory.set(row.id, row)), all: () => store('readonly').then((s) => wait(s.getAll())).catch(() => [...memory.values()]), del: (id) => store('readwrite').then((s) => wait(s.delete(id))).catch(() => memory.delete(id)) }

/* ---- The stage: canvas, watchers, questions, mouse and keys ---- */
export class Stage {
  constructor({ audio = true, edit = false } = {}) {
    this.canvas = h('canvas.st-canvas', { width: 480, height: 360, tabindex: 0, 'aria-label': 'Stage' })
    this.mons = h('div.st-mons'); this.over = h('div.st-over')
    this.el = h('div.st', {}, this.canvas, this.mons, this.over)
    this.vm = createMachine(this.canvas, { audio }); this.edit = edit; this.off = []
    const vm = this.vm
    vm.on('MONITORS_UPDATE', (m) => this.monitors(m)); vm.runtime.on('QUESTION', (q) => this.question(q))
    vm.on('PROJECT_RUN_START', () => this.onRun?.(true)); vm.on('PROJECT_RUN_STOP', () => this.onRun?.(false))
    this.size = new ResizeObserver(() => { const w = this.el.clientWidth, k = w / 480; if (!w) return; this.el.style.setProperty('--k', k); vm.renderer.resize(w, w * 0.75); vm.renderer.draw() }); this.size.observe(this.el)
    const at = (e) => { const r = this.canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, canvasWidth: r.width, canvasHeight: r.height } }
    const lis = (t, n, f, o) => { t.addEventListener(n, f, o); this.off.push(() => t.removeEventListener(n, f, o)) }
    let drag = null
    lis(this.canvas, 'pointerdown', (e) => {
      const p = at(e); this.canvas.focus({ preventScroll: true }); this.canvas.setPointerCapture?.(e.pointerId); wakeSound()
      const d = vm.renderer.pick(p.x, p.y), id = d >= 0 ? vm.getTargetIdForDrawableId(d) : null, t = id && vm.runtime.getTargetById(id)
      if (t && !t.isStage && (this.edit && !this.running || t.draggable)) { const s = this.point(p); drag = { t, dx: t.x - s.x, dy: t.y - s.y, moved: false }; vm.startDrag(t.id) }
      vm.postIOData('mouse', { ...p, isDown: true })
    })
    lis(window, 'pointermove', (e) => { const p = at(e); vm.postIOData('mouse', p); if (drag) { const s = this.point(p); drag.moved = true; drag.t.setXY(s.x + drag.dx, s.y + drag.dy, true) } })
    lis(window, 'pointerup', (e) => { vm.postIOData('mouse', { ...at(e), isDown: false, wasDragged: Boolean(drag?.moved) }); if (drag) { vm.stopDrag(drag.t.id); if (this.edit && !this.running) vm.setEditingTarget((vm.runtime.targets.find((t) => t.isOriginal && t.sprite === drag.t.sprite) ?? drag.t).id); drag = null; this.onMoved?.() } })
    const typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? '')
    lis(document, 'keydown', (e) => { if (typing() || e.ctrlKey || e.metaKey) return; vm.postIOData('keyboard', { key: e.key, isDown: true }); if (/^(Arrow| )/.test(e.key) && !document.activeElement?.closest?.('button')) e.preventDefault() })
    lis(document, 'keyup', (e) => vm.postIOData('keyboard', { key: e.key, isDown: false }))
    lis(window, 'blur', () => vm.runtime.ioDevices.keyboard._keysPressed.slice().forEach((k) => vm.postIOData('keyboard', { key: k, isDown: false })))
    vm.start()
  }
  point(p) { return { x: (p.x / p.canvasWidth - 0.5) * 480, y: (0.5 - p.y / p.canvasHeight) * 360 } }
  flag() { unlock(); wakeSound(); this.running = true; this.over.replaceChildren(); this.vm.greenFlag(); this.canvas.focus({ preventScroll: true }) }
  stop() { this.running = false; this.vm.stopAll(); this.over.replaceChildren() }
  monitors(map) {
    const seen = new Set()
    map.forEach((m) => {
      if (!m.visible) return
      seen.add(m.id)
      let e = [...this.mons.children].find((c) => c.dataset.id === m.id)
      const isList = m.mode === 'list', name = m.params?.VARIABLE ?? m.params?.LIST ?? ({ sensing_answer: 'answer', sensing_timer: 'timer', motion_xposition: 'x', motion_yposition: 'y', motion_direction: 'direction', looks_size: 'size', sound_volume: 'volume', looks_costumenumbername: 'costume', looks_backdropnumbername: 'backdrop' }[m.opcode] ?? m.opcode.split('_')[1])
      if (!e) {
        e = h('div.mon', { class: isList ? 'list' : m.mode })
        e.dataset.id = m.id; e.append(h('span', {}, (m.spriteName ? m.spriteName + ': ' : '') + name), isList ? h('ol') : h('b'))
        if (m.mode === 'slider') e.append(h('input', { type: 'range', min: String(m.sliderMin ?? 0), max: String(m.sliderMax ?? 100), step: m.isDiscrete === false ? '0.01' : '1', oninput: (ev) => this.vm.setVariableValue(m.targetId ?? this.vm.runtime.getTargetForStage().id, m.id, Number(ev.target.value)) }))
        const n = this.mons.children.length; e.style.setProperty('--x', m.x ?? 5); e.style.setProperty('--y', m.y ?? 5 + n * 28)
        this.mons.append(e)
        let from = null
        e.addEventListener('pointerdown', (ev) => { if (ev.target.tagName === 'INPUT') return; from = { x: ev.clientX, y: ev.clientY, a: Number(e.style.getPropertyValue('--x')), b: Number(e.style.getPropertyValue('--y')) }; e.setPointerCapture(ev.pointerId) })
        e.addEventListener('pointermove', (ev) => { if (!from) return; const k = this.el.clientWidth / 480; e.style.setProperty('--x', Math.max(0, Math.min(420, from.a + (ev.clientX - from.x) / k))); e.style.setProperty('--y', Math.max(0, Math.min(330, from.b + (ev.clientY - from.y) / k))) })
        e.addEventListener('pointerup', () => { if (from) this.vm.runtime.requestUpdateMonitor?.(new Map([['id', m.id], ['x', Math.round(e.style.getPropertyValue('--x'))], ['y', Math.round(e.style.getPropertyValue('--y'))]])); from = null })
      }
      if (isList) { const v = m.value ?? [], key = JSON.stringify(v); if (e.dataset.v !== key) { e.dataset.v = key; e.querySelector('ol').replaceChildren(...v.slice(0, 60).map((x) => h('li', {}, String(x)))) } } else { const v = typeof m.value === 'number' ? Math.round(m.value * 100) / 100 : m.value, b = e.querySelector('b'); if (b.textContent !== String(v)) { b.textContent = v; const r = e.querySelector('input'); if (r && document.activeElement !== r) r.value = v } }
    });
    [...this.mons.children].forEach((c) => seen.has(c.dataset.id) || c.remove())
  }
  question(q) {
    this.over.replaceChildren(); if (q === null) return
    const i = h('input.field', { 'aria-label': q || 'Your answer', autocomplete: 'off' })
    this.over.append(h('form.st-ask', { onsubmit: (e) => { e.preventDefault(); this.over.replaceChildren(); this.vm.runtime.emit('ANSWER', i.value); this.canvas.focus({ preventScroll: true }) } }, q && h('b', {}, q), i, h('button.ib.go', { 'aria-label': 'Send' }, icon('check', 24)))); i.focus({ preventScroll: true })
  }
  picture() { return new Promise((r) => { const f = () => this.vm.renderer.requestSnapshot(r); f(); this.vm.renderer.draw() }) }
  dispose() { this.off.forEach((f) => f()); this.size.disconnect(); try { this.vm.stopAll(); this.vm.quit?.(); clearInterval(this.vm.runtime._steppingInterval); this.vm.runtime.dispose?.(); this.vm.renderer.gl.getExtension('WEBGL_lose_context')?.loseContext() } catch { /* already gone */ } this.el.remove() }
}
export function controls(stage, extra = []) {
  const flag = ib('Green flag', 'flag', () => stage.flag(), 'flag', 30), stop = ib('Stop', 'stop', () => stage.stop(), 'stop', 27)
  stage.onRun = (r) => { flag.classList.toggle('on', r); if (!r) stage.running = false }
  const full = ib('Big stage', 'full', () => { const on = document.body.classList.toggle('st-big'); full.setAttribute('aria-pressed', on); if (on) { const esc = (e) => { if (e.key === 'Escape') { document.body.classList.remove('st-big'); document.removeEventListener('keydown', esc) } }; document.addEventListener('keydown', esc) } })
  return h('div.st-bar', {}, flag, stop, h('span.grow'), extra, full)
}
// Arrow keys and space for phones and tablets.
export const pad = (vm) => { const k = (key, label, cls) => { const f = (d) => (e) => { e.preventDefault(); wakeSound(); vm.postIOData('keyboard', { key, isDown: d }) }; return h('button', { type: 'button', class: cls, 'aria-label': key === ' ' ? 'Space' : key.slice(5), onpointerdown: f(true), onpointerup: f(false), onpointerleave: f(false), oncontextmenu: (e) => e.preventDefault() }, label) }; return h('div.pad', {}, k('ArrowLeft', icon('left', 26), 'l'), k('ArrowUp', icon('up', 26), 'u'), k('ArrowDown', icon('down', 26), 'd'), k('ArrowRight', icon('right', 26), 'r'), k(' ', 'space', 's')) }

/* Only the stage: play a finished project. */
export async function player(host, key) {
  host.replaceChildren(loading())
  const data = await project(key); await loadEngine(false)
  if (!host.isConnected) return { dispose() {} }
  const s = new Stage(); host.replaceChildren(h('div.player', {}, controls(s), s.el, pad(s.vm)))
  await s.vm.loadProject(data)
  return s
}

/* ---- Library windows ---- */
const sheetPos = (i, cols, rows) => ({ '--bx': cols > 1 ? (i % cols) / (cols - 1) * 100 + '%' : '0%', '--by': rows > 1 ? Math.floor(i / cols) / (rows - 1) * 100 + '%' : '0%' })
async function choose(kind) {
  const ix = await index(), list = ix[kind]
  return new Promise((done) => {
    let out = null; const box = h('div.lib', { class: kind }), find = h('input.field', { placeholder: 'Search', 'aria-label': 'Search' })
    const TAGS = { sprites: ['animals', 'people', 'fantasy', 'dance', 'music', 'sports', 'food', 'fashion', 'space'], backdrops: ['outdoors', 'indoors', 'space', 'sports', 'fantasy', 'music', 'underwater', 'patterns'], sounds: ['animals', 'effects', 'loops', 'notes', 'percussion', 'space', 'sports', 'voice', 'wacky'] }[kind]
    let tag = ''; const tabs = h('div.chips', {}, ['all', ...TAGS].map((t) => h('button', { type: 'button', class: t === 'all' ? 'on' : '', onclick: (e) => { tag = t === 'all' ? '' : t;[...tabs.children].forEach((c) => c.classList.toggle('on', c === e.target)); show() } }, t)))
    let audio = null
    const cols = kind === 'sprites' ? 16 : 10, rows = Math.ceil(list.length / cols)
    const show = () => { const q = find.value.trim().toLowerCase(); box.replaceChildren(...list.map((x, i) => ({ x, i })).filter(({ x }) => (!tag || x.tags.some((t) => t.toLowerCase().includes(tag))) && (!q || x.name.toLowerCase().includes(q) || x.tags.some((t) => t.toLowerCase().includes(q)))).map(({ x, i }) => kind === 'sounds'
      ? h('div.lib-sound', {}, ib('Listen to ' + x.name, 'play', async () => { audio?.pause(); audio = new Audio(await picture(x.md5ext)); audio.play().catch(() => {}) }), h('button', { type: 'button', onclick: () => { out = x; w.close() } }, x.name))
      : h('button', { type: 'button', onclick: () => { out = x; w.close() } }, h('i', { style: sheetPos(i, cols, rows) }), h('span', {}, x.name)))); if (!box.children.length) box.append(h('p.none', {}, 'Nothing found')) }
    find.addEventListener('input', show); show()
    const w = sheet({ sprites: 'Choose a sprite', backdrops: 'Choose a backdrop', sounds: 'Choose a sound' }[kind], h('div.lib-in', {}, h('div.row', {}, h('label.find', {}, icon('search', 20), find), tabs), box), 'wide')
    w.el.addEventListener('close', () => { audio?.pause(); done(out) })
  })
}
const costumeOf = (b) => ({ name: b.name, assetId: b.assetId, md5ext: b.md5ext, dataFormat: b.dataFormat, bitmapResolution: b.bitmapResolution, rotationCenterX: b.rotationCenterX, rotationCenterY: b.rotationCenterY })
export const spriteJSON = (s) => ({ isStage: false, name: s.name, variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {}, currentCostume: 0, costumes: s.costumes, sounds: s.sounds, volume: 100, visible: true, x: Math.round(Math.random() * 160 - 80), y: Math.round(Math.random() * 100 - 50), size: 100, direction: 90, draggable: false, rotationStyle: 'all around' })

function paint() { // draw a costume: resolves with a canvas
  return new Promise((done) => {
    let out = null, colour = '#FF7A1A', size = 14, wipe = false; const past = []
    const c = h('canvas.paint', { width: 960, height: 720 }), g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round'
    let last = null; const at = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 960, (e.clientY - r.top) / r.height * 720] }
    c.onpointerdown = (e) => { past.push(g.getImageData(0, 0, 960, 720)); if (past.length > 15) past.shift(); c.setPointerCapture(e.pointerId); last = at(e); line(last) }
    c.onpointermove = (e) => { if (last) { const p = at(e); line(p); last = p } }; c.onpointerup = () => { last = null }
    const line = (p) => { g.globalCompositeOperation = wipe ? 'destination-out' : 'source-over'; g.strokeStyle = colour; g.lineWidth = size * 2; g.beginPath(); g.moveTo(...last); g.lineTo(p[0] + 0.01, p[1]); g.stroke() }
    const only = (e) => { [...e.currentTarget.parentNode.children].forEach((x) => x.classList.toggle('on', x === e.currentTarget)) }
    const tools = h('div.paint-tools', {}, h('div.inks', {}, ['#FF7A1A', '#FFC83D', '#FB4D5E', '#F472B6', '#8B5CF6', '#3B82F6', '#22D3EE', '#22C55E', '#8B5A2B', '#1E1338', '#FFFFFF'].map((x, i) => h('button', { type: 'button', class: i ? '' : 'on', 'aria-label': 'Color ' + x, style: { '--c': x }, onclick: (e) => { colour = x; wipe = false; only(e) } })), h('button.wipe', { type: 'button', 'aria-label': 'Eraser', onclick: (e) => { wipe = true; only(e) } }, icon('eraser', 18))),
      h('input', { type: 'range', min: '3', max: '60', value: '14', 'aria-label': 'Brush size', oninput: (e) => { size = Number(e.target.value) } }), ib('Undo', 'undo', () => { const i = past.pop(); if (i) g.putImageData(i, 0, 0) }), btn('Done', 'check', () => { out = c; w.close() }, 'main'))
    const w = sheet('Draw', h('div.paint-in', {}, c, tools), 'wide'); w.el.addEventListener('close', () => done(out))
  })
}

/* ---- The studio itself ---- */
export async function studio(host, opts) { // opts: key, title, start, steps, onBuilt, finished
  host.replaceChildren(loading())
  const own = await saved.get(opts.key).catch(() => null)
  await loadEngine()
  if (!host.isConnected) return { dispose() {} }
  const stage = new Stage({ edit: true }), vm = stage.vm
  let blocks = null, tab = 'code', dead = false, dirty = false, timer = 0, loading = true
  const work = h('div.sx-blocks'), other = h('div.sx-other', { hidden: true }), sprites = h('div.sx-sprites'), facts = h('div.sx-facts'), stat = h('span.sx-saved', { role: 'status' })
  const tabs = h('div.sx-tabs', { role: 'tablist' }, [['code', 'Code', 'blocks'], ['costumes', 'Costumes', 'brush'], ['sounds', 'Sounds', 'sound']].map(([k, t, i]) => h('button', { type: 'button', role: 'tab', class: k === 'code' ? 'on' : '', 'data-k': k, onclick: () => open(k) }, icon(i, 20), h('span', {}, t))))
  const menu = h('div.sx-menu', { hidden: true }, !framed && btn('Save to computer', 'save', () => download()), btn('Open a project', 'open', () => pick()), btn('Start again', 'again', () => restart()), opts.finished && btn('Finished version', 'eye', () => finished()))
  const tools = h('div.sx-tools', {}, tabs, h('span.grow'), stat, h('span.code-only', {}, ib('Undo', 'undo', () => blocks.undo()), ib('Redo', 'redo', () => blocks.undo(true)), ib('Tidy up', 'tidy', () => blocks.tidy())), h('span.pop', {}, ib('Project menu', 'more', (e) => { e.stopPropagation(); menu.hidden = !menu.hidden }), menu))
  const shut = () => { menu.hidden = true }; document.addEventListener('click', shut)
  const view = h('div.sx', { class: opts.steps ? 'with-steps' : '' }, opts.steps, h('div.sx-main', {}, tools, work, other), h('div.sx-side', {}, controls(stage), stage.el, pad(vm), facts, sprites),
    h('div.sx-switch', {}, [opts.steps && ['steps', 'Steps', 'list'], ['main', 'Blocks', 'blocks'], ['side', 'Stage', 'play']].filter(Boolean).map(([k, t, i]) => h('button', { type: 'button', class: k === (opts.steps ? 'steps' : 'main') ? 'on' : '', 'data-k': k, onclick: () => show(k) }, icon(i, 22), t))))
  view.dataset.show = opts.steps ? 'steps' : 'main'
  const show = (k) => { view.dataset.show = k; view.querySelectorAll('.sx-switch button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); requestAnimationFrame(() => blocks?.resize()) }
  host.replaceChildren(view)
  const editing = () => vm.editingTarget
  const load = async (data) => { loading = true; await vm.loadProject(data); const first = vm.runtime.targets.find((t) => !t.isStage) ?? vm.runtime.targets[0]; if (first) vm.setEditingTarget(first.id); vm.refreshWorkspace(); draw(); setTimeout(() => { loading = false; dirty = false }, 600) }
  const original = async () => (opts.start && (await project(opts.start))) || fresh()
  const fresh = async () => { const ix = await index(), s = ix.sprites.find((x) => x.name === (opts.hero ?? 'Dog2')), b = ix.backdrops.find((x) => x.name === (opts.backdrop ?? 'Blue Sky')); return blankProject({ name: s.name, costumes: s.costumes, sounds: s.sounds }, [costumeOf(b)]) }
  /* saving */
  const mark = () => { if (loading) return; dirty = true; stat.textContent = ''; clearTimeout(timer); timer = setTimeout(save, 1800) }
  vm.on('PROJECT_CHANGED', mark); stage.onMoved = () => { mark(); draw() }
  async function save() { if (!dirty || dead) return; dirty = false; try { const [file, pic] = [await vm.saveProjectSb3(), await stage.picture()]; await saved.put({ id: opts.key, title: opts.title, file, pic: await small(pic), at: Date.now(), href: opts.href }); stat.textContent = 'Saved'; } catch (e) { console.warn(e); stat.textContent = 'Not saved' } }
  const small = (u) => new Promise((r) => { const i = new Image(); i.onload = () => { const c = h('canvas', { width: 320, height: 240 }); c.getContext('2d').drawImage(i, 0, 0, 320, 240); r(c.toDataURL('image/webp', 0.75)) }; i.onerror = () => r(''); i.src = u })
  async function download() { const file = await vm.saveProjectSb3(), a = h('a', { href: URL.createObjectURL(file), download: opts.title.replace(/[^\w -]/g, '') + '.sb3' }); document.body.append(a); a.click(); a.remove(); toast('Saved as an .sb3 file') }
  function pick() { const i = h('input', { type: 'file', accept: '.sb3,.sb2', onchange: async () => { const f = i.files[0]; if (!f) return; try { await load(await f.arrayBuffer()); mark(); toast('Opened') } catch { toast('That file could not be opened') } } }); i.click() }
  async function restart() { if (await ask({ title: 'Start this project again?', yes: true })) { stage.stop(); await load(await original()); await saved.del(opts.key); stat.textContent = '' } }
  function finished() { const box = h('div.fin'); let s = null; const w = sheet('Finished version', box, 'wide'); player(box, opts.finished).then((x) => { s = x }); w.el.addEventListener('close', () => s?.dispose()) }

  /* sprites */
  const urls = new Map()
  const face = (t) => { const c = t.getCostumes()[t.currentCostume]; if (!c?.asset) return ''; const k = c.assetId; if (!urls.has(k)) urls.set(k, c.asset.encodeDataURI()); return urls.get(k) }
  function draw() {
    if (dead) return
    const all = vm.runtime.targets.filter((t) => t.isOriginal), st = all.find((t) => t.isStage), ed = editing()
    if (!st) return
    const item = (t) => h('div.sp', { class: t === ed ? 'on' : '' }, h('button', { type: 'button', onclick: () => { vm.setEditingTarget(t.id); draw() } }, h('img', { src: face(t), alt: '' }), h('span', {}, t.isStage ? 'Stage' : t.getName())), t === ed && !t.isStage && h('span.sp-do', {}, ib('Rename ' + t.getName(), 'pen', async () => { const n = await ask({ title: 'Sprite name', value: t.getName() }); if (n) { vm.renameSprite(t.id, n); mark(); draw() } }, '', 17), ib('Copy ' + t.getName(), 'copy', () => vm.duplicateSprite(t.id).then(() => { mark(); draw() }), '', 17), ib('Delete ' + t.getName(), 'trash', () => { if (all.length < 3) return toast('Keep one sprite'); vm.deleteSprite(t.id); mark(); draw() }, '', 17)))
    sprites.replaceChildren(item(st), ...all.filter((t) => !t.isStage).map(item), h('div.sp.add', {}, h('button', { type: 'button', onclick: addSprite }, icon('plus', 30), h('span', {}, 'Sprite'))), h('div.sp.add', {}, h('button', { type: 'button', onclick: addBackdrop }, icon('image', 28), h('span', {}, 'Backdrop'))))
    info(); if (tab !== 'code') side()
  }
  function info() {
    const t = editing(); if (!t || t.isStage) { facts.replaceChildren(h('span.fact', {}, 'backdrops', h('b', {}, String(t?.getCostumes().length ?? 1)))); return }
    if (facts.contains(document.activeElement)) return
    const f = (label, value, key) => h('label.fact', {}, label, h('input', { type: 'number', value: String(Math.round(value)), onchange: (e) => { vm.postSpriteInfo({ [key]: Number(e.target.value) || 0 }); mark() }, onkeydown: (e) => e.key === 'Enter' && e.target.blur() }))
    facts.replaceChildren(f('x', t.x, 'x'), f('y', t.y, 'y'), f('size', t.size, 'size'), f('turn', t.direction, 'direction'), ib(t.visible ? 'Hide sprite' : 'Show sprite', t.visible ? 'eye' : 'hidden', () => { vm.postSpriteInfo({ visible: !t.visible }); mark(); draw() }, '', 22))
  }
  async function addSprite() { const s = await choose('sprites'); if (!s) return; await vm.addSprite(JSON.stringify(spriteJSON(s))); mark(); draw() }
  async function addBackdrop() { const b = await choose('backdrops'); if (!b) return; await vm.addBackdrop(b.md5ext, costumeOf(b)); vm.setEditingTarget(vm.runtime.getTargetForStage().id); mark(); draw() }
  let soon = 0, sig = ''
  vm.on('targetsUpdate', () => { clearTimeout(soon); soon = setTimeout(() => { if (dead) return; const s = vm.runtime.targets.filter((t) => t.isOriginal).map((t) => t.id + t.getName() + t.currentCostume + t.getCostumes().length).join() + editing()?.id; if (s !== sig) { sig = s; draw() } else info() }, 90) })

  /* costumes and sounds */
  function open(k) { tab = k; tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); work.hidden = k !== 'code'; other.hidden = k === 'code'; view.classList.toggle('not-code', k !== 'code'); if (k === 'code') requestAnimationFrame(() => blocks.resize()); else side() }
  async function putBitmap(canvas, name) { // keeps only the drawn part
    const g = canvas.getContext('2d'), { width: W, height: H } = canvas, d = g.getImageData(0, 0, W, H).data; let a = W, b = H, c = 0, e = 0
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3]) { a = Math.min(a, x); c = Math.max(c, x + 2); b = Math.min(b, y); e = Math.max(e, y + 2) }
    if (c <= a) return toast('Nothing drawn')
    const cut = h('canvas', { width: c - a, height: e - b }); cut.getContext('2d').drawImage(canvas, -a, -b)
    const s = vm.runtime.storage, bytes = new Uint8Array(await (await new Promise((r) => cut.toBlob(r, 'image/png'))).arrayBuffer()), at = s.createAsset(s.AssetType.ImageBitmap, 'png', bytes, null, true)
    await vm.addCostume(at.assetId + '.png', { name, asset: at, assetId: at.assetId, dataFormat: 'png', md5: at.assetId + '.png', bitmapResolution: 2, rotationCenterX: cut.width / 2, rotationCenterY: cut.height / 2 }); mark(); side()
  }
  function upload() { const i = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif', onchange: async () => { const f = i.files[0]; if (!f) return; try { const b = await createImageBitmap(f), k = Math.min(1, 960 / b.width, 720 / b.height), c = h('canvas', { width: Math.round(b.width * k), height: Math.round(b.height * k) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); await putBitmap(c, f.name.replace(/\.\w+$/, '').slice(0, 24)) } catch { toast('That picture could not be opened') } } }); i.click() }
  function side() {
    const t = editing(); if (!t) return
    if (tab === 'costumes') {
      const list = t.getCostumes(), cur = list[t.currentCostume]
      other.replaceChildren(h('div.cos', {}, h('div.cos-list', {}, list.map((c, i) => h('button', { type: 'button', class: i === t.currentCostume ? 'on' : '', onclick: () => { t.setCostume(i); mark(); draw() } }, h('img', { src: c.asset?.encodeDataURI(), alt: '' }), h('span', {}, c.name)))), h('div.cos-big', {}, h('img', { src: cur?.asset?.encodeDataURI(), alt: cur?.name ?? '' }), h('b', {}, cur?.name ?? '')),
        h('div.row', {}, btn('Draw', 'brush', async () => { const c = await paint(); if (c) await putBitmap(c, 'drawing') }, 'main'), btn('Choose', 'search', async () => { if (t.isStage) return addBackdrop(); const s = await choose('sprites'); if (s) { for (const c of s.costumes) await vm.addCostume(c.md5ext, costumeOf(c)); mark(); draw() } }), btn('Upload', 'upload', upload), btn('Rename', 'pen', async () => { const n = await ask({ title: 'Costume name', value: cur.name }); if (n) { vm.renameCostume(t.currentCostume, n); mark(); side() } }), btn('Delete', 'trash', () => { if (list.length < 2) return toast('Keep one costume'); vm.deleteCostume(t.currentCostume); mark(); draw() }))))
    } else {
      const list = t.getSounds()
      other.replaceChildren(h('div.snd', {}, h('div.snd-list', {}, list.length ? list.map((s, i) => h('div', {}, ib('Listen to ' + s.name, 'play', () => { wakeSound(); t.sprite.soundBank?.playSound(t, s.soundId) }, '', 30), h('b', {}, s.name), ib('Delete ' + s.name, 'trash', () => { vm.deleteSound(i); mark(); side() }, '', 20))) : h('p.none', {}, 'No sounds yet')), h('div.row', {}, btn('Add a sound', 'plus', async () => { const s = await choose('sounds'); if (s) { await vm.addSound({ name: s.name, assetId: s.assetId, md5: s.md5ext, md5ext: s.md5ext, dataFormat: 'wav', format: s.format ?? '', rate: s.rate, sampleCount: s.sampleCount }); mark(); side() } }, 'main'))))
    }
  }
  blocks = new Blocks(vm, work, ask)
  try { await load(own?.file ? await own.file.arrayBuffer() : await original()) } catch (e) { console.error(e); await load(await original()) }
  if (dead) return { dispose() {} }

  if (/pen/.test(opts.extra ?? '') && !vm.extensionManager.isExtensionLoaded('pen')) vm.extensionManager.loadExtensionURL('pen')
  if (/music/.test(opts.extra ?? '') && !vm.extensionManager.isExtensionLoaded('music')) vm.extensionManager.loadExtensionURL('music')
  const size = new ResizeObserver(() => blocks.resize()); size.observe(work)
  const retheme = () => { blocks.dispose(); blocks = new Blocks(vm, work, ask); vm.refreshWorkspace() }
  document.addEventListener('theme', retheme)
  void hush; void keep; void asset; void has; void isLight
  return { vm, stage, show, save, get blocks() { return blocks }, dispose() { const last = save(); clearTimeout(timer); document.removeEventListener('click', shut); document.removeEventListener('theme', retheme); document.body.classList.remove('st-big'); size.disconnect(); last.finally(() => { dead = true; blocks.dispose(); stage.dispose() }) } }
}
