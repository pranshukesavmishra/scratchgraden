import { C, lite, dark, pic } from '../../art/draw.mjs'
const board = pic(150, 190, (p) => p.rect(3, 12, 144, 174, 14, ['#FFF6E0', '#EED9A8'], C.ink, 3).rect(50, 2, 50, 20, 7, '#8E97B8', C.ink, 2.5).text('ORDER', 75, 44, 20, '#6B4A12'))
const keys = pic(170, 150, (p) => { p.rect(3, 3, 164, 144, 14, 'rgba(20,16,56,0.8)', '#5DE2E7', 2.5); [['1', 'HEAD'], ['2', 'BODY'], ['3', 'LEGS'], ['SPACE', 'SEND']].forEach(([k, t], i) => { const w = i === 3 ? 62 : 28; p.rect(16, 14 + i * 32, w, 25, 6, ['#FFFFFF', '#C9CCEA'], C.ink, 2).text(k, 16 + w / 2, 32 + i * 32, 14, '#2A2459').text(t, w + 30, 33 + i * 32, 16, '#FFFFFF', { align: 'start' }) }) })
const tag = (t, c) => pic(130, 38, (p) => p.rect(2, 2, 126, 34, 11, [lite(c, 0.3), dark(c, 0.08)], C.ink, 2.6).text(t, 65, 26, 18, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1.2 }))
const part = (name, from, key, y, sound) => ({ name, from, x: -20, y, size: 100, rot: 'all around', sounds: [sound], code: `
when green flag clicked
go to x: -20 y: ${y}
point in direction 90
switch costume to [${name.toLowerCase()}-1]

when [${key}] key pressed
next costume
start sound [${sound}]

when I receive [right]
repeat 4
  turn right 12 degrees
  glide 0.1 secs to x: -20 y: ${y + 14}
  turn left 12 degrees
  glide 0.1 secs to x: -20 y: ${y}
end
glide 0.6 secs to x: 280 y: ${y}
switch costume to [${name.toLowerCase()}-1]
go to x: -280 y: ${y}
glide 0.6 secs to x: -20 y: ${y}

when I receive [wrong]
repeat 3
  change x by 12
  wait 0.05 seconds
  change x by -12
  wait 0.05 seconds
end` })
const target = (name, from, y, first, next) => ({ name, from, x: 165, y, size: 58, costume: `${from.split(' ')[1].toLowerCase()}-${first}`, code: `
when green flag clicked
switch costume to [${from.split(' ')[1].toLowerCase()}-${first}]

when I receive [right]
wait 1.1 seconds
${next}` })
const NAMES = ['Head', 'Body', 'Legs'], same = NAMES.map((n) => `s('${n}').number === s('Target ${n}').number`).join(' && ')
// the test player presses 1, 2, 3 until all parts fit
const mix = [['bot', `(() => { window.f = (window.f ?? 0) + 1; if (window.f % 6) return []; const k = ${JSON.stringify(NAMES)}.findIndex((n) => s(n).number !== s('Target ' + n).number); return k < 0 ? [] : [String(k + 1)] })()`, 5, same]]
const send = [...mix, ['wait', 0.2], ['key', 'space', 0.05], ['wait', 3.4]]
export default {
  id: 'L1S6', title: 'Robot Mixer', idea: 'Every costume has a number. If the numbers are the same, the parts are the same.',
  story: 'The factory can build 27 different robots from only 9 parts. Today four customers are waiting. Build exactly what the order shows!', how: '1 changes the head, 2 the body, 3 the legs. Space sends the robot.',
  power: [['if then else', 'two ways to go on'], ['([costume #] of [Target Head])', 'asks another sprite for its number'], ['broadcast [right]', 'calls all sprites at once']],
  backdrops: ['Robot Workshop'],
  art: { Order: { costumes: { board } }, Keys: { costumes: { keys } }, Counter: { costumes: { 'order one': tag('ORDER 1 / 4', '#8B72FF'), 'order two': tag('ORDER 2 / 4', '#38BDF8'), 'order three': tag('ORDER 3 / 4', '#FF8A3D'), 'order four': tag('ORDER 4 / 4', '#FF6AC6'), done: tag('ALL DONE!', '#22A86B') } }, Lamp: { costumes: { blue: tag('READY', '#5B5F7A'), good: tag('PERFECT', '#22A86B'), bad: tag('NO, LOOK!', '#FB4D5E') } } },
  sprites: [
    { name: 'Keys', from: 'Keys', x: -150, y: -20 },
    { name: 'Order', from: 'Order', x: 165, y: -10 },
    target('Target Head', 'Robot Head', 6, 2, 'next costume'),
    target('Target Body', 'Robot Body', -33, 3, 'next costume\nnext costume'),
    target('Target Legs', 'Robot Legs', -68, 1, 'if <([costume #] of [Counter]) < 4> then\n  next costume\nend'),
    part('Legs', 'Robot Legs', 3, -112, 'Clang'),
    part('Body', 'Robot Body', 2, -50, 'Low Boing'),
    part('Head', 'Robot Head', 1, 17, 'Pop'),
    { name: 'Counter', from: 'Counter', x: 165, y: 120, sounds: ['Win'], code: `
when green flag clicked
switch costume to [order one]

when I receive [right]
wait 1 seconds
next costume
if <(costume number) = 5> then
  start sound [Win]
  say [The factory is closed. Great work!]
end` },
    { name: 'Lamp', from: 'Lamp', x: -20, y: 120, sounds: ['Collect', 'Oops'], code: `
when green flag clicked
switch costume to [blue]

when [space] key pressed
if <<(costume number) = 1> and <([costume #] of [Counter]) < 5>> then
  if <<([costume #] of [Head]) = ([costume #] of [Target Head])> and <<([costume #] of [Body]) = ([costume #] of [Target Body])> and <([costume #] of [Legs]) = ([costume #] of [Target Legs])>>> then
    switch costume to [good]
    start sound [Collect]
    broadcast [right]
    wait 2.8 seconds
  else
    switch costume to [bad]
    start sound [Oops]
    broadcast [wrong]
    wait 0.8 seconds
  end
  switch costume to [blue]
end` },
  ],
  steps: [
    { title: 'Put the robot together', do: 'Head, body and legs are three sprites with the same x. Give each one its y so that they fit together, and costume 1 at the start.' },
    { title: 'Three keys', do: 'Key 1 gives the head its next costume, key 2 the body, key 3 the legs. After costume 3 comes 1 again. 3 times 3 times 3 is 27 robots!' },
    { title: 'The order', do: 'The small robot starts with head 2, body 3, legs 1. It has the same costumes in the same order as the big one. So the numbers tell what fits.' },
    { title: 'Compare', do: 'Space: the lamp asks for the costume numbers. Head like target head, and body like target body, and legs like target legs?', code: '<([costume #] of [Head]) = ([costume #] of [Target Head])>' },
    { title: 'Right!', do: 'The lamp sends the message right. All three parts dance in the same steps, drive out to the right and come in again from the left with costume 1.' },
    { title: 'Wrong!', do: 'With the message wrong the robot shakes its parts and stays. Nothing is lost, look again.' },
    { title: 'Four orders', do: 'After right the counter takes its next costume, then the target changes: next head, two times next body. The legs change only before order 4. So all four orders are different.' },
  ],
  hints: ['The robot falls apart when it dances? All three parts need exactly the same times.', 'The lamp works only when it is blue. So nobody can send twice.', 'Costume 3 and then next costume is costume 1 again.', 'Say aloud what you compare: head with head, body with body, legs with legs.'],
  extra: ['Add a fourth costume to each part. How many robots are there now?', 'Hide the order after 3 seconds, so that you have to remember it.', 'Add key 4 that mixes all parts at once.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Keys 1, 2 and 3 change the parts', test: [['wait', 0.4], ['is', 's("Head").number === 1 && s("Body").number === 1 && s("Legs").number === 1', 'All parts should start with costume 1.'], ['key', '1', 0.05], ['wait', 0.1], ['key', '3', 0.05], ['wait', 0.1], ['key', '3', 0.05], ['wait', 0.1], ['is', 's("Head").number === 2 && s("Body").number === 1 && s("Legs").number === 3', 'Key 1 should change only the head, key 3 only the legs.']] },
    { medal: 'silver', step: 6, text: 'A wrong robot shakes and stays', test: [['wait', 0.4], ['key', 'space', 0.05], ['until', 's("Lamp").costume === "bad"', 1, 'Robot 1 1 1 is wrong, so the lamp should be red.'], ['wait', 1.5], ['is', 's("Counter").number === 1 && Math.abs(s("Head").x - s("Legs").x) < 1 && s("Lamp").costume === "blue"', 'Order 1 should still be open and the robot should stand as before.']] },
    { medal: 'silver', step: 5, text: 'The right robot dances and drives out', test: [['wait', 0.4], ...mix, ['key', 'space', 0.05], ['until', 's("Lamp").costume === "good"', 1, 'All numbers fit, so the lamp should be green.'], ['until', 's("Body").x > 150', 3, 'The robot should drive out to the right.'], ['is', 'Math.abs(s("Head").x - s("Legs").x) < 8 && Math.abs(s("Head").x - s("Body").x) < 8', 'The three parts should stay together.'], ['wait', 1.4], ['is', 's("Head").number === 1 && Math.abs(s("Head").x + 20) < 3', 'A new robot with costume 1 should come in.']] },
    { medal: 'gold', step: 7, text: 'Four different orders, then all done', test: [['wait', 0.4], ['is', '(window.o = new Set(), window.t = () => ["Head", "Body", "Legs"].map((n) => s("Target " + n).number).join(""), window.o.add(window.t()), true)', 'The order should show a robot.'], ...send, ['is', '(window.o.add(window.t()), s("Counter").number === 2)', 'Then order 2 should come.'], ...send, ['is', '(window.o.add(window.t()), s("Counter").number === 3)', 'Then order 3 should come.'], ...send, ['is', '(window.o.add(window.t()), window.o.size === 4)', 'All four orders should be different.'], ...send, ['is', 's("Counter").costume === "done"', 'After four robots the counter should say ALL DONE.'], ['key', 'space', 0.05], ['wait', 0.3], ['is', 's("Lamp").costume === "blue"', 'Then space should do nothing.']] },
  ],
  play: [['wait', 0.4], ['key', '1', 0.05], ['wait', 0.2], ['shot'], ['key', 'space', 0.05], ['wait', 0.35], ['shot'], ['wait', 1], ...mix, ['key', 'space', 0.05], ['wait', 0.6], ['shot'], ['wait', 3], ...send, ...send, ...send, ['is', 's("Counter").costume === "done"', 'done'], ['shot'], ['flag'], ['wait', 0.4], ['is', 's("Counter").number === 1 && s("Target Head").number === 2 && s("Head").number === 1', 'flag']],
}
