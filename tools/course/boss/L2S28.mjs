import { C, lite, dark, pic, star } from '../../art/draw.mjs'
import { S, ALL, letters, card, write, wipe, born } from './kit.mjs'
// data of the game: used once in the clean code, and copied again and again in the long code
const TARGETS = [[-210, 88, 2, 1], [-110, 88, 2, 2], [10, 88, 2, 1], [120, 88, 2, 4], [-190, 22, -3, 2], [-70, 22, -3, 1], [50, 22, -3, 3], [170, 22, -3, 1], [-200, -44, 4, 4], [-90, -44, 4, 2], [40, -44, 4, 1], [150, -44, 4, 3]]
const LOOKS = ['duck', 'star', 'cake', 'bomb'], WORTH = [10, 25, 50, -30], NOISE = ['Squeaky Toy', 'Coin', 'Collect', 'Oops']
const ROUNDS = [[60, 20, 1], [100, 20, 1.2], [140, 20, 1.4], [180, 20, 1.6], [220, 20, 1.8]]
const FLY = [[5, 120, 10], [-5, 120, 20], [6, 60, 30], [-6, 60, 40], [7, 30, 60]]
const booth = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#1B2A5E', '#4C2A78']); for (let i = 0; i < 40; i++) p.circ((i * 131 + 20) % 480, (i * 47) % 120, 1.2, 'rgba(255,255,255,0.5)')
  p.rect(6, 50, 468, 232, 10, ['#7A3E1D', '#5A2A12'], '#2B1408', 3)
  for (const [y, c] of [[118, '#38BDF8'], [184, '#34D399'], [250, '#FF6AC6']]) { p.rect(12, y - 62, 456, 62, 4, 'rgba(255,220,160,0.12)'); let d = `M12 ${y}`; for (let x = 12; x < 468; x += 38) d += `Q${x + 9.5} ${y - 13} ${x + 19} ${y}T${x + 38} ${y}`; p.path(d + `V${y + 12}H12Z`, [lite(c, 0.3), dark(c, 0.15)], C.ink, 2) }
  for (let i = 0; i < 12; i++) p.path(`M${i * 40} 22H${i * 40 + 40}V50Q${i * 40 + 20} 68 ${i * 40} 50Z`, i % 2 ? '#FFF4E0' : '#E8445A', C.ink, 2)
  p.rect(0, 0, 480, 28, 0, '#1B1238').rect(0, 25, 480, 5, 2, '#FFC83D').rect(6, 284, 468, 70, 12, 'rgba(10,8,36,0.7)', '#FFC83D', 2.5)
})
const prize = {
  duck: pic(56, 50, (p) => p.path('M8 30Q8 44 26 44H34Q50 42 50 26Q44 32 36 28Q42 22 40 14Q36 4 26 6Q16 8 17 18Q18 24 20 27Q14 30 8 24Z', ['#FFE680', '#F9B233'], C.ink, 2.6).circ(27, 15, 2.6, C.ink).path('M17 17L7 20L17 23Z', '#FF8A3D', C.ink, 2).path('M26 32Q34 40 42 32', null, '#C9811A', 2.4)),
  star: pic(56, 50, (p) => p.poly(star(28, 26, 23), ['#A5F3FC', '#0EA5C6'], C.ink, 2.6).circ(28, 27, 8, '#FFFFFF').circ(28, 27, 4, '#FB4D5E')),
  cake: pic(56, 50, (p) => p.path('M10 24H46L41 46H15Z', ['#FF9AD8', '#D63384'], C.ink, 2.6).path('M8 24Q8 12 20 14Q28 2 36 14Q48 12 48 24Z', ['#FFFFFF', '#FFE3F3'], C.ink, 2.6).circ(28, 8, 5, '#FB4D5E', C.ink, 2)),
  bomb: pic(56, 50, (p) => p.circ(27, 29, 18, ['#5B5F7A', '#23243A', 'r'], C.ink, 2.6).rect(23, 7, 9, 7, 2, '#8D92AE', C.ink, 2).path('M28 7Q32 0 40 4', null, '#C9A468', 3).poly(star(42, 5, 6), '#FFC83D', '#FF8A3D', 1.5).circ(20, 23, 4, 'rgba(255,255,255,0.4)')),
}
const shell = pic(20, 34, (p) => p.path('M4 14Q4 2 10 2Q16 2 16 14V30H4Z', ['#FFE680', '#F08C2E'], C.ink, 2).rect(3, 26, 14, 6, 2, '#B45309', C.ink, 2)), lamp = (c) => pic(26, 26, (p) => p.circ(13, 13, 10.5, [lite(c, 0.4), c], C.ink, 2.2))
const each = (l, f) => l.map((q, i) => f(q, i + 1)).join('\n')
// the long code: the block write, copied for each text
const longWrite = (text, left, up, size) => `set [copy] to 1\nset size to ${size} %\nset [n] to 0\nrepeat (length of ${text})\n  change [n] by 1\n  go to x: (${left} + ((n) * ${+(size * 0.2).toFixed(2)})) y: ${up}\n  switch costume to (letter (n) of ${text})\n  create clone of [myself]\nend\nset [copy] to 0`
const nums = (n) => Array.from({ length: n }, (_, i) => i)
const go = [['mouse', 0, -150, false], ['wait', 0.4], ['key', 'space', 0.05], ['until', 'v("mode") === "play"', 5, 'Space should start round 1, mode should be play.']]
const few = (who, n) => ['is', `blocks('${who}') < ${n}`, `${who} still has too many blocks. Get it below ${n}.`]
const shooter = (secs, stop, bad = false) => ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; if (v('mode') !== 'play') return { keys: [], mouse: [0, -150, false] }; if (v('shells') == 0) return { keys: W.f % 4 < 2 ? ['space'] : [], mouse: [0, -150, false] }; if (W.q?.length) return W.q.shift(); const t = [...all('Target'), s('Bonus')].filter((e) => e.visible && e.ghost < 5 && Math.abs(e.x) < 215 && (${bad} ? e.costume === 'bomb' : e.costume !== 'bomb')).sort((a, b) => ['cake', 'star', 'duck'].indexOf(a.costume) - ['cake', 'star', 'duck'].indexOf(b.costume))[0]; if (!t) return []; const m = (d) => ({ keys: [], mouse: [Math.round(t.x), Math.round(t.y), d] }); W.q = [m(true), m(true), m(false), m(false), m(false), m(false)]; return m(false) })()`, secs, stop]

const long = {
  stage: `
