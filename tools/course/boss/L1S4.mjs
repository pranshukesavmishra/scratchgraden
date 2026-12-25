import { C, lite, pic, star } from '../../art/draw.mjs'
const desk = pic(460, 100, (p) => p.path('M20 14H440L420 92H40Z', ['#F6F3FF', '#C5BDEB'], C.ink, 2.5).rect(10, 2, 440, 18, 9, ['#FF6AC6', '#C8297F'], C.ink, 2.5).rect(50, 40, 360, 6, 3, '#8E7FE0').poly(star(230, 64, 18), '#FFC83D', C.ink, 2).text('STAR', 170, 74, 26, '#5B45B0').text('NEWS', 294, 74, 26, '#5B45B0'))
const bar = pic(480, 30, (p) => p.rect(0, 0, 480, 30, 0, '#C8297F').rect(0, 0, 480, 3, 0, '#FFC83D'))
const ticker = pic(900, 30, (p) => p.text('GIANT DONUT AT THE BEACH    +    TOMORROW SUN ALL DAY    +    SUGAR IS SOLD OUT IN TOWN', 450, 21, 17, '#FFFFFF'))
const sun = pic(70, 70, (p) => p.poly(star(35, 35, 32, 0.72, 12), ['#FFE680', '#F59E0B'], C.ink, 2.5).circ(35, 35, 17, [lite(C.gold, 0.5), C.gold], C.ink, 2).circ(29, 33, 2.4, C.ink).circ(41, 33, 2.4, C.ink).path('M28 40Q35 46 42 40', null, C.ink, 2.2))
const studio = (code) => `
when backdrop switches to [News Room]
show

when backdrop switches to [Beach Malibu]
hide

when green flag clicked
${code}`
export default {
  id: 'L1S4', title: 'Breaking News', idea: 'A script table: who speaks from which second to which second. And every line stays long enough to read.',
  story: 'The camera is on! A donut as big as a house lies at the beach, and the reporter is there. Everything is planned to the second, until something falls down.', how: 'Click the green flag. The show takes 40 seconds.',
  power: [['when backdrop switches to', 'shows or hides everybody in the studio'], ['glide 1 secs to x: y:', 'moves smoothly'], ['switch backdrop to', 'cuts to the beach and back']],
  backdrops: ['News Room', 'Beach Malibu'],
  art: { Desk: { costumes: { desk } }, Bar: { costumes: { bar } }, Ticker: { costumes: { ticker } }, Sun: { costumes: { sun } } },
  stage: { sounds: ['Zoop'], code: `
when green flag clicked
switch backdrop to [News Room]
start sound [Zoop]
wait 8 seconds
switch backdrop to [Beach Malibu]
wait 9 seconds
switch backdrop to [News Room]
wait 16.7 seconds
switch backdrop to [Beach Malibu]
wait 3 seconds
switch backdrop to [News Room]` },
  sprites: [
    { name: 'Sun', from: 'Sun', x: 100, y: 105, sounds: ['Clang'], code: studio(`go to x: 100 y: 105
point in direction 90
wait 22 seconds
turn right 20 degrees
wait 0.3 seconds
glide 0.5 secs to x: 110 y: -70
start sound [Clang]
wait 3.7 seconds
glide 1.5 secs to x: 100 y: 105
turn left 20 degrees`) },
    { name: 'Anchor', from: 'Abby', x: -130, y: 25, size: 90, code: studio(`switch costume to [abby-a]
say [Good evening! This is Star News.] for 3 seconds
switch costume to [abby-b]
say [A donut as big as a house is at the beach!] for 3 seconds
say [Ben, what do you see?] for 2 seconds
wait 9 seconds
switch costume to [abby-c]
say [Well... now the weather!] for 2 seconds
wait 12 seconds
switch costume to [abby-b]
say [Ben, did you stop the donut?] for 2.5 seconds
wait 3.5 seconds
switch costume to [abby-d]
say [Good night, and sleep well!] for 2.5 seconds`) },
    { name: 'Weather Host', from: 'Dani', costume: 'Dani-b', x: -5, y: 5, size: 90, code: studio(`switch costume to [Dani-b]
wait 19 seconds
say [Tomorrow the sun will be up all day.] for 3 seconds
say [Oops! The sun fell down.] for 2.5 seconds
wait 4.2 seconds
change y by 10
say [Thank you, camera robot!] for 2 seconds
change y by -10`) },
    { name: 'Desk', from: 'Desk', x: 0, y: -100, code: studio('go to x: 0 y: -100') },
    { name: 'Camera Robot', from: 'Drone', x: -200, y: 130, size: 90, sounds: ['Computer Beep'], code: studio(`go to x: -200 y: 130
switch costume to [drone-a]
wait 25 seconds
think [This is a job for me!] for 0.8 seconds
start sound [Computer Beep]
switch costume to [drone-calm]
glide 0.7 secs to x: 110 y: -30
glide 1.5 secs to x: 100 y: 145
glide 1 secs to x: -200 y: 130
switch costume to [drone-a]`) },
    { name: 'Donut', from: 'Donut', x: 90, y: -20, size: 260, visible: false, sounds: ['Low Whoosh', 'Chomp'], code: `
when backdrop switches to [Beach Malibu]
show

when backdrop switches to [News Room]
hide

when green flag clicked
hide
set size to 260 %
go to x: 90 y: -20
point in direction 90
wait 13 seconds
start sound [Low Whoosh]
turn right 60 degrees
glide 1 secs to x: 150 y: -30
turn right 60 degrees
glide 1 secs to x: 230 y: -40
wait 18.5 seconds
set size to 60 %
go to x: 20 y: -60
start sound [Chomp]` },
    { name: 'Reporter', from: 'Ben', x: -130, y: -50, size: 85, visible: false, code: `
when backdrop switches to [Beach Malibu]
show

when backdrop switches to [News Room]
hide

when green flag clicked
hide
switch costume to [ben-a]
go to x: -130 y: -50
wait 8 seconds
say [It is huge! It smells like sugar.] for 3 seconds
think [I am so hungry...] for 2 seconds
switch costume to [ben-b]
say [Oh no! It is rolling away!] for 2 seconds
switch costume to [ben-c]
glide 1 secs to x: 60 y: -50
say [Stop that donut!] for 1 seconds
wait 16.8 seconds
switch costume to [ben-d]
go to x: -60 y: -50
say [Yes! I stopped it with my mouth.] for 3 seconds` },
    { name: 'Bar', from: 'Bar', x: 0, y: -165 },
    { name: 'Ticker', from: 'Ticker', x: 200, y: -165, code: `
when green flag clicked
go to x: 660 y: -165
glide 19 secs to x: -660 y: -165
go to x: 660 y: -165
glide 19 secs to x: -660 y: -165` },
  ],
  steps: [
    { title: 'Write the script table', do: 'Write down who says what, and from which second to which second. A short line needs 2 seconds, a longer one 3. No two people speak at once.' },
    { title: 'The anchor opens the show', do: 'Three lines, one after the other, 8 seconds in all. Change the costume for a new pose.', code: 'say [Good evening! This is Star News.] for 3 seconds' },
    { title: 'Cut to the beach', do: 'The stage has its own time table: 8 seconds studio, 9 seconds beach, then back. This is the clock for all others.' },
    { title: 'Who is where?', do: 'Everybody in the studio shows when the backdrop is News Room and hides at the beach. For reporter and donut it is the other way round.', code: 'when backdrop switches to [Beach Malibu]\nhide' },
    { title: 'The reporter', do: 'Ben waits 8 seconds, says one line, thinks one, and then the donut rolls away. The donut must start in the same second as his cry.' },
    { title: 'Something goes wrong', do: 'At 22 seconds the sun falls from the weather map. The camera robot thinks, flies there and carries it up. Sun and robot move up at the same time.' },
    { title: 'The end of the show', do: 'The anchor asks, one more cut to the beach, the funny answer, and good night. Add up the seconds in each script again.' },
    { title: 'The ticker', do: 'The long text starts far right and glides far left in 19 seconds, two times. It does not care about the scenes.' },
  ],
  hints: ['Two people talk at the same time? Add up all seconds in both scripts up to this line.', 'think is for things nobody else should hear.', 'say for 3 seconds also makes the script wait 3 seconds.', 'Read each line aloud, slowly. That is how long it must stay.'],
  extra: ['Add a sports host with two lines after the weather.', 'Let the camera robot say something at the very end.', 'Add a second cut to another place in the world.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The anchor starts the show with three lines', test: [['wait', 0.5], ['is', 's("Anchor").visible && String(s("Anchor").saying).length > 5', 'The anchor should speak at once.'], ['wait', 3], ['is', 'String(s("Anchor").saying).length > 5', 'After 3 seconds the next line should come.'], ['wait', 3], ['is', '/Ben/.test(s("Anchor").saying)', 'The third line should ask Ben.']] },
    { medal: 'silver', step: 4, text: 'A clean cut to the beach', test: [['wait', 9], ['is', 'backdrop() === "Beach Malibu" && s("Reporter").visible && s("Donut").visible', 'After 8 seconds we should see reporter and donut at the beach.'], ['is', '!s("Anchor").visible && !s("Desk").visible && !s("Weather Host").visible', 'Nobody from the studio should be left at the beach.'], ['until', 'backdrop() === "News Room" && s("Desk").visible && !s("Reporter").visible', 12, 'Then we should be back in the studio.']] },
    { medal: 'silver', step: 5, text: 'The donut rolls when Ben cries out', test: [['wait', 12], ['is', '(window.dx = s("Donut").x, true) && s("Reporter").visible', 'Ben should be at the beach now.'], ['wait', 2.6], ['is', 's("Donut").x > window.dx + 30', 'The donut should roll away.']] },
    { medal: 'gold', step: 6, text: 'The sun falls and the robot brings it back', test: [['wait', 24.5], ['is', 's("Sun").y < 0 && s("Sun").visible', 'The sun should have fallen down.'], ['until', 's("Sun").y > 60 && Math.abs(s("Camera Robot").x - s("Sun").x) < 50', 7, 'The robot should carry the sun back up.'], ['until', 's("Sun").y > 100', 3, 'The sun should be at its old place.']] },
    { medal: 'gold', step: 7, text: 'Never two voices at once', test: [['is', '(window.two = 0, window.n = new Set(), true)', 'The show should start.'], ['bot', '(() => { const t = ["Anchor", "Weather Host", "Reporter", "Camera Robot"].filter((n) => s(n).visible && s(n).saying); if (t.length > 1) window.two++; t.forEach((n) => window.n.add(s(n).saying)); return [] })()', 40], ['is', 'window.n.size >= 13', 'The show should have at least 13 lines.'], ['is', 'window.two < 8', 'Two of them spoke at the same time.']] },
  ],
  play: [['wait', 4], ['shot'], ['wait', 5.5], ['shot'], ['wait', 5], ['shot'], ['wait', 8.7], ['shot'], ['wait', 4.4], ['shot'], ['wait', 7], ['shot'], ['until', '/night/.test(s("Anchor").saying)', 6, 'good night'], ['flag'], ['wait', 1], ['is', 'backdrop() === "News Room" && s("Anchor").visible && !s("Donut").visible', 'flag']],
}
