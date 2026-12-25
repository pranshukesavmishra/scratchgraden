import { C, pic } from '../../art/draw.mjs'
import { MAPS } from '../../art/scenes.mjs'
import { card, spot, NAV } from './kit6.mjs'
const M = [MAPS.maze1, MAPS.maze2, MAPS.maze3], S = [[6, 1], [1, 1], [1, 1]], E = [[10, 7], [10, 2], [1, 7]], STEPS = [34, 38, 70], J = [[8, 7], [3, 5], [3, 1]]
const at = ([c, r]) => { const [x, y] = spot(c, r); return `x: ${x} y: ${y}` }
const floor = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#FFF6DD', '#FBE3B4']); for (let c = 0; c < 12; c++) for (let r = 0; r < 9; r++) { if ((c + r) % 2) p.rect(c * 40, r * 40, 40, 40, 0, 'rgba(200,140,60,0.10)'); p.circ(c * 40 + 20, r * 40 + 20, 1.8, 'rgba(160,105,40,0.28)') } })
const flag = (k) => pic(48, 54, (p) => { p.circ(24, 40, 20, ['rgba(52,211,153,0.6)', 'rgba(52,211,153,0)', 'glow']).oval(24, 45, 12, 4.6, C.mint, C.ink, 2).line(20, 44, 20, 8, C.ink, 5).line(20, 44, 20, 8, '#FFFFFF', 2.2).path(k ? 'M21 8Q32 3 44 9L38 15L44 22Q32 17 21 23Z' : 'M21 8Q32 12 44 7L39 15L44 21Q32 25 21 22Z', [C.pink, C.red], C.ink, 2.4) })
const print = pic(24, 24, (p) => p.path('M5 5L18 12L5 19L9 12Z', '#7F5DF9', '#4B2FB8', 1.6))
const byMaze = (list, k) => list.map((s, i) => `${k}if <(maze) = ${i + 1}> then\n${k}  ${s}\n${k}end`).join('\n')
const start = [NAV, ['wait', 0.3], ['key', 'space', 0.1], ['until', 'v("mode") === "solve"', 2, 'Space should send the robot into the maze.']]
const race = (m) => [NAV, ['wait', 0.3], ['set', 'maze', m], ['set', 'mode', 'ready'], ['wait', 0.2], ['key', 'space', 0.1], ['until', 'v("mode") === "race"', 2, 'Space should start the race.']]
const me = `(() => { const rows = ${JSON.stringify(M)}, e = ${JSON.stringify(E)}, m = v('maze') - 1; return v('mode') === 'race' ? window.nav(rows[m], s('Pixel'), ...e[m]) : [] })()`
const cell = `(() => { const rows = ${JSON.stringify(M)}, q = s('Robot'), c = (q.x + 220) / 40, r = (160 - q.y) / 40, m = v('maze') - 1; const bad = rows[m][Math.round(r)]?.[Math.round(c)] === '#' && Math.abs(c - Math.round(c)) < 0.2 && Math.abs(r - Math.round(r)) < 0.2; window.bad = (window.bad || 0) + bad; window.seen = window.seen || new Set(); window.seen.add(Math.round(c) + '/' + Math.round(r)); return [] })()`
const solve = (m) => [['set', 'mode', 'wait'], ['wait', 0.4], ['set', 'maze', m], ['set', 'mode', 'solve'], ['until', 'v("mode") === "ready"', 30, `The robot should find the flag in maze ${m}.`]]
export default {
  id: 'L1S34', title: 'Maze Solver', idea: 'Keep your right hand on the wall and never let go. This tiny rule leads out of the maze, and the robot does not need a map.',
  story: 'The robot walks into a maze it has never seen. It feels for walls, turns, and finds the flag. Then it asks you: do you know a shorter way? Race me!', how: 'Space sends the robot off. Watch it well. Space again starts the race: arrow keys move Pixel to the flag. The jewel is a second point.',
  power: [['stamp', 'prints a picture of the sprite on the stage'], ['erase all', 'takes all prints away']],
  art: { Flag: { costumes: { 'flag-1': flag(0), 'flag-2': flag(1) } }, Print: { costumes: { print } }, Sign: { costumes: Object.fromEntries([['start', 'Space: the robot looks for the way', '#FFFFFF'], ['solve', 'Right hand on the wall ...', '#CFC2FF'], ['ready', 'Found it! Space: race the robot', '#FFE27A'], ['race', 'Run to the flag!', '#9BF0C8'], ['point', 'You were first!', '#9BF0C8'], ['beaten', 'The robot was first!', '#FF9AA8'], ['cup', 'You win the cup! Space: again', '#9BF0C8'], ['robot cup', 'Robot cup! Space: again', '#FF9AA8']].map(([n, t, c]) => [n, card(330, 38, (p) => p.text(t, 165, 25, 16.5, c))])) } },
  scenes: { 'Maze Floor': floor }, backdrops: ['Maze Floor'],
  vars: { mode: 'start', maze: 1, steps: 0, cells: 0, frames: 8, 'my points': 0, 'robot points': 0 },
  show: [{ name: 'steps', x: 8, y: 6 }, { name: 'my points', x: 180, y: 6 }, { name: 'robot points', x: 346, y: 6 }],
  stage: { sounds: ['Win', 'Lose', 'Collect'], code: `
when green flag clicked
set [mode] to [start]
set [maze] to 1
set [steps] to 0
set [cells] to 0
set [my points] to 0
set [robot points] to 0
forever
  wait until <<(mode) = [point]> or <(mode) = [beaten]>>
  if <(mode) = [point]> then
    change [my points] by 1
    start sound [Win]
  else
    change [robot points] by 1
    start sound [Lose]
  end
  wait 1.8 seconds
  if <(maze) < 3> then
    change [maze] by 1
    set [mode] to [solve]
  else
    if <(my points) > (robot points)> then
      set [mode] to [cup]
    else
      set [mode] to [robot cup]
    end
  end
end

when [space] key pressed
if <(mode) = [ready]> then
  set [mode] to [race]
  start sound [Collect]
end
if <<(mode) = [start]> or <(mode) contains [cup] ?>> then
  set [maze] to 1
  set [my points] to 0
  set [robot points] to 0
  set [mode] to [solve]
end` },
  sprites: [
    { name: 'Walls', from: 'Maze Walls', costumes: ['maze-1', 'maze-2', 'maze-3'], x: 0, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
forever
  switch costume to (maze)
end` },
    { name: 'Flag', from: 'Flag', x: spot(...E[0])[0], y: spot(...E[0])[1], code: `
when green flag clicked
forever
${byMaze(E.map((e) => `go to ${at(e)}`), '  ')}
  next costume
  wait 0.15 seconds
end` },
    { name: 'Footprint', from: 'Print', x: spot(...S[0])[0], y: spot(...S[0])[1], visible: false, code: `
when green flag clicked
erase all
hide
forever
  wait until <(cells) > 0>
  erase all
  clear graphic effects
  repeat until <(cells) = 0>
    if <(cells) > (steps)> then
      set [steps] to (cells)
      go to [Robot]
      point in direction ([direction] of [Robot])
      stamp
      change [color] effect by 3
    end
  end
end` },
    { name: 'Jewel', from: 'Jewel', x: spot(...J[0])[0], y: spot(...J[0])[1], size: 80, visible: false, sounds: ['Coin'], code: `
when green flag clicked
hide
forever
  wait until <(mode) = [race]>
${byMaze(J.map((e) => `go to ${at(e)}`), '  ')}
  show
  wait until <<touching [Pixel] ?> or <not <(mode) = [race]>>>
  if <(mode) = [race]> then
    change [my points] by 1
    start sound [Coin]
  end
  hide
  wait until <not <(mode) = [race]>>
end` },
    { name: 'Robot', from: 'Line Robot', x: spot(...S[0])[0], y: spot(...S[0])[1], size: 56, sounds: ['Tap Snare', 'Tada'], code: `
when green flag clicked
go to ${at(S[0])}
point in direction 90
forever
  wait until <<(mode) = [solve]> or <(mode) = [race]>>
  wait 0.1 seconds
${byMaze(S.map((e) => `go to ${at(e)}`), '  ')}
  point in direction 90
  if <(maze) = 3> then
    point in direction 0
  end
  set [cells] to 0
  set [steps] to 0
  wait 0.2 seconds
  if <<(mode) = [solve]> or <(maze) = 3>> then
    set [frames] to 4
  else
    set [frames] to 8
  end
  repeat until <<(distance to [Flag]) < 10> or <not <<(mode) = [solve]> or <(mode) = [race]>>>>
    turn right 90 degrees
    move 12 steps
    repeat until <not <touching [Walls] ?>>
      move -12 steps
      turn left 90 degrees
      move 12 steps
    end
    move -12 steps
    repeat (frames)
      move (40 / (frames)) steps
    end
    change [cells] by 1
    start sound [Tap Snare]
  end
  if <(distance to [Flag]) < 10> then
    if <(mode) = [solve]> then
      set [mode] to [ready]
      start sound [Tada]
    end
    if <(mode) = [race]> then
      set [mode] to [beaten]
    end
  end
end` },
    { name: 'Pixel', from: 'Pixel Map', costumes: ['down-1', 'down-2', 'up-1', 'up-2', 'side-1', 'side-2'], x: spot(...S[0])[0], y: spot(...S[0])[1], size: 56, rot: 'left-right', visible: false, code: `
when green flag clicked
set rotation style [left-right]
hide
forever
  if <(mode) = [ready]> then
${byMaze(S.map((e) => `go to ${at(e)}`), '    ')}
    show
  end
  if <(mode) = [solve]> then
    hide
  end
  if <(mode) = [race]> then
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
    if <(distance to [Flag]) < 14> then
      set [mode] to [point]
    end
  end
end` },
    { name: 'Sign', from: 'Sign', costume: 'start', x: 0, y: -162, code: `
when green flag clicked
forever
  switch costume to (mode)
end` },
  ],
  steps: [
    { title: 'One cell', do: 'A way is 40 wide, and the robot stands in the middle of a cell. So one step is always 40 long. Glide it in 4 small moves of 10.' },
    { title: 'Feel the wall', do: 'Lean 12 steps forward. Touching the walls? Then there is a wall. Lean back in any case. The robot must stand in the middle again.', code: 'move 12 steps\nif <touching [Walls] ?> then\n  start sound [Tap Snare]\nend\nmove -12 steps' },
    { title: 'Right hand first', do: 'The robot first turns to its right and leans. As long as there is a wall: lean back, turn left by 90, lean again. The first free side is the right one.' },
    { title: 'Until the flag', do: 'Put it all into repeat until distance to Flag is less than 10. No list of turns, no map. The loop ends when the robot is there.' },
    { title: 'Count and print', do: 'After each cell: cells plus 1. Footprint goes to the robot, turns like the robot and stamps. A small change of color shows which print is old.' },
    { title: 'Three mazes', do: 'Walls, flag, start and first direction ask the variable maze. The rule itself never changes. That is how you see that it is a good rule.' },
    { title: 'Now you', do: 'Pixel walks 4 at a time. Touching a wall? 4 back. Pixel starts where the robot started.' },
    { title: 'The race', do: 'The mode race wakes up both. Who is at the flag first sets mode to point or to beaten. The robot asks the mode too, so it stops when you win.' },
    { title: 'A jewel off the way', do: 'In each race a jewel lies in a dead end near the short way. It is worth a point too. Show it only in the race, and hide it when it is taken or the race is over.' },
    { title: 'The cup', do: 'Count the points of both. After maze 3 compare them. You know the maze from watching, the robot only knows its rule.' },
  ],
  hints: ['The robot walks into walls? After the test it must lean back, also when the way is free.', 'It turns round and round in one place? It has to lean again after each turn.', 'It is a little off the middle after some time? 4 moves of 10 or 8 moves of 5: always 40.', 'Why the left turn after a right turn? Right, straight on, left, back: that is the order.', 'The race: the robot takes the long way. Do you remember its dead ends?'],
  extra: ['Build a left hand robot. Which one is faster in which maze?', 'Draw a maze with an island where the right hand rule walks in a circle.', 'Show the best time of the player for each maze.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The robot finds free ways and never enters a wall', test: [...start, ['bot', cell, 5], ['is', 'window.bad === 0 && window.seen.size > 9', 'In five seconds the robot should visit many cells, and no wall.']] },
    { medal: 'silver', step: 4, text: 'It finds the flag in maze 1', test: [...start, ['until', 'v("mode") === "ready"', 20, 'The robot should reach the flag.'], ['is', `Math.hypot(s("Robot").x - ${spot(...E[0])[0]}, s("Robot").y - (${spot(...E[0])[1]})) < 12`, 'It should stand on the flag.']] },
    { medal: 'silver', step: 5, text: 'It counts its steps and prints its path', test: [...start, ['until', 'v("mode") === "ready"', 20, 'The robot should reach the flag.'], ['wait', 0.2], ['is', `Math.abs(v("steps") - ${STEPS[0]}) < 2`, `By the right hand rule the way in maze 1 is ${STEPS[0]} steps long.`], ['is', 'ink() > 600', 'There should be prints along the way.']] },
    { medal: 'gold', step: 6, text: 'The same rule solves mazes 2 and 3', test: [['wait', 0.3], ...solve(2), ['is', `Math.abs(v("steps") - ${STEPS[1]}) < 2`, `Maze 2 should take ${STEPS[1]} steps.`], ...solve(3), ['is', `Math.abs(v("steps") - ${STEPS[2]}) < 2`, `Maze 3 should take ${STEPS[2]} steps.`]] },
    { medal: 'silver', step: 7, text: 'Pixel walks, and walls stop Pixel', test: [...race(1), ['is', 's("Pixel").visible && Math.abs(s("Pixel").x - 20) < 5', 'Pixel should stand at the start.'], ['key', 'right arrow', 0.4], ['is', 's("Pixel").x > 40', 'Pixel should walk.'], ['set', 'mode', 'race'], ['key', 'up arrow', 0.6], ['is', 's("Pixel").y < 136', 'The wall should stop Pixel.']] },
    { medal: 'gold', step: 8, text: 'You can beat the robot in every maze', test: [1, 2, 3].flatMap((m) => [['set', 'maze', m], ...race(m), ['bot', me, 20, 'v("mode") !== "race"'], ['is', 'v("mode") === "point"', `The short way in maze ${m} should win.`], ['wait', 0.3], ['is', `v("my points") == ${m}`, 'You should get a point.'], ['set', 'maze', 1], ['until', 'v("mode") === "solve"', 4, 'The next maze should come.'], ['set', 'mode', 'ready'], ['wait', 0.6]]) },
    { medal: 'silver', step: 9, text: 'The jewel is worth a point, once', test: [...race(1), ['wait', 0.2], ['is', 's("Jewel").visible', 'In the race the jewel should show.'], ['put', 'Pixel', ...spot(...J[0])], ['wait', 0.5], ['is', 'v("my points") == 1 && !s("Jewel").visible', 'Taken: one point, and it is gone.']] },
    { medal: 'gold', step: 10, text: 'If you sleep, the robot gets the point and the cup', test: [...race(3), ['until', 'v("mode") === "beaten"', 25, 'The robot should reach the flag in the race too.'], ['wait', 0.2], ['is', 'v("robot points") == 1', 'The robot should get a point.'], ['until', 'v("mode") === "robot cup"', 4, 'After maze 3 the cup should go to the better one.'], ['key', 'space', 0.1], ['until', 'v("mode") === "solve"', 2, 'Space should start again.'], ['is', 'v("maze") == 1 && v("robot points") == 0', 'A new cup starts in maze 1.']] },
  ],
  play: [...start, ['until', 'v("cells") > 22', 20, 'walks'], ['shot'], ['until', 'v("mode") === "ready"', 20, 'found'], ['wait', 0.2], ['key', 'space', 0.1], ['bot', me, 20, 'v("mode") !== "race"'], ['until', 'v("mode") === "ready"', 30, 'maze 2'], ['wait', 0.2], ['key', 'space', 0.1], ['bot', me, 3, 'v("mode") !== "race"'], ['shot'], ['bot', me, 20, 'v("mode") !== "race"'], ['until', 'v("mode") === "ready"', 30, 'maze 3'], ['wait', 0.2], ['shot'], ['key', 'space', 0.1], ['bot', me, 20, 'v("mode") !== "race"'], ['until', 'v("mode") === "cup"', 5, 'the cup'], ['is', 'v("my points") == 3', 'three points']],
}