when green flag clicked
set [mode] to [title]
set [message] to [SPACE: START]
set [round] to 0
set [score] to 0
set [shells] to 6
set [points] to 0
delete all of [results]
add [empty] to [results]
add [empty] to [results]
add [empty] to [results]
add [empty] to [results]
add [empty] to [results]
broadcast [set up]
broadcast [draw]

when [space] key pressed
if <<(mode) = [title]> or <<(mode) = [won]> or <(mode) = [lost]>>> then
  broadcast [new game]
end

when I receive [new game]
set [mode] to [between]
set [score] to 0
delete all of [results]
add [empty] to [results]
add [empty] to [results]
add [empty] to [results]
add [empty] to [results]
add [empty] to [results]
${each(ROUNDS, ([need, secs, speed], i) => `if <not <(mode) = [lost]>> then
  set [mode] to [between]
  set [round] to ${i}
  set [need] to ${need}
  set [speed] to ${speed}
  set [points] to 0
  set [shells] to 6
  set [time] to ${secs}
  set [message] to [ROUND ${i}]
  broadcast [stand up]
  broadcast [draw]
  start sound [Referee Whistle]
  wait 1.5 seconds
  set [mode] to [play]
  broadcast [draw]
  repeat until <<(time) < 0.1> or <not <(points) < ${need}>>>
    wait 0.1 seconds
    change [time] by -0.1
    if <(round ((time) * 10)) = 170> then
      broadcast [bonus]
    end
  end
  change [score] by (points)
  if <(points) < ${need}> then
    replace item ${i} of [results] with [bad]
    set [mode] to [lost]
    set [message] to [SHOP IS CLOSED]
    start sound [Lose]
  else
    replace item ${i} of [results] with [good]
    change [score] by ((round (time)) * 5)
    start sound [Collect]
  end
end`)}
if <not <(mode) = [lost]>> then
  set [mode] to [won]
  set [message] to [MASTER OF THE FAIR]
  start sound [Win]
end
if <(score) > (best)> then
  set [best] to (score)
end
broadcast [draw]`,
  target: `
