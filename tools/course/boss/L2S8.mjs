import { C, lite, dark, pic } from '../../art/draw.mjs'
import { S, letters, card, write, wipe, born } from './kit.mjs'
const I = C.ink, COL = [C.mint, C.orange, C.sky]
const face = (p, x, y, ok) => (ok ? p.oval(x - 13, y, 5, 7.5, I).oval(x + 13, y, 5, 7.5, I).circ(x - 11, y - 3, 2, '#FFFFFF').circ(x + 15, y - 3, 2, '#FFFFFF').path(`M${x - 7} ${y + 13}Q${x} ${y + 20} ${x + 7} ${y + 13}`, null, I, 3) : p.path(`M${x - 18} ${y - 5}l10 9M${x - 8} ${y - 5}l-10 9M${x + 8} ${y - 5}l10 9M${x + 18} ${y - 5}l-10 9M${x - 7} ${y + 16}h14`, null, I, 3.4))
const beast = [
  (ok) => pic(130, 124, (p) => { p.oval(65, 118, 40, 5, 'rgba(10,4,40,0.35)').path('M65 34Q34 28 30 4Q58 4 66 26Q74 2 102 6Q96 30 65 34Z', ['#8FF08A', '#2F9E58'], I, 3).oval(65, 76, 44, 40, [lite(C.mint, 0.4), '#2FAE74'], I, 4).oval(65, 90, 26, 20, '#E9FFE8').path('M40 114h14M76 114h14', null, I, 7).path('M24 70Q10 74 14 88M106 70Q120 74 116 88', null, I, 8).path('M24 70Q10 74 14 88M106 70Q120 74 116 88', null, C.mint, 4); face(p, 65, 68, ok) }, 65, 116),
  (ok) => pic(130, 124, (p) => { p.oval(65, 118, 40, 5, 'rgba(10,4,40,0.35)').path('M65 2Q84 20 80 34Q98 28 96 48L34 48Q32 26 50 34Q46 18 65 2Z', ['#FFE27A', '#FF6A2E'], I, 3).rect(26, 38, 78, 76, 32, ['#FFB36B', '#F0602E'], I, 4).rect(42, 72, 46, 36, 16, '#FFF1D0').path('M104 90Q126 88 120 62', null, I, 9).path('M104 90Q126 88 120 62', null, C.gold, 4.5).path('M42 114h14M74 114h14', null, I, 7); face(p, 65, 66, ok) }, 65, 116),
  (ok) => pic(130, 124, (p) => { p.oval(65, 118, 40, 5, 'rgba(10,4,40,0.35)').path('M65 6Q112 56 106 82Q100 116 65 116Q30 116 24 82Q18 56 65 6Z', ['#C9F2FF', '#2F9BE8'], I, 4).oval(44, 48, 6, 11, 'rgba(255,255,255,0.8)').path('M24 84L6 74L12 98ZM106 84L124 74L118 98Z', [lite(C.sky, 0.2), '#2C7FE0'], I, 3); face(p, 65, 78, ok) }, 65, 116)]
