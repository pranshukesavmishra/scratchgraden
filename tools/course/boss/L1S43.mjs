import { C, lite, dark, pic, rnd } from '../../art/draw.mjs'
/* ---- the fake 3D: a thing that is far away (in meters) is drawn with size k = 10 / (far + 10).
   Its feet are at y = 14 - 160 * k and its lane is 128 * k steps from the middle. ---- */
const I = C.ink, W = 480, H = 360
const road = (p, a, b, edge) => p.poly([[236, 166], [244, 166], [474, 360], [6, 360]], [a, b]).path('M236 166L6 360M244 166L474 360', null, edge, 4)
const city = (p, y, seed, c, lit) => { const r = rnd(seed); for (let x = -6; x < W;) { const w = 26 + r() * 34, h = 30 + r() * 80; p.rect(x, y - h, w, h + 4, 3, c); for (let a = x + 6; a < x + w - 8; a += 10) for (let b = y - h + 8; b < y - 8; b += 13) if (r() > 0.45) p.rect(a, b, 4.5, 6, 1, lit); x += w + 3 } }
const day = pic(W, H, (p) => { p.rect(0, 0, W, 170, 0, ['#5AAEFF', '#FFE3C2']).circ(384, 74, 22, ['#FFF6CF', '#FFD34D', 'r']); city(p, 168, 14, 'rgba(110,90,170,0.55)', 'rgba(255,240,190,0.8)'); p.rect(0, 166, W, 194, 0, ['#7ACB82', '#3E9A58']); road(p, '#777C9C', '#474B66', '#FFFFFF') })
const tunnel = pic(W, H, (p) => { p.rect(0, 0, W, H, 0, '#160D3A'); p.poly([[238, 162], [0, 0], [0, 360], [236, 166]], ['#1B1145', '#3B2470', 'x']).poly([[242, 162], [480, 0], [480, 360], [244, 166]], ['#3B2470', '#1B1145', 'x']).poly([[238, 162], [242, 162], [480, 0], [0, 0]], ['#2A1960', '#160D3A']); for (const [y, c] of [[40, '#7F5DF9'], [120, '#38BDF8'], [230, '#FF6AC6']]) p.path(`M238 164L0 ${y}M242 164L480 ${y}`, null, c, 2.5); p.circ(240, 164, 46, ['rgba(255,240,200,0.95)', 'rgba(255,200,120,0)', 'glow']); road(p, '#4A3F7A', '#241A4E', '#FF6AC6') })
const night = pic(W, H, (p) => { p.rect(0, 0, W, 170, 0, ['#0F0B2E', '#4A3A94']); const r = rnd(8); for (let i = 0; i < 70; i++) p.circ(r() * W, r() * 150, 0.6 + r() * 1.2, 'rgba(255,255,255,0.8)'); p.path('M404 38A30 30 0 1 0 420 92A25 25 0 0 1 404 38Z', '#FFF1C0'); city(p, 168, 6, 'rgba(30,20,80,0.9)', 'rgba(255,214,120,0.9)'); p.rect(0, 166, W, 194, 0, ['#2F6B5A', '#17402F']); road(p, '#565B86', '#2B2E52', '#8FE0FF') })
/* seen from behind */
const runner = (o) => pic(92, 104, (p) => {
  const { a = 0, b = 0, arms = 0, tr = '', tip = 0 } = o
  p.group(`${tr} rotate(${tip} 46 60)`, () => {
    for (const [x, up] of [[36, a], [56, b]]) p.line(x, 76, x, 92 - up, I, 13).line(x, 76, x, 92 - up, C.violet, 7).rect(x - 9, 90 - up, 18, 11, 5, [lite(C.pink, 0.2), '#E23FA4'], I, 2.6)
    for (const [x, s] of [[27, -1], [65, 1]]) p.line(x, 56, x + s * 9, arms ? 34 : 68 + s * (a - b) * 0.4, I, 12).line(x, 56, x + s * 9, arms ? 34 : 68 + s * (a - b) * 0.4, C.violet, 7)
    p.rect(27, 46, 38, 35, 12, ['#FFFFFF', '#CFC2FF'], I, 3).rect(33, 50, 26, 23, 7, [lite(C.sky, 0.25), '#2F8FE0'], I, 2.4).circ(46, 61, 5, ['#FFF6CF', C.gold, 'r'], I, 1.8)
    p.line(46, 12, 46, 4, I, 4).circ(46, 4.500, 4, C.gold, I, 2.4).rect(18, 10, 56, 40, 19, [lite(C.violet, 0.35), '#6440E6'], I, 3).path('M26 22Q32 14 46 14', null, '#FFFFFF', 3.5).rect(34, 30, 24, 8, 4, dark(C.violet, 0.4)).circ(40, 34, 2, '#7CF5FF').circ(52, 34, 2, '#7CF5FF')
  })
}, 46, 100)
/* one costume is one row of the road. The number of the costume is the rule. */
const wall = (p, x, free) => { p.rect(x - 54, 46, 108, 104, 10, dark(C.pink, 0.5)).rect(x - 54, 42, 108, 102, 10, [lite(C.pink, 0.25), '#D6308F'], I, 4).rect(x - 44, 52, 88, 20, 6, 'rgba(255,255,255,0.28)'); p.group(`translate(${x} 104) scale(${free} 1)`, () => p.path('M-22 -10H4V-22L28 2L4 26V14H-22Z', '#FFFFFF', I, 3)); for (const s of [-1, 1]) p.circ(x + s * 42, 134, 5, C.gold, I, 2) }
const hurdle = (p, x) => { for (const s of [-1, 1]) p.rect(x + s * 40 - 4, 118, 8, 32, 2, '#FFFFFF', I, 2.6); p.rect(x - 56, 104, 112, 24, 6, C.gold, I, 3.4); for (let i = 0; i < 4; i++) p.poly([[x - 48 + i * 28, 126], [x - 36 + i * 28, 106], [x - 24 + i * 28, 106], [x - 36 + i * 28, 126]], I) }
const gate = (p, x, w = 112) => { for (const s of [-1, 1]) p.rect(x + s * (w / 2 - 5) - 5, 30, 10, 120, 3, '#CFE6FF', I, 3); p.rect(x - w / 2, 14, w, 66, 10, [lite(C.sky, 0.25), '#1D86C9'], I, 4); for (let i = 0; i < Math.round(w / 112); i++) p.path(`M${x - w / 2 + 56 + i * 128 - 18} 34l18 14l18-14M${x - w / 2 + 56 + i * 128 - 18} 52l18 14l18-14`, null, '#FFFFFF', 7) }
const row = (make) => pic(424, 152, (p) => make(p), 212, 150), L = 84, M = 212, R = 340
const tag = (s, c, w = 150) => pic(w, 42, (p) => p.rect(2, 4, w - 4, 36, 18, dark(c, 0.45)).rect(2, 1.5, w - 4, 35, 17, [lite(c, 0.28), c], I, 2.5).rect(9, 5, w - 18, 5, 2.5, 'rgba(255,255,255,0.35)').text(s, w / 2, 27, 23, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1.1 }))
const art = {
  Runner: { costumes: { 'run-1': runner({ a: 13 }), 'run-2': runner({ a: 4, b: 5 }), 'run-3': runner({ b: 13 }), 'run-4': runner({ a: 5, b: 4 }), jump: runner({ a: 12, b: 16, arms: 1 }), slide: runner({ a: 20, b: 20, tr: 'translate(-4 44) scale(1.08 0.56)' }), hurt: runner({ a: 6, b: 12, arms: 1, tip: -24 }) } },
  Row: { costumes: {
    'free-left': row((p) => { wall(p, M, -1); wall(p, R, -1) }), 'free-middle': row((p) => { wall(p, L, 1); wall(p, R, -1) }), 'free-right': row((p) => { wall(p, L, 1); wall(p, M, 1) }),
    jump: row((p) => { for (const x of [L, M, R]) hurdle(p, x) }), slide: row((p) => gate(p, M, 380)),
    'jump-side': row((p) => { hurdle(p, L); hurdle(p, R); wall(p, M, 1) }), 'slide-middle': row((p) => { wall(p, L, 1); wall(p, R, -1); gate(p, M, 118) }) } },
  Line: { costumes: { line: pic(150, 40, (p) => p.rect(6, 2, 9, 36, 3, 'rgba(255,255,255,0.9)').rect(135, 2, 9, 36, 3, 'rgba(255,255,255,0.9)'), 75, 38) } },
  Side: { costumes: {
    day: pic(620, 210, (p) => { for (const [x, s] of [[70, 1], [550, -1]]) p.rect(x - 4, 40, 8, 168, 2, '#39406B').path(`M${x} 44q0-20 ${s * 34}-20`, null, '#39406B', 7).circ(x + s * 38, 26, 13, ['#FFF6CF', C.gold, 'r'], I, 2.4).circ(x - s * 34, 172, 34, ['#6BDC84', '#279A55'], '#1C6B41', 3) }, 310, 208),
    tunnel: pic(500, 262, (p) => p.path('M14 260V70Q14 14 80 14H420Q486 14 486 70V260', null, 'rgba(127,93,249,0.35)', 24).path('M14 260V70Q14 14 80 14H420Q486 14 486 70V260', null, '#5BE0FF', 7), 250, 260),
    night: pic(620, 210, (p) => { for (const x of [60, 560]) { p.rect(x - 7, 170, 14, 38, 3, '#5E3A1E'); for (const [y, w] of [[70, 34], [110, 46], [156, 58]]) p.poly([[x, y - 50], [x - w, y + 24], [x + w, y + 24]], ['#3FA073', '#174F3A'], I, 3) } }, 310, 208) } },
  Bonus: { costumes: { shield: pic(60, 60, (p) => p.circ(30, 30, 27, ['rgba(255,255,255,0.95)', C.mint, 'r'], I, 3).path('M30 13L43 18Q43 38 30 47Q17 38 17 18Z', '#FFFFFF', I, 2.8).path('M24 29l5 6l8-11', null, C.mint, 4)), magnet: pic(60, 60, (p) => p.circ(30, 30, 27, ['rgba(255,255,255,0.95)', C.gold, 'r'], I, 3).path('M18 42V28A12 12 0 0 1 42 28V42', null, I, 13).path('M18 42V28A12 12 0 0 1 42 28V42', null, C.red, 7.5).path('M18 43v-6M42 43v-6', null, '#FFFFFF', 7)) } },
  Bubble: { costumes: { bubble: pic(112, 116, (p) => p.oval(56, 58, 52, 54, ['rgba(200,255,235,0.02)', 'rgba(52,211,153,0.20)', 'r'], 'rgba(200,255,235,0.9)', 3).path('M26 34Q36 18 54 16', null, '#FFFFFF', 5)) } },
  Shadow: { costumes: { shadow: pic(70, 18, (p) => p.oval(35, 9, 33, 8, 'rgba(10,4,30,0.38)')) } },
  Bar: { costumes: { bar: pic(480, 40, (p) => { for (const [x, w] of [[6, 146], [160, 110], [328, 146]]) p.rect(x, 5, w, 32, 15, 'rgba(10,4,30,0.4)').rect(x, 3, w, 31, 15, ['#3A2C72', '#241A4E'], '#9C86FF', 2.4); p.poly([[20, 11], [31, 11], [27, 17], [36, 17], [20, 28], [24, 20], [17, 20]], C.gold, I, 1.6).oval(179, 18.500, 9, 10, ['#FFE27A', '#F5A81C'], '#9A5B00', 2.2).text('Best', 338, 25, 17, '#CFC2FF', { align: 'start' }) }) } },
  Card: { costumes: {
    ready: pic(360, 176, (p) => { p.rect(2, 6, 356, 168, 24, 'rgba(10,4,30,0.5)').rect(2, 2, 356, 166, 24, ['#3A2C72', '#241A4E'], '#9C86FF', 3).text('Tunnel Dash', 180, 48, 42, ['#FFE9A8', C.gold], { stroke: I, sw: 4 }); [['Left, right:', 'change the lane'], ['Up:', 'jump over yellow'], ['Down:', 'slide under blue'], ['Pink walls:', 'follow the arrow']].forEach(([a, b], i) => p.text(a, 142, 80 + i * 25, 18, [C.gold, C.gold, '#7CD4FF', '#FF9AD8'][i], { align: 'end' }).text(b, 152, 80 + i * 25, 18, '#FFFFFF', { align: 'start' })) }),
    over: pic(360, 176, (p) => p.rect(2, 6, 356, 168, 24, 'rgba(10,4,30,0.5)').rect(2, 2, 356, 166, 24, ['#3A2C72', '#241A4E'], '#9C86FF', 3).text('What a run!', 180, 48, 38, ['#D3F1FF', C.sky], { stroke: I, sw: 4 }).text('800 m bronze, 1600 m silver, 2600 m gold', 180, 156, 16, '#CFC2FF')) } },
  Go: { costumes: { go: tag('Space: run', C.mint) } },
}
/* ---- code that comes in several copies ---- */
const place = (x = '0', up = '') => `    set [k] to (10 / ((far) + 10))
    go to x: ${x === '0' ? '0' : `(((${x}) - 2) * (128 * (k)))`} y: ${up ? `((14 - (160 * (k))) + (${up} * (k)))` : '(14 - (160 * (k)))'}
    set size to ((k) * 100) %`
