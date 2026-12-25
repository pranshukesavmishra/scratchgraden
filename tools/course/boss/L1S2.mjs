import { C, lite, pic } from '../../art/draw.mjs'
const planet = pic(480, 150, (p) => p.path('M0 150V74Q240 -40 480 74V150Z', ['#7DD3FC', '#0369A1'], C.ink, 3).path('M40 78Q100 40 150 44Q170 66 130 84Q80 110 40 78ZM230 34Q300 20 330 44Q360 60 330 84Q280 100 250 70ZM380 80Q420 70 450 90Q440 120 400 116Z', ['#86EFAC', '#22A05A']).path('M60 60Q120 34 190 34M300 26Q360 34 410 54', null, 'rgba(255,255,255,0.7)', 6))
const digit = (t, c, s = 92) => pic(150, 110, (p) => p.text(t, 75, 88, s, c, { stroke: C.ink, sw: 3 }))
const lamp = (on) => pic(40, 40, (p) => { if (on) p.circ(20, 20, 19, ['rgba(52,211,153,0.6)', 'rgba(52,211,153,0)', 'glow']); p.circ(20, 20, 12, on ? [lite(C.mint, 0.5), C.mint] : ['#8089AC', '#4A5070'], C.ink, 2.6) })
const ready = (x, y, extra = 'show') => `
when [r] key pressed
stop [other scripts in sprite]
go to x: ${x} y: ${y}
${extra}`
const light = (n, x, wait) => ({ name: `Light ${n}`, from: 'Light', costume: 'off', x, y: 160, sounds: ['Computer Beep'], code: `
when green flag clicked
switch costume to [off]
show
wait ${wait} seconds
start sound [Computer Beep]
switch costume to [on]
wait ${17 - wait} seconds
hide
${ready(x, 160, 'switch costume to [off]\nshow')}` })
const near = (n, x, y, d = 4) => `Math.abs(s('${n}').x - ${x}) < ${d} && Math.abs(s('${n}').y - ${y}) < ${d}`
export default {
  id: 'L1S2', title: 'Rocket Factory', idea: 'Build it in one order, take it apart in the opposite order.',
  story: 'Three parts, three lights, one engine test. Only if every step comes at the right time will the capsule get to its place above the Earth.', how: 'The green flag starts the whole flight. R puts everything back to the start, at any time.',
  power: [['glide 1 secs to x: y:', 'brings a part smoothly to its place'], ['when [r] key pressed', 'makes all ready again'], ['stop [other scripts in sprite]', 'ends the flight script']],
  backdrops: ['Launch Pad', 'Soft Night'],
  art: { Light: { costumes: { off: lamp(0), on: lamp(1) } }, Count: { costumes: { three: digit('3', '#FFD34D'), two: digit('2', '#FF8A3D'), one: digit('1', '#FB4D5E'), go: digit('GO!', '#34D399', 64) } }, Planet: { costumes: { planet } } },
  stage: { sounds: ['Collect', 'Space Flyby', 'Win'], code: `
when green flag clicked
switch backdrop to [Launch Pad]
wait 17 seconds
switch backdrop to [Soft Night]
start sound [Space Flyby]
wait 9 seconds
start sound [Win]

when [r] key pressed
stop [other scripts in sprite]
switch backdrop to [Launch Pad]` },
  sprites: [
    { name: 'Planet', from: 'Planet', x: 0, y: -110, visible: false, code: `
when green flag clicked
hide
wait 21 seconds
go to x: 0 y: -230
show
glide 2 secs to x: 0 y: -110
${ready(0, -230, 'hide')}` },
    { name: 'Flame', from: 'Rocket Part', costumes: ['flame-a', 'flame-b'], x: 0, y: -150, visible: false, sounds: ['Boom Cloud', 'Space Flyby'], code: `
when green flag clicked
hide
switch costume to [flame-b]
go to x: 0 y: -150
wait 10 seconds
start sound [Boom Cloud]
show
wait 0.3 seconds
next costume
wait 0.3 seconds
next costume
wait 0.3 seconds
next costume
wait 0.3 seconds
hide
wait 3.8 seconds
start sound [Space Flyby]
show
glide 1 secs to x: 0 y: -130
glide 1 secs to x: 0 y: 0
go to x: 0 y: -120
wait 2 seconds
hide
wait 0.7 seconds
go to x: 0 y: -50
show
wait 1.3 seconds
hide
${ready(0, -150, 'hide')}` },
    { name: 'Bottom', from: 'Rocket Part', costume: 'bottom', x: -90, y: -78, sounds: ['Clang'], code: `
when green flag clicked
go to x: -90 y: -78
point in direction 90
show
wait 0.5 seconds
glide 1.5 secs to x: 0 y: -78
start sound [Clang]
wait 13 seconds
glide 1 secs to x: 0 y: -58
glide 1 secs to x: 0 y: 72
go to x: 0 y: -48
wait 2 seconds
turn left 30 degrees
glide 1.5 secs to x: -110 y: -200
hide
${ready(-90, -78, 'point in direction 90\nshow')}` },
    { name: 'Middle', from: 'Rocket Part', costume: 'middle', x: -150, y: -78, sounds: ['Clang'], code: `
when green flag clicked
go to x: -150 y: -78
point in direction 90
show
wait 2.5 seconds
glide 0.8 secs to x: -150 y: 60
glide 0.8 secs to x: 0 y: 60
glide 0.8 secs to x: 0 y: -22
start sound [Clang]
wait 10.1 seconds
glide 1 secs to x: 0 y: -2
glide 1 secs to x: 0 y: 128
go to x: 0 y: 8
wait 4 seconds
turn right 30 degrees
glide 1.5 secs to x: 110 y: -200
hide
${ready(-150, -78, 'point in direction 90\nshow')}` },
    { name: 'Capsule', from: 'Rocket Part', costume: 'capsule', x: -210, y: -78, sounds: ['Clang', 'Collect'], code: `
when green flag clicked
go to x: -210 y: -78
point in direction 90
show
wait 5.3 seconds
glide 0.8 secs to x: -210 y: 100
glide 0.8 secs to x: 0 y: 100
glide 0.8 secs to x: 0 y: 36
start sound [Clang]
wait 7.3 seconds
glide 1 secs to x: 0 y: 56
glide 1 secs to x: 0 y: 186
go to x: 0 y: 66
wait 5 seconds
turn right 60 degrees
glide 2 secs to x: 160 y: 20
turn right 30 degrees
start sound [Collect]
go to x: -230 y: 20
glide 3 secs to x: 0 y: 60
say [Hello, Earth!] for 2 seconds
turn right 30 degrees
glide 3 secs to x: 160 y: 20
${ready(-210, -78, 'say []\npoint in direction 90\nshow')}` },
    light(1, -200, 8), light(2, -160, 8.6), light(3, -120, 9.2),
    { name: 'Count', from: 'Count', x: -150, y: 40, visible: false, sounds: ['Computer Beep2'], code: `
when green flag clicked
hide
switch costume to [three]
wait 12 seconds
show
start sound [Computer Beep2]
wait 1 seconds
next costume
start sound [Computer Beep2]
wait 1 seconds
next costume
start sound [Computer Beep2]
wait 1 seconds
next costume
wait 1 seconds
hide
${ready(-150, 40, 'hide')}` },
  ],
  steps: [
    { title: 'Bottom part first', do: 'Put the bottom part back to its start, wait half a second and glide it to x 0, y -78. It must be there before anything else can stand on it.' },
    { title: 'Middle, then capsule', do: 'Each part goes up, to the side and down onto the others. The middle ends at y -22, the capsule at y 36. Its first wait must be long enough.', code: 'glide 0.8 secs to x: -150 y: 60\nglide 0.8 secs to x: 0 y: 60\nglide 0.8 secs to x: 0 y: -22' },
    { title: 'Lights and engine test', do: 'Three lights go on, one after the other, at 8, 8.6 and 9.2 seconds. At 10 the flame shows, changes its costume 3 times and hides again.' },
    { title: 'Countdown', do: 'At 12 the number 3 shows. Every second comes the next costume with a beep: 3, 2, 1, GO!' },
    { title: 'Lift off together', do: 'At 15 seconds all three parts and the flame start in the same moment. Each one goes up by the same steps: first 20, then 130.' },
    { title: 'Drop off in space', do: 'At 17 the backdrop changes. Now the opposite order: the bottom part falls off first, 2 seconds later the middle part. The capsule stays.' },
    { title: 'Into orbit', do: 'The Earth comes up from below. The capsule turns and flies its curve over it, says hello and flies on.' },
    { title: 'R makes all ready', do: 'Give every sprite an R script: stop the other scripts, go to the start place, show or hide.', code: 'when [r] key pressed\nstop [other scripts in sprite]\ngo to x: -90 y: -78' },
  ],
  hints: ['A part flies through another one? Its first wait is too short.', 'Add up all seconds of a script. At lift off every part must have the same sum: 15.', 'Last on, first off? No! Look at the list: the bottom part was first on and is first off.', 'Turned parts must point to 90 again at the start.'],
  extra: ['Add a fourth part with its own window.', 'Let the engine test fail once and repeat it.', 'Let the capsule fly back and land with a parachute.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Three parts stand on each other', test: [['wait', 3], ['is', near('Bottom', 0, -78) + ' && s("Middle").y > -70', 'After 3 seconds the bottom part should stand at x 0, y -78.'], ['wait', 5], ['is', near('Middle', 0, -22) + ' && ' + near('Capsule', 0, 36), 'After 8 seconds middle and capsule should sit on it.']] },
    { medal: 'silver', step: 3, text: 'Lights go on one after the other, then the engine test', test: [['wait', 8.4], ['is', 's("Light 1").costume === "on" && s("Light 3").costume === "off"', 'Light 1 should be first, light 3 still off.'], ['until', 's("Light 2").costume === "on" && s("Light 3").costume === "on"', 2, 'All three lights should go on.'], ['until', 's("Flame").visible', 2, 'The flame should test the engine.'], ['until', '!s("Flame").visible', 2.5, 'After the test the flame should go out.']] },
    { medal: 'silver', step: 4, text: 'The countdown shows 3, 2, 1', test: [['wait', 12.5], ['is', 's("Count").visible && s("Count").costume === "three"', '3 should show first.'], ['wait', 2], ['is', 's("Count").visible && s("Count").costume === "one"', 'Two seconds later it should be 1.']] },
    { medal: 'gold', step: 5, text: 'All parts lift off together', test: [['wait', 15.9], ['is', '[s("Capsule").y - s("Middle").y, s("Middle").y - s("Bottom").y].every((d) => d > 50 && d < 64) && s("Bottom").y > -76 && s("Flame").visible', 'The parts should rise together, with the flame below.'], ['until', 'backdrop() === "Soft Night"', 3, 'Then the rocket should be in space.']] },
    { medal: 'gold', step: 6, text: 'Bottom falls off first, then middle, the capsule flies on', test: [['wait', 21.4], ['is', '!s("Bottom").visible && s("Middle").visible && s("Capsule").visible', 'Now only the bottom part should be gone.'], ['wait', 3.4], ['is', '!s("Middle").visible && s("Capsule").visible && s("Planet").visible', 'Then the middle part should be gone and the Earth should show.']] },
    { medal: 'silver', step: 8, text: 'R brings everything back', test: [['wait', 19], ['is', 'backdrop() === "Soft Night"', 'After 19 seconds the rocket should be in space.'], ['key', 'r', 0.05], ['wait', 0.4], ['is', near('Bottom', -90, -78) + ' && ' + near('Capsule', -210, -78) + ' && backdrop() === "Launch Pad" && !s("Flame").visible', 'After R all parts should be at the start and the flame should be out.'], ['wait', 3], ['is', near('Bottom', -90, -78), 'The old flight script should be stopped.']] },
  ],
  play: [['wait', 6.4], ['shot'], ['wait', 9.6], ['shot'], ['wait', 2.4], ['shot'], ['wait', 1.4], ['shot'], ['wait', 8.4], ['shot'], ['key', 'r', 0.05], ['wait', 0.3], ['shot'], ['flag'], ['wait', 8], ['is', near('Capsule', 0, 36), 'flag']],
}