const MOVES = [['Leaf Tap', 1, 0], ['Vine Whip', 1, 3], ['Splash', 3, 2], ['Itchy Dust', 1, 2], ['Spark Poke', 2, 0], ['Fire Ball', 2, 3], ['Root Kick', 1, 2], ['Hot Smoke', 2, 2], ['Drip', 3, 0], ['Big Wave', 3, 3], ['Steam Jet', 2, 2], ['Cold Rain', 3, 2]]
const button = ([s, e, c]) => pic(150, 36, (p) => { const k = [C.mint, C.orange, C.sky][e - 1]; p.rect(2, 4, 146, 31, 12, dark(k, 0.5)).rect(2, 2, 146, 29, 12, [lite(k, 0.2), dark(k, 0.1)], I, 2.4).text(s, 14, 23, 18, '#FFFFFF', { align: 'start', stroke: dark(k, 0.55), sw: 1 }); for (let i = 0; i < c; i++) p.path(`M${134 - i * 13} 8l-6 9h4l-2 8l7-10h-4Z`, '#FFF27A', I, 1.3) })
const strip = pic(470, 34, (p) => card(p, 4, 3, 462, 24, 12)), panel = pic(470, 86, (p) => card(p, 4, 3, 462, 76, 16))
const choose = [['until', 'v("mode") === "choose"', 12, 'You should be able to choose a move.']]
const fight = (secs, stop) => ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; if (v('mode') !== 'choose' || W.f % 6) return []; const kind = l('kind'), hp = l('team hp'), t = l('table'), e = l('energy')[0], el = l('move element'), pw = l('move power'), co = l('move cost'); const good = [1, 2, 3].find((k) => hp[k - 1] > 0 && t[(k - 1) * 3 + kind[1] - 1] > 1); if (good && good != kind[0] && hp[good - 1] > 8) return ['abc'[good - 1]]; let b = 0, bs = -1; for (let i = 0; i < 4; i++) { const m = (kind[0] - 1) * 4 + i, d = co[m] > e ? -1 : pw[m] * t[(el[m] - 1) * 3 + kind[1] - 1]; if (d > bs) { bs = d; b = i } } return [String(b + 1)] })()`, secs, stop]
export default {
  id: 'L2S8', title: 'Critter League', idea: 'A damage formula and a table of strong and weak: one block strikes for both sides, and the computer tries all its moves in its head.',
  story: 'Sprout, Ember and Bubbly enter the league. Leaf beats water, water beats fire, fire beats leaf. Four rivals wait, each stronger than the last. Choose well, and change your critter in time!', how: 'Click a move or press 1 to 4. The bolts show what it costs. Click a small critter or press A, B or C to change. A change costs your turn.',
  power: [['define strike (side) (move)', 'one block for you and the rival'], ['(item (n) of [table])', 'how strong an element is'], ['create clone of [myself]', 'four buttons, one script']],
  art: { Beast: { costumes: Object.fromEntries(beast.flatMap((f, i) => [['k' + (i + 1), f(true)], ['o' + (i + 1), f(false)]])) }, Moves: { costumes: Object.fromEntries(MOVES.map((m) => [m[0], button(m)])) }, Strip: { costumes: { strip, panel } }, Hit: { costumes: { e1: pic(60, 60, (p) => { for (const a of [0, 90, 180, 270]) p.group(`rotate(${a} 30 30)`, () => p.path('M30 28Q22 14 30 3Q38 14 30 28Z', ['#8FF08A', '#2F9E58'], I, 2)) }), e2: pic(60, 60, (p) => p.path('M30 2Q52 26 46 42Q42 58 30 58Q18 58 14 42Q8 26 30 2Z', ['#FFE27A', '#FF5A2E'], I, 2.6).path('M30 26Q40 40 36 48Q30 56 24 48Q20 40 30 26Z', '#FFF6D0')), e3: pic(60, 60, (p) => p.path('M30 4Q50 32 45 44Q40 56 30 56Q20 56 15 44Q10 32 30 4Z', ['#DDF6FF', '#2F9BE8'], I, 2.6)) } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWXYZ!:/+-') } },
  backdrops: ['Battle Arena'],
  vars: { mode: 'wait', rival: 1, note: '', choice: 0, damage: 0, factor: 1, i: 0, 'best move': 0, 'best score': 0, score: 0, 'hit side': 1, 'hit look': 1, wins: 0, allowed: 0 },
  lists: { names: ['SPROUT', 'EMBER', 'BUBBLY'], table: [1, 0.5, 2, 2, 1, 0.5, 0.5, 2, 1], 'move name': MOVES.map((m) => m[0].toUpperCase()), 'move element': MOVES.map((m) => m[1]), 'move cost': MOVES.map((m) => m[2]), 'move power': [7, 15, 11, 5, 7, 15, 11, 5, 7, 15, 11, 5], kind: [1, 2], hp: [40, 32], max: [40, 32], level: [1, 1], energy: [3, 3], itch: [0, 0], shown: [40, 32], 'team hp': [40, 40, 40], 'rival kind': [1, 2, 3, 2] },
  stage: { sounds: ['Win', 'Lose', 'Collect', 'Bonk', 'Zoop'], give: `
when [1] key pressed
set [choice] to 1

when [2] key pressed
set [choice] to 2

when [3] key pressed
set [choice] to 3

when [4] key pressed
set [choice] to 4

when [a] key pressed
set [choice] to 5

when [b] key pressed
set [choice] to 6

when [c] key pressed
set [choice] to 7

when green flag clicked
forever
  let the bars slide
  wait 0 seconds
