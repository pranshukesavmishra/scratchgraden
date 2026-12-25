import { C, lite, pic, rnd, star } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const room = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#F1D3A8', '#E2BB88']); for (let y = 0; y < 12; y++) { p.line(0, y * 30, 480, y * 30, 'rgba(160,105,50,0.35)', 2); for (let x = 0; x < 6; x++) p.line(x * 110 - (y % 2) * 55, y * 30, x * 110 - (y % 2) * 55, y * 30 + 30, 'rgba(160,105,50,0.35)', 2) }
  p.rect(140, 104, 176, 156, 20, ['#8FD8E8', '#4FAFCB'], '#2F7F9E', 3).rect(152, 116, 152, 132, 14, 'none', 'rgba(255,255,255,0.75)', 3); for (const [x, y] of [[186, 150], [270, 150], [186, 216], [270, 216], [228, 182]]) star(p, x, y, 11, 'rgba(255,255,255,0.7)')
  p.rect(0, 0, 480, 360, 0, 'none', '#5B3FD0', 22).rect(11, 11, 458, 338, 4, 'none', 'rgba(30,15,80,0.35)', 4)
})
const sofa = pic(150, 74, (p) => { p.rect(4, 4, 142, 64, 16, ['#FF8FB8', '#E0518C'], C.ink, 3).rect(8, 6, 134, 18, 9, '#C93A78', C.ink, 2.4).rect(26, 26, 47, 36, 9, '#FFB3D0', C.ink, 2.4).rect(77, 26, 47, 36, 9, '#FFB3D0', C.ink, 2.4).rect(6, 18, 18, 48, 9, '#C93A78', C.ink, 2.4).rect(126, 18, 18, 48, 9, '#C93A78', C.ink, 2.4) })
const table = pic(92, 92, (p) => { p.circ(46, 48, 40, 'rgba(60,30,10,0.3)').circ(46, 46, 40, ['#D79A5B', '#A86A33'], C.ink, 3).circ(46, 46, 31, undefined, 'rgba(90,50,20,0.4)', 2).circ(38, 40, 12, '#FFFFFF', C.ink, 2.2).circ(38, 40, 7, '#8A5030').circ(62, 56, 7, C.red, C.ink, 2).circ(56, 62, 7, C.mint, C.ink, 2) })
const plant = pic(60, 60, (p) => { p.circ(30, 30, 15, '#C9693C', C.ink, 2.6); for (let i = 0; i < 9; i++) { const a = i * 40 * Math.PI / 180; p.path(`M30 30Q${30 + Math.cos(a - 0.4) * 20} ${30 + Math.sin(a - 0.4) * 20} ${30 + Math.cos(a) * 28} ${30 + Math.sin(a) * 28}Q${30 + Math.cos(a + 0.4) * 20} ${30 + Math.sin(a + 0.4) * 20} 30 30Z`, i % 2 ? '#3FB56A' : '#6BD68A', C.ink, 1.8) } })
const dock = (on) => pic(50, 64, (p) => { p.rect(2, 4, 24, 56, 8, ['#6E7694', '#3F4564'], C.ink, 3).rect(24, 16, 20, 7, 2, '#C9D3EA', C.ink, 2).rect(24, 40, 20, 7, 2, '#C9D3EA', C.ink, 2); if (on) p.circ(14, 32, 14, ['rgba(80,255,170,0.9)', 'rgba(80,255,170,0)', 'glow']); p.path('M16 20L8 34H14L11 45L20 30H14Z', on ? '#B8FFD9' : C.gold, C.ink, 1.6) })
const vac = (k) => pic(56, 56, (p) => { for (const y of [6, 50]) p.path(`M${44 + k} ${y}l8 ${y < 20 ? -4 : 4}M44 ${y}l9 ${y < 20 ? 3 : -3}`, null, C.ink, 2.6); p.circ(28, 28, 24, ['#F4F7FF', '#B9C4E2'], C.ink, 3).path('M40 9A22 22 0 0 1 40 47', null, '#5B3FD0', 6).circ(24, 28, 12, ['#8F7BFF', '#5B3FD0'], C.ink, 2.4).circ(24, 28, 4.5, k ? '#7CFFC0' : '#34D399').circ(42, 21, 2.6, C.ink).circ(42, 35, 2.6, C.ink) })
const cat = (k) => pic(74, 44, (p) => { p.path(k ? 'M14 22Q0 14 4 4' : 'M14 22Q0 30 4 40', null, C.ink, 9).path(k ? 'M14 22Q0 14 4 4' : 'M14 22Q0 30 4 40', null, '#F59A3C', 5); for (const [x, y] of [[24, k ? 9 : 12], [42, k ? 12 : 8], [24, k ? 33 : 36], [42, k ? 36 : 32]]) p.oval(x, y, 7, 4, '#FFD9A8', C.ink, 2); p.oval(31, 22, 20, 11.5, ['#FFB561', '#EE8A2A'], C.ink, 2.8); for (const x of [22, 30, 38]) p.line(x, 14, x, 30, '#C9651A', 3); p.path('M46 13L48 3L57 11ZM46 31L48 41L57 33Z', '#F59A3C', C.ink, 2.2).circ(56, 22, 12, ['#FFB561', '#EE8A2A'], C.ink, 2.8).circ(61, 18, 1.8, C.ink).circ(61, 26, 1.8, C.ink).circ(67, 22, 1.8, '#E0518C') })
const crumb = (k) => pic(22, 22, (p) => { const q = rnd(k + 4); for (let i = 0; i < 6; i++) p.circ(5 + q() * 12, 5 + q() * 12, 1.6 + q() * 2, ['#8A5030', '#B0703C', '#6E3F1F'][i % 3], 'rgba(50,25,10,0.6)', 0.8) })
const stain = pic(60, 50, (p) => p.path('M8 26Q4 10 20 10Q30 0 40 10Q58 8 54 26Q58 42 40 40Q28 50 20 40Q4 42 8 26Z', 'rgba(150,80,170,0.75)', 'rgba(110,50,130,0.8)', 2).circ(12, 44, 3, 'rgba(150,80,170,0.75)').circ(52, 44, 2.4, 'rgba(150,80,170,0.75)'))
const CR = [[-190, 60], [-120, -20], [-150, -70], [-60, -120], [-40, 60], [20, -30], [40, 70], [60, -90], [130, 90], [150, -100], [190, 40], [-90, 80]], ST = [[-20, -60], [160, 70]]
const block = (name, turn) => `  if <touching [${name}] ?> then
    move -8 steps
    turn right ${turn} degrees
    move 5 steps
  end`
