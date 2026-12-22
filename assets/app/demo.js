// Plays a piece of block code: the running block shines while the stage acts it out.
import { parse, draw } from './blocks.js'
import { index, picture } from './library.js'
import { ICONS } from './icons.js'

const shapes = {}
const glyph = (g, name, x, y, size, fill, line = 0) => { const p = (shapes[name] ??= new Path2D(ICONS[name])), k = size / 256; g.save(); g.translate(x - size / 2, y - size / 2); g.scale(k, k); if (line) { g.strokeStyle = '#1E1338'; g.lineWidth = line / k; g.lineJoin = 'round'; g.stroke(p) } g.fillStyle = fill; g.fill(p); g.restore() }

const HERO = 'Dog2'
export const SCENE_OF = { Basics: 'Blue Sky', Motion: 'Blue Sky', Looks: 'Theater', Sound: 'Spotlight', Events: 'Jurassic', Control: 'Desert', Sensing: 'Space', Operators: 'Moon', Variables: 'Arctic', MyBlocks: 'Savanna', Pen: 'Slopes', Music: 'Concert', Design: 'Colorful City' }
const CAST = { enemy: 'Ghost', coin: 'Star', goal: 'Gift', player: 'Monkey', spike: 'Lightning', clock: 'Bell', earth: 'Earth', apple: 'Apple', ball: 'Beachball', star: 'Star' }
const SCENES = { forest: 'Woods', castle: 'Castle 2', win: 'Party', lose: 'Night City', space: 'Space', beach: 'Beach Malibu' }
const VARS = { score: [4, 12], lives: [3, 0], coins: [3, 6], highscore: [8, 8], speed: [4, 4], total: [20, 20], time: [30, 30], n: [2, 2], velocity: [0, 0], i: [0, 0], name: ['', ''], percent: [0, 0], half: [0, 0], size: [60, 60], sides: [5, 5] }
const LISTS = { questions: ['What is 2+2?', 'What is 5x3?', 'What is 9-4?'], answers: ['4', '15', '5'], names: ['Mia', 'Leo'], 'high scores': ['Leo 90', 'Mia 75'], scores: ['5', '12', '20'], animals: ['cat', 'dog', 'fox'] }
const REPLY = [[/name/i, 'Mia'], [/age/i, '9'], [/capital|france/i, 'Paris', 'Rome'], [/2 ?\+ ?2/, '4'], [/5 ?x ?3/, '15'], [/./, '5']]
const KEYS = { 'right arrow': '→', 'left arrow': '←', 'up arrow': '↑', 'down arrow': '↓', space: 'space', shift: 'shift' }
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const back = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
const clampX = (v) => Math.max(-260, Math.min(260, v)), clampY = (v) => Math.max(-200, Math.min(200, v))
const known = new Map()
async function sprite(name) {
  if (known.has(name)) return known.get(name)
  const p = index().then(async (ix) => {
    const s = ix.sprites.find((x) => x.name === name) ?? ix.sprites.find((x) => x.name === HERO)
    return Promise.all(s.costumes.slice(0, 6).map(async (c) => { const i = new Image(); i.src = await picture(c.md5ext); await i.decode().catch(() => {}); const k = c.bitmapResolution || 1; return { i, w: i.width / k, h: i.height / k, cx: c.rotationCenterX / k, cy: c.rotationCenterY / k } }))
  })
  known.set(name, p); return p
}
async function scene(name) { const ix = await index(), b = ix.backdrops.find((x) => x.name === (SCENES[name] ?? name)); if (!b) return null; const i = new Image(); i.src = await picture(b.md5ext); await i.decode().catch(() => {}); return i }

class Stop extends Error {}
export class Demo {
  // opts: hero, code, size, start {x,y,size,dir}, vars, scene, narrow, onState
  constructor(blocksHost, stageHost, code, opts = {}) {
    this.opts = opts; this.code = code; this.scripts = parse(code); this.run = 0; this.speed = 1
    this.bh = blocksHost; this.sh = stageHost
    this.svg = draw(this.scripts); blocksHost.replaceChildren(this.svg)
    stageHost.classList.add('demo-stage')
    stageHost.innerHTML = '<canvas width="960" height="720"></canvas><div class="demo-vars"></div><div class="demo-keys"></div><div class="demo-note"></div>'
    this.canvas = stageHost.firstChild; this.g = this.canvas.getContext('2d')
    this.varsEl = stageHost.children[1]; this.keysEl = stageHost.children[2]; this.noteEl = stageHost.children[3]
    this.ink = document.createElement('canvas'); this.ink.width = 960; this.ink.height = 720; this.pg = this.ink.getContext('2d'); this.pg.lineCap = this.pg.lineJoin = 'round'
    this.reset()
    this.ready = this.prepare()
    this.frame = this.frame.bind(this); this.raf = requestAnimationFrame(this.frame)
  }
  async prepare() {
    const names = new Set()
    const walk = (n) => { for (const s of n.slots ?? []) { if (n.shape === '% of %' && s === n.slots[1]) names.add(s.text); if (/^touching (?!color)/.test(n.shape ?? '') && s.text) names.add(s.text); if (/^(point towards|go to|distance to|glide .* to)/.test(n.shape ?? '') && s.kind === 'text') names.add(s.text); walk(s) } for (const c of [...(n.body ?? []), ...(n.other ?? [])]) walk(c) }
    this.scripts.flat().forEach(walk)
    this.extras = [...names].filter((n) => !/mouse|edge|random|wall|front|back$/i.test(n)); if (/layer/.test(this.code)) this.extras.push('Trees')
    this.art = { hero: await sprite(this.opts.hero ?? HERO) }
    for (const n of this.extras) this.art[n] = await sprite(CAST[n.toLowerCase()] ?? n)
    this.home = await scene(this.opts.scene ?? 'Blue Sky')
    this.reset()
  }
  reset() {
    const o = this.opts.start ?? {}
    this.t = { x: 0, y: 0, dir: 90, size: 100, costume: 0, visible: true, ghost: 0, color: 0, bright: 0, style: 'all around', say: '', think: false, pen: false, penColor: 200, penSize: 4, hop: 0, squash: 0, ...o }
    this.clones = []; this.things = {}; this.pointer = null; this.patch = null
    this.vars = {}; this.shown = new Set(); this.lists = {}; this.answer = ''; this.tempo = 60; this.volume = 100; this.clock = 0
    this.checks = 0; this.asked = 0; this.pitch = undefined; this.loud = 0; this.loudAt = 0; this.quiet = 0; this.bdn = 1; this.bd = 0; this.scene = this.home; this.scene2 = null; this.fade = 0
    this.pg.clearRect(0, 0, 960, 720); this.varsEl?.replaceChildren(); this.keysEl?.replaceChildren()
    const spots = /layer/.test(this.code) ? [[34, 6]] : [[150, 0], [-150, 60], [150, 110]]
    ;(this.extras ?? []).forEach((n, i) => { this.things[n] = { x: spots[i % spots.length][0], y: spots[i % spots.length][1], show: 1 } })
    this.t0 = performance.now()
  }

