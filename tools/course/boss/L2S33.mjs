import { C, lite, dark, pic, rnd } from '../../art/draw.mjs'
import { card, words, lettersArt, wide } from './kit5.mjs'
import { things } from '../../art/things.mjs'
import { cast } from '../../art/cast.mjs'
// The world: 60 columns, 9 rows, tiles of 40. Letters are the names of the costumes.
const PARTS = [`............
............
............
............
......o.o...
.....b?b....
............
p.......e...
gggggggggggg`, `............
............
.......ooo..
......bbbbb.
............
..o.........
.ggg........
.ddd.j..e...
.dddgggggggg`, `............
............
............
...o..o.....
..b?b?b.....
............
............
gwwwcwwcwwgg
dssssssssssd`, `............
..........o.
.........bbb
.....o......
....bbb.....
............
ggg....xx...
ddd..ggggg.e
ddd..ddddddg`, `............
............
.....ooo....
............
..b?b.......
.......e....
.....ggg....
e..ggddd..f.
gggggdddgggg`]
export const ROWS = Array.from({ length: 9 }, (_, r) => PARTS.map((p) => p.split('\n')[r].padEnd(12, '.').slice(0, 12)).join(''))
const T = things.Tile.costumes, tile = (q) => wide(q, 1, 32), blank = pic(104, 104, () => {}, 52, 52)
const ART = { '.': blank, g: tile(T.grass), d: tile(T.dirt), b: tile(T.brick), '?': tile(T['box-gift']), '!': tile(T['box-used']), j: tile(T.spring), x: tile(T.spikes), s: tile(T.sand), w: pic(104, 104, (p) => p.path('M32 40Q42 32 52 40T72 40V72H32Z', 'rgba(56,150,240,0.62)').path('M32 40Q42 32 52 40T72 40', null, '#E3F8FF', 3), 52, 52), W: pic(104, 104, (p) => p.path('M32 40Q42 48 52 40T72 40V72H32Z', 'rgba(56,150,240,0.62)').path('M32 40Q42 48 52 40T72 40', null, '#E3F8FF', 3), 52, 52), c: pic(104, 104, (p) => { const q = things['Gold Coin'].costumes['coin-1']; p.path('M32 40Q42 32 52 40T72 40V72H32Z', 'rgba(56,150,240,0.62)').path('M32 40Q42 32 52 40T72 40', null, '#E3F8FF', 3); p.defs += q.defs; p.raw(`<g transform="translate(39 41) scale(0.76)">${q.body}</g>`) }, 52, 52), f: tile(T.flag), o: tile(things['Gold Coin'].costumes['coin-1']), O: tile(things['Gold Coin'].costumes['coin-2']) }
const sky = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#6FC3FF', '#DDF4FF']); p.circ(400, 66, 27, ['#FFF6CF', '#FFD34D', 'r']); const r = rnd(6); for (let i = 0; i < 5; i++) { const x = r() * 440, y = 30 + r() * 90; p.oval(x + 20, y, 30, 10, 'rgba(255,255,255,0.85)').circ(x + 10, y - 6, 11, 'rgba(255,255,255,0.85)').circ(x + 26, y - 9, 14, 'rgba(255,255,255,0.85)') } p.path('M0 250Q70 190 150 236T320 214T480 240V360H0Z', '#A9DDB6').path('M0 296Q90 246 200 286T400 270T480 290V360H0Z', '#7FCB93') })
const start = pic(480, 360, (p) => { p.defs += sky.defs; p.raw(sky.body); for (let r = 0; r < 9; r++) for (let c = 0; c < 12; c++) { const q = ART[ROWS[r][c]]; if (q) { p.defs += q.defs; p.raw(`<g transform="translate(${c * 40 - 32} ${r * 40 - 32})">${q.body}</g>`) } } })
const W = words([['Coins 0', -228, 164, 80], ['Time 0', 96, 164, 80], ['', 0, 46, 130, 'mid'], ['', 0, 10, 74, 'mid']])
const letter = (c, r) => `l('world')[${(r - 1) * 60 + c - 1}]`, go = [['wait', 0.4], ['key', 'space', 0.1], ['wait', 0.3]], to = (c, r) => [['set', 'px', (c - 1) * 40 + 20], ['set', 'py', (r - 1) * 40 + 24], ['set', 'vy', 0]]
const BOT = `(() => { if (v('state') !== 'play') return Math.floor(time() * 5) % 2 ? ['space'] : []; const x = v('px'), y = v('py'), w = l('world'), at = (a, b) => w[Math.floor(b / 40) * 60 + Math.floor(a / 40)] ?? '.', solid = (a, b) => 'gdbs?!j'.includes(at(a, b)), k = ['right arrow'], low = v('air') < 5; const pit = low && ![20, 34].some((d) => [1, 41, 81, 121].some((e) => solid(x + d, y + 22 + e) || at(x + d, y + 22 + e) === 'w')), wall = solid(x + 26, y + 10) || solid(x + 40, y + 10), spike = at(x + 46, y + 10) === 'x' || at(x + 46, y + 30) === 'x', foe = all('Slime').some((f) => f.visible && f.v('sx') - x > 0 && f.v('sx') - x < 80 && Math.abs(f.v('sy') - y) < 50), water = 'wc'.includes(at(x, y + 10)); if (pit || wall || spike || foe || water || (v('vy') < 0 && !low)) k.push('up arrow'); return k })()`
export default {
  id: 'L2S33', title: 'Tile Hero', idea: 'The world is 540 letters in a list, five times as wide as the stage. 117 clones show only the part that the camera sees, and Pixel stands on letters, not on sprites.',
  story: 'Run through a world that is much larger than the screen: over a pit, up a spring, through a lake and past the slimes to the flag. How many of the coins can you bring home?', how: 'Space starts. Left and right run, up jumps. Hold up for a higher jump, or to swim. Jump on slimes, and hit the gift boxes from below.',
  art: { Letter: lettersArt(), Land: { costumes: ART }, Hero: { costumes: Object.fromEntries(['idle', 'run1', 'run2', 'run3', 'run4', 'jump', 'hurt', 'cheer'].map((n) => [n, wide(cast.Pixel.costumes['pixel-' + n], 0.6, 26)])) }, Slime: { costumes: { 'slime-1': wide(cast.Slime.costumes['slime-a'], 0.8, 30), 'slime-2': wide(cast.Slime.costumes['slime-b'], 0.8, 30), flat: wide(cast.Slime.costumes['slime-flat'], 0.8, 30) } }, Card: { costumes: { card: card(330, 124) } } },
  scenes: { Sky: sky, Start: start }, backdrops: ['Start', 'Sky'],
  vars: { state: 'wait', px: 60, py: 304, vx: 0, vy: 0, air: 0, camera: 240, coins: 0, 'all coins': 0, time: 0, best: 999, lives: 3, 'last safe': 60, i: 0, n: 0, tile: '', free: 1, 'first column': 0, 'far left': 0, tick: 0, solid: 'gdbs?!j', wave: 'w' },
  lists: { rows: ROWS, world: [], 'slime x': [], 'after coin': ['.', 'w'], 'slime y': [], ...W.lists },
  sprites: [
    { name: 'Land', from: 'Land', visible: false, vars: { column: 0, row: 0, look: '' }, code: `
when green flag clicked
lay the tiles

define lay the tiles :: fast
hide
set [row] to 0
repeat 9
  change [row] by 1
  set [column] to 0
  repeat 13
    change [column] by 1
    create clone of [myself]
  end
end
set [column] to 0

when I receive [draw]
if <(column) > 0> then
  show my tile
end

define show my tile :: fast
go to x: ((far left) + ((column) * 40)) y: (200 - ((row) * 40))
set [look] to (item (((((row) - 1) * 60) + (first column)) + (column)) of [world])
if <(look) = [w]> then
  set [look] to (wave)
end
switch costume to (look)
show` },
    { name: 'Slime', from: 'Slime', visible: false, rot: 'left-right', vars: { id: 0, sx: 0, sy: 0, way: -1, flat: 0 }, sounds: ['Squish Pop'], code: `
when green flag clicked
hide

when I receive [new game]
if <(id) > 0> then
  delete this clone
end
make the slimes

define make the slimes :: fast
set [id] to 0
repeat (length of [slime x])
  change [id] by 1
  set [sx] to (item (id) of [slime x])
  set [sy] to (item (id) of [slime y])
  set [way] to -1
  set [flat] to 0
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <(id) > 0> then
  live
  if <(flat) > 14> then
    delete this clone
  end
end

define live :: fast
if <(flat) > 0> then
  change [flat] by 1
  switch costume to [flat]
else
  if <<(state) = [play]> and <([abs] of ((sx) - (camera))) < 420>> then
    change [sx] by ((way) * 1.4)
    look ahead ((sx) + ((way) * 20))
    meet the hero
  end
  switch costume to (1 + <((tick) mod 20) > 9>)
end
if <([abs] of ((sx) - (camera))) < 285> then
  go to x: ((sx) - (camera)) y: ((180 - (sy)) - 4)
  show
else
  hide
end

define look ahead (x) :: fast
set [n] to (((([floor] of ((sy) / 40)) * 60) + ([floor] of ((x) / 40))) + 1)
if <<(solid) contains (item (n) of [world]) ?> or <not <(solid) contains (item ((n) + 60) of [world]) ?>>> then
  set [way] to ((way) * -1)
  point in direction ((way) * 90)
end

define meet the hero :: fast
if <<([abs] of ((sx) - (px))) < 28> and <([abs] of ((sy) - (py))) < 34>> then
  if <<(vy) > 1> and <(py) < ((sy) - 8)>> then
    set [flat] to 1
    set [vy] to -9
    change [coins] by 1
    start sound [Squish Pop]
  else
    if <(flat) = 0> then
      broadcast [hurt]
    end
  end
end` },
    { name: 'Hero', from: 'Hero', x: -180, y: -124, rot: 'left-right', vars: { step: 0, 'safe time': 0, 'jump power': 0 }, sounds: ['Jump', 'Coin', 'Boing', 'Win', 'Lose', 'Splash'], code: `
when green flag clicked
set [state] to [wait]
switch backdrop to [Sky]
build the world
broadcast [new game]
replace item 3 of [say] with [Tile Hero]
replace item 4 of [say] with [Press space to run]
forever
  change [tick] by 1
  if <(state) = [play]> then
    one step
  end
  move the camera
  broadcast [draw]
  draw me
end

when [space] key pressed
if <not <(state) = [play]>> then
  build the world
  broadcast [new game]
  replace item 3 of [say] with []
  replace item 4 of [say] with []
  set [state] to [play]
end

define build the world :: fast
delete all of [world]
delete all of [slime x]
delete all of [slime y]
set [all coins] to 0
set [i] to 0
repeat 540
  set [tile] to (letter (((i) mod 60) + 1) of (item (([floor] of ((i) / 60)) + 1) of [rows]))
  if <(tile) = [e]> then
    add ((((i) mod 60) * 40) + 20) to [slime x]
    add ((([floor] of ((i) / 60)) * 40) + 24) to [slime y]
    change [all coins] by 1
    set [tile] to [.]
  end
  if <(tile) = [p]> then
    set [px] to ((((i) mod 60) * 40) + 20)
    set [py] to ((([floor] of ((i) / 60)) * 40) + 24)
    set [tile] to [.]
  end
  if <[o?c] contains (tile) ?> then
    change [all coins] by 1
  end
  add (tile) to [world]
  change [i] by 1
end
set [vx] to 0
set [vy] to 0
set [coins] to 0
set [time] to 0
set [lives] to 3
set [last safe] to (px)
set [safe time] to 0

define tile at (x) (y) :: fast
set [tile] to [.]
if <<(x) < 0> or <(x) > 2399>> then
  set [tile] to [d]
else
  if <<(y) > 0> and <(y) < 360>> then
    set [n] to (((([floor] of ((y) / 40)) * 60) + ([floor] of ((x) / 40))) + 1)
    set [tile] to (item (n) of [world])
  end
end

define test place (x) (y) :: fast
set [free] to 1
corner ((x) - 11) ((y) - 14)
corner ((x) + 11) ((y) - 14)
corner ((x) - 11) ((y) + 15)
corner ((x) + 11) ((y) + 15)

define corner (x) (y) :: fast
tile at (x) (y)
if <(solid) contains (tile) ?> then
  set [free] to 0
end

define one step :: fast
change [time] by 0.0333
change [safe time] by -1
tile at (px) ((py) + 4)
set [vx] to (((vx) * 0.75) + ((1.4 - (0.6 * <[wc] contains (tile) ?>)) * (<key [right arrow] pressed?> - <key [left arrow] pressed?>)))
test place ((px) + (vx)) (py)
if <(free) = 1> then
  change [px] by (vx)
else
  set [vx] to 0
end
tile at (px) ((py) + 4)
if <[wc] contains (tile) ?> then
  set [vy] to (((vy) * 0.8) + 0.25)
  if <key [up arrow] pressed?> then
    change [vy] by -1.7
  end
  set [air] to 3
else
  change [vy] by 1
  jump if I can
end
change [air] by 1
fall or rise
touch things
replace item 1 of [say] with (join (join [Coins ] (coins)) (join [ of ] (join (all coins) (join [   Lives ] (lives)))))
replace item 2 of [say] with (join [Time ] ([floor] of (time)))

define jump if I can :: fast
if <key [up arrow] pressed?> then
  if <<(air) < 5> and <(jump power) = 0>> then
    set [vy] to -13.8
    set [air] to 9
    set [jump power] to 1
    start sound [Jump]
  end
else
  if <<(jump power) = 1> and <(vy) < -6>> then
    set [vy] to -6
  end
  if <(jump power) = 1> then
    set [jump power] to 0
  end
end
if <(vy) > 14> then
  set [vy] to 14
end

define fall or rise :: fast
repeat 4
  test place (px) ((py) + ((vy) / 4))
  if <(free) = 1> then
    change [py] by ((vy) / 4)
  else
    if <(vy) > 0> then
      land
    else
      hit the ceiling
    end
  end
end

define land :: fast
set [air] to 0
tile at (px) ((py) + 22)
if <(tile) = [j]> then
  set [vy] to -19
  set [jump power] to 2
  set [air] to 9
  start sound [Boing]
else
  set [vy] to 0
  if <(jump power) = 2> then
    set [jump power] to 0
  end
  if <(tile) = [g]> then
    set [last safe] to (px)
  end
end

define hit the ceiling :: fast
set [vy] to 0
tile at (px) ((py) - 24)
if <(tile) = [?]> then
  replace item (n) of [world] with [!]
  change [coins] by 1
  start sound [Coin]
end

define touch things :: fast
tile at (px) (py)
if <<(tile) = [o]> or <(tile) = [c]>> then
  replace item (n) of [world] with (item (1 + <(tile) = [c]>) of [after coin])
  change [coins] by 1
  start sound [Coin]
end
tile at (px) ((py) + 8)
if <<(tile) = [x]> or <(py) > 380>> then
  broadcast [hurt]
end
if <(tile) = [f]> then
  finish
end

define finish :: fast
set [state] to [won]
start sound [Win]
if <(time) < (best)> then
  set [best] to (round (time))
end
replace item 3 of [say] with (join (coins) (join [ of ] (join (all coins) [ coins])))
replace item 4 of [say] with (join (join [Time ] (round (time))) (join [   Best ] (join (best) [   Space: again])))

when I receive [hurt]
if <<(state) = [play]> and <(safe time) < 1>> then
  take a life
end

define take a life :: fast
change [lives] by -1
start sound [Lose]
set [safe time] to 60
if <(lives) = 0> then
  set [state] to [lost]
  replace item 3 of [say] with [Oh no!]
  replace item 4 of [say] with [No life left. Press space]
else
  if <<(py) > 380> or <(tile) = [x]>> then
    set [px] to ((([floor] of ((last safe) / 40)) * 40) + 20)
    set [py] to 40
  end
  set [vy] to -7
end

define move the camera :: fast
change [camera] by (round ((((px) + ((vx) * 12)) - (camera)) / 7))
if <(camera) < 240> then
  set [camera] to 240
end
if <(camera) > 2160> then
  set [camera] to 2160
end
set [first column] to ([floor] of (((camera) - 240) / 40))
set [far left] to ((((first column) * 40) - 20) - (camera))
set [wave] to (letter (1 + <((tick) mod 30) > 14>) of [wW])

define draw me :: fast
go to x: ((px) - (camera)) y: ((180 - (py)) + 5)
change [step] by ([abs] of (vx))
if <(state) = [won]> then
  switch costume to [cheer]
else
  if <(air) > 4> then
    switch costume to [jump]
  else
    if <([abs] of (vx)) > 0.6> then
      switch costume to (2 + (([floor] of ((step) / 22)) mod 4))
    else
      switch costume to [idle]
    end
  end
end
if <([abs] of (vx)) > 0.3> then
  point in direction (90 - (180 * <(vx) < 0>))
end
set [ghost] effect to (60 * <<(safe time) > 0> and <((tick) mod 6) < 3>>)` },
    { name: 'Card', from: 'Card', x: 0, y: 26, visible: false, code: `
when green flag clicked
forever
  if <(state) = [play]> then
    hide
  else
    show
  end
end` },
    W.sprite,
  ],
  steps: [
    { title: 'Read the world', do: 'rows holds nine texts of 60 letters. Put them one after the other into the list world: 540 items. Take out p and e, they are only places for Pixel and the slimes.', code: 'letter (((i) mod 60) + 1) of (item (([floor] of ((i) / 60)) + 1) of [rows])' },
    { title: '117 windows', do: 'Land makes 13 times 9 clones. A clone knows its column and row on the stage. When it hears draw, it asks which letter of the world is there now, and puts on that costume.' },
    { title: 'The camera', do: 'camera is the place of the world in the middle of the stage. Work out first column and far left from it. When you move the camera by hand, the world must slide without a gap.' },
    { title: 'Stand on letters', do: 'Pixel has a place in the world, px and py. Before every step look up the letters under the four corners. If one is solid, do not go there. Test sideways and up or down apart from each other.' },
    { title: 'Run and jump', do: 'vx slides a little, vy grows by 1 in every frame. A jump is allowed when air is below 5, so also just after an edge. Let go of the key early and the jump gets shorter.', code: 'if <(vy) < -6> then\n  set [vy] to -6\nend' },
    { title: 'Letters that do something', do: 'o is a coin and becomes a dot. j throws you up when you land on it. A question mark hit from below becomes an exclamation mark and gives a coin. In w you swim.' },
    { title: 'Slimes', do: 'One clone for each e in the rows. It walks and turns when a wall comes or the ground ends. From above you flatten it, from the side it hurts.' },
    { title: 'Three lives', do: 'Spikes, slimes and the deep cost a life. Then Pixel is safe for two seconds and comes back at the last grass it stood on. That is fair, nobody likes to run the whole way again.' },
    { title: 'The flag', do: 'At f show coins, time and best time. Space builds the whole world new, with all coins and all slimes back in place.' },
  ],
  hints: ['A stripe of sky between the tiles? far left must be made from the same camera number as first column.', 'Pixel shakes on the ground? He sinks in and is pushed out again. Test first, then move.', 'Pixel gets stuck at a wall while he falls? Then sideways and down are tested together. Take them apart.', 'Some tiles show the wrong picture at the right end? Column 61 is column 1 of the next row.', 'Change one letter in rows and look what happens. That is how you build a new level in a minute.'],
  extra: ['Make the world 90 wide. Which three numbers have to change?', 'Add a box with a heart in it that gives a life back.', 'Let clouds in the sky move half as fast as the ground.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'All 540 letters of the world are in the list', test: [['wait', 0.5], ['is', 'l("world").length === 540', 'The list world needs 60 times 9 items.'], ['is', `l('rows').join('').replace(/[pe]/g, '.').toLowerCase() === l('world').join('').toLowerCase()`, 'The letters should stand in the order of the rows, without p and e.']] },
    { medal: 'bronze', step: 3, text: '117 clones show the right part of the world', test: [...go, ['is', 'clones("Land") === 117', '13 columns times 9 rows are 117 clones.'], ...to(30, 6), ['wait', 1.2], ['is', `all('Land').filter((t) => Math.abs(t.x) < 230).every((t) => { const c = Math.floor((t.x + v('camera')) / 40), r = Math.floor((180 - t.y) / 40), w = l('world')[r * 60 + c]; return String(t.costume).toLowerCase() === String(w).toLowerCase() })`, 'A tile does not show the letter of its place.'], ['is', 'v("camera") > 900', 'The camera should follow Pixel.']] },
    { medal: 'silver', step: 5, text: 'Pixel stands, jumps and never goes into a wall', test: [...go, ['is', '(window.y = v("py"), true)', 'x'], ['key', 'up arrow', 0.3], ['is', 'v("py") < window.y - 40', 'The up arrow should jump.'], ['wait', 1], ['is', 'Math.abs(v("py") - window.y) < 5', 'Pixel should land on the grass again.'], ['bot', `(['gdbs?!'].some((w) => w.includes(l('world')[Math.floor(v('py') / 40) * 60 + Math.floor(v('px') / 40)])) && (window.inside = 1), [['right arrow'], ['right arrow', 'up arrow'], ['left arrow', 'up arrow'], ['right arrow', 'up arrow']][Math.floor(time() * 1.4) % 4])`, 14, 'window.inside === 1'], ['is', 'window.inside !== 1', 'Pixel was inside a solid tile.']] },
    { medal: 'silver', step: 6, text: 'Coins, boxes and springs work', test: [...go, ['set', 'safe time', 900, 'Hero'], ...to(9, 5), ['wait', 0.6], ['is', `${letter(9, 5)} === '.' && v('coins') === 1`, 'Touching the coin should take it out of the world.'], ...to(7, 8), ['wait', 0.2], ['key', 'up arrow', 0.5], ['wait', 0.3], ['is', `${letter(7, 6)} === '!' && v('coins') >= 2`, 'The gift box should give one coin and be used then.'], ...to(18, 7), ['is', '(window.h = 999, true)', 'x'], ['bot', '(window.h = Math.min(window.h, v("py")), [])', 1.6], ['is', 'window.h < 160', 'The spring should throw Pixel high up.']] },
    { medal: 'gold', step: 7, text: 'Slimes stay on their ground and can be jumped on', test: [...go, ['set', 'px', 1000], ['set', 'camera', 300], ['is', `(window.bad = 0, all('Slime').length > 4)`, 'There should be a slime for each e in the rows.'], ['bot', `(() => { v('px'); for (const f of all('Slime')) { const c = Math.floor(f.v('sx') / 40), r = Math.floor(f.v('sy') / 40); if (!'gdbs?!j'.includes(l('world')[(r + 1) * 60 + c])) window.bad++ } return [] })()`, 6], ['is', 'window.bad === 0', 'A slime walked over an edge.'], ['set', 'lives', 3], ['set', 'px', 180], ['set', 'py', 304], ['is', `(window.f = all('Slime').sort((a, b) => a.v('sx') - b.v('sx'))[0].v('sx'), window.n = clones('Slime'), true)`, 'x'], ['bot', `(() => { const f = all('Slime').sort((a, b) => a.v('sx') - b.v('sx'))[0], d = f.v('sx') - v('px'); return [...(d > 12 ? ['right arrow'] : d < -12 ? ['left arrow'] : []), ...(Math.abs(d) < 100 && v('vy') <= 1 ? ['up arrow'] : [])] })()`, 14, 'clones("Slime") < window.n'], ['wait', 0.8], ['is', 'clones("Slime") < window.n', 'A jump on a slime should flatten it.']] },
    { medal: 'gold', step: 8, text: 'The deep costs one life and brings you back', test: [...go, ...to(13, 7), ['wait', 2], ['is', 'v("lives") === 2 && v("state") === "play"', 'Falling into the pit should cost exactly one life.'], ['is', 'v("py") < 330 && v("px") < 560', 'Pixel should be back near the edge.'], ['set', 'lives', 1], ['wait', 1.5], ...to(13, 7), ['wait', 1.5], ['is', 'v("state") === "lost"', 'Without lives the game should end.'], ['key', 'space', 0.1], ['wait', 0.3], ['is', 'v("lives") === 3 && v("state") === "play"', 'Space should start again.']] },
    { medal: 'gold', step: 9, text: 'The flag wins and the next game has all coins again', test: [...go, ...to(9, 5), ['wait', 0.4], ...to(58, 8), ['key', 'right arrow', 0.6], ['until', 'v("state") === "won"', 2, 'The flag should win the game.'], ['is', 'v("best") < 999', 'The best time should be saved.'], ['key', 'space', 0.1], ['wait', 0.3], ['is', `${letter(9, 5)} === 'o' && v('coins') === 0 && clones('Slime') > 4`, 'A new game should have all coins and slimes.']] },
  ],
  play: [...go, ['bot', BOT, 6, `v('px') > 640`], ['shot'], ['bot', BOT, 10, `v('px') > 1060`], ['shot'], ['bot', BOT, 120, `v('state') === 'won'`], ['is', 'v("state") === "won"', 'the robot reaches the flag'], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.5], ['shot'], ['is', 'v("state") === "wait" && clones("Land") === 117 && v("coins") === 0', 'plays again cleanly']],
}
void lite; void dark
