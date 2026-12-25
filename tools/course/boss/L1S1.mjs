import { C, lite, pic, star } from '../../art/draw.mjs'
const party = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#3B1470', '#B4327E']).rect(0, 0, 480, 36, 0, ['#FFD866', '#F08C2E']); for (let i = 0; i < 9; i++) p.path(`M${i * 60 - 30} 36Q${i * 60} 66 ${i * 60 + 30} 36Z`, ['#FFC83D', '#E0701A'])
  for (let i = 0; i < 70; i++) p.rect((i * 97 + 13) % 470, 60 + (i * 53) % 190, 7, 4, 1, ['#FFC83D', '#34D399', '#38BDF8', '#FF6AC6', '#FFFFFF'][i % 5])
  p.path('M0 262H480V360H0Z', ['#C98B4C', '#8A5530']); for (let i = 1; i < 6; i++) p.line(0, 262 + i * i * 3.6, 480, 262 + i * i * 3.6, 'rgba(70,35,10,0.35)', 2)
  for (let i = 0; i < 8; i++) p.circ(30 + i * 60, 349, 8, ['#FFF6CF', '#FFC83D', 'r'])
})
const PLACE = { Ballerina: -135, Monkey: -45, Parrot: 45, Wizard: 135 }
// the last part is the same for all: walk in, bow in the same second, dance in the encore
const finale = (who, y, bow = 'wait 1.5 seconds') => `glide 1 secs to x: ${PLACE[who]} y: ${y}
turn right 20 degrees
${bow}
turn left 20 degrees`
const encore = (who, y, look) => `
when backdrop switches to [Party Stage]
wait 2 seconds
switch costume to [${look}]
glide 0.4 secs to x: ${PLACE[who]} y: ${y + 50}
glide 0.4 secs to x: ${PLACE[who]} y: ${y}
glide 0.4 secs to x: ${PLACE[who]} y: ${y + 50}
glide 0.4 secs to x: ${PLACE[who]} y: ${y}`
const at = (n) => `s('${n}')`, near = (n) => `Math.abs(${at(n)}.x) < 60 && ${at(n)}.visible && Math.abs(s('Spot Beam').x - ${at(n)}.x) < 70`
export default {
  id: 'L1S1', title: 'Opening Night', idea: 'Seven scripts start at the same moment. Only their waits make a show out of them.',
  story: 'Tonight the curtain goes up for the first time. Four stars, one spot of light, and nobody may come too early or too late. You are the stage manager!', how: 'Click the green flag and watch. After the show, click the star on the closed curtain for an encore.',
  power: [['glide 1 secs to x: y:', 'walks smoothly to a place'], ['when backdrop switches to', 'starts all scripts of the encore'], ['show / hide', 'on the stage or behind it']],
  scenes: { 'Party Stage': party }, backdrops: ['Show Stage', 'Party Stage'],
  art: { Encore: { costumes: { encore: pic(120, 120, (p) => p.poly(star(60, 60, 56, 0.55, 5), [lite(C.gold, 0.5), C.gold], C.ink, 3.5).text('ENCORE', 60, 69, 14.5, '#7A2A05')) } } },
  stage: { sounds: ['Drum Roll', 'Goal Cheer', 'Cymbal Crash'], code: `
when green flag clicked
switch backdrop to [Show Stage]
start sound [Drum Roll]
wait 3 seconds
start sound [Cymbal Crash]
wait 33 seconds
start sound [Goal Cheer]

when backdrop switches to [Party Stage]
start sound [Drum Roll]
wait 2 seconds
start sound [Goal Cheer]` },
  sprites: [
    { name: 'Spot Beam', from: 'Spot Beam', x: 0, y: 10, size: 95, give: `
when green flag clicked
set [ghost] effect to 55`, code: `
when green flag clicked
go to x: -170 y: 10
wait 3 seconds
glide 1.5 secs to x: 0 y: 10
wait 6.5 seconds
glide 1 secs to x: 120 y: 10
glide 1 secs to x: 0 y: 10
wait 6 seconds
glide 1 secs to x: -120 y: 10
glide 1 secs to x: 0 y: 10
wait 6 seconds
glide 1 secs to x: 120 y: 10
glide 1 secs to x: 0 y: 10` },
    { name: 'Ballerina', from: 'Ballerina', x: -60, y: -45, size: 95, sounds: ['Fairydust'], code: `
when green flag clicked
hide
go to x: -260 y: -45
switch costume to [ballerina-a]
wait 3 seconds
show
glide 1.5 secs to x: 0 y: -45
start sound [Fairydust]
switch costume to [ballerina-b]
glide 1.3 secs to x: 50 y: -10
switch costume to [ballerina-c]
glide 1.3 secs to x: -50 y: -10
switch costume to [ballerina-d]
glide 1.3 secs to x: 0 y: -45
say [Ta-da!] for 1.6 seconds
glide 1 secs to x: 260 y: -45
hide
wait 25 seconds
show
${finale('Ballerina', -45, 'say [Thank you!] for 1.5 seconds')}
${encore('Ballerina', -45, 'ballerina-b')}` },
    { name: 'Monkey', from: 'Monkey', x: 60, y: -55, size: 70, sounds: ['Boing'], code: `
when green flag clicked
hide
go to x: 260 y: -50
switch costume to [monkey-a]
wait 11 seconds
show
glide 1.5 secs to x: 0 y: -50
start sound [Boing]
switch costume to [monkey-b]
glide 0.8 secs to x: 0 y: 70
turn right 180 degrees
wait 0.7 seconds
turn right 180 degrees
glide 0.8 secs to x: 0 y: -50
switch costume to [monkey-c]
say [Ooh ooh! Easy!] for 3.2 seconds
glide 1 secs to x: 260 y: -50
hide
wait 17 seconds
show
${finale('Monkey', -50)}
${encore('Monkey', -50, 'monkey-b')}` },
    { name: 'Parrot', from: 'Parrot', x: 0, y: 60, size: 62, sounds: ['Bird'], code: `
when green flag clicked
hide
go to x: -260 y: 100
switch costume to [parrot-a]
wait 19 seconds
show
start sound [Bird]
glide 1.5 secs to x: -40 y: 50
switch costume to [parrot-b]
glide 1 secs to x: 80 y: 60
switch costume to [parrot-a]
glide 1 secs to x: 50 y: -20
switch costume to [parrot-b]
glide 1 secs to x: 0 y: 30
say [Hello! Hello!] for 2.5 seconds
glide 1 secs to x: 260 y: 100
hide
wait 9 seconds
show
${finale('Parrot', -20)}
${encore('Parrot', -20, 'parrot-b')}` },
    { name: 'Wizard', from: 'Wizard', x: 150, y: -35, size: 66, sounds: ['Magic Spell'], code: `
when green flag clicked
hide
go to x: 260 y: -35
switch costume to [wizard-a]
wait 27 seconds
show
glide 1.5 secs to x: 0 y: -35
switch costume to [wizard-b]
start sound [Magic Spell]
say [Abra...] for 1.5 seconds
hide
wait 1 seconds
go to x: -60 y: -35
switch costume to [wizard-c]
show
say [Surprise!] for 3 seconds
glide 1 secs to x: 260 y: -35
hide
wait 1 seconds
show
${finale('Wizard', -40)}
${encore('Wizard', -40, 'wizard-b')}` },
    { name: 'Curtain Left', from: 'Curtain', costume: 'left', x: -300, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
wait 1 seconds
glide 2 secs to x: -205 y: 0
wait 36 seconds
glide 2 secs to x: 0 y: 0

when backdrop switches to [Party Stage]
glide 2 secs to x: -205 y: 0
wait 4 seconds
glide 2 secs to x: 0 y: 0` },
    { name: 'Curtain Right', from: 'Curtain', costume: 'right', x: 300, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
wait 1 seconds
glide 2 secs to x: 205 y: 0
wait 36 seconds
glide 2 secs to x: 0 y: 0

when backdrop switches to [Party Stage]
glide 2 secs to x: 205 y: 0
wait 4 seconds
glide 2 secs to x: 0 y: 0` },
    { name: 'Encore', from: 'Encore', x: 0, y: 0, visible: false, sounds: ['Collect'], code: `
when green flag clicked
hide
wait 41.5 seconds
show

when this sprite clicked
start sound [Collect]
hide
switch backdrop to [Party Stage]
wait 8.5 seconds
switch backdrop to [Show Stage]
show` },
  ],
  steps: [
    { title: 'The curtains', do: 'Both curtains jump to the middle, wait 1 second and glide open. Left goes to x -205, right to x 205. They do it at the same time because both start with the flag.', code: 'go to x: 0 y: 0\nwait 1 seconds\nglide 2 secs to x: -205 y: 0' },
    { title: 'Act 1: Ballerina', do: 'She hides, waits 3 seconds, shows and glides in. Costumes and short glides make her dance. Then she says her line and glides out.' },
    { title: 'Make a time table', do: 'Every act takes 8 seconds. So the acts begin at 3, 11, 19 and 27. This number is the first wait of each performer.' },
    { title: 'Three more acts', do: 'Monkey flips, Parrot flies a loop, Wizard hides and shows at another place. Give each one its own first wait and its own moves.' },
    { title: 'The spot of light', do: 'The beam has its own time table: glide to the side where the next star comes in, then back to the middle with them.' },
    { title: 'Bow together', do: 'At 36 seconds all four come back. Count the seconds in each script, so that they bow in the same second.' },
    { title: 'Curtain and encore', do: 'The curtains glide shut. Then a star shows. A click on it switches the backdrop, and that starts the encore scripts of everybody.', code: 'when backdrop switches to [Party Stage]\nglide 2 secs to x: -205 y: 0' },
  ],
  hints: ['Write the time table on paper: who is on the stage from which second to which second?', 'Somebody comes too late? Add up all waits, glides and says in this script.', 'Say for 2 seconds is a wait too.', 'At the start put everybody back: place, costume, direction.'],
  extra: ['Add a fifth star between act 2 and act 3. Which numbers must change?', 'Let the beam change its color for each act.', 'Add a host who says the name of every star.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The curtains glide open', test: [['wait', 0.4], ['is', 's("Curtain Left").x > -30 && s("Curtain Right").x < 30', 'At the start the curtains should be shut.'], ['wait', 3.2], ['is', 's("Curtain Left").x < -190 && s("Curtain Right").x > 190', 'After 3 seconds both curtains should be open.']] },
    { medal: 'bronze', step: 2, text: 'Ballerina dances first, all others wait', test: [['wait', 6.5], ['is', 's("Ballerina").visible && Math.abs(s("Ballerina").x) < 70', 'Ballerina should dance in the middle now.'], ['is', '!s("Monkey").visible && !s("Parrot").visible && !s("Wizard").visible', 'The others should still be hidden.']] },
    { medal: 'silver', step: 4, text: 'Four acts, one after the other', test: [['wait', 14.5], ['is', 's("Monkey").visible && !s("Ballerina").visible && !s("Parrot").visible', 'After 14 seconds only Monkey should be on the stage.'], ['wait', 7.5], ['is', 's("Parrot").visible && !s("Monkey").visible && !s("Wizard").visible', 'After 22 seconds only Parrot should be there.'], ['until', 's("Wizard").visible', 8, 'Then Wizard should come.'], ['wait', 1], ['is', '!s("Parrot").visible && !s("Ballerina").visible', 'Wizard should be alone on the stage.']] },
    { medal: 'silver', step: 5, text: 'The light is always on the star', test: [['wait', 6], ['is', near('Ballerina'), 'The beam should be on Ballerina.'], ['wait', 8], ['is', near('Monkey'), 'The beam should be on Monkey.']] },
    { medal: 'gold', step: 6, text: 'All four bow in the same second', test: [['wait', 34], ['until', '["Ballerina", "Monkey", "Parrot", "Wizard"].every((n) => s(n).visible && s(n).dir !== 90)', 6, 'All four should be on the stage and bow together.']] },
    { medal: 'gold', step: 7, text: 'Curtain shut, a click brings an encore', test: [['wait', 38], ['until', 's("Encore").visible', 9, 'The star should show at the end.'], ['is', 's("Curtain Left").x > -30', 'The curtain should be shut again.'], ['click', 'Encore'], ['wait', 3.5], ['is', 'backdrop() === "Party Stage" && s("Curtain Left").x < -190 && s("Monkey").visible && s("Wizard").visible', 'The encore should open the curtain with all four on the stage.']] },
  ],
  play: [['wait', 6.2], ['shot'], ['wait', 7.8], ['shot'], ['wait', 7.5], ['shot'], ['wait', 16.2], ['shot'], ['until', 's("Encore").visible', 9, 'the end'], ['shot'], ['click', 'Encore'], ['wait', 4.2], ['shot'], ['until', 's("Encore").visible', 9, 'encore ends'], ['click', 'Encore'], ['wait', 1], ['is', 'backdrop() === "Party Stage"', 'again'], ['flag'], ['wait', 5], ['is', 'backdrop() === "Show Stage" && s("Ballerina").visible && !s("Wizard").visible', 'flag']],
}