end

define let the bars slide :: fast
set [i] to 1
repeat 2
  replace item (i) of [shown] with ((item (i) of [shown]) + (((item (i) of [hp]) - (item (i) of [shown])) / 6))
  change [i] by 1
end`, code: `
when green flag clicked
start the league
repeat until <<(rival) > 4> or <(mode) = [lost]>>
  meet the next rival
  repeat until <<(item 2 of [hp]) = 0> or <(mode) = [lost]>>
    my turn
    if <(item 2 of [hp]) > 0> then
      rival turn
    end
  end
  after the fight
end
broadcast [draw]

define start the league :: fast
set [mode] to [wait]
set [rival] to 1
set [wins] to 0
replace item 1 of [level] with 1
replace item 1 of [max] with 40
replace item 1 of [team hp] with 40
replace item 2 of [team hp] with 40
replace item 3 of [team hp] with 40
send in 1

define send in (who) :: fast
replace item 1 of [kind] with (who)
replace item 1 of [hp] with (item (who) of [team hp])
replace item 1 of [energy] with 3
replace item 1 of [itch] with 0

define meet the next rival
replace item 2 of [kind] with (item (rival) of [rival kind])
replace item 2 of [level] with (rival)
replace item 2 of [max] with (((rival) * 7) + 24)
replace item 2 of [hp] with (item 2 of [max])
replace item 2 of [energy] with 3
replace item 2 of [itch] with 0
tell (join (join (join [RIVAL ] (rival)) [: ]) (item (item 2 of [kind]) of [names]))

define tell (words)
set [note] to (words)
broadcast [draw]
wait 1 seconds

define my turn
change the energy of 1
set [note] to [YOUR TURN]
set [mode] to [choose]
broadcast [draw]
set [choice] to 0
wait until <(allowed) = 1>
set [mode] to [wait]
if <(choice) > 4> then
  send in ((choice) - 4)
  start sound [Zoop]
  tell (join [GO ] (item (item 1 of [kind]) of [names]))
else
  strike 1 ((((item 1 of [kind]) - 1) * 4) + (choice))
end
itch hurts 1

define change the energy of (side) :: fast
if <(item (side) of [energy]) < 5> then
  replace item (side) of [energy] with ((item (side) of [energy]) + 1)
end

define rival turn
change the energy of 2
think of the best move
strike 2 (best move)
itch hurts 2

define think of the best move :: fast
set [best score] to -1
set [i] to 1
repeat 4
  set [choice] to ((((item 2 of [kind]) - 1) * 4) + (i))
  if <not <(item (choice) of [move cost]) > (item 2 of [energy])>> then
    look up the factor (choice) 1
    set [score] to (((item (choice) of [move power]) * (factor)) + (pick random 0 to 2))
    if <<(i) = 4> and <(item 1 of [itch]) = 0>> then
      change [score] by 9
    end
    if <(score) > (best score)> then
      set [best score] to (score)
      set [best move] to (choice)
    end
  end
  change [i] by 1
end

define look up the factor (move) (target) :: fast
set [factor] to (item ((((item (move) of [move element]) - 1) * 3) + (item (target) of [kind])) of [table])

define strike (side) (move)
replace item (side) of [energy] with ((item (side) of [energy]) - (item (move) of [move cost]))
set [hit side] to (3 - (side))
set [hit look] to (item (move) of [move element])
look up the factor (move) (hit side)
set [damage] to (round ((((item (move) of [move power]) * (((item (side) of [level]) + 9) / 10)) * (factor)) * ((pick random 90 to 110) / 100)))
set [note] to (item (move) of [move name])
broadcast [draw]
broadcast [attack]
wait 0.7 seconds
start sound [Bonk]
take (damage) from (hit side)
if <((move) mod 4) = 0> then
  replace item (hit side) of [itch] with 3
end
if <(factor) > 1> then
  set [note] to (join [STRONG! -] (damage))
else
  if <(factor) < 1> then
    set [note] to (join [WEAK -] (damage))
  else
    set [note] to (join [HIT -] (damage))
  end
end
broadcast [draw]
wait 0.9 seconds
who is still standing

define take (much) from (side) :: fast
replace item (side) of [hp] with ((item (side) of [hp]) - (much))
if <(item (side) of [hp]) < 0> then
  replace item (side) of [hp] with 0