when I receive [set up]
if <(id) = 0> then
  hide
  ${each(nums(12), (_, k) => `set [id] to ${k}\n  create clone of [myself]`).replace(/\n/g, '\n  ')}
  set [id] to 0
end

when I start as a clone
${each(TARGETS, ([x, y, way, kind], k) => `if <(id) = ${k}> then
  go to x: ${x} y: ${y}
  set [way] to ${way}
  set [kind] to ${kind}
  switch costume to [${LOOKS[kind - 1]}]
end`)}
show
forever
  if <(mode) = [play]> then
${each(TARGETS, ([, , way], k) => `    if <(id) = ${k}> then
      change x by (${way} * (speed))
      if <(x position) ${way > 0 ? '>' : '<'} ${way > 0 ? 245 : -245}> then
        set x to ${way > 0 ? -244 : 244}
      end
    end`)}
  end
end

when I receive [stand up]
clear graphic effects
set [down] to 0

when I receive [shot]
if <<(id) > 0> and <(down) = 0>> then
  if <<([abs] of ((shot x) - (x position))) < 24> and <([abs] of ((shot y) - (y position))) < 23>> then
    set [down] to 1
${each(LOOKS, (_, k) => `    if <(kind) = ${k}> then
      start sound [${NOISE[k - 1]}]
      change [points] by ${WORTH[k - 1]}
      set [worth] to ${WORTH[k - 1]}
      broadcast [points]
      broadcast [draw]
    end`)}
    change [ghost] effect by 20
    wait 0.03 seconds
    change [ghost] effect by 20
    wait 0.03 seconds
    change [ghost] effect by 20
    wait 0.03 seconds
    change [ghost] effect by 20
    wait 0.03 seconds
    change [ghost] effect by 20
    wait 2 seconds
    clear graphic effects
    set [down] to 0
  end
end`,
  bonus: `
when I receive [bonus]
${each(FLY, ([way, high, wave], i) => `if <(round) = ${i}> then
  clear graphic effects
  go to x: ${way > 0 ? -230 : 230} y: ${high}
  show
  repeat until <<(x position) ${way > 0 ? '>' : '<'} ${way > 0 ? 229 : -229}> or <not <(mode) = [play]>>>
    change x by ${way}
    set y to (${high} + (([sin] of ((x position) * 3)) * ${wave}))
  end
  hide
end`)}

when I receive [shot]
if <<([abs] of ((shot x) - (x position))) < 24> and <([abs] of ((shot y) - (y position))) < 23>> then
  if <not <(round) = 0>> then
    start sound [Collect]
    change [points] by 50
    set [worth] to 50
    broadcast [points]
    broadcast [draw]
    go to x: 0 y: 175
    hide
  end
end`,
  timer: `
when green flag clicked
forever
${each(nums(21), (k) => `  if <([ceiling] of (time)) = ${k}> then\n    switch costume to [m${k}]\n  end`)}
end`,
  shells: `
when I receive [set up]
if <(id) = 0> then
${each(nums(6), (_, k) => `  set [id] to ${k}\n  go to x: ${-76 + k * 17} y: -139\n  create clone of [myself]`)}
  set [id] to 0
  hide
end

when I start as a clone
show

when I receive [draw]
${each(nums(6), (_, k) => `if <(id) = ${k}> then\n  set [ghost] effect to 0\n  if <(shells) < ${k}> then\n    set [ghost] effect to 80\n  end\nend`)}`,
  lamps: `
when I receive [set up]
if <(id) = 0> then
${each(nums(5), (_, k) => `  set [id] to ${k}\n  go to x: ${-70 + k * 24} y: 166\n  create clone of [myself]`)}
  set [id] to 0
  hide
end

when I start as a clone
show

when I receive [draw]
${each(nums(5), (_, k) => `if <(id) = ${k}> then\n  switch costume to (item ${k} of [results])\nend`)}`,
  points: `
when I receive [points]
if <(copy) = 0> then
  show the points
end

define show the points :: fast
${each(WORTH, (w) => `if <(worth) = ${w}> then
  ${longWrite(`[${w > 0 ? '+' + w : w}]`, '((shot x) - 30)', '((shot y) + 18)', 70).replace(/\n/g, '\n  ')}
end`)}

when I start as a clone
show
repeat 18
  change y by 2
end
delete this clone`,
  ink: S(wipe('draw'), born, `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  show all texts
