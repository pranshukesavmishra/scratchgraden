import { C, lite, pic, star } from '../../art/draw.mjs'
const hotel = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#141A4A', '#3E2C74']); for (let i = 0; i < 70; i++) p.circ((i * 197 + 31) % 480, (i * 83) % 200, 0.6 + (i % 5) * 0.25, 'rgba(255,255,255,0.6)')
  p.circ(434, 44, 22, '#FFE9A8').circ(443, 38, 19, '#1D2050'); for (const [x, w, h] of [[-10, 50, 130], [300, 44, 90], [440, 50, 150]]) p.rect(x, 330 - h, w, h, 0, '#231E56')
  p.rect(18, 26, 284, 306, 10, ['#B4637A', '#7A3558'], C.ink, 3).path('M8 34H312L296 12H24Z', ['#8B72FF', '#5B45B0'], C.ink, 3)
  for (let y = 0; y < 3; y++) p.rect(26, 122 + y * 88, 268, 6, 2, 'rgba(0,0,0,0.22)')
  p.rect(136, 304, 48, 28, 4, '#3A1D33', C.ink, 2).rect(0, 330, 480, 30, 0, '#1A1745').rect(318, 78, 154, 214, 16, 'rgba(12,8,40,0.65)', '#FFC83D', 2.5).text('PUZZLE', 356, 108, 14, '#CFC4FF').text('MOVES', 354, 178, 14, '#CFC4FF').text('H  HINT', 395, 250, 15, '#FFFFFF').text('R  AGAIN', 395, 276, 15, '#FFFFFF')
})
const pane = (on) => pic(74, 78, (p) => { if (on) p.circ(37, 39, 37, ['rgba(255,220,110,0.7)', 'rgba(255,220,110,0)', 'glow']); p.rect(9, 7, 56, 64, 9, on ? ['#FFF3B8', '#FFC23D'] : ['#39407A', '#23285A'], C.ink, 3.4).path('M37 8V70M10 39H64', null, on ? '#B46A12' : '#151943', 4); if (on) p.path('M12 9Q26 20 14 36ZM62 9Q48 20 60 36Z', '#FF7A8A') })
const num = (t, c = '#FFFFFF', w = 60) => pic(w, 44, (p) => p.text(t, w / 2, 36, 38, c, { stroke: C.ink, sw: 2 }))
const PRESS = [[1, 9], [2, 4, 9], [1, 3, 5, 6, 8]], LAMPS = [1, 2, 3, 4, 5, 6, 7, 8, 9], WORD = ['one', 'two', 'three']
const near = (a, b) => { const [x, y, u, v] = [(a - 1) % 3, Math.floor((a - 1) / 3), (b - 1) % 3, Math.floor((b - 1) / 3)]; return Math.abs(x - u) + Math.abs(y - v) <= 1 }
const lit = (k, set) => set.filter((q) => near(q, k)).length % 2 === 0, X = (k) => -166 + ((k - 1) % 3) * 86, Y = (k) => 100 - Math.floor((k - 1) / 3) * 88
const lamp = (k) => ({ name: `Window ${k}`, from: 'Window', costume: lit(k, PRESS[0]) ? 'on' : 'off', x: X(k), y: Y(k), rot: "don't rotate", sounds: ['Pop'], give: `
${PRESS.map((set, i) => `when I receive [puzzle ${WORD[i]}]
switch costume to [${lit(k, set) ? 'on' : 'off'}]
point in direction ${set.includes(k) ? 180 : 90}`).join('\n\n')}`, code: `
when this sprite clicked
start sound [Pop]
point in direction (270 - (direction))
broadcast [flip ${k}]

${LAMPS.filter((q) => near(q, k)).map((q) => `when I receive [flip ${q}]\nnext costume`).join('\n\n')}` })
const all = (l, f) => (l.length === 1 ? f(l[0]) : `<${f(l[0])} and ${all(l.slice(1), f)}>`)
const click = (k) => [['click', `Window ${k}`], ['wait', 0.15]], state = '[1,2,3,4,5,6,7,8,9].map((k) => s("Window " + k).number - 1).join("")', start = (i) => LAMPS.map((k) => (lit(k, PRESS[i]) ? 1 : 0)).join('')
const solve = (i) => [...PRESS[i].flatMap(click), ['until', `s('Puzzle').number === ${i + 2}`, 5, `When all windows are lit, puzzle ${i + 1} should be solved.`], ['wait', 0.4]]
export default {
  id: 'L1S12', title: 'Lights Out', idea: 'One click, many receivers: each window listens to its own click and to its neighbors.',
  story: 'The old hotel has strange wires. If you switch one window, its neighbors switch too. Can you make all nine windows shine at the same time?', how: 'Click a window. It flips itself and the windows left, right, above and below. H shows a good window, R starts the puzzle again.',
  power: [['broadcast [flip 5]', 'tells all windows which one was clicked'], ['if ... then', 'checks if all windows are lit'], ['([direction] of [Window 1])', 'a secret mark: this window still has to be clicked']],
  scenes: { 'Night Hotel': hotel }, backdrops: ['Night Hotel'],
  art: { Window: { costumes: { off: pane(0), on: pane(1) } }, Puzzle: { costumes: { one: num('1', '#5DE2E7'), two: num('2', '#5DE2E7'), three: num('3', '#5DE2E7'), all: num('ALL', '#FFC83D', 90) } }, Moves: { costumes: Object.fromEntries(Array.from({ length: 21 }, (_, i) => ['moves ' + i, num(i === 20 ? '20+' : String(i), '#FFFFFF', 90)])) }, Hand: { costumes: { hand: pic(80, 84, (p) => p.rect(3, 3, 74, 78, 14, null, '#34D399', 6)) } }, Spark: { costumes: { spark: pic(60, 60, (p) => p.poly(star(30, 30, 27), [lite(C.gold, 0.6), C.gold], C.ink, 2.5)) } } },
  sprites: [
    ...LAMPS.map(lamp),
    { name: 'Puzzle', from: 'Puzzle', costume: 'one', x: 196, y: 82, sounds: ['Collect', 'Win'], code: `
when green flag clicked
switch costume to [one]
broadcast [puzzle one]

when [r] key pressed
broadcast [load]

when I receive [load]
if <(costume number) = 1> then
  broadcast [puzzle one]
end
if <(costume number) = 2> then
  broadcast [puzzle two]
end
if <(costume number) = 3> then
  broadcast [puzzle three]
end

when green flag clicked
wait 0.5 seconds
forever
  if ${all(LAMPS, (k) => `<([costume #] of [Window ${k}]) = 2>`)} then
    broadcast [solved]
    start sound [Collect]
    wait 1.6 seconds
    if <(costume number) = 3> then
      start sound [Win]
    end
    if <(costume number) < 4> then
      next costume
      broadcast [load]
      wait 0.3 seconds
    end
  end
end` },
    { name: 'Moves', from: 'Moves', costume: 'moves 0', x: 196, y: 12, code: `
${WORD.map((w) => `when I receive [puzzle ${w}]\nswitch costume to [moves 0]`).join('\n\n')}

${LAMPS.map((k) => `when I receive [flip ${k}]\nnext costume`).join('\n\n')}` },
    { name: 'Hand', from: 'Hand', x: 0, y: 0, visible: false, sounds: ['Fairydust'], code: `
when green flag clicked
hide

when [h] key pressed
${LAMPS.map((k) => `if <([direction] of [Window ${k}]) = 180> then\n  go to [Window ${k}]\nend`).join('\n')}
start sound [Fairydust]
repeat 3
  show
  wait 0.25 seconds
  hide
  wait 0.15 seconds
end` },
    { name: 'Spark', from: 'Spark', visible: false, x: -80, y: 12, rot: 'all around', give: `
when green flag clicked
hide

when I receive [solved]
go to x: -80 y: 12
set size to 20 %
show
repeat 20
  change size by 20
  turn right 9 degrees
  change [ghost] effect by 5
end
hide
clear graphic effects` },
  ],
  steps: [
    { title: 'Nine windows', do: 'Nine windows stand in 3 rows, each with the costumes off and on. The three puzzles are already in them. Puzzle only has to send puzzle one after the flag.' },
    { title: 'A click calls', do: 'A clicked window does not change itself. It only sends its message, like flip 5. That is all!', code: 'when this sprite clicked\nbroadcast [flip 5]' },
    { title: 'Who listens?', do: 'Each window listens to its own message and to those of its neighbors. Then it takes the next costume. A corner has 3 messages, an edge 4, the middle 5.' },
    { title: 'All lit?', do: 'Puzzle looks again and again: is the costume number of window 1 equal to 2, and of window 2, and so on, up to 9?' },
    { title: 'Three puzzles', do: 'Solved? Wait, take the next costume and load the next puzzle. R loads the same puzzle again.' },
    { title: 'Count the moves', do: 'Moves has the costumes 0 to 20. Each flip message means one more. A new puzzle sets it back to 0.' },
    { title: 'The secret mark', do: 'Direction 180 means: click me! 90 means: leave me. A click changes one into the other. H goes to a window with 180.', code: 'point in direction (270 - (direction))' },
  ],
  hints: ['Clicking the same window twice changes nothing.', 'The order of your clicks does not matter. Only which windows you click.', 'Puzzle 1 needs 2 clicks, puzzle 2 needs 3, puzzle 3 needs 5.', 'One window does not flip? Check its messages: it must listen to all of its neighbors.'],
  extra: ['Make puzzle 4: start with all windows lit and click some of them. That is your new start.', 'Give each row its own click sound.', 'Say how good you were: perfect with the fewest moves.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The middle window flips five', test: [['wait', 0.5], ['is', `${state} === '${start(0)}'`, 'After the flag puzzle 1 should be there.'], ...click(5), ['is', `${state} === '${LAMPS.map((k) => (lit(k, PRESS[0]) !== near(5, k) ? 1 : 0)).join('')}'`, 'A click on the middle should flip it and the four windows next to it.']] },
    { medal: 'silver', step: 3, text: 'A corner flips three, twice changes nothing', test: [['wait', 0.5], ...click(3), ['is', `${state} === '${LAMPS.map((k) => (lit(k, PRESS[0]) !== near(3, k) ? 1 : 0)).join('')}'`, 'The corner should flip itself and its two neighbors.'], ...click(3), ['is', `${state} === '${start(0)}'`, 'After a second click all should be as before.'], ['is', 's("Moves").number === 3', 'Two clicks are two moves.']] },
    { medal: 'silver', step: 5, text: 'Puzzle 1 is solved, puzzle 2 comes', test: [['wait', 0.5], ...solve(0), ['is', `${state} === '${start(1)}' && s('Moves').number === 1`, 'Puzzle 2 should start with 0 moves.'], ...click(1), ['key', 'r', 0.05], ['wait', 0.2], ['is', `${state} === '${start(1)}'`, 'R should start puzzle 2 again.']] },
    { medal: 'gold', step: 7, text: 'Hints alone can solve puzzle 1', test: [['wait', 0.5], ...[1, 2].flatMap(() => [['key', 'h', 0.05], ['until', 's("Hand").visible', 1, 'H should show a frame around a window.'], ['wait', 0.1], ['bot', '(() => { const h = s("Hand"); window.f = (window.f ?? 0) + 1; return { keys: [], mouse: [h.x, h.y, window.f % 8 === 4] } })()', 0.26], ['wait', 1]]), ['until', 's("Puzzle").number === 2', 4, 'Clicking the shown windows should solve the puzzle.']] },
    { medal: 'gold', step: 5, text: 'All three puzzles can be solved', test: [['wait', 0.5], ...solve(0), ...solve(1), ...solve(2), ['is', 's("Puzzle").costume === "all"', 'After puzzle 3 the panel should say ALL.']] },
  ],
  play: [['wait', 0.5], ...click(5), ['shot'], ...click(5), ['key', 'h', 0.05], ['wait', 0.15], ['shot'], ['wait', 1], ...click(1), ...click(9), ['wait', 0.25], ['shot'], ['until', 's("Puzzle").number === 2', 5, '2'], ['wait', 0.4], ...solve(1), ...solve(2), ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.5], ['is', `s('Puzzle').number === 1 && ${state} === '${start(0)}'`, 'flag']],
}
