import { C, pic } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const T = [[[90, 60], [390, 60], [430, 180], [390, 300], [90, 300], [50, 180]], [[70, 70], [230, 50], [270, 170], [400, 90], [440, 290], [250, 310], [70, 300]]]
// points on the middle of the road: one step of the curve between all corner points
const curve = (P) => P.flatMap((b, i) => { const n = P.length, a = P[(i + n - 1) % n], c = P[(i + 1) % n], m = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2], p = m(a, b), q = m(b, c); return [0, 1 / 3, 2 / 3].map((t) => [0, 1].map((k) => (1 - t) * (1 - t) * p[k] + 2 * t * (1 - t) * b[k] + t * t * q[k])) }).map(([x, y]) => [Math.round(x - 240), Math.round(180 - y)])
const roll = (L, n) => [...L.slice(n), ...L.slice(0, n)], W1 = roll(curve(T[0]), 4), W2 = roll(curve(T[1]), 1)
const GATE = [[170, 0, 180], [0, -120, 90], [-170, 0, 180], [0, 120, 90], [-25, 112, 117], [149, 55, 125], [11, -126, 90], [-170, -5, 180]]
const lights = (n) => pic(130, 50, (p) => { p.rect(2, 2, 126, 44, 16, ['#3A3560', '#1B1638'], C.ink, 3); for (let i = 0; i < 3; i++) p.circ(27 + i * 38, 24, 14, n === 4 ? C.mint : i < n ? C.red : '#4B4672', C.ink, 2.6).oval(23 + i * 38, 18, 5, 3, 'rgba(255,255,255,0.45)') })
const gate = (c) => pic(86, 26, (p) => { p.rect(8, 9, 70, 8, 4, c, C.ink, 2); for (let i = 0; i < 5; i++) p.rect(12 + i * 13, 10.5, 7, 5, 1, '#FFFFFF'); for (const x of [7, 79]) p.circ(x, 13, 6, c, C.ink, 2.2) })
const go = (n = 1) => [['wait', 0.2], ['key', `${n}`, 0.1], ['wait', 0.2], ['key', 'space', 0.1], ['until', 'v("mode") === "race"', 5, 'After the start lights the race should begin.']]
const bot = `(() => { const W = ${JSON.stringify([W1, W2])}[backdrop() === 'Race Track 1' ? 0 : 1], m = s('Racer'); if (v('mode') !== 'race') return []; let n = 0, b = 1e9; W.forEach(([x, y], i) => { const d = Math.hypot(x - m.x, y - m.y); if (d < b) { b = d; n = i } }); const q = W[(n + 1) % W.length], u = W[(n + 2) % W.length], L = Math.hypot(u[0] - q[0], u[1] - q[1]), t = [q[0] + (u[1] - q[1]) / L * 17, q[1] - (u[0] - q[0]) / L * 17], a = Math.atan2(t[0] - m.x, t[1] - m.y) * 180 / Math.PI, e = ((a - m.dir + 540) % 360) - 180, k = []; if (e > 4) k.push('right arrow'); if (e < -4) k.push('left arrow'); if (Math.abs(e) < 75 || v('speed') < 2) k.push('up arrow'); return k })()`
const grass = `window.off = (window.off || 0) + (touching ? 1 : 0)`
export default {
  id: 'L1S27', title: 'Mini Racer', idea: 'A car is one direction and one speed. The keys change only these two numbers, and the car does the rest.',
  story: 'Three red lights, then green! The blue car never sleeps and never leaves the road. Three laps, four gates, one winner.', how: 'Left and right arrow steer, up arrow is gas, down arrow brakes. Keys 1 and 2 choose the track. Space starts.',
  power: [['set [speed] to 0', 'a variable is a box with a number'], ['(speed)', 'the number in the box'], ['(item 3 of [way x])', 'line 3 of a list of numbers']],
  art: { Lights: { costumes: { off: lights(0), one: lights(1), two: lights(2), three: lights(3), go: lights(4) } }, Gate: { costumes: { gate: gate(C.gold), finish: gate(C.pink) } }, Sign: { costumes: Object.fromEntries([['ready', 'Mini Racer', '1, 2: track   Space: start'], ['won', 'You win!', 'Space: race again'], ['lost', 'Blue was faster!', 'Space: race again']].map(([n, a, b]) => [n, card(240, 80, (p) => p.text(a, 120, 38, 25, n === 'won' ? '#9BF0C8' : n === 'lost' ? '#9BDCFF' : '#FFFFFF').text(b, 120, 61, 14, '#FFE27A'))])) } },
  backdrops: ['Race Track 1', 'Race Track 2'],
  vars: { mode: 'ready', speed: 0, gate: 1, laps: 0, 'blue laps': 0, 'way': 1, 'lap start': 0, 'best lap': 99 },
  lists: { 'way x': [...W1, ...W2].map((q) => q[0]), 'way y': [...W1, ...W2].map((q) => q[1]), 'gate x': GATE.map((g) => g[0]), 'gate y': GATE.map((g) => g[1]), 'gate turn': GATE.map((g) => g[2]) },
  show: [{ name: 'laps', x: 116, y: 208 }, { name: 'blue laps', x: 116, y: 234 }, { name: 'best lap', x: 262, y: 220 }],
  stage: { sounds: ['Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Race Track 1]
set [mode] to [ready]
set [best lap] to 99

when [1] key pressed
if <not <(mode) = [race]>> then
  switch backdrop to [Race Track 1]
  set [mode] to [ready]
end

when [2] key pressed
if <not <(mode) = [race]>> then
  switch backdrop to [Race Track 2]
  set [mode] to [ready]
end

when [space] key pressed
if <not <<(mode) = [race]> or <(mode) = [lights]>>> then
  set [laps] to 0
  set [blue laps] to 0
  set [gate] to 1
  set [way] to 1
  set [speed] to 0
  set [mode] to [lights]
end

when green flag clicked
forever
  if <(mode) = [race]> then
    if <(laps) = 3> then
      set [mode] to [won]
      start sound [Win]
    else
      if <(blue laps) = 3> then
        set [mode] to [lost]
        start sound [Lose]
      end
    end
  end
end` },
  sprites: [
    { name: 'Gate', from: 'Gate', costumes: ['gate', 'finish'], x: GATE[0][0], y: GATE[0][1], dir: 180 - 90, sounds: ['Collect'], code: `
when green flag clicked
forever
  go to x: (item ((((backdrop number) - 1) * 4) + (gate)) of [gate x]) y: (item ((((backdrop number) - 1) * 4) + (gate)) of [gate y])
  point in direction ((item ((((backdrop number) - 1) * 4) + (gate)) of [gate turn]) - 90)
  if <(gate) = 4> then
    switch costume to [finish]
  else
    switch costume to [gate]
  end
  if <<(mode) = [race]> and <touching [Racer] ?>> then
    start sound [Collect]
    change [gate] by 1
    if <(gate) = 5> then
      set [gate] to 1
      change [laps] by 1
      if <((timer) - (lap start)) < (best lap)> then
        set [best lap] to ((round (((timer) - (lap start)) * 10)) / 10)
      end
      set [lap start] to (timer)
    end
  end
end` },
    { name: 'Blue Car', from: 'Racer', costume: 'blue', x: 0, y: 108, size: 58, code: `
when green flag clicked
forever
  if <<(mode) = [ready]> or <(mode) = [lights]>> then
    if <(backdrop number) = 1> then
      go to x: 0 y: 108
      point in direction 90
    else
      go to x: -158 y: -10
      point in direction 0
    end
  end
  if <(mode) = [race]> then
    point towards [Way Point]
    move 2.8 steps
    if <(distance to [Way Point]) < 14> then
      change [way] by 1
      if <(way) = (16 + ((backdrop number) * 3))> then
        set [way] to 1
        change [blue laps] by 1
      end
    end
  end
end` },
    { name: 'Way Point', from: 'Gold Coin', costume: 'coin-1', x: 0, y: 0, size: 20, visible: false, code: `
when green flag clicked
hide
forever
  go to x: (item ((((backdrop number) - 1) * 18) + (way)) of [way x]) y: (item ((((backdrop number) - 1) * 18) + (way)) of [way y])
end` },
    { name: 'Racer', from: 'Racer', costume: 'red', x: 0, y: 132, size: 58, sounds: ['Skid', 'Boing'], code: `
when green flag clicked
forever
  if <<(mode) = [ready]> or <(mode) = [lights]>> then
    if <(backdrop number) = 1> then
      go to x: 0 y: 132
      point in direction 90
    else
      go to x: -182 y: -10
      point in direction 0
    end
  end
  if <(mode) = [race]> then
    if <key [right arrow] pressed?> then
      turn right (1 + (speed)) degrees
    end
    if <key [left arrow] pressed?> then
      turn left (1 + (speed)) degrees
    end
    if <key [up arrow] pressed?> then
      change [speed] by 0.14
    end
    if <key [down arrow] pressed?> then
      change [speed] by -0.2
    end
    set [speed] to ((speed) * 0.965)
    if <touching color [#5CC46A] ?> then
      set [speed] to ((speed) * 0.88)
    end
    if <(speed) < 0> then
      set [speed] to 0
    end
    if <touching [Blue Car] ?> then
      set [speed] to ((speed) * 0.99)
    end
    move (speed) steps
    if on edge, bounce
  end
end` },
    { name: 'Lights', from: 'Lights', costume: 'off', x: 0, y: -6, visible: false, sounds: ['Computer Beep', 'Car Horn'], code: `
when green flag clicked
hide
forever
  wait until <(mode) = [lights]>
  switch costume to [off]
  show
  repeat 3
    wait 0.6 seconds
    next costume
    start sound [Computer Beep]
  end
  wait 0.6 seconds
  next costume
  start sound [Car Horn]
  set [lap start] to (timer)
  set [mode] to [race]
  wait 0.8 seconds
  hide
end` },
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: 0, code: `
when green flag clicked
forever
  if <<(mode) = [race]> or <(mode) = [lights]>> then
    hide
  else
    switch costume to (mode)
    go to [front] layer
    show
  end
end` },
  ],
  steps: [
    { title: 'Gas', do: 'Up arrow adds 0.14 to speed. Then multiply speed by 0.965 in every tick: without gas the car rolls out, with gas it gets a top speed by itself.', code: 'set [speed] to ((speed) * 0.965)\nmove (speed) steps' },
    { title: 'Steer', do: 'Turn by 1 plus speed. A slow car turns a little, a fast one more. A standing car can hardly turn at all.' },
    { title: 'Grass', do: 'Touching the green of the grass? Speed times 0.88. You feel at once that the road is better.', code: 'if <touching color [#5CC46A] ?> then\n  set [speed] to ((speed) * 0.88)\nend' },
    { title: 'Start lights', do: 'Three red lights, one after the other, then green. Only now mode becomes race. Before that the cars stand still, even with gas.' },
    { title: 'One gate, four places', do: 'The gate stands at place number gate. The car touches it: gate plus 1, and it jumps to the next place. So nobody can skip a part of the track.' },
    { title: 'Laps', do: 'After gate 4 comes gate 1 again, and laps grows by 1. Three laps win the race.' },
    { title: 'The blue car', do: 'A list holds points on the road. Way Point sits on one of them. The blue car points towards it and moves. Close enough? Next point.', code: 'point towards [Way Point]\nmove 2.8 steps\nif <(distance to [Way Point]) < 14> then\n  change [way] by 1\nend' },
    { title: 'Track 2', do: 'The second track has its own lines in the lists. Backdrop number minus 1, times 4 or times 18, jumps to these lines.' },
    { title: 'Best lap', do: 'Remember the timer at the start of each lap. At the end subtract. Is it better than the best lap? Then keep it.' },
  ],
  hints: ['The car never stops? Speed must shrink in every tick, not only when you brake.', 'The car hangs in the grass? Times 0.88 slows down, but gas must still win a little.', 'The blue car turns in a circle around a point? 14 is too small for its speed.', 'Laps count twice? The gate must jump away before the car touches it again.', 'Look far ahead and let go of the gas before a curve.'],
  extra: ['Add an oil spot that turns the car.', 'Use Race Track 3 and find good points for the blue car.', 'Second player: gold car with W, A, S and D.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Gas makes it faster, without gas it rolls out', test: [...go(), ['down', 'up arrow'], ['wait', 0.3], ['bot', '(window.a = v("speed"), ["up arrow"])', 0.05], ['down', 'up arrow'], ['wait', 0.5], ['is', 'v("speed") > window.a + 0.4 && v("speed") < 5 && s("Racer").x > 15', 'With gas the speed should grow and the car should move.'], ['up', 'up arrow'], ['wait', 0.6], ['bot', '(window.a = v("speed"), [])', 0.05], ['wait', 0.6], ['is', 'v("speed") < window.a && v("speed") > 0', 'Without gas it should slowly roll out.']] },
    { medal: 'bronze', step: 3, text: 'Grass is slow', test: [...go(), ['put', 'Racer', -60, 30], ['set', 'speed', 3.5], ['wait', 0.5], ['is', 'v("speed") < 0.8', 'On grass a fast car should become slow.'], ['put', 'Racer', -80, 120], ['set', 'speed', 3.5], ['wait', 0.4], ['is', 'v("speed") > 1.8', 'On the road it should keep more of its speed.']] },
    { medal: 'silver', step: 4, text: 'Nobody drives before the green light', test: [['wait', 0.2], ['key', 'space', 0.1], ['down', 'up arrow'], ['wait', 1.3], ['is', 'Math.abs(s("Racer").x) < 4 && Math.abs(s("Blue Car").x) < 4 && s("Lights").visible', 'While the lights are red both cars should wait.'], ['until', 's("Racer").x > 30 && s("Blue Car").x > 30', 4, 'After green both should drive.'], ['up', 'up arrow']] },
    { medal: 'silver', step: 5, text: 'Gates cannot be skipped', test: [...go(), ['put', 'Racer', -170, 0], ['wait', 0.3], ['put', 'Racer', 0, 120], ['wait', 0.3], ['is', 'v("gate") == 1 && v("laps") == 0', 'Gate 3 and 4 must not count before 1 and 2.'], ...GATE.slice(0, 4).flatMap(([x, y], i) => [['put', 'Racer', x, y], ['wait', 0.2], ['is', `v("gate") == ${(i + 1) % 4 + 1}`, `Gate ${i + 1} should count now.`]]), ['is', 'v("laps") == 1', 'After all four gates it is one lap.']] },
    { medal: 'silver', step: 7, text: 'The blue car drives three laps and stays on the road', test: [...go(), ['put', 'Racer', -60, 20], ['bot', '(() => { const b = s("Blue Car"); window.seen = window.seen || new Set(); window.seen.add((b.x > 0 ? 1 : 0) + (b.y > 0 ? 2 : 0)); window.far = Math.max(window.far || 0, Math.min(...' + JSON.stringify(W1) + '.map(([x, y]) => Math.hypot(x - b.x, y - b.y)))); return [] })()', 80, 'v("mode") !== "race"'], ['is', 'v("mode") === "lost" && v("blue laps") == 3', 'If you sleep, the blue car should win after three laps.'], ['is', 'window.seen.size === 4 && window.far < 60', 'It should drive round the whole track, on the road.']] },
    { medal: 'gold', step: 8, text: 'You can win on track 1 and on track 2', test: [1, 2].flatMap((n) => [...go(n), ['is', `backdrop() === "Race Track ${n}"`, `Key ${n} should choose track ${n}.`], ['bot', bot, 80, 'v("mode") !== "race"'], ['is', 'v("mode") === "won" && v("laps") == 3', `The test driver should win on track ${n}.`], ['wait', 0.3]]) },
    { medal: 'gold', step: 9, text: 'The best lap is kept', test: [...go(), ['bot', bot, 30, 'v("laps") == 1'], ['is', 'v("best lap") > 4 && v("best lap") < 25', 'After one lap its time should be the best lap.'], ['bot', '(window.b = Number(v("best lap")), [])', 0.05], ['wait', 4], ['bot', bot, 40, 'v("laps") == 2'], ['is', 'Number(v("best lap")) <= window.b', 'A slower lap must not change it.']] },
  ],
  play: [...go(1), ['bot', bot, 5], ['shot'], ['bot', bot, 80, 'v("mode") !== "race"'], ['is', 'v("mode") === "won"', 'the robot wins'], ['wait', 0.3], ...go(2), ['bot', bot, 12, 'v("gate") == 3'], ['shot'], ['bot', bot, 80, 'v("mode") !== "race"'], ['wait', 0.2], ['shot']],
}
void grass