  /* ---- running ---- */
  async play({ loop = true } = {}) {
    const mine = (this.token = {}); this.playing = true; this.opts.onState?.(true)
    const alive = () => { if (this.token !== mine) throw new Stop() }
    this.alive = alive
    try {
      await this.ready
      do {
        alive(); this.reset(); this.light(null)
        await this.wait(350)
        for (const s of this.scripts) await this.script(s)
        this.light(null); await this.wait(1500); this.run++
        if (!loop) break
      } while (true) // eslint-disable-line no-constant-condition
    } catch (e) { if (!(e instanceof Stop)) console.warn('demo', this.code, e) }
    if (this.token === mine) { this.playing = false; this.opts.onState?.(false) }
  }
  stop() { this.token = null; this.playing = false; this.light(null); this.opts.onState?.(false) }
  destroy() { this.stop(); cancelAnimationFrame(this.raf); this.dead = true }
  wait(ms) { const a = this.alive, end = ms / this.speed; return new Promise((r, j) => { const t0 = performance.now(); const f = () => { try { a() } catch (e) { return j(e) } performance.now() - t0 >= end ? r() : requestAnimationFrame(f) }; f() }) }
  tween(ms, f, curve = ease) { const a = this.alive, end = Math.max(16, ms / this.speed); return new Promise((r, j) => { const t0 = performance.now(); const s = () => { try { a() } catch (e) { return j(e) } const k = Math.min(1, (performance.now() - t0) / end); f(curve(k), k); k < 1 ? requestAnimationFrame(s) : r() }; s() }) }
  light(id) { this.svg.querySelectorAll('.blk.on').forEach((e) => e.classList.remove('on')); if (id === null || id === undefined) return; const e = this.svg.querySelector(`.blk[data-id="${id}"]`); e?.classList.add('on'); this.opts.onBlock?.(e) }
  note(big, tone = '') { this.noteEl.innerHTML = ''; if (big === null) return; const b = document.createElement('b'); b.textContent = big; b.className = tone; this.noteEl.append(b) }

  async script(list) {
    const head = list[0]; let body = list
    this.stopped = false
    if (head.hat) { this.light(head.id); await this.trigger(head); body = list.slice(1) }
    this.speed = 1
    try { await this.block(body, 0) } catch (e) { if (e !== 'stop') throw e }
    if (/^define/.test(head.text)) this.defined = true
    this.speed = 1
    while (this.t.fall) { this.t.fall = false }
  }
  async trigger(n) {
    const s = n.shape, a = n.slots.map((x) => x.text)
    if (/green flag/.test(s)) { this.t.flag = 1; await this.tween(500, (k) => { this.t.flag = 1 - k }); this.t.flag = 0 }
    else if (/key pressed/.test(s)) { const k = this.key(a[0]); await this.wait(250); k.classList.add('down'); await this.wait(420); k.classList.remove('down') }
    else if (/sprite clicked/.test(s)) await this.click(this.t.x, this.t.y)
    else if (/clone/.test(s)) { this.t.squash = 1; await this.tween(450, (k) => { this.t.squash = 1 - k }, back) }
    else if (/%? > %/.test(s) && /loudness/.test(n.text)) { await this.tween(1100, (_, k) => { this.loud = Math.sin(k * Math.PI) }); this.loud = 0 }
    else if (/receive/.test(s)) await this.message(a[0])
    else if (/backdrop switches/.test(s)) { await this.backdrop(a[0]) }
    else await this.wait(500)
  }
  async click(x, y) { this.pointer = { x: x + 170, y: y - 150, down: 0 }; const p = this.pointer, x0 = p.x, y0 = p.y; await this.tween(650, (k) => { p.x = x0 + (x + 14 - x0) * k; p.y = y0 + (y - 14 - y0) * k }); await this.tween(260, (_, k) => { p.down = Math.sin(k * Math.PI) }); this.t.squash = 0.6; await this.tween(260, (k) => { this.t.squash = 0.6 * (1 - k) }, back); this.pointer = null }
  async message(name) { this.mail = { name, k: 0 }; await this.tween(900, (k) => { this.mail.k = k }); this.mail = null }
  async backdrop(name) { const was = this.scene; const i = await scene(name); this.alive(); this.scene2 = i; await this.tween(600, (k) => { this.fade = k }); this.scene = i ?? was; this.scene2 = null; this.fade = 0; this.t.backdrop = name; this.bdn = (this.bdn ?? 1) + 1 }
  key(name) { let e = [...this.keysEl.children].find((x) => x.dataset.k === name); if (!e) { e = document.createElement('kbd'); e.dataset.k = name; e.textContent = KEYS[name] ?? name; this.keysEl.append(e) } return e }