const go = [['wait', 0.2], ['key', 'space', 0.1], ['wait', 0.2]], dirt = [...CR.map((_, i) => `Crumb ${i + 1}`), 'Stain 1', 'Stain 2']
export default {
  id: 'L1S23', title: 'Robot Vacuum', idea: 'A robot is a list of ifs. The order is important: if two rules want different things, the lower one wins.',
  story: 'Crumbs everywhere, two juice stains, and a cat that never moves in time. Your little vacuum has no map. It has only rules. Are they good enough for a clean room?', how: 'Space starts. Click the robot to give it a push to the side. Key D makes the room dirty again.',
  power: [['<touching [Sofa] ?>', 'is true while the two pictures touch'], ['change [battery] by -1', 'a variable is a box with a number'], ['(battery)', 'the number in the box']],
  art: { Vacuum: { costumes: { 'vac-1': vac(0), 'vac-2': vac(2) } }, Sofa: { costumes: { sofa } }, Table: { costumes: { table } }, Plant: { costumes: { plant } }, Station: { costumes: { ready: dock(0), charging: dock(1) } }, Kitty: { costumes: { 'kitty-1': cat(0), 'kitty-2': cat(1) } }, Crumb: { costumes: Object.fromEntries([0, 1, 2].map((k) => [`crumb-${k + 1}`, crumb(k)])) }, Stain: { costumes: { stain } }, 'Battery Frame': { costumes: { frame: pic(110, 34, (p) => p.rect(3, 3, 94, 28, 9, '#1B1638', '#FFFFFF', 3).rect(98, 11, 8, 12, 3, '#FFFFFF')) } }, 'Battery Bar': { costumes: { green: pic(200, 24, (p) => p.rect(100, 2, 86, 20, 6, [C.mint, '#1FA97A'])), red: pic(200, 24, (p) => p.rect(100, 2, 86, 20, 6, ['#FF8F9C', C.red])) } }, Sign: { costumes: { ready: card(270, 80, (p) => p.text('Robot Vacuum', 135, 38, 26, '#FFFFFF').text('Space: start', 135, 61, 14, '#FFE27A')), clean: card(270, 80, (p) => p.text('Sparkling clean!', 135, 38, 25, '#9BF0C8').text('D: make it dirty again', 135, 61, 14, '#FFE27A')) } } },
  scenes: { 'Living Room': room }, backdrops: ['Living Room'],
  vars: { go: 0, battery: 100, dust: 0 },
  stage: { sounds: ['Win'], code: `
when green flag clicked
set [go] to 0
set [dust] to 0
set [battery] to 100

when [space] key pressed
set [go] to 1

when [d] key pressed
set [dust] to 0
set [go] to 1

when green flag clicked
forever
  if <(dust) = 14> then
    start sound [Win]
    wait until <(dust) = 0>
  end
end` },
  sprites: [
    ...ST.map(([x, y], i) => ({ name: `Stain ${i + 1}`, from: 'Stain', x, y, sounds: ['Squish Pop'], code: `
when green flag clicked
forever
  clear graphic effects
  show
  repeat 20
    wait until <touching [Vacuum] ?>
    change [ghost] effect by 4
  end
  hide
  start sound [Squish Pop]
  change [dust] by 1
  wait until <(dust) = 0>
end` })),
    ...CR.map(([x, y], i) => ({ name: `Crumb ${i + 1}`, from: 'Crumb', costume: `crumb-${i % 3 + 1}`, x, y, sounds: ['Pop'], code: `
when green flag clicked
forever
  show
  wait until <touching [Vacuum] ?>
  start sound [Pop]
  hide
  change [dust] by 1
  wait until <(dust) = 0>
end` })),
    { name: 'Station', from: 'Station', costume: 'ready', x: -194, y: -132, code: `
when green flag clicked
forever
  switch costume to [ready]
  if <<touching [Vacuum] ?> and <(battery) < 99>> then
    switch costume to [charging]
    change [battery] by 1.5
  end
end` },
    { name: 'Sofa', from: 'Sofa', x: 0, y: 132 }, { name: 'Table', from: 'Table', x: 104, y: -12 }, { name: 'Plant', from: 'Plant', x: 200, y: -138 },
    { name: 'Cat', from: 'Kitty', costume: 'kitty-1', x: -170, y: 120, rot: 'left-right', sounds: ['Meow'], code: `
when green flag clicked
set rotation style [all around]
go to x: -190 y: 126
forever
  point in direction 180
  glide 4 secs to x: -190 y: -60
  wait 2 seconds
  point in direction 90
  glide 6 secs to x: 40 y: -60
  wait 1 seconds
  point in direction -45
  glide 5 secs to x: -110 y: 126
  point in direction -90
  glide 2 secs to x: -190 y: 126
  wait 2 seconds
end

when green flag clicked
forever
  next costume
  wait 0.25 seconds
  if <touching [Vacuum] ?> then
    start sound [Meow]
    say [Meow!] for 1 seconds
  end
end` },
    { name: 'Vacuum', from: 'Vacuum', costume: 'vac-1', x: -150, y: -128, sounds: ['Boing', 'Computer Beep'], code: `
when green flag clicked
go to x: -150 y: -128
point in direction 70
forever
  if <<(go) = 1> and <(battery) > 0>> then
    move 4 steps
    change [battery] by -0.08
    if <(x position) > 203> then
      set x to 203
      turn right 145 degrees
    end
    if <(x position) < -203> then
      set x to -203
      turn right 115 degrees
    end
    if <(y position) > 143> then
      set y to 143
      turn right 155 degrees
    end
    if <(y position) < -143> then
      set y to -143
      turn right 125 degrees
    end
    if <(battery) < 25> then
      point towards [Station]
    end
    if <touching [Stain 1] ?> then
      turn right 14 degrees
    end
    if <touching [Stain 2] ?> then
      turn right 14 degrees
    end
${[['Sofa', 100], ['Table', 80], ['Plant', 110], ['Cat', 65]].map(([n, t]) => block(n, t).replace(/^/gm, '  ')).join('\n')}
    if <<(battery) < 25> and <touching [Station] ?>> then
      start sound [Computer Beep]
      wait until <(battery) > 98>
      point in direction (10 + ((timer) mod 85))
      move 20 steps
    end
  end
end

when green flag clicked
forever
  next costume
  wait 0.1 seconds
end

when this sprite clicked
start sound [Boing]
turn right 45 degrees` },
    { name: 'Battery Frame', from: 'Battery Frame', x: 172, y: 156, code: '' },
    { name: 'Battery Bar', from: 'Battery Bar', costume: 'green', x: 128, y: 156, code: `
when green flag clicked
forever
  set size to (battery) %
  if <(battery) < 25> then
    switch costume to [red]
  else
    switch costume to [green]
  end
end` },
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: 6, code: `
when green flag clicked
forever
  if <(go) = 0> then
    switch costume to [ready]
    show
  else
    hide
  end
  if <(dust) = 14> then
    switch costume to [clean]
    show
    set [go] to 0
  end
end` },
  ],
  steps: [
    { title: 'Stay in the room', do: 'Move 4 steps, for ever. Then four ifs: x bigger than 203, x smaller than -203, and the same for y with 143. Put it back on the line and turn.', code: 'if <(x position) > 203> then\n  set x to 203\n  turn right 145 degrees\nend' },
    { title: 'Strange angles', do: 'Turn by 145, 115, 155 and 125, not by 90. With 90 the robot always drives the same square and never sees the middle.' },
    { title: 'Furniture', do: 'Touching the sofa? 8 back, turn, 5 on. One if for each thing: sofa, table, plant and cat.' },
    { title: 'Crumbs', do: 'Each crumb waits until it touches the vacuum. Then it hides, and dust grows by 1. The vacuum itself knows nothing about crumbs.' },
    { title: 'Stains need time', do: 'On a stain the vacuum turns by 14 in each tick, so it drives small circles. The stain fades a little each time, and after 20 times it is gone.' },
    { title: 'Battery', do: 'Each move costs 0.08. The bar has the size of the battery. Under 25 it turns red.' },
    { title: 'Home, but in which line?', do: 'Under 25: point towards Station. This if stands under the walls, but above the furniture. So the way home beats a wall turn, and the table can still say no.', code: 'if <(battery) < 25> then\n  point towards [Station]\nend' },
    { title: 'Charge', do: 'The station gives 1.5 while the vacuum touches it. Wait until the battery is over 98. New direction: 10 plus timer mod 85. That is another number from 10 to 95 on each trip.' },
    { title: 'All clean', do: 'With 12 crumbs and 2 stains dust is 14. Then comes the sign. Key D sets dust back to 0, and all the dirt is there again.' },
  ],
  hints: ['It hangs on the sofa? 8 steps back must be more than one step forward.', 'It drives into the table on its way home? Then the home rule stands under the table rule.', 'It never comes to one corner? Change one of the four angles by 5.', 'The battery is empty on the way? Start home earlier, with 30.', 'You can click the robot and push it to a crumb.'],
  extra: ['Add a second robot with other angles. Which one is faster?', 'Put your own furniture into the room. Which rules does it need?', 'Let the cat ride on the robot.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The vacuum drives and never leaves the room', test: [...go, ['bot', '(window.a = [0, 0, 0, 0], [])', 0.05], ['bot', '(() => { const q = s("Vacuum"), a = window.a; window.a = [Math.min(a[0], q.x), Math.max(a[1], q.x), Math.min(a[2], q.y), Math.max(a[3], q.y)]; return [] })()', 14], ['is', 'window.a[1] - window.a[0] > 150 && window.a[3] - window.a[2] > 100', 'It should drive through the room.'], ['is', 'window.a[0] > -212 && window.a[1] < 212 && window.a[2] > -152 && window.a[3] < 152', 'It should turn before the walls.']] },
    { medal: 'silver', step: 3, text: 'It gets away from furniture', test: [...go, ...[['Table', 37, -12], ['Sofa', 0, 74], ['Plant', 160, -112]].flatMap(([n, x, y]) => [['put', 'Vacuum', x, y], ['wait', 2.5], ['bot', `(window.t = 0, [])`, 0.05], ['bot', `(window.t += touch('Vacuum', '${n}') ? 1 : 0, [])`, 0.6], ['is', 'window.t < 14', `It should not hang on the ${n.toLowerCase()}.`]]), ['is', 's("Vacuum").x > -212', 'It should drive on.'], ['bot', '(window.x = s("Vacuum").x + s("Vacuum").y, [])', 0.05], ['wait', 0.5], ['is', 'Math.abs(s("Vacuum").x + s("Vacuum").y - window.x) > 2', 'It should drive on.']] },
    { medal: 'bronze', step: 4, text: 'Crumbs vanish and are counted', test: [...go, ['set', 'dust', 0], ['put', 'Vacuum', 60, -90], ['wait', 0.2], ['is', '!s("Crumb 8").visible && v("dust") >= 1 && v("dust") < 4', 'The crumb under the vacuum should be gone.']] },
    { medal: 'silver', step: 5, text: 'Stains need some circles', test: [...go, ['put', 'Vacuum', -20, -60], ['wait', 0.3], ['is', 's("Stain 1").visible && s("Stain 1").ghost > 10', 'The stain should fade slowly.'], ['until', '!s("Stain 1").visible', 4, 'After some circles it should be gone.'], ['is', 'Math.hypot(s("Vacuum").x + 20, s("Vacuum").y + 60) < 60', 'All that time the vacuum should stay there.']] },
    { medal: 'silver', step: 6, text: 'The battery bar gets smaller, then red', test: [...go, ['set', 'battery', 80], ['wait', 1], ['is', 'v("battery") < 79 && v("battery") > 60 && Math.abs(s("Battery Bar").size - v("battery")) < 4', 'Driving should cost battery, and the bar should show it.'], ['set', 'battery', 20], ['wait', 0.1], ['is', 's("Battery Bar").costume === "red"', 'Under 25 the bar should be red.']] },
    { medal: 'gold', step: 8, text: 'With a low battery it drives home, charges and goes on', test: [...go, ...[[180, 20], [40, 80]].flatMap(([x, y]) => [['put', 'Vacuum', x, y], ['set', 'battery', 24], ['until', 'touch("Vacuum", "Station") && v("battery") > 0', 14, 'It should find the way home, also around the table.'], ['until', 'v("battery") > 95', 6, 'The station should charge it.'], ['wait', 1.6], ['is', '!touch("Vacuum", "Station")', 'Then it should drive on.']])] },
    { medal: 'silver', step: 3, text: 'It turns away from the cat', test: [...go, ['put', 'Vacuum', -100, 20], ['wait', 0.1], ['bot', '(window.d = s("Vacuum").dir, [])', 0.05], ['put', 'Cat', -80, 28], ['wait', 0.2], ['is', 'Math.abs(s("Vacuum").dir - window.d) > 20', 'When the cat is in the way, the vacuum should turn.']] },
    { medal: 'gold', step: 9, text: 'In the end the whole room is clean', test: [...go, ['until', 'v("dust") == 14', 240, 'In four minutes all crumbs and stains should be gone.'], ['wait', 0.2], ['is', `s("Sign").visible && ${JSON.stringify(dirt)}.every((n) => !s(n).visible)`, 'Then the sign should come.'], ['key', 'd', 0.1], ['wait', 0.3], ['is', `${JSON.stringify(dirt)}.filter((n) => s(n).visible).length > 11 && v("dust") < 3`, 'Key D should bring the dirt back.']] },
  ],
  play: [...go, ['wait', 5], ['shot'], ['set', 'battery', 25], ['until', 's("Station").costume === "charging"', 14, 'home'], ['wait', 0.4], ['shot'], ['until', 'v("dust") == 14', 240, 'clean'], ['wait', 0.2], ['shot']],
}
void lite
