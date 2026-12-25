import { C, lite, dark, pic, rnd } from '../../art/draw.mjs'
import { button, card, words, lettersArt, wide } from './kit5.mjs'
import { things } from '../../art/things.mjs'
const F = things['Slice Fruit'].costumes, KINDS = ['melon', 'orange', 'plum', 'lime'], INK = ['#FF5C74', '#FFA53A', '#A768F0', '#B6E04A']
const W = words([['Score 0', -228, 160, 88], ['', 228 - 130, 160, 88], ['Fruit Frenzy', 0, 96, 190, 'mid'], ['Pick a mode, then slice with the mouse', 0, 58, 74, 'mid'], ['E switches all effects off and on', 0, -164, 66, 'mid']])
const wood = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#8A5230', '#5E3520']); const r = rnd(4); for (let i = 0; i < 6; i++) { p.rect(0, i * 60, 480, 57, 4, i % 2 ? '#7E4A2A' : '#87502F'); for (let k = 0; k < 4; k++) { const x = r() * 420, y = i * 60 + 10 + r() * 36; p.path(`M${x} ${y}q30-6 60 0t50 2`, null, 'rgba(50,22,10,0.35)', 2.4) } } p.circ(240, 180, 330, ['rgba(255,220,150,0.28)', 'rgba(40,14,10,0.35)', 'glow']) })
const stain = (c) => pic(120, 120, (p) => { p.path('M60 20Q84 18 88 40Q112 44 100 66Q108 92 80 90Q66 112 48 94Q18 100 24 72Q6 52 32 42Q36 18 60 20Z', c).circ(100, 28, 7, c).circ(18, 28, 5, c).circ(106, 100, 6, c) })
const drop = (c) => pic(20, 20, (p) => p.circ(10, 10, 7, [lite(c, 0.4), c, 'r']))
const MODES = [['Classic', C.red], ['Rush', C.orange], ['Relax', C.mint]]
const FRUITS = `all('Fruit').filter((f) => f.visible && f.v('part') === 'whole')`
const SLICE = `(() => { const f = ${FRUITS}.filter((q) => q.costume !== 'soot' && q.y > -120).sort((a, b) => b.y - a.y)[0], bad = ${FRUITS}.filter((q) => q.costume === 'soot'), k = Math.floor(time() * 30) % 4; if (!f || bad.some((q) => Math.hypot(q.x - f.x, q.y - f.y) < 85)) return { mouse: [230, 170, false] }; const dx = [-70, -20, 35, 80][k]; return { mouse: [f.x + dx, f.y + f.v('vy') + dx * 0.3, k > 0] } })()`
const pickMode = (i) => [['wait', 0.4], i ? ['click', 'Mode', i - 1] : ['click', 'Mode'], ['until', 'v("state") === "play"', 2, 'A click on a mode should start the game.']]
const oneFruit = (kind, x = 0, y = 40) => [['is', `true`, 'x'], ['set', 'next kind', kind], ['set', 'next x', x], ['set', 'throw time', 0]]
void oneFruit
export default {
  id: 'L2S42', title: 'Fruit Frenzy', idea: 'A cut feels great because six small effects happen at the same moment. Each one is a tool of its own, and one switch turns them all off.',
  story: 'Fruit flies over the wooden table. Swing the mouse and slice it in two. Cut three or more in one swing for a combo. But never touch the soot balls!', how: 'Click a mode. Hold the mouse button and swing. A lime makes everything slow for a while. E switches the effects off, so you can feel the difference.',
  art: { Letter: lettersArt('#FFFFFF', '#3A1606'), Fruit: { costumes: Object.fromEntries([...KINDS.flatMap((k) => ['', '-left', '-right'].map((q) => [k + q, wide(F[k + q], 1, 34)])), ['soot', wide(F.soot, 1, 34)]]) }, Juice: { costumes: Object.fromEntries([...INK.map((c, i) => ['drop-' + (i + 1), drop(c)]), ...INK.map((c, i) => ['stain-' + (i + 1), stain(c)])]) }, Mode: { costumes: Object.fromEntries(MODES.map(([n, c]) => [n, button(n, c, 128, 48, 27)])) } },
  scenes: { 'Wood Table': wood }, backdrops: ['Wood Table'],
  vars: { state: 'menu', mode: 1, score: 0, lives: 3, time: 60, flow: 1, slow: 0, freeze: 0, effects: 1, combo: 0, 'combo time': 0, 'best combo': 0, 'throw time': 0, 'next kind': 1, 'old x': 0, 'old y': 0, swing: 0, 'shake power': 0, 'shake x': 0, 'shake y': 0, flash: 0, i: 0, sliced: 0 },
  lists: { best: [0, 0, 0], 'trail x': [], 'trail y': [], splash: [], kinds: KINDS, modes: MODES.map((m) => m[0]), ...W.lists },
  stage: { sounds: ['Triumph', 'Lose', 'Collect'], code: `
when green flag clicked
set [state] to [menu]
set [effects] to 1
set [flow] to 1
set [slow] to 0
set [freeze] to 0
delete all of [splash]
forever
  set [flow] to 1
  if <(slow) > 0> then
    change [slow] by -1
    set [flow] to 0.4
  end
  if <(freeze) > 0> then
    change [freeze] by -1
    set [flow] to 0
  end
  shake the table
  if <(state) = [play]> then
    run the game
  end
  broadcast [frame]
end

define shake the table :: fast
set [shake power] to ((shake power) * 0.8)
set [shake x] to ((pick random -1.0 to 1.0) * (shake power))
set [shake y] to ((pick random -1.0 to 1.0) * (shake power))

define run the game :: fast
if <(combo time) > 0> then
  change [combo time] by -1
  if <(combo time) = 0> then
    pay for the combo
  end
end
change [throw time] by (0 - (flow))
if <(mode) > 1> then
  change [time] by (-0.0333 * (flow))
  replace item 2 of [say] with (join [Time ] ([ceiling] of (time)))
else
  replace item 2 of [say] with (join [Lives ] (lives))
end
replace item 1 of [say] with (join [Score ] (score))
if <<(time) < 0> or <(lives) < 1>> then
  end the game
end

define pay for the combo :: fast
if <(combo) > 2> then
  change [score] by ((combo) * (combo))
  if <(combo) > (best combo)> then
    set [best combo] to (combo)
  end
  replace item 4 of [say] with (join (join (combo) [ in one swing: +]) ((combo) * (combo)))
  start sound [Collect]
else
  replace item 4 of [say] with []
end
set [combo] to 0

define end the game :: fast
set [state] to [menu]
if <(score) > (item (mode) of [best])> then
  replace item (mode) of [best] with (score)
  start sound [Triumph]
else
  start sound [Lose]
end
replace item 3 of [say] with (join (score) [ points])
replace item 4 of [say] with (join (join [Best in ] (item (mode) of [modes])) (join (join [: ] (item (mode) of [best])) (join [   Longest combo: ] (best combo))))

when I receive [start]
set [score] to 0
set [lives] to 3
set [time] to 60
set [combo] to 0
set [combo time] to 0
set [best combo] to 0
set [sliced] to 0
set [slow] to 0
set [throw time] to 20
replace item 3 of [say] with []
replace item 4 of [say] with []
set [state] to [play]

when [e] key pressed
set [effects] to (1 - (effects))
if <(effects) = 1> then
  replace item 5 of [say] with [Effects on]
else
  replace item 5 of [say] with [Effects off]
end` },
  sprites: [
    { name: 'Juice', from: 'Juice', visible: false, vars: { life: -1, vx: 0, vy: 0, look: 0 }, code: `
when green flag clicked
hide
set [life] to -1

when I receive [frame]
if <(life) = -1> then
  repeat until <(length of [splash]) < 3>
    splash one
  end
else
  fly
end

define splash one :: fast
if <(effects) = 1> then
  go to x: (item 1 of [splash]) y: (item 2 of [splash])
  set [look] to (item 3 of [splash])
  set [vx] to 0
  set [vy] to 0
  set [life] to 60
  set size to (pick random 60 to 90) %
  switch costume to ((look) + 4)
  create clone of [myself]
  set size to 100 %
  repeat 7
    set [vx] to (pick random -7.0 to 7.0)
    set [vy] to (pick random -2.0 to 9.0)
    set [life] to (pick random 14 to 24)
    switch costume to (look)
    create clone of [myself]
  end
  set [life] to -1
end
repeat 3
  delete 1 of [splash]
end

define fly :: fast
show
change [life] by -1
if <(costume number) > 4> then
  set [ghost] effect to (100 - ((life) * 1.4))
else
  change x by ((vx) * (flow))
  change y by ((vy) * (flow))
  change [vy] by (-0.8 * (flow))
  change size by -3
end
if <(life) < 1> then
  delete this clone
end` },
    { name: 'Fruit', from: 'Fruit', x: 60, y: -100, costume: 'melon', vars: { copy: 0, kind: 1, part: 'whole', px: 0, py: 0, vx: 0, vy: 0, spin: 0, away: 0 }, sounds: ['Chomp', 'Whiz', 'Boom Cloud'], code: `
when green flag clicked
hide
set [copy] to 0

when I receive [start]
if <(copy) = 1> then
  delete this clone
end

when I receive [frame]
if <(copy) = 0> then
  if <<(state) = [play]> and <(throw time) < 0>> then
    throw some fruit
  end
else
  live
end

define throw some fruit :: fast
set [throw time] to ((pick random 26 to 52) - (([floor] of ((sliced) / 10)) * 2))
set [copy] to 1
set [part] to [whole]
start sound [Whiz]
repeat (pick random 1 to 4)
  set [kind] to (pick random 1 to 4)
  if <<(mode) < 3> and <(pick random 1 to 6) = 1>> then
    set [kind] to 5
  end
  set [px] to (pick random -190 to 190)
  set [py] to -210
  set [vx] to (((px) / -70) + (pick random -1.0 to 1.0))
  set [vy] to (pick random 13.5 to 16.0)
  set [spin] to (pick random -9 to 9)
  if <(kind) = 5> then
    switch costume to [soot]
  else
    switch costume to (item (kind) of [kinds])
  end
  create clone of [myself]
end
set [copy] to 0

define live :: fast
change [px] by ((vx) * (flow))
change [py] by ((vy) * (flow))
change [vy] by (-0.36 * (flow))
turn right ((spin) * (flow)) degrees
go to x: ((px) + (shake x)) y: ((py) + (shake y))
show
if <(part) = [whole]> then
  if <<(swing) > 6> and <(state) = [play]>> then
    how far is the blade
    if <(away) < 32> then
      get sliced
    end
  end
end
if <<(py) < -215> and <(vy) < 0>> then
  if <<<(part) = [whole]> and <(kind) < 5>> and <<(mode) = 1> and <(state) = [play]>>> then
    change [lives] by -1
  end
  delete this clone
end

define how far is the blade :: fast
set [away] to (((((px) - (old x)) * ((mouse x) - (old x))) + (((py) - (old y)) * ((mouse y) - (old y)))) / ((swing) * (swing)))
if <(away) < 0> then
  set [away] to 0
end
if <(away) > 1> then
  set [away] to 1
end
distance to point ((old x) + ((away) * ((mouse x) - (old x)))) ((old y) + ((away) * ((mouse y) - (old y))))

define distance to point (x) (y) :: fast
set [away] to ([sqrt] of ((((px) - (x)) * ((px) - (x))) + (((py) - (y)) * ((py) - (y)))))

define get sliced :: fast
if <(kind) = 5> then
  set [part] to [gone]
  hit the soot
else
  change [sliced] by 1
  change [combo] by 1
  set [combo time] to 11
  change [score] by 1
  start sound [Chomp]
  add (px) to [splash]
  add (py) to [splash]
  add (kind) to [splash]
  hold the moment 2
  if <(combo) > 2> then
    hold the moment 4
    shake with 5
  end
  if <<(kind) = 4> and <(slow) = 0>> then
    set [slow] to 90
  end
  fall in two halves
end

define fall in two halves :: fast
point in direction (90 - ([atan] of (((mouse y) - (old y)) / (((mouse x) - (old x)) + 0.01))))
turn left 90 degrees
set [part] to [right]
change [vx] by 3
set [spin] to 7
switch costume to (join (item (kind) of [kinds]) [-right])
create clone of [myself]
set [part] to [left]
change [vx] by -6
set [spin] to -7
switch costume to (join (item (kind) of [kinds]) [-left])

define hold the moment (frames) :: fast
if <(effects) = 1> then
  set [freeze] to (frames)
end

define shake with (power) :: fast
if <(effects) = 1> then
  set [shake power] to (power)
end

define hit the soot :: fast
start sound [Boom Cloud]
set [flash] to 10
shake with 16
hold the moment 6
if <(mode) = 1> then
  change [lives] by -1
else
  change [time] by -10
end
set [vy] to 4
set [spin] to 25` },
    { name: 'Blade', from: 'Spark', costumes: ['glow'], visible: false, code: `
when green flag clicked
hide
pen up
erase all

when I receive [frame]
move the blade

define move the blade :: fast
erase all
if <<mouse down?> and <(state) = [play]>> then
  set [swing] to ([sqrt] of ((((mouse x) - (old x)) * ((mouse x) - (old x))) + (((mouse y) - (old y)) * ((mouse y) - (old y)))))
  insert (mouse x) at 1 of [trail x]
  insert (mouse y) at 1 of [trail y]
  delete 9 of [trail x]
  delete 9 of [trail y]
  draw the trail
else
  delete all of [trail x]
  delete all of [trail y]
  set [swing] to 0
end

when I receive [frame]
remember the mouse

define remember the mouse :: fast
if <(length of [trail x]) = 0> then
  set [old x] to (mouse x)
  set [old y] to (mouse y)
else
  if <(length of [trail x]) > 1> then
    set [old x] to (item 2 of [trail x])
    set [old y] to (item 2 of [trail y])
  end
end

define draw the trail :: fast
line in [#7FD8FF] with (14 * (effects))
line in [#FFFFFF] with 6

define line in (color) with (width) :: fast
set pen color to (color)
set [i] to 1
go to x: (item 1 of [trail x]) y: (item 1 of [trail y])
repeat (length of [trail x])
  set pen size to (((width) * (9 - (i))) / 8)
  if <(width) > 0> then
    pen down
  end
  go to x: (item (i) of [trail x]) y: (item (i) of [trail y])
  change [i] by 1
end
pen up` },
    { name: 'Flash', from: 'Shade', costumes: ['white'], visible: false, code: `
when green flag clicked
set [flash] to 0
hide

when I receive [frame]
if <<(flash) > 0> and <(effects) = 1>> then
  change [flash] by -1
  set [ghost] effect to (100 - ((flash) * 7))
  show
else
  set [flash] to 0
  hide
end` },
    { name: 'Mode', from: 'Mode', x: -140, y: 0, vars: { id: 1 }, sounds: ['Pop'], code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 2
  change [id] by 1
  switch costume to (id)
  go to x: (((id) * 140) - 280) y: 0
  create clone of [myself]
end
set [id] to 1
switch costume to [Classic]
go to x: -140 y: 0

when I receive [frame]
if <(state) = [menu]> then
  show
else
  hide
end

when this sprite clicked
if <(state) = [menu]> then
  set [mode] to (id)
  start sound [Pop]
  broadcast [start]
end` },
    W.sprite,
  ],
  steps: [
    { title: 'One clock for all', do: 'The Stage has the only forever loop. It sends frame again and again, and all sprites do one small step. flow says how fast time goes: 1 normal, 0.4 slow, 0 stands still. Multiply every speed by it.' },
    { title: 'Fruit in the air', do: 'Throw one to four clones from below. vx and vy are the speed. vy gets 0.36 smaller in every frame, so the fruit flies up, stops and falls. Give each clone a spin of its own.' },
    { title: 'The blade', do: 'Keep the last eight places of the mouse in two lists and draw them with the pen, thick at the front and thin at the end. swing is how far the mouse moved in this frame.' },
    { title: 'Did the blade hit?', do: 'A fast mouse jumps over a fruit. So look for the point on the line from the old to the new mouse place that is closest to the fruit. If it is nearer than 32, the fruit is cut.', code: 'if <(away) < 32> then\n  set [part] to [gone]\nend' },
    { title: 'Two halves', do: 'The clone puts on the right half and makes a clone of itself. Then it puts on the left half and flies the other way. Both keep the speed of the whole fruit, so it looks real.' },
    { title: 'Juice', do: 'Add place and kind to the list splash. The sprite Juice takes three items at a time and throws seven drops and one stain that fades slowly.' },
    { title: 'The frozen moment', do: 'When a cut lands, let the time stand still for two frames, for a combo four. You hardly see it, but you feel it. It only sets freeze, the clock does the rest.' },
    { title: 'Combos', do: 'Every cut sets combo time to 11 frames. When it runs out, count: three or more fruits in one swing pay combo times combo points. Shake the table a little.' },
    { title: 'Soot and lime', do: 'Soot flashes white, shakes hard, and costs a life or 10 seconds. A lime makes everything slow for three seconds, so you can reach for a big combo.' },
    { title: 'Three modes and a switch', do: 'Classic: three lives, no fruit may fall. Rush: 60 seconds. Relax: 60 seconds without soot. E turns effects to 0. Every effect tool asks for it, and the game must still work without them.' },
  ],
  hints: ['The fruit is cut while the mouse stands still? Ask for swing above 6.', 'Slow motion only slows some things? Search for every change x, change y and turn that is not multiplied by flow.', 'The shake moves the fruit away for good? Never change the real place px and py. Add the shake only when you show it.', 'A combo counts 1, 1, 1? combo time is set back too early, or the combo is paid at every cut.', 'Play one round with effects and one without. Which one effect do you miss the most?'],
  extra: ['Invent a golden melon that needs three cuts and bursts in a rain of juice.', 'Make the pitch of the sound higher with each fruit in a combo.', 'Add a mode in which only one color may be cut, and the color changes.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Fruit flies up, slows down and falls again', test: [...pickMode(2), ['until', `${FRUITS}.length > 0`, 4, 'Fruit should fly in.'], ['is', '(window.peak = -999, window.up = 0, true)', 'x'], ['bot', `(() => { const f = ${FRUITS}; for (const q of f) { window.peak = Math.max(window.peak, q.y); if (q.y > -20) window.up = 1 } return [] })()`, 6], ['is', 'window.up === 1 && window.peak < 180', 'Fruit should fly high over the table, but stay on the stage.'], ['is', `clones('Fruit') < 20`, 'Fruit that has fallen down should be deleted.']] },
    { medal: 'silver', step: 5, text: 'A quick swing cuts a fruit into two halves', test: [...pickMode(2), ['bot', SLICE, 12, 'v("sliced") > 0'], ['is', 'v("sliced") > 0 && v("score") > 0', 'A swing through a fruit should slice it and count.'], ['is', `all('Fruit').some((f) => /left/.test(f.costume)) && all('Fruit').some((f) => /right/.test(f.costume))`, 'There should be a left and a right half.']] },
    { medal: 'silver', step: 6, text: 'Juice splashes, and E turns all effects off', test: [...pickMode(2), ['bot', SLICE, 12, 'v("sliced") > 0'], ['wait', 0.1], ['is', 'clones("Juice") > 4', 'A cut should throw drops.'], ['key', 'e', 0.1], ['wait', 2.6], ['is', '(window.n = v("sliced"), window.j = 0, true)', 'x'], ['bot', `(window.j = Math.max(window.j, clones('Juice')), ${SLICE})`, 10, 'v("sliced") > window.n + 2'], ['is', 'v("sliced") > window.n && window.j === 0', 'Without effects cutting must still work, but no juice may fly.'], ['is', 'v("freeze") === 0 && v("shake power") < 1', 'Without effects nothing may freeze or shake.']] },
    { medal: 'gold', step: 8, text: 'Three in one swing pay a combo', test: [...pickMode(2), ['wait', 0.2], ['set', 'score', 0], ['set', 'combo', 4], ['set', 'combo time', 2], ['wait', 0.3], ['is', 'v("score") >= 16 && v("combo") < 4', 'A combo of 4 should pay 16 points when its time is over.'], ['set', 'score', 0], ['set', 'combo', 2], ['set', 'combo time', 2], ['wait', 0.2], ['is', 'v("score") < 4', 'Two fruits are no combo yet.']] },
    { medal: 'gold', step: 9, text: 'Slow motion makes the whole world slow', test: [...pickMode(2), ['until', `${FRUITS}.length > 0`, 4, 'Fruit should fly in.'], ['set', 'slow', 60], ['wait', 0.1], ['is', `v('flow') < 0.6 && (window.a = [v('time'), ${FRUITS}[0].y], true)`, 'With slow above 0, flow should be smaller than 1.'], ['wait', 1], ['is', 'window.a[0] - v("time") < 0.7', 'In slow motion the clock should run slowly too.'], ['until', 'v("flow") === 1', 3, 'After a while the time should run normally again.']] },
    { medal: 'gold', step: 10, text: 'Each mode has its own end and best score', test: [...pickMode(0), ['until', 'v("state") === "menu"', 45, 'In Classic three fallen fruits should end the game.'], ['is', 'v("time") === 60', 'Classic should not use the clock.'], ...pickMode(1), ['set', 'score', 7], ['set', 'time', 0.1], ['until', 'v("state") === "menu"', 3, 'Rush should end when the time is over.'], ['is', 'l("best")[1] == 7 && l("best")[0] != 7', 'The score should be the best one of this mode only.']] },
  ],
  play: [['wait', 0.6], ...pickMode(1), ['bot', SLICE, 20, 'v("combo") > 1 && clones("Juice") > 9 && s("Fruit") && all("Fruit").some((f) => f.y > 0)'], ['shot'], ['bot', SLICE, 30, 'v("score") > 14 && clones("Juice") > 3'], ['is', 'v("score") > 14', 'the robot slices'], ['shot'], ['until', `${FRUITS}.length > 1`, 5, 'more fruit'], ['set', 'time', 0.2], ['until', 'v("state") === "menu"', 3, 'time is over'], ['wait', 0.3], ['shot'], ...pickMode(0), ['until', 'v("state") === "menu"', 45, 'three misses'], ['flag'], ['wait', 0.6], ['shot'], ['is', 'v("state") === "menu" && clones("Fruit") === 0 && l("best")[1] > 14', 'plays again cleanly']],
}
void dark; void card