end`, `
define show all texts :: fast
${[['(join [SCORE ] (score))', '-236', '166', 50], ['(join [BEST ] (best))', '100', '166', 50], ['(join [ROUND ] (round))', '-226', '-124', 50], ['(join (points) (join [/] (need)))', '-226', '-151', 80]].map((q) => longWrite(...q)).join('\n')}
if <not <(mode) = [play]>> then
  go to [front] layer
  ${longWrite('(message)', '(0 - (((length of (message)) + 1) * 8))', '20', 80).replace(/\n/g, '\n  ')}
end`),
}
export default {
  id: 'L2S28', title: 'The Big Clean', idea: 'The game stays the same, but the code gets less than half as long.',
  story: 'This fair game works. But look inside: the same blocks are copied again and again. One small change would take all day. Clean it up without breaking anything!', how: 'Space starts, a click shoots. Space also loads 6 new shells. Hit ducks, stars and cakes, never a bomb. Reach the points of all five rounds.',
  power: [['define round (need) (speed)', 'one block instead of five copies'], ['(item (kind) of [worth of])', 'a list instead of many ifs'], ['define write (text) at (left) (up) size (big) :: fast', 'one writer for all texts']],
  scenes: { 'Fair Booth': booth }, backdrops: ['Fair Booth'],
  art: { Target: { costumes: prize }, Shells: { costumes: { shell } }, Lamps: { costumes: { empty: lamp('#5B5F7A'), good: lamp('#34D399'), bad: lamp('#FB4D5E') } }, Sight: { costumes: { sight: pic(54, 54, (p) => p.circ(27, 27, 20, 'rgba(255,255,255,0.1)', '#120C2E', 5).circ(27, 27, 20, null, '#FFFFFF', 2.5).path('M27 2V17M27 37V52M2 27H17M37 27H52', null, '#120C2E', 5).path('M27 2V17M27 37V52M2 27H17M37 27H52', null, '#FFFFFF', 2.5).circ(27, 27, 2.5, '#FB4D5E')) } }, Bonus: { costumes: { bird: pic(64, 50, (p) => p.path('M8 22Q18 4 36 14Q48 8 52 20L62 24L52 28Q46 42 30 40Q12 40 8 22Z', ['#FFE680', '#F59E0B'], C.ink, 2.6).path('M20 22Q30 2 40 20Q34 32 20 22Z', ['#FFFFFF', '#FFE3A8'], C.ink, 2.2).circ(47, 19, 2.4, C.ink)) } }, Note: { costumes: { title: pic(340, 104, (p) => { card(p, 5, 4, 330, 90, 20); p.text('DUCK FAIR', 170, 64, 42, '#FFD866', { stroke: '#4A2A05', sw: 1.5 }) }), note: pic(340, 104, (p) => card(p, 5, 4, 330, 90, 20)) } }, Ink: { costumes: letters(ALL + '-') }, Points: { costumes: letters(ALL + '-', '#FFE066', '#5A2A05') } },
  vars: { mode: 'title', round: 0, score: 0, best: 0, points: 0, need: 60, speed: 1, time: 20, shells: 6, 'shot x': 0, 'shot y': 0, worth: 0, message: '' },
  lists: { results: ['empty', 'empty', 'empty', 'empty', 'empty'], looks: LOOKS, 'worth of': WORTH, noises: NOISE },
  stage: { sounds: ['Win', 'Lose', 'Collect', 'Referee Whistle'], start: long.stage, code: `
when green flag clicked
get ready [title] [SPACE: START]
broadcast [set up]

define get ready (new mode) (text)
set [mode] to (new mode)
set [message] to (text)
set [round] to 0
set [score] to 0
set [points] to 0
set [shells] to 6
delete all of [results]
repeat 5
  add [empty] to [results]
end
broadcast [draw]

when [space] key pressed
if <<(mode) = [title]> or <<(mode) = [won]> or <(mode) = [lost]>>> then
  broadcast [new game]
end

when I receive [new game]
get ready [between] []
repeat until <<(round) = 5> or <(mode) = [lost]>>
  play round (20 + (((round) + 1) * 40)) (1 + ((round) * 0.2))
end
if <not <(mode) = [lost]>> then
  finish [won] [MASTER OF THE FAIR] [Win]
end
if <(score) > (best)> then
  set [best] to (score)
end
broadcast [draw]

