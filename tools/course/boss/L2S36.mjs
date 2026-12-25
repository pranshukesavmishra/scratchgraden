import { C, lite, dark, pic, rnd, star } from '../../art/draw.mjs'
import { button, words, lettersArt } from './kit5.mjs'
const SEASON = [['Spring', ['#8FD6FF', '#E8F8FF'], ['#8FDC7F', '#55B565'], '#FF9AD6'], ['Summer', ['#4FB4F5', '#CFEFFF'], ['#6CCB5F', '#34944A'], '#35B85A'], ['Autumn', ['#FFB37A', '#FFE7C2'], ['#D9A04E', '#A8692F'], '#FF7A2E'], ['Winter', ['#2B2F7E', '#8FA6E8'], ['#FFFFFF', '#CFE2F7'], '#FFFFFF']]
const scene = (i) => pic(480, 360, (p) => { const [, sky, land] = SEASON[i], r = rnd(i + 3); p.rect(0, 0, 480, 360, 0, sky); if (i < 3) p.circ(410, 80, 28, ['#FFF6CF', '#FFD34D', 'r']); else { p.path('M404 58A30 30 0 1 0 420 112A25 25 0 0 1 404 58Z', '#FFF1C0'); for (let k = 0; k < 60; k++) p.circ(r() * 480, r() * 220, 0.8 + r() * 1.6, 'rgba(255,255,255,0.85)') } p.path('M0 236Q90 196 190 226T360 214T480 226V360H0Z', lite(land[1], 0.25)).path('M0 262Q120 236 250 258T480 250V360H0Z', land); for (let k = 0; k < 26; k++) { const x = r() * 480, y = 272 + r() * 40; if (i === 0) p.poly(star(x, y, 4, 0.5, 5), ['#FFFFFF', '#FFE27A', '#FF9AD6'][k % 3]); else p.path(`M${x} ${y}l2-6l2 6`, null, i === 3 ? '#B9CFEB' : dark(land[1], 0.12), 1.8) } p.rect(0, 314, 480, 46, 0, 'rgba(26,16,64,0.82)') })
const W = words([['Tree', -228, 162, 78], ['Depth 7', -120, 162, 78], ['Angle 25', -22, 162, 78], ['Wind 0', 84, 162, 78], ['Click on the grass to plant', 0, 134, 66, 'mid']])
const B = [['Tree', C.mint], ['Flake', C.sky], ['Triangle', C.violet], ['Fern', '#3FA75C'], ['Season', C.orange], ['Undo', C.slate], ['Clear', C.red]]
const btn = (n) => (n === 1 ? ['click', 'Button'] : ['click', 'Button', n - 2]), sync = (s) => ['bot', '(Math.round(time() * 30) % 6 === 0 && ink(), [])', s]
const plant = (x, y, secs = 9) => [['tap', x, y], ['until', 'v("busy") === 0', secs, 'The plant should be finished after some seconds.'], sync(0.1)]
const depth = (n) => [['set', 'depth', n], ['wait', 0.1]]
export default {
  id: 'L2S36', title: 'Fractal Garden', idea: 'A branch is a line with two smaller branches on it. A block that calls itself needs only this one sentence for a whole tree.',
  story: 'In this garden you do not draw plants, you describe them. A tree, a snowflake, a triangle and a fern are each just one short rule that uses itself. Plant them where you like, and let the seasons go by.', how: 'Choose a plant and click on the picture. Up and down change the depth, left and right the angle, W the wind. Season redraws the whole garden in new colors.',
  art: { Letter: lettersArt(), Button: { costumes: Object.fromEntries(B.map(([n, c]) => [n, button(n, c, 84, 34, n.length > 6 ? 16 : 19)])) } },
  scenes: Object.fromEntries(SEASON.map(([n], i) => [n, scene(i)])), backdrops: SEASON.map((q) => q[0]),
  vars: { kind: 1, depth: 7, angle: 25, wind: 0, season: 1, strokes: 0, busy: 0, seed: 1, luck: 0, i: 0, fast: 0 },
  lists: { kinds: ['Tree', 'Flake', 'Triangle', 'Fern'], 'most depth': [9, 4, 6, 7], 'plant kind': [], 'plant x': [], 'plant y': [], 'plant depth': [], 'plant angle': [], 'plant wind': [], 'plant seed': [], leaves: SEASON.map((q) => q[3]), wood: ['#8A5A34', '#7A4A28', '#6E4426', '#5B4A4A'], ...W.lists },
  stage: { sounds: ['Pop'], code: `
when green flag clicked
set [season] to 1
switch backdrop to [Spring]
set [kind] to 1
set [depth] to 7
set [angle] to 25
set [wind] to 0
set [busy] to 0
delete all of [plant kind]
delete all of [plant x]
delete all of [plant y]
delete all of [plant depth]
delete all of [plant angle]
delete all of [plant wind]
delete all of [plant seed]
show the numbers

define show the numbers :: fast
if <(depth) > (item (kind) of [most depth])> then
  set [depth] to (item (kind) of [most depth])
end
replace item 1 of [say] with (item (kind) of [kinds])
replace item 2 of [say] with (join [Depth ] (depth))
replace item 3 of [say] with (join [Angle ] (angle))
replace item 4 of [say] with (join [Wind ] (wind))

when I receive [numbers]
show the numbers

when [up arrow] key pressed
change [depth] by 1
show the numbers

when [down arrow] key pressed
if <(depth) > 1> then
  change [depth] by -1
end
show the numbers

when [right arrow] key pressed
if <(angle) < 90> then
  change [angle] by 5
end
show the numbers

when [left arrow] key pressed
if <(angle) > 5> then
  change [angle] by -5
end
show the numbers

when [w] key pressed
set [wind] to (((wind) + 3) mod 15)
show the numbers

when stage clicked
if <<(busy) = 0> and <<(mouse y) > -130> and <(mouse y) < 128>>> then
  add (kind) to [plant kind]
  add (mouse x) to [plant x]
  add (mouse y) to [plant y]
  add (depth) to [plant depth]
  add (angle) to [plant angle]
  add (wind) to [plant wind]
  add (pick random 1 to 9999) to [plant seed]
  set [busy] to 1
  start sound [Pop]
  broadcast [plant]
end

when I receive [next season]
if <(busy) = 0> then
  set [season] to (((season) mod 4) + 1)
  switch backdrop to (season)
  set [busy] to 1
  broadcast [draw the garden]
end` },
  sprites: [
    { name: 'Gardener', from: 'Spark', costumes: ['dot'], visible: false, vars: { me: 0, x0: 0, y0: 0, fx: 0, fy: 0, keep: 0, lean: 0, tilt: 0 }, code: `
when green flag clicked
hide
pen up
erase all

when I receive [plant]
set [fast] to 0
draw plant (length of [plant kind])
replace item 5 of [say] with (join (strokes) [ times the same rule])
set [busy] to 0

when I receive [draw the garden]
erase all
set [fast] to 1
draw all plants
set [busy] to 0

define draw all plants :: fast
set [i] to 1
repeat (length of [plant kind])
  draw plant (i)
  change [i] by 1
end

define draw plant (number)
set [me] to (number)
set [strokes] to 0
set [seed] to (item (me) of [plant seed])
set [tilt] to (item (me) of [plant angle])
set [lean] to (item (me) of [plant wind])
pen up
go to x: (item (me) of [plant x]) y: (item (me) of [plant y])
if <(item (me) of [plant kind]) = 1> then
  point in direction 0
  if <(fast) = 1> then
    quick branch 42 (item (me) of [plant depth])
  else
    branch 42 (item (me) of [plant depth])
  end
end
if <(item (me) of [plant kind]) = 2> then
  draw a snowflake (item (me) of [plant depth])
end
if <(item (me) of [plant kind]) = 3> then
  triangle of 110 (item (me) of [plant depth])
end
if <(item (me) of [plant kind]) = 4> then
  if <(fast) = 1> then
    quick fern (item (me) of [plant depth])
  else
    grow a fern (item (me) of [plant depth])
  end
end

define random up to (top) :: fast
set [seed] to ((((seed) * 421) + 1663) mod 7875)
set [luck] to (((seed) / 7875) * (top))

define color for (level) :: fast
if <(level) < 3> then
  set pen color to (item (season) of [leaves])
  random up to 16
  change pen [brightness] by (0 - (luck))
  set pen size to (7 - (level))
else
  set pen color to (item (season) of [wood])
  set pen size to ((level) * 1.1)
end

define one line (long) (level) :: fast
color for (level)
pen down
move (long) steps
pen up
change [strokes] by 1

define branch (long) (level)
if <(level) < 5> then
  quick branch (long) (level)
else
  one line (long) (level)
  turn left ((tilt) - (lean)) degrees
  branch ((long) * 0.78) ((level) - 1)
  turn right (((tilt) * 2) - (lean)) degrees
  branch ((long) * 0.74) ((level) - 1)
  turn left (tilt) degrees
  move (0 - (long)) steps
end

define quick branch (long) (level) :: fast
if <(level) > 0> then
  one line (long) (level)
  turn left ((tilt) - (lean)) degrees
  quick branch ((long) * 0.78) ((level) - 1)
  turn right (((tilt) * 2) - (lean)) degrees
  quick branch ((long) * 0.74) ((level) - 1)
  turn left (tilt) degrees
  move (0 - (long)) steps
end

define draw a snowflake (level) :: fast
move -45 steps
point in direction 90
go to x: ((item (me) of [plant x]) - 40) y: ((item (me) of [plant y]) + 23)
set pen color to [#FFFFFF]
set pen size to 2
repeat 3
  edge 80 (level)
  turn right 120 degrees
end

define edge (long) (level) :: fast
if <(level) = 0> then
  pen down
  move (long) steps
  pen up
  change [strokes] by 1
else
  edge ((long) / 3) ((level) - 1)
  turn left 60 degrees
  edge ((long) / 3) ((level) - 1)
  turn right 120 degrees
  edge ((long) / 3) ((level) - 1)
  turn left 60 degrees
  edge ((long) / 3) ((level) - 1)
end

define triangle of (long) (level) :: fast
if <(level) = 1> then
  point in direction 90
  set pen color to (item (season) of [leaves])
  change pen [color] by ((y position) / 6)
  change pen [brightness] by -14
  set pen size to 2
  pen down
  repeat 3
    move (long) steps
    turn left 120 degrees
  end
  pen up
  change [strokes] by 1
else
  triangle of ((long) / 2) ((level) - 1)
  point in direction 90
  move ((long) / 2) steps
  triangle of ((long) / 2) ((level) - 1)
  point in direction 30
  move ((long) / 2) steps
  point in direction -30
  move 0 steps
  point in direction 90
  move (0 - ((long) / 2)) steps
  triangle of ((long) / 2) ((level) - 1)
  point in direction 30
  move (0 - ((long) / 2)) steps
end

define start a fern :: fast
set [fx] to 0
set [fy] to 0
set [x0] to (item (me) of [plant x])
set [y0] to (item (me) of [plant y])
set pen color to (item (season) of [leaves])
change pen [brightness] by -12
set pen size to 2

define grow a fern (level)
start a fern
repeat ((level) * 3)
  sixty dots
end

define quick fern (level) :: fast
start a fern
repeat ((level) * 3)
  sixty dots
end

define sixty dots :: fast
repeat 60
  random up to 100
  set [keep] to (fx)
  if <(luck) < 2> then
    set [fx] to 0
    set [fy] to ((fy) * 0.16)
  else
    if <(luck) < 9> then
      set [fx] to (((fx) * 0.2) - ((fy) * 0.26))
      set [fy] to ((((keep) * 0.23) + ((fy) * 0.22)) + 1.6)
    else
      if <(luck) < 16> then
        set [fx] to (((fx) * -0.15) + ((fy) * 0.28))
        set [fy] to ((((keep) * 0.26) + ((fy) * 0.24)) + 0.44)
      else
        set [fx] to (((fx) * 0.85) + ((fy) * (0.04 + ((lean) / 200))))
        set [fy] to ((((keep) * -0.04) + ((fy) * 0.85)) + 1.6)
      end
    end
  end
  go to x: ((x0) + ((fx) * 11)) y: ((y0) + ((fy) * 11))
  pen down
  pen up
  change [strokes] by 1
end` },
    { name: 'Button', from: 'Button', x: -204, y: -156, size: 78, vars: { id: 1 }, sounds: ['Pop'], code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 6
  change [id] by 1
  switch costume to (id)
  go to x: (((id) * 68) - 272) y: -156
  create clone of [myself]
end
set [id] to 1
switch costume to [Tree]
go to x: -204 y: -156

when green flag clicked
forever
  light up
end

when I start as a clone
forever
  light up
end

define light up :: fast
set [brightness] effect to (<(id) = (kind)> * 22)

when this sprite clicked
if <(busy) = 0> then
  start sound [Pop]
  if <(id) < 5> then
    set [kind] to (id)
    set [depth] to (item (id) of [good depth])
    broadcast [numbers]
  end
  if <(id) = 5> then
    broadcast [next season]
  end
  if <(id) > 5> then
    take away <(id) = 7>
    set [busy] to 1
    broadcast [draw the garden]
  end
end

define take away <all> :: fast
repeat (1 + (<all> * 200))
  delete (length of [plant kind]) of [plant kind]
  delete (length of [plant x]) of [plant x]
  delete (length of [plant y]) of [plant y]
  delete (length of [plant depth]) of [plant depth]
  delete (length of [plant angle]) of [plant angle]
  delete (length of [plant wind]) of [plant wind]
  delete (length of [plant seed]) of [plant seed]
end`, lists: { 'good depth': [7, 3, 5, 6] } },
    W.sprite,
  ],
  steps: [
    { title: 'One branch', do: 'Make the block quick branch (long) (level). It draws a line forward and comes back to where it started. Nothing else yet. Coming back is the most important part of the whole program.' },
    { title: 'A block that calls itself', do: 'At the end of the line turn left and call quick branch with a shorter line and one level less. Turn right, do it again, turn back. Level 0 does nothing, or it would never stop.', code: 'if <(level) > 0> then\n  move (long) steps\nend' },
    { title: 'Watch it grow', do: 'Without screen refresh the tree is there at once. Make a slow copy for the big branches that uses the quick one for small twigs. Now the tree grows while you watch.' },
    { title: 'Angle and wind', do: 'The wind makes the left turn smaller and the right turn larger. Both turns together must still bring the branch back to its old direction.' },
    { title: 'Snowflake', do: 'An edge of level 0 is a line. Any other edge is four edges, each a third as long, with a tooth in the middle: left 60, right 120, left 60. Three edges make a snowflake.' },
    { title: 'A triangle of triangles', do: 'A triangle of level 1 is drawn. Any other is three triangles of half the size: left, right, and on top. Go back to the left corner at the end.' },
    { title: 'Fern by luck', do: 'Start at a point and jump by one of four rules, chosen by luck: most of the time a bit up, sometimes to the left or right leaf. After 1000 jumps a fern appears out of nothing.' },
    { title: 'Remember the garden', do: 'Write kind, place, depth, angle, wind and a seed of every plant into lists. The seed makes the same luck again. Then the whole garden can be drawn new in one go.' },
    { title: 'Seasons', do: 'Change the backdrop and two colors, then draw all plants again. Undo takes the last line out of every list and draws the garden without it.' },
  ],
  hints: ['The tree falls over to one side? Add all left turns and all right turns. They must be equal.', 'The branches fly apart? The block does not go back by the same length it came.', 'Scratch hangs? A level never reaches 0. Test with depth 1, then 2, then 3.', 'How many branches has depth 10? 1023. Each level doubles the work, so do not go to 20.', 'A fern looks like a cloud? One minus sign in the four rules is wrong. Compare number by number.'],
  extra: ['Let the leaves of the autumn fall down as clones.', 'Invent your own edge: what happens with 90 degrees and five short edges?', 'Give a tree three branches at each end instead of two.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'A tree of depth 5 has 31 branches', test: [['wait', 0.5], ...depth(5), ...plant(0, -90), ['is', 'v("strokes") === 31', 'Depth 5 needs 1 + 2 + 4 + 8 + 16 branches.'], ['is', 'ink() > 400', 'The tree should be drawn with the pen.']] },
    { medal: 'bronze', step: 4, text: 'Without wind a tree is upright, the wind bends it', test: [['wait', 0.5], ...depth(6), ...plant(0, -90), ['is', 'Math.abs(s("Gardener").x) < 1 && Math.abs(s("Gardener").y + 90) < 1 && Math.abs(s("Gardener").dir) < 0.5', 'At the end the gardener must be back at the root, looking up.'], ['key', 'w', 0.1], ['is', 'v("wind") > 0', 'W should make wind.'], ...plant(-100, -90), ['is', 'Math.abs(s("Gardener").x + 100) < 1.5 && Math.abs(s("Gardener").y + 90) < 1.5', 'With wind the gardener must come back too.']] },
    { medal: 'silver', step: 5, text: 'A snowflake of depth 3 has 192 small edges', test: [['wait', 0.5], btn(2), ...depth(3), ...plant(0, 20), ['is', 'v("strokes") === 192', '3 edges, and each level makes 4 out of 1: 3 times 64.'], ['is', 'Math.abs(s("Gardener").x + 40) < 2 && Math.abs(s("Gardener").y - 43) < 2', 'The snowflake should be closed: the last edge ends where the first began.']] },
    { medal: 'silver', step: 6, text: 'A triangle of depth 4 is made of 27 triangles', test: [['wait', 0.5], btn(3), ...depth(4), ...plant(-60, -80), ['is', 'v("strokes") === 27', '3 times 3 times 3 small triangles are needed.'], ['is', `[pen(-5, 14), pen(-5, 13), pen(-5, 12), pen(-6, 12), pen(-4, 12), pen(-5, 11)].some(Boolean) && !pen(-5, -60)`, 'The top should be painted, the middle must stay empty.']] },
    { medal: 'gold', step: 7, text: 'A fern grows out of lucky points', test: [['wait', 0.5], btn(4), ...depth(6), ...plant(0, -100), ['is', 'v("strokes") > 900', 'A fern needs about 1000 points.'], ['is', `[...Array(20).keys()].filter((i) => pen(0 + Math.round(i / 5), -95 + i * 4)).length > 2 && !pen(-70, 0) && !pen(75, -90)`, 'The points should make a fern, not a cloud.']] },
    { medal: 'gold', step: 9, text: 'The garden comes back in every season, Undo takes one plant away', test: [['wait', 0.5], ...depth(5), ...plant(-120, -90), ...plant(100, -90), ['is', '(window.a = ink(), backdrop() === "Spring")', 'The garden should start in spring.'], btn(5), ['until', 'v("busy") === 0', 5, 'x'], sync(0.2), ['is', 'backdrop() === "Summer" && Math.abs(ink() - window.a) < window.a * 0.1', 'In summer the same two trees should stand there.'], btn(6), ['until', 'v("busy") === 0', 5, 'x'], sync(0.2), ['is', 'l("plant x").length === 1 && ink() < window.a * 0.7 && ink() > window.a * 0.3', 'Undo should leave only the first tree.'], btn(7), ['until', 'v("busy") === 0', 5, 'x'], sync(0.2), ['is', 'l("plant x").length === 0 && ink() === 0', 'Clear should empty the garden.']] },
  ],
  play: [['wait', 0.5], ...depth(8), ...plant(-140, -84, 20), ['key', 'w', 0.1], ...depth(7), ...plant(20, -70, 20), btn(4), ...plant(-50, -104), ...plant(110, -110), btn(3), ...depth(5), ...plant(140, -92), ['shot'], btn(5), sync(1), btn(5), sync(1), ['shot'], btn(5), sync(1), btn(2), ...plant(-60, 90), ...plant(60, 70), ['shot'], ['is', 'l("plant x").length === 7 && backdrop() === "Winter"', 'seven plants in winter'], ['flag'], ['wait', 0.4], ['is', 'l("plant x").length === 0 && ink() === 0 && backdrop() === "Spring"', 'plays again cleanly']],
}
