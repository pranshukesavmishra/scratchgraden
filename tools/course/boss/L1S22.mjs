import { C, dark, lite, pic, rnd } from '../../art/draw.mjs'
import { button } from './kit6.mjs'
const town = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#A3DE97', '#7CC677']); const q = rnd(4); for (let i = 0; i < 60; i++) { const x = q() * 480, y = q() * 360; p.path(`M${x} ${y}l-3 -6M${x + 2} ${y}l3 -7`, null, 'rgba(30,100,40,0.3)', 1.8) }
  p.rect(166, 0, 148, 360, 0, '#E3DCF2').rect(0, 106, 480, 148, 0, '#E3DCF2').rect(180, 0, 120, 360, 0, '#5B5F7A').rect(0, 120, 480, 120, 0, '#5B5F7A')
  p.raw('<path d="M240 0V90M240 270V360M0 180H150M330 180H480" stroke="#FFE27A" stroke-width="4" stroke-dasharray="16 11"/>')
  for (let i = 0; i < 7; i++) p.rect(186 + i * 16, 100, 9, 16, 1, '#FFFFFF').rect(186 + i * 16, 244, 9, 16, 1, '#FFFFFF').rect(160, 126 + i * 16, 16, 9, 1, '#FFFFFF').rect(304, 126 + i * 16, 16, 9, 1, '#FFFFFF')
  p.rect(184, 90, 54, 5, 1, '#FFFFFF').rect(242, 265, 54, 5, 1, '#FFFFFF').rect(150, 184, 5, 54, 1, '#FFFFFF').rect(325, 122, 5, 54, 1, '#FFFFFF')
  const house = (x, y, w, h, c) => { p.rect(x + 5, y + 6, w, h, 6, 'rgba(20,40,30,0.25)').rect(x, y, w, h, 6, [lite(c, 0.25), c], C.ink, 2.6).line(x + 4, y + h / 2, x + w - 4, y + h / 2, C.ink, 2); for (let i = 1; i < 6; i++) p.line(x + (w * i) / 6, y + 3, x + (w * i) / 6, y + h - 3, 'rgba(0,0,0,0.13)', 2); p.rect(x + w * 0.7, y + 9, 12, 12, 2, '#8A5A4A', C.ink, 2) }
  house(18, 16, 80, 62, '#F07A6A'); house(384, 14, 80, 60, '#5AA8F0'); house(392, 280, 74, 64, '#A98BF0'); for (const [x, y] of [[130, 30], [122, 78], [350, 34], [358, 84], [350, 300], [372, 340]]) p.circ(x, y, 14, ['#5CC46A', '#2F8A48'], C.ink, 2.2).circ(x - 4, y - 5, 4, 'rgba(255,255,255,0.35)')
  p.rect(6, 262, 150, 92, 16, ['#2F2A66', '#1B1742'], '#8B72FF', 2.6)
})
const lamp = (k) => pic(30, 66, (p) => { p.rect(3, 3, 24, 60, 9, '#241F4A', '#FFFFFF', 2); [[C.red, 13], ['#FFD23F', 33], ['#3DDC84', 53]].forEach(([c, y], i) => { const on = i === k; if (on) p.circ(15, y, 14, [c, 'rgba(255,255,255,0)', 'glow']); p.circ(15, y, 7.4, on ? c : '#4A4478', on ? '#FFFFFF' : '#1B1638', 1.6) }) })
const man = (go) => pic(34, 44, (p) => { const c = go ? '#3DDC84' : C.red; p.rect(2, 2, 30, 40, 8, '#241F4A', '#FFFFFF', 2).circ(17, 11, 4, c); go ? p.path('M17 17L16 27M16 20L10 24M17 19L23 23M16 27L10 36M16 27L22 35', null, c, 3.4) : p.path('M17 17V28M17 19L12 26M17 19L22 26M17 28L14 37M17 28L20 37', null, c, 3.4) })
const box = (t, c) => pic(136, 26, (p) => p.rect(2, 2, 132, 22, 9, c, '#FFFFFF', 1.6).text(t, 68, 17.5, 12.5, '#FFFFFF'))
const PH = [['North, south: go', '#1F9D62'], ['Yellow', '#C98A00'], ['All red', '#C23048'], ['East, west: go', '#1F9D62'], ['Yellow', '#C98A00'], ['All red', '#C23048'], ['Walkers: go', '#2B7FD0']]
// one side of the town: axis, sign of the driving direction, lane, start, second place, first place, end
const SIDE = { North: ['y', -1, -30, 212, 158, 112, 212], South: ['y', 1, 30, 212, 158, 112, 212], West: ['x', 1, -30, 268, 158, 112, 268], East: ['x', -1, 30, 268, 158, 112, 268] }, DIR = { North: 180, South: 0, West: 90, East: -90 }
const Light = (side, x, y, a) => ({ name: `Light ${side}`, from: 'Lamp', costumes: ['red', 'yellow', 'green'], x, y, size: 78, code: `
when green flag clicked
switch costume to [red]
forever
  wait until <([costume #] of [Phase Box]) = ${a}>
  switch costume to [green]
  wait until <([costume #] of [Phase Box]) = ${a + 1}>
  switch costume to [yellow]
  wait until <([costume #] of [Phase Box]) = ${a + 2}>
  switch costume to [red]
end` })
const Car = (side, n, color) => {
  const [ax, sg, lane, s0, s2, s1, s9] = SIDE[side], other = `${side} Car ${3 - n}`, pos = (v) => ax === 'y' ? `x: ${lane} y: ${-sg * v}` : `x: ${-sg * v} y: ${lane}`, val = (v) => -sg * v
  const past = (v) => `<([${ax} position] of [${other}]) ${sg < 0 ? '<' : '>'} ${val(v)}>`, first = n === 1 ? s0 : -s9, xy = ax === 'y' ? [lane, val(n === 1 ? s2 : -s9)] : [val(n === 1 ? s2 : -s9), lane]
  return { name: `${side} Car ${n}`, from: 'Racer', costume: color, costumes: [color, ...['red', 'blue', 'gold', 'green'].filter((c) => c !== color)], x: xy[0], y: xy[1], dir: DIR[side], size: 64, visible: n === 1, sounds: ['Car Vroom'], code: `
when green flag clicked
point in direction ${DIR[side]}
go to ${pos(first)}
${n === 1 ? '' : `wait 0.5 seconds
wait until ${past(130)}
`}forever
  go to ${pos(s0)}
  show
  glide 1.2 secs to ${pos(s2)}
  wait until ${past(60)}
  glide 0.8 secs to ${pos(s1)}
  wait until <([costume #] of [Light ${side}]) = 3>
  glide 2 secs to ${pos(-s9)}
  hide
  next costume
  wait (2.4 / ([costume #] of [Rush Key])) seconds
  wait until ${past(130)}
end` }
}
const Walker = (name, from, costumes, a, b, size) => ({ name, from, costumes, x: a[0], y: a[1], size, code: `
when green flag clicked
go to x: ${a[0]} y: ${a[1]}
forever
  wait until <([costume #] of [Phase Box]) = 7>
  glide 3 secs to x: ${b[0]} y: ${b[1]}
  wait until <([costume #] of [Phase Box]) = 1>
  wait until <([costume #] of [Phase Box]) = 7>
  glide 3 secs to x: ${a[0]} y: ${a[1]}
  wait until <([costume #] of [Phase Box]) = 1>
end

when green flag clicked
forever
  next costume
  wait 0.2 seconds
end` })
const NS = ['North Car 1', 'North Car 2', 'South Car 1', 'South Car 2'], EW = ['West Car 1', 'West Car 2', 'East Car 1', 'East Car 2'], col = (n) => `s("Light ${n}").costume`
const watch = `(() => { window.f = (window.f || 0) + 1; const g = (n) => s('Light ' + n).costume !== 'red'; if ((g('North') || g('South')) && (g('West') || g('East'))) window.both = 1; if (s('Phase Box').number === 7 && ['North', 'South', 'West', 'East'].some(g)) window.both = 1; const N = ${JSON.stringify(NS)}.map((n) => s(n)).filter((c) => c.visible), E = ${JSON.stringify(EW)}.map((n) => s(n)).filter((c) => c.visible); if (N.some((a) => E.some((b) => Math.abs(a.x - b.x) < 24 && Math.abs(a.y - b.y) < 24))) window.crash = 1; const W = ['Slime', 'Pixel'].map((n) => s(n)); if ([...N, ...E].some((c) => W.some((w) => Math.hypot(c.x - w.x, c.y - w.y) < 20))) window.crash = 1; return [] })()`
const fresh = ['bot', '(window.f = 0, window.both = 0, window.crash = 0, window.bad = 0, window.n = 0, window.old = {}, [])', 0.05]
const count = `(() => { for (const n of ${JSON.stringify([...NS, ...EW])}) { const v = s(n).visible; if (window.old[n] && !v) window.n++; window.old[n] = v } return [] })()`
export default {
  id: 'L1S22', title: 'Crossroads', idea: 'One box counts the seconds. Lights, cars and walkers only look at others and wait. So nobody ever crashes.',
  story: 'You are the new traffic boss of the town. Eight cars, two walkers, one crossing. Give everybody enough time, and never give green to both roads.', how: 'Click the button or press space, and the walkers get their turn. Key R switches the rush hour on and off.',
  power: [['([costume #] of [Light North])', 'red is 1, yellow is 2, green is 3'], ['repeat (0)', 'runs the blocks inside not even once'], ['wait until <() = ()>', 'waits until two numbers are the same']],
  art: { Lamp: { costumes: { red: lamp(0), yellow: lamp(1), green: lamp(2) } }, Man: { costumes: { stand: man(0), go: man(1) } }, 'Phase Box': { costumes: Object.fromEntries(PH.map(([t, c], i) => [`phase ${i + 1}`, box(t, c)])) }, 'Walk Button': { costumes: { free: button('WALK', '#7C78A8', 66, 34, 16), pressed: button('WAIT', C.orange, 66, 34, 16) } }, 'Rush Key': { costumes: { calm: button('R calm', '#7C78A8', 66, 34, 13), rush: button('R rush', C.red, 66, 34, 13) } } },
  scenes: { Town: town }, backdrops: ['Town'], vars: {},
  stage: { sounds: ['Car Horn'], code: '' },
  sprites: [
    ...Object.keys(SIDE).flatMap((s, i) => [Car(s, 1, ['red', 'gold', 'blue', 'green'][i]), Car(s, 2, ['blue', 'green', 'gold', 'red'][i])]),
    Walker('Slime', 'Slime', ['slime-a', 'slime-b'], [-88, 73], [88, 73], 42), Walker('Pixel', 'Pixel Map', ['down-1', 'down-2'], [73, -88], [73, 88], 60),
    Light('North', -78, 104, 1), Light('South', 78, -110, 1), Light('West', -106, -78, 4), Light('East', 106, 78, 4),
    { name: 'Walk Sign', from: 'Man', costumes: ['stand', 'go'], x: -78, y: -112, size: 80, sounds: ['Tap Conga'], code: `
when green flag clicked
forever
  switch costume to [stand]
  wait until <([costume #] of [Phase Box]) = 7>
  switch costume to [go]
  repeat 10
    start sound [Tap Conga]
    wait 0.3 seconds
  end
  wait until <([costume #] of [Phase Box]) = 1>
end` },
    { name: 'Phase Box', from: 'Phase Box', costume: 'phase 1', x: -160, y: -102, code: `
when green flag clicked
forever
  switch costume to [phase 1]
  wait 5 seconds
  switch costume to [phase 2]
  wait 1 seconds
  switch costume to [phase 3]
  wait 1.5 seconds
  switch costume to [phase 4]
  wait 5 seconds
  switch costume to [phase 5]
  wait 1 seconds
  switch costume to [phase 6]
  wait 1.5 seconds
  repeat (([costume #] of [Walk Button]) - 1)
    switch costume to [phase 7]
    wait 4 seconds
  end
end` },
    { name: 'Walk Button', from: 'Walk Button', costumes: ['free', 'pressed'], x: -195, y: -146, sounds: ['Doorbell'], code: `
when green flag clicked
forever
  switch costume to [free]
  wait until <([costume #] of [Phase Box]) = 7>
  wait 1 seconds
end

when this sprite clicked
start sound [Doorbell]
switch costume to [pressed]

when [space] key pressed
start sound [Doorbell]
switch costume to [pressed]` },
    { name: 'Rush Key', from: 'Rush Key', costumes: ['calm', 'rush'], x: -124, y: -146, sounds: ['Car Horn'], code: `
when green flag clicked
switch costume to [calm]

when [r] key pressed
start sound [Car Horn]
next costume

when this sprite clicked
start sound [Car Horn]
next costume` },
  ],
  steps: [
    { title: 'The box counts', do: 'Phase Box is the only one that knows the time. 5 seconds for north and south, 1 yellow, 1.5 all red. Then the same for east and west. One round takes 15 seconds.' },
    { title: 'Lights look at the box', do: 'Light North waits until the box shows phase 1, then it is green. Phase 2: yellow. Phase 3: red. South does the same, west and east take 4, 5 and 6.', code: 'wait until <([costume #] of [Phase Box]) = 1>\nswitch costume to [green]' },
    { title: 'One car', do: 'It glides to its line at 112 and waits until its light is 3, that is green. Then it crosses in 2 seconds. Why are 1.5 seconds of all red needed?' },
    { title: 'Two cars in a line', do: 'The second car stops at 158. It waits until the first one has crossed the line, then it moves up. It only has to look at the y position of the other one.', code: 'wait until <([y position] of [North Car 1]) < 60>' },
    { title: 'Back to the start', do: 'A car that has left the town waits a moment, and until the other car is past 130. Then it comes in behind it. So the line never ends, and nobody sits on the roof of another car.' },
    { title: 'Four sides', do: 'Copy the two cars for south, west and east. For west and east it is x and not y. Mind the signs: what is bigger for one is smaller for the other.' },
    { title: 'The button', do: 'Costume 2 means pressed. Costume number minus 1 is 0 or 1. Repeat that many times the walk phase: nobody pressed, no walk phase.', code: 'repeat (([costume #] of [Walk Button]) - 1)\n  switch costume to [phase 7]\n  wait 4 seconds\nend' },
    { title: 'Walkers', do: 'They wait for phase 7, cross in 3 seconds and wait for phase 1. In the next walk phase they come back.' },
    { title: 'Rush hour', do: 'A car waits 2.4 seconds divided by the costume number of Rush Key. Calm is 1, rush is 2: half of the time.' },
  ],
  hints: ['Two cars crash in the middle? The red phase for all is too short.', 'A car stands at green? It waits for the other car. Look which wait until does not come true.', 'Cars drive through each other? The second one moves up too early.', 'The walk phase comes always? Set the button back to free when phase 7 has begun.', 'Add up all waits: north and south wait 9 seconds for their next green.'],
  extra: ['Add an ambulance: key A gives all others red.', 'Give the busy road 7 seconds and the other one 3. When is that fair?', 'At night all lights blink yellow. How do cars drive then?'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Two groups of lights, each goes green, yellow, red', test: [['wait', 0.5], ['is', `${col('North')} === "green" && ${col('South')} === "green" && ${col('West')} === "red" && ${col('East')} === "red"`, 'First north and south have green, west and east red.'], ['until', `${col('North')} === "yellow" && ${col('South')} === "yellow"`, 6, 'After about 5 seconds yellow should come.'], ['until', `${col('North')} === "red" && ${col('South')} === "red"`, 2, 'Then red.'], ['until', `${col('West')} === "green" && ${col('East')} === "green"`, 3, 'Then west and east should get green.']] },
    { medal: 'silver', step: 1, text: 'The seconds are right', test: [['until', `${col('North')} === "green"`, 2, 'green'], ['until', `${col('North')} === "yellow"`, 8, 'yellow'], ['bot', '(window.t = time(), [])', 0.04], ['is', 'window.t > 4 && window.t < 6.5', 'Green should last about 5 seconds.'], ['until', `${col('North')} === "red"`, 3, 'red'], ['is', 'time() - window.t > 0.6 && time() - window.t < 1.6', 'Yellow should last about 1 second.'], ['until', `${col('West')} === "green"`, 4, 'green'], ['is', 'time() - window.t > 1.9 && time() - window.t < 4', 'Between two greens all should be red for a moment.']] },
    { medal: 'silver', step: 4, text: 'Cars stop at red, one behind the other', test: [['wait', 4.5], ['is', 's("West Car 1").visible && Math.abs(s("West Car 1").x + 112) < 8 && s("East Car 1").x > 90', 'At red the first cars should stand at the line.'], ['is', 's("West Car 2").visible && s("West Car 2").x < -140 && s("East Car 2").x > 140', 'The second ones should stand behind them.'], ['is', '!touch("West Car 1", "West Car 2") && !touch("East Car 1", "East Car 2")', 'They must not touch each other.'], ['until', 's("West Car 1").x > 60 || !s("West Car 1").visible', 8, 'At green the first car should go.']] },
    { medal: 'silver', step: 6, text: 'The line never ends', test: [fresh, ['bot', count, 33], ['is', 'window.n >= 12', 'In two rounds at least 12 cars should cross.']] },
    { medal: 'silver', step: 7, text: 'Walkers get their turn only after the button', test: [['bot', '(window.w = 0, [])', 0.05], ['bot', '(window.w = Math.max(window.w, s("Walk Sign").number, s("Phase Box").number), [])', 16.5], ['is', 'window.w === 6', 'Without the button there should be no walk phase.'], ['click', 'Walk Button'], ['wait', 0.2], ['is', 's("Walk Button").costume === "pressed"', 'The button should show that it was pressed.'], ['until', 's("Walk Sign").costume === "go"', 16, 'Now a walk phase should come.'], ['wait', 1.4], ['is', 's("Walk Button").costume === "free"', 'Then the button should be free again.']] },
    { medal: 'gold', step: 8, text: 'Walkers cross in time, and all lights are red', test: [['wait', 0.3], ['key', 'space', 0.1], ['bot', '(window.x = [s("Slime").x, s("Pixel").y], [])', 0.05], ['until', 's("Walk Sign").costume === "go"', 18, 'The walk phase should come.'], ['wait', 0.5], ['is', `["North", "South", "West", "East"].every((n) => s("Light " + n).costume === "red")`, 'All cars must have red.'], ['until', `${col('North')} === "green"`, 6, 'Then north and south should go on.'], ['is', 'Math.abs(s("Slime").x - window.x[0]) > 150 && Math.abs(s("Pixel").y - window.x[1]) > 150', 'By then both walkers should be on the other side.']] },
    { medal: 'gold', step: 8, text: 'One minute with no crash and never green for both', test: [fresh, ['key', 'space', 0.1], ['bot', watch, 25], ['key', 'space', 0.1], ['key', 'r', 0.1], ['bot', watch.replace('return []', 'for (const n of ' + JSON.stringify([...NS, ...EW]) + ') { const v = s(n).visible; if (window.old[n] && !v) window.n++; window.old[n] = v } return []'), 35], ['is', 'window.n > 9', 'In the last half minute many cars should cross.'], ['is', 'window.f > 1500 && !window.both', 'Never both roads green, never cars and walkers together.'], ['is', '!window.crash', 'Nobody should be hit.'], ['is', '["North", "West"].every((n) => s(n + " Car 1").visible || s(n + " Car 2").visible)', 'Cars should still be on their way.']] },
    { medal: 'gold', step: 9, text: 'In the rush hour more cars come', test: [fresh, ['bot', count, 45], ['bot', '(window.calm = window.n, window.n = 0, [])', 0.05], ['flag'], ['wait', 0.1], ['key', 'r', 0.1], ['bot', count, 45], ['is', 'window.n > window.calm', 'With key R more cars should cross in the same time.']] },
  ],
  play: [['wait', 0.2], ['key', 'space', 0.1], ['wait', 1.1], ['shot'], ['until', 's("Walk Sign").costume === "go"', 20, 'walk'], ['wait', 1.4], ['shot'], ['key', 'r', 0.1], ['wait', 8], ['shot']],
}
void dark
