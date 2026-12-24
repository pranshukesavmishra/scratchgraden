import { C, lite, pic } from '../../art/draw.mjs'
import { wallPic, M } from '../../art/scenes.mjs'
// S robot, B crate, P pad. Both rooms were solved by a program: WALK1 and WALK2 are answers.
const ROOM1 = M(`############\n#S..#......#\n#...#..B.P.#\n#.B.....#..#\n#...##..#..#\n#...##.....#\n#.P....B...#\n#......P...#\n############`)
const ROOM2 = M(`############\n#..#S......#\n#..#....P..#\n#.##.......#\n#..####....#\n#.B...#.B.P#\n#..P...B.###\n#..##...####\n############`)
const WALK1 = 'RDDDDRUURRRURRLDDDD', WALK2 = 'RRRDDDDRRLDLDLLULLLLUURDLDRURRRDRDRUUUULUR'
const spot = (room, ch, k = 0) => { let n = 0; for (let y = 0; y < 9; y++) for (let x = 0; x < 12; x++) if (room[y][x] === ch && n++ === k) return { x: -220 + 40 * x, y: 160 - 40 * y } }
const at = (room, ch, k) => { const p = spot(room, ch, k); return `go to x: ${p.x} y: ${p.y}` }
const both = (ch, k, end = '\n\nwhen backdrop switches to [Party]\nhide') => `when backdrop switches to [Warehouse Floor]\nshow\n${at(ROOM1, ch, k)}\n\nwhen backdrop switches to [Dungeon Floor]\n${at(ROOM2, ch, k)}${end}`
const pad = (on) => pic(40, 40, (p) => p.rect(3, 3, 34, 34, 9, on ? [lite(C.gold, 0.5), C.gold] : 'rgba(75,47,184,0.16)', on ? '#B36A00' : C.violet, 3).circ(20, 20, 7, on ? '#FFFFFF' : 'rgba(127,93,249,0.45)'))
const KEYS = { R: 'right arrow', L: 'left arrow', U: 'up arrow', D: 'down arrow' }, walk = (s) => [...s].flatMap((c) => [['key', KEYS[c], 0.07], ['wait', 0.2]])

const arrow = (key, dir, look) => `
when [${key}] key pressed
point in direction ${dir}
switch costume to [${look}]
move 40 steps
if <touching [Walls] ?> then
  move -40 steps
end
wait 0.1 seconds
if <<touching [Crate 1] ?> or <<touching [Crate 2] ?> or <touching [Crate 3] ?>>> then
  move -40 steps
end
wait until <not <key [${key}] pressed?>>`
const crate = (me, a, b) => ({
  name: `Crate ${me}`, from: 'Tile', costumes: ['crate'], ...spot(ROOM1, 'B', me - 1), size: 88, rot: "don't rotate", sounds: ['Low Whoosh'], give: both('B', me - 1), code: `
when green flag clicked
forever
  if <touching [Robot] ?> then
    point in direction ([direction] of [Robot])
    move 40 steps
    start sound [Low Whoosh]
    if <<touching [Walls] ?> or <<touching [Crate ${a}] ?> or <touching [Crate ${b}] ?>>> then
      move -40 steps
    end
    wait until <not <touching [Robot] ?>>
  end
end` })
const padSprite = (me) => ({
  name: `Pad ${me}`, from: 'Pad', costumes: ['off', 'on'], ...spot(ROOM1, 'P', me - 1), rot: "don't rotate", give: both('P', me - 1), code: `
when green flag clicked
go to [back] layer
forever
  if <<touching [Crate 1] ?> or <<touching [Crate 2] ?> or <touching [Crate 3] ?>>> then
    switch costume to [on]
  end
  if <not <<touching [Crate 1] ?> or <<touching [Crate 2] ?> or <touching [Crate 3] ?>>>> then
    switch costume to [off]
  end
end` })