end
if <(side) = 1> then
  replace item (item 1 of [kind]) of [team hp] with (item 1 of [hp])
end

define itch hurts (side)
if <<(item (side) of [itch]) > 0> and <(item (side) of [hp]) > 0>> then
  replace item (side) of [itch] with ((item (side) of [itch]) - 1)
  take 3 from (side)
  tell (join (item (item (side) of [kind]) of [names]) [ ITCHES -3])
  who is still standing
end

define who is still standing
if <(item 1 of [hp]) = 0> then
  set [i] to 1
  repeat until <<(i) > 3> or <(item (i) of [team hp]) > 0>>
    change [i] by 1
  end
  if <(i) > 3> then
    set [mode] to [lost]
  else
    send in (i)
    tell (join [GO ] (item (i) of [names]))
  end
end

define after the fight
if <(mode) = [lost]> then
  set [note] to [NO CRITTER LEFT]
  start sound [Lose]
else
  change [wins] by 1
  start sound [Collect]
  change [rival] by 1
  replace item 1 of [level] with ((item 1 of [level]) + 1)
  replace item 1 of [max] with ((item 1 of [max]) + 6)
  rest the team
  tell (join [LEVEL UP! YOU ARE LEVEL ] (item 1 of [level]))
  if <(rival) > 4> then
    set [mode] to [won]
    set [note] to [LEAGUE CHAMPION!]
    start sound [Win]
  end
end

define rest the team :: fast
set [i] to 1
repeat 3
  replace item (i) of [team hp] with (round (((item (i) of [team hp]) + (item 1 of [max])) / 2))
  change [i] by 1
end
send in (item 1 of [kind])` },
  sprites: [
    { name: 'Strip', from: 'Strip', x: 0, y: 162, costume: 'strip' }, { name: 'Panel', from: 'Strip', x: 0, y: -134, costume: 'panel' },
    { name: 'Fighter', from: 'Beast', x: -120, y: -92, costume: 'k1', rot: 'left-right', vars: { side: 0 }, code: `
when green flag clicked
hide
set [side] to 1
go to x: -120 y: -92
create clone of [myself]
set [side] to 2
go to x: 120 y: -92
point in direction -90
create clone of [myself]
set [side] to 0
point in direction 90

when I start as a clone
show
forever
  if <(item (side) of [hp]) = 0> then
    switch costume to (join [o] (item (side) of [kind]))
  else
    switch costume to (join [k] (item (side) of [kind]))
  end
  set size to (100 + (([sin] of (((timer) * 200) + ((side) * 90))) * 2)) %
end

when I receive [attack]
if <(side) > 0> then
  if <(side) = (hit side)> then
    wait 0.65 seconds
    repeat 5
      change x by 6
      change [brightness] effect by 12
      wait 0 seconds
      change x by -6
      wait 0 seconds
    end
    set [brightness] effect to 0
  else
    repeat 6
      change x by (((side) - 1.5) * -14)
    end
    repeat 6
      change x by (((side) - 1.5) * 14)
    end
  end
end` },
    { name: 'Hit', from: 'Hit', visible: false, code: `
when I receive [attack]
switch costume to (hit look)
clear graphic effects
set size to 60 %
go to x: (((hit side) - 1.5) * -120) y: -30
show
glide 0.6 secs to x: (((hit side) - 1.5) * 240) y: -30
repeat 6
  change size by 14
  change [ghost] effect by 16
end
hide` },
    { name: 'Bars', from: 'Meter', x: -120, y: 84, size: 125, costume: 'm20', vars: { id: 0 }, give: '', code: `
when green flag clicked
hide
set [id] to 0
repeat 2
  change [id] by 1
  go to x: (((id) * 240) - 360) y: 84
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show
forever
  switch costume to (join [m] ([ceiling] of (((item (id) of [shown]) / (item (id) of [max])) * 19.9)))
end` },
    { name: 'Move Button', from: 'Moves', x: -150, y: -116, vars: { id: 0, my: 0 }, sounds: ['Pop'], code: `
when green flag clicked
hide
set [allowed] to 0
set [id] to 0
repeat 4
  change [id] by 1
  go to x: (((((id) - 1) mod 2) * 156) - 150) y: (-116 - (([floor] of (((id) - 1) / 2)) * 38))
  create clone of [myself]
