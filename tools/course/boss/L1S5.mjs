import { C, lite, dark, pic } from '../../art/draw.mjs'
const glow = pic(130, 190, (p) => p.oval(65, 95, 64, 94, ['rgba(255,226,120,0.75)', 'rgba(255,226,120,0)', 'glow']))
const alarm = (c, t) => pic(110, 34, (p) => { p.rect(2, 2, 106, 30, 9, [lite(c, 0.25), dark(c, 0.15)], C.ink, 2.6).text(t, 55, 23, 16, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }) })
const wave = pic(44, 44, (p) => p.circ(22, 22, 6, '#5DE2E7', C.ink, 2).circ(22, 22, 13, null, 'rgba(93,226,231,0.9)', 3).circ(22, 22, 20, null, 'rgba(93,226,231,0.5)', 2.5))
const moon = pic(356, 40, (p) => p.path('M0 40V22Q60 6 120 16Q190 26 250 10Q310 2 356 18V40Z', ['#D7DAF0', '#8C90B8'], C.ink, 2).oval(80, 26, 14, 4, 'rgba(60,60,110,0.35)').oval(280, 22, 18, 5, 'rgba(60,60,110,0.35)').rect(210, 11, 60, 5, 2, '#FFC83D', C.ink, 1.5))
const trip = (from, to) => `go to x: ${from}\nshow\nstart sound [Computer Beep2]\nglide 2 secs to x: ${to}\nhide`
const G = '-150 y: -20', SHIP = '-110 y: 96'
export default {
  id: 'L1S5', title: 'Mission Control', idea: 'Two time lines, 2 seconds apart. An answer can only come after the radio signal has arrived.',
  story: 'Luna One wants to land on the moon. Every word flies 2 seconds to the ship and every answer 2 seconds back. Then a red light starts to blink!', how: 'Click the green flag. Watch the blue radio signal between ground and ship.',
  power: [['glide 2 secs to x: y:', 'the signal needs exactly 2 seconds'], ['repeat 8', 'lets the alarm blink'], ['show / hide', 'the signal is there only while it flies']],
  backdrops: ['Control Room'],
  art: { Glow: { costumes: { glow } }, Alarm: { costumes: { quiet: alarm('#5B5F7A', 'QUIET'), red: alarm('#FB4D5E', 'ALARM'), dark: alarm('#8A2436', 'ALARM'), good: alarm('#22A86B', 'ALL GOOD') } }, Signal: { costumes: { wave } }, Ground: { costumes: { moon } } },
  sprites: [
    { name: 'Moon Ground', from: 'Ground', x: 0, y: 25 },
    { name: 'Luna One', from: 'Lander', costumes: ['lander', 'burn'], x: 60, y: 130, size: 70, sounds: ['Low Whoosh', 'Win'], code: `
when green flag clicked
switch costume to [lander]
go to x: 60 y: 130
wait 12.5 seconds
switch costume to [burn]
start sound [Low Whoosh]
glide 2.5 secs to x: 60 y: 95
switch costume to [lander]
glide 0.3 secs to x: 45 y: 90
glide 0.3 secs to x: 75 y: 90
glide 0.3 secs to x: 60 y: 90
wait 12.1 seconds
switch costume to [burn]
glide 5 secs to x: 62 y: 56
switch costume to [lander]
start sound [Win]` },
    { name: 'Pilot', from: 'Kiran', costume: 'kiran-a', x: -120, y: 82, size: 48, code: `
when green flag clicked
wait 4.5 seconds
say [Loud and clear!] for 2 seconds
wait 6 seconds
say [I am going down now.] for 2 seconds
wait 13.5 seconds
say [Engine is cool again. Thank you!] for 2.5 seconds
wait 2.5 seconds
say [Luna One has landed!] for 2 seconds` },
    { name: 'Glow', from: 'Glow', x: -150, y: -60, code: `
when green flag clicked
go to x: -150 y: -60
wait 2.5 seconds
hide
wait 6 seconds
show
wait 2 seconds
hide
wait 4.5 seconds
go to x: 0 y: -60
show
wait 2 seconds
go to x: 150 y: -60
wait 2 seconds
go to x: -150 y: -60
wait 7 seconds
hide
wait 11 seconds
show
wait 2 seconds
go to x: 0 y: -60
wait 2 seconds
go to x: 150 y: -60` },
    { name: 'Captain', from: 'Avery', costume: 'avery-a', x: -150, y: -60, size: 80, code: `
when green flag clicked
go to x: -150 y: -60
say [Luna One, do you hear us?] for 2.5 seconds
wait 6 seconds
say [Good. Start the landing!] for 2 seconds
wait 8.5 seconds
say [Pull both levers! On NOW!] for 2.5 seconds
say [3... 2... 1...] for 1.5 seconds
wait 1 seconds
say [Luna One, try again!] for 2 seconds
wait 11 seconds
say [Welcome to the moon!] for 2 seconds` },
    { name: 'Dee', from: 'Dee', costume: 'dee-a', x: 0, y: -62, size: 80, code: `
when green flag clicked
go to x: 0 y: -62
wait 15 seconds
say [Red light! The fuel is low!] for 2 seconds
wait 6 seconds
say [NOW!] for 1 seconds
wait 15 seconds
say [We did it!] for 2 seconds` },
    { name: 'Devin', from: 'Devin', costume: 'devin-a', x: 150, y: -60, size: 80, code: `
when green flag clicked
go to x: 150 y: -60
wait 17 seconds
say [And the engine is too hot!] for 2 seconds
wait 4 seconds
say [NOW!] for 1 seconds
wait 17 seconds
say [Moon cake for everyone!] for 2 seconds` },
    { name: 'Lever Dee', from: 'Lever', costume: 'off', x: 60, y: -120, sounds: ['Clang'], code: `
when green flag clicked
switch costume to [off]
wait 23 seconds
switch costume to [on]
start sound [Clang]` },
    { name: 'Lever Devin', from: 'Lever', costume: 'off', x: 205, y: -120, sounds: ['Clang'], code: `
when green flag clicked
switch costume to [off]
wait 23 seconds
switch costume to [on]
start sound [Clang]` },
    { name: 'Alarm', from: 'Alarm', costume: 'quiet', x: 0, y: 165, sounds: ['Alert', 'Collect'], code: `
when green flag clicked
switch costume to [quiet]
wait 15 seconds
start sound [Alert]
repeat 8
  switch costume to [red]
  wait 0.5 seconds
  switch costume to [dark]
  wait 0.5 seconds
end
switch costume to [good]
start sound [Collect]` },
    { name: 'Signal', from: 'Signal', x: -150, y: -20, visible: false, sounds: ['Computer Beep2'], code: `
when green flag clicked
hide
wait 2.5 seconds
${trip(G, SHIP)}
wait 2 seconds
${trip(SHIP, G)}
wait 2 seconds
${trip(G, SHIP)}
wait 13.5 seconds
${trip(G, SHIP)}
wait 7 seconds
${trip(SHIP, G)}` },
  ],
  steps: [
    { title: 'Make two time lines', do: 'Draw two lines on paper, ground and ship. A word that ends at second 2.5 on the ground arrives at 4.5 in the ship. Only then can the pilot answer.' },
    { title: 'First talk', do: 'The captain asks for 2.5 seconds. The pilot waits 4.5 seconds and answers for 2. The answer arrives at 8.5. So the captain goes on then.', code: 'wait 4.5 seconds\nsay [Loud and clear!] for 2 seconds' },
    { title: 'The radio signal', do: 'The signal shows when somebody stops speaking and glides to the other side in exactly 2 seconds. Then it hides again.' },
    { title: 'Going down', do: 'At 12.5 the order has arrived. The ship burns and glides down. At 15 it shakes a little and stops.' },
    { title: 'Alarm!', do: 'At 15 the lamp starts to blink: red for half a second, dark for half a second, 8 times. Dee and Devin tell what is wrong, one after the other.' },
    { title: 'Both at second 23', do: 'The captain counts down. Dee and Devin both say NOW, and both levers move in the same second. Add up the waits in all four scripts!' },
    { title: 'Landing', do: 'The captain sends a new order at 24. It arrives at 28. The ship lands, and 2 seconds after the pilot has told it, the ground cheers.' },
    { title: 'Who is speaking?', do: 'A yellow glow stands behind the one who speaks on the ground. It has its own time table with go to and wait.' },
  ],
  hints: ['Way there and back again: 4 seconds pass before you can hear an answer.', 'NOW comes too early for one of them? Add up all seconds of that script. It must be 23.', 'say for 2 seconds counts as 2 seconds of waiting.', 'If you change one line, all later waits of this script must change too.'],
  extra: ['Make the way longer: Mars, with 5 seconds each way.', 'Add a second ship that only listens and then answers too.', 'Let the alarm go off twice.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The pilot answers only after 2 seconds', test: [['wait', 1], ['is', '/hear/.test(s("Captain").saying)', 'The captain should ask first.'], ['wait', 2.4], ['is', '!s("Pilot").saying', 'The question is still on its way, so the pilot must be quiet.'], ['until', 's("Pilot").saying', 2, 'About 4.5 seconds after the flag the pilot should answer.']] },
    { medal: 'silver', step: 3, text: 'A signal flies up and an answer flies down', test: [['wait', 3.5], ['is', 's("Signal").visible && s("Signal").y > -10 && s("Signal").y < 90', 'After the question the signal should be on its way up.'], ['wait', 1.6], ['is', '!s("Signal").visible', 'When it has arrived it should hide.'], ['until', 's("Signal").visible', 3, 'After the answer a signal should fly back.'], ['wait', 1], ['is', 's("Signal").y > -10 && s("Signal").y < 90', 'It should need 2 seconds for the way down.']] },
    { medal: 'silver', step: 5, text: 'The alarm blinks and the ship stops', test: [['wait', 16], ['is', '["red", "dark"].includes(s("Alarm").costume)', 'At second 16 the alarm should blink.'], ['is', 's("Luna One").y > 80 && s("Luna One").y < 125', 'The ship should have stopped halfway.']] },
    { medal: 'gold', step: 6, text: 'Both levers move in the same second', test: [['wait', 22], ['is', 's("Lever Dee").costume === "off" && s("Lever Devin").costume === "off"', 'Before the countdown is over no lever may move.'], ['until', 's("Lever Dee").costume === "on" || s("Lever Devin").costume === "on"', 3, 'At second 23 the levers should move.'], ['wait', 0.15], ['is', 's("Lever Dee").costume === "on" && s("Lever Devin").costume === "on" && s("Dee").saying === s("Devin").saying', 'Both must act in the same second and say NOW together.']] },
    { medal: 'gold', step: 7, text: 'The ship lands, the ground hears it 2 seconds later', test: [['until', 's("Pilot").saying && /landed/.test(s("Pilot").saying)', 37, 'The pilot should tell that the ship has landed.'], ['is', 's("Luna One").y < 60', 'The ship should stand on the moon.'], ['wait', 3], ['is', '!s("Captain").saying', 'The captain cannot know it yet.'], ['until', '/moon/.test(s("Captain").saying)', 2.5, 'When the signal arrives the captain should cheer.']] },
  ],
  play: [['wait', 3.7], ['shot'], ['wait', 1.6], ['shot'], ['wait', 12.6], ['shot'], ['wait', 5.6], ['shot'], ['until', '/landed/.test(s("Pilot").saying)', 14, 'landed'], ['wait', 0.5], ['shot'], ['until', '/cake/.test(s("Devin").saying)', 12, 'cake'], ['shot'], ['flag'], ['wait', 1], ['is', 's("Alarm").costume === "quiet" && s("Lever Dee").costume === "off"', 'flag']],
}
