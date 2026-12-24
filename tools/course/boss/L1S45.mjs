import { C, lite, dark, pic, rnd } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
/* ---- pictures ---- */
const I = C.ink
const put = (p, q, x, y, k) => { p.defs += q.defs; p.group(`translate(${x} ${y}) scale(${k})`, () => p.raw(q.body)) }
const arena = (a, b, hill, more) => pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, [a, b]); const r = rnd(17); let d = 'M0 290V230'; for (let x = 0; x < 480; x += 80) d += `Q${x + 40} ${230 - 90 * r()} ${x + 80} ${222 - 20 * r()}`; p.path(d + 'V290Z', hill)
  for (const x of [50, 430]) p.rect(x - 16, 90, 32, 200, 4, ['#8F7BC4', '#5B4A8C']).rect(x - 24, 78, 48, 16, 4, '#A998D6').circ(x, 62, 26, ['rgba(255,200,110,0.45)', 'rgba(255,200,110,0)', 'glow']).circ(x, 62, 14, ['#FFF1C0', C.orange, 'r'])
  more?.(p); p.rect(0, 286, 480, 74, 0, ['#7A6BAE', '#4B3E7C']); for (let i = 0; i < 8; i++) p.rect(i * 60 + 2, 290, 56, 18, 3, 'rgba(255,255,255,0.12)')
})
const bits = (p) => { const r = rnd(5), c = [C.pink, C.gold, C.sky, C.mint, C.orange]; for (let i = 0; i < 46; i++) p.group(`translate(${r() * 480} ${r() * 270}) rotate(${r() * 180})`, () => p.rect(-4, -2.500, 9, 5, 1.500, c[i % 5])) }
const tag = (s, c, w = 124) => pic(w, 40, (p) => p.rect(2, 4, w - 4, 34, 17, dark(c, 0.45)).rect(2, 1.5, w - 4, 33, 16, [lite(c, 0.28), c], I, 2.5).rect(9, 5, w - 18, 5, 2.5, 'rgba(255,255,255,0.35)').text(s, w / 2, 26, 24, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1.1 }))
const words = (s, c, size = 40, w = 300) => pic(w, size + 16, (p) => p.text(s, w / 2, size * 0.76 + 8, size, [lite(c, 0.55), c], { stroke: I, sw: 4 }))
const sign = (make) => pic(76, 66, (p) => { p.path('M38 64L28 50H48Z', '#FFF7E8', I, 3).rect(3, 3, 70, 50, 14, ['#FFF7E8', '#FFE1B8'], I, 3); p.path('M38 50.500h8L38 61L30 50.500Z', '#FFE1B8'); make(p) })
const arrow = (p, x, y, a, c = C.red) => p.group(`translate(${x} ${y}) rotate(${a})`, () => p.path('M0 13V-10M0 -13L-9 -3M0 -13L9 -3', null, c, 5.500))
const flask = (p, x, on) => p.path(`M${x + 8} 4h8v9l8 15q2 7-5 7h-14q-7 0-5-7l8-15Z`, on ? ['#FFFFFF', '#D9E6FF'] : 'rgba(30,14,60,0.45)', I, 2.4).path(on ? `M${x + 5} 21h14l4 8q1 5-4 5h-14q-5 0-4-5Z` : '', on ? [lite(C.mint, 0.3), C.mint] : null).rect(x + 7, 1.500, 10, 5, 2, on ? '#B57A3E' : 'rgba(30,14,60,0.45)', I, 2)
const art = {
  Logo: { costumes: { logo: pic(330, 84, (p) => p.text('GOLEM', 165, 40, 46, ['#FFF3C4', C.gold], { stroke: I, sw: 5, space: 6 }).text('FIGHT', 165, 78, 40, ['#FFC1E6', C.pink], { stroke: I, sw: 5, space: 10 })) } },
  Help: { costumes: { help: pic(456, 34, (p) => p.rect(1.5, 1.5, 453, 31, 15, 'rgba(26,12,60,0.72)', 'rgba(255,255,255,0.35)', 2).text('Arrows: run and jump    Space: shoot    H: heal    R: menu', 228, 22.5, 17, '#FFFFFF')) } },
  'Practice Tag': { costumes: { practice: tag('Practice', C.violet) } },
  Panel: { costumes: { panel: pic(480, 44, (p) => { for (const x of [6, 278]) p.rect(x, 5, 196, 37, 16, 'rgba(10,4,30,0.4)').rect(x, 3, 196, 36, 16, ['#3A2C72', '#241A4E'], '#9C86FF', 2.5); put(p, cast['Pixel Map'].costumes['down-1'], 11, 5, 0.62); put(p, cast.Golem.costumes['golem-calm'], 422, 7, 0.27) }) } },
  Phase: { costumes: Object.fromEntries([1, 2, 3].map((n) => ['phase-' + n, pic(62, 26, (p) => { p.rect(1.5, 1.5, 59, 23, 11, 'rgba(26,12,60,0.75)', 'rgba(255,255,255,0.35)', 2); for (let i = 0; i < 3; i++) p.circ(14 + i * 17, 13, 6, i < n ? [lite(C.orange, 0.5), C.orange, 'r'] : '#4A3C78', I, 1.8) })])) },
  Flasks: { costumes: Object.fromEntries([0, 1, 2].map((n) => ['heals-' + n, pic(60, 38, (p) => { flask(p, 1, n > 0); flask(p, 31, n > 1) })])) },
  Sign: { costumes: {
    wave: sign((p) => { p.path('M12 44Q16 28 28 27Q40 28 44 44Q36 35 28 35Q20 35 12 44Z', ['#FFE27A', C.orange], I, 2.2); arrow(p, 57, 28, 0) }),
    rocks: sign((p) => { p.circ(38, 19, 10, ['#B9B0D8', '#6F668F'], I, 2.4); arrow(p, 18, 38, -90); arrow(p, 58, 38, 90) }),
    beam: sign((p) => { p.rect(10, 13, 56, 8, 4, [C.pink, C.red], I, 2); arrow(p, 38, 37, 180) }),
    burst: sign((p) => { p.rect(11, 12, 25, 33, 4, [C.gold, C.orange], I, 2.2); arrow(p, 54, 28, 90) }) } },
  Bolt: { costumes: { bolt: pic(34, 18, (p) => p.path('M2 9L16 3H26Q32 4 32 9Q32 14 26 15H16Z', ['#FFF6CF', C.gold, 'x'], I, 2)), pop: pic(46, 46, (p) => { for (let i = 0; i < 8; i++) p.group(`rotate(${i * 45} 23 23)`, () => p.path('M23 13L23 3', null, i % 2 ? C.gold : '#FFFFFF', 4.500)); p.circ(23, 23, 7, '#FFF6CF') }) } },
  Mark: { costumes: { mark: pic(56, 18, (p) => p.oval(28, 9, 26, 7.500, 'rgba(251,77,94,0.45)', '#FFFFFF', 2.500).oval(28, 9, 13, 3.500, 'rgba(255,255,255,0.75)')) } },
  Beam: { costumes: { thin: pic(350, 18, (p) => p.raw('<path d="M4 9H346" stroke="#FFB3C6" stroke-width="4" stroke-dasharray="10 9" stroke-linecap="round"/>')), on: pic(350, 18, (p) => p.rect(0, 0, 350, 18, 9, ['rgba(255,106,198,0.65)', 'rgba(251,77,94,0.65)']).rect(3, 4, 344, 10, 5, '#FFE9F1')) } },
  Burst: { costumes: { glow: pic(150, 230, (p) => p.rect(0, 0, 150, 230, 0, ['rgba(255,200,61,0)', 'rgba(255,200,61,0.42)']).oval(75, 226, 73, 9, 'rgba(255,255,255,0.75)'), 75, 226), burst: pic(150, 230, (p) => { p.rect(4, 0, 142, 228, 10, ['rgba(255,240,180,0.55)', 'rgba(255,150,50,0.95)']); for (let i = 0; i < 5; i++) p.path(`M${18 + i * 28} 228L${8 + i * 28} ${150 - (i % 2) * 50}L${26 + i * 28} ${120 - (i % 3) * 30}L${22 + i * 28} 20`, null, '#FFFFFF', 5) }, 75, 226) } },
  Board: { costumes: { board: pic(300, 160, (p) => { p.rect(2, 6, 296, 152, 18, 'rgba(10,4,30,0.45)').rect(2, 2, 296, 152, 18, ['#3A2C72', '#241A4E'], '#9C86FF', 3).text('Practice robot: 10 rounds', 150, 28, 21, '#FFFFFF'); p.text('Golem power', 16, 110, 16, '#FFD9A8', { align: 'start' }).text('up, down', 284, 110, 14, '#B9A8F5', { align: 'end' }).text('Golem rest', 16, 136, 16, '#BFE9FF', { align: 'start' }).text('left, right', 284, 136, 14, '#B9A8F5', { align: 'end' }) }) } },
  Lamp: { costumes: { off: pic(26, 26, (p) => p.circ(13, 13, 10, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.4)', 2)), pixel: pic(26, 26, (p) => p.circ(13, 13, 10.500, ['#D9CCFF', C.violet, 'r'], I, 2.2).path('M8 13l4 4l7-8', null, '#FFFFFF', 3)), golem: pic(26, 26, (p) => p.circ(13, 13, 10.500, ['#FFD9A8', C.orange, 'r'], I, 2.2).path('M9 9l8 8M17 9l-8 8', null, '#FFFFFF', 3)) } },
  Verdict: { costumes: { testing: words('Testing', C.sky, 24, 220), easy: words('Too easy!', C.mint, 24, 220), fair: words('A fair fight!', C.gold, 24, 220), hard: words('Too hard!', C.red, 24, 220) } },
  Banner: { costumes: { 'phase-2': words('Golem gets angry', C.orange, 34), 'phase-3': words('Golem is furious', C.red, 34), won: words('You win!', C.gold, 50), lost: words('Golem wins', C.sky, 44) } },
}
/* ---- code that comes in several copies ---- */
const FIGHT = '<(state) = [fight]>', OVER = `<not ${FIGHT}>`
const only = (test) => `when green flag clicked\nforever\n  if ${test} then\n    show\n  else\n    hide\n  end\nend` // a sprite that belongs to one screen
const mode = (n) => `if <(mode) = ${n}> then`
const key = (n) => `
when [${n}] key pressed
if ${OVER} then
  set [mode] to ${n}
  if <not <(state) = [practice]>> then
    if <not <(state) = [result]>> then
      set [state] to [ready]
    end
  end
end`
const choice = (name, n, y) => ({ name, from: 'Tag', costumes: [name.toLowerCase()], x: 0, y, give: `${only('<(state) = [title]>')}\n\nwhen this sprite clicked\nset [mode] to ${n}\nset [state] to [ready]` })
const mark = (k, place) => ({ name: 'Mark ' + k, from: 'Mark', x: 0, y: -111, visible: false, code: `
when green flag clicked
forever
  hide
  wait until <<(attack) = 2> and ${FIGHT}>
  ${place}
  show
  wait until <<(attack) = 0> or ${OVER}>
end` })
const rock = (k, top) => ({ name: 'Rock ' + k, from: 'Space Rock', costumes: ['small'], x: 0, y: 150, size: 105, visible: false, sounds: ['Crunch'], code: `
when green flag clicked
forever
  hide
  wait until <(strike) = 2>
  go to x: ([x position] of [Mark ${k}]) y: ${top}
  show
  repeat until <<(y position) < -92> or ${OVER}>
    change y by -11
    turn right ${7 + k} degrees
  end
  start sound [Crunch]${k === 1 ? '\n  set [strike] to 0' : ''}
end` })
const lamp = (k) => ({ name: 'Lamp ' + k, from: 'Lamp', x: -151.5 + 27 * (k - 1), y: 82, visible: false, give: only('<<(state) = [practice]> or <(state) = [result]>>'), code: `
when green flag clicked
forever
  switch costume to [off]
  wait until <<(round) > ${k - 1}> and <(state) = [practice]>>
  switch costume to (winner)
  wait until <(round) < ${k}>
end` })
const bar = (name, x, value) => ({ name, from: 'Meter', costume: 'm20', x, y: 158, size: 118, visible: false, vars: { shown: 100 }, give: only('<not <(state) = [title]>>'), code: `
when green flag clicked
forever
  change [shown] by (((${value}) - (shown)) / 4)
  if <(shown) > 2> then
    switch costume to ((round ((shown) / 5)) + 1)
  else
    switch costume to [m0]
  end
end` })
/* ---- a test robot that really plays: it reads the marks, jumps, steps aside and heals ---- */
const PLAY = `(() => { const x = s('Pixel').x, keys = ['space'], go = (to) => { if (x < to - 5) keys.push('right arrow'); if (x > to + 5) keys.push('left arrow') }
  if (v('attack') === 1) { const d = s('Wave').x - x; if (s('Wave').visible && d > 0 && d < 88) keys.push('up arrow') }
  if (v('attack') === 2) { const m = ['Mark 1', 'Mark 2', 'Mark 3'].map((n) => s(n).x); let best = x, far = 0; for (let k = -210; k <= 40; k += 5) { const near = Math.min(...m.map((a) => Math.abs(a - k))), worth = Math.min(near, 52) * 10 - Math.abs(k - x); if (worth > far) { far = worth; best = k } } go(best) }
  if (v('attack') === 4) go(s('Burst').x < -90 ? -40 : -140)
  if (v('attack') === 0) go(-60)
  if (v('my health') < 60 && v('attack') === 0) keys.push('h')
  return keys })()`
const start = (n) => [['wait', 0.3], ['key', n, 0.1], ['until', 'v("state") === "fight"', 3, 'Keys 1, 2 and 3 should start a fight.']]

export default {
  id: 'L1S45', title: 'Golem Fight', idea: 'Every rule of the fight is a number in a variable, and a practice robot measures if the numbers are fair.',
  story: 'The old Golem guards the arena. It shows a sign before every attack, so clever players can answer in time. Beat it, then become the game designer: find the numbers that make the fight fair.', how: 'Left and right run, up jumps, space shoots, H drinks a healing flask. Keys 1, 2 and 3 choose easy, medium or hard. P starts the practice robot, and there the arrow keys change the Golem.',
  power: [['<<> and <>>', 'true only when both sides are true'], ['<<> or <>>', 'true when at least one side is true']],
  art, scenes: { 'Golem Gate': arena('#1E1250', '#C2477E', '#4A1F63'), 'Arena Dawn': arena('#5B7BE8', '#FFC78F', '#8A6BC0', bits), 'Arena Dusk': arena('#0E0A2C', '#3B2F7E', '#1D1448') },
  backdrops: ['Golem Gate', 'Battle Arena', 'Arena Dawn', 'Arena Dusk'],
  vars: { state: 'title', mode: 2, 'my health': 100, 'golem health': 100, phase: 1, attack: 0, 'last attack': 0, strike: 0, 'hit power': 1, 'golem power': 18, 'rest time': 1.3, 'warn time': 1, 'wave speed': 9, heals: 2, healing: 0, 'speed y': 0, 'safe time': 0, step: 2, flash: 0, round: 0, wins: 0, winner: 'pixel', dodged: 'yes' },
  stage: { sounds: ['Win', 'Lose', 'Tada'], give: `
when green flag clicked
set [state] to [title]
set [mode] to 2
switch backdrop to [Golem Gate]
${['1', '2', '3'].map(key).join('\n')}

when [r] key pressed
set [state] to [title]
switch backdrop to [Golem Gate]

when green flag clicked
forever
  wait until <(state) = [ready]>
  wait 0.1 seconds
  set [my health] to 100
  set [golem health] to 100
  set [heals] to 2
  set [phase] to 1
  set [attack] to 0
  set [strike] to 0
  switch backdrop to [Battle Arena]
  set [state] to [fight]
end`, code: `
when green flag clicked
forever
  wait until <(mode) > 0>
  ${mode(1)}
    set [hit power] to 1.2
    set [golem power] to 14
    set [rest time] to 1.5
    set [warn time] to 1.2
    set [wave speed] to 7
  end
  ${mode(2)}
    set [hit power] to 1
    set [golem power] to 18
    set [rest time] to 1.3
    set [warn time] to 1
    set [wave speed] to 9
  end
  ${mode(3)}
    set [hit power] to 1
    set [golem power] to 20
    set [rest time] to 1.1
    set [warn time] to 0.9
    set [wave speed] to 11
  end
  set [mode] to 0
end

when green flag clicked
forever
  wait until <<${FIGHT} and <(golem health) < 1>> or <${FIGHT} and <(my health) < 1>>>
  if <(golem health) < 1> then
    set [state] to [won]
    switch backdrop to [Arena Dawn]
    start sound [Win]
  else
    set [state] to [lost]
    switch backdrop to [Arena Dusk]
    start sound [Lose]
  end
end` },
  sprites: [
    { name: 'Burst', from: 'Burst', costumes: ['glow', 'burst'], x: -165, y: -111, visible: false, sounds: ['Crash Cymbal'], code: `
when green flag clicked
forever
  hide
  wait until <<(attack) = 4> and ${FIGHT}>
  if <([x position] of [Pixel]) < -90> then
    set x to -165
  else
    set x to -15
  end
  switch costume to [glow]
  show
  wait until <<(strike) = 4> or ${OVER}>
  if <(strike) = 4> then
    switch costume to [burst]
    start sound [Crash Cymbal]
    wait 0.5 seconds
    set [strike] to 0
  end
  hide
  wait until <(attack) = 0>
end` },
    { name: 'Golem', from: 'Golem', x: 150, y: -53, size: 110, rot: "don't rotate", sounds: ['Growl', 'Alert', 'Bonk'], give: `
when green flag clicked
forever
  if <(flash) > 0> then
    change [flash] by -1
  end
  set [brightness] effect to ((flash) * 9)
  set [color] effect to (((phase) - 1) * 14)
end`, code: `
when green flag clicked
forever
  if ${FIGHT} then
    switch costume to [golem-calm]
    wait ((rest time) - ((phase) * 0.1)) seconds
    if ${FIGHT} then
      set [attack] to (pick random 1 to ((phase) + 1))
      if <(attack) = (last attack)> then
        change [attack] by 1
      end
      if <(attack) > ((phase) + 1)> then
        set [attack] to 1
      end
      set [last attack] to (attack)
      switch costume to [golem-angry]
      start sound [Alert]
      wait (warn time) seconds
      if <(attack) > 2> then
        wait 0.35 seconds
      end
      if ${FIGHT} then
        switch costume to [golem-slam]
        set [strike] to (attack)
        wait until <(strike) = 0>
      end
      set [attack] to 0
    end
  else
    set [phase] to 1
    if <(state) = [lost]> then
      switch costume to [golem-slam]
    else
      if <(state) = [practice]> then
        switch costume to [golem-angry]
        wait 0.1 seconds
        switch costume to [golem-slam]
        wait 0.1 seconds
      else
        switch costume to [golem-calm]
      end
    end
  end
end

when green flag clicked
forever
  if ${FIGHT} then
    if <<(golem health) < 67> and <(phase) = 1>> then
      set [phase] to 2
      set [flash] to 10
      start sound [Growl]
    end
    if <<(golem health) < 34> and <(phase) = 2>> then
      set [phase] to 3
      set [flash] to 10
      start sound [Growl]
    end
  end
end` },
    { name: 'Sign', from: 'Sign', x: 150, y: 82, size: 105, visible: false, code: `
when green flag clicked
forever
  if <<${FIGHT} and <(attack) > 0>> and <(strike) = 0>> then
    switch costume to (attack)
    show
  else
    hide
  end
end` },
    { name: 'Beam', from: 'Beam', costumes: ['thin', 'on'], x: -60, y: -28, visible: false, sounds: ['Zoop'], code: `
when green flag clicked
forever
  hide
  wait until <<(attack) = 3> and ${FIGHT}>
  switch costume to [thin]
  show
  wait until <<(strike) = 3> or ${OVER}>
  if <(strike) = 3> then
    switch costume to [on]
    start sound [Zoop]
    wait 0.9 seconds
    set [strike] to 0
  end
  hide
  wait until <(attack) = 0>
end` },
    { name: 'Wave', from: 'Shot', costumes: ['wave'], x: 100, y: -94, visible: false, sounds: ['Low Whoosh'], code: `
when green flag clicked
forever
  hide
  wait until <(strike) = 1>
  repeat (phase)
    go to x: 95 y: -94
    show
    start sound [Low Whoosh]
    repeat until <<(x position) < -228> or ${OVER}>
      change x by (0 - (wave speed))
    end
  end
  set [strike] to 0
end` },
    mark(1, 'set x to ([x position] of [Pixel])'),
    mark(2, 'set x to (([x position] of [Pixel]) + (pick random 55 to 100))\n  if <(x position) > 60> then\n    set x to (pick random -200 to -60)\n  end'),
    mark(3, 'set x to (([x position] of [Pixel]) - (pick random 55 to 100))\n  if <(x position) < -210> then\n    set x to (pick random -30 to 50)\n  end'),
    rock(1, 172), rock(2, 130), rock(3, 150),
    { name: 'Pixel', from: 'Pixel', x: -165, y: -83, size: 75, rot: "don't rotate", sounds: ['Jump', 'Magic Spell', 'Bonk'], code: `
when green flag clicked
forever
  if ${FIGHT} then
    if <(healing) > 0> then
      change [healing] by -1
      change [my health] by 1
    else
      if <key [left arrow] pressed?> then
        change x by -6
      end
      if <key [right arrow] pressed?> then
        change x by 6
      end
      if <<key [up arrow] pressed?> and <(y position) = -83>> then
        set [speed y] to 15
        start sound [Jump]
      end
      if <<key [h] pressed?> and <<(heals) > 0> and <(my health) < 71>>> then
        change [heals] by -1
        set [healing] to 30
        start sound [Magic Spell]
      end
    end
    if <(x position) > 40> then
      set x to 40
    end
    if <(x position) < -215> then
      set x to -215
    end
    change y by (speed y)
    change [speed y] by -1.1
    if <(y position) < -83> then
      set y to -83
      set [speed y] to 0
    end
    if <(safe time) > 0> then
      change [safe time] by -1
      set [ghost] effect to 45
    else
      set [ghost] effect to 0
      if <(strike) > 0> then
        if <<<touching [Wave] ?> or <touching [Beam] ?>> or <<touching [Burst] ?> or <<touching [Rock 1] ?> or <<touching [Rock 2] ?> or <touching [Rock 3] ?>>>>> then
          change [my health] by (0 - (golem power))
          set [healing] to 0
          set [safe time] to 45
          start sound [Bonk]
        end
      end
    end
  else
    go to x: -165 y: -83
    clear graphic effects
    set [speed y] to 0
    set [safe time] to 0
    set [healing] to 0
  end
end

when green flag clicked
forever
  if ${FIGHT} then
    if <(safe time) > 25> then
      switch costume to [pixel-hurt]
    else
      if <(y position) > -83> then
        if <(speed y) > 0> then
          switch costume to [pixel-jump]
        else
          switch costume to [pixel-fall]
        end
      else
        if <<key [left arrow] pressed?> or <key [right arrow] pressed?>> then
          change [step] by 0.35
          if <(step) > 5.4> then
            set [step] to 1.6
          end
          switch costume to (round (step))
        else
          switch costume to [pixel-idle]
        end
      end
    end
  else
    switch costume to [pixel-idle]
    if <(state) = [won]> then
      switch costume to [pixel-cheer]
    end
    if <(state) = [lost]> then
      switch costume to [pixel-hurt]
    end
    if <(state) = [practice]> then
      if <(dodged) = [yes]> then
        switch costume to [pixel-jump]
      else
        switch costume to [pixel-hurt]
      end
    end
  end
end` },
    { name: 'Bolt', from: 'Bolt', costumes: ['bolt', 'pop'], x: -120, y: -80, visible: false, sounds: ['Pew', 'Tap Snare'], code: `
when green flag clicked
forever
  hide
  wait until <<${FIGHT} and <(healing) = 0>> and <key [space] pressed?>>
  switch costume to [bolt]
  go to x: (([x position] of [Pixel]) + 24) y: (([y position] of [Pixel]) - 2)
  show
  start sound [Pew]
  repeat until <<touching [Golem] ?> or <(x position) > 225>>
    change x by 20
  end
  if <touching [Golem] ?> then
    if <(attack) = 0> then
      change [golem health] by (0 - ((hit power) * 2))
      set [flash] to 6
    else
      change [golem health] by (0 - (hit power))
      set [flash] to 2
    end
    switch costume to [pop]
    start sound [Tap Snare]
    wait 0.06 seconds
  end
  hide
  wait 0.2 seconds
end` },
    { name: 'Panel', from: 'Panel', x: 0, y: 158, visible: false, give: only('<not <(state) = [title]>>') },
    bar('My Bar', -120, 'my health'), bar('Golem Bar', 106, 'golem health'),
    { name: 'Phase', from: 'Phase', x: 0, y: 158, visible: false, give: only(FIGHT) + '\n\nwhen green flag clicked\nforever\n  switch costume to (phase)\nend' },
    { name: 'Flasks', from: 'Flasks', costume: 'heals-2', x: 0, y: 122, visible: false, give: only(FIGHT) + '\n\nwhen green flag clicked\nforever\n  switch costume to ((heals) + 1)\nend' },
    { name: 'Board', from: 'Board', x: -30, y: 54, visible: false, give: only('<<(state) = [practice]> or <(state) = [result]>>'), code: `
when green flag clicked
forever
  wait until <(state) = [practice]>
  set [round] to 0
  set [wins] to 0
  wait 0.3 seconds
  repeat until <<(round) = 10> or <not <(state) = [practice]>>>
    set [my health] to 100
    set [golem health] to 100
    set [heals] to 2
    repeat until <<(my health) < 1> or <(golem health) < 1>>
      if <(pick random 1 to 100) > ((warn time) * 50)> then
        set [dodged] to [no]
        change [my health] by (0 - (golem power))
      else
        set [dodged] to [yes]
      end
      change [golem health] by (0 - ((hit power) * (1 + ((rest time) * 4))))
      if <<(my health) < 35> and <<(my health) > 0> and <(heals) > 0>>> then
        change [heals] by -1
        change [my health] by 30
      end
      wait 0.05 seconds
    end
    if <(my health) > 0> then
      change [wins] by 1
      set [winner] to [pixel]
    else
      set [winner] to [golem]
    end
    change [round] by 1
    wait 0.25 seconds
  end
  if <(state) = [practice]> then
    set [state] to [result]
  end
end

when [up arrow] key pressed
if <<(state) = [result]> and <(golem power) < 40>> then
  change [golem power] by 1
end

when [down arrow] key pressed
if <<(state) = [result]> and <(golem power) > 1>> then
  change [golem power] by -1
end

when [right arrow] key pressed
if <<(state) = [result]> and <(rest time) < 3>> then
  change [rest time] by 0.1
end

when [left arrow] key pressed
if <<(state) = [result]> and <(rest time) > 0.5>> then
  change [rest time] by -0.1
end` },
    ...Array.from({ length: 10 }, (_, i) => lamp(i + 1)),
    { name: 'Verdict', from: 'Verdict', x: -30, y: 48, visible: false, give: only('<<(state) = [practice]> or <(state) = [result]>>'), code: `
when green flag clicked
forever
  if <(state) = [result]> then
    if <(wins) > 6> then
      switch costume to [easy]
    else
      if <(wins) > 3> then
        switch costume to [fair]
      else
        switch costume to [hard]
      end
    end
  else
    switch costume to [testing]
  end
end` },
    { name: 'Power Dial', from: 'Meter', costume: 'm9', x: -17, y: 29, size: 84, visible: false, give: only('<<(state) = [practice]> or <(state) = [result]>>') + '\n\nwhen green flag clicked\nforever\n  switch costume to ((round ((golem power) / 2)) + 1)\nend' },
    { name: 'Rest Dial', from: 'Meter', costume: 'm9', x: -17, y: 3, size: 84, visible: false, give: only('<<(state) = [practice]> or <(state) = [result]>>') + '\n\nwhen green flag clicked\nforever\n  switch costume to ((round ((rest time) * 6.6)) + 1)\nend' },
    { name: 'Banner', from: 'Banner', x: 0, y: 84, visible: false, give: `
when green flag clicked
forever
  hide
  set size to 100 %
  if <<(phase) > 1> and ${FIGHT}> then
    switch costume to ((phase) - 1)
    show
    wait 1.5 seconds
    hide
    wait until <<not <(phase) = (costume number)>> or ${OVER}>
    wait until <<(phase) = 3> or ${OVER}>
    if ${FIGHT} then
      switch costume to [phase-3]
      show
      wait 1.5 seconds
      hide
      wait until ${OVER}
    end
  end
  if <<(state) = [won]> or <(state) = [lost]>> then
    switch costume to (state)
    set size to 40 %
    show
    repeat 10
      change size by 6
    end
    wait until <not <<(state) = [won]> or <(state) = [lost]>>>
  end
end` },
    { name: 'Medal', from: 'Medal', x: 0, y: 14, size: 190, visible: false, code: `
when green flag clicked
forever
  if <(state) = [won]> then
    switch costume to [bronze]
    if <(my health) > 25> then
      switch costume to [silver]
    end
    if <(my health) > 60> then
      switch costume to [gold]
    end
    show
  else
    hide
  end
end` },
    { name: 'Logo', from: 'Logo', x: 0, y: 122, give: only('<(state) = [title]>') },
    choice('Easy', 1, 56), choice('Medium', 2, 14), choice('Hard', 3, -28),
    { name: 'Practice', from: 'Practice Tag', x: 0, y: -70, give: only('<(state) = [title]>') + '\n\nwhen this sprite clicked\nswitch backdrop to [Battle Arena]\nset [state] to [practice]\n\nwhen [p] key pressed\nif <not <(state) = [fight]>> then\n  switch backdrop to [Battle Arena]\n  set [state] to [practice]\nend' },
    { name: 'Play', from: 'Tag', costumes: ['play'], x: 32, y: -146, visible: false, give: only('<(state) = [result]>') + '\n\nwhen this sprite clicked\nset [state] to [ready]' },
    { name: 'Menu', from: 'Tag', costumes: ['menu'], x: -92, y: -146, visible: false, give: `
when green flag clicked
forever
  if <<(state) = [won]> or <(state) = [lost]>> then
    go to x: 0 y: -146
    show
  else
    go to x: -92 y: -146
    if <(state) = [result]> then
      show
    else
      hide
    end
  end
end

when this sprite clicked
set [state] to [title]
switch backdrop to [Golem Gate]` },
    { name: 'Help', from: 'Help', x: 0, y: -146, give: only('<(state) = [title]>') },
  ],
  steps: [
    { title: 'Run and jump', do: 'Keys 1 to 3 already open the arena. Give Pixel one game loop: move by 6, stay between x -215 and 40, and jump with speed y. The floor is at y -83.', code: 'change y by (speed y)\nchange [speed y] by -1.1\nif <(y position) < -83> then\n  set y to -83\n  set [speed y] to 0\nend' },
    { title: 'Show how Pixel feels', do: 'A second loop picks the costume: jump when speed y is above 0, fall when it is below, costumes 2 to 5 while running, idle when standing.' },
    { title: 'Shoot', do: 'The bolt waits for the space key, starts at Pixel and flies until it touches the Golem or leaves. A hit takes hit power from golem health. A resting Golem (attack is 0) loses twice as much.' },
    { title: 'Smooth bars', do: 'Each bar has its own variable shown. It moves a quarter of the way to the real health each time. Then turn it into costume 1 to 21.', code: 'change [shown] by (((my health) - (shown)) / 4)\nswitch costume to ((round ((shown) / 5)) + 1)' },
    { title: 'The Golem thinks', do: 'The Golem rests, picks an attack number, warns, and then strikes. Two variables tell everybody: attack is set at the warning, strike only when it is dangerous. The Sign shows attack while strike is 0.', code: 'set [attack] to (pick random 1 to ((phase) + 1))\nwait (warn time) seconds\nset [strike] to (attack)\nwait until <(strike) = 0>\nset [attack] to 0' },
    { title: 'Attacks 1 and 2', do: 'Attack 1: a wave runs along the floor, so jump. Attack 2: three marks show where rocks will land, so step aside. When an attack is over, it sets strike back to 0.' },
    { title: 'Attacks 3 and 4', do: 'Attack 3: a beam at head height, so stay on the ground. Attack 4: the half of the arena where Pixel stands lights up and bursts, so leave it. Show a harmless picture first.' },
    { title: 'Hurt once, then safe', do: 'If strike is above 0 and Pixel touches an attack, take golem power from my health and set safe time to 45. While safe time counts down, nothing can hurt.' },
    { title: 'Flasks', do: 'H drinks one of two flasks. Healing takes 30 turns of the loop. Each turn gives 1 health, but Pixel can neither move nor shoot. Is it worth it now?' },
    { title: 'Phases and endings', do: 'Below 67 health phase 2 begins, below 34 phase 3. More attacks, shorter rests, more waves. One referee on the stage watches both healths and sets state to won or lost.' },
    { title: 'Three modes', do: 'All numbers live in one place on the stage: hit power, golem power, rest time, warn time and wave speed for mode 1, 2 and 3.' },
    { title: 'The practice robot', do: 'P plays 10 quick rounds with dice. More warn time means a better chance to dodge. Count the wins and tune the numbers until the robot wins about half.', code: 'if <(pick random 1 to 100) > ((warn time) * 50)> then\n  change [my health] by (0 - (golem power))\nend' },
  ],
  hints: ['Does one wave take all your health? It touches Pixel for many turns of the loop. Set safe time at the first touch and test it before the next one.', 'Is the Golem stuck after a strike? It waits until strike is 0. The attack that is running must set it back at its end.', 'To test attack 4 at once, write set attack to 4 in place of pick random. Take it out again later.', 'Is the beam unfair? Count the time: a jump lasts almost a second, so the warning must be longer than that.', 'Change only one number at a time, then press P. If you change three, you do not know which one helped.'],
  extra: ['Invent attack 5 with its own sign, its own answer and its own sprite.', 'Let the practice robot test all three modes in a row and say which one is the fairest.', 'Add a combo: five hits without being hurt make the next bolt three times as strong.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Pixel runs, jumps and lands again', test: [...start('2'), ['is', '(window.x0 = s("Pixel").x) < 1000', 'Pixel is missing.'], ['key', 'right arrow', 0.6], ['is', 's("Pixel").x > window.x0 + 30', 'The right arrow should move Pixel to the right.'], ['is', '(window.y0 = s("Pixel").y) < 1000', 'Pixel is missing.'], ['down', 'up arrow'], ['wait', 0.25], ['up', 'up arrow'], ['is', 's("Pixel").y > window.y0 + 30', 'The up arrow should make Pixel jump.'], ['until', 'Math.abs(s("Pixel").y - window.y0) < 3', 3, 'After the jump Pixel should land on the floor again.']] },
    { medal: 'bronze', step: 3, text: 'Bolts take health from the Golem', test: [...start('2'), ['down', 'space'], ['until', 'v("golem health") < 100', 4, 'A bolt that touches the Golem should take away golem health.'], ['up', 'space'], ['wait', 1], ['is', 'v("golem health") > 60', 'One shot should not take that much health.']] },
    { medal: 'silver', step: 5, text: 'The Golem warns before it strikes', test: [...start('2'), ['until', 'v("attack") > 0', 8, 'After its rest the Golem should set attack to a number.'], ['wait', 0.1], ['is', 'v("strike") === 0 && s("Sign").visible', 'First only the Sign should show. Strike must still be 0.'], ['until', 'v("strike") > 0', 5, 'After the warning, strike should get the number of the attack.'], ['until', 'v("strike") === 0 && v("attack") === 0', 14, 'After the attack, strike and attack should be 0 again.']] },
    { medal: 'silver', step: 8, text: 'A hit costs golem power, but only once', test: [...start('2'), ['until', 'v("my health") < 100', 30, 'Pixel stands still, so an attack should hurt.'], ['wait', 0.3], ['is', 'v("my health") === 100 - v("golem power")', 'One attack should take golem power one time. Use safe time.']] },
    { medal: 'silver', step: 9, text: 'H heals, but a flask is used up', test: [...start('1'), ['set', 'my health', 40], ['key', 'h', 0.2], ['until', 'v("my health") > 55', 3, 'H should give health back.'], ['is', 'v("heals") === 1', 'One flask of two should be used up.']] },
    { medal: 'gold', step: 10, text: 'Three phases, and two different endings', test: [...start('2'), ['set', 'golem health', 60], ['until', 'v("phase") === 2', 2, 'Below 67 health, phase should be 2.'], ['set', 'golem health', 30], ['until', 'v("phase") === 3', 2, 'Below 34 health, phase should be 3.'], ['set', 'golem health', 0], ['until', 'v("state") === "won"', 2, 'Without golem health, state should be won.'], ...start('2'), ['set', 'my health', 0], ['until', 'v("state") === "lost"', 2, 'Without my health, state should be lost.']] },
    { medal: 'gold', step: 11, text: 'Easy, medium and hard have their own numbers', test: [['wait', 0.3], ['key', '1', 0.1], ['wait', 0.5], ['is', '(window.easy = [v("golem power"), v("warn time")]).length === 2', 'Numbers are missing.'], ['stop'], ['flag'], ['key', '3', 0.1], ['wait', 0.5], ['is', 'v("golem power") > window.easy[0] && v("warn time") < window.easy[1]', 'Hard should have more golem power and less warn time than easy.']] },
    { medal: 'gold', step: 12, text: 'The practice robot plays 10 rounds, and medium is fair', test: [['wait', 0.3], ['key', 'p', 0.1], ['until', 'v("round") === 10', 50, 'The practice robot should play 10 rounds.'], ['wait', 0.6], ['is', 'v("state") === "result"', 'After 10 rounds, state should be result.'], ['is', 'v("wins") > 1 && v("wins") < 9', 'Medium is not fair yet. The robot should win about half of the rounds.']] },
  ],
  play: [
    ['wait', 0.5], ['is', 'v("state") === "title" && s("Logo").visible && s("Easy").visible', 'the title shows'], ...start('2'), ['bot', PLAY, 40, 'v("attack") === 2 && v("strike") === 2 && s("Rock 2").y < 40'], ['shot'],
    ['bot', PLAY, 90, 'v("phase") === 3 && v("strike") === 1 && s("Wave").x < 10'], ['shot'], ['bot', PLAY, 90, 'v("state") !== "fight"'], ['is', 'v("state") === "won"', 'a careful player wins medium'], ['wait', 1], ['shot'],
    ['click', 'Menu'], ['wait', 0.3], ['is', 'v("state") === "title"', 'back to the menu'], ['shot'],
    ['key', 'p', 0.1], ['until', 'v("round") === 6', 30, 'practice runs'], ['shot'], ['until', 'v("state") === "result"', 40, 'practice ends'], ['wait', 0.3], ['is', '!s("Golem").saying && s("Verdict").visible', 'the verdict shows'], ['is', '(window.w = v("golem power")) > 0', ''], ['key', 'up arrow', 0.1], ['is', 'v("golem power") === window.w + 1', 'tuning works'], ['key', 'down arrow', 0.1],
    ['key', '3', 0.1], ['wait', 0.2], ['is', 'v("state") === "result" && v("golem power") === 20', 'numbers load in the practice room'], ['click', 'Play'], ['wait', 0.4], ['is', 'v("state") === "fight" && v("golem health") === 100', 'plays with these numbers'], ['until', 'v("state") === "lost"', 60, 'standing still loses'], ['wait', 1], ['shot'],
    ['flag'], ['wait', 0.4], ['is', 'v("state") === "title" && v("golem power") === 18 && s("Pixel").x === -165 && !s("Wave").visible && !s("Banner").visible', 'starts again cleanly'],
  ],
}
