// The game tester: plays a project by itself on a simulated clock (a minute of play takes a second or two) and says which goals are met.
// It changes the clock and random numbers of its own page, so it always lives in a page of its own: robot.html.
import { loadEngine, createMachine } from './engine.js'
const KEY = { space: ' ', 'left arrow': 'ArrowLeft', 'right arrow': 'ArrowRight', 'up arrow': 'ArrowUp', 'down arrow': 'ArrowDown', enter: 'Enter' }
export async function createRobot(canvas, { soundTime = true } = {}) {
  await loadEngine(false)
  const now = performance.now.bind(performance), later = window.setTimeout.bind(window), unlater = window.clearTimeout.bind(window)
  let clock = 1.7e12, tick = 0, timers = [], seed = 7
  Date.now = () => clock + (tick += 0.02); performance.now = () => clock - 1.7e12 + 1000 + (tick += 0.02) // moves only when we step, plus a little per question so busy loops end
  Math.random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  window.setTimeout = (f, ms = 0, ...a) => { if (ms < 50) return later(f, ms, ...a); const id = -timers.length - 1; timers.push({ at: clock + ms, f, a, id }); return id }
  window.clearTimeout = (id) => { if (id < 0) timers = timers.map((t) => (t.id === id ? { ...t, at: Infinity } : t)); else unlater(id) }
  const vm = createMachine(canvas, { audio: false }), R = vm.runtime, rend = vm.renderer; R.setCompatibilityMode?.(true)
  let heard = '', sounds = [], notes = [], drums = [], question = null, wrong = [], started = 0, slow = [], held = []
  R.on('QUESTION', (q) => { question = q }); window.addEventListener('error', (e) => wrong.push(e.message))
  await vm.extensionManager.loadExtensionURL('pen'); await vm.extensionManager.loadExtensionURL('music')
  const wrap = (op, make) => { const f = R._primitives[op]; if (f) R._primitives[op] = make(f) }
  wrap('sound_play', (f) => (a, u) => { sounds.push(String(a.SOUND_MENU)); return f(a, u) })
  wrap('sound_playuntildone', (f) => (a, u) => {
    if (!soundTime) { sounds.push(String(a.SOUND_MENU)); return f(a, u) }
    if (!u.stackFrame.until) { sounds.push(String(a.SOUND_MENU)); const list = u.target.getSounds(), s = list.find((x) => x.name === String(a.SOUND_MENU)) ?? list[Number(a.SOUND_MENU) - 1]; u.stackFrame.until = clock + (s?.rate ? s.sampleCount / s.rate * 1000 : 0) }
    if (clock < u.stackFrame.until) u.yield()
  })
  wrap('sensing_askandwait', (f) => (a, u) => { heard = String(a.QUESTION); return f(a, u) })
  wrap('music_playNoteForBeats', (f) => (a, u) => { if (!u.stackFrame.seen) { notes.push(Number(a.NOTE)); u.stackFrame.seen = 1 } return f(a, u) })
  wrap('music_playDrumForBeats', (f) => (a, u) => { if (!u.stackFrame.seen) { drums.push(Number(a.DRUM)); u.stackFrame.seen = 1 } return f(a, u) })
  const draw = rend.draw.bind(rend); rend.draw = () => {}
  const frame = async () => {
    clock += 1000 / 30; tick = 0; for (const t of timers) if (t.at <= clock) { t.at = Infinity; t.f(...t.a) }
    if (timers.length > 400) timers = timers.filter((t) => t.at !== Infinity)
    await 0; await 0; await 0; const a = now(); R.currentStepTime = 1000 / 30; R._step(); slow.push(now() - a)
  }
  const step = async (secs) => { const n = Math.max(1, Math.round(secs * 30)); for (let i = 0; i < n; i++) await frame() }
  /* questions a test can ask */
  const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase()
  const T = (n) => R.targets.find((t) => t.isOriginal && same(t.getName(), n)) ?? (() => { throw new Error('no sprite ' + n) })()
  const varOf = (t, n) => Object.values(t?.variables ?? {}).find((x) => x.type !== 'broadcast_msg' && same(x.name, n))
  const find = (n, who) => { const x = who ? varOf(T(who), n) : varOf(R.getTargetForStage(), n) ?? varOf(R.targets.find((t) => varOf(t, n)), n); if (!x) throw new Error('no variable ' + n); return x }
  const plain = (x) => (x !== '' && typeof x !== 'boolean' && !isNaN(x) ? Number(x) : x)
  const v = (n, who) => { const x = find(n, who).value; return Array.isArray(x) ? x : plain(x) }
  const info = (t) => ({ x: t.x, y: t.y, size: t.size, dir: t.direction, visible: t.visible, costume: t.getCostumes()[t.currentCostume].name, number: t.currentCostume + 1, saying: t._customState['Scratch.looks']?.text ?? '', ghost: t.effects.ghost, color: t.effects.color, bright: t.effects.brightness, layer: t.getLayerOrder(), volume: t.volume, v: (n) => plain(varOf(t, n)?.value) })
  const s = (n) => info(T(n)), copies = (n) => R.targets.filter((t) => !t.isStage && same(t.getName(), n) && !t.isOriginal), all = (n) => copies(n).map(info)
  const penData = () => { const sk = rend._allSkins.find((x) => x?._lineOnBufferDrawRegionId); if (!sk?._framebuffer) return null; const g = rend.gl, [W, H] = sk.size, d = new Uint8Array(W * H * 4); rend._doExitDrawRegion?.(); g.bindFramebuffer(g.FRAMEBUFFER, sk._framebuffer.framebuffer); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, d); g.bindFramebuffer(g.FRAMEBUFFER, null); return { d, W, H } }
  const hex = (d, i) => '#' + [0, 1, 2].map((k) => d[i + k].toString(16).padStart(2, '0')).join('')
  const list = (n) => (n ? [T(n)] : R.targets.filter((t) => t.isOriginal)).flatMap((t) => Object.values(t.blocks._blocks).filter((b) => !b.shadow))
  const api = {
    v, l: v, s, all, clones: (n) => copies(n).length, backdrop: () => { const t = R.getTargetForStage(); return t.getCostumes()[t.currentCostume].name }, played: () => sounds, notes: () => notes, drums: () => drums, asked: () => (question === null ? null : question || heard), running: () => R.threads.some((t) => !t.updateMonitor), time: () => (clock - started) / 1000,
    dist: (a, b) => { const p = T(a), q = T(b); return Math.hypot(p.x - q.x, p.y - q.y) }, touch: (a, b) => { const p = T(a); return b === 'edge' ? p.isTouchingEdge() : p.isTouchingSprite(b) },
    ink: () => { const p = penData(); if (!p) return 0; let n = 0; for (let i = 3; i < p.d.length; i += 4) if (p.d[i]) n++; return n }, pen: (x, y) => { const p = penData(); if (!p) return ''; const k = p.W / 480, i = (Math.min(p.H - 1, Math.round((180 - y) * k)) * p.W + Math.round((x + 240) * k)) * 4; return p.d[i + 3] ? hex(p.d, i) : '' }, // color of the pen at a place, '' when empty
    blocks: (n) => list(n).length, uses: (op, n) => list(n).filter((b) => b.opcode === op || b.opcode.startsWith(op + '_')).length, monitor: (n) => { const m = [...R._monitorState.values()].find((x) => same(x.get?.('params')?.VARIABLE ?? x.get?.('params')?.LIST ?? '', n)); return Boolean(m?.get('visible')) },
  }
  const read = (code) => new Function(...Object.keys(api), 'return (' + code + ')')(...Object.values(api))
  const mouse = (x, y, isDown) => vm.postIOData('mouse', { x: x + 240, y: 180 - y, canvasWidth: 480, canvasHeight: 360, isDown }), at = () => [R.ioDevices.mouse._scratchX, R.ioDevices.mouse._scratchY]
  const key = (k, isDown) => vm.postIOData('keyboard', { key: KEY[k] ?? k, isDown })
  const hold = (want) => { for (const k of held) if (!want.includes(k)) key(k, false); for (const k of want) if (!held.includes(k)) key(k, true); held = [...want] }
  const snap = () => { draw(); return canvas.toDataURL('image/webp', 0.88) }
  const state = () => R.targets.filter((t) => t.isOriginal).map((t) => { const vars = Object.values(t.variables).filter((x) => x.type !== 'broadcast_msg').map((x) => x.name + '=' + JSON.stringify(x.value).slice(0, 90)).join(' '); return t.isStage ? vars + ' backdrop=' + api.backdrop() : `${t.getName()}(${Math.round(t.x)},${Math.round(t.y)} ${t.visible ? 'shown' : 'hidden'} ${info(t).costume}${info(t).saying ? ' "' + info(t).saying + '"' : ''}${vars ? ' ' + vars : ''}${api.clones(t.getName()) ? ' clones ' + api.clones(t.getName()) : ''})` }).join(' ')
  async function load(p, s0 = 7) { // a project (object or .sb3 bytes), stopped
    vm.stopAll(); seed = s0; sounds = []; notes = []; drums = []; question = null; wrong = []; timers = []; held = []; slow = []
    for (const k of [...Object.keys(KEY), ...'abcdefghijklmnopqrstuvwxyz0123456789']) key(k, false); mouse(0, 0, false)
    await vm.loadProject(p instanceof ArrayBuffer || ArrayBuffer.isView(p) ? p : structuredClone(p))
    for (let i = 0; i < 150 && R.targets.some((t) => t.getCostumes().some((c) => c.asset && !rend._allSkins[c.skinId]?.rotationCenter)); i++) await new Promise((r) => later(r, 10))
    await new Promise((r) => later(r, 40)); await step(0.1)
  }
  const flag = async () => { started = clock; vm.greenFlag(); await step(0.2) }
  async function run(script, { stopEarly = false, shots = [] } = {}) { // plays a list of actions; returns what was not true
    const bad = [], fail = (kind, why, more = '') => bad.push({ kind, why, more, now: state() })
    for (const [act, a, b, c] of script) {
      try {
        if (act === 'wait') await step(a)
        else if (act === 'key') { key(a, true); await step(b ?? 0.1); key(a, false); await step(0.07) } else if (act === 'keys') { a.forEach((k) => key(k, true)); await step(b ?? 0.1); a.forEach((k) => key(k, false)); await step(0.07) } else if (act === 'down') key(a, true); else if (act === 'up') key(a, false)
        else if (act === 'flag') await flag(); else if (act === 'stop') { vm.stopAll(); await step(0.1) }
        else if (act === 'mouse') { mouse(a, b, c ?? false); await step(0.07) } else if (act === 'press') { mouse(...at(), true); await step(0.1) } else if (act === 'release') { mouse(...at(), false); await step(0.07) } else if (act === 'tap') { mouse(a, b, false); await step(0.04); mouse(a, b, true); await step(0.07); mouse(a, b, false); await step(0.1) }
        else if (act === 'click') { const t = a === 'Stage' ? R.getTargetForStage() : b !== undefined ? copies(a)[b] : T(a); if (!t) throw new Error('nothing to click: ' + a); if (!t.isStage && !t.visible) fail('hidden', a + ' is hidden, so it cannot be clicked'); R.startHats(t.isStage ? 'event_whenstageclicked' : 'event_whenthisspriteclicked', null, t); await step(0.1) }
        else if (act === 'clickall') { for (const k of read(b)) { const t = copies(a)[k]; if (t) { R.startHats('event_whenthisspriteclicked', null, t); await step(c ?? 0.07) } } } // clicks the clones whose numbers (0 is the first) the code gives
        else if (act === 'answer') { if (question === null) fail('ask', 'nothing was asked', a); R.emit('ANSWER', String(a)); await step(0.2) }
        else if (act === 'set') { find(a, c).value = b; await step(0.04) } else if (act === 'put') { T(a).setXY(b, c); await step(0.07) } else if (act === 'seed') seed = a
        else if (act === 'shot') shots.push(snap())
        else if (act === 'bot') { // plays for up to b seconds; a gives the keys to hold (or { keys, mouse:[x,y,down] }) from what it sees; c ends it early
          for (let i = 0; i < b * 30; i++) { const w = read(a) ?? []; const k = Array.isArray(w) ? w : w.keys ?? []; hold(k); if (w.mouse) mouse(...w.mouse); await frame(); if (c && read(c)) break } hold([])
        } else if (act === 'until') { let ok = false; for (let i = 0; i < (b ?? 10) * 30; i++) { if ((ok = Boolean(read(a)))) break; await frame() } if (!ok) fail('is', c ?? '', a) }
        else if (act === 'is') { let ok = false, why = ''; try { ok = read(a) } catch (e) { why = e.message } if (!ok) fail(why ? 'miss' : 'is', why || (b ?? ''), a) }
        else fail('act', `I do not know the action "${act}"`)
      } catch (e) { fail('miss', e.message, act + ' ' + JSON.stringify(a ?? '')) }
      if (stopEarly && bad.length) break
    }
    hold([])
    wrong.forEach((e) => fail('engine', e)); if (R.targets.some((t) => !isFinite(t.x) || !isFinite(t.y))) fail('place', 'a sprite is at a place that is not a number'); if (R.targets.length > 280) fail('clones', `too many clones (${R.targets.length})`)
    return bad
  }
  return { vm, load, flag, step, run, snap, read, state, seed: (n) => { seed = n }, slow: () => { const l = [...slow].sort((a, b) => b - a), n = Math.max(1, Math.round(l.length / 20)); return l.slice(0, n).reduce((a, b) => a + b, 0) / n }, count: () => R.targets.length }
}