export default {
  id: 'L1S24', title: 'Crate Keeper', idea: 'Grid logic: move first, test, and step back when the place is taken.',
  story: 'Two rooms, three crates, three pads. Push every crate onto a pad. You can push but never pull, so think before you move!', how: 'Arrow keys move one square. R starts the room again.',
  power: [['([direction] of [Robot])', 'reads a value that belongs to another sprite'], ['<<> or <>>', 'true when at least one side is true'], ['<<> and <>>', 'true only when both sides are true']],
  art: { Walls: { costumes: { room1: wallPic(ROOM1, '#7A6BC0', { style: 'rock' }), room2: wallPic(ROOM2, '#D0668F', { style: 'rock' }) } }, Pad: { costumes: { off: pad(false), on: pad(true) } } },
  backdrops: ['Warehouse Floor', 'Dungeon Floor', 'Party'],
  stage: { sounds: ['Win', 'Collect'], code: `
when green flag clicked
switch backdrop to [Warehouse Floor]
wait 0.5 seconds
wait until <<([costume #] of [Pad 1]) = 2> and <<([costume #] of [Pad 2]) = 2> and <([costume #] of [Pad 3]) = 2>>>
play sound [Collect] until done
switch backdrop to [Dungeon Floor]
wait 0.5 seconds
wait until <<([costume #] of [Pad 1]) = 2> and <<([costume #] of [Pad 2]) = 2> and <([costume #] of [Pad 3]) = 2>>>
play sound [Win] until done
switch backdrop to [Party]

when [r] key pressed
switch backdrop to (backdrop number)` },
  sprites: [
    { name: 'Walls', from: 'Walls', x: 0, y: 0, give: 'when backdrop switches to [Warehouse Floor]\nshow\nswitch costume to [room1]\n\nwhen backdrop switches to [Dungeon Floor]\nswitch costume to [room2]\n\nwhen backdrop switches to [Party]\nhide' },
    padSprite(1), padSprite(2), padSprite(3), crate(1, 2, 3), crate(2, 1, 3), crate(3, 1, 2),
    { name: 'Robot', from: 'Pixel Map', costumes: ['down-1', 'up-1', 'side-1'], ...spot(ROOM1, 'S'), size: 62, rot: 'left-right', give: both('S', 0, ''), code: arrow('right arrow', 90, 'side-1') + '\n' + arrow('left arrow', -90, 'side-1') + '\n' + arrow('up arrow', 0, 'up-1') + '\n' + arrow('down arrow', 180, 'down-1') + `

when backdrop switches to [Party]
go to x: 0 y: -60
switch costume to [down-1]
say [Both rooms done!] for 3 seconds` },
  ],
  steps: [
    { title: 'One square per press', do: 'The floor is made of squares of 40 steps. Give the robot four key scripts. Each one turns it, changes its costume and moves it 40 steps.', code: 'when [right arrow] key pressed\npoint in direction 90\nswitch costume to [side-1]\nmove 40 steps' },
    { title: 'Bump into walls', do: 'Move first, then ask. If the robot now touches the walls, take the step back with move -40. No one sees it happen.', code: 'if <touching [Walls] ?> then\n  move -40 steps\nend' },
    { title: 'Push a crate', do: 'Each crate waits for the robot. When they touch, the crate turns the way the robot faces and moves 40 steps.', code: 'if <touching [Robot] ?> then\n  point in direction ([direction] of [Robot])\n  move 40 steps\nend' },
    { title: 'Blocked crates', do: 'A crate that lands on a wall or on another crate must step back too. Then it waits until the robot has left.' },
    { title: 'Blocked robot', do: 'Give the crate a moment to move. If the robot still touches a crate, the way is blocked, so the robot steps back.', code: 'wait 0.1 seconds\nif <touching [Crate 1] ?> then\n  move -40 steps\nend' },
    { title: 'Pads that glow', do: 'A pad shows its on costume while any crate is on it, and its off costume when no crate is there.' },
    { title: 'Next room', do: 'On the stage, wait until all three pads show costume 2. Then switch the backdrop. Every sprite moves to its new place by itself.', code: 'wait until <<([costume #] of [Pad 1]) = 2> and <([costume #] of [Pad 2]) = 2>>' },
    { title: 'Start the room again', do: 'Stuck in a corner? When R is pressed, switch to the backdrop that is showing now. That sends everyone back to the start of the room.', code: 'when [r] key pressed\nswitch backdrop to (backdrop number)' },
  ],
  hints: ['Do the right arrow first and test it at every wall. Then duplicate the script three times and change the key, the direction and the costume.', 'Is the crate flying across the room? It must wait until it is not touching the robot before it can be pushed again.', 'Does the robot end up inside a crate? It checks too early. The crate needs the wait of 0.1 seconds to move away.', 'Two scripts can both move something back. Follow one push with your finger: who moves first, who asks, who steps back?'],
  extra: ['Draw a third room as a new costume of Walls and place the crates.', 'Count the pushes and show the best number.', 'Add ice squares: a crate on ice slides until something stops it.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'One key press moves the robot one square', test: [['wait', 0.3], ['key', 'right arrow', 0.1], ['wait', 0.2], ['is', 's("Robot").x === -140', 'The right arrow should move the robot 40 steps.'], ['key', 'down arrow', 0.1], ['wait', 0.2], ['is', 's("Robot").y === 80', 'The down arrow should move the robot 40 steps down.']] },
    { medal: 'bronze', step: 2, text: 'Walls stop the robot', test: [['wait', 0.3], ['key', 'up arrow', 0.1], ['wait', 0.2], ['key', 'left arrow', 0.1], ['wait', 0.2], ['is', 's("Robot").x === -180 && s("Robot").y === 120', 'The robot went into a wall.'], ['key', 'right arrow', 0.1], ['wait', 0.2], ['is', 's("Robot").x === -140', 'The robot should still walk on free squares.']] },
    { medal: 'silver', step: 3, text: 'The robot pushes a crate one square', test: [['wait', 0.3], ['put', 'Robot', -180, 40], ['key', 'right arrow', 0.1], ['wait', 0.3], ['is', 's("Crate 1").x === -100 || s("Crate 2").x === -100 || s("Crate 3").x === -100', 'The crate should move one square, 40 steps.'], ['is', 's("Robot").x === -140', 'The robot should follow into the free square.']] },
    { medal: 'silver', step: 5, text: 'A crate stops at walls and at other crates', test: [['wait', 0.3], ['put', 'Robot', -180, 40], ...walk('RRRRRRR'), ['is', 's("Crate 2").x === 60', 'The crate should stop in front of the wall.'], ['is', 's("Robot").x === 20', 'The robot should stay behind the blocked crate.']] },
    { medal: 'gold', step: 7, text: 'Three glowing pads open room 2', test: [['wait', 0.8], ['is', 'backdrop() === "Warehouse Floor"', 'The game should start in room 1.'], ...walk(WALK1), ['until', 'backdrop() === "Dungeon Floor"', 4, 'All three crates are on pads, but room 2 did not open.']] },
    { medal: 'gold', step: 8, text: 'R restarts the room, and room 2 can be won', test: [['wait', 0.8], ...walk(WALK1), ['until', 'backdrop() === "Dungeon Floor"', 4, 'Room 2 did not open.'], ['wait', 0.6], ...walk('RRRDDDD'), ['key', 'r', 0.1], ['wait', 0.4], ['is', 's("Robot").x === -60 && s("Robot").y === 120', 'R should send the robot back to the start of room 2.'], ...walk(WALK2), ['until', 'backdrop() === "Party"', 5, 'Room 2 is solved, but the party did not start.']] },
  ],
  play: [['wait', 0.6], ...walk('RDDDDRUURR'), ['shot'], ...walk('RURRLDDDD'), ['until', 'backdrop() === "Dungeon Floor"', 4, 'opens room 2'], ['wait', 0.6], ...walk('RRRDDDDRRLDLDLLU'), ['shot'], ...walk('LLLLUURDLDRURRRDRDRUUUULUR'), ['until', 'backdrop() === "Party"', 5, 'wins'], ['wait', 0.4], ['shot'], ['flag'], ['wait', 0.4], ['is', 'backdrop() === "Warehouse Floor" && s("Robot").x === -180 && s("Walls").visible', 'plays again cleanly']],
}
