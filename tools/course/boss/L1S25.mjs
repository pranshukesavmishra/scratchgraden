import { C, pic, rnd } from '../../art/draw.mjs'
import { wallPic } from '../../art/scenes.mjs'
import { card, spot, NAV } from './kit6.mjs'
const M = [['############', '#....#.....#', '#.##...###.#', '#.#..#.#...#', '#...##...#.#', '#.#....#.#.#', '#.##.#.#...#', '#....#...#.#', '############'], ['############', '#.....#....#', '#.###...##.#', '#.#...#..#.#', '#...#.##...#', '###.#....#.#', '#...#.##.#.#', '#.#.....#..#', '############']]
const GEMS = [[[4, 1], [4, 3], [1, 7], [4, 7], [7, 1], [6, 7]], [[5, 1], [3, 3], [1, 7], [8, 3], [10, 1], [7, 7]]], KEY = [[10, 1], [1, 6]], GATE = [[10, 7], [9, 7]], TORCH = [[1, 4], [4, 1]], D1 = [[[10, 3], [10, 6]], [[10, 3], [10, 6]]], D2 = [[[3, 5], [6, 5]], [[3, 7], [7, 7]]]
const at = ([c, r]) => { const [x, y] = spot(c, r); return `x: ${x} y: ${y}` }
const floor = (a, b, c) => pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, [a, b]); const q = rnd(6); for (let i = 0; i < 90; i++) p.oval(q() * 480, q() * 360, 2 + q() * 7, 1.5 + q() * 3, c); for (let i = 0; i < 16; i++) { const x = q() * 480, y = q() * 360; p.path(`M${x} ${y}l4 -11l5 11Z`, 'rgba(125,220,255,0.55)', 'rgba(255,255,255,0.5)', 1) } })
const gate = (open) => pic(40, 44, (p) => { p.path('M2 44V18Q20 -8 38 18V44Z', open ? ['#FFF3B8', '#FFC93D'] : '#2A2350', C.ink, 3); if (open) p.circ(20, 26, 16, ['rgba(255,255,255,0.9)', 'rgba(255,255,255,0)', 'glow']); else { for (const x of [10, 20, 30]) p.line(x, 10, x, 42, '#9AA3C7', 3.4); p.rect(13, 22, 14, 13, 3, C.gold, C.ink, 2).circ(20, 28, 2, C.ink) } })
const torch = pic(44, 56, (p) => { p.circ(22, 20, 20, ['rgba(255,190,70,0.75)', 'rgba(255,160,40,0)', 'glow']).path('M18 28H26L24 54H20Z', ['#B9793A', '#6E4423'], C.ink, 2.2).path('M22 4Q34 16 28 26Q22 32 16 26Q10 18 18 14Q20 10 22 4Z', ['#FFE27A', '#FF7A2E'], C.ink, 2.2) })
const eyes = pic(40, 24, (p) => { for (const x of [12, 28]) p.circ(x, 12, 11, ['rgba(255,60,80,0.8)', 'rgba(255,60,80,0)', 'glow']).circ(x, 12, 3.4, '#FF5C6E').circ(x, 11, 1.2, '#FFFFFF') })
const Gem = (n) => ({ name: `Gem ${n}`, from: 'Jewel', costume: ['pink', 'blue', 'green'][(n - 1) % 3], x: spot(...GEMS[0][n - 1])[0], y: spot(...GEMS[0][n - 1])[1], size: 74, sounds: ['Collect'], code: `
when backdrop switches to [Cave 1]
go to ${at(GEMS[0][n - 1])}
show

when backdrop switches to [Cave 2]
go to ${at(GEMS[1][n - 1])}
show

when green flag clicked
forever
  wait until <touching [Pixel] ?>
  start sound [Collect]
  change [gems] by 1
  hide
end` })
const Drone = (n, P, s) => [{ name: `Drone ${n}`, from: 'Drone', costumes: ['drone-a', 'drone-b'], x: spot(...P[0][0])[0], y: spot(...P[0][0])[1], size: 50, code: `
when green flag clicked
forever
  if <(backdrop number) = 1> then
    glide ${s} secs to ${at(P[0][1])}
    glide ${s} secs to ${at(P[0][0])}
  else
    glide ${s} secs to ${at(P[1][1])}
    glide ${s} secs to ${at(P[1][0])}
  end
end

when green flag clicked
forever
  next costume
  wait 0.1 seconds
end` }, { name: `Eyes ${n}`, from: 'Eyes', x: spot(...P[0][0])[0], y: spot(...P[0][0])[1], size: 70, code: `
when green flag clicked
forever
  go to [Drone ${n}]
end` }]
const drones = [Drone(1, D1, 2.2), Drone(2, D2, 2.2)]
const go = [NAV, ['wait', 0.3], ['key', 'space', 0.1], ['until', 'v("mode") === "play"', 2, 'Space should start the game.'], ['wait', 0.2]], P = (c) => ['put', 'Pixel', ...spot(...c)], off = [1, 2].map((n) => ['put', `Drone ${n}`, 220, 160])
// the robot plans in place and time: it sees where the drones fly and finds a way that keeps away from them
const bot = `(() => { if (v('mode') !== 'play') { window.plan = null; return [] } const m = s('Pixel'), cave = backdrop() === 'Cave 1' ? 0 : 1, w = ${JSON.stringify(M)}[cave], X = (c) => -220 + 40 * c, Y = (r) => 160 - 40 * r, W = ${JSON.stringify([D1, D2])}.map((d) => d[cave]), now = [1, 2].map((n) => s('Drone ' + n)), old = window.old || now
  const sign = now.map((d, i) => { const [a, b] = W[i], u = (d.x - old[i].x) * (b[0] - a[0]) - (d.y - old[i].y) * (b[1] - a[1]); return u ? Math.sign(u) : (window.sg || [1, 1])[i] }); window.sg = sign; window.old = now.map((d) => ({ x: d.x, y: d.y })); const p = window.plan
  if (!p || p.cave !== cave || (Math.abs(X(p.c) - m.x) < 3 && Math.abs(Y(p.r) - m.y) < 3 && time() >= p.until)) {
    let L = [1, 2, 3, 4, 5, 6].map((n) => s('Gem ' + n)).filter((g) => g.visible); if (!L.length) L = v('key') == 1 ? [s('Gate')] : [s('Key')]; const goal = L.map((g) => Math.round((g.x + 220) / 40) + '/' + Math.round((160 - g.y) / 40)), N = 90
    const F = now.map((d, i) => { const [a, b] = W[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]) * 40, v0 = len / 66; let q = Math.hypot(d.x - X(a[0]), d.y - Y(a[1])), g = sign[i]; const o = []; for (let f = 0; f <= N * 10 + 10; f++) { if (f % 5 === 0) o.push([X(a[0]) + (X(b[0]) - X(a[0])) * q / len, Y(a[1]) + (Y(b[1]) - Y(a[1])) * q / len]); q += g * v0; if (q > len) { q = len; g = -1 } if (q < 0) { q = 0; g = 1 } } return o })
    const bad = (x, y, k) => F.some((o) => Math.hypot(o[k][0] - x, o[k][1] - y) < 36), c0 = Math.round((m.x + 220) / 40), r0 = Math.round((160 - m.y) / 40), seen = {}, todo = [[c0, r0, 0, null]]; let hit = null
    for (const n of todo) { const [c, r, k] = n; if (goal.includes(c + '/' + r) && k) { hit = n; break } if (k >= N) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]]) { const e = c + a, f = r + b, id = e + '/' + f + '/' + k; if (w[f][e] === '#' || seen[id] || bad((X(c) + X(e)) / 2, (Y(r) + Y(f)) / 2, 2 * k + 1) || bad(X(e), Y(f), 2 * k + 2)) continue; seen[id] = 1; todo.push([e, f, k + 1, n]) } }
    while (hit && hit[3] && hit[3][3]) hit = hit[3]; window.plan = { cave, c: hit ? hit[0] : c0, r: hit ? hit[1] : r0, until: time() + 0.3 } }
  const dx = X(window.plan.c) - m.x, dy = Y(window.plan.r) - m.y, k = []; if (dx > 1.9) k.push('right arrow'); if (dx < -1.9) k.push('left arrow'); if (dy > 1.9) k.push('up arrow'); if (dy < -1.9) k.push('down arrow'); return k })()`
