import { C, pic } from '../../art/draw.mjs'
const lot = pic(64, 64, (p) => p.rect(2, 2, 60, 60, 9, '#565B78', '#E9E6F5', 3).path('M12 2V48M52 2V48', null, '#FFFFFF', 3).rect(20, 44, 24, 16, 4, C.sky, '#FFFFFF', 2).text('P', 32, 57, 14, '#FFFFFF'))
const parcel = pic(34, 32, (p) => p.rect(2, 4, 30, 26, 4, ['#F2C48D', '#C98B4C'], C.ink, 2.4).rect(14, 4, 6, 26, 0, '#FF6AC6').path('M17 5Q8 -3 7 4Q8 8 17 5Q26 8 27 4Q26 -3 17 5Z', '#FF6AC6', C.ink, 1.6))
const drive = (n, v = 5) => `repeat ${Math.abs(n) / v}\n  move ${n < 0 ? -v : v} steps\nend`
const box = (n, wait, from, to, text) => ({ name: `Parcel ${n}`, from: 'Parcel', x: to[0], y: to[1], size: 80, sounds: ['Collect'], code: `
when green flag clicked
hide
go to x: ${from[0]} y: ${from[1]}
wait ${wait} seconds
show
glide 0.5 secs to x: ${to[0]} y: ${to[1]}
start sound [Collect]
say [${text}] for 1.5 seconds` })
const at = (n, x, y, d = 4) => `Math.abs(s('${n}').x - ${x}) < ${d} && Math.abs(s('${n}').y - ${y}) < ${d}`
export default {
  id: 'L1S3', title: 'Parcel Driver', idea: 'Two routes on one street map. The trick is to be at each crossing at another time.',
  story: 'Four parcels, four houses, and one driver who counts every step. The ice cream truck is on its way too. Plan well, so the two never meet at a crossing!', how: 'Click the green flag and watch both cars. The crossings are 120 steps apart.',
  power: [['repeat 24: move 5 steps', 'drives 120 steps smoothly'], ['glide 0.5 secs to x: y:', 'brings the parcel to the door'], ['show / hide', 'the parcel comes out of the van']],
  backdrops: ['City Streets'], art: { Lot: { costumes: { lot } }, Parcel: { costumes: { parcel } } },
  stage: { sounds: ['Win'] },
  sprites: [
    { name: 'Lot', from: 'Lot', x: -60, y: 0 },
    box(1, 2.2, [-120, 0], [-158, -8], 'My new kite!'), box(2, 4.5, [-60, -60], [-60, -100], 'Thank you!'), box(3, 7.6, [120, 0], [82, -8], 'For me?'), box(4, 9.7, [120, 120], [158, 112], 'Hooray!'),
    { name: 'Ice Cream', from: 'Racer', costume: 'blue', x: 215, y: 60, size: 95, dir: -90, rot: 'all around', sounds: ['Bell Cymbal', 'Car Horn'], code: `
when green flag clicked
go to x: 215 y: 60
point in direction -90
wait 1 seconds
${drive(215)}
${drive(120)}
turn right 90 degrees
wait 0.2 seconds
${drive(60)}
start sound [Bell Cymbal]
say [Ice cream!] for 2 seconds
turn right 180 degrees
wait 1 seconds
${drive(60)}
${drive(120)}
turn left 90 degrees
wait 0.2 seconds
${drive(240)}
${drive(90)}
start sound [Car Horn]
say [All sold!] for 1.5 seconds` },
    { name: 'Van', from: 'Racer', costume: 'gold', x: -180, y: 60, size: 95, dir: 90, rot: 'all around', sounds: ['Car Vroom', 'Doorbell', 'Win'], code: `
when green flag clicked
go to x: -180 y: 60
point in direction 90
say [4 parcels!] for 1 seconds
start sound [Car Vroom]
${drive(60)}
turn right 90 degrees
wait 0.2 seconds
${drive(60)}
start sound [Doorbell]
wait 1.2 seconds
${drive(60)}
turn left 90 degrees
wait 0.2 seconds
${drive(60)}
start sound [Doorbell]
wait 1.2 seconds
${drive(180)}
turn left 90 degrees
wait 0.2 seconds
${drive(60)}
start sound [Doorbell]
wait 1.2 seconds
${drive(120)}
start sound [Doorbell]
wait 1.2 seconds
repeat 6
  turn right 30 degrees
end
${drive(60)}
turn right 90 degrees
wait 0.2 seconds
${drive(180)}
turn right 90 degrees
wait 0.5 seconds
${drive(-60, 2)}
start sound [Win]
say [All done!] for 2 seconds` },
  ],
  steps: [
    { title: 'Read the map', do: 'From crossing to crossing it is 120 steps, to a house in the middle 60. Draw the route on paper first: go to all four houses, then to the parking place.' },
    { title: 'Drive smoothly', do: 'move 120 steps would jump. Repeat 24 times move 5 steps, and the van drives. 24 times 5 is 120.', code: 'repeat 24\n  move 5 steps\nend' },
    { title: 'Turn like a car', do: 'Put the van to its start and point it to 90. At a crossing turn right or left by 90 degrees. Right and left are meant from inside the van!' },
    { title: 'Four stops', do: 'Stop at each house for 1.2 seconds and ring the bell. The parcel hides and waits. When the van stops, it shows and glides to the door.' },
    { title: 'U-turn', do: 'After house 4 the van must turn round. Six turns of 30 degrees make 180, and it looks like real driving.' },
    { title: 'Park backwards', do: 'Stop above the parking place, turn so that the back points to it, and move with minus steps.', code: 'repeat 30\n  move -2 steps\nend' },
    { title: 'The ice cream truck', do: 'It starts at the same time from the right. Give it a route of its own and count the seconds: who is at which crossing, and when?' },
  ],
  hints: ['150 steps take about 1 second. So one street from crossing to crossing takes 0.8 seconds.', 'If both want the same crossing, let one of them wait longer at its stop.', 'A van that points up and turns right points to the right again.', 'The parcel is late? Its first wait must be as long as all the van did before.'],
  extra: ['Add a fifth house. Where does it fit into the route?', 'Add a bike that rides around one block.', 'Let the van take the way back in the opposite order.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The van stops at house 1', test: [['wait', 0.3], ['is', at('Van', -180, 60), 'The van should start at x -180, y 60.'], ['wait', 2.4], ['is', at('Van', -120, 0) + ' && Math.abs(s("Van").dir) === 180', 'After about 2.5 seconds it should stand at x -120, y 0 and point down.']] },
    { medal: 'silver', step: 4, text: 'All four parcels get to their doors', test: [['wait', 3.4], ['is', 's("Parcel 1").visible && !s("Parcel 2").visible', 'Parcel 1 should be out, parcel 2 still in the van.'], ['wait', 8], ['is', at('Parcel 1', -158, -8) + ' && ' + at('Parcel 2', -60, -100) + ' && ' + at('Parcel 3', 82, -8) + ' && ' + at('Parcel 4', 158, 112), 'Now all four parcels should be at their doors.']] },
    { medal: 'silver', step: 6, text: 'The van backs into the parking place', test: [['until', at('Van', -60, 0, 6), 22, 'The van should end in the parking place at x -60, y 0.'], ['is', 'Math.abs(s("Van").dir) < 5', 'It should point up, because it came in backwards.']] },
    { medal: 'silver', step: 7, text: 'The ice cream truck drives at the same time', test: [['wait', 3], ['is', 's("Ice Cream").x < 100 && s("Van").y < 50', 'After 3 seconds both should be on their way.'], ['until', at('Ice Cream', 210, -60, 12), 18, 'The truck should end on the right side, at y -60.']] },
    { medal: 'gold', step: 7, text: 'The two cars never come close', test: [['is', '(window.m = 999, window.far = 0, true)', 'Both cars should be on the map.'], ['bot', '(window.m = Math.min(window.m ?? 999, dist("Van", "Ice Cream")), window.far = Math.max(window.far ?? 0, Math.abs(s("Ice Cream").x - 215)), [])', 16], ['is', 'window.far > 300', 'The truck should really drive.'], ['is', 'window.m > 48', 'They came closer than 48 steps. Let one of them wait.']] },
  ],
  play: [['wait', 2.7], ['shot'], ['wait', 5.4], ['shot'], ['wait', 3], ['shot'], ['until', at('Van', -60, 0, 6), 14, 'parked'], ['wait', 0.5], ['shot'], ['flag'], ['wait', 2.7], ['is', at('Van', -120, 0), 'again']],
}