  async block(list, depth) { for (const n of list) { await this.step(n, depth) } }
  async loop(n, times, depth, more) {
    const outer = this.speed
    for (let i = 0; i < times; i++) {
      this.light(n.id)
      if (more && !(await more(i))) break
      if (n.body.length === 0) { await this.wait(300); continue }
      await this.block(n.body, depth + 1)
      if (i >= 2) this.speed = Math.min(outer * 24, this.speed * (times > 12 ? 1.7 : 1.28)) // seen it: now faster
    }
    this.speed = outer; this.light(n.id)
  }
  async step(n, depth) {
    const s = n.shape.toLowerCase(), t = this.t, v = (i) => this.value(n.slots[i]), raw = (i) => n.slots[i]?.text ?? this.value(n.slots[i])
    this.light(n.id)
    const beat = 420
    const num = async (i) => Number(await v(i)) || 0
    /* control */
    if (s === 'forever') { const secs = this.opts.rounds ?? (n.body.some((b) => /say|think|clone|drum/.test(b.shape)) ? 4 : 24); await this.loop(n, secs, depth); return }
    if (/^repeat until/.test(s)) { this.need = true; await this.loop(n, 60, depth, async (i) => { const ok = await this.truth(n.slots[0], i, true); return !ok }); return }
    if (/^repeat/.test(s)) return this.loop(n, Math.min(60, await num(0)), depth)
    if (/^if .*then$/.test(s)) { const ok = await this.truth(n.slots[0], this.checks++); this.light(n.id); this.verdict(ok); await this.wait(420); if (ok) await this.block(n.body, depth + 1); else if (n.other) await this.block(n.other, depth + 1); this.note(null); return }
    if (/^wait until/.test(s)) { for (let i = 0; i < 4; i++) { const ok = await this.truth(n.slots[0], i, true); this.verdict(ok); await this.wait(500); if (ok) break } this.note(null); return }
    if (/^wait/.test(s)) { const x = await num(0); this.ring = 0; await this.tween(Math.min(1600, 250 + x * 900), (_, k) => { this.ring = k }); this.ring = null; this.clock += x; return }
    if (/^stop all sounds/.test(s)) { this.notes = []; this.quiet = 1; await this.wait(900); this.quiet = 0; return }
    if (/other scripts/.test(n.text)) { this.label('other scripts stop'); await this.wait(900); return }
    if (/^stop/.test(s)) { this.t.halt = 1; await this.wait(900); this.t.halt = 0; throw 'stop' }
    if (/^delete this clone/.test(s)) { await this.tween(350, (k) => { t.ghost = 100 * k }); t.visible = false; t.ghost = 0; return }
    if (/^create clone/.test(s)) { const spot = this.clones.length, c = { ...t, x: t.x, y: t.y, visible: true, say: '', pop: 0 }; this.clones.push(c); const tx = n.moved ? t.x : clampX(-200 + (spot % 5) * 100), ty = 110 - Math.floor(spot / 5) * 90, x0 = c.x, y0 = c.y, plain = !/set x/.test(this.code); await this.tween(480, (k) => { c.pop = k; if (plain) { c.x = x0 + (tx - x0) * k; c.y = y0 + (ty - y0) * k } }, back); return }
    /* events */
    if (/^broadcast/.test(s)) { await this.message(raw(0)); if (/wait/.test(s)) await this.wait(400); return }
    /* motion */
    const glide = async (x, y, ms = 620) => { const x0 = t.x, y0 = t.y, X = clampX(x), Y = clampY(y), far = Math.hypot(X - x0, Y - y0); t.walk = far > 2; await this.tween(ms, (k) => { this.line(t.x, t.y, x0 + (X - x0) * k, y0 + (Y - y0) * k); t.x = x0 + (X - x0) * k; t.y = y0 + (Y - y0) * k }); t.walk = false }
    const turn = async (to, ms = 480) => { const a = t.dir; await this.tween(ms, (k) => { t.dir = a + (to - a) * k }); t.dir = ((to + 179) % 360 + 360) % 360 - 179 }
    if (/^move/.test(s)) { const d = await num(0), r = (t.dir * Math.PI) / 180; let x = t.x + d * Math.sin(r), y = t.y + d * Math.cos(r); const small = Math.abs(d) < 25; if (depth === 0 && Math.abs(x) > 210 && !this.scripts[0].some((b) => /edge/.test(b.text))) this.label('off the edge!'); return glide(x, y, small ? 160 : 620) }
    if (/^turn right/.test(s) || s === 'turn % degrees') { const d = await num(0); return turn(t.dir + d, d < 25 ? 260 : 520) }
    if (/^turn left/.test(s)) return turn(t.dir - (await num(0)), 520)
    if (/^point in direction/.test(s)) return turn(await num(0))
    if (/^point towards/.test(s)) { const p = this.find(raw(0) ?? n.text.slice(14)); if (/mouse/.test(n.text) && depth) await this.wander(); const q = this.find(raw(0) ?? n.text.slice(14)) ?? p; let a = (Math.atan2(q.x - t.x, q.y - t.y) * 180) / Math.PI; while (a - t.dir > 180) a -= 360; while (a - t.dir < -180) a += 360; return turn(a, 260) }
    if (/^go to x/.test(s)) return glide(await num(0), await num(1), 420)
    if (/^glide % secs to x/.test(s)) { const w = await num(0); return glide(await num(1), await num(2), 300 + w * 900) }
    if (/^glide/.test(s)) { const p = this.find(n.slots[1]?.text ?? n.text); return glide(p.x, p.y, 1200) }
    if (/^go to/.test(s) && !/front|back/.test(s)) { const p = this.find(raw(0) ?? n.text); return glide(p.x, p.y, 420) }
    if (/^change x by/.test(s)) { const d = await num(0); await glide(t.x + d, t.y, Math.abs(d) < 25 ? 150 : 500); return }
    if (/^change y by/.test(s)) { const d = await num(0); await glide(t.x, t.y + d, Math.abs(d) < 25 ? 90 : 500); return }
    if (/^set x to/.test(s)) { if (/mouse/.test(n.text)) await this.wander(); return glide(await num(0), t.y, 360) }
    if (/^set y to/.test(s)) { if (/mouse/.test(n.text)) await this.wander(); return glide(t.x, await num(0), 360) }
    if (/^if on edge/.test(s)) { if (Math.abs(t.x) > 195 || Math.abs(t.y) > 140) { let d = t.dir; if (Math.abs(t.x) > 195) d = -d; if (Math.abs(t.y) > 140) d = 180 - d; t.x = Math.max(-194, Math.min(194, t.x)); t.y = Math.max(-139, Math.min(139, t.y)); t.dir = d; this.label('bounce!'); await this.wait(140) } else await this.wait(40); return }
    if (/^set rotation style/.test(s)) { t.style = raw(0); await this.wait(beat); if (n === this.scripts[0].at(-1)) { await turn(-90); await this.wait(500); await turn(90) } return }
    /* looks */
    if (/^(say|think)/.test(s)) { const val = await v(0); t.think = /^think/.test(s); t.say = String(val === true ? 'true' : val === false ? 'false' : val); t.pop = 0; await this.tween(280, (k) => { t.pop = k }, back); if (n.slots.length > 1) { await this.wait(500 + Math.min(3, await num(1)) * 550); t.say = '' } else await this.wait(depth ? 500 : 900); return }
    if (/^next costume/.test(s)) { t.costume++; await this.wait(150); return }
    if (/^switch costume/.test(s)) { t.costume = (t.costume || 0) + 1 + (String(raw(0)).length % 2); t.squash = 0.4; await this.tween(400, (k) => { t.squash = 0.4 * (1 - k) }, back); this.label(raw(0)); return }
    if (/^switch backdrop/.test(s)) return this.backdrop(raw(0))
    if (/^next backdrop/.test(s)) return this.backdrop(['forest', 'space', 'beach', 'castle'][(this.bd = (this.bd ?? 0) + 1) % 4])
    if (/^set size/.test(s) || /^change size/.test(s)) { const a = t.size, d = await num(0), z = Math.max(5, Math.min(260, /^set/.test(s) ? d : a + d)); await this.tween(Math.abs(z - a) < 20 ? 200 : 520, (k) => { t.size = a + (z - a) * k }); this.count('size', Math.round(z), '%'); return }
    if (s === 'show') { t.visible = true; const g = 100; await this.tween(380, (k) => { t.ghost = g * (1 - k) }); return }
    if (s === 'hide') { await this.tween(380, (k) => { t.ghost = Math.max(t.ghost, 100 * k) }); t.visible = false; t.ghost = 0; return }
    if (/^(change|set) % effect/.test(s) && /pitch|pan/.test(n.text)) { const d = await num(1); this.pitch = /^set/.test(s) ? d : (this.pitch ?? 0) + d; this.count(raw(0), this.pitch); await this.wait(260); return }
    if (/^(change|set) (%|\w+) effect/.test(s)) { const w = n.slots.length > 1 ? String(raw(0) || 'color') : 'color', k = /ghost/.test(n.text) ? 'ghost' : /bright/.test(n.text) ? 'bright' : 'color', d = await num(n.slots.length - 1), a = t[k], z = /^set/.test(s) ? d : a + d; void w; await this.tween(260, (q) => { t[k] = a + (z - a) * q }); return }
    if (/^clear graphic/.test(s)) { const a = { ...t }; await this.tween(350, (k) => { for (const e of ['ghost', 'bright', 'color']) t[e] = a[e] * (1 - k) }); return }
    if (/^go to (%|front|back)/.test(s) && /layer/.test(s) || /^go (%|forward|backward)/.test(s) && /layer/.test(s)) { await this.wait(500); t.front = !/back/.test(n.text); t.squash = 0.4; await this.tween(400, (k) => { t.squash = 0.4 * (1 - k) }, back); return }
    /* sound and music */
    if (/^clear sound effects/.test(s)) { this.pitch = 0; this.count('pitch', 0); await this.wait(beat); return }
    if (/^(start|play) sound/.test(s)) { this.sing(raw(0) || '', this.pitch !== undefined ? 30 + this.pitch / 6 : 0); await this.wait(/until done/.test(s) ? 1100 : 380); return }
    if (/^(change|set) volume/.test(s)) { this.volume = /^set/.test(s) ? await num(0) : this.volume + (await num(0)); this.count('volume', this.volume); await this.wait(beat); return }
    if (/^play drum/.test(s)) { const w = await num(1); t.squash = 0.35; this.sing(['boom', 'tap'][((await num(0)) + 1) % 2]); await this.tween((180 + w * 700) * (60 / this.tempo), (k) => { t.squash = 0.35 * (1 - k) }); return }
    if (/^play note/.test(s)) { const p = await num(0), w = await num(1); t.hop = 1; this.sing('', p); await this.tween(260 + w * 700, (_, k) => { t.hop = Math.sin(k * Math.PI) * (p - 50) * 1.6 }); t.hop = 0; return }
    if (/^rest/.test(s)) { await this.wait(200 + (await num(0)) * 600); return }
    if (/^set tempo/.test(s) || /^change tempo/.test(s)) { this.tempo = /^set/.test(s) ? await num(0) : this.tempo + (await num(0)); this.count('tempo', this.tempo); await this.wait(beat); return }
    /* sensing */
    if (/^ask/.test(s)) { const q = String(await v(0)); t.say = q; t.think = false; await this.tween(280, (k) => { t.pop = k }, back); const r = REPLY.find(([re]) => re.test(q)), a = r[1 + (this.run % (r.length - 1))]; await this.type(a); this.answer = a; t.say = ''; this.count('answer', a); return }
    if (/^reset timer/.test(s)) { this.clock = 0; this.t0 = performance.now(); this.count('timer', 0); await this.wait(beat); return }
    if (/^set drag mode/.test(s)) { await this.wait(300); const p = (this.pointer = { x: t.x + 160, y: t.y - 130, down: 0 }), x0 = p.x, y0 = p.y; await this.tween(600, (k) => { p.x = x0 + (t.x - x0) * k; p.y = y0 + (t.y - y0) * k }); p.down = 1; const tx = t.x, ty = t.y; await this.tween(1000, (k) => { t.x = p.x = tx + 120 * k; t.y = p.y = ty + 80 * k }); p.down = 0; await this.wait(300); this.pointer = null; return }
    /* pen */
    if (s === 'stamp') { this.pg.save(); this.actor(this.pg, this.art.hero, { ...t }, 110); this.pg.restore(); t.squash = 0.5; await this.tween(320, (k) => { t.squash = 0.5 * (1 - k) }, back); return }
    if (/^(set|change) pen %/.test(s) && /transparency/.test(n.text)) { const d = await num(1); t.penGhost = /^set/.test(s) ? d : (t.penGhost ?? 0) + d; this.count('transparency', t.penGhost); await this.wait(300); return }
    if (s === 'pen down') { t.pen = true; this.label('pen down'); await this.wait(300); return }
    if (s === 'pen up') { t.pen = false; this.label('pen up'); await this.wait(300); return }
    if (/^erase/.test(s)) { await this.tween(300, (k) => { this.ink.fade = 1 - k }); this.pg.clearRect(0, 0, 960, 720); this.ink.fade = 1; return }
    if (/^set pen size/.test(s)) { t.penSize = await num(0); this.count('pen size', t.penSize); await this.wait(300); return }
    if (/^change pen size/.test(s)) { t.penSize += await num(0); await this.wait(200); return }
    if (/^set pen color/.test(s)) { t.penHex = raw(0); await this.wait(300); return }
    if (/^change pen/.test(s)) { t.penHex = null; t.penColor += (await num(n.slots.length - 1)) * 3.6; await this.wait(60); return }
    /* variables and lists */
    if (/^show variable/.test(s)) { this.count(raw(0), this.get(raw(0))); await this.wait(700); return }
    if (/^hide variable/.test(s)) { this.count(raw(0), this.get(raw(0))); await this.wait(700); [...this.varsEl.children].find((e) => e.dataset.k === raw(0))?.remove(); await this.wait(500); return }
    if (/^set % to/.test(s)) { const k = raw(0), x = await v(1); this.vars[k] = x; this.count(k, x); await this.wait(beat); return }
    if (/^change % by/.test(s)) { const k = raw(0), d = await num(1), x = Math.round((Number(this.get(k)) + d) * 100) / 100; this.vars[k] = x; this.count(k, x, '', d); await this.wait(depth ? 220 : 520); return }
    if (/^add % to/.test(s)) { const l = this.list(raw(1), true); l.push(String(await v(0))); this.listing(raw(1), l.length - 1); await this.wait(650); return }
    if (/^(show|hide) list/.test(s)) { this.listing(raw(0)); await this.wait(800); if (/^hide/.test(s)) { [...this.varsEl.children].find((e) => e.dataset.k === raw(0))?.remove(); await this.wait(500) } return }
    if (/^insert/.test(s)) { const k = raw(2), l = this.list(k); this.listing(k); await this.wait(500); const x = String(await v(0)), i = Number(await v(1)); l.splice(i - 1, 0, x); this.listing(k, i - 1); await this.wait(900); return }
    if (/^replace item/.test(s)) { const k = raw(1), l = this.list(k), i = Number(await v(0)); this.listing(k, i - 1, true); await this.wait(700); l[i - 1] = String(await v(2)); this.listing(k, i - 1); await this.wait(800); return }
    if (/^delete all of/.test(s)) { this.lists[raw(0)] = []; this.listing(raw(0)); await this.wait(500); return }
    if (/^delete % of/.test(s)) { const l = this.list(raw(1)); this.listing(raw(1), Number(await v(0)) - 1, true); await this.wait(700); l.splice(Number(await v(0)) - 1, 1); this.listing(raw(1)); await this.wait(500); return }
    /* My Blocks */
    if (/^draw square/.test(s)) { t.pen = true; const d = await num(0); for (let i = 0; i < 4; i++) { const r = (t.dir * Math.PI) / 180; await glide(t.x + d * Math.sin(r), t.y + d * Math.cos(r), 260); await turn(t.dir + 90, 160) } return }
    if (/^reset/.test(s)) { await glide(0, -100, 420); this.vars.score = 0; this.count('score', 0); this.vars.lives = 3; this.count('lives', 3); return }
    this.label(n.text); await this.wait(750)
  }

