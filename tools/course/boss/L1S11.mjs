import { C, lite, dark, pic, star } from '../../art/draw.mjs'
import { wallPic } from '../../art/scenes.mjs'
// all three rooms were found and solved by a program: WAY holds the shortest answers
const ROOMS = ['############\n#....##....#\n#....##....#\n#....##.#..#\n##...##....#\n#....###...#\n###.###.##.#\n#....##....#\n############', '############\n##...##...##\n#....###...#\n##...##...##\n#...###....#\n#....##....#\n##...##....#\n#..#.##....#\n############', '############\n#....##....#\n##...##....#\n#....##....#\n#....##....#\n#....##....#\n#....##....#\n#....##..#.#\n############'].map((r) => r.split('\n'))
const FREE = ROOMS[0].map((l, y) => (y === 0 || y === 8 ? l : '#..........#')), WAY = ['RRULLUUUUUR', 'RULRRDLUULUURUU', 'UUUURUULDDDDDDRRUUUUUR'], KEYS = { U: 'up arrow', D: 'down arrow', L: 'left arrow', R: 'right arrow' }
const floor = pic(480, 360, (p) => { p.rect(0, 0, 240, 360, 0, ['#E6DBFF', '#CDBBFA']).rect(240, 0, 240, 360, 0, ['#FFE0EF', '#FBC1DB']); for (let y = 0; y < 9; y++) for (let x = 0; x < 12; x++) if ((x + y) % 2) p.rect(x * 40, y * 40, 40, 40, 0, 'rgba(255,255,255,0.28)') })
const pad = (c, on) => pic(38, 38, (p) => { if (on) p.circ(19, 19, 18.5, 'rgba(255,220,90,0.6)'); p.rect(4, 4, 30, 30, 9, on ? [lite(C.gold, 0.5), C.gold] : 'rgba(255,255,255,0.7)', c, 3.4).poly(star(19, 19, 8), on ? '#FFFFFF' : c) })
const sign = (t, c) => pic(150, 34, (p) => p.rect(2, 2, 146, 30, 10, [lite(c, 0.25), dark(c, 0.1)], C.ink, 2.4).text(t, 75, 24, 17, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }))
const move = (key, look, axis, by, turn) => `
when [${key} arrow] key pressed
switch costume to [${look}]${turn ? `\npoint in direction ${turn}` : ''}
change ${axis} by ${by}
if <touching [Walls] ?> then
  change ${axis} by ${-by}
  start sound [Low Boing]
end`
const twin = (name, x, m, color) => ({ name, from: 'Pixel Map', costume: 'side-1', x, y: -120, size: 58, dir: 90 * m, rot: 'left-right', sounds: ['Low Boing'], code: `
when green flag clicked
set rotation style [left-right]${color ? `\nset [color] effect to ${color}` : ''}
go to x: ${x} y: -120

when I receive [start again]
go to x: ${x} y: -120
${move('right', 'side-1', 'x', 40 * m, 90 * m)}
${move('left', 'side-2', 'x', -40 * m, -90 * m)}
${move('up', 'up-1', 'y', 40)}
${move('down', 'down-1', 'y', -40)}

when I receive [party]
glide 1 secs to x: ${-40 * m} y: 0
switch costume to [down-1]
repeat 6
  change y by 15
  wait 0.1 seconds
  change y by -15
  wait 0.1 seconds
end` })
const padSprite = (name, x, y, who) => ({ name, from: name, costume: 'off', x, y, sounds: ['Collect'], code: `
when green flag clicked
forever
  if <touching [${who}] ?> then
    switch costume to [on]
  else
    switch costume to [off]
  end
end` })
const walk = (s) => [...s].flatMap((c) => [['key', KEYS[c], 0.05], ['wait', 0.12]])
const solve = (n) => [...walk(WAY[n - 1]), ['until', `s('Walls').number === ${n + 1}`, 4, `With both twins on their pads room ${n + 1} should come.`], ['wait', 0.3]]
export default {
  id: 'L1S11', title: 'Mirror Twins', idea: 'One key moves two robots. A wall that stops only one of them is your best tool.',
  story: 'Two robots live on two sides of a mirror. One goes right, the other goes left. Only if both stand on their stars at the same time does the next room open.', how: 'Arrow keys move both twins. R starts the room again.',
  power: [['if <touching [Walls] ?> then', 'a wall takes the step back'], ['broadcast [start again]', 'sends both twins to the start'], ['([costume #] of [Star Left])', 'is this star lit? 1 no, 2 yes']],
  scenes: { 'Mirror Floor': floor }, backdrops: ['Mirror Floor'],
  art: { Walls: { costumes: Object.fromEntries([...ROOMS, FREE].map((r, i) => ['room-' + (i + 1), wallPic(r, ['#7C5CE0', '#C2478E', '#2F8FC2', '#2FA56B'][i])])) }, 'Star Left': { costumes: { off: pad('#7C5CE0'), on: pad('#7C5CE0', 1) } }, 'Star Right': { costumes: { off: pad('#E0458E'), on: pad('#E0458E', 1) } }, Sign: { costumes: { one: sign('ROOM 1', '#8B72FF'), two: sign('ROOM 2', '#E0458E'), three: sign('ROOM 3', '#2F8FC2'), four: sign('TOGETHER!', '#22A86B') } } },
  sprites: [
    { name: 'Walls', from: 'Walls', costume: 'room-1', x: 0, y: 0, code: `
when green flag clicked
switch costume to [room-1]

when I receive [next room]
next costume` },
    padSprite('Star Left', -60, 120, 'Violet'), padSprite('Star Right', 140, 80, 'Pink'),
    twin('Violet', -180, 1, 0), twin('Pink', 180, -1, 40),
    { name: 'Sign', from: 'Sign', costume: 'one', x: 0, y: 162, size: 90, sounds: ['Collect', 'Win'], code: `
when green flag clicked
switch costume to [one]
broadcast [start again]
forever
  if <<([costume #] of [Star Left]) = 2> and <([costume #] of [Star Right]) = 2>> then
    wait 0.3 seconds
    if <<([costume #] of [Star Left]) = 2> and <([costume #] of [Star Right]) = 2>> then
      broadcast [next room]
      next costume
      if <(costume number) = 4> then
        start sound [Win]
        broadcast [party]
        wait 3 seconds
      else
        start sound [Collect]
        broadcast [start again]
        wait 0.2 seconds
      end
    end
  end
end

when [r] key pressed
if <(costume number) < 4> then
  broadcast [start again]
end` },
  ],
  steps: [
    { title: 'Violet moves', do: 'Each arrow key gives Violet a picture and one step of 40. That is exactly one floor tile. Left and right also turn the robot.' },
    { title: 'The wall says no', do: 'After the step: does Violet touch the walls? Then take the step back, and nobody sees that it was ever there.', code: 'change x by 40\nif <touching [Walls] ?> then\n  change x by -40\nend' },
    { title: 'The twin in the mirror', do: 'Copy Violet and call the copy Pink. Now change the signs: when Violet goes 40 to the right, Pink goes -40. Up and down stay the same.' },
    { title: 'Two stars', do: 'Each star looks for its own robot, for ever. On top: costume on. Not on top: costume off.' },
    { title: 'Both at the same time', do: 'The sign checks both stars. Both on? Wait a moment and check again, so that nobody can just run across.', code: '<<([costume #] of [Star Left]) = 2> and <([costume #] of [Star Right]) = 2>>' },
    { title: 'Next room', do: 'Send next room: the walls take their next costume. Then start again puts both twins back to their first tile.' },
    { title: 'R and the party', do: 'R sends start again too. After room 3 the wall in the middle is gone, the twins meet and jump.' },
  ],
  hints: ['Stuck in room 1? Let Pink wait at a wall while Violet walks on.', 'Room 3 needs 22 steps. Look for the one block that can hold only one twin.', 'The robots must be smaller than a tile, or they touch the walls next to them.', 'Pink walks through walls? Its step back needs the opposite sign too.'],
  extra: ['Draw a room 4 with the wall costume and solve it.', 'Add a third twin that moves up when the others move down.', 'Count the steps for each room with costumes.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'One key moves both, like in a mirror', test: [['wait', 0.4], ['key', 'right arrow', 0.05], ['wait', 0.1], ['is', 'Math.abs(s("Violet").x + 140) < 1 && Math.abs(s("Pink").x - 140) < 1', 'Right should move Violet to x -140 and Pink to x 140.'], ['key', 'left arrow', 0.05], ['wait', 0.1], ['is', 'Math.abs(s("Violet").x + 180) < 1 && Math.abs(s("Pink").x - 180) < 1', 'Left should bring both back.']] },
    { medal: 'silver', step: 2, text: 'A wall stops only the twin that hits it', test: [['wait', 0.4], ['key', 'right arrow', 0.05], ['wait', 0.1], ['key', 'right arrow', 0.05], ['wait', 0.1], ['key', 'up arrow', 0.05], ['wait', 0.1], ['is', 'Math.abs(s("Violet").y + 80) < 1 && Math.abs(s("Pink").y + 120) < 1', 'Violet can go up here, but a wall should stop Pink.']] },
    { medal: 'silver', step: 6, text: 'Room 1 can be solved, then room 2 comes', test: [['wait', 0.4], ['is', 's("Walls").number === 1', 'The game should start with room 1.'], ...solve(1), ['is', 'Math.abs(s("Violet").x + 180) < 1 && Math.abs(s("Violet").y + 120) < 1 && Math.abs(s("Pink").x - 180) < 1', 'In room 2 both should stand at the start.']] },
    { medal: 'silver', step: 7, text: 'R puts both back to the start', test: [['wait', 0.4], ...walk('RRULL'), ['is', 's("Violet").y > -100', 'The twins should be on their way.'], ['key', 'r', 0.05], ['wait', 0.2], ['is', 'Math.abs(s("Violet").x + 180) < 1 && Math.abs(s("Violet").y + 120) < 1 && Math.abs(s("Pink").x - 180) < 1 && Math.abs(s("Pink").y + 120) < 1', 'After R both should be at the start.']] },
    { medal: 'gold', step: 7, text: 'All three rooms, then the twins meet', test: [['wait', 0.4], ...solve(1), ...solve(2), ...solve(3), ['wait', 1.4], ['is', 's("Sign").number === 4 && Math.abs(s("Violet").x + 40) < 2 && Math.abs(s("Pink").x - 40) < 2', 'After room 3 the wall in the middle should be gone and both should meet.']] },
  ],
  play: [['wait', 0.4], ...walk('RRULLU'), ['shot'], ...walk(WAY[0].slice(6)), ['wait', 0.15], ['shot'], ['until', 's("Walls").number === 2', 3, 'room 2'], ['wait', 0.3], ...walk('RULRRDL'), ['shot'], ...walk(WAY[1].slice(7)), ['until', 's("Walls").number === 3', 3, 'room 3'], ['wait', 0.3], ...walk('UUUURUUL'), ['shot'], ...walk(WAY[2].slice(8)), ['until', 's("Walls").number === 4', 3, 'end'], ['wait', 1.5], ['shot'], ['flag'], ['wait', 0.5], ['is', 's("Walls").number === 1 && s("Sign").number === 1 && Math.abs(s("Violet").x + 180) < 1', 'flag']],
}