const only = (test) => `when green flag clicked\nforever\n  if ${test} then\n    show\n  else\n    hide\n  end\nend`
const rowSprite = (n) => ({ name: 'Row ' + n, from: 'Row', x: 0, y: 0, size: 12, visible: false, vars: { far: 60 + 50 * n, k: 0, kind: 1 }, sounds: ['Crash Cymbal', 'Glass Breaking'], code: `
when green flag clicked
forever
  if <(state) = [ready]> then
    set [far] to ${60 + 50 * n}
    set [kind] to (pick random 1 to 5)
  end
  change [far] by (0 - (speed))
  if <(far) < -3> then
    change [far] by 200
    set [kind] to (pick random 1 to 5)
    if <(distance) > 500> then
      set [kind] to (pick random 1 to 7)
    end
    go to [back] layer${n === 1 ? '\n    set [pattern] to (pick random 1 to 3)\n    set [coin lane] to (pick random 1 to 3)' : ''}
  end
  switch costume to (kind)
  if <(far) < 100> then
${place()}
    set [ghost] effect to (((far) - 60) * 2.5)
    show
  else
    hide
  end
end

when green flag clicked
forever
  if <<(state) = [run]> and <<(far) < 2> and <(far) > -2>>> then
    set [crash] to 0
    if <<(kind) < 4> and <not <(kind) = (lane)>>> then
      set [crash] to 1
    end
    if <<(kind) = 4> and <(height) < 20>> then
      set [crash] to 1
    end
    if <<(kind) = 5> and <(slide) = 0>> then
      set [crash] to 1
    end
    if <<(kind) = 6> and <<(lane) = 2> or <(height) < 20>>> then
      set [crash] to 1
    end
    if <<(kind) = 7> and <<not <(lane) = 2>> or <(slide) = 0>>> then
      set [crash] to 1
    end
    if <<(crash) = 1> and <(safe time) = 0>> then
      if <(shield) = 1> then
        set [shield] to 0
        set [safe time] to 40
        start sound [Glass Breaking]
      else
        start sound [Crash Cymbal]
        set [state] to [over]
      end
    end
  end
end` })
const coin = (i) => ({ name: 'Coin ' + i, from: 'Gold Coin', x: 0, y: 0, visible: false, vars: { far: 200, k: 0, 'my lane': 2, 'my height': 0, taken: 0, zig: [1, 2, 3, 2, 1][i - 1], arc: [0, 34, 50, 34, 0][i - 1] }, code: `
when green flag clicked
forever
  set [far] to (([far] of [Row 1]) - ${42 - 6 * i})
  if <(far) > 100> then
    set [taken] to 0
    set [my lane] to (coin lane)
    set [my height] to 0
    if <(pattern) = 2> then
      set [my height] to (arc)
    end
    if <(pattern) = 3> then
      set [my lane] to (zig)
    end
    hide
  else
    if <<(magnet time) > 0> and <(far) < 14>> then
      set [my lane] to (lane)
      set [my height] to (height)
    end
    if <<(taken) = 1> or <(far) < -3>> then
      hide
    else
${place('my lane', '((my height) + 22)').replace(/^/gm, '  ')}
      set [ghost] effect to (((far) - 60) * 2.5)
      show
    end
    if <<<(far) < 2> and <(far) > -3>> and <<(taken) = 0> and <(lane) = (my lane)>>> then
      if <<((height) - (my height)) < 32> and <((my height) - (height)) < 32>> then
        set [taken] to 1
        change [coins] by 1
        start sound [Coin]
      end
    end
  end
end` , give: 'when green flag clicked\nforever\n  next costume\n  wait 0.12 seconds\nend' })
const line = (n) => ({ name: 'Line ' + n, from: 'Line', x: 0, y: 0, size: 12, visible: false, vars: { far: 14 * n, k: 0 }, give: `
when green flag clicked
set [far] to ${14 * n}
forever
  change [far] by (0 - (speed))
  if <(far) < -3> then
    change [far] by 98
    go to [back] layer
  end
${place().replace(/^ {2}/gm, '')}
  show
end` })
const side = (n) => ({ name: 'Side ' + n, from: 'Side', x: 0, y: 0, size: 12, visible: false, vars: { far: 25 * n, k: 0 }, give: `
when green flag clicked
set [far] to ${25 * n}
forever
  change [far] by (0 - (speed))
  if <(far) < -1.5> then
    change [far] by 100
    go to [back] layer
    switch costume to (backdrop number)
  end
${place().replace(/^ {2}/gm, '')}
  set [ghost] effect to (((far) - 60) * 2.5)
  show
end` })
const digit = (name, value, n, x) => ({ name: `${name} ${n}`, from: 'Glyph', costumes: [...'0123456789'], x, y: 160, size: 55, give: `
when green flag clicked
forever
  if <(letter ${n} of (${value})) = []> then
    hide
  else
    switch costume to (letter ${n} of (${value}))
    show
  end
end` })
/* ---- a test robot: looks at the next row and answers its rule ---- */
const PLAY = `(() => { const r = [1, 2, 3, 4].map((n) => s('Row ' + n)).map((t) => ({ far: t.v('far'), kind: t.v('kind') })).filter((t) => t.far > 1).sort((a, b) => a.far - b.far)[0], keys = [], sp = v('speed'), lane = v('lane'), c = [1, 2, 3, 4, 5].map((n) => s('Coin ' + n)).filter((t) => t.v('far') > 1 && t.v('far') < 60 && t.v('far') < r.far - 5)[0]; window.t = !window.t
  let want = r.kind < 4 ? r.kind : r.kind === 6 ? (lane === 2 ? 1 : lane) : r.kind === 7 ? 2 : lane; if (c) want = c.v('my lane'); else if (r.far > 48) return keys
  if (window.t && want < lane) keys.push('left arrow'); if (window.t && want > lane) keys.push('right arrow')
  if ((r.kind === 4 || r.kind === 6) && r.far < sp * 9) keys.push('up arrow'); if ((r.kind === 5 || r.kind === 7) && r.far < sp * 9) keys.push('down arrow')
  return keys })()`
