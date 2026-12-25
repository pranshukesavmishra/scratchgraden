import { C, pic, rnd } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const sky = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#2B1E73', '#E0699E']); const q = rnd(21); for (let i = 0; i < 60; i++) p.circ(q() * 480, q() * 150, 0.5 + q() * 1.2, 'rgba(255,255,255,0.75)')
  p.circ(384, 78, 78, ['rgba(255,226,140,0.5)', 'rgba(255,226,140,0)', 'glow']).circ(384, 78, 32, ['#FFF8D8', '#FFD977'])
  const cloud = (x, y, k, f) => p.group(`translate(${x} ${y}) scale(${k})`, () => p.oval(0, 0, 62, 16, f).circ(-26, -10, 18, f).circ(2, -18, 25, f).circ(30, -8, 17, f))
  cloud(92, 118, 0.9, 'rgba(255,255,255,0.14)'); cloud(300, 176, 1.1, 'rgba(255,255,255,0.12)'); cloud(196, 60, 0.6, 'rgba(255,255,255,0.12)')
  p.path('M0 300Q60 226 118 286T232 268T342 292T480 244V360H0Z', 'rgba(86,46,140,0.75)').path('M0 336Q90 270 176 324T346 316T480 304V360H0Z', 'rgba(52,28,104,0.9)')
  for (let i = 0; i < 9; i++) cloud(i * 62 - 8, 356 - (i % 3) * 6, 0.9, 'rgba(255,214,236,0.35)')
})
const GREEN = ['#7CF0B0', '#1FA97A']
const head = (kind) => pic(72, 64, (p) => {
  for (const s of [-1, 1]) p.path(`M26 ${32 + s * 16}Q12 ${32 + s * 24} 3 ${32 + s * 29}Q10 ${32 + s * 14} 22 ${32 + s * 9}Z`, ['#FFE9A8', '#F0A63C'], C.ink, 2.4)
  p.path('M10 32Q10 12 32 12Q46 12 54 21Q70 23 70 32Q70 41 54 43Q46 52 32 52Q10 52 10 32Z', GREEN, C.ink, 3)
  if (kind === 'open') p.path('M71 32L48 24V40Z', '#8E1F4D', C.ink, 2.2)
  for (const s of [-1, 1]) { p.circ(39, 32 + s * 12, 7.4, '#FFFFFF', C.ink, 2.2); kind === 'hurt' ? p.path(`M36 ${29 + s * 12}l6 6m0 -6l-6 6`, null, C.ink, 2.4) : p.circ(41.5, 32 + s * 12, 3.6, C.ink); p.circ(63, 32 + s * 4, 1.6, C.ink) }
  p.path('M16 32Q24 26 32 32Q24 38 16 32Z', '#FFD94A', C.ink, 1.8)
})
const part = (r, n) => pic(64, 64, (p) => { const s = r / 15
  if (n === 2) for (const d of [-1, 1]) p.path(`M36 ${32 + d * 10}Q30 ${32 + d * 32} 8 ${32 + d * 30}Q14 ${32 + d * 22} 12 ${32 + d * 16}Q20 ${32 + d * 17} 22 ${32 + d * 9}Z`, ['#FF9BD2', '#E04E9E'], C.ink, 2.4)
  if (n === 9) p.path('M30 32L8 20Q13 32 8 44Z', ['#FFE9A8', '#F0A63C'], C.ink, 2.4)
  p.circ(32, 32, r, GREEN, C.ink, 2.8).path(`M${32 - 8 * s} 32Q32 ${32 - 7 * s} ${32 + 8 * s} 32Q32 ${32 + 7 * s} ${32 - 8 * s} 32Z`, '#FFD94A', C.ink, 1.6)
  for (const d of [-1, 1]) p.circ(32 + 3 * s, 32 + d * 10 * s, 2 * s, 'rgba(255,255,255,0.55)')
})
const R = [16.5, 16, 15, 14.2, 13.4, 12.4, 11.4, 10.4, 9.6]
const Part = (n) => ({ name: `Part ${n}`, from: 'Dragon Part', costume: `part-${n}`, x: -30 - n * 21, y: 0, visible: n < 4, code: `
when green flag clicked
go to x: ${-30 - n * 21} y: 0
forever
  if <(distance to [${n === 1 ? 'Head' : `Part ${n - 1}`}]) > 21> then
    point towards [${n === 1 ? 'Head' : `Part ${n - 1}`}]
    move ((distance to [${n === 1 ? 'Head' : `Part ${n - 1}`}]) - 21) steps
  end
  if <(length) > ${n - 1}> then
    show
  else
    hide
  end${n > 4 ? `
  if <<touching [Head] ?> and <<(mode) = [play]> and <(safe) = 0>>> then
    change [length] by -1
    set [safe] to 45
    start sound [Crunch]
  end` : ''}
end`, sounds: ['Crunch'] })
const Drone = (n, x, y, move) => ({ name: `Drone ${n}`, from: 'Drone', costumes: ['drone-a', 'drone-b'], x, y, size: 72, visible: n === 1, rot: 'left-right', sounds: ['Crunch'], code: `
when green flag clicked
set rotation style [left-right]
point in direction 90
forever
  if <(mode) = [next]> then
    go to x: ${x} y: ${y}
  end
  if <<(stage) > ${n - 1}> and <<(mode) = [play]> or <(mode) = [next]>>> then
    show
    next costume
    if <(mode) = [play]> then
${move}
    end
    if <<touching [Head] ?> and <<(mode) = [play]> and <(safe) = 0>>> then
      change [length] by -2
      set [safe] to 45
      start sound [Crunch]
    end
  else
    if <<(mode) = [play]> or <(mode) = [next]>> then
      hide
    end
  end
end` })
const go = [['mouse', 60, 0], ['wait', 0.3], ['key', 'space', 0.1], ['until', 'v("mode") === "play"', 4, 'Space should start the flight.']]
const away = [1, 2, 3].map((n) => ['put', `Drone ${n}`, -225, 170 - n * 10])
// the robot tries 24 directions and takes the one with fruit near and drones and tail far
const bot = `(() => { if (v('mode') === 'lost') return Math.floor(time() * 4) % 2 ? ['space'] : []; const h = s('Head'), f = s('Fruit'), D = [1, 2, 3].map((n) => s('Drone ' + n)).filter((d) => d.visible), T = [4, 5, 6, 7, 8, 9].map((n) => s('Part ' + n)).filter((d) => d.visible); let best = 1e9, to = [0, 0]; for (let a = 0; a < 360; a += 15) { let n = 0; for (const L of [24, 55, 90]) { const x = h.x + Math.sin(a * Math.PI / 180) * L, y = h.y + Math.cos(a * Math.PI / 180) * L; if (Math.abs(x) > 215 || Math.abs(y) > 160) n += 200; for (const d of D) { const q = Math.hypot(d.x - x, d.y - y); if (q < 92) n += (92 - q) * (L < 60 ? 6 : 3) } for (const d of T) { const q = Math.hypot(d.x - x, d.y - y); if (q < 34 && L < 80) n += (34 - q) * 5 } } n += Math.hypot(f.x - h.x - Math.sin(a * Math.PI / 180) * 24, f.y - h.y - Math.cos(a * Math.PI / 180) * 24) * 0.8; let turn = Math.abs(((a - h.dir + 540) % 360) - 180); n += turn > 120 ? 90 : 0; if (n < best) { best = n; to = [h.x + Math.sin(a * Math.PI / 180) * 40, h.y + Math.cos(a * Math.PI / 180) * 40] } } return { mouse: [...to, false] } })()`
export default {
  id: 'L1S35', title: 'Dragon Tail', idea: 'No part of the dragon knows the whole dragon. Each one only follows the one before it, and together they fly like a real tail.',
  story: 'A small dragon wants to be a big one. Every fruit gives it a new part. But long dragons bite their own tail, and the drones are out tonight.', how: 'The head follows the mouse. Eat fruit. Space is a dash: very fast and safe, but it costs one part. Space also starts.',
  power: [],
  art: { 'Dragon Head': { costumes: { calm: head('calm'), open: head('open'), hurt: head('hurt') } }, 'Dragon Part': { costumes: Object.fromEntries(R.map((r, i) => [`part-${i + 1}`, part(r, i + 1)])) }, Sign: { costumes: Object.fromEntries([['ready', 'Dragon Tail', 'Space: fly'], ['stage 1', 'Stage 1', 'Grow to 9 parts'], ['stage 2', 'Stage 2', 'Two drones now'], ['stage 3', 'Stage 3', 'The third one hunts you'], ['won', 'A mighty dragon!', 'Space: fly again'], ['lost', 'No tail left', 'Space: try again']].map(([n, a, b]) => [n, card(290, 84, (p) => p.text(a, 145, 39, 28, n === 'won' ? '#9BF0C8' : n === 'lost' ? '#FF9AA8' : '#FFFFFF').text(b, 145, 64, 15, '#FFE27A'))])) } },
  scenes: { 'Dragon Sky': sky }, backdrops: ['Dragon Sky'],
  vars: { mode: 'ready', stage: 1, length: 3, safe: 0, speed: 4, dash: 0 },
  show: [{ name: 'length', x: 8, y: 8 }, { name: 'stage', x: 398, y: 8 }],
  stage: { sounds: ['Win', 'Lose', 'Magic Spell'], code: `
when green flag clicked
set [mode] to [ready]
set [stage] to 1
set [length] to 3
set [safe] to 0
set [dash] to 0
forever
  if <(mode) = [play]> then
    if <(safe) > 0> then
      change [safe] by -1
    end
    if <(length) < 1> then
      set [length] to 0
      set [mode] to [lost]
      start sound [Lose]
    end
    if <(length) > 8> then
      if <(stage) = 3> then
        set [mode] to [won]
        start sound [Win]
      else
        start sound [Magic Spell]
        change [stage] by 1
        set [mode] to [next]
      end
    end
  end
  if <(mode) = [next]> then
    wait 0.6 seconds
    repeat until <(length) = 3>
      if <(length) > 3> then
        change [length] by -1
      else
        change [length] by 1
      end
      wait 0.08 seconds
    end
    wait 0.8 seconds
    set [safe] to 30
    set [mode] to [play]
  end
end

when [space] key pressed
if <<(mode) = [play]> or <(mode) = [next]>> then
  if <<(length) > 1> and <<(dash) = 0> and <(mode) = [play]>>> then
    change [length] by -1
    set [dash] to 12
    set [safe] to 20
  end
else
  set [stage] to 1
  set [length] to 3
  set [mode] to [next]
end` },
  sprites: [
    { name: 'Fruit', from: 'Slice Fruit', costumes: ['melon', 'orange', 'plum', 'lime'], x: 110, y: -50, size: 70, sounds: ['Bite'], code: `
when green flag clicked
go to x: 110 y: -50
forever
  if <(mode) = [play]> then
    set y to ((y position) + ([sin] of ((timer) * 200)))
    if <touching [Head] ?> then
      start sound [Bite]
      change [length] by 1
      repeat 4
        change size by -14
      end
      go to x: (pick random -190 to 190) y: (pick random -130 to 120)
      repeat until <(distance to [Head]) > 110>
        go to x: (pick random -190 to 190) y: (pick random -130 to 120)
      end
      next costume
      set size to 70 %
    end
  end
end` },
    Drone(1, 200, 120, '      move 3 steps\n      if on edge, bounce'),
    Drone(2, -200, -130, '      change x by (([sin] of ((timer) * 60)) * 4)\n      change y by (([cos] of ((timer) * 45)) * 2.4)'),
    Drone(3, 200, -140, '      point towards [Head]\n      move 1.4 steps'),
    ...[9, 8, 7, 6, 5, 4, 3, 2, 1].map(Part),
    { name: 'Head', from: 'Dragon Head', costume: 'calm', x: -30, y: 0, sounds: ['Low Whoosh'], code: `
when green flag clicked
go to x: -30 y: 0
point in direction 90
forever
  if <(mode) = [play]> then
    set [speed] to (3.6 + ((stage) * 0.4))
    if <(dash) > 0> then
      change [dash] by -1
      set [speed] to 12
    end
    if <(distance to [mouse-pointer]) > 12> then
      point towards [mouse-pointer]
      move (speed) steps
    end
    if <(distance to [Fruit]) < 60> then
      switch costume to [open]
    else
      switch costume to [calm]
    end
    if <<(safe) > 0> and <(dash) = 0>> then
      switch costume to [hurt]
      set [ghost] effect to (((safe) mod 6) * 12)
    else
      set [ghost] effect to 0
    end
  else
    set [ghost] effect to 0
  end
end

when green flag clicked
forever
  wait until <(dash) > 0>
  start sound [Low Whoosh]
  wait until <(dash) = 0>
end` },
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: 84, code: `
when green flag clicked
forever
  if <(mode) = [play]> then
    hide
  else
    if <(mode) = [next]> then
      switch costume to (join [stage ] (stage))
    else
      switch costume to (mode)
    end
    go to [front] layer
    show
  end
end` },
  ],
  steps: [
    { title: 'The head', do: 'Point towards the mouse and move. Stop if the mouse is closer than 12, or the head will tremble.' },
    { title: 'Part 1', do: 'It looks at the head. Farther away than 21? Point towards it and move just as far as needed, so that 21 is left.', code: 'if <(distance to [Head]) > 21> then\n  point towards [Head]\n  move ((distance to [Head]) - 21) steps\nend' },
    { title: 'Nine parts', do: 'Copy part 1 eight times. Part 2 follows part 1, part 3 follows part 2, and so on. Change only the name and the costume.' },
    { title: 'Length', do: 'Part 4 shows itself only if length is more than 3. All parts fly all the time, but you see only as many as length says.' },
    { title: 'Fruit', do: 'Eaten: length plus 1. Then find a new place by chance, and again and again until it is far from the head.' },
    { title: 'Drones', do: 'A drone costs two parts. Set safe to 45 and count it down: as long as it is not 0, nothing can hurt you again.' },
    { title: 'Your own tail', do: 'Parts 5 to 9 hurt too if the head touches them. The first four never do, they are always close to the head.' },
    { title: 'Dash', do: 'Space: length minus 1, dash 12. While dash counts down, the speed is 12 and the dragon is safe. When is that a good deal?' },
    { title: 'Three stages', do: 'With 9 parts comes the next stage. The dragon shrinks to 3, and one more drone wakes up. The third drone flies after you.' },
  ],
  hints: ['The tail lies in one heap? Every part must follow the one before it, not the head.', 'The tail jumps? Move distance minus 21, not a fixed number.', 'A single hit takes the whole dragon? You forgot to ask if safe is 0.', 'A hidden part cannot touch, so you need no extra question about length.', 'Fly in wide circles. The tail always takes the shorter way.'],
  extra: ['Add a golden fruit that gives three parts but flies away from you.', 'Let the dragon spit fire that makes a drone sleep.', 'Add a second dragon with the arrow keys.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The head follows the mouse and stops there', test: [...go, ...away, ['mouse', 120, -60], ['until', 'Math.hypot(s("Head").x - 120, s("Head").y + 60) < 16', 4, 'The head should come to the mouse.'], ['wait', 0.4], ['is', 'Math.hypot(s("Head").x - 120, s("Head").y + 60) < 18', 'It should stay there.']] },
    { medal: 'silver', step: 3, text: 'Nine parts follow each other in a chain', test: [...go, ['mouse', 100, 90], ['wait', 0.7], ['set', 'safe', 99], ['mouse', 160, -100], ['wait', 1.2], ['set', 'safe', 99], ['mouse', -160, -110], ['wait', 1], ['is', '["Head", 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => s(n === "Head" ? n : "Part " + n)).every((q, i, a) => !i || (Math.hypot(q.x - a[i - 1].x, q.y - a[i - 1].y) < 34 && Math.hypot(q.x - a[i - 1].x, q.y - a[i - 1].y) > 8))', 'Every part should stay close behind the one before it.']] },
    { medal: 'silver', step: 5, text: 'Fruit makes the dragon one part longer', test: [...go, ...away, ['set', 'safe', 99], ['mouse', 0, 0], ['wait', 1], ['set', 'length', 4], ['wait', 0.1], ['bot', '(window.f = s("Fruit"), { mouse: [0, 0, false] })', 0.05], ['put', 'Fruit', 0, 0], ['wait', 0.6], ['is', 'v("length") == 5 && s("Part 5").visible && !s("Part 6").visible', 'Length should be 5, and five parts should show.'], ['is', 'Math.hypot(s("Fruit").x - s("Head").x, s("Fruit").y - s("Head").y) > 60', 'New fruit should grow far from the head.']] },
    { medal: 'silver', step: 6, text: 'A drone costs two parts, but only once', test: [...go, ['mouse', 0, 0], ['wait', 1.2], ['set', 'length', 7], ['set', 'safe', 0], ['put', 'Fruit', -200, 130], ['put', 'Drone 1', 0, 0], ['wait', 0.4], ['is', 'v("length") == 5 && v("safe") > 0', 'One hit should cost two parts, then the dragon is safe for a while.']] },
    { medal: 'silver', step: 7, text: 'It can bite its own tail', test: [...go, ...away, ['mouse', 200, 0], ['wait', 1.6], ['set', 'length', 8], ['put', 'Fruit', -200, 130], ['set', 'safe', 0], ['wait', 0.1], ['is', 'v("length") == 8', 'A straight tail should not hurt.'], ...away, ['mouse', -100, 0], ['until', 'v("length") == 7', 2.5, 'Flying back over the own tail should cost a part.']] },
    { medal: 'gold', step: 8, text: 'The dash is fast and costs one part', test: [...go, ...away, ['put', 'Fruit', -200, 130], ['mouse', -150, -60], ['wait', 1.2], ['set', 'length', 4], ['mouse', 220, -60], ['wait', 0.1], ['bot', '(window.x0 = s("Head").x, { mouse: [220, -60, false] })', 0.05], ['key', 'space', 0.1], ['wait', 0.25], ['is', 'v("length") == 3 && s("Head").x - window.x0 > 70', 'Space should cost one part and make the head race.'], ['wait', 0.5], ['bot', '(window.x0 = s("Head").x, { mouse: [220, -60, false] })', 0.05], ['wait', 0.2], ['is', 's("Head").x - window.x0 < 60', 'Then it should fly with normal speed again.']] },
    { medal: 'gold', step: 9, text: 'Three stages, each with one more drone', test: [...go, ['is', 's("Drone 1").visible && !s("Drone 2").visible', 'Stage 1 has one drone.'], ...[2, 3].flatMap((n) => [['set', 'length', 9], ['until', `v("stage") == ${n} && v("mode") === "play"`, 5, `With 9 parts stage ${n} should come.`], ['is', `v("length") < 5 && [1, 2, 3].filter((k) => s("Drone " + k).visible).length === ${n}`, 'The dragon is small again and one more drone flies.']]), ['set', 'length', 9], ['until', 'v("mode") === "won"', 3, 'After stage 3 you should win.']] },
    { medal: 'gold', step: 9, text: 'No parts left: lost. Space starts again', test: [...go, ['set', 'length', 0], ['until', 'v("mode") === "lost" && s("Sign").visible', 2, 'Without parts the game should be lost.'], ['key', 'space', 0.1], ['until', 'v("mode") === "play"', 4, 'Space should start again.'], ['is', 'v("length") == 3 && v("stage") == 1', 'A new flight starts with 3 parts in stage 1.']] },
  ],
  play: [...go, ['bot', bot, 50, 'v("length") > 6'], ['shot'], ['bot', bot, 60, 'v("stage") == 3 && v("mode") === "play" && v("length") > 6'], ['shot'], ['bot', bot, 240, 'v("mode") === "won"'], ['is', 'v("mode") === "won"', 'the robot wins'], ['wait', 0.2], ['shot']],
}