end
set [id] to 0
forever
  check the choice
end

when I start as a clone
show
forever
  set [my] to ((((item 1 of [kind]) - 1) * 4) + (id))
  switch costume to (my)
  if <<(mode) = [choose]> and <not <(item (my) of [move cost]) > (item 1 of [energy])>>> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 55
  end
end

when this sprite clicked
start sound [Pop]
set [choice] to (id)

define check the choice :: fast
set [allowed] to 0
if <<(mode) = [choose]> and <(choice) > 0>> then
  if <(choice) < 5> then
    if <not <(item ((((item 1 of [kind]) - 1) * 4) + (choice)) of [move cost]) > (item 1 of [energy])>> then
      set [allowed] to 1
    end
  else
    if <<(item ((choice) - 4) of [team hp]) > 0> and <not <((choice) - 4) = (item 1 of [kind])>>> then
      set [allowed] to 1
    end
  end
end` },
    { name: 'Team', from: 'Beast', x: 130, y: -154, size: 34, costume: 'k1', vars: { id: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 3
  change [id] by 1
  go to x: (((id) * 46) + 74) y: -154
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show
forever
  if <(item (id) of [team hp]) = 0> then
    switch costume to (join [o] (id))
  else
    switch costume to (join [k] (id))
  end
  if <(id) = (item 1 of [kind])> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 45
  end
end

when this sprite clicked
set [choice] to ((id) + 4)` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the screen
end

