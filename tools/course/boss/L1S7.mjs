import { C, lite, pic, star } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { put } from './kit.mjs'
// hands that point to the right: direction 0 is 12 o'clock, 30 is 1 o'clock, 60 is 2 o'clock
const hand = (n) => pic(240, 240, (p) => put(p, things.Needle.costumes[n], 120, 120, 1, 90))
const sky = (a, b, d) => pic(84, 104, (p) => { p.rect(3, 3, 78, 98, 36, [a, b], '#4A2D17', 5); d(p); p.path('M42 5V99M5 58H79', null, '#4A2D17', 4) })
const stars = (p) => [[20, 34], [56, 26], [64, 74], [26, 80]].forEach(([x, y]) => p.poly(star(x, y, 5), '#FFE680'))
const house = pic(84, 96, (p) => p.path('M4 40L42 6L80 40Z', ['#FB7A5A', '#C2410C'], C.ink, 3).rect(12, 40, 60, 50, 6, ['#E0A15E', '#9A5B26'], C.ink, 3).circ(42, 64, 17, '#2B1408', C.ink, 2.5).rect(30, 84, 24, 5, 2, '#5A2A12'))
const bird = (open) => pic(56, 44, (p) => p.path('M8 24Q8 6 26 6Q42 6 42 22Q42 38 24 38Q8 38 8 24Z', [lite(C.sky, 0.35), C.sky], C.ink, 2.4).circ(31, 17, 3, C.ink).path(open ? 'M40 14L54 10L42 20ZM42 22L53 28L40 25Z' : 'M41 17L54 21L41 25Z', '#FF9F1C', C.ink, 1.8).path('M12 24Q20 34 28 24Q20 20 12 24Z', '#0EA5E9', C.ink, 1.6))
const pendulum = pic(60, 260, (p) => p.rect(27, 130, 6, 86, 3, '#C98B4C', C.ink, 1.8).circ(30, 224, 22, ['#FFE680', '#E0901A', 'r'], C.ink, 3).circ(24, 217, 6, 'rgba(255,255,255,0.6)'))
const bell = pic(90, 84, (p) => p.circ(45, 74, 8, '#8A5426', C.ink, 2.5).path('M12 68Q22 58 22 38Q22 12 45 12Q68 12 68 38Q68 58 78 68Z', ['#FFE680', '#E0901A'], C.ink, 3).circ(45, 10, 6, '#E0901A', C.ink, 2.5).path('M32 26Q30 40 28 54', null, 'rgba(255,255,255,0.7)', 5))
const hour = (n) => ['until', `s('Hour Hand').dir === ${n * 30}`, 12, `The short hand should come to ${n} o'clock.`]
export default {
  id: 'L1S7', title: 'Clock Tower', idea: 'A loop inside a loop: 12 jumps make one hour, 4 hours make the evening.',
  story: 'High up in the old tower the clock wakes up at noon. Every hour the bell rings, the bird calls and the sky gets darker. And at one o\'clock a mouse comes by...', how: 'Click the green flag and listen. How often does the bell ring?',
  power: [['broadcast [hour] and wait', 'calls bell, bird and window, then waits for them'], ['([direction] of [Hour Hand])', 'tells which hour it is'], ['glide 1 secs to x: y:', 'lets the mouse run up']],
  backdrops: ['Clock Tower'],
  art: { Hands: { costumes: { long: hand('long'), short: hand('short'), thin: hand('thin') } }, Window: { costumes: { noon: sky('#7CCBFF', '#DDF4FF', (p) => p.circ(56, 30, 11, '#FFE066')), afternoon: sky('#8FC9FF', '#FFE3B8', (p) => p.circ(60, 48, 11, '#FFC83D')), evening: sky('#FF9A6B', '#FFD9A0', (p) => p.circ(60, 72, 11, '#FF6A3D')), dusk: sky('#5B3FA0', '#E27BA8', (p) => p.poly(star(24, 30, 5), '#FFE680')), night: sky('#120C3A', '#2E2A72', (p) => { stars(p); p.path('M58 40A13 13 0 1 0 66 60A11 11 0 0 1 58 40Z', '#FFE9A8') }) } }, House: { costumes: { house } }, Bird: { costumes: { shut: bird(0), open: bird(1) } }, Pendulum: { costumes: { pendulum } }, Bell: { costumes: { bell } } },
  sprites: [
    { name: 'Window', from: 'Window', x: -196, y: 100, code: `
when green flag clicked
switch costume to [noon]

when I receive [hour]
next costume` },
    { name: 'Pendulum', from: 'Pendulum', x: -196, y: 40, size: 90, rot: 'all around', code: `
when green flag clicked
point in direction 72
repeat 26
  repeat 18
    turn right 2 degrees
  end
  repeat 18
    turn left 2 degrees
  end
end
point in direction 90` },
    { name: 'Bell', from: 'Bell', x: 198, y: -96, rot: 'all around', sounds: ['Ship Bell'], code: `
when green flag clicked
point in direction 90

when I receive [hour]
wait 0.3 seconds
repeat (([direction] of [Hour Hand]) / 30)
  start sound [Ship Bell]
  repeat 3
    turn right 12 degrees
    wait 0.05 seconds
    turn left 24 degrees
    wait 0.05 seconds
    turn right 12 degrees
  end
  wait 0.3 seconds
end` },
    { name: 'Bird', from: 'Bird', x: 196, y: 98, size: 70, visible: false, sounds: ['Chirp'], code: `
when green flag clicked
hide
switch costume to [shut]
go to x: 196 y: 98

when I receive [hour]
show
glide 0.3 secs to x: 150 y: 74
repeat 2
  switch costume to [open]
  start sound [Chirp]
  wait 0.25 seconds
  switch costume to [shut]
  wait 0.2 seconds
end
glide 0.3 secs to x: 196 y: 98
hide

when I receive [good night]
show
glide 0.5 secs to x: 150 y: 74
say [Good night!] for 3 seconds` },
    { name: 'House', from: 'House', x: 198, y: 116 },
    { name: 'Hour Hand', from: 'Hands', costume: 'short', x: 0, y: 0, dir: 0, rot: 'all around', code: `
when green flag clicked
point in direction 0

when I receive [hour]
repeat 6
  turn right 5 degrees
end` },
    { name: 'Minute Hand', from: 'Hands', costume: 'long', x: 0, y: 0, dir: 0, rot: 'all around', sounds: ['Clock Ticking', 'Wood Tap'], code: `
when green flag clicked
point in direction 0
wait 0.5 seconds
repeat 4
  repeat 12
    broadcast [round] and wait
    turn right 30 degrees
    start sound [Wood Tap]
  end
  broadcast [hour] and wait
end
broadcast [good night]` },
    { name: 'Second Hand', from: 'Hands', costume: 'thin', x: 0, y: 0, dir: 0, rot: 'all around', code: `
when green flag clicked
point in direction 0

when I receive [round]
repeat 10
  turn right 36 degrees
end` },
    { name: 'Mouse', from: 'Mouse1', x: -210, y: -160, size: 45, rot: 'all around', sounds: ['Squeaks'], code: `
when green flag clicked
go to x: -210 y: -160
point in direction 90

when I receive [hour]
if <([direction] of [Hour Hand]) = 30> then
  point in direction 0
  repeat 6
    next costume
    move 35 steps
    wait 0.08 seconds
  end
  start sound [Squeaks]
  say [One!] for 0.8 seconds
  point in direction 180
  repeat 6
    next costume
    move 35 steps
    wait 0.08 seconds
  end
  point in direction 90
end` },
  ],
  steps: [
    { title: 'Twelve jumps', do: 'The long hand turns 30 degrees, 12 times. 12 times 30 is 360: once around. Before each jump the thin hand runs around once.' },
    { title: 'Four hours', do: 'Put the 12 jumps into another repeat with 4. After each 12 jumps send the message hour and wait until all have done their job.', code: 'repeat 4\n  repeat 12\n    turn right 30 degrees\n  end\n  broadcast [hour] and wait\nend' },
    { title: 'The short hand', do: 'It moves only when hour comes: 6 times 5 degrees. So 48 jumps of the long hand make only 4 jumps of the short one.' },
    { title: 'The bell counts', do: 'Direction 30 is one, 60 is two, 90 is three. Direction divided by 30 tells how often to ring. Inside, a small loop shakes the bell.', code: 'repeat (([direction] of [Hour Hand]) / 30)\n  start sound [Ship Bell]\nend' },
    { title: 'Bird and window', do: 'With each hour the bird comes out and calls twice. The window takes its next costume, from noon to night.' },
    { title: 'The pendulum', do: 'It swings 18 small turns to the right and 18 to the left. Put both into a repeat with 26, so it swings during the whole show.' },
    { title: 'The mouse', do: 'Only at one o\'clock the mouse runs up the wall, calls and runs down again. Up and down are two loops of the same length.' },
  ],
  hints: ['Count from the inside: 10 small turns, times 12 jumps, times 4 hours. That is 480 turns!', 'The bell rings once too few? The short hand must move before the bell looks at it.', 'Each hand starts with direction 0. That is 12 o\'clock.', 'A block after a loop runs only when the loop is over.'],
  extra: ['Let the clock run for 12 hours, but twice as fast.', 'Add an owl that comes out when it is night.', 'Let the bell ring once at half past.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The long hand goes round in 12 jumps', test: [['wait', 0.3], ['is', 's("Minute Hand").dir === 0', 'The long hand should start at 12.'], ['until', 's("Minute Hand").dir === 90', 4, 'After 3 jumps it should be at 3.'], ['until', 's("Minute Hand").dir === -90', 5, 'After 9 jumps it should be at 9.'], ['until', 's("Minute Hand").dir === 0', 4, 'After 12 jumps it should be at 12 again.']] },
    { medal: 'silver', step: 3, text: 'One hour for the short hand is 12 jumps of the long one', test: [['wait', 2], ['is', 's("Hour Hand").dir === 0', 'In the first hour the short hand should wait at 12.'], hour(1), ['is', 'Math.abs(s("Minute Hand").dir) < 1', 'The long hand should be at 12 now.'], hour(2), hour(3), hour(4)] },
    { medal: 'gold', step: 4, text: 'The bell rings once at one, twice at two, three times at three', test: [['is', '(window.b = () => played().filter((q) => /bell/i.test(q)).length, window.b() === 0)', 'Before one o\'clock the bell should be quiet.'], hour(1), ['wait', 2.4], ['is', 'window.b() === 1', 'At one it should ring once.'], hour(2), ['wait', 2.4], ['is', 'window.b() === 3', 'At two it should ring two times.'], hour(3), ['wait', 3], ['is', 'window.b() === 6', 'At three it should ring three times.']] },
    { medal: 'silver', step: 5, text: 'Bird and sky change with the hours', test: [hour(1), ['until', 's("Bird").visible', 1, 'At one o\'clock the bird should come out.'], ['until', '!s("Bird").visible', 3, 'Then it should go in again.'], hour(2), hour(3), ['wait', 0.3], ['is', 's("Window").costume === "dusk"', 'After 3 hours it should be dusk.'], hour(4), ['wait', 0.3], ['is', 's("Window").costume === "night"', 'After 4 hours it should be night.']] },
    { medal: 'silver', step: 6, text: 'The pendulum swings to both sides', test: [['until', 's("Pendulum").dir > 100', 3, 'It should swing to one side.'], ['until', 's("Pendulum").dir < 80', 3, 'Then it should swing to the other side.'], ['wait', 12], ['until', 's("Pendulum").dir > 100', 3, 'It should go on swinging.']] },
  ],
  play: [['wait', 2.2], ['shot'], hour(1), ['wait', 0.65], ['shot'], hour(2), hour(3), ['wait', 0.6], ['shot'], hour(4), ['until', 's("Bird").saying', 6, 'good night'], ['wait', 0.6], ['shot'], ['flag'], ['wait', 0.3], ['is', 's("Hour Hand").dir === 0 && s("Window").costume === "noon"', 'flag']],
}