export default {
  id: 'L1S25', title: 'Cave of Lights', idea: 'What you cannot see must give a hint. Red eyes in the dark tell you: something is there, think before you go.',
  story: 'Pixel has only a small light. Somewhere in the dark lie six gems, a key and a gate. And who owns these red eyes?', how: 'Arrow keys walk. Take all six gems, then the key shows up. It opens the gate. The torch makes your light bigger. Space starts.',
  power: [['set [gems] to 0', 'a variable is a box with a number'], ['change [gems] by 1', 'makes the number bigger'], ['(gems)', 'the number in the box']],
  art: { Walls: { costumes: { 'cave-1': wallPic(M[0], '#6A5ACD', { style: 'rock' }), 'cave-2': wallPic(M[1], '#2E9E8F', { style: 'rock' }) } }, Gate: { costumes: { shut: gate(0), open: gate(1) } }, Torch: { costumes: { torch } }, Eyes: { costumes: { eyes } }, Sign: { costumes: Object.fromEntries([['ready', 'Cave of Lights', 'Space: go in'], ['won', 'Out in the light!', 'Space: play again'], ['lost', 'Lost in the dark', 'Space: try again']].map(([n, a, b]) => [n, card(280, 84, (p) => p.text(a, 140, 39, 27, n === 'won' ? '#9BF0C8' : n === 'lost' ? '#FF9AA8' : '#FFFFFF').text(b, 140, 64, 15, '#FFE27A'))])) } },
  scenes: { 'Cave 1': floor('#4A4488', '#2C2860', 'rgba(20,14,60,0.35)'), 'Cave 2': floor('#2C6B74', '#174048', 'rgba(5,40,45,0.4)') }, backdrops: ['Cave 1', 'Cave 2'],
  vars: { mode: 'ready', gems: 0, key: 0, hearts: 3, light: 1 },
  show: [{ name: 'gems', x: 8, y: 6 }],
  stage: { sounds: ['Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Cave 1]
set [mode] to [ready]
set [hearts] to 3
set [gems] to 0
set [key] to 0
forever
  if <<(mode) = [play]> and <(hearts) = 0>> then
    set [mode] to [lost]
    start sound [Lose]
  end
end

when [space] key pressed
if <not <(mode) = [play]>> then
  set [hearts] to 3
  switch backdrop to [Cave 1]
  set [mode] to [play]
end

when backdrop switches to [Cave 1]
set [gems] to 0
set [key] to 0

when backdrop switches to [Cave 2]
set [gems] to 0
set [key] to 0` },
  sprites: [
    { name: 'Walls', from: 'Walls', costumes: ['cave-1', 'cave-2'], x: 0, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
forever
  switch costume to (backdrop number)
end` },
    { name: 'Gate', from: 'Gate', costume: 'shut', x: spot(...GATE[0])[0], y: spot(...GATE[0])[1], size: 84, sounds: ['Door Closing', 'Win'], code: `
when green flag clicked
forever
  if <(backdrop number) = 1> then
    go to ${at(GATE[0])}
  else
    go to ${at(GATE[1])}
  end
  switch costume to ((key) + 1)
  if <<(key) = 1> and <touching [Pixel] ?>> then
    if <(backdrop number) = 1> then
      start sound [Door Closing]
      switch backdrop to [Cave 2]
    else
      set [key] to 0
      set [mode] to [won]
      start sound [Win]
    end
  end
end` },
    ...[1, 2, 3, 4, 5, 6].map(Gem),
    { name: 'Torch', from: 'Torch', x: spot(...TORCH[0])[0], y: spot(...TORCH[0])[1], size: 68, sounds: ['Fairydust'], code: `
when backdrop switches to [Cave 1]
go to ${at(TORCH[0])}
show

when backdrop switches to [Cave 2]
go to ${at(TORCH[1])}
show

when green flag clicked
set [light] to 1
forever
  wait until <touching [Pixel] ?>
  start sound [Fairydust]
  hide
  set [light] to 3
  wait 8 seconds
  set [light] to 2
  wait 2 seconds
  set [light] to 1
end` },
    drones[0][0], drones[1][0],
    { name: 'Pixel', from: 'Pixel Map', costumes: ['down-1', 'down-2', 'up-1', 'up-2', 'side-1', 'side-2'], x: spot(1, 1)[0], y: spot(1, 1)[1], size: 56, rot: 'left-right', sounds: ['Oops'], code: `
when green flag clicked
set rotation style [left-right]
clear graphic effects
forever
  if <(mode) = [play]> then
    if <key [right arrow] pressed?> then
      point in direction 90
      switch costume to [side-1]
      change x by 4
      if <touching [Walls] ?> then
        change x by -4
      end
    end
    if <key [left arrow] pressed?> then
      point in direction -90
      switch costume to [side-1]
      change x by -4
      if <touching [Walls] ?> then
        change x by 4
      end
    end
    if <key [up arrow] pressed?> then
      switch costume to [up-1]
      change y by 4
      if <touching [Walls] ?> then
        change y by -4
      end
    end
    if <key [down arrow] pressed?> then
      switch costume to [down-1]
      change y by -4
      if <touching [Walls] ?> then
        change y by 4
      end
    end
  end
end

when backdrop switches to [Cave 1]
go to ${at([1, 1])}

when backdrop switches to [Cave 2]
go to ${at([1, 1])}

when green flag clicked
forever
  wait until <<touching [Drone 1] ?> or <touching [Drone 2] ?>>
  if <(mode) = [play]> then
    start sound [Oops]
    change [hearts] by -1
    repeat 8
      set [ghost] effect to 70
      wait 0.1 seconds
      set [ghost] effect to 0
      wait 0.1 seconds
    end
  end
end` },
    { name: 'Dark Cover', from: 'Dark Cover', costumes: ['small', 'medium', 'large'], x: spot(1, 1)[0], y: spot(1, 1)[1], code: `
when green flag clicked
forever
  go to [Pixel]
  if <(mode) = [play]> then
    switch costume to (light)
    set [ghost] effect to 0
  else
    set [ghost] effect to 45
  end
end` },
    { name: 'Key', from: 'Room Key', costume: 'gold', x: spot(...KEY[0])[0], y: spot(...KEY[0])[1], size: 80, visible: false, sounds: ['Fairydust', 'Coin'], code: `
when green flag clicked
hide
forever
  wait until <(gems) = 6>
  if <(backdrop number) = 1> then
    go to ${at(KEY[0])}
  else
    go to ${at(KEY[1])}
  end
  show
  start sound [Fairydust]
  repeat until <<touching [Pixel] ?> or <not <(gems) = 6>>>
    turn right 6 degrees
    wait 0.1 seconds
    turn left 6 degrees
    wait 0.1 seconds
  end
  if <(gems) = 6> then
    start sound [Coin]
    set [key] to 1
  end
  hide
  wait until <not <(gems) = 6>>
end` },
    drones[0][1], drones[1][1],
    ...[1, 2, 3].map((n) => ({ name: `Heart ${n}`, from: 'Life', costumes: ['full', 'empty'], x: 134 + n * 24, y: 166, size: 66, code: `
when green flag clicked
forever
  if <(hearts) > ${n - 1}> then
    switch costume to [full]
  else
    switch costume to [empty]
  end
end` })),
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: -6, code: `
when green flag clicked
forever
  if <(mode) = [play]> then
    hide
  else
    switch costume to (mode)
    go to [front] layer
    show
  end
end` },
  ],
  steps: [
    { title: 'Walls', do: 'Walk 4 steps. Touching the walls now? Walk 4 back at once. Build one if for each arrow key, and test all four sides.', code: 'change x by 4\nif <touching [Walls] ?> then\n  change x by -4\nend' },
    { title: 'Six gems', do: 'Each gem waits until it touches Pixel. Then a sound, gems plus 1, and it hides. The gem does the work, not Pixel.' },
    { title: 'The dark', do: 'Dark Cover is a huge black picture with a hole. It goes to Pixel all the time and lies above walls, gems and drones.' },
    { title: 'Two drones', do: 'Each drone glides to one end of its way and back, for ever. Always the same way: who watches can learn it.' },
    { title: 'A fair hint', do: 'Eyes 1 always goes to Drone 1, but it lies above the dark. So you see two red dots before you see the drone.' },
    { title: 'Hearts', do: 'A drone touches Pixel: hearts minus 1. Then blink 8 times. While this script is busy blinking, nothing can take a second heart.', code: 'change [hearts] by -1\nrepeat 8\n  set [ghost] effect to 70\n  wait 0.1 seconds\n  set [ghost] effect to 0\n  wait 0.1 seconds\nend' },
    { title: 'Key and gate', do: 'With 6 gems the key shows up, and it shines through the dark. The gate looks at key: 0 is shut, 1 is open.' },
    { title: 'Torch', do: 'Light 3 for 8 seconds, then light 2 as a warning, then light 1 again. Dark Cover uses this number as its costume.' },
    { title: 'Second cave', do: 'The gate switches the backdrop. When the backdrop switches, everything goes to its new place, and gems and key are 0 again.' },
  ],
  hints: ['Pixel is stuck at corners? A size of 56 leaves some air on both sides.', 'The whole stage is black? Dark Cover must go to Pixel, and it needs a costume with a hole.', 'You see the drones in the dark? Drone must lie under Dark Cover, only its eyes above.', 'The gate opens at once in cave 2? Set key back to 0 when the backdrop switches.', 'Wait in a side way until the eyes have passed.'],
  extra: ['Make the drones louder when they come near.', 'Add a third cave with three drones.', 'Hide a secret room behind a wall that looks real but is not.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Pixel walks, and walls stop Pixel', test: [...go, ...off, ['key', 'right arrow', 1.6], ['is', 's("Pixel").x > -80 && s("Pixel").x < -40', 'Pixel should walk to the wall and stop there.'], ['key', 'up arrow', 0.5], ['is', 's("Pixel").y < 136', 'The upper wall should stop Pixel too.']] },
    { medal: 'bronze', step: 2, text: 'A gem counts once and is gone', test: [...go, P(GEMS[0][0]), ['wait', 0.3], ['is', 'v("gems") == 1 && !s("Gem 1").visible', 'The first gem should count and hide.'], ['wait', 0.4], ['is', 'v("gems") == 1', 'It should not count again.'], P(GEMS[0][2]), ['wait', 0.3], ['is', 'v("gems") == 2', 'The next gem should count too.']] },
    { medal: 'silver', step: 8, text: 'The light goes with Pixel, a torch makes it bigger', test: [...go, P([4, 6]), ['wait', 0.2], ['is', 'Math.hypot(s("Dark Cover").x - s("Pixel").x, s("Dark Cover").y - s("Pixel").y) < 8 && s("Dark Cover").costume === "small"', 'The hole should be around Pixel, small at first.'], P(TORCH[0]), ['wait', 0.3], ['is', 's("Dark Cover").costume === "large" && !s("Torch").visible', 'The torch should make a large light.'], ...off, ['until', 's("Dark Cover").costume === "small"', 14, 'After some seconds the light should be small again.']] },
    { medal: 'silver', step: 5, text: 'Red eyes show the drones in the dark', test: [...go, ['bot', '(window.x = [s("Drone 1").y, s("Drone 2").x], [])', 0.05], ['wait', 1], ['is', 'Math.abs(s("Drone 1").y - window.x[0]) + Math.abs(s("Drone 2").x - window.x[1]) > 40', 'The drones should fly.'], ['is', '[1, 2].every((n) => Math.hypot(s("Eyes " + n).x - s("Drone " + n).x, s("Eyes " + n).y - s("Drone " + n).y) < 12 && s("Eyes " + n).layer > s("Dark Cover").layer && s("Drone " + n).layer < s("Dark Cover").layer)', 'Eyes should fly with the drones, above the dark.']] },
    { medal: 'silver', step: 6, text: 'A drone costs one heart, not all of them', test: [...go, P([4, 1]), ['put', 'Drone 1', ...spot(4, 1)], ['wait', 0.2], ['is', 'v("hearts") == 2 && s("Heart 2").costume === "full" && s("Heart 3").costume === "empty"', 'One heart should be gone.'], ['put', 'Drone 1', ...spot(4, 1)], ['wait', 0.3], ['is', 'v("hearts") == 2', 'While Pixel blinks, nothing more should happen.']] },
    { medal: 'gold', step: 7, text: 'Six gems bring the key, the key opens the gate', test: [...go, P(GATE[0]), ['wait', 0.3], ['is', 'backdrop() === "Cave 1" && !s("Key").visible', 'Without the key the gate should stay shut.'], P([1, 1]), ['set', 'gems', 6], ['wait', 0.3], ['is', 's("Key").visible', 'With six gems the key should show up.'], P(KEY[0]), ['until', 'v("key") == 1 && s("Gate").costume === "open"', 1, 'The key should open the gate.'], P(GATE[0]), ['until', 'backdrop() === "Cave 2"', 1, 'The gate should lead to cave 2.']] },
    { medal: 'gold', step: 9, text: 'Cave 2 starts fresh and leads out', test: [...go, ['set', 'gems', 6], ['set', 'key', 1], P(GATE[0]), ['until', 'backdrop() === "Cave 2"', 1, 'The gate should lead to cave 2.'], ['wait', 0.2], ['is', `v("gems") == 0 && v("key") == 0 && s("Gem 1").visible && s("Torch").visible && Math.hypot(s("Pixel").x + 180, s("Pixel").y - 120) < 8 && s("Walls").costume === "cave-2"`, 'New walls, new gems, no key, and Pixel at the start.'], ['set', 'key', 1], P(GATE[1]), ['until', 'v("mode") === "won"', 1, 'The second gate should win the game.']] },
    { medal: 'gold', step: 9, text: 'No hearts: lost, and space starts again', test: [...go, ['set', 'gems', 3], ['set', 'hearts', 0], ['until', 'v("mode") === "lost" && s("Sign").visible', 1, 'Without hearts the game should be lost.'], ['key', 'space', 0.1], ['wait', 0.2], ['is', 'v("mode") === "play" && v("hearts") == 3 && v("gems") == 0', 'A new game starts with 3 hearts and no gems.']] },
  ],
  play: [...go, ['bot', bot, 40, 'v("gems") > 1 && Math.hypot(s("Drone 2").x - s("Pixel").x, s("Drone 2").y - s("Pixel").y) < 130'], ['set', 'light', 3], ['wait', 0.1], ['shot'], ['set', 'light', 1], ['bot', bot, 120, 'backdrop() === "Cave 2"'], ['bot', bot, 60, 'v("gems") > 1'], ['set', 'light', 3], ['wait', 0.1], ['shot'], ['set', 'light', 1], ['bot', bot, 120, 'v("mode") !== "play"'], ['is', 'v("mode") === "won"', 'the robot wins'], ['wait', 0.2], ['shot']],
}
