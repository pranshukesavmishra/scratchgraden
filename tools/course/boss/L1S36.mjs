import { C, pic, rnd } from '../../art/draw.mjs'
import { card, spot } from './kit6.mjs'
const MAP = [['############', '#..........#', '#..........#', '#......#...#', '#......#...#', '#......#...#', '#..........#', '#..........#', '############'], ['############', '#....#.....#', '#....#.....#', '#....#..#..#', '#....#..#..#', '#.......#..#', '#.......#..#', '#..#....#..#', '############'], ['############', '#..........#', '#..........#', '#######....#', '#..........#', '#....#######', '#..........#', '#..........#', '############']]
const TEE = [[2, 4], [2, 2], [1, 1.5]], CUP = [[10, 4], [9.6, 6], [10, 6.5]], PAR = [2, 4, 5]
const WATER = [[[4, 1, 2, 1.2]], [[6, 0.8, 1.4, 1.3], [1, 6.2, 1.6, 1.4]], [[5, 0.8, 2, 1], [9.4, 4, 1.2, 1]]], SAND = [[[4, 6, 2.6, 1.6]], [[9, 2.4, 2, 1.5]], [[2.4, 6.2, 2, 1.4]]]
const blob = (list, f, edge, more) => pic(480, 360, (p) => list.forEach(([c, r, w, h], i) => { const x = c * 40, y = r * 40, W = w * 40, H = h * 40, q = rnd(i + 3); p.rect(x + 2, y + 2, W - 4, H - 4, Math.min(W, H) * 0.42, f, edge, 4); for (let k = 0; k < W * H / 260; k++) more(p, x + 12 + q() * (W - 26), y + 11 + q() * (H - 22)) }))
const lawn = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#5CC46A', '#48B05B']); for (let c = 0; c < 12; c++) for (let r = 0; r < 9; r++) if ((c + r) % 2) p.rect(c * 40, r * 40, 40, 40, 0, 'rgba(255,255,255,0.07)'); const q = rnd(12); for (let i = 0; i < 70; i++) { const x = q() * 480, y = q() * 360; p.path(`M${x} ${y}l-3 -6M${x + 2} ${y}l2 -7`, null, 'rgba(20,90,40,0.28)', 1.8) } })
const num = (n, c) => pic(44, 34, (p) => p.text(`${n}`, 22, 27, 27, c, { stroke: C.ink, sw: 1.4 }))
const at = ([c, r]) => { const [x, y] = spot(c, r); return `x: ${Math.round(x)} y: ${Math.round(y)}` }
const byHole = (list, k = '') => list.map((s, i) => `${k}if <(hole) = ${i + 1}> then\n${k}  ${s}\n${k}end`).join('\n')
const Num = (name, x, y, value, size, when) => ({ name, from: 'Number', costume: 'n0', x, y, size, visible: false, code: `
when green flag clicked
forever
  switch costume to ((${value}) + 1)
  if <${when}> then
    go to [front] layer
    show
  else
    hide
  end
end` })
// the test robot tries shots in its head, on the same map with the same rules, and takes the best one
const bot = `(() => {
  const M = ${JSON.stringify(MAP)}, CUP = ${JSON.stringify(CUP.map((c) => spot(...c)))}, W = ${JSON.stringify(WATER)}, S = ${JSON.stringify(SAND)}, b = s('Ball'), h = v('hole') - 1
  if (v('mode') !== 'aim' || h > 2) { window.shot = null; return { mouse: [230, 170, false] } }
  if (!window.shot) {
    const wall = (x, y) => { for (const [a, d] of [[9, 0], [-9, 0], [0, 9], [0, -9], [6.4, 6.4], [-6.4, 6.4], [6.4, -6.4], [-6.4, -6.4]]) if (M[h][Math.floor((180 - y - d) / 40)]?.[Math.floor((x + a + 240) / 40)] !== '.') return true; return false }
    const inn = (L, x, y, e) => L.some(([c, r, w, q]) => x + 240 > c * 40 - e && x + 240 < (c + w) * 40 + e && 180 - y > r * 40 - e && 180 - y < (r + q) * 40 + e)
    const cc = Math.floor((CUP[h][0] + 240) / 40), cr = Math.floor((180 - CUP[h][1]) / 40), far = { [cc + ',' + cr]: 0 }, todo = [[cc, cr]]
    for (const [c, r] of todo) for (const [a, d] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (M[h][r + d][c + a] === '.' && !((c + a) + ',' + (r + d) in far)) { far[(c + a) + ',' + (r + d)] = far[c + ',' + r] + 1; todo.push([c + a, r + d]) }
    const val = (x, y) => { const d = Math.hypot(x - CUP[h][0], y - CUP[h][1]); let n = 1e9; for (let c = 1; c < 11; c++) for (let r = 1; r < 8; r++) if (far[c + ',' + r] !== undefined) { const e = Math.hypot(x - (-220 + 40 * c), y - (160 - 40 * r)); if (e < 45) n = Math.min(n, far[c + ',' + r] * 40 + e) } return Math.min(n, far[Math.floor((x + 240) / 40) + ',' + Math.floor((180 - y) / 40)] < 2 ? d : 1e9) }
    let best = 1e9
    for (let a = 0; a < 360; a += 3) for (let q = 12; q <= 100; q += 8) { let x = b.x, y = b.y, vx = Math.sin(a * Math.PI / 180) * q * 0.13, vy = Math.cos(a * Math.PI / 180) * q * 0.13, n = null
      for (let i = 0; i < 400; i++) { x += vx; if (wall(x, y)) { x -= vx; vx *= -0.8 } y += vy; if (wall(x, y)) { y -= vy; vy *= -0.8 } const f = inn(S[h], x, y, 3) ? 0.86 : 0.97; vx *= f; vy *= f; if (inn(W[h], x, y, 8)) { n = 1e8; break } const sp = Math.hypot(vx, vy); if (Math.hypot(x - CUP[h][0], y - CUP[h][1]) < 11 && sp < 4.4) { n = -50 + sp; break } if (sp < 0.15) break }
      n ??= val(x, y); if (n < best) { best = n; window.shot = { a, q } } }
  }
  const { a, q } = window.shot, L = 60, x = b.x + Math.sin(a * Math.PI / 180) * L, y = b.y + Math.cos(a * Math.PI / 180) * L, k = window.shot
  k.n = (k.n || 0) + 1; return { mouse: [x, y, k.n > 5 && (v('power') < q - 1 || k.n < 8)] }
})()`
const go = [['mouse', 230, 170], ['wait', 0.3], ['key', 'space', 0.1], ['wait', 0.4]], still = (x, y) => [['set', 'speed x', x], ['set', 'speed y', y], ['set', 'mode', 'roll']]
export default {
  id: 'L1S36', title: 'Mini Golf', idea: 'A rolling ball is two numbers that shrink. Grass takes 3 parts of 100 away in each tick, sand takes much more, and a wall turns one of them round.',
  story: 'Three holes, one small ball. Aim well, choose your power, use the walls. And do not wake up the fish in the pond.', how: 'Aim with the mouse. Hold the button: the power goes up and down. Let go to shoot. Space starts a new round.',
  power: [],
  art: { Water: { costumes: Object.fromEntries(WATER.map((w, i) => [`water-${i + 1}`, blob(w, ['#6FD3FF', '#2E8FE0'], '#E9FBFF', (p, x, y) => p.path(`M${x} ${y}q4 -4 8 0`, null, 'rgba(255,255,255,0.7)', 2))])) }, Sand: { costumes: Object.fromEntries(SAND.map((w, i) => [`sand-${i + 1}`, blob(w, ['#FBE6A6', '#EBC971'], '#D9AE52', (p, x, y) => p.circ(x, y, 1.5, 'rgba(150,100,30,0.45)'))])) }, Number: { costumes: Object.fromEntries([...Array(37)].map((_, n) => [`n${n}`, num(n, '#FFFFFF')])) }, 'Hole Sign': { costumes: Object.fromEntries(PAR.map((q, i) => [`sign-${i + 1}`, card(250, 38, (p) => p.text(`Hole ${i + 1}`, 48, 25, 17, '#FFE27A').text(`Par ${q}`, 118, 25, 17, '#9BF0C8').text('Shots', 180, 25, 17, '#FFFFFF'))])) }, Arrow: { costumes: { arrow: pic(130, 30, (p) => p.path('M78 11H108V4L126 15L108 26V19H78Z', '#FFD94A', C.ink, 2.4)) } },
    Card: { costumes: Object.fromEntries([['start', 'Mini Golf', 'Space: start', '#FFFFFF'], ['gold', 'Master of the Green!', 'Space: play again', C.gold], ['silver', 'Well played!', 'Space: play again', '#DDE6F7'], ['bronze', 'Try to get 11', 'Space: play again', '#FFB37A']].map(([n, a, b, c], i) => [n, card(300, i ? 206 : 110, (p) => { p.text(a, 150, i ? 40 : 50, i ? 24 : 34, c); if (i) { PAR.forEach((q, k) => p.text(`Hole ${k + 1}`, 60, 74 + k * 28, 16, '#CFC2FF').text(`Par ${q}`, 140, 74 + k * 28, 16, '#9BF0C8')); p.line(30, 143, 270, 143, 'rgba(255,255,255,0.4)', 2).text('Total', 60, 168, 18, '#FFFFFF').text('Par 11', 140, 168, 16, '#9BF0C8').text(b, 150, 192, 13, '#FFE27A') } else p.text(b, 150, 82, 17, '#FFE27A') })])) } },
  scenes: { 'Golf Lawn': lawn }, backdrops: ['Golf Lawn'],
  vars: { mode: 'start', hole: 1, shots: 0, power: 0, grow: 3, 'speed x': 0, 'speed y': 0, speed: 0, 'old x': -140, 'old y': 0, 'card one': 0, 'card two': 0, 'card three': 0, total: 0, grip: 0.97 },
  stage: { sounds: ['Win'], code: `
when green flag clicked
set [mode] to [start]
set [hole] to 1
set [shots] to 0

when [space] key pressed
if <<(mode) = [start]> or <(mode) = [card]>> then
  set [hole] to 1
  set [shots] to 0
  set [mode] to [tee]
end

when green flag clicked
forever
  wait until <(mode) = [in]>
  if <(hole) = 1> then
    set [card one] to (shots)
  end
  if <(hole) = 2> then
    set [card two] to (shots)
  end
  if <(hole) = 3> then
    set [card three] to (shots)
    set [total] to (((card one) + (card two)) + (card three))
  end
  wait 1.2 seconds
  if <(hole) = 3> then
    set [mode] to [card]
    start sound [Win]
  else
    change [hole] by 1
    set [shots] to 0
    set [mode] to [tee]
  end
end` },
  sprites: [
    { name: 'Sand', from: 'Sand', x: 0, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
forever
  switch costume to (hole)
end` },
    { name: 'Water', from: 'Water', x: 0, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
forever
  switch costume to (hole)
end` },
    { name: 'Walls', from: 'Golf Walls', costumes: ['hole-1', 'hole-2', 'hole-3'], x: 0, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
forever
  switch costume to (hole)
end` },
    { name: 'Cup', from: 'Golf Ball', costume: 'hole', x: spot(...CUP[0])[0], y: spot(...CUP[0])[1], code: `
when green flag clicked
forever
${byHole(CUP.map((c) => `go to ${at(c)}`), '  ')}
end` },
    { name: 'Ball', from: 'Golf Ball', costume: 'ball', x: Math.round(spot(...TEE[0])[0]), y: Math.round(spot(...TEE[0])[1]), sounds: ['Pop', 'Tap Snare', 'Splash', 'Coin'], code: `
when green flag clicked
go to ${at(TEE[0])}
set size to 100 %
clear graphic effects
forever
  if <(mode) = [tee]> then
${byHole(TEE.map((c) => `go to ${at(c)}`), '    ')}
    set size to 100 %
    clear graphic effects
    wait until <not <mouse down?>>
    set [mode] to [aim]
  end
  if <(mode) = [roll]> then
    change x by (speed x)
    if <touching [Walls] ?> then
      change x by (0 - (speed x))
      set [speed x] to ((speed x) * -0.8)
      start sound [Tap Snare]
    end
    change y by (speed y)
    if <touching [Walls] ?> then
      change y by (0 - (speed y))
      set [speed y] to ((speed y) * -0.8)
      start sound [Tap Snare]
    end
    if <touching [Sand] ?> then
      set [grip] to 0.86
    else
      set [grip] to 0.97
    end
    set [speed x] to ((speed x) * (grip))
    set [speed y] to ((speed y) * (grip))
    set [speed] to ([sqrt] of (((speed x) * (speed x)) + ((speed y) * (speed y))))
    if <(distance to [Cup]) < 13> then
      if <(speed) < 5> then
        set [mode] to [in]
        start sound [Coin]
        go to [Cup]
        repeat 8
          change size by -8
        end
        set [ghost] effect to 100
      end
    else
      if <touching [Water] ?> then
        set [mode] to [splash]
        start sound [Splash]
        repeat 6
          change [ghost] effect by 15
          change size by -6
        end
        go to x: (old x) y: (old y)
        set size to 100 %
        clear graphic effects
        change [shots] by 1
        set [mode] to [aim]
      end
    end
    if <<(speed) < 0.15> and <(mode) = [roll]>> then
      set [mode] to [aim]
    end
  end
end

when green flag clicked
forever
  wait until <<(mode) = [aim]> and <mouse down?>>
  set [old x] to (x position)
  set [old y] to (y position)
  set [power] to 0
  set [grow] to 3
  repeat until <not <mouse down?>>
    change [power] by (grow)
    if <<(power) > 99> or <(power) < 1>> then
      set [grow] to (0 - (grow))
    end
  end
  if <(power) > 5> then
    point towards [mouse-pointer]
    set [speed x] to (([sin] of (direction)) * ((power) * 0.13))
    set [speed y] to (([cos] of (direction)) * ((power) * 0.13))
    set [speed] to 9
    point in direction 90
    change [shots] by 1
    start sound [Pop]
    set [power] to 0
    set [mode] to [roll]
  end
end` },
    { name: 'Arrow', from: 'Arrow', x: Math.round(spot(...TEE[0])[0]), y: Math.round(spot(...TEE[0])[1]), visible: false, code: `
when green flag clicked
hide
forever
  if <(mode) = [aim]> then
    go to [Ball]
    point towards [mouse-pointer]
    set size to (60 + (power))
    set [color] effect to (0 - ((power) * 0.27))
    show
  else
    hide
  end
end` },
    { name: 'Flag', from: 'Golf Ball', costume: 'pin', x: spot(...CUP[0])[0], y: spot(...CUP[0])[1] + 3, code: `
when green flag clicked
clear graphic effects
forever
  go to [Cup]
  change y by 3
  if <(mode) = [in]> then
    repeat 10
      change y by 3
      change [ghost] effect by 6
    end
    wait until <not <(mode) = [in]>>
    clear graphic effects
  end
end` },
    { name: 'Hole Sign', from: 'Hole Sign', x: -104, y: 163, size: 95, code: `
when green flag clicked
forever
  switch costume to (hole)
end` },
    { name: 'Card', from: 'Card', costume: 'start', x: 0, y: 6, code: `
when green flag clicked
forever
  if <(mode) = [start]> then
    switch costume to [start]
    go to [front] layer
    show
  else
    if <(mode) = [card]> then
      if <(total) < 12> then
        switch costume to [gold]
      else
        if <(total) < 17> then
          switch costume to [silver]
        else
          switch costume to [bronze]
        end
      end
      go to [front] layer
      go [backward] (4) layers
      show
    else
      hide
    end
  end
end` },
    Num('Shots', -20, 163, 'shots', 72, 'not <(mode) = [card]>'),
    ...[1, 2, 3].map((n) => Num(`Card ${n}`, 80, 67 - n * 28, `card ${['one', 'two', 'three'][n - 1]}`, 72, '(mode) = [card]')), Num('Card Total', 80, -54, 'total', 90, '(mode) = [card]'),
  ],
  steps: [
    { title: 'Aim', do: 'In the mode aim the arrow sits on the ball and points towards the mouse. In all other modes it hides.' },
    { title: 'Power', do: 'While the mouse button is down, power goes up to 100, then down to 0, and up again. The arrow grows and turns red. You let go: that is your shot.' },
    { title: 'Shoot', do: 'Split the direction into two speeds. Sin gives the part to the side, cos gives the part up. Then set mode to roll and count the shot.', code: 'set [speed x] to (([sin] of (direction)) * ((power) * 0.13))' },
    { title: 'Roll and stop', do: 'In each tick add the speeds to x and y, then multiply both by 0.97. Slower than 0.15? The ball lies still and mode is aim again.' },
    { title: 'Bounce', do: 'Move x alone first. Touching a wall? Go back and turn speed x round, times -0.8. Then the same for y. Only this way you know which speed must turn.', code: 'change x by (speed x)\nif <touching [Walls] ?> then\n  change x by (0 - (speed x))\n  set [speed x] to ((speed x) * -0.8)\nend' },
    { title: 'Sand and water', do: 'On sand grip is 0.86 and not 0.97. In water the ball sinks, comes back to old x and old y, and you pay one shot more.' },
    { title: 'The cup', do: 'Near the cup and slower than 5: the ball drops. Faster: it flies over it. So a strong shot is not a good shot.' },
    { title: 'Three holes', do: 'Remember the shots of this hole, then hole plus 1. Walls, sand, water, cup and tee all ask the variable hole for their place.' },
    { title: 'The card', do: 'After hole 3 add everything up. 11 is par. Show the three numbers, the total, and a word for the player.' },
  ],
  hints: ['The ball gets stuck in a wall? Go back first, then turn the speed.', 'Up and down are mixed up? Direction 0 is up in Scratch, so sin is for x and cos for y.', 'The first click starts the shot at once? Wait until the mouse button is up before you go to aim.', 'The ball never stops? 0.97 again and again gets small, but never 0. You need a limit.', 'A shot after the water starts at the wrong place? Save old x and old y before you shoot.'],
  extra: ['Add a windmill: a turning bar that knocks the ball away.', 'Build a fourth hole with a tunnel: in here, out there.', 'Two players, one after the other, with two cards.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The arrow aims at the mouse', test: [...go, ...[[1, 0], [0, 1], [-1, -1]].map(([a, b]) => [['mouse', -140 + a * 60, b * 90], ['wait', 0.2], ['is', `s("Arrow").visible && Math.abs(((s("Arrow").dir - Math.atan2(${a * 60}, ${b * 90} - s("Ball").y) * 180 / Math.PI + 540) % 360) - 180) < 8`, 'The arrow should point to the mouse.']]).flat()] },
    { medal: 'silver', step: 3, text: 'Holding longer shoots harder, in the right direction', test: [...go, ['mouse', -60, 60], ['wait', 0.2], ['press'], ['wait', 0.4], ['release'], ['wait', 0.1], ['is', 'v("speed x") > 0.8 && v("speed y") > 0.6 && v("shots") == 1', 'The ball should fly to the mouse, and the shot should count.'], ['bot', '(window.k = Math.hypot(v("speed x"), v("speed y")), { mouse: [-60, 60, false] })', 0.05], ['until', 'v("mode") === "aim"', 8, 'The ball should stop.'], ['put', 'Ball', -140, 0], ['mouse', -60, 60], ['wait', 0.2], ['press'], ['wait', 0.8], ['release'], ['wait', 0.1], ['is', 'Math.hypot(v("speed x"), v("speed y")) > window.k * 1.4', 'A longer hold should give more speed.']] },
    { medal: 'silver', step: 4, text: 'The ball rolls slower and slower and stops', test: [...go, ['put', 'Ball', -160, -20], ...still(3, 0), ['wait', 0.4], ['is', 'v("speed x") < 2.6 && v("speed x") > 1.2 && s("Ball").x > -140', 'The speed should shrink a little in each tick.'], ['until', 'v("mode") === "aim"', 8, 'It should stop and wait for the next shot.']] },
    { medal: 'silver', step: 5, text: 'Walls turn one speed and keep the other', test: [...go, ['put', 'Ball', 10, 20], ...still(8, 2), ['until', 'v("speed x") < -3', 2, 'The wall should turn speed x round.'], ['is', 'v("speed y") > 0.8 && s("Ball").x < 42', 'Speed y should stay as it is.'], ['put', 'Ball', -160, 100], ...still(1, 8), ['until', 'v("speed y") < -3', 2, 'The top wall should turn speed y round.']] },
    { medal: 'silver', step: 6, text: 'Sand brakes, water sends you back', test: [...go, ['mouse', -60, 0], ['wait', 0.2], ['press'], ['wait', 0.3], ['release'], ['until', 'v("mode") === "aim"', 8, 'The ball should stop.'], ['put', 'Ball', -30, -94], ...still(4, 0), ['wait', 0.4], ['is', 'v("speed x") < 1.2', 'In sand the ball should get slow very fast.'], ['until', 'v("mode") === "aim"', 8, 'stops'], ['set', 'shots', 1], ['put', 'Ball', -40, 40], ...still(0, 6), ['until', 'v("mode") === "aim"', 5, 'After the water you should be able to aim again.'], ['is', 'v("shots") == 2 && s("Ball").y < 60 && s("Ball").size > 90', 'Water should cost one shot and bring the ball back.']] },
    { medal: 'gold', step: 7, text: 'Too fast flies over the cup, slow drops in', test: [...go, ['put', 'Ball', 100, 0], ['mouse', 230, 170], ...still(12, 0), ['wait', 0.35], ['is', 'v("mode") === "roll"', 'A very fast ball should not drop.'], ['put', 'Ball', 150, 0], ...still(2.4, 0), ['until', 'v("mode") === "in"', 3, 'A slow ball should drop into the cup.']] },
    { medal: 'gold', step: 8, text: 'The next hole comes, and the card remembers the last', test: [...go, ['set', 'shots', 3], ['put', 'Ball', 160, 0], ...still(1.5, 0), ['until', 'v("mode") === "aim" && v("hole") == 2', 6, 'After the cup hole 2 should start.'], ['is', 'v("card one") == 3 && v("shots") == 0 && s("Walls").costume === "hole-2" && Math.abs(s("Ball").x + 140) < 5 && Math.abs(s("Ball").y - 80) < 5', 'Shots go to the card, the ball lies on the new tee.']] },
    { medal: 'gold', step: 9, text: 'All three holes can be played, then comes the card', test: [...go, ['bot', bot, 120, 'v("mode") === "card"'], ['wait', 0.3], ['is', 'v("mode") === "card" && s("Card").visible', 'After hole 3 the card should show.'], ['is', 'v("total") == Number(v("card one")) + Number(v("card two")) + Number(v("card three")) && v("total") > 2', 'The total should be the sum of three holes.']] },
  ],
  play: [...go, ['bot', bot, 40, 'v("hole") == 2 && v("mode") === "aim"'], ['mouse', -100, 20], ['wait', 0.2], ['press'], ['wait', 0.6], ['shot'], ['release'], ['wait', 0.2], ['bot', bot, 80, 'v("hole") == 3 && v("mode") === "aim"'], ['mouse', 60, 76], ['wait', 0.2], ['shot'], ['bot', bot, 90, 'v("mode") === "card"'], ['wait', 0.4], ['is', 'v("mode") === "card" && v("total") < 17', 'the robot plays well'], ['shot']],
}