  /* ---- values ---- */
  get(k) { if (!(k in this.vars)) { const d = this.opts.vars?.[k] ?? VARS[k] ?? 0; this.vars[k] = Array.isArray(d) ? d[this.run % d.length] : d } return this.vars[k] }
  list(k, fresh) { return (this.lists[k] ??= fresh ? [] : [...(LISTS[k] ?? ['one', 'two', 'three'])]) }
  find(name) { if (/mouse/.test(name)) return (this.pointer ??= { x: 120, y: 90, down: 0 }); if (/random/.test(name)) return { x: Math.random() * 380 - 190, y: Math.random() * 240 - 120 }; return this.things[name] ?? Object.values(this.things)[0] ?? { x: 150, y: 80 } }
  async wander() { const p = (this.pointer ??= { x: 0, y: 0, down: 0 }), a = (this.angle = (this.angle ?? 0.6) + 1.05), x0 = p.x, y0 = p.y, x = Math.cos(a) * 170, y = Math.sin(a * 1.3) * 110; await this.tween(420, (k) => { p.x = x0 + (x - x0) * k; p.y = y0 + (y - y0) * k }) }
  async value(e) {
    if (!e) return ''
    if (e.kind === 'num' || e.kind === 'text') return e.kind === 'num' && e.text !== '' ? Number(e.text) : e.text
    const s = e.shape.toLowerCase(), v = (i) => this.value(e.slots[i]), num = async (i) => Number(await v(i)) || 0
    if (s === '%') return v(0)
    if (/^% [-+*/] %$/.test(s)) { const a = await num(0), b = await num(1), o = s[2]; return Math.round((o === '+' ? a + b : o === '-' ? a - b : o === '*' ? a * b : a / (b || 1)) * 100) / 100 }
    if (/^-?% - %/.test(s)) return (await num(0)) - (await num(1))
    if (/ mod /.test(s)) { const a = await num(0), b = (await num(1)) || 1; return ((a % b) + b) % b }
    if (/^pick random/.test(s)) { const a = await num(0), b = await num(1), r = Math.round(a + Math.random() * (b - a)); this.dice = r; this.label(r); return r }
    if (/^abs of/.test(s)) { const x = Math.abs(await num(0)); this.count('abs', x); return x }
    if (/^letter/.test(s)) return String(await v(1))[(await num(0)) - 1] ?? ''
    if (/^item # of/.test(s)) { const l = this.list(e.slots[1].text), x = String(await v(0)), i = l.findIndex((y) => y.toLowerCase() === x.toLowerCase()); this.listing(e.slots[1].text, i); return i + 1 }
    if (/^length of/.test(s) && e.slots[0].kind !== 'text') return String(await v(0)).length
    if (/^direction/.test(s)) { this.count('direction', Math.round(this.t.dir)); return Math.round(this.t.dir) }
    if (s === 'size') { this.count('size', Math.round(this.t.size), '%'); return Math.round(this.t.size) }
    if (s === 'volume') { this.count('volume', this.volume); return this.volume }
    if (s === 'tempo') { this.count('tempo', this.tempo); return this.tempo }
    if (s === 'loudness') { const x = this.loudAt = (this.loudAt ?? 0) + 18; this.loud = Math.min(1, x / 60); this.count('loudness', x); return x }
    if (s === 'username') return 'mia_codes'
    if (/^current/.test(s)) return new Date().getFullYear()
    if (/^days since/.test(s)) return Math.floor((Date.now() - 946684800000) / 86400000)
    if (/^costume name/.test(s)) return ['standing', 'walking', 'resting'][this.t.costume % 3]
    if (/^backdrop number/.test(s)) return this.bdn ?? 1
    if (/^% of %/.test(s)) { const p = this.find(e.slots[1].text); return Math.round(/y/.test(e.slots[0].text) ? p.y : p.x) }
    if (/^round/.test(s)) return Math.round(await num(0))
    if (/^join/.test(s)) return `${await v(0)}${await v(1)}`
    if (/^length of/.test(s)) { const l = this.list(e.slots[0].text); this.listing(e.slots[0].text); return l.length }
    if (/^item/.test(s)) { const i = Number(await v(0)), l = this.list(e.slots[1].text); this.listing(e.slots[1].text, i - 1); return l[i - 1] ?? '' }
    if (/^x position/.test(s)) return Math.round(this.t.x)
    if (/^y position/.test(s)) return Math.round(this.t.y)
    if (/^mouse x/.test(s)) return Math.round(this.find('mouse').x)
    if (/^mouse y/.test(s)) return Math.round(this.find('mouse').y)
    if (/^answer/.test(s)) return this.answer || (this.answer = this.run % 2 ? 'Rome' : 'Paris')
    if (/^timer/.test(s)) return this.opts.vars?.timer ? this.opts.vars.timer[this.run % 2] : Math.round((performance.now() - this.t0) / 100) / 10
    if (/^costume/.test(s)) return (this.t.costume % 3) + 1
    if (/^distance/.test(s)) { const p = this.find(e.slots[0]?.text ?? 'mouse'); return Math.round(Math.hypot(p.x - this.t.x, p.y - this.t.y)) }
    if (e.kind === 'bool') return this.truth(e, this.checks++)
    if (!e.slots.length) { const x = this.get(e.shape.trim()); this.count(e.shape.trim(), x); return x }
    return 0
  }
  async truth(e, i = 0, end = false) {
    if (!e) return true
    const s = (e.shape ?? '').toLowerCase()
    if (s === '%') return this.truth(e.slots[0], i, end)
    if (/^not/.test(s)) return !(await this.truth(e.slots[0], i, end))
    if (/ and /.test(s)) { const a = await this.truth(e.slots[0], i, end); const b = await this.truth(e.slots[1], i, end); return a && b }
    if (/ or /.test(s)) { const a = await this.truth(e.slots[0], i, end); const b = await this.truth(e.slots[1], i, end); return a || b }
    if (/^% [<=>] %$/.test(s)) { const a = await this.value(e.slots[0]), b = await this.value(e.slots[1]), n = a !== '' && b !== '' && !isNaN(a) && !isNaN(b), x = n ? Number(a) : String(a).toLowerCase(), y = n ? Number(b) : String(b).toLowerCase(), o = s[2]; return o === '=' ? x === y : o === '<' ? x < y : x > y }
    if (/contains/.test(s) && e.slots[0].kind !== 'text') return String(await this.value(e.slots[0])).toLowerCase().includes(String(await this.value(e.slots[1])).toLowerCase())
    if (/contains/.test(s)) { this.listing(e.slots[0].text, 0); return true }
    if (/^key/.test(s)) { const k = this.key(e.slots[0].text), order = [...this.keysEl.children].indexOf(k), many = this.code.match(/key \[/g).length, on = many > 1 && /arrow/.test(e.slots[0].text) ? Math.floor(i / many / 5) % many === order : end ? i >= 2 : i % 8 >= 1 && i % 8 < 7; k.classList.toggle('down', on); return on }
    if (/^mouse down/.test(s)) return i % 2 === 1
    if (/^touching color/.test(s)) { const c = e.slots[0].text; const back = /repeat until <not/.test(this.code); this.patch = { c, wall: /change x/.test(this.code) }; if (back) return i < 9; return end ? i > 5 : this.run % 2 === 0 }
    if (/^touching/.test(s)) {
      const name = e.slots[0]?.text ?? '', o = this.things[name]
      if (!o) return Math.abs(this.t.x) > 190
      const chase = /point towards/.test(this.code) && end
      if (!chase) { const near = end ? i >= 3 : i % 5 === 1 || (i === 0 && !/forever|repeat/.test(this.code) && (this.run % 2 === 0 || !/ or /.test(this.code))), x0 = o.x, y0 = o.y, side = Object.keys(this.things).indexOf(name) % 2 ? -1 : 1; const X = near ? this.t.x + 46 * side : side * 150, Y = near ? this.t.y : 40 + side * 30; if (Math.hypot(X - x0, Y - y0) > 4) await this.tween(420, (k) => { o.x = x0 + (X - x0) * k; o.y = y0 + (Y - y0) * k }) }
      return Math.hypot(o.x - this.t.x, o.y - this.t.y) < 62
    }
    return Boolean(await this.value({ ...e, kind: 'round' }))
  }

  /* ---- things on the stage ---- */
  verdict(ok) { this.note(ok ? 'true' : 'false', ok ? 'yes' : 'no') }
  label(t) { this.pops ??= []; this.pops.push({ t: String(t), at: performance.now(), x: this.t.x, y: this.t.y + 60 }) }
  count(k, x, unit = '', delta) {
    let e = [...this.varsEl.children].find((c) => c.dataset.k === k)
    if (!e) { e = document.createElement('div'); e.dataset.k = k; e.innerHTML = '<span></span><b></b>'; e.firstChild.textContent = k; this.varsEl.append(e) }
    const b = e.lastChild; b.textContent = x + unit; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop')
    if (delta) this.label((delta > 0 ? '+' : '') + delta)
  }
  listing(k, hot = -1, out = false) {
    let e = [...this.varsEl.children].find((c) => c.dataset.k === k)
    if (!e) { e = document.createElement('div'); e.dataset.k = k; e.className = 'list'; e.innerHTML = '<span></span><ol></ol>'; e.firstChild.textContent = k; this.varsEl.append(e) }
    e.lastChild.replaceChildren(...this.list(k).map((x, i) => { const li = document.createElement('li'); li.textContent = x; if (i === hot) li.className = out ? 'out' : 'hot'; return li }))
  }
  sing(name, pitch) { this.notes ??= []; for (let i = 0; i < 3; i++) this.notes.push({ at: performance.now() + i * 110, x: this.t.x + 40, y: this.t.y + 30, a: Math.random() * 1.2, c: pitch ? pitch * 9 : 280 + i * 30 }); if (name && name.length < 12) this.label(name + '!') }
  async type(a) { const e = document.createElement('div'); e.className = 'demo-type'; this.sh.append(e); try { for (let i = 0; i <= a.length; i++) { e.textContent = a.slice(0, i); await this.wait(170) } await this.wait(350) } finally { e.remove() } }
  line(x0, y0, x1, y1) { const t = this.t; if (!t.pen) return; const g = this.pg; g.globalAlpha = 1 - (t.penGhost ?? 0) / 100; g.lineCap = t.penGhost ? 'butt' : 'round'; g.strokeStyle = t.penHex ?? `hsl(${t.penColor % 360} 90% 60%)`; g.lineWidth = t.penSize * 2; g.beginPath(); g.moveTo(480 + x0 * 2, 360 - y0 * 2); g.lineTo(480 + x1 * 2, 360 - y1 * 2); g.stroke() }

  frame(now) {
    if (this.dead) return
    this.raf = requestAnimationFrame(this.frame)
    if (!this.art || !this.canvas.isConnected) return
    const g = this.g, t = this.t, X = (x) => 480 + x * 2, Y = (y) => 360 - y * 2
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 960, 720)
    const back = (i, a) => { g.globalAlpha = a; g.drawImage(i, 0, 0, 960, 720); g.globalAlpha = 1 }
    if (this.scene) back(this.scene, 1)
    if (this.scene2) back(this.scene2, this.fade)
    this.axes(g)
    if (this.patch) { g.fillStyle = this.patch.c; g.beginPath(); this.patch.wall ? g.roundRect(X(90), Y(110), 110, 440, 30) : g.roundRect(X(-170), Y(-52), 680, 130, 40); g.fill() }
    g.globalAlpha = this.ink.fade ?? 1; g.drawImage(this.ink, 0, 0); g.globalAlpha = 1
    const cover = /layer/.test(this.code) && !t.front, items = () => { for (const [n, o] of Object.entries(this.things)) this.actor(g, this.art[n], { x: o.x, y: o.y + Math.sin(now / 420 + o.x) * 4, dir: 90, size: 100, costume: 0, visible: true, ghost: 0, color: 0, bright: 0 }, /layer/.test(this.code) ? 150 : 84) }
    if (!cover) items()
    for (const c of this.clones) this.actor(g, this.art.hero, { ...c, costume: c.costume }, 100, 0.55 + 0.45 * Math.min(1, c.pop))
    if (t.walk && !/costume/.test(this.code)) t.step = Math.floor(now / 130) % 2; else if (!t.walk) t.step = 0
    if (t.visible) this.actor(g, this.art.hero, { ...t, y: t.y + (t.hop || 0) + (t.walk ? 0 : Math.sin(now / 500) * 1.5), costume: t.costume + (t.step || 0) }, 110)
    if (cover) items()
    if (t.flag) { g.globalAlpha = t.flag; g.font = '150px sans-serif'; g.textAlign = 'center'; g.fillStyle = '#4CBF56'; this.flag(g, 480, 200, 2.4 - t.flag); g.globalAlpha = 1 }
    if (this.quiet) glyph(g, 'mute', 480, 170, 150, '#FFD24D', 14)
    if (this.loud) { const k = this.loud; for (let i = -3; i < 4; i++) { const hh = 30 + 90 * k * Math.abs(Math.sin(now / 90 + i * 1.3)); g.fillStyle = '#FFD24D'; g.beginPath(); g.roundRect(480 + i * 34 - 10, 120 - hh / 2, 20, hh, 10); g.fill() } }
    if (t.halt) { g.fillStyle = '#FB4D5E'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + (i * Math.PI) / 4; g.lineTo(480 + Math.cos(a) * 74, 190 + Math.sin(a) * 74) } g.fill() }
    if (t.say && t.visible) this.bubble(g, X(t.x) + 60, Y(t.y + (t.hop || 0)) - 96, t.say, t.think, t.pop ?? 1)
    if (this.ring != null) { g.lineWidth = 12; g.strokeStyle = '#FFAB19'; g.lineCap = 'round'; g.beginPath(); g.arc(X(t.x), Y(t.y) - 150, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * this.ring); g.stroke() }
    if (this.mail) { const k = this.mail.k, w = 24 + this.mail.name.length * 17; g.globalAlpha = Math.min(1, (1 - k) * 3); for (let i = 1; i < 4; i++) { g.strokeStyle = '#FFBF00'; g.lineWidth = 7; g.beginPath(); g.arc(480, 150, 60 + ((k * 3 + i) % 3) * 60, 0, 7); g.globalAlpha *= 0.75; g.stroke() } g.globalAlpha = Math.min(1, (1 - k) * 4); g.fillStyle = '#FFD24D'; g.font = "900 50px 'Nunito Variable', sans-serif"; g.textAlign = 'center'; g.strokeStyle = '#1E1338'; g.lineWidth = 11; g.lineJoin = 'round'; g.strokeText(this.mail.name, 505, 166); g.fillText(this.mail.name, 505, 166); glyph(g, 'megaphone', 505 - g.measureText(this.mail.name).width / 2 - 42, 150, 64, '#FFD24D', 10); void w; g.globalAlpha = 1 }
    if (this.pointer) { const p = this.pointer; g.save(); g.translate(X(p.x), Y(p.y)); g.scale(2.6 - p.down * 0.6, 2.6 - p.down * 0.6); g.fillStyle = '#fff'; g.strokeStyle = '#1E1338'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 21); g.lineTo(5.500, 16); g.lineTo(9, 24); g.lineTo(13, 22); g.lineTo(9.500, 14.500); g.lineTo(16.500, 14.500); g.closePath(); g.fill(); g.stroke(); g.restore() }
    this.pops = (this.pops ?? []).filter((p) => now - p.at < 900)
    for (const p of this.pops) { const k = (now - p.at) / 900; g.globalAlpha = 1 - k * k; g.font = "900 44px 'Nunito Variable', sans-serif"; g.textAlign = 'center'; g.fillStyle = '#FFD24D'; g.strokeStyle = '#1E1338'; g.lineWidth = 11; g.lineJoin = 'round'; const x = Math.max(130, Math.min(830, X(p.x))), y = Math.max(60, Y(p.y) - 40 - k * 60); g.strokeText(p.t, x, y); g.fillText(p.t, x, y); g.globalAlpha = 1 }
    this.notes = (this.notes ?? []).filter((n) => now - n.at < 1000)
    for (const n of this.notes) { const k = (now - n.at) / 1000; if (k < 0) continue; g.globalAlpha = 1 - k; glyph(g, 'note', X(n.x) + Math.sin(k * 5 + n.a) * 30 + k * 60, Y(n.y) - k * 150, 62, `hsl(${n.c} 90% 68%)`, 7); g.globalAlpha = 1 }
  }
  axes(g) {
    if (/\b[xy]\b|position/.test(this.code)) { g.strokeStyle = 'rgba(30,19,56,.5)'; g.lineWidth = 4; g.setLineDash([4, 12]); g.beginPath(); g.moveTo(20, 360); g.lineTo(940, 360); g.moveTo(480, 20); g.lineTo(480, 700); g.stroke(); g.setLineDash([]); g.fillStyle = 'rgba(30,19,56,.85)'; g.font = "900 27px 'Nunito Variable', sans-serif"; g.textAlign = 'left'; g.fillText('y 180', 492, 40); g.textAlign = 'right'; g.fillText('x 240', 944, 346)
      const t = this.t; if (t.visible) { g.textAlign = 'center'; g.font = "900 44px 'Nunito Variable', sans-serif"; const at = [`x ${Math.round(t.x)}   y ${Math.round(t.y)}`, Math.max(150, Math.min(810, 480 + t.x * 2)), Math.min(700, 360 - t.y * 2 + 136)]; g.strokeStyle = '#1E1338'; g.lineWidth = 8; g.lineJoin = 'round'; g.strokeText(...at); g.fillStyle = '#FFD24D'; g.fillText(...at) } } }
  flag(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-30, 40); g.lineTo(-30, -40); g.quadraticCurveTo(-8, -56, 6, -42); g.quadraticCurveTo(20, -30, 38, -40); g.lineTo(38, 4); g.quadraticCurveTo(20, 14, 6, 2); g.quadraticCurveTo(-8, -10, -24, 0); g.lineTo(-24, 40); g.closePath(); g.fill(); g.restore() }
  actor(g, art, a, big, k = 1) {
    if (!art?.length) return
    const c = art[((a.costume % art.length) + art.length) % art.length], s = (big * 2 / Math.max(art[0].w, art[0].h, 1)) * (a.size / 100) * k
    g.save(); g.translate(480 + a.x * 2, 360 - a.y * 2)
    if (a.style === 'left-right') { if (Math.sin((a.dir * Math.PI) / 180) < 0) g.scale(-1, 1) } else if (a.style !== "don't rotate") g.rotate(((a.dir - 90) * Math.PI) / 180)
    const q = a.squash || 0; g.scale(s * (1 + q * 0.35), s * (1 - q * 0.35))
    g.globalAlpha = Math.max(0, 1 - (a.ghost || 0) / 100)
    const f = [a.color ? `hue-rotate(${a.color * 1.8}deg)` : '', a.bright ? `brightness(${1 + a.bright / 100})` : ''].join(' ').trim(); if (f) g.filter = f
    g.drawImage(c.i, art === this.art.hero ? -c.cx : -c.w / 2, art === this.art.hero ? -c.cy : -c.h / 2, c.w, c.h); g.restore()
  }
  bubble(g, x, y, text, think, k) {
    g.save(); g.font = "800 32px 'Nunito Variable', sans-serif"
    const words = String(text).split(' '), lines = ['']; for (const w of words) { const l = lines.length - 1; if (g.measureText(lines[l] + ' ' + w).width > 340 && lines[l]) lines.push(w); else lines[l] = (lines[l] + ' ' + w).trim() }
    const w = Math.max(70, ...lines.map((l) => g.measureText(l).width)) + 48, h = lines.length * 40 + 30
    const left = x + w > 945; let bx = left ? Math.max(12, x - w - 100) : x; const by = Math.max(10, y - h)
    g.translate(left ? bx + w : bx, by + h); g.scale(k, k); g.translate(-(left ? bx + w : bx), -(by + h))
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(bx, by, w, h, 28); g.fill()
    const tx = left ? bx + w - 40 : bx + 40, d = left ? 1 : -1
    if (think) for (const [r, o] of [[10, 16], [6, 34]]) { g.beginPath(); g.arc(tx + d * o * 0.7, by + h + o * 0.7, r, 0, 7); g.fill() } else { g.beginPath(); g.moveTo(tx - 14, by + h - 2); g.lineTo(tx + d * 26, by + h + 28); g.lineTo(tx + 14, by + h - 2); g.fill() }
    g.fillStyle = '#2A1C4D'; g.textAlign = 'center'; lines.forEach((l, i) => g.fillText(l, bx + w / 2, by + 49 + i * 40)); g.restore()
  }
}