const GO = [['wait', 0.4], ['key', 'space', 0.1], ['until', 'v("state") === "run"', 3, 'Space should start the run.']]
const alone = [1, 2, 3, 4].map((n) => ['set', 'far', 90 + n, 'Row ' + n])

export default {
  id: 'L1S43', title: 'Tunnel Dash', idea: 'One number, how far away a thing is, gives its place, its size and the moment of the crash.',
  story: 'Pixel dashes through the city, into the tunnel and out into the night. The road looks deep, but it is flat like every screen. You make the third dimension with one number.', how: 'Space starts. Left and right change the lane, up jumps, down slides. The green ball is a shield, the red magnet pulls all coins.',
  power: [['<<> and <>>', 'true only when both sides are true'], ['<<> or <>>', 'true when at least one side is true'], ['(letter 1 of (meters))', 'takes one sign out of a number or a word']],
  art, scenes: { 'City Road': day, 'Tunnel Road': tunnel, 'Night Road': night }, backdrops: ['City Road', 'Tunnel Road', 'Night Road'],
  vars: { state: 'ready', speed: 1, distance: 0, meters: 0, best: 0, coins: 0, lane: 2, height: 0, 'speed y': 0, slide: 0, shield: 1, 'magnet time': 0, 'safe time': 0, crash: 0, 'next road': 500, pattern: 1, 'coin lane': 2 },
  stage: { sounds: ['Teleport2', 'Win', 'Lose'], give: `
when green flag clicked
set [state] to [ready]
set [distance] to 0
set [meters] to 0
set [coins] to 0
set [speed] to 1
switch backdrop to [City Road]

when [space] key pressed
if <not <(state) = [run]>> then
  set [state] to [ready]
  set [speed] to 1
  wait 0.1 seconds
  set [distance] to 0
  set [coins] to 0
  set [shield] to 1
  set [magnet time] to 0
  set [safe time] to 0
  set [next road] to 500
  switch backdrop to [City Road]
  set [state] to [run]
end`, code: `
when green flag clicked
forever
  if <(state) = [run]> then
    change [distance] by ((speed) / 2)
    set [speed] to (1.1 + ((distance) / 2200))
    if <(speed) > 2.3> then
      set [speed] to 2.3
    end
    if <(distance) > (next road)> then
      change [next road] by 500
      next backdrop
      start sound [Teleport2]
    end
    if <(magnet time) > 0> then
      change [magnet time] by -1
    end
    if <(safe time) > 0> then
      change [safe time] by -1
    end
  end
  if <(state) = [over]> then
    set [speed] to 0
    if <(meters) > (best)> then
      set [best] to (meters)
    end
  end
  set [meters] to (round (distance))
end` },
  sprites: [
    side(4), side(3), side(2), side(1), ...[7, 6, 5, 4, 3, 2, 1].map(line), rowSprite(4), rowSprite(3), rowSprite(2), rowSprite(1),
    ...[1, 2, 3, 4, 5].map(coin),
    { name: 'Bonus', from: 'Bonus', x: 0, y: 0, visible: false, vars: { far: 200, k: 0, kind: 3, 'my lane': 1 }, sounds: ['Magic Spell'], code: `
when green flag clicked
forever
  set [far] to (([far] of [Row 2]) - 25)
  if <(far) > 100> then
    set [kind] to (pick random 1 to 4)
    set [my lane] to (pick random 1 to 3)
    hide
  else
    if <<(kind) < 3> and <(far) > -3>> then
      switch costume to (kind)
${place('my lane', '34').replace(/^/gm, '  ')}
      show
      if <<(far) < 2> and <(lane) = (my lane)>> then
        if <(kind) = 1> then
          set [shield] to 1
        else
          set [magnet time] to 240
        end
        start sound [Magic Spell]
        set [kind] to 4
      end
    else
      hide
    end
  end
end` },
    { name: 'Shadow', from: 'Shadow', x: 0, y: -146, give: 'when green flag clicked\nforever\n  go to x: ([x position] of [Runner]) y: -146\n  set size to (100 - ((height) / 2)) %\nend' },
    { name: 'Runner', from: 'Runner', x: 0, y: -146, size: 88, rot: "don't rotate", sounds: ['Jump', 'Low Whoosh', 'Pop'], code: `
when [left arrow] key pressed
if <<(state) = [run]> and <(lane) > 1>> then
  change [lane] by -1
end

when [right arrow] key pressed
if <<(state) = [run]> and <(lane) < 3>> then
  change [lane] by 1
end

when green flag clicked
go to x: 0 y: -146
forever
  if <(state) = [ready]> then
    set [lane] to 2
    set [height] to 0
    set [speed y] to 0
    set [slide] to 0
  end
  if <(state) = [run]> then
    if <<key [up arrow] pressed?> and <<(height) = 0> and <(slide) = 0>>> then
      set [speed y] to 11
      start sound [Jump]
    end
    if <<key [down arrow] pressed?> and <(slide) = 0>> then
      set [slide] to 18
      set [speed y] to -14
      start sound [Low Whoosh]
    end
    if <(slide) > 0> then
      change [slide] by -1
    end
    change [height] by (speed y)
    change [speed y] by -1
    if <(height) < 0> then
      set [height] to 0
      set [speed y] to 0
    end
  end
  change x by (((((lane) - 2) * 128) - (x position)) / 3)
  set y to ((height) - 146)
  if <(safe time) > 0> then
    set [ghost] effect to 50
  else
    set [ghost] effect to 0
  end
end

when green flag clicked
forever
  if <(state) = [over]> then
    switch costume to [hurt]
  else
    if <(slide) > 0> then
      switch costume to [slide]
    else
      if <(height) > 0> then
        switch costume to [jump]
      else
        next costume
        if <(costume number) > 4> then
          switch costume to [run-1]
        end
        wait 0.06 seconds
      end
    end
  end
end` },
    { name: 'Bubble', from: 'Bubble', x: 0, y: -100, visible: false, code: `
when green flag clicked
forever
  go to x: ([x position] of [Runner]) y: (([y position] of [Runner]) + 44)
  if <<(shield) = 1> and <(state) = [run]>> then
    show
  else
    hide
  end
end` },
    { name: 'Bar', from: 'Bar', x: 0, y: 160 },
    ...[1, 2, 3, 4].map((n) => digit('Meters', 'meters', n, -197 + 14 * n)), ...[1, 2, 3].map((n) => digit('Coins', 'coins', n, -56 + 14 * n)), ...[1, 2, 3, 4].map((n) => digit('Best', 'best', n, 143 + 14 * n)),
    { name: 'Magnet Sign', from: 'Bonus', costumes: ['magnet'], x: -214, y: 118, size: 62, visible: false, give: only('<(magnet time) > 0>') },
    { name: 'Magnet Bar', from: 'Meter', costume: 'm20', x: -150, y: 118, size: 80, visible: false, give: only('<(magnet time) > 0>') + '\n\nwhen green flag clicked\nforever\n  switch costume to ((round ((magnet time) / 12)) + 1)\nend' },
    { name: 'Card', from: 'Card', x: 0, y: 34, give: `
when green flag clicked
forever
  if <(state) = [run]> then
    hide
  else
    switch costume to (state)
    show
  end
end` },
    { name: 'Medal', from: 'Medal', costume: 'empty', x: 0, y: 26, size: 170, visible: false, code: `
when green flag clicked
forever
  if <(state) = [over]> then
    switch costume to [empty]
    if <(meters) > 799> then
      switch costume to [bronze]
    end
    if <(meters) > 1599> then
      switch costume to [silver]
    end
    if <(meters) > 2599> then
      switch costume to [gold]
    end
    show
  else
    hide
  end
end` },
    { name: 'Go', from: 'Go', x: 0, y: -62, give: only('<not <(state) = [run]>>') },
  ],
  steps: [
    { title: 'Look at the trick', do: 'The lines and lamps already move. Open Line 1. Its variable far counts down. k is 10 / (far + 10): tiny when far is big, 1 when far is 0. k gives y and size.', code: 'set [k] to (10 / ((far) + 10))\ngo to x: 0 y: (14 - (160 * (k)))\nset size to ((k) * 100) %' },
    { title: 'Send the first row', do: 'Row 1 starts at far 110 while state is ready. Then it comes nearer by speed. Below -3 it goes back by 200 and picks a new kind. Hide it when far is above 100.' },
    { title: 'Three lanes', do: 'The arrow keys change the variable lane from 1 to 3. The Runner glides there: each time it goes a third of the way that is left.', code: 'change x by (((((lane) - 2) * 128) - (x position)) / 3)' },
    { title: 'Jump and slide', do: 'Up starts a jump with speed y 11, but only from the ground. Down starts a slide of 18 turns, and in the air it pulls you down fast. Pick the right costume.' },
    { title: 'Rules for a crash', do: 'Kind 1, 2 and 3 are free only in lane 1, 2 or 3. Kind 4: be higher than 20. Kind 5: be in a slide. Kind 6 and 7 mix two rules. Test it only when far is between 2 and -2.', code: 'if <<(kind) = 4> and <(height) < 20>> then\n  set [crash] to 1\nend' },
    { title: 'Shield', do: 'A crash costs the shield first. After that safe time counts 40 turns in which nothing can happen. Without a shield the run is over. The Bubble shows the shield.' },
    { title: 'Three more rows', do: 'Copy Row 1 three times. The rows start 50 meters apart: 110, 160, 210 and 260. Because all go back by 200, they always stay 50 apart. So it is always fair.' },
    { title: 'Coins in patterns', do: 'Coins travel with a row: far is the far of Row 1 minus their own number. Pattern 1 is a line, 2 is an arc in the air, 3 is a zigzag. A coin counts when lane and height fit.', code: 'set [far] to (([far] of [Row 1]) - 36)' },
    { title: 'Bonus things', do: 'The bonus travels in front of Row 2 and picks a kind and a lane. Shield: set shield to 1. Magnet: set magnet time to 240. While it runs, near coins jump to your lane.' },
    { title: 'Faster and faster', do: 'On the stage distance grows by half of speed, and speed grows with distance, up to 2.3. Every 500 meters the road changes. When the run is over, save the best.', code: 'set [speed] to (1.1 + ((distance) / 2200))' },
  ],
  hints: ['Does a row flicker in front of Pixel? A row that starts again must go to the back layer, because it is far away now.', 'Say far for a moment. You can see at which number the crash is tested.', 'Do you crash into a row that you passed? Test only between 2 and -2, and use safe time after a hit.', 'Set speed to 0.3 by hand while you build. Slow motion shows every mistake.', 'Are all coins in the same place? far, my lane and taken must be made for this sprite only.'],
  extra: ['Draw an eighth kind of row and write its rule.', 'Let the player pay 20 coins to go on once after a crash.', 'Add a second runner for a friend who uses A, D, W and S in the same tunnel.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'A row starts tiny, grows and comes closer', test: [...GO, ['until', 's("Row 1").visible && s("Row 1").size < 25', 6, 'Row 1 should show up tiny at the horizon.'], ['is', '(window.a = [s("Row 1").size, s("Row 1").y]).length === 2', 'Row 1 is missing.'], ['set', 'shield', 1], ['until', 'v("far", "Row 1") < 12', 8, 'The number far should count down to 0.'], ['is', 's("Row 1").size > window.a[0] * 2 && s("Row 1").y < window.a[1] - 25', 'When far gets smaller, Row 1 should get bigger and lower.']] },
    { medal: 'bronze', step: 3, text: 'Arrow keys change between three lanes', test: [...GO, ['key', 'left arrow', 0.1], ['wait', 0.4], ['is', 'v("lane") === 1 && s("Runner").x < -90', 'Left should bring the Runner to lane 1.'], ['key', 'left arrow', 0.1], ['wait', 0.3], ['is', 'v("lane") === 1', 'There is no lane 0.'], ['key', 'right arrow', 0.1], ['key', 'right arrow', 0.1], ['wait', 0.5], ['is', 'v("lane") === 3 && s("Runner").x > 90', 'Two times right should bring the Runner to lane 3.']] },
    { medal: 'silver', step: 4, text: 'Up jumps and down slides', test: [...GO, ['key', 'up arrow', 0.1], ['wait', 0.15], ['is', 'v("height") > 25 && s("Runner").y > -125', 'Up should lift the Runner off the road.'], ['until', 'v("height") === 0', 2, 'The Runner should land again.'], ['key', 'down arrow', 0.1], ['wait', 0.1], ['is', 'v("slide") > 0 && s("Runner").costume === "slide"', 'Down should start a slide.'], ['until', 'v("slide") === 0', 2, 'The slide should end by itself.']] },
    { medal: 'silver', step: 5, text: 'Free lanes are safe, walls are not', test: [...GO, ...alone, ['set', 'shield', 0], ['set', 'kind', 2, 'Row 1'], ['set', 'far', 14, 'Row 1'], ['wait', 1], ['is', 'v("state") === "run"', 'Kind 2 is free in lane 2. The run should go on.'], ...alone, ['set', 'kind', 1, 'Row 1'], ['set', 'far', 14, 'Row 1'], ['until', 'v("state") === "over"', 2, 'Kind 1 is only free in lane 1. In lane 2 the run should be over.']] },
    { medal: 'silver', step: 6, text: 'The shield takes one crash', test: [...GO, ...alone, ['set', 'shield', 1], ['set', 'kind', 5, 'Row 1'], ['set', 'far', 14, 'Row 1'], ['until', 'v("shield") === 0', 2, 'A crash should use up the shield.'], ['wait', 0.4], ['is', 'v("state") === "run"', 'With a shield the run should go on.']] },
    { medal: 'gold', step: 9, text: 'Coins count in your lane, and the magnet pulls the others', test: [...GO, ...alone, ['set', 'pattern', 1], ['set', 'coin lane', 2], ['wait', 0.2], ['set', 'kind', 2, 'Row 1'], ['set', 'far', 40, 'Row 1'], ['until', 'v("coins") > 3', 6, 'A line of coins in your lane should be collected.'], ...alone, ['set', 'far', 160, 'Row 1'], ['set', 'coins', 0], ['set', 'coin lane', 1], ['wait', 0.2], ['set', 'kind', 2, 'Row 1'], ['set', 'magnet time', 200], ['set', 'far', 40, 'Row 1'], ['until', 'v("coins") > 3', 6, 'With magnet time, coins from other lanes should come too.']] },
    { medal: 'gold', step: 10, text: 'Speed grows, the best distance stays', test: [...GO, ['wait', 0.2], ['is', '(window.v0 = v("speed")) > 0', 'Speed is missing.'], ...alone, ['set', 'distance', 1500], ['wait', 0.2], ['is', 'v("speed") > window.v0 + 0.2', 'At 1500 meters speed should be higher.'], ['set', 'shield', 0], ['set', 'kind', 1, 'Row 1'], ['set', 'far', 14, 'Row 1'], ['until', 'v("state") === "over"', 3, 'The run should end.'], ['wait', 0.2], ['is', 'v("best") > 1499', 'The best distance should be saved.'], ['key', 'space', 0.1], ['wait', 0.5], ['is', 'v("state") === "run" && v("distance") < 60 && v("best") > 1499', 'Space should start a new run and keep the best.']] },
  ],
  play: [
    ['wait', 0.6], ['is', 'v("state") === "ready" && s("Card").visible && !s("Row 1").visible', 'starts with the card'], ...GO, ['bot', PLAY, 30, 'v("coins") > 3 && v("distance") > 520 && s("Coin 3").v("far") < 12 && s("Coin 3").v("far") > 7'], ['shot'], ['bot', PLAY, 60, 'v("distance") > 700 && s("Row 3").v("far") < 14 && s("Row 3").v("far") > 7'], ['shot'],
    ['bot', PLAY, 90, 'v("distance") > 1200 && s("Row 2").v("far") < 14 && s("Row 2").v("far") > 7'], ['shot'], ['bot', PLAY, 100, 'v("distance") > 2700'], ['is', 'v("distance") > 2700 && v("state") === "run"', 'a good player gets gold'], ['set', 'magnet time', 200], ['wait', 0.2], ['shot'], ['until', 'v("state") === "over"', 20, 'standing still ends the run'], ['wait', 0.4], ['is', 's("Medal").costume === "gold" && v("best") > 2700', 'medal and best'], ['shot'],
    ['key', 'space', 0.1], ['wait', 0.4], ['is', 'v("state") === "run" && v("distance") < 60 && v("shield") === 1 && backdrop() === "City Road"', 'a new run starts clean'], ['flag'], ['wait', 0.4], ['is', 'v("state") === "ready" && v("lane") === 2', 'the flag resets'], ['shot'],
  ],
}
