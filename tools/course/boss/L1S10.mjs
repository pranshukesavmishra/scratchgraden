import { C, lite, dark, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { put } from './kit.mjs'
const W = things.World.costumes
const view = pic(800, 440, (p) => {
  p.rect(0, 0, 800, 440, 0, ['#0B1038', '#31105A']).circ(180, 330, 190, ['rgba(56,189,248,0.25)', 'rgba(56,189,248,0)', 'glow']).circ(620, 110, 200, ['rgba(255,106,198,0.25)', 'rgba(255,106,198,0)', 'glow'])
  for (let i = 0; i < 170; i++) p.circ((i * 197 + 31) % 800, (i * 113 + 7) % 440, 0.6 + (i % 7) * 0.25, `rgba(255,255,255,${0.35 + (i % 5) * 0.14})`)
  put(p, W.saturn, 150, 110, 1.6); put(p, W.mars, 330, 350, 1.8); put(p, W.jupiter, 130, 340, 1.5); put(p, W.neptune, 690, 350, 1.5)
  p.circ(612, 100, 42, ['#8CF0C0', '#1E9E6A', 'r'], C.ink, 3).circ(598, 90, 8, '#178255').circ(626, 112, 11, '#178255').circ(622, 82, 5, '#178255').oval(612, 102, 66, 12, undefined, '#FFE680', 4)
})
const frame = pic(480, 360, (p) => {
  for (const r of [[0, 0, 480, 26], [0, 26, 62, 148], [418, 26, 62, 148], [0, 172, 480, 188]]) p.rect(...r, 0, '#1E1950')
  p.path('M0 270L60 214H420L480 270V360H0Z', ['#4C4490', '#2A2459']).path('M0 270L60 214H420L480 270', null, '#8B7FE0', 4).rect(58, 22, 364, 154, 12, null, '#5DE2E7', 6)
  for (const [x, t, k] of [[90, 'POWER', 'P'], [190, 'FUEL', 'F'], [290, 'DOORS', 'D'], [390, 'ENGINE', 'E']]) p.rect(x - 44, 240, 88, 108, 12, 'rgba(12,8,40,0.6)', 'rgba(255,255,255,0.25)', 2).text(t, x, 340, 14, '#FFFFFF').rect(x - 11, 302, 22, 21, 5, ['#FFFFFF', '#C9CCEA'], C.ink, 1.8).text(k, x, 318, 14, '#2A2459')
  p.text('FUEL', 240, 206, 12, '#CFC4FF')
})
const door = (s) => pic(182, 152, (p) => { p.rect(1, 1, 180, 150, 4, ['#8C93B8', '#5A6088'], C.ink, 2.5); for (let i = 0; i < 4; i++) p.rect(16 + i * 40, 14, 26, 124, 5, 'rgba(255,255,255,0.09)'); p.rect(s ? 2 : 168, 1, 12, 150, 0, '#FFC83D').rect(s ? 18 : 146, 62, 18, 28, 4, '#3A3F63') })
const help = pic(300, 150, (p) => { p.rect(3, 3, 294, 144, 16, ['#FFF6E0', '#EED9A8'], C.ink, 3).text('HOW TO START', 150, 30, 18, '#6B4A12'); ['P  power, then  F  fuel', 'D  doors, then  E  engine', 'ARROWS  look around', 'SPACE  scan for planet Zog'].forEach((t, i) => p.text(t, 150, 56 + i * 25, 15, '#4A3410')) })
const lamp = (c, t) => pic(110, 30, (p) => p.rect(2, 2, 106, 26, 9, [lite(c, 0.25), dark(c, 0.1)], C.ink, 2.4).text(t, 55, 21, 14, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }))
const lever = (name, key, x, before, sound, then) => ({ name, from: 'Lever', costume: 'off', x, y: -78, sounds: [sound], code: `
when green flag clicked
switch costume to [off]

when [${key}] key pressed
if <([costume #] of [${before}]) = 2> then
  switch costume to [on]
  start sound [${sound}]${then}
else
  broadcast [alarm]
end

when I receive [alarm]
switch costume to [off]` })
const doorSprite = (name, look, shut, open) => ({ name, from: 'Doors', costume: look, x: shut, y: 81, sounds: ['Door Closing'], code: `
when green flag clicked
go to x: ${shut} y: 81

when I receive [open the doors]
start sound [Door Closing]
glide 1 secs to x: ${open} y: 81

when I receive [alarm]
glide 0.3 secs to x: ${shut} y: 81` })
const look = (key, axis, limit, by) => `
when [${key} arrow] key pressed
if <([costume #] of [Engine]) = 2> then
  if <(${axis} position) ${by > 0 ? '<' : '>'} ${limit}> then
    change ${axis} by ${by}
  end
end`
const K = (k) => ['key', k, 0.05], start = [K('p'), ['wait', 0.3], K('f'), ['wait', 0.3], K('d'), ['wait', 1.2], K('e'), ['wait', 0.4]]
const on = (...n) => n.map((q) => `s('${q}').costume === 'on'`).join(' && '), off = (...n) => n.map((q) => `s('${q}').costume === 'off'`).join(' && ')
export default {
  id: 'L1S10', title: 'Launch Console', idea: 'A key can check what happened before. So the right order becomes a lock.',
  story: 'You sit down in the captain\'s chair. Everything is dark. Start the ship in the right order, and then find the green planet Zog!', how: 'P power, F fuel, D doors, E engine. Then the arrow keys look around and space scans. H shows help.',
  power: [['if then else', 'the right order or the alarm'], ['([costume #] of [Power])', 'is this lever on? 1 is off, 2 is on'], ['broadcast [alarm]', 'tells all sprites at once']],
  scenes: { 'Ship Night': pic(480, 360, (p) => p.rect(0, 0, 480, 360, 0, '#0B1038')) }, backdrops: ['Ship Night'],
  art: { View: { costumes: { view } }, Frame: { costumes: { frame } }, Dark: { costumes: { dark: pic(362, 152, (p) => p.rect(0, 0, 362, 152, 0, '#05060F').path('M40 20L90 20L30 130L10 130Z', 'rgba(255,255,255,0.05)')) } }, Doors: { costumes: { left: door(0), right: door(1) } }, Help: { costumes: { help } }, Aim: { costumes: { aim: pic(90, 90, (p) => p.circ(45, 45, 32, null, '#5DE2E7', 3).path('M45 4V28M45 62V86M4 45H28M62 45H86', null, '#5DE2E7', 3)) } }, Status: { costumes: { sleep: lamp('#5B5F7A', 'SLEEPING'), alarm: lamp('#FB4D5E', 'ALARM!'), wake: lamp('#FF8A3D', 'STARTING'), ready: lamp('#22A86B', 'READY') } } },
  sprites: [
    { name: 'View', from: 'View', x: 100, y: 40, sounds: ['Computer Beep', 'Win', 'Zoop'], code: `
when green flag clicked
go to x: 100 y: 40
${look('left', 'x', 215, 15)}
${look('right', 'x', -215, -15)}
${look('up', 'y', -45, -15)}
${look('down', 'y', 215, 15)}

when [space] key pressed
if <([costume #] of [Engine]) = 2> then
  start sound [Computer Beep]
  if <<(x position) < -200> and <(y position) < -20>> then
    broadcast [found]
  else
    say [Only stars here...] for 1 seconds
  end
end` },
    { name: 'Aim', from: 'Aim', x: 0, y: 81, size: 90, visible: false, code: `
when green flag clicked
hide

when I receive [engine runs]
show

when I receive [alarm]
hide

when I receive [found]
repeat 4
  change size by 10
  wait 0.1 seconds
  change size by -10
  wait 0.1 seconds
end
say [Planet Zog! We found it!] for 3 seconds` },
    { name: 'Dark', from: 'Dark', x: 0, y: 81, code: `
when green flag clicked
show

when I receive [power is on]
hide

when I receive [alarm]
show` },
    doorSprite('Door Left', 'left', -91, -262), doorSprite('Door Right', 'right', 91, 262),
    { name: 'Frame', from: 'Frame', x: 0, y: 0 },
    { name: 'Power', from: 'Lever', costume: 'off', x: -150, y: -78, sounds: ['Computer Beep2'], code: `
when green flag clicked
switch costume to [off]

when [p] key pressed
switch costume to [on]
start sound [Computer Beep2]
broadcast [power is on]

when I receive [alarm]
switch costume to [off]` },
    lever('Fuel', 'f', -50, 'Power', 'Glug', '\n  broadcast [fill up]'), lever('Doors', 'd', 50, 'Fuel', 'Clang', '\n  broadcast [open the doors]'), lever('Engine', 'e', 150, 'Doors', 'Machine', '\n  broadcast [engine runs]'),
    { name: 'Gauge', from: 'Meter', costume: 'm0', x: 0, y: -42, size: 80, code: `
when green flag clicked
switch costume to [m0]

when I receive [fill up]
switch costume to [m0]
repeat 20
  next costume
  wait 0.02 seconds
end

when I receive [alarm]
switch costume to [m0]` },
    { name: 'Status', from: 'Status', x: 0, y: 165, sounds: ['Alert', 'Collect'], code: `
when green flag clicked
switch costume to [sleep]

when I receive [power is on]
switch costume to [wake]

when I receive [engine runs]
start sound [Collect]
switch costume to [ready]

when I receive [alarm]
start sound [Alert]
repeat 4
  switch costume to [alarm]
  wait 0.15 seconds
  switch costume to [sleep]
  wait 0.15 seconds
end` },
    { name: 'Help', from: 'Help', x: 0, y: 20, visible: false, sounds: ['Pop'], code: `
when green flag clicked
hide

when [h] key pressed
start sound [Pop]
show
wait 4 seconds
hide` },
  ],
  steps: [
    { title: 'Power', do: 'Key P puts the lever Power on, beeps and sends power is on. The dark screen hides. That is the first step, so it needs no check.' },
    { title: 'Fuel checks power', do: 'Key F asks: is the costume number of Power 2? Then the lever goes on and the gauge fills up. Else: alarm!', code: 'if <([costume #] of [Power]) = 2> then\n  switch costume to [on]\nelse\n  broadcast [alarm]\nend' },
    { title: 'Doors and engine', do: 'Doors ask for Fuel, Engine asks for Doors. Each lever checks only the one before it. So all four must come in the right order.' },
    { title: 'Alarm', do: 'When alarm comes, every sprite goes back: levers off, gauge empty, doors shut, screen dark. The status lamp blinks 4 times.' },
    { title: 'Look around', do: 'Right arrow moves the big picture to the left, up arrow moves it down. Only if the engine is on, and only up to the edge.', code: 'if <(x position) > -215> then\n  change x by -15\nend' },
    { title: 'Find planet Zog', do: 'Space scans. Is the picture far to the left and down? Then Zog is in the ring. If not, there are only stars.' },
    { title: 'Help', do: 'Key H shows the help card for 4 seconds. It works at any time, also before the start.' },
  ],
  hints: ['Each lever has two costumes: 1 is off, 2 is on.', 'The alarm must reach every sprite that changes something.', 'If you look to the right, the world moves to the left.', 'Test the wrong order too: E first, or F without P.'],
  extra: ['Add a fifth lever for the shield.', 'Hide a second planet and give it its own message.', 'Let key X shut everything down in the opposite order.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'P brings the power', test: [['wait', 0.3], ['is', off('Power', 'Fuel', 'Doors', 'Engine') + ' && s("Dark").visible', 'At the start all levers should be off and the screen dark.'], K('p'), ['wait', 0.2], ['is', on('Power') + ' && !s("Dark").visible', 'P should put the power on and the dark away.']] },
    { medal: 'silver', step: 3, text: 'P F D E starts the ship', test: [['wait', 0.3], ...start, ['is', on('Power', 'Fuel', 'Doors', 'Engine'), 'In the right order all four levers should be on.'], ['is', 's("Status").costume === "ready" && s("Door Left").x < -200 && s("Door Right").x > 200', 'The doors should be open and the lamp should say READY.']] },
    { medal: 'silver', step: 4, text: 'A wrong key sets off the alarm', test: [['wait', 0.3], K('p'), ['wait', 0.2], K('d'), ['until', 's("Status").costume === "alarm"', 1, 'Doors before fuel should set off the alarm.'], ['wait', 0.4], ['is', off('Power', 'Fuel', 'Doors', 'Engine') + ' && s("Dark").visible', 'After the alarm all levers should be off again.'], ['wait', 1.2], ...start, ['is', on('Engine'), 'After an alarm a new start should work.'], K('p'), ['wait', 0.2], ['is', on('Engine'), 'P again should do no harm.']] },
    { medal: 'silver', step: 5, text: 'Arrow keys work only with a running engine', test: [['wait', 0.3], K('right arrow'), ['wait', 0.1], ['is', 's("View").x == 100', 'Without the engine nothing should move.'], ...start, K('right arrow'), ['wait', 0.1], K('down arrow'), ['wait', 0.1], ['is', 's("View").x < 100 && s("View").y > 40', 'Right should move the picture to the left, down should move it up.']] },
    { medal: 'gold', step: 6, text: 'The scan finds planet Zog', test: [['wait', 0.3], ...start, K('space'), ['wait', 0.2], ['is', '!s("Aim").saying && s("View").saying', 'Here should be only stars.'], ['wait', 1], ['bot', '(window.f = (window.f ?? 0) + 1) % 2 ? [] : [s("View").x > -214 ? "right arrow" : "up arrow"]', 12, 's("View").x <= -200 && s("View").y <= -35'], K('space'), ['until', '/Zog/.test(s("Aim").saying)', 2, 'With the green planet in the ring the scan should find Zog.']] },
  ],
  play: [['wait', 0.3], K('h'), ['wait', 0.3], ['shot'], ['wait', 4], K('e'), ['wait', 0.1], ['shot'], ['wait', 1.4], K('p'), ['wait', 0.3], K('f'), ['wait', 0.4], K('d'), ['wait', 0.4], ['shot'], ['wait', 0.8], K('e'), ['wait', 0.4], ['shot'], ['bot', '(window.f = (window.f ?? 0) + 1) % 2 ? [] : [s("View").x > -214 ? "right arrow" : "up arrow"]', 12, 's("View").x <= -200 && s("View").y <= -35'], K('space'), ['wait', 1.2], ['shot'], ['flag'], ['wait', 0.4], ['is', off('Power', 'Engine') + ' && s("View").x == 100 && s("Door Left").x == -91', 'flag'], ['shot']],
}
