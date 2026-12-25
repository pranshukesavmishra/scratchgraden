import { C, lite, dark, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { put } from './kit.mjs'
const crate = (c, n) => pic(46, 40, (p) => p.rect(2, 2, 42, 36, 4, [lite(c, 0.3), dark(c, 0.08)], C.ink, 2.6).path('M8 8L38 32M38 8L8 32', null, dark(c, 0.25), 3).circ(23, 20, 11, '#FFFFFF', C.ink, 2).text(String(n), 23, 27, 19, C.ink))
const rail = pic(480, 26, (p) => { p.rect(0, 3, 480, 16, 3, ['#FFD866', '#E09A1A'], C.ink, 2.6); for (let i = 0; i < 24; i++) p.path(`M${i * 20} 18L${i * 20 + 10} 4L${i * 20 + 20} 18`, null, '#A86410', 2) })
const base = pic(74, 14, (p) => p.rect(1, 1, 72, 12, 4, ['#8D92AE', '#4F557C'], C.ink, 2.4))
const sign = (t, c) => pic(170, 34, (p) => p.rect(2, 2, 166, 30, 10, [lite(c, 0.25), dark(c, 0.1)], C.ink, 2.4).text(t, 85, 24, 16, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }))
const claw = (n) => pic(60, 330, (p) => { p.line(30, 0, 30, 130, C.ink, 5); put(p, things['Crane Hook'].costumes[n], 30, 322) }, 30, 322)
// name, start x, color, place in the tower (0 is the bottom), number on the board, place in the boat
const CRATES = [['Gold', -110, C.gold, 0, 5, 175, 8], ['Red', -210, '#FB4D5E', 1, 4, 125, 8], ['Green', -60, '#34D399', 2, 3, 175, -28], ['Blue', -160, '#38BDF8', 3, 2, 125, -28]]
const FLOOR = -112, TOWER = 10, UP = 80, height = (k) => FLOOR + k * 36
const carry = ([name, x, , k]) => `glide 0.6 secs to x: ${x} y: ${UP}
glide 0.6 secs to x: ${x} y: ${FLOOR + 12}
switch costume to [closed]
start sound [Clang]
glide 0.6 secs to x: ${x} y: ${UP}
glide 0.8 secs to x: ${TOWER} y: ${UP}
glide 0.6 secs to x: ${TOWER} y: ${height(k) + 12}
switch costume to [open]`
const box = ([name, x, c, k, turn, bx, by]) => ({ name: `${name} Crate`, from: `${name} Crate`, x, y: FLOOR, sounds: ['Low Boing'], code: `
when green flag clicked
show
go to x: ${x} y: ${FLOOR}
forever
  if <<touching [Hook] ?> and <([costume #] of [Hook]) = 2>> then
    if <<([costume #] of [Board]) = 1> or <([costume #] of [Board]) = ${turn}>> then
      go to [Hook]
      change y by -12
    end
  end
end

when I receive [let go]
if <<touching [Hook] ?> and <([costume #] of [Board]) = ${turn}>> then
  if <(x position) > 90> then
    glide 0.3 secs to x: ${bx} y: ${by}
    broadcast [loaded]
  else
    glide 0.3 secs to x: ${TOWER} y: ${height(k)}
  end
  start sound [Low Boing]
end

when I receive [sail]
glide 4 secs to x: ${bx + 180} y: ${by}
hide` })
const drive = (key, axis, by) => `
when [${key} arrow] key pressed
if <([costume #] of [Board]) > 1> then
  change ${axis} by ${by}
end`
const at = (n, x, y, d = 3) => `Math.abs(s('${n} Crate').x - ${x}) < ${d} && Math.abs(s('${n} Crate').y - ${y}) < ${d}`
const done = ['until', 's("Board").number === 2', 28, 'After the tower the board should ask for the first crate.']
const load = (n, x, y) => [['bot', `(() => { window.f = (window.f ?? 0) + 1; if (window.f % 3) return []; const h = s('Hook'), c = s('${n} Crate'); if (h.number === 1) { if (Math.abs(h.x - c.x) > 5) return [h.y < 70 ? 'up arrow' : h.x > c.x ? 'left arrow' : 'right arrow']; return [h.y > c.y + 15 ? 'down arrow' : 'space'] } return [h.x > 135 ? 'space' : h.y < 70 ? 'up arrow' : 'right arrow'] })()`, 14, at(n, x, y)], ['wait', 0.3]]
const LOAD = [['Blue', 125, -28], ['Green', 175, -28], ['Red', 125, 8], ['Gold', 175, 8]]
export default {
  id: 'L1S14', title: 'Crane Master', idea: 'x says where, y says how high. A tower grows by the same number each time.',
  story: 'Four crates stand on the dock, and the crane has no driver. First program it to build a tower. Then take the keys yourself and load the boat!', how: 'The flag starts the crane program. Then the arrow keys move the hook, and space opens and closes it.',
  power: [['if <touching [Hook] ?> then', 'the crate hangs on the hook'], ['([costume #] of [Hook])', '1 is open, 2 is closed'], ['broadcast [let go]', 'tells the crates that the hook opened']],
  backdrops: ['Dock Yard'],
  art: { ...Object.fromEntries(CRATES.map(([n, , c, k]) => [`${n} Crate`, { costumes: { crate: crate(c, k + 1) } }])), Rail: { costumes: { rail } }, Base: { costumes: { base } }, Hook: { costumes: { open: claw('open'), closed: claw('closed') } }, Board: { costumes: { tower: sign('BUILD 1 2 3 4', '#8B72FF'), 'load four': sign('LOAD NUMBER 4', '#38BDF8'), 'load three': sign('LOAD NUMBER 3', '#22A86B'), 'load two': sign('LOAD NUMBER 2', '#FB4D5E'), 'load one': sign('LOAD NUMBER 1', '#E09A1A'), done: sign('SHIP AHOY!', '#FF6AC6') } } },
  sprites: [
    { name: 'Boat', from: 'Boat', x: 150, y: -66, size: 160, sounds: ['Boing', 'Triumph'], code: `
when green flag clicked
go to x: 150 y: -66
show

when I receive [sail]
start sound [Triumph]
glide 4 secs to x: 330 y: -66
hide` },
    { name: 'Base', from: 'Base', x: TOWER, y: -137 },
    ...CRATES.map(box),
    { name: 'Hook', from: 'Hook', costume: 'open', x: 60, y: UP, sounds: ['Clang', 'Pop'], code: `
when green flag clicked
switch costume to [open]
go to x: 60 y: ${UP}
${CRATES.map(carry).join('\n')}
glide 0.6 secs to x: 60 y: ${UP}
say [Your turn!] for 1 seconds
broadcast [your turn]
${drive('left', 'x', -10)}
${drive('right', 'x', 10)}
${drive('up', 'y', 10)}
${drive('down', 'y', -10)}

when [space] key pressed
if <([costume #] of [Board]) > 1> then
  next costume
  start sound [Clang]
  if <(costume number) = 1> then
    broadcast [let go]
  end
end` },
    { name: 'Rail', from: 'Rail', x: 0, y: 128 },
    { name: 'Board', from: 'Board', costume: 'tower', x: 0, y: 160, sounds: ['Collect'], code: `
when green flag clicked
switch costume to [tower]

when I receive [your turn]
switch costume to [load four]

when I receive [loaded]
start sound [Collect]
next costume
if <(costume number) = 6> then
  wait 0.6 seconds
  broadcast [sail]
end` },
  ],
  steps: [
    { title: 'Read the numbers', do: 'The crates stand at x -210, -160, -110 and -60, all at y -112. The hook holds a crate 12 steps lower than itself. So it grips at y -100.' },
    { title: 'Hang on!', do: 'A crate asks for ever: do I touch the hook, and is it closed? Then go to the hook and 12 steps down.', code: 'if <<touching [Hook] ?> and <([costume #] of [Hook]) = 2>> then\n  go to [Hook]\n  change y by -12\nend' },
    { title: 'The first trip', do: 'Hook above crate 1, down, close, up, over to x 10, down, open. Always go up to y 80 first, or you knock over the tower.' },
    { title: 'The tower grows', do: 'Each crate is 36 high. So the crates end at y -112, -76, -40 and -4. The hook is always 12 higher.', code: 'glide 0.6 secs to x: 10 y: -64\nswitch costume to [open]' },
    { title: 'Drive it yourself', do: 'When the tower is done, the board changes. From then on the arrow keys move the hook by 10 and space opens or closes it.' },
    { title: 'Let go', do: 'The hook opens and sends let go. A crate over the boat drops to its place there. Anywhere else it swings back to the tower.' },
    { title: 'Top crate first', do: 'The board shows whose turn it is: number 4, 3, 2, 1. Only this crate hangs on. After the last one the boat sails away with all of them.' },
  ],
  hints: ['A crate stays behind? The hook must be closed before it goes up.', 'Next crate, same x at the tower, but y is 36 more.', 'Loading: go straight up first, then to the right until you are over the boat.', 'All crates move at once? Each one must check that it touches the hook.'],
  extra: ['Build the tower in the opposite order. Which numbers change?', 'Build two small towers with two crates each.', 'Add a fifth crate. How high is its y?'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The hook carries crate 1 to the tower', test: [['wait', 0.3], ['is', at('Gold', -110, -112), 'Crate 1 should start at x -110, y -112.'], ['until', 's("Gold Crate").y > 40', 4, 'The hook should lift crate 1.'], ['until', at('Gold', 10, -112), 4, 'Crate 1 should end at x 10, y -112.']] },
    { medal: 'silver', step: 4, text: 'A tower of four in the right order', test: [['wait', 0.3], done, ['is', [0, 1, 2, 3].map((k) => at(CRATES[k][0], 10, height(k))).join(' && '), 'The crates 1, 2, 3, 4 should stand on each other at x 10.']] },
    { medal: 'silver', step: 5, text: 'Keys work only after the program', test: [['wait', 0.2], ['key', 'space', 0.05], ['wait', 0.1], ['is', 's("Hook").costume === "open"', 'During the program space should do nothing.'], done, ['is', '(window.x = s("Hook").x, true)', 'The hook should be there.'], ['key', 'right arrow', 0.05], ['wait', 0.1], ['key', 'space', 0.05], ['wait', 0.1], ['is', 's("Hook").x === window.x + 10 && s("Hook").costume === "closed"', 'Now right should move the hook by 10 and space should close it.']] },
    { medal: 'gold', step: 6, text: 'Crate 4 gets to the boat by hand', test: [['wait', 0.2], done, ...load(...LOAD[0]), ['is', at('Blue', 125, -28) + ' && s("Board").number === 3', 'Crate 4 should stand in the boat and the board should ask for number 3.']] },
    { medal: 'gold', step: 7, text: 'All four are loaded and the boat sails', test: [['wait', 0.2], done, ...LOAD.flatMap((q) => load(...q)), ['is', 's("Board").number === 6', 'After four crates the board should say SHIP AHOY.'], ['until', '!s("Boat").visible && !s("Gold Crate").visible', 7, 'The boat should sail away with all crates.']] },
  ],
  play: [['wait', 15.4], ['shot'], done, ...load(...LOAD[0]), ['bot', `(() => { window.f = (window.f ?? 0) + 1; if (window.f % 3) return []; const h = s('Hook'), c = s('Green Crate'); if (h.number === 1) { if (Math.abs(h.x - c.x) > 5) return [h.y < 70 ? 'up arrow' : 'left arrow']; return [h.y > c.y + 15 ? 'down arrow' : 'space'] } return [h.y < 70 ? 'up arrow' : 'right arrow'] })()`, 10, 's("Hook").number === 2 && s("Hook").x > 60'], ['shot'], ...load(...LOAD[1]), ...load(...LOAD[2]), ...load(...LOAD[3]), ['wait', 1.2], ['shot'], ['until', '!s("Boat").visible', 6, 'gone'], ['flag'], ['wait', 0.4], ['is', at('Blue', -160, -112) + ' && s("Boat").visible && s("Board").number === 1', 'flag'], ['shot']],
}