define finish (new mode) (text) (sound)
set [mode] to (new mode)
set [message] to (text)
start sound (sound)

define play round (points needed) (new speed)
set [mode] to [between]
change [round] by 1
set [need] to (points needed)
set [speed] to (new speed)
set [points] to 0
set [shells] to 6
set [time] to 20
set [message] to (join [ROUND ] (round))
broadcast [stand up]
broadcast [draw]
start sound [Referee Whistle]
wait 1.5 seconds
set [mode] to [play]
broadcast [draw]
repeat until <<(time) < 0.1> or <not <(points) < (need)>>>
  wait 0.1 seconds
  change [time] by -0.1
  if <(round ((time) * 10)) = 170> then
    broadcast [bonus]
  end
end
change [score] by (points)
if <(points) < (need)> then
  replace item (round) of [results] with [bad]
  finish [lost] [SHOP IS CLOSED] [Lose]
else
  replace item (round) of [results] with [good]
  change [score] by ((round (time)) * 5)
  start sound [Collect]
end` },
  sprites: [
    { name: 'Target', from: 'Target', x: -110, y: 88, vars: { id: 0, way: 2, kind: 1, down: 0 }, sounds: [...new Set(NOISE)], start: long.target, code: `
when I receive [set up]
if <(id) = 0> then
  hide
  ${TARGETS.map((q) => `target ${q.join(' ')}`).join('\n  ')}
  set [id] to 0
end

define target (x) (y) (steps) (number) :: fast
change [id] by 1
go to x: (x) y: (y)
set [way] to (steps)
set [kind] to (number)
switch costume to (item (kind) of [looks])
create clone of [myself]

when I start as a clone
show
forever
  if <(mode) = [play]> then
    change x by ((way) * (speed))
    if <([abs] of (x position)) > 245> then
      set x to (-244 * ((way) / ([abs] of (way))))
    end
  end
end

when I receive [stand up]
clear graphic effects
set [down] to 0

when I receive [shot]
if <<(id) > 0> and <(down) = 0>> then
  if <<([abs] of ((shot x) - (x position))) < 24> and <([abs] of ((shot y) - (y position))) < 23>> then
    set [down] to 1
    start sound (item (kind) of [noises])
    set [worth] to (item (kind) of [worth of])
    change [points] by (worth)
    broadcast [points]
    broadcast [draw]
    repeat 5
      change [ghost] effect by 20
      wait 0.03 seconds
    end
    wait 2 seconds
    clear graphic effects
    set [down] to 0
  end
end` },
    { name: 'Bonus', from: 'Bonus', visible: false, y: 175, sounds: ['Collect'], start: long.bonus, code: `
when I receive [bonus]
fly (item (round) of [bird way]) (item (round) of [bird high]) (item (round) of [bird wave])

define fly (steps) (high) (wave)
clear graphic effects
set x to (-230 * ((steps) / ([abs] of (steps))))
set y to (high)
show
repeat until <<([abs] of (x position)) > 231> or <not <(mode) = [play]>>>
  change x by (steps)
  set y to ((high) + (([sin] of ((x position) * 3)) * (wave)))
end
hide

when I receive [shot]
if <<([abs] of ((shot x) - (x position))) < 24> and <([abs] of ((shot y) - (y position))) < 23>> then
  if <not <(round) = 0>> then
    start sound [Collect]
    set [worth] to 50
    change [points] by (worth)
    broadcast [points]
    broadcast [draw]
    go to x: 0 y: 175
    hide
  end
end`, lists: { 'bird way': FLY.map((q) => q[0]), 'bird high': FLY.map((q) => q[1]), 'bird wave': FLY.map((q) => q[2]) } },
    { name: 'Timer', from: 'Meter', x: 158, y: -139, size: 110, costume: 'm20', start: long.timer, code: `
when green flag clicked
forever
  switch costume to (join [m] ([ceiling] of (time)))
end` },
    { name: 'Shells', from: 'Shells', x: -59, y: -139, size: 90, vars: { id: 0 }, start: long.shells, code: `
when I receive [set up]
if <(id) = 0> then
  repeat 6
    change [id] by 1
    go to x: (-76 + ((id) * 17)) y: -139
    create clone of [myself]
  end
  set [id] to 0
  hide
end

when I start as a clone
show

when I receive [draw]
set [ghost] effect to 0
if <(shells) < (id)> then
  set [ghost] effect to 80
