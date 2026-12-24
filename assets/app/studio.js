// The editor: everything Scratch has (code, paint editor, sound editor, extensions, backpack), in GradeNext's look.
import { h, icon, btn, ib, ask, sheet, toast, keep, unlock } from './ui.js'
import { loadEngine, Blocks, blankProject, wakeSound, ownVoice } from './engine.js'
import { index, picture, project } from './library.js'
import { Stage, controls, pad, player } from './stage.js'
import { menu, askName, makeBlock, chooseExtension, choose, surprise, dial } from './windows.js'
import { SoundBoard, addAudioFile, addWave, record } from './sounds.js'
export { player, Stage }

/* ---- Kept in this browser: projects and the backpack ---- */
let db = null
const open = () => (db ??= new Promise((ok, no) => { const r = indexedDB.open('scratch-academy', 2); r.onupgradeneeded = () => { for (const n of ['projects', 'backpack']) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: 'id' }) }; r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); db = null }; ok(r.result) }; r.onerror = () => { db = null; no(r.error) } }))
const wait = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })
const shelf = (name) => { // falls back to memory where the browser keeps nothing
  const memory = new Map(), store = (mode) => open().then((d) => d.transaction(name, mode).objectStore(name))
  return { get: (id) => store('readonly').then((s) => wait(s.get(id))).catch(() => memory.get(id)), put: (row) => store('readwrite').then((s) => wait(s.put(row))).catch(() => memory.set(row.id, row)), all: () => store('readonly').then((s) => wait(s.getAll())).catch(() => [...memory.values()]), del: (id) => store('readwrite').then((s) => wait(s.delete(id))).catch(() => memory.delete(id)) }
}
export const saved = shelf('projects')
const pack = shelf('backpack')

/* ---- Files ---- */
export async function saveFile(blob, name) {
  name = name.replace(/[^\w .-]/g, '').trim() || 'project'
  if (window.GN_SAVE) return window.GN_SAVE(blob, name).then(() => true, (e) => { if (e.message !== 'declined') toast(/extension/.test(e.message) ? 'This kind of file cannot be saved here' : 'Saving to the computer is not possible here'); return false }) // a page around this one can save it in its own way
  const a = h('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true
}
const pickFile = (accept, many) => new Promise((done) => { const i = h('input', { type: 'file', accept, multiple: Boolean(many), onchange: () => done([...i.files]) }); i.addEventListener('cancel', () => done([])); i.click() })
const small = (u) => new Promise((r) => { const i = new Image(); i.onload = () => { const c = h('canvas', { width: 320, height: 240 }); c.getContext('2d').drawImage(i, 0, 0, 320, 240); r(c.toDataURL('image/webp', 0.75)) }; i.onerror = () => r(''); i.src = u })
const clone = (x) => JSON.parse(JSON.stringify(x))
const costumeOf = (b) => ({ name: b.name, assetId: b.assetId, md5ext: b.md5ext, dataFormat: b.dataFormat, bitmapResolution: b.bitmapResolution, rotationCenterX: b.rotationCenterX, rotationCenterY: b.rotationCenterY })
const spriteJSON = (s) => ({ isStage: false, name: s.name, variables: {}, lists: {}, broadcasts: {}, blocks: {}, comments: {}, currentCostume: 0, costumes: s.costumes, sounds: s.sounds, volume: 100, visible: true, x: Math.round(Math.random() * 160 - 80), y: Math.round(Math.random() * 100 - 50), size: 100, direction: 90, draggable: false, rotationStyle: 'all around' })
const EMPTY = '<svg version="1.1" width="2" height="2" viewBox="-1 -1 2 2" xmlns="http://www.w3.org/2000/svg"></svg>'
let paintReady = null
const loadPaint = () => (paintReady ??= new Promise((ok, no) => { const at = new URL('../vendor/scratch/', import.meta.url).href; document.head.append(h('link', { rel: 'stylesheet', href: at + 'paint.css' })); const s = h('script', { src: at + 'paint.js' }); s.onload = ok; s.onerror = () => { paintReady = null; no(new Error('paint')) }; document.head.append(s) }))

/* ---- Dragging tiles: sprites, costumes, sounds and backpack things ---- */
function draggable(el, item, drop, aim) {
  el.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('.x, input')) return
    const x0 = e.clientX, y0 = e.clientY, touch = e.pointerType !== 'mouse'; let ghost = null, spot = null, hold = 0
    const begin = () => { const pic = el.querySelector('img, svg'); ghost = h('div.ed-ghost', {}, pic ? pic.cloneNode(true) : icon('sound', 40)); document.body.append(ghost); el.classList.add('lifted'); document.body.classList.add('ed-drag'); move(e) }
    const move = (ev) => {
      if (!ghost) { if (touch) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 9) end(); return } if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return; begin() }
      ghost.style.transform = `translate(${ev.clientX}px, ${ev.clientY}px)`; const s = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-to]') ?? null; if (s !== spot) { spot = s; aim(s, item) }
    }
    const end = (ev) => {
      clearTimeout(hold); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', end); document.removeEventListener('pointercancel', end); el.removeEventListener('touchmove', still)
      if (!ghost) return
      ghost.remove(); el.classList.remove('lifted'); document.body.classList.remove('ed-drag'); aim(null, item); el.dataset.dragged = '1'; setTimeout(() => delete el.dataset.dragged, 60)
      if (ev?.type === 'pointerup' && spot) drop(item, spot, ev)
    }
    const still = (ev) => { if (ghost) ev.preventDefault() }
    if (touch) { hold = setTimeout(begin, 260); el.addEventListener('touchmove', still, { passive: false }) } else e.preventDefault()
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end)
  })
}