/* One demonstration for every block of the course. */
const D = {
  'set y to ()': 'set y to -110\nwait 0.5 seconds\nset y to 0',
  'direction': 'point in direction 0\nif <(direction) = 0> then\n  say [Facing up!] for 2 seconds\nend',
  'glide () secs to [mouse-pointer]': 'forever\n  glide 1 secs to [mouse-pointer]\n  wait 0.2 seconds\nend',
  'think ()': 'think [Hmm...]\nwait 1 seconds\nthink []',
  'set () effect to ()': 'set [ghost] effect to 60\nwait 0.8 seconds\nset [ghost] effect to 0',
  'go to [front] layer': 'go to [front] layer',
  'go [forward] () layers': 'go [forward] 1 layers',
  'size': 'repeat until <(size) > 150>\n  change size by 12\nend\nsay [Big enough!] for 1 seconds',
  'costume name': 'next costume\nif <(costume name) = [walking]> then\n  move 90 steps\nend',
  'backdrop number': 'next backdrop\nif <(backdrop number) = 2> then\n  say [Level 2!] for 2 seconds\nend',
  'switch backdrop to () and wait': 'switch backdrop to [space] and wait\nsay [Ready!] for 2 seconds',
  'set volume to () %': 'set volume to 50 %\nstart sound [pop]',
  'volume': 'set volume to 90 %\nif <(volume) > 80> then\n  say [Loud!] for 1 seconds\nend',
  'change [pitch] effect by ()': 'repeat 6\n  change [pitch] effect by 60\n  start sound [pop]\nend',
  'set [pitch] effect to ()': 'set [pitch] effect to 300\nstart sound [pop]\nwait 0.6 seconds\nset [pitch] effect to -200\nstart sound [pop]',
  'clear sound effects': 'set [pitch] effect to 300\nstart sound [pop]\nclear sound effects\nstart sound [pop]',
  'when [loudness] > ()': 'when [loudness] > 30\nsay [Too loud!] for 2 seconds',
  'stop [other scripts in sprite]': 'move 60 steps\nstop [other scripts in sprite]\nmove 60 steps',
  'mouse down?': 'forever\n  if <mouse down?> then\n    change size by 12\n  end\nend',
  'loudness': 'forever\n  if <(loudness) > 40> then\n    say [I hear you!] for 1 seconds\n  end\nend',
  'username': 'say (join [Hello ] (username)) for 2 seconds',
  'current [year]': 'say (current [year]) for 2 seconds',
  'days since 2000': 'set [today] to (days since 2000)',
  '[x position] of ()': 'set [target x] to ([x position] of [Ball])\nset x to (target x)',
  'set drag mode ()': 'set drag mode [draggable]',
  'letter () of ()': 'say (letter 1 of [apple]) for 2 seconds',
  'length of ()': 'say (length of (answer)) for 2 seconds',
  '() contains ()?': 'ask [What is your name?] and wait\nif <(answer) contains [M]?> then\n  say [Hi, M!] for 2 seconds\nend',
  'abs of ()': 'set [gap] to (abs of (-40))',
  'insert () at () of []': 'insert [Ava 99] at 1 of [high scores]',
  'replace item () of [] with ()': 'replace item 1 of [scores] with 50',
  'item # of () in []': 'say (item # of [dog] in [animals]) for 2 seconds',
  'show list []': 'show list [high scores]',
  'hide list []': 'hide list [high scores]',
  'stamp': 'repeat 5\n  stamp\n  change x by 60\nend',
  'change pen size by ()': 'pen down\nrepeat 12\n  change pen size by 1.5\n  move 22 steps\nend',
  'set pen [transparency] to ()': 'pen down\nmove 90 steps\nset pen [transparency] to 60\nmove 90 steps',
  'change tempo by ()': 'repeat 6\n  play drum (1) for 0.25 beats\n  change tempo by 60\nend',
  'tempo': 'set tempo to 240\nif <(tempo) > 200> then\n  say [Super fast!] for 1 seconds\nend',
  'move () steps': 'when green flag clicked\nmove 50 steps\nwait 0.3 seconds\nmove 50 steps', 'turn right () degrees': 'repeat 4\n  turn right 90 degrees\n  wait 0.3 seconds\nend', 'turn left () degrees': 'repeat 4\n  turn left 90 degrees\n  wait 0.3 seconds\nend', 'turn () degrees': 'repeat 12\n  turn right 15 degrees\nend',
  'point in direction ()': 'point in direction 0\nwait 0.4 seconds\npoint in direction 90\nwait 0.4 seconds\npoint in direction 180', 'point towards ()': 'point towards [Earth]\nmove 90 steps', 'point towards [mouse-pointer]': 'forever\n  point towards [mouse-pointer]\nend', 'go to x: () y: ()': 'go to x: 120 y: 80\nwait 0.4 seconds\ngo to x: 0 y: 0', 'go to [random position]': 'repeat 5\n  go to [random position]\n  wait 0.3 seconds\nend', 'go to [mouse-pointer]': 'repeat 5\n  go to [mouse-pointer]\n  wait 0.2 seconds\nend',
  'glide () secs to x: () y: ()': 'glide 1 secs to x: 140 y: 60\nglide 1 secs to x: -140 y: -60', 'glide () secs to [random position]': 'repeat 4\n  glide 1 secs to [random position]\nend', 'change x by ()': 'repeat 8\n  change x by 20\nend', 'change y by ()': 'repeat 6\n  change y by -20\nend', 'set x to ()': 'set x to 150\nwait 0.4 seconds\nset x to 0', 'x position': 'repeat 14\n  change x by 20\n  if <(x position) > 200> then\n    set x to -200\n  end\nend', 'y position': 'repeat 10\n  change y by -20\n  if <(y position) < -120> then\n    set y to 120\n  end\nend',
  'if on edge, bounce': 'forever\n  move 24 steps\n  if on edge, bounce\nend', 'set rotation style ()': 'set rotation style [left-right]\nforever\n  move 24 steps\n  if on edge, bounce\nend',
  'say () for () seconds': 'say [Hello!] for 2 seconds', 'say ()': 'say [Hello!]\nwait 1 seconds\nsay []', 'think () for () seconds': 'think [Hmm...] for 2 seconds', 'switch costume to ()': 'switch costume to [jump]\nwait 0.6 seconds\nswitch costume to [walk]', 'next costume': 'forever\n  next costume\n  wait 0.2 seconds\nend', 'costume number': 'next costume\nif <(costume number) = 2> then\n  say [Costume 2!] for 1 seconds\nend', 'switch backdrop to ()': 'switch backdrop to [forest]\nwait 1 seconds\nswitch backdrop to [castle]', 'next backdrop': 'repeat 3\n  next backdrop\n  wait 0.8 seconds\nend', 'when backdrop switches to ()': 'when backdrop switches to [forest]\nsay [I love trees!] for 2 seconds',
  'set size to () %': 'set size to 50 %\nwait 0.4 seconds\nset size to 150 %', 'change size by ()': 'repeat 5\n  change size by 15\nend', show: 'hide\nwait 0.6 seconds\nshow', hide: 'show\nwait 0.6 seconds\nhide', 'change [ghost] effect by ()': 'repeat 10\n  change [ghost] effect by 10\nend', 'change () effect by ()': 'repeat 8\n  change [color] effect by 25\nend', 'clear graphic effects': 'change [color] effect by 80\nwait 0.6 seconds\nclear graphic effects',
  'start sound ()': 'start sound [pop]\nmove 60 steps', 'play sound () until done': 'play sound [cheer] until done\nmove 60 steps', 'stop all sounds': 'start sound [music]\nwait 1 seconds\nstop all sounds', 'change volume by ()': 'repeat 5\n  change volume by -10\n  start sound [pop]\nend',
  'when green flag clicked': 'when green flag clicked\nsay [Go!] for 1 seconds\nmove 80 steps', 'when [] key pressed': 'when [space] key pressed\nchange y by 70\nchange y by -70', 'when this sprite clicked': 'when this sprite clicked\nsay [That tickles!] for 2 seconds', 'broadcast ()': 'broadcast [game-over]\n\nwhen I receive [game-over]\nsay [Game over] for 2 seconds', 'broadcast () and wait': 'broadcast [intro] and wait\nsay [Now we play!] for 2 seconds', 'when I receive ()': 'when I receive [game-over]\nsay [I heard it!] for 2 seconds',
  'wait () seconds': 'move 60 steps\nwait 1 seconds\nmove 60 steps', 'wait until <>': 'wait until <touching [Goal]?>\nsay [You made it!] for 2 seconds', 'repeat ()': 'repeat 4\n  move 80 steps\n  turn right 90 degrees\nend', forever: 'forever\n  if <key [right arrow] pressed?> then\n    change x by 12\n  end\nend', 'repeat until <>': 'repeat until <touching [Goal]?>\n  point towards [Goal]\n  move 12 steps\nend\nsay [Found it!] for 2 seconds', 'if <> then': 'if <touching [Enemy]?> then\n  change [lives] by -1\nend', 'if <> then else': 'ask [What is the capital of France?] and wait\nif <(answer) = [Paris]> then\n  say [Correct!] for 1 seconds\nelse\n  say [Try again] for 1 seconds\nend',
  'stop [all]': 'move 40 steps\nmove 40 steps\nstop all', 'stop [this script]': 'move 60 steps\nstop [this script]', 'when I start as a clone': 'when I start as a clone\nshow\nglide 1 secs to x: 150 y: 90', 'create clone of ()': 'repeat 5\n  create clone of [myself]\n  wait 0.3 seconds\nend', 'delete this clone': 'when I start as a clone\nglide 1 secs to x: 0 y: -140\ndelete this clone',
  'touching ()?': 'forever\n  if <touching [Enemy]?> then\n    say [Ouch!] for 1 seconds\n  end\nend', 'touching color ()?': 'if <touching color [#22C55E]?> then\n  say [On the grass!] for 2 seconds\nend', 'key () pressed?': 'forever\n  if <key [right arrow] pressed?> then\n    change x by 12\n  end\nend', 'distance to ()': 'forever\n  point towards [mouse-pointer]\n  if <(distance to [mouse-pointer]) < 120> then\n    say [Close!] for 1 seconds\n  end\nend', 'mouse x': 'forever\n  set x to (mouse x)\nend', 'mouse y': 'forever\n  set y to (mouse y)\nend',
  'ask () and wait': 'ask [What is your name?] and wait\nsay (join [Hello ] (answer)) for 2 seconds', answer: 'ask [What is your name?] and wait\nsay (join [Hello ] (answer)) for 2 seconds', timer: 'if <(timer) > 30> then\n  say [Time is up!] for 1 seconds\n  stop all\nend', 'reset timer': 'reset timer\nwait 1 seconds\nsay (timer) for 2 seconds',
  '() + ()': 'set [score] to 10\nset [score] to ((score) + (5))', '() - ()': 'set [lives] to 3\nset [lives] to ((lives) - (1))', '() * ()': 'set [coins] to 3\nset [score] to ((coins) * (10))', '() / ()': 'set [score] to 20\nset [half] to ((score) / (2))', '() mod ()': 'set [score] to 10\nif <((score) mod (5)) = 0> then\n  change [speed] by 1\nend', 'round ()': 'say (3.7) for 1 seconds\nsay (round (3.7)) for 2 seconds', '() < ()': 'if <(lives) < 1> then\n  say [Game over] for 2 seconds\nend', '() = ()': 'if <(answer) = [Paris]> then\n  say [Correct!] for 2 seconds\nend', '() > ()': 'if <(score) > 9> then\n  say [You win!] for 2 seconds\nend',
  '<> and <>': 'if <<touching [Goal]?> and <(score) > 9>> then\n  say [You win!] for 2 seconds\nend', '<> or <>': 'if <<touching [Enemy]?> or <touching [Spike]?>> then\n  change [lives] by -1\nend', 'not <>': 'repeat until <not <touching color [#22C55E]?>>\n  change y by 12\nend', 'join () ()': 'say (join [Hello ] [Mia]) for 2 seconds', 'pick random () to ()': 'repeat 5\n  go to x: (pick random -200 to 200) y: 80\n  wait 0.3 seconds\nend',
  'set () to ()': 'set [score] to 0\nwait 0.5 seconds\nset [score] to 5', 'change () by ()': 'set [score] to 0\nrepeat 5\n  change [score] by 1\nend', 'show variable ()': 'show variable [score]', 'hide variable ()': 'hide variable [score]', 'add () to []': 'ask [What is your name?] and wait\nadd (answer) to [names]', 'delete () of []': 'delete 1 of [names]', 'item () of []': 'say (item 1 of [questions]) for 2 seconds', 'length of []': 'say (length of [questions]) for 2 seconds', '[] contains ()?': 'if <[names] contains [Mia]?> then\n  say [Found!] for 2 seconds\nend',
  'define ()': 'define [reset player]\ngo to x: 0 y: -100\nset [score] to 0', 'custom block': 'reset player\nsay [Ready!] for 1 seconds', 'define () with inputs': 'define [draw square (size)]\nrepeat 4\n  move (size) steps\n  turn right 90 degrees\nend', 'custom block with number input': 'draw square (50)\ndraw square (110)',
  'pen down': 'pen down\nmove 90 steps\nturn right 90 degrees\nmove 90 steps', 'pen up': 'pen down\nmove 60 steps\npen up\nmove 60 steps', 'erase all': 'pen down\nmove 90 steps\nwait 0.5 seconds\nerase all', 'set pen color to ()': 'set pen color to [#ff3355]\npen down\nmove 120 steps', 'set pen size to ()': 'set pen size to 10\npen down\nmove 120 steps', 'change pen color by ()': 'pen down\nrepeat 36\n  move 18 steps\n  turn right 10 degrees\n  change pen color by 5\nend',
  'play drum () for () beats': 'repeat 4\n  play drum (1) for 0.25 beats\n  play drum (2) for 0.25 beats\nend', 'play note () for () beats': 'play note (60) for 0.5 beats\nplay note (64) for 0.5 beats\nplay note (67) for 0.5 beats', 'set tempo to ()': 'set tempo to 160\nrepeat 4\n  play drum (1) for 0.25 beats\nend', 'rest for () beats': 'repeat 4\n  play drum (1) for 0.25 beats\n  rest for 0.5 beats\nend',
}
export const demoCode = (key, fallback) => D[key] ?? fallback
export const demoStart = (code) => (/repeat (4|\(sides\)|3)\n\s+(repeat|move 1?[0-9]0|move \(size)/.test(code) || /draw square/.test(code) ? { x: -50, y: 50, size: 60 } : /change x by|^move|clicked\nmove|pen size by/m.test(code) ? { x: -150, y: 0 } : /change y by -/.test(code) ? { x: 0, y: 120 } : {})