end` },
    { name: 'Lamps', from: 'Lamps', x: -46, y: 166, size: 80, vars: { id: 0 }, start: long.lamps, code: `
when I receive [set up]
if <(id) = 0> then
  repeat 5
    change [id] by 1
    go to x: (-70 + ((id) * 24)) y: 166
    create clone of [myself]
  end
  set [id] to 0
  hide
end

when I start as a clone
show

when I receive [draw]
switch costume to (item (id) of [results])` },
    { name: 'Note', from: 'Note', x: 0, y: 20, costume: 'title', give: `
when I receive [draw]
switch costume to [note]
if <(mode) = [play]> then
  hide
else
  show
end` },
    { name: 'Points', from: 'Points', visible: false, vars: { copy: 0, n: 0 }, start: long.points, code: `
when I receive [points]
if <(copy) = 0> then
  if <(worth) > 0> then
    write (join [+] (worth)) at ((shot x) - 30) ((shot y) + 18) size 70
  else
    write (worth) at ((shot x) - 30) ((shot y) + 18) size 70
  end
end

${write}

when I start as a clone
show
repeat 18
  change y by 2
end
delete this clone` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, start: long.ink, code: S(write, wipe('draw'), born, `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write (join [SCORE ] (score)) at -236 166 size 50
  write (join [BEST ] (best)) at 100 166 size 50
  write (join [ROUND ] (round)) at -226 -124 size 50
  write (join (points) (join [/] (need))) at -226 -151 size 80
  if <not <(mode) = [play]>> then
    go to [front] layer
    write (message) at (0 - (((length of (message)) + 1) * 8)) 20 size 80
  end
end`) },
    { name: 'Sight', from: 'Sight', visible: false, vars: { was: 0 }, sounds: ['Pop', 'Snap', 'Low Boing'], give: `
when green flag clicked
hide
forever
  go to [mouse-pointer]
  if <(mode) = [play]> then
    go to [front] layer
    show
    if <<mouse down?> and <(was) = 0>> then
      shoot
    end
  else
    hide
  end
  set [was] to 0
  if <mouse down?> then
    set [was] to 1
  end
end

define shoot
if <(shells) > 0> then
  start sound [Pop]
  change [shells] by -1
  set [shot x] to (x position)
  set [shot y] to (y position)
  broadcast [shot]
  broadcast [draw]
else
  start sound [Low Boing]
end

when [space] key pressed
if <(mode) = [play]> then
  repeat until <(shells) > 5>
    change [shells] by 1
    start sound [Snap]
    broadcast [draw]
    wait 0.08 seconds
  end