export async function studio(host, opts) { // opts: key, title, start, steps, extra, finished, href, hero, backdrop
  const wheel = h('div.loading'); wheel.innerHTML = window.GN_LOADING?.('st') ?? ''; host.replaceChildren(wheel)
  const own = await saved.get(opts.key).catch(() => null)
  await loadEngine()
  if (!host.isConnected) return { dispose() {} }
  const stage = new Stage({ edit: true }), vm = stage.vm, R = vm.runtime
  let blocks = null, tab = 'code', dead = false, dirty = false, timer = 0, loading = true, turbo = false, back = null, title = own?.title ?? opts.title
  const phone = () => matchMedia('(max-width: 820px)').matches

  /* ---- the screen ---- */
  const work = h('div.ed-blocks'), mark = h('img.ed-mark', { alt: '', hidden: true }), stat = h('span.ed-stat', { role: 'status' })
  const code = h('div.ed-code', { 'data-to': 'code' }, mark, work, h('button.ed-ext', { type: 'button', title: 'Add an extension', 'aria-label': 'Add an extension', onclick: () => extension() }, icon('extend', 30)))
  const cosList = h('div.ed-list', { 'data-to': 'costumes' }), paintHost = h('div.ed-paint'), cosTab = h('div.ed-two', { hidden: true }, h('div.ed-col', {}, cosList, h('div.ed-add')), paintHost)
  const sndList = h('div.ed-list', { 'data-to': 'sounds' }), sndHost = h('div.ed-wave'), sndTab = h('div.ed-two', { hidden: true }, h('div.ed-col', {}, sndList, h('div.ed-add')), sndHost)
  const TABS = [['code', 'Code', 'blocks'], ['costumes', 'Costumes', 'brush'], ['sounds', 'Sounds', 'sound']]
  const tabs = h('div.ed-tabs', { role: 'tablist' }, TABS.map(([k, t, i]) => h('button', { type: 'button', role: 'tab', class: k === 'code' ? 'on' : '', 'data-k': k, onclick: () => openTab(k) }, icon(i, 20), h('span', {}, t))))
  const drop = (label, ic, f) => h('button.ed-drop', { type: 'button', title: label, onclick: (e) => f(e.currentTarget) }, icon(ic, 20), h('span', {}, label), icon('caret', 12))
  const stepsBtn = opts.steps && ib('Steps', 'list', () => { const off = view.classList.toggle('no-steps'); keep.set('gn_no_steps', off); requestAnimationFrame(() => blocks?.resize()) }, 'ed-steps-btn', 22)
  const bar = h('header.ed-bar', {}, stepsBtn, tabs, h('span.grow'), stat, h('span.ed-code-only', {}, ib('Undo', 'undo', () => blocks.undo(), '', 21), ib('Redo', 'redo', () => blocks.undo(true), '', 21), ib('Tidy up', 'tidy', () => blocks.tidy(), '', 21)), drop('File', 'file', fileMenu), drop('Edit', 'edit', editMenu))
  const packRow = h('div.ed-pack-row'), packBox = h('div.ed-pack', { 'data-to': 'pack' }, h('button.ed-pack-top', { type: 'button', onclick: () => openPack() }, icon('pack', 20), h('span', {}, 'Backpack'), icon('caret', 13)), packRow)
  const spot = h('span.ed-spot', { 'aria-hidden': 'true' }), sizes = h('span.ed-sizes', {}, ib('Small stage', 'stagesmall', () => size('small'), '', 21), ib('Large stage', 'stagelarge', () => size('large'), '', 21))
  const facts = h('div.ed-facts'), cast = h('div.ed-sprites', { 'data-to': 'cast' }), stageCol = h('div.ed-stagecol')
  const castAdd = h('div.ed-add.wide'), side = h('section.ed-side', {}, controls(stage, [spot, sizes]), stage.el, pad(vm), facts, h('div.ed-cast', {}, h('div.ed-castcol', {}, castAdd, cast), stageCol))
  const view = h('div.ed', { class: (opts.steps ? 'with-steps ' : '') + (opts.steps && keep.get('gn_no_steps', false) ? 'no-steps' : '') }, opts.steps, h('section.ed-main', {}, bar, code, cosTab, sndTab, packBox), side,
    h('nav.ed-switch', {}, [opts.steps && ['steps', 'Steps', 'list'], ['main', 'Blocks', 'blocks'], ['side', 'Stage', 'play']].filter(Boolean).map(([k, t, i]) => h('button', { type: 'button', 'data-k': k, onclick: () => show(k) }, icon(i, 22), t))))
  const show = (k) => { view.dataset.show = k; view.querySelectorAll('.ed-switch button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); requestAnimationFrame(() => blocks?.resize()) }
  const size = (s) => { view.dataset.stage = s; keep.set('gn_stage', s); [...sizes.children].forEach((b, i) => b.classList.toggle('on', (i === 0) === (s === 'small'))); requestAnimationFrame(() => blocks?.resize()) }
  host.replaceChildren(view); show(opts.steps ? 'steps' : 'main'); size(keep.get('gn_stage', 'large'))
  stage.onPoint = (p) => { spot.textContent = p ? `x ${Math.round(p.x)}  y ${Math.round(p.y)}` : '' }

  /* ---- loading and saving ---- */
  const editing = () => vm.editingTarget, originals = () => R.targets.filter((t) => t.isOriginal), theStage = () => R.getTargetForStage()
  const load = async (data) => { loading = true; await vm.loadProject(data); ownVoice(vm); const some = originals().filter((t) => !t.isStage), first = some.find((t) => t.getName() === opts.lead) ?? some[0] ?? theStage(); if (first) vm.setEditingTarget(first.id); vm.refreshWorkspace(); back = null; sig = ''; draw(); setTimeout(() => { loading = false; dirty = false }, 600) }
  const fresh = async () => { const ix = await index(), s = ix.sprites.find((x) => x.name === (opts.hero ?? 'Pixel')) ?? ix.sprites[0], b = ix.backdrops.find((x) => x.name === (opts.backdrop ?? 'Blue Sky')) ?? ix.backdrops[0]; return blankProject({ name: s.name, costumes: s.costumes, sounds: s.sounds }, [costumeOf(b)]) }
  const original = async () => (opts.start && (await project(opts.start))) || fresh()
  const touched = () => { if (loading || dead) return; dirty = true; stat.textContent = ''; clearTimeout(timer); timer = setTimeout(save, 1800) }
  vm.on('PROJECT_CHANGED', touched); stage.onMoved = () => { touched(); draw() }
  async function save() { if (!dirty || dead) return; dirty = false; try { const [file, pic] = [await vm.saveProjectSb3(), await stage.picture()]; await saved.put({ id: opts.key, title, file, pic: await small(pic), at: Date.now(), href: opts.href }); stat.textContent = 'Saved' } catch (e) { console.warn(e); stat.textContent = 'Not saved' } }
  const toComputer = async () => { if (await saveFile(await vm.saveProjectSb3(), title + '.sb3')) toast('Saved to your computer', 'save') }
  async function fromComputer() { const [f] = await pickFile('.sb3,.sb2,.sb,.zip'); if (!f) return; try { stage.stop(); await load(await f.arrayBuffer()); title = f.name.replace(/\.\w+$/, ''); touched(); toast('Opened', 'open') } catch { toast('That file could not be opened') } }
  async function again() { if (!(await ask({ title: 'Start this project again?', yes: true }))) return; stage.stop(); title = opts.title; await load(await original()); await saved.del(opts.key); stat.textContent = '' }
  function finished() { const box = h('div.fin'); let s = null; const w = sheet('Finished version', box, 'wide'); player(box, opts.finished).then((x) => { s = x }); w.el.addEventListener('close', () => s?.dispose()) }
  function fileMenu(at) { menu(at, [['Save now', 'check', () => { dirty = true; save() }], ['Save to computer', 'save', toComputer], ['Open from computer', 'open', fromComputer], null, ['Start again', 'again', again], opts.finished && ['Finished version', 'eye', finished]]) }
  function editMenu(at) {
    menu(at, [[back ? 'Bring back ' + back.what : 'Bring back', 'undo', async () => { const b = back; back = null; await b.f(); touched(); draw() }, { off: !back }], null,
      ['Turbo mode', 'bolt', () => { turbo = !turbo; vm.setTurboMode(turbo); view.classList.toggle('turbo', turbo); toast(turbo ? 'Turbo mode is on' : 'Turbo mode is off', 'bolt') }, { on: turbo }], ['Add an extension', 'extend', extension], ['Tidy up the blocks', 'tidy', () => { openTab('code'); blocks.tidy() }]])
  }
  async function extension() { const id = await chooseExtension(vm); if (!id) return; openTab('code'); if (!vm.extensionManager.isExtensionLoaded(id)) { try { await vm.extensionManager.loadExtensionURL(id) } catch (e) { console.warn(e); return toast('That extension could not open') } ownVoice(vm); touched() } setTimeout(() => blocks.category(id), 150) }

  /* ---- sprites ---- */
  const withFonts = (svg) => (/<text/.test(svg) ? window.ScratchSVGRenderer.inlineSvgFonts(svg) : svg), look = (c) => { if (c.dataFormat !== 'svg') return c.asset.encodeDataURI(); const t = c.asset.decodeText(); return /<text/.test(t) ? 'data:image/svg+xml;utf8,' + encodeURIComponent(withFonts(t)) : c.asset.encodeDataURI() } // pictures with words need their font inside
  const urls = new Map(), uri = (c) => { if (!c?.asset) return ''; const k = c.assetId; if (!urls.has(k)) { if (urls.size > 400) urls.clear(); urls.set(k, look(c)) } return urls.get(k) }, face = (t) => uri(t.getCostumes()[t.currentCostume])
  const choosing = (t) => { vm.setEditingTarget(t.id); draw() }
  const adder = (el, list) => el.replaceChildren(...list.map(([label, ic, f], i) => h('button', { type: 'button', title: label, 'aria-label': label, class: i ? '' : 'first', onclick: f }, icon(ic, i ? 21 : 24), i === 0 && h('span', {}, label))))
  const store = (format, data) => { const s = R.storage, type = format === 'svg' ? s.AssetType.ImageVector : s.AssetType.ImageBitmap; return s.createAsset(type, format, data, null, true) }
  const emptyCostume = (name) => { const at = store('svg', new TextEncoder().encode(EMPTY)); R.storage.builtinHelper._store(at.assetType, 'svg', at.data, at.assetId); return { name, asset: at, md5: at.assetId + '.svg', md5ext: at.assetId + '.svg', assetId: at.assetId, dataFormat: 'svg', bitmapResolution: 1, rotationCenterX: 1, rotationCenterY: 1 } }
  const newest = () => { const l = originals().filter((t) => !t.isStage); return l[l.length - 1] }
  async function addSprite(s, tidy = true) { if (!s) return; await vm.addSprite(JSON.stringify(spriteJSON(s))); if (tidy) await calm(newest()); touched(); draw() }
  async function calm(t) { if (t && t.getCostumes()[0]?.size?.[0] > 400) t.setSize(60) }
  async function paintSprite() { const c = emptyCostume('costume1'); delete c.asset; await vm.addSprite(JSON.stringify({ ...spriteJSON({ name: 'Sprite1', costumes: [c], sounds: [] }), x: 0, y: 0 })); touched(); draw(); openTab('costumes') }
  async function uploadSprite() { for (const f of await pickFile('.svg,.png,.jpg,.jpeg,.gif,.webp,.sprite3,.sprite2,.zip', true)) { try { if (/\.(sprite[23]|zip)$/i.test(f.name)) await vm.addSprite(await f.arrayBuffer()); else { const c = await costumeFile(f); R.storage.builtinHelper._store(c.asset.assetType, c.dataFormat, c.asset.data, c.assetId); const { asset: _, ...plain } = c; void _; await vm.addSprite(JSON.stringify(spriteJSON({ name: c.name, costumes: [plain], sounds: [] }))) } } catch (e) { console.warn(e); toast('That file could not be opened') } } touched(); draw() }
  async function backdrop(b, open) { if (!b) return; await vm.addBackdrop(b.md5ext, b.asset ? b : costumeOf(b)); vm.setEditingTarget(theStage().id); touched(); draw(); if (open) openTab('costumes') }
  async function uploadBackdrop() { for (const f of await pickFile('.svg,.png,.jpg,.jpeg,.gif,.webp', true)) { try { await backdrop(await costumeFile(f)) } catch { toast('That picture could not be opened') } } }
  adder(castAdd, [['Sprite', 'plus', async () => addSprite(await choose('sprites'))], ['Paint a sprite', 'brush', paintSprite], ['Surprise me', 'wand', async () => addSprite(await surprise('sprites'))], ['Upload a sprite', 'upload', uploadSprite]])
  function removeSprite(t) { const what = t.getName(), f = vm.deleteSprite(t.id); if (f) back = { what, f }; touched(); draw(); toast(what + ' deleted', 'trash') }
  const spriteMenu = (t, at) => menu(at, [['Duplicate', 'copy', () => vm.duplicateSprite(t.id).then(() => { touched(); draw() })], ['Export', 'export', async () => saveFile(await vm.exportSprite(t.id), t.getName() + '.sprite3')], ['Put in the backpack', 'pack', () => packSprite(t)], ['Go to front', 'layers', () => { t.goToFront(); touched() }], null, ['Delete', 'trash', () => removeSprite(t), { danger: true }]])

  let sig = '', lastOn = ''
  function draw() {
    if (dead) return
    const all = originals(), st = theStage(), ed = editing(); if (!st || !ed) return
    const now = all.map((t) => t.id + t.getName() + t.currentCostume + t.getCostumes().map((c) => c.assetId).join('') + t.getSounds().length).join() + ed.id; if (now === sig) return info(); sig = now
    cast.replaceChildren(...all.filter((t) => !t.isStage).map((t, i) => {
      const e = h('div.ed-sp', { class: t === ed ? 'on' : '', 'data-to': 'sprite', 'data-id': t.id, 'data-i': i, role: 'button', tabindex: 0, 'aria-label': t.getName(), onclick: () => { if (!e.dataset.dragged) choosing(t) }, onkeydown: (k) => { if (k.key === 'Enter') choosing(t); if (k.key === 'Delete') removeSprite(t) }, oncontextmenu: (k) => { k.preventDefault(); spriteMenu(t, k) } }, h('img', { src: face(t), alt: '', draggable: 'false' }), h('span', {}, t.getName()), t === ed && h('button.x', { type: 'button', title: 'More', 'aria-label': 'More for ' + t.getName(), onclick: (k) => { k.stopPropagation(); spriteMenu(t, k.currentTarget) } }, icon('more', 16)))
      draggable(e, { kind: 'sprite', id: t.id, i }, landed, aim); return e
    }))
    if (lastOn !== ed.id) { lastOn = ed.id; requestAnimationFrame(() => cast.querySelector('.on')?.scrollIntoView({ block: 'nearest' })) }
    const sc = h('div.ed-sp.stage', { class: st === ed ? 'on' : '', 'data-to': 'sprite', 'data-id': st.id, role: 'button', tabindex: 0, 'aria-label': 'Stage', onclick: () => choosing(st), onkeydown: (k) => k.key === 'Enter' && choosing(st) }, h('img', { src: face(st), alt: '', draggable: 'false' }), h('span', {}, 'Stage'))
    const backAdd = h('div.ed-add'); adder(backAdd, [['Backdrop', 'plus', async () => backdrop(await choose('backdrops'))], ['Paint a backdrop', 'brush', () => backdrop(emptyCostume('backdrop1'), true)], ['Surprise me', 'wand', async () => backdrop(await surprise('backdrops'))], ['Upload a backdrop', 'upload', uploadBackdrop]])
    stageCol.replaceChildren(sc, h('small', {}, `${st.getCostumes().length} backdrop${st.getCostumes().length > 1 ? 's' : ''}`), backAdd)
    const m = ed.isStage ? '' : face(ed); mark.hidden = !m; if (m) mark.src = m
    tabs.children[1].querySelector('span').textContent = ed.isStage ? 'Backdrops' : 'Costumes'
    info(true); if (tab === 'costumes') costumes(); if (tab === 'sounds') sounds()
  }
  const F = {} // the row under the stage: name, x, y, show, size, direction
  function info(anew) {
    const t = editing(); if (!t) return
    if (anew || !F.on) {
      facts.replaceChildren(); F.on = t.isStage ? '' : t.id
      if (t.isStage) { const n = t.getCostumes().length; facts.append(h('span.ed-fact', {}, 'Stage'), h('span.ed-fact', {}, 'backdrop', h('b', {}, `${t.currentCostume + 1} of ${n}`))); return }
      const num = (label, key) => { const i = h('input', { inputmode: 'numeric', 'aria-label': label, onchange: () => { const v = Number(i.value); if (!isNaN(v)) vm.postSpriteInfo({ [key]: v }); touched(); info() }, onkeydown: (e) => { if (e.key === 'Enter') i.blur(); if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); i.value = String((Number(i.value) || 0) + (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : 1)); vm.postSpriteInfo({ [key]: Number(i.value) }); touched() } }, onfocus: () => i.select() }); return (F[key] = i) }
      F.name = h('input.name', { 'aria-label': 'Sprite name', maxlength: 60, value: t.getName(), onchange: () => { const n = F.name.value.trim(); if (n && n !== t.getName()) vm.renameSprite(t.id, n); F.name.value = t.getName(); touched(); draw() }, onkeydown: (e) => e.key === 'Enter' && F.name.blur() })
      F.turn = h('button.ed-turn', { type: 'button', title: 'Direction', onclick: () => dial(F.turn, { direction: editing().direction, style: editing().rotationStyle }, (c) => { vm.postSpriteInfo(c); touched(); info() }) }, h('i', {}, icon('compass', 18)), h('b'))
      F.eye = h('button.ib', { type: 'button', onclick: () => { vm.postSpriteInfo({ visible: !editing().visible }); touched(); info() } })
      facts.append(F.name, h('label.ed-fact', {}, 'x', num('x', 'x')), h('label.ed-fact', {}, 'y', num('y', 'y')), h('label.ed-fact', {}, 'size', num('size', 'size')), F.turn, F.eye); F.shown = null
    }
    if (t.isStage) return
    for (const [k, v] of [['x', t.x], ['y', t.y], ['size', t.size]]) if (document.activeElement !== F[k]) { const s = String(Math.round(v)); if (F[k].value !== s) F[k].value = s }
    const d = String(Math.round(t.direction)); if (F.turn.lastChild.textContent !== d) F.turn.lastChild.textContent = d
    if (F.shown !== t.visible) { F.shown = t.visible; F.eye.replaceChildren(icon(t.visible ? 'eye' : 'hidden', 22)); F.eye.title = t.visible ? 'Hide this sprite' : 'Show this sprite'; F.eye.setAttribute('aria-label', F.eye.title); F.eye.classList.toggle('off-eye', !t.visible) }
  }
  let soon = 0; vm.on('targetsUpdate', () => { soon ||= setTimeout(() => { soon = 0; draw() }, 90) })

  /* ---- costumes and the paint editor ---- */
  async function costumeFile(f) { // a picture file as a costume
    const name = f.name.replace(/\.\w+$/, '').slice(0, 40) || 'costume'
    if (/svg/.test(f.type) || /\.svg$/i.test(f.name)) { const text = await f.text(), doc = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement; if (doc.nodeName !== 'svg') throw new Error('svg'); const vb = (doc.getAttribute('viewBox') ?? '').split(/[\s,]+/).map(Number), w = parseFloat(doc.getAttribute('width')) || vb[2] || 200, k = parseFloat(doc.getAttribute('height')) || vb[3] || 200, at = store('svg', new TextEncoder().encode(text)); return { name, asset: at, assetId: at.assetId, md5: at.assetId + '.svg', md5ext: at.assetId + '.svg', dataFormat: 'svg', bitmapResolution: 1, rotationCenterX: w / 2, rotationCenterY: k / 2 } }
    const b = await createImageBitmap(f), k = Math.min(1, 960 / b.width, 720 / b.height), c = h('canvas', { width: Math.max(1, Math.round(b.width * k)), height: Math.max(1, Math.round(b.height * k)) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return bitmap(c, name)
  }
  async function bitmap(c, name) { const at = store('png', new Uint8Array(await (await new Promise((r) => c.toBlob(r, 'image/png'))).arrayBuffer())); return { name, asset: at, assetId: at.assetId, md5: at.assetId + '.png', md5ext: at.assetId + '.png', dataFormat: 'png', bitmapResolution: 2, rotationCenterX: c.width / 2, rotationCenterY: c.height / 2 } }
  const lastCostume = () => { const t = editing(); t.setCostume(t.getCostumes().length - 1) }
  async function addCostume(c) { if (!c) return; const obj = c.asset ? c : costumeOf(c); if (editing().isStage) await vm.addBackdrop(obj.md5ext, obj); else await vm.addCostume(obj.md5ext, obj); lastCostume(); touched(); draw() }
  async function pickCostume() {
    if (editing().isStage) return addCostume(await choose('backdrops'))
    const s = await choose('sprites', 'Choose a costume'); if (!s) return; if (s.costumes.length < 2) return addCostume(s.costumes[0])
    const pics = await Promise.all(s.costumes.map((c) => picture(c.md5ext))), w = sheet(s.name, h('div.ed-pickc', {}, s.costumes.map((c, i) => h('button', { type: 'button', onclick: () => { w.close(); addCostume(c) } }, h('img', { src: pics[i], alt: '' }), h('span', {}, c.name))), h('div.row.end', {}, btn('Take all', 'layers', async () => { w.close(); for (const c of s.costumes) await addCostume(c) }, 'main'))))
  }
  function photo() {
    const video = h('video', { muted: true, playsInline: true }), take = btn('Take the picture', 'camera', async () => { const c = h('canvas', { width: 960, height: 720 }), g = c.getContext('2d'), k = Math.max(960 / video.videoWidth, 720 / video.videoHeight); g.translate(960, 0); g.scale(-1, 1); g.drawImage(video, (960 - video.videoWidth * k) / 2, (720 - video.videoHeight * k) / 2, video.videoWidth * k, video.videoHeight * k); w.close(); addCostume(await bitmap(c, 'picture')) }, 'main'); take.disabled = true
    let s = null; const note = h('p', {}, 'Smile!'), w = sheet('Camera', h('div.ed-cam', {}, video, note, h('div.row.end', {}, take)), 'small'); w.el.addEventListener('close', () => s?.getTracks().forEach((t) => t.stop()))
    navigator.mediaDevices?.getUserMedia({ video: { width: 960, height: 720 } }).then((x) => { s = x; video.srcObject = x; return video.play() }).then(() => { take.disabled = false }).catch(() => { note.textContent = 'The camera is not allowed here.' }) ?? (note.textContent = 'There is no camera here.')
  }
  adder(cosTab.querySelector('.ed-add'), [['Choose', 'plus', pickCostume], ['Paint', 'brush', () => addCostume(emptyCostume(editing().isStage ? 'backdrop1' : 'costume1'))], ['Surprise me', 'wand', async () => { if (editing().isStage) return addCostume(await surprise('backdrops')); const s = await surprise('sprites'); addCostume(s.costumes[Math.floor(Math.random() * s.costumes.length)]) }], ['Upload', 'upload', async () => { for (const f of await pickFile('.svg,.png,.jpg,.jpeg,.gif,.webp', true)) { try { await addCostume(await costumeFile(f)) } catch { toast('That picture could not be opened') } } }], ['Camera', 'camera', photo]])
  const removeCostume = (i) => { if (editing().getCostumes().length < 2) return toast('Keep one costume'); const what = editing().getCostumes()[i].name, f = vm.deleteCostume(i); if (f) back = { what, f }; touched(); draw() }
  const costumeMenu = (i, at) => { const c = editing().getCostumes()[i]; menu(at, [['Duplicate', 'copy', () => vm.duplicateCostume(i).then(() => { touched(); draw() })], ['Export', 'export', () => saveFile(new Blob([c.asset.data], { type: c.dataFormat === 'svg' ? 'image/svg+xml' : 'image/png' }), c.name + '.' + c.dataFormat)], ['Put in the backpack', 'pack', () => packCostume(c)], null, ['Delete', 'trash', () => removeCostume(i), { danger: true }]]) }
  const sizeOf = (c) => { const k = c.bitmapResolution || 1; return c.size ? `${Math.round(c.size[0] / k)} x ${Math.round(c.size[1] / k)}` : '' }
  function listOf(box, list, on, kind, tile, pick, more) {
    box.replaceChildren(...list.map((c, i) => { const e = h('div.ed-item', { class: i === on ? 'on' : '', 'data-to': kind, 'data-i': i, role: 'button', tabindex: 0, 'aria-label': c.name, onclick: () => { if (!e.dataset.dragged) pick(i) }, onkeydown: (k) => k.key === 'Enter' && pick(i), oncontextmenu: (k) => { k.preventDefault(); more(i, k) } }, h('small', {}, String(i + 1)), tile(c), h('span', {}, c.name), kind === 'costumes' && h('em', {}, sizeOf(c)), i === on && h('button.x', { type: 'button', title: 'More', 'aria-label': 'More for ' + c.name, onclick: (k) => { k.stopPropagation(); more(i, k.currentTarget) } }, icon('more', 16))); draggable(e, { kind: kind.slice(0, -1), i }, landed, aim); return e }))
    box.querySelector('.on')?.scrollIntoView?.({ block: 'nearest' })
  }
  let easel = null, easelKey = ''
  function paintProps() {
    const t = editing(), i = t.currentCostume, c = t.getCostumes()[i]
    return { name: c.name, image: vm.getCostume(i), imageFormat: c.dataFormat, imageId: t.id + c.skinId, rotationCenterX: c.rotationCenterX, rotationCenterY: c.rotationCenterY, rtl: false, fontInlineFn: withFonts,
      onUpdateName: (n) => { const now = editing().currentCostume; if (n.trim()) vm.renameCostume(now, n.trim()); touched(); draw(); easel?.set(paintProps()) },
      onUpdateImage: (vector, image, cx, cy) => { const now = editing().currentCostume; if (vector) vm.updateSvg(now, image, cx, cy); else vm.updateBitmap(now, image, cx, cy, 2); touched(); clearTimeout(soon); soon = setTimeout(() => { soon = 0; draw() }, 200) } }
  }
  async function costumes() {
    const t = editing(), list = t.getCostumes(); listOf(cosList, list, t.currentCostume, 'costumes', (c) => h('img', { src: uri(c), alt: '', draggable: 'false' }), (i) => { editing().setCostume(i); touched(); draw(); costumes() }, costumeMenu)
    const c = list[t.currentCostume], key = t.id + c?.skinId + c?.name; if (key === easelKey) return; easelKey = key
    try { await loadPaint() } catch { paintHost.replaceChildren(h('p.none', {}, 'The paint editor could not open. Check the internet.')); easelKey = ''; return }
    if (dead || tab !== 'costumes') { easelKey = ''; return }
    if (easel) easel.set(paintProps()); else easel = window.GNPaint(paintHost, paintProps())
  }

  /* ---- sounds ---- */
  let board = null, sndAt = 0
  const removeSound = (i) => { const what = editing().getSounds()[i].name, f = vm.deleteSound(i); if (f) back = { what, f }; sndAt = Math.max(0, i - 1); touched(); sounds(true) }
  const soundMenu = (i, at) => { const s = editing().getSounds()[i]; menu(at, [['Duplicate', 'copy', () => vm.duplicateSound(i).then(() => { sndAt = i + 1; touched(); sounds(true) })], ['Export', 'export', () => saveFile(new Blob([s.asset.data], { type: 'audio/wav' }), s.name + '.wav')], ['Put in the backpack', 'pack', () => packSound(s)], null, ['Delete', 'trash', () => removeSound(i), { danger: true }]]) }
  async function addSound(s) { if (!s) return; await vm.addSound({ name: s.name, assetId: s.assetId, md5: s.md5ext, md5ext: s.md5ext, dataFormat: 'wav', format: s.format ?? '', rate: s.rate, sampleCount: s.sampleCount }); sndAt = editing().getSounds().length - 1; touched(); sounds(true) }
  adder(sndTab.querySelector('.ed-add'), [['Choose', 'plus', async () => addSound(await choose('sounds'))], ['Record', 'mic', async () => { const r = await record(); if (!r) return; await addWave(vm, r.data, r.rate, 'recording1'); sndAt = editing().getSounds().length - 1; touched(); sounds(true) }], ['Surprise me', 'wand', async () => addSound(await surprise('sounds'))], ['Upload', 'upload', async () => { for (const f of await pickFile('.wav,.mp3,.ogg,.m4a,audio/*', true)) { try { await addAudioFile(vm, f); sndAt = editing().getSounds().length - 1 } catch { toast('That sound could not be opened') } } touched(); sounds(true) }]])
  function sounds() {
    const list = editing().getSounds(); sndAt = Math.max(0, Math.min(sndAt, list.length - 1))
    listOf(sndList, list, sndAt, 'sounds', () => icon('sound', 34), (i) => { sndAt = i; sounds() }, soundMenu)
    if (!list.length) { board?.stop(); return sndHost.replaceChildren(h('p.none', {}, 'No sounds yet. Choose one, or record your own.')) }
    board ??= new SoundBoard(vm, (names, last) => { touched(); if (last) sndAt = editing().getSounds().length - 1; if (names) sounds() })
    if (board.el.parentNode !== sndHost) sndHost.replaceChildren(board.el); board.show(sndAt)
  }
  function openTab(k) { if (dead) return; tab = k; tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.k === k)); code.hidden = k !== 'code'; cosTab.hidden = k !== 'costumes'; sndTab.hidden = k !== 'sounds'; view.dataset.tab = k; if (k !== 'sounds') board?.stop(); if (k === 'code') requestAnimationFrame(() => blocks?.resize()); if (k === 'costumes') costumes(); if (k === 'sounds') sounds(); if (phone() && view.dataset.show === 'side') show('main') }
  view.dataset.tab = 'code'

  /* ---- backpack ---- */
  let packs = []
  const packBack = async () => { packs = (await pack.all()).sort((a, b) => b.at - a.at); if (dead) return; packRow.replaceChildren(...(packs.length ? packs.map((p) => { const e = h('div.ed-item.pk', { title: p.name, onclick: () => { if (!e.dataset.dragged) unpack(p) } }, p.kind === 'sound' ? icon('sound', 34) : p.kind === 'script' ? h('span.ed-script', { html: p.pic }) : h('img', { src: p.pic, alt: '', draggable: 'false' }), h('span', {}, p.name), h('button.x', { type: 'button', title: 'Take out', 'aria-label': 'Take out ' + p.name, onclick: async (k) => { k.stopPropagation(); await pack.del(p.id); packBack() } }, icon('x', 12))); draggable(e, { kind: 'pack', p }, landed, aim); return e }) : [h('p', {}, 'Drag blocks, sprites, costumes or sounds here. You can use them in every project.')])) }
  function openPack(on = !packBox.classList.contains('open')) { packBox.classList.toggle('open', on); if (on) packBack(); setTimeout(() => blocks?.resize(), 260); requestAnimationFrame(() => blocks?.resize()) }
  const packIn = async (row) => { await pack.put({ id: String(Date.now()) + Math.random().toString(36).slice(2, 6), at: Date.now(), ...row }); openPack(true); toast('In your backpack', 'pack') }
  const packSprite = async (t) => packIn({ kind: 'sprite', name: t.getName(), pic: face(t), data: await (await vm.exportSprite(t.id)).arrayBuffer() })
  const packCostume = (c) => packIn({ kind: 'costume', name: c.name, pic: uri(c), data: c.asset.data.slice().buffer, format: c.dataFormat, res: c.bitmapResolution, cx: c.rotationCenterX, cy: c.rotationCenterY })
  const packSound = (s) => packIn({ kind: 'sound', name: s.name, data: s.asset.data.slice().buffer, rate: s.rate, count: s.sampleCount })
  async function unpack(p, at) {
    if (p.kind === 'sprite') await vm.addSprite(p.data.slice(0))
    else if (p.kind === 'costume') { const as = store(p.format, new Uint8Array(p.data.slice(0))); await addCostume({ name: p.name, asset: as, assetId: as.assetId, md5: as.assetId + '.' + p.format, md5ext: as.assetId + '.' + p.format, dataFormat: p.format, bitmapResolution: p.res, rotationCenterX: p.cx, rotationCenterY: p.cy }); openTab('costumes') }
    else if (p.kind === 'sound') { const st = R.storage, as = st.createAsset(st.AssetType.Sound, 'wav', new Uint8Array(p.data.slice(0)), null, true); await vm.addSound({ name: p.name, asset: as, assetId: as.assetId, md5: as.assetId + '.wav', md5ext: as.assetId + '.wav', dataFormat: 'wav', format: '', rate: p.rate, sampleCount: p.count }); sndAt = editing().getSounds().length - 1; openTab('sounds') }
    else { const list = clone(p.data), top = list.find((b) => b.topLevel); if (top) { const ws = blocks.ws, r = work.getBoundingClientRect(), o = ws.getOriginOffsetInPixels(); top.x = ((at?.x ?? r.left + r.width * 0.55) - r.left - o.x) / ws.scale; top.y = ((at?.y ?? r.top + 70) - r.top - o.y) / ws.scale } await vm.shareBlocksToTarget(list, editing().id); vm.refreshWorkspace(); openTab('code') }
    touched(); draw()
  }

  /* ---- where things land ---- */
  let lit = null
  const aim = (el, item) => { lit?.classList.remove('land'); lit = null; if (!el) return; const to = el.dataset.to, k = item.kind; const ok = k === 'blocks' ? (to === 'sprite' && el.dataset.id !== editing().id) || to === 'pack' : k === 'pack' ? to !== 'pack' : to === 'pack' || (k === 'sprite' ? to === 'sprite' && !el.classList.contains('stage') && el.dataset.id !== item.id : to === k + 's' || (to === 'sprite' && el.dataset.id !== editing().id)); if (ok) { lit = el; el.classList.add('land') } }
  async function landed(item, el, ev) {
    const to = el.dataset.to, t = editing()
    if (item.kind === 'pack') { if (to === 'sprite' && el.dataset.id !== t.id) { vm.setEditingTarget(el.dataset.id); vm.refreshWorkspace() } if (to !== 'pack') await unpack(item.p, to === 'code' ? { x: ev.clientX, y: ev.clientY } : null); return }
    if (to === 'pack') return item.kind === 'sprite' ? packSprite(R.getTargetById(item.id)) : item.kind === 'costume' ? packCostume(t.getCostumes()[item.i]) : packSound(t.getSounds()[item.i])
    if (item.kind === 'sprite' && to === 'sprite' && el.dataset.i !== undefined) { const at = (x) => R.targets.filter((q) => q.isOriginal).findIndex((q) => q.id === x); vm.reorderTarget(at(item.id), at(el.dataset.id)); sig = ''; draw() }
    if (item.kind === 'costume' && to === 'costumes' && el.dataset.i !== undefined) { vm.reorderCostume(t.id, item.i, Number(el.dataset.i)); sig = ''; draw() }
    if (item.kind === 'sound' && to === 'sounds' && el.dataset.i !== undefined) { vm.reorderSound(t.id, item.i, Number(el.dataset.i)); sndAt = Number(el.dataset.i); sounds() }
    if (to === 'sprite' && el.dataset.id !== t.id && item.kind !== 'sprite') { if (item.kind === 'costume') await vm.shareCostumeToTarget(item.i, el.dataset.id); else await vm.shareSoundToTarget(item.i, el.dataset.id); el.classList.add('got'); setTimeout(() => el.classList.remove('got'), 600) }
    touched()
  }
  let carrying = false
  const follow = (e) => { if (carrying) aim(document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-to]'), { kind: 'blocks' }) }
  document.addEventListener('pointermove', follow); document.addEventListener('mousemove', follow)
  vm.on('BLOCK_DRAG_UPDATE', (outside) => { if (outside) carrying = true; else setTimeout(() => { carrying = false; aim(null) }, 30); view.classList.toggle('carry', outside); if (outside && !packBox.classList.contains('open')) packBox.classList.add('ready'); else packBox.classList.remove('ready') })
  vm.on('BLOCK_DRAG_END', async (list, top) => { // blocks dropped on another sprite or into the backpack
    const el = lit; aim(null); if (!el) return
    if (el.dataset.to === 'pack') { const g = blocks.ws.getBlockById(top)?.svgGroup_; let pic = ''; if (g) { const box = g.getBBox(), c = g.cloneNode(true); c.removeAttribute('transform'); c.removeAttribute('class'); pic = `<svg class="blocklySvg" viewBox="${box.x - 2} ${box.y - 2} ${box.width + 4} ${box.height + 4}">${new XMLSerializer().serializeToString(c)}</svg>` } return packIn({ kind: 'script', name: `${list.filter((b) => !b.shadow).length} blocks`, pic, data: clone(list) }) }
    await vm.shareBlocksToTarget(clone(list), el.dataset.id, editing().id); el.classList.add('got'); setTimeout(() => el.classList.remove('got'), 600); touched()
  })

  /* ---- readouts on the stage: right-click menu ---- */
  stage.onMonitorMenu = (m, ev) => {
    const mode = (x) => () => stage.tell(m.id, { mode: x }), hide = () => { if (R.monitorBlocks._blocks[m.id]) R.monitorBlocks.changeBlock({ id: m.id, element: 'checkbox', value: false }, R); else R.requestHideMonitor(m.id); blocks.refresh(); touched() }
    if (m.mode === 'list') return menu(ev, [['Import', 'open', async () => { const [f] = await pickFile('.txt,.csv,.tsv'); if (!f) return; const v = stage.variable(m); v.value = (await f.text()).split(/\r?\n/); if (v.value[v.value.length - 1] === '') v.value.pop(); v._monitorUpToDate = false; touched() }], ['Export', 'export', () => saveFile(new Blob([stage.variable(m).value.join('\r\n')], { type: 'text/plain' }), (m.params?.LIST ?? 'list') + '.txt')], null, ['Hide', 'hidden', hide]])
    const isVar = m.opcode === 'data_variable'
    menu(ev, [['Normal', 'textbox', mode('default'), { on: m.mode === 'default' }], ['Large', 'number', mode('large'), { on: m.mode === 'large' }], isVar && ['Slider', 'grid', mode('slider'), { on: m.mode === 'slider' }], isVar && m.mode === 'slider' && ['Slider range', 'swap', () => range(m)], null, ['Hide', 'hidden', hide]])
  }
  function range(m) {
    const a = h('input.field', { value: String(m.sliderMin ?? 0), 'aria-label': 'Smallest' }), b = h('input.field', { value: String(m.sliderMax ?? 100), 'aria-label': 'Biggest' })
    const w = sheet('Slider range', h('form', { method: 'dialog', onsubmit: (e) => { e.preventDefault(); const lo = Number(a.value) || 0, hi = Number(b.value) || 0; stage.tell(m.id, { sliderMin: Math.min(lo, hi), sliderMax: Math.max(lo, hi), isDiscrete: !/\./.test(a.value + b.value), mode: 'default' }); setTimeout(() => stage.tell(m.id, { mode: 'slider' }), 80); w.close() } }, h('div.ed-range', {}, h('label', {}, 'From', a), h('label', {}, 'To', b)), h('div.row.end', {}, btn('Cancel', null, () => w.close(), 'quiet'), h('button.btn.main', {}, 'OK'))), 'small')
  }

  /* ---- start ---- */
  const tools = { ask, name: askName, block: makeBlock, pick: async () => { const was = view.dataset.show; if (phone()) show('side'); const c = await stage.pickColor(); if (phone()) show(was); return c } }
  blocks = new Blocks(vm, work, tools)
  try { await load(own?.file ? await own.file.arrayBuffer() : await original()) } catch (e) { console.error(e); await load(await original()) }
  if (dead) return { dispose() {} }
  for (const id of ['pen', 'music']) if (new RegExp(id).test(opts.extra ?? '') && !vm.extensionManager.isExtensionLoaded(id)) await vm.extensionManager.loadExtensionURL(id)
  const seen = new ResizeObserver(() => blocks.resize()); seen.observe(work)
  const retheme = () => { blocks.dispose(); blocks = new Blocks(vm, work, tools); vm.refreshWorkspace() }
  document.addEventListener('theme', retheme)
  const keys = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); dirty = true; save() } }
  document.addEventListener('keydown', keys)
  const leave = () => { if (document.visibilityState === 'hidden') save() }; document.addEventListener('visibilitychange', leave)
  view.addEventListener('pointerdown', () => { unlock(); wakeSound() }, { once: true })
  const api = { vm, stage, view, show, save, openTab, bytes: async () => new Uint8Array(await (await vm.saveProjectSb3()).arrayBuffer()), get blocks() { return blocks }, dispose() { const last = save(); clearTimeout(timer); document.removeEventListener('theme', retheme); document.removeEventListener('keydown', keys); document.removeEventListener('visibilitychange', leave); document.removeEventListener('pointermove', follow); document.removeEventListener('mousemove', follow); document.body.classList.remove('st-big'); seen.disconnect(); board?.dispose(); last.finally(() => { dead = true; easel?.dispose(); blocks.dispose(); stage.dispose() }) } }
  opts.steps?.connect?.(api)
  return api
}