define write the screen :: fast
write (note) at (0 - (((length of (note)) + 1) * 6.2)) 162 size 62
write (join (join (item (item 1 of [kind]) of [names]) [ L]) (item 1 of [level])) at -180 114 size 54
write (join (join (item (item 2 of [kind]) of [names]) [ L]) (item 2 of [level])) at 48 114 size 56
write (join (join (item 1 of [hp]) [/]) (item 1 of [max])) at -192 58 size 46
write (join (join (item 2 of [hp]) [/]) (item 2 of [max])) at 48 58 size 46
write (join [ENERGY ] (item 1 of [energy])) at 100 -108 size 48` },
  ],
  steps: [
    { title: 'Facts in lists', do: 'Names, moves, powers, costs and elements are lists. Each critter owns 4 moves in a row: critter 2 has moves 5 to 8. All facts of a fight have two items: you and the rival.' },
    { title: 'Strong or weak', do: 'The table has 3 rows of 3 numbers. Element of the move minus 1, times 3, plus the kind of the target gives the place. 2 is strong, 0.5 is weak.', code: 'set [factor] to (item ((((item (move) of [move element]) - 1) * 3) + (item (target) of [kind])) of [table])' },
    { title: 'Strike', do: 'One block for both sides: power times level, times factor, times a bit of luck. Take the energy first and the damage after the flying picture has landed.' },
    { title: 'Bars that slide', do: 'hp jumps, but shown follows it: in every moment it moves by a sixth of the gap. The bar shows only shown.', code: 'replace item 1 of [shown] with ((item 1 of [shown]) + (((item 1 of [hp]) - (item 1 of [shown])) / 6))' },
    { title: 'Your turn', do: 'Wait until the choice is allowed: enough energy for a move, or another critter that can still stand. Buttons that do not work now look pale.' },
    { title: 'The rival thinks', do: 'It goes through its 4 moves, looks up each factor and works out a score. The best one that it can pay wins. No luck needed to play well!' },
    { title: 'Itching', do: 'The fourth move of each critter sets itch to 3. After each turn, itching takes 3 points and counts down.' },
    { title: 'The league', do: 'After a win your team gets a level, more points and some rest. Four rivals make a league. When no critter can stand, it is lost.' },
  ],
  hints: ['Strong and weak are mixed up? Click look up the factor with numbers you know and watch factor.', 'The rival strikes twice? Every turn must wait until strike is finished.', 'A changed critter comes back with full points? Keep team hp up to date after each hit.', 'The bar never gets empty? Round up only the costume, not the points.'],
  extra: ['Add a fourth critter with a new element. The table then needs 4 times 4 numbers.', 'Give each rival a sentence before the fight.', 'Let the rival change its critter when it is weak.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'A move costs energy and hurts the rival', test: [...choose, ['is', '(window.h = l("hp")[1], window.e = l("energy")[0], window.h) > 20', 'The rival should start with full points.'], ['key', '2', 0.1], ['until', 'l("hp")[1] < window.h', 4, 'Vine Whip should take points from the rival.'], ['is', 'Number(l("energy")[0]) === window.e - 3', 'Vine Whip costs 3 energy.']] },
    { medal: 'bronze', step: 5, text: 'A move that is too dear is not allowed', test: [...choose, ['is', '(l("energy")[0] = 1, window.h = l("hp")[1], true)', 'You should be able to choose.'], ['key', '2', 0.1], ['wait', 1.5], ['is', 'v("mode") === "choose" && l("hp")[1] == window.h', 'With 1 energy a move for 3 must not work.'], ['key', '1', 0.1], ['until', 'l("hp")[1] < window.h', 4, 'Leaf Tap is free and should work.']] },
    { medal: 'silver', step: 2, text: 'The table makes moves strong or weak', test: [...choose, ['is', '(l("kind")[1] = 3, l("hp")[1] = 100, l("max")[1] = 100, true)', 'You should be able to choose.'], ['key', '1', 0.1], ['until', 'l("hp")[1] < 100', 4, 'Leaf Tap should hit.'], ['is', 'v("factor") == 2 && 100 - l("hp")[1] > 10', 'Leaf against water is strong: factor 2.']] },
    { medal: 'silver', step: 6, text: 'The rival picks its best move', test: [...choose, ['is', '(l("itch")[0] = 9, l("kind")[1] = 2, l("energy")[1] = 5, true)', 'You should be able to choose.'], ['key', '1', 0.1], ['until', 'v("best move") > 0', 6, 'The rival should choose a move.'], ['is', 'v("best move") == 6', 'Against Sprout, Fire Ball is the strongest move of Ember.']] },
    { medal: 'silver', step: 4, text: 'The bars slide to the new number', test: [...choose, ['is', '(l("hp")[1] = 10, Number(l("shown")[1])) > 15', 'The bar should still be longer.'], ['wait', 0.1], ['is', 'l("shown")[1] < 30 && l("shown")[1] > 11', 'shown should be on its way.'], ['wait', 1.5], ['is', 'Math.abs(l("shown")[1] - 10) < 1', 'After a moment the bar should have arrived.']] },
    { medal: 'gold', step: 7, text: 'Itching takes 3 points for three turns', test: [...choose, ['is', '(l("hp")[1] = 200, l("max")[1] = 200, true)', 'You should be able to choose.'], ['key', '4', 0.1], ['until', 'l("itch")[1] == 3', 4, 'Itchy Dust should set itch of the rival to 3.'], ['until', 'l("itch")[1] == 2', 6, 'After its turn the rival should itch.'], ['is', 'v("note").includes("ITCHES")', 'The game should tell that somebody itches.']] },
    { medal: 'gold', step: 8, text: 'A win brings the next rival and a new level', test: [...choose, ['is', '(l("hp")[1] = 1, true)', 'You should be able to choose.'], ['key', '1', 0.1], ['until', 'v("rival") == 2 && l("level")[0] == 2 && v("mode") === "choose"', 12, 'After the first win you should be level 2 and meet rival 2.']] },
  ],
  play: [...choose, ['key', '4', 0.1], ...choose, ['key', 'c', 0.1], ...choose, ['wait', 0.4], ['key', '2', 0.1], ['wait', 0.5], ['shot'], ['is', 'l("kind")[0] == 3', 'changed the critter'], fight(300, 'v("rival") == 3 && v("mode") === "choose" || v("mode") === "lost"'), ['wait', 0.6], ['shot'], fight(400, 'v("mode") === "won" || v("mode") === "lost"'), ['wait', 0.5], ['is', 'v("mode") === "won" && v("wins") == 4', 'the league can be won'], ['shot'], ['flag'], ...choose, ['is', 'v("rival") == 1 && l("level")[0] == 1 && l("hp")[0] == 40', 'plays again'], ['is', '(l("team hp")[0] = 1, l("team hp")[1] = 0, l("team hp")[2] = 0, l("hp")[0] = 1, true)', 'one critter left'], ['key', '1', 0.1], ['until', 'v("mode") === "lost"', 12, 'can be lost'], ['wait', 0.4], ['shot']],
}