end` },
  ],
  steps: [
    { title: 'Play and look', do: 'Play the game once and write down what happens. Then look inside each sprite. Where do you see the same blocks again and again?' },
    { title: 'Lists for numbers', do: 'Four ifs give points for duck, star, cake and bomb. The lists worth of, looks and noises are ready: item 1 is the duck. One line can do the job of all four.', code: 'change [points] by (item (kind) of [worth of])' },
    { title: 'One target block', do: 'Make a block target with x, y, steps and kind. Call it 12 times. The clones need no more ifs with their id, because each one keeps its own way.' },
    { title: 'Count instead of copy', do: 'Shells and lamps: use a repeat loop and calculate x from id. The timer needs only one line: join m and the time.' },
    { title: 'One block for a round', do: 'Five copies of a round differ in two numbers. These numbers become inputs. Round 1 needs 60 points, each next round 40 more.', code: 'define play round (points needed) (new speed)' },
    { title: 'One block to write', do: 'The same 10 blocks write each text. Make a block write with text, left, up and size, once in Ink and once in Points.' },
    { title: 'The bird', do: 'Its five flights differ in steps, height and wave. Put them into three lists and use the round as the item number.' },
    { title: 'Test again', do: 'After each change play a round. The points, places and times must be the same as before. Then count your blocks: less than half!' },
  ],
  hints: ['Change only one sprite at a time, then test. So you know at once what broke.', 'Find the numbers that differ between two copies. They become inputs or list items.', 'steps / abs of steps is 1 or -1. That is the direction of a target.', 'Keep a copy of the old sprite until the new one works.'],
  extra: ['Now a change is easy: add three more targets.', 'Add round 6 and 7 by changing only one number.', 'Add a new prize with its own points and sound to the lists.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'A hit gives the same points, with fewer blocks', test: [...go, few('Target', 180), shooter(12, 'v("points") >= 50'), ['is', 'v("points") >= 50', 'Hits should still give points.'], shooter(12, 'v("worth") < 0', true), ['is', 'v("worth") == -30', 'A bomb should still cost 30 points.']] },
    { medal: 'silver', step: 3, text: 'All 12 targets stand in their old places', test: [['wait', 0.5], few('Target', 110), ['is', 'clones("Target") === 12', 'There should be 12 targets.'], ['is', `(() => { const T = ${JSON.stringify(TARGETS)}, L = ${JSON.stringify(LOOKS)}; return T.every(([x, y, , k]) => all('Target').some((t) => Math.abs(t.x - x) < 1 && Math.abs(t.y - y) < 1 && t.costume === L[k - 1])) })()`, 'Each target should stand in its old place with its old costume.']] },
    { medal: 'silver', step: 4, text: 'Shells, lamps and timer work with less than 60 blocks', test: [...go, ['is', 'blocks("Shells") + blocks("Lamps") + blocks("Timer") < 60', 'Shells, Lamps and Timer together should have less than 60 blocks.'], ['wait', 1.2], ['tap', 0, -100], ['wait', 0.2], ['tap', 0, -100], ['wait', 0.2], ['is', 'v("shells") == 4 && all("Shells").filter((q) => q.ghost > 50).length === 2', 'After two shots two shells should be pale.'], ['is', 'clones("Lamps") === 5 && Number(s("Timer").costume.slice(1)) < 20 && s("Timer").costume !== "m0"', 'The timer should run.'], ['key', 'space', 0.05], ['wait', 0.5], ['is', 'v("shells") == 6 && all("Shells").every((q) => q.ghost < 5)', 'Space should load the shells.']] },
    { medal: 'gold', step: 5, text: 'Rounds have the same numbers, stage below 130 blocks', test: [...go, few('Stage', 130), ['is', 'v("need") == 60 && v("speed") == 1', 'Round 1 needs 60 points at speed 1.'], shooter(20, 'v("round") == 2'), ['until', 'v("round") == 2 && v("mode") === "play"', 4, 'Round 2 should come after round 1.'], ['is', 'v("need") == 100 && Math.abs(v("speed") - 1.2) < 0.01 && l("results")[0] === "good"', 'Round 2 needs 100 points at speed 1.2, lamp 1 should be green.'], ['until', 'v("mode") === "lost"', 40, 'Without hits round 2 should be lost.'], ['is', 'l("results")[1] === "bad"', 'Lamp 2 should be red.']] },
    { medal: 'silver', step: 6, text: 'The texts look the same, with less than 125 blocks', test: [['wait', 0.4], ['is', 'blocks("Ink") + blocks("Points") < 125', 'Ink and Points together should have less than 125 blocks.'], ['is', 'all("Ink").map((q) => q.costume).join("").includes("SPACE: START") && all("Ink").map((q) => q.costume).join("").includes("0/60")', 'Score, round, points and message should be on the stage.']] },
    { medal: 'gold', step: 8, text: 'Less than half of the blocks, and all five rounds can be won', test: [...go, ['is', 'blocks() < 600', 'The whole project should have less than half of its old blocks.'], shooter(130, '["won", "lost"].includes(v("mode"))'), ['is', 'v("mode") === "won" && l("results").every((q) => q === "good")', 'A good player should still win all five rounds.']] },
  ],
  play: [...go, ['wait', 0.4], shooter(20, 'v("points") >= 50'), ['mouse', 30, 30, false], ['wait', 0.1], ['shot'], shooter(130, 'v("round") == 3'), ['until', 'v("mode") === "play"', 4, 'round 3'], shooter(16, 's("Bonus").visible && Math.abs(s("Bonus").x) < 100'), ['shot'], shooter(130, '["won", "lost"].includes(v("mode"))'), ['wait', 0.3], ['is', 'v("mode") === "won"', 'won'], ['shot'], ['key', 'space', 0.05], ['until', 'v("mode") === "play"', 4, 'again'], ['is', 'v("score") == 0 && v("round") == 1', 'clean'], ['until', 'v("mode") === "lost"', 40, 'lost'], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "title" && clones("Target") === 12', 'flag']],
}
