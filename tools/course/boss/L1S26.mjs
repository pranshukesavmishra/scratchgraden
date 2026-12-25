import { C, pic, rnd } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const P = [[[80, 80], [400, 80], [430, 185], [400, 290], [80, 290], [50, 185]], [[70, 80], [200, 46], [252, 190], [380, 60], [432, 200], [380, 310], [240, 256], [90, 312]]]
const loop = (L) => L.map((b, i) => { const a = mid(L[(i + L.length - 1) % L.length], b), c = mid(b, L[(i + 1) % L.length]); return `${i ? '' : `M${a}`}Q${b} ${c}` }).join('') + 'Z'
const loopPts = (L) => L.flatMap((b, i) => { const a = mid(L[(i + L.length - 1) % L.length], b), c = mid(b, L[(i + 1) % L.length]); return [...Array(10)].map((_, k) => { const t = k / 10; return [0, 1].map((j) => (1 - t) * (1 - t) * a[j] + 2 * t * (1 - t) * b[j] + t * t * c[j]) }) })
const way3 = [[50, 300], [50, 130], 'Q', [50, 60], [120, 60], [190, 60], 'Q', [240, 60], [240, 110], [240, 210], 'Q', [240, 260], [290, 260], [350, 260], 'Q', [420, 260], [420, 190], [420, 60]]
const open3 = 'M50 300V130Q50 60 120 60H190Q240 60 240 110V210Q240 260 290 260H350Q420 260 420 190V60'
const pts3 = (() => { const o = []; let a = way3[0]; for (let i = 1; i < way3.length; i++) { if (way3[i] === 'Q') { const b = way3[i + 1], c = way3[i + 2]; for (let t = 0; t < 1; t += 0.125) o.push([0, 1].map((j) => (1 - t) * (1 - t) * a[j] + 2 * t * (1 - t) * b[j] + t * t * c[j])); a = c; i += 2 } else { const c = way3[i], n = Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) / 12); for (let k = 0; k < n; k++) o.push([a[0] + (c[0] - a[0]) * k / n, a[1] + (c[1] - a[1]) * k / n]); a = c } } return [...o, a] })()
const LINE = [loopPts(P[0]), loopPts(P[1]), pts3].map((L) => L.map(([x, y]) => [Math.round(x - 240), Math.round(180 - y)]))
const G = '#34D399', R = '#FB4D5E', B = '#38BDF8', SPOT = [[[240, 82, G], [240, 288, R]], [[78, 194, G], [404, 254, B]], [[50, 300, B], [420, 60, B], [50, 206, G], [240, 160, R]]]
const START = [[[-140, 97], 90], [[-160, -60], 0], [[-190, -70], 0]], LAMP = [[-86, 56], [-112, 40], [-84, 80]]
const lab = (i) => pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#FDFBFF', '#ECE6FA']); for (let x = 0; x <= 480; x += 40) p.line(x, 0, x, 360, '#E2DAF5', 1.5); for (let y = 20; y <= 360; y += 40) p.line(0, y, 480, y, '#E2DAF5', 1.5); const q = rnd(i + 2)
  for (const [x, y] of [[14, 14], [466, 14], [14, 346], [466, 346]]) p.circ(x, y, 6, '#C9BDEB', '#A394D6', 2); for (let k = 0; k < 7; k++) { const x = 90 + q() * 300, y = 120 + q() * 130; p.path(`M${x - 6} ${y}h12M${x} ${y - 6}v12`, null, '#D3C8F0', 3) }
  p.path(i < 2 ? loop(P[i]) : open3, null, '#1A1A1A', 15); for (const [x, y, c] of SPOT[i]) p.circ(x, y, 17, c)
})
const lamp = (n) => pic(104, 40, (p) => { p.rect(2, 2, 100, 34, 14, ['#6D5BD0', '#3F2F96'], '#4B3FA0', 2.6); for (let i = 0; i < 5; i++) { if (i < n) p.circ(17 + i * 17.5, 19, 11, ['rgba(255,214,74,0.8)', 'rgba(255,214,74,0)', 'glow']); p.circ(17 + i * 17.5, 19, 6.4, i < n ? '#FFE27A' : '#2A1F6B', '#8C7BE0', 1.8) } })
const T = [1, 2, 3], near = (n) => `Math.min(...${JSON.stringify(LINE[n - 1])}.map(([x, y]) => Math.hypot(x - s('Robot').x, y - s('Robot').y)))`
const follow = (n, secs) => [['bot', '(window.w = null, [])', 0.05], ['bot', `(() => { const r = s('Robot'), w = window.w = window.w && window.w.n === ${n} ? window.w : { n: ${n}, far: 0, way: 0 }; if (w.x !== undefined) w.way += Math.hypot(r.x - w.x, r.y - w.y); w.x = r.x; w.y = r.y; w.far = Math.max(w.far, ${near(n)}); return [] })()`, secs], ['is', `window.w.far < 30`, `On track ${n} the robot should stay on the line.`], ['is', `window.w.way > ${secs * 45}`, `On track ${n} the robot should drive on and on.`]]
const pass = (n, k) => [...Array(k)].flatMap(() => [['put', 'Robot', 140, 60], ['wait', 0.2], ['put', 'Robot', LAMP[n - 1][0] + 20, LAMP[n - 1][1] + 30], ['wait', 0.2]])
const go = (n = 1) => [['wait', 0.3], ['key', `${n}`, 0.1], ['wait', 0.2]]
export default {
  id: 'L1S26', title: 'Line Robot', idea: 'Sense, decide, steer, and all this 30 times in a second. The robot knows nothing about the track, but it never leaves it.',
  story: 'Two little color sensors are its eyes. The robot follows the black line all by itself, obeys colored spots and lights a lamp in every lap. Take it away from the line, and it will find it again!', how: 'Keys 1, 2 and 3 choose a track. Grab the robot or the box with the mouse and put it anywhere. Green: faster. Red: stop. Blue: turn round.',
  power: [['set [speed] to 2.5', 'a variable is a box with a number'], ['change [lost] by 1', 'makes the number in the box bigger'], ['(speed)', 'the number in the box']],
  art: { Box: { costumes: { box: pic(46, 46, (p) => p.rect(4, 4, 38, 38, 5, ['#FFC36B', '#D98A2B'], '#4B2F14', 3).rect(4, 18, 38, 10, 0, '#FFE7B0', '#4B2F14', 2).path('M9 9L16 15M37 9L30 15M9 37L16 31M37 37L30 31', null, '#4B2F14', 2.4)) } }, Eyes: { costumes: Object.fromEntries(['none', 'left', 'right', 'both'].map((n, i) => [n, pic(84, 38, (p) => { p.rect(2, 2, 80, 34, 14, ['#6D5BD0', '#3F2F96'], '#4B3FA0', 2.6); for (const [x, c, on] of [[25, '#FF4B4B', i % 2], [59, '#4B7BFF', i > 1]]) { if (on) p.circ(x, 19, 15, [c, 'rgba(255,255,255,0)', 'glow']); p.circ(x, 19, 9, on ? c : '#2A1F6B', on ? '#FFFFFF' : '#8C7BE0', 2.4) } })])) }, Lamps: { costumes: Object.fromEntries([0, 1, 2, 3, 4, 5].map((n) => [`${n} laps`, lamp(n)])) }, Sign: { costumes: { done: card(300, 80, (p) => p.text('All three tracks!', 150, 38, 25, '#9BF0C8').text('1, 2, 3: drive again', 150, 61, 14, '#FFE27A')) } } },
  scenes: Object.fromEntries(T.map((n, i) => [`Track ${n}`, lab(i)])), backdrops: T.map((n) => `Track ${n}`),
  vars: { speed: 2.5, go: 1, side: 1, lost: 0, spot: 'none', 'left eye': 0, 'right eye': 0 },
  stage: { sounds: ['Win', 'Tada'], code: `
when green flag clicked
switch backdrop to [Track 1]
${T.map((n) => `
when [${n}] key pressed
switch backdrop to [Track ${n}]`).join('\n')}` },
  sprites: [
    { name: 'Lap Lamp', from: 'Lamps', costume: '0 laps', x: LAMP[0][0], y: LAMP[0][1], sounds: ['Ship Bell', 'Tada'], code: `
${T.map((n, i) => `
when backdrop switches to [Track ${n}]
switch costume to [0 laps]
go to x: ${LAMP[i][0]} y: ${LAMP[i][1]}`).join('\n')}

when green flag clicked
forever
  wait until <(distance to [Robot]) < 50>
  if <(costume number) < 6> then
    next costume
    start sound [Ship Bell]
  end
  if <(costume number) = 6> then
    start sound [Tada]
    repeat 6
      change [brightness] effect by 40
      wait 0.1 seconds
      change [brightness] effect by -40
      wait 0.1 seconds
    end
    if <(backdrop number) < 3> then
      next backdrop
    else
      set [go] to 0
    end
  end
  wait until <<(distance to [Robot]) > 75> or <(costume number) = 1>>
end` },
    { name: 'Robot', from: 'Line Robot', x: START[0][0][0], y: START[0][0][1], dir: 90, sounds: ['Computer Beep', 'Zoop', 'Skid', 'Pop'], code: `
${T.map((n, i) => `
when backdrop switches to [Track ${n}]
go to x: ${START[i][0][0]} y: ${START[i][0][1]}
point in direction ${START[i][1]}
set [go] to 1
set [lost] to 0`).join('\n')}

when green flag clicked
set [speed] to 2.5
set [side] to 1
set [spot] to [none]
forever
  if <<(go) = 1> and <(distance to [Box]) > 46>> then
    set [left eye] to (<color [#FF0000] is touching [#1A1A1A] ?> + 0)
    set [right eye] to (<color [#0000FF] is touching [#1A1A1A] ?> + 0)
    if <(left eye) = 1> then
      set [lost] to 0
      if <(right eye) = 0> then
        turn left 7 degrees
        set [side] to -1
      end
    else
      if <(right eye) = 1> then
        turn right 7 degrees
        set [side] to 1
        set [lost] to 0
      else
        change [lost] by 1
        if <touching color [${G}] ?> then
          set [spot] to [green]
        end
        if <touching color [${R}] ?> then
          set [spot] to [red]
        end
        if <touching color [${B}] ?> then
          set [spot] to [blue]
        end
        if <(lost) > 18> then
          turn right ((side) * (9 / (1 + ((lost) / 40)))) degrees
        end
      end
    end
    move (speed) steps
    if on edge, bounce
  end
end

when green flag clicked
forever
  wait until <(spot) = [green]>
  start sound [Zoop]
  set [speed] to 5
  wait 0.6 seconds
  set [speed] to 2.5
  set [spot] to [none]
end

when green flag clicked
forever
  wait until <(spot) = [red]>
  start sound [Skid]
  set [go] to 0
  wait 1 seconds
  set [go] to 1
  wait 0.7 seconds
  set [spot] to [none]
end

when green flag clicked
forever
  wait until <(spot) = [blue]>
  start sound [Computer Beep]
  set [go] to 0
  repeat 18
    turn right 10 degrees
  end
  set [go] to 1
  wait 0.7 seconds
  set [spot] to [none]
end

when this sprite clicked
set [go] to 0
start sound [Pop]
repeat until <not <mouse down?>>
  go to [mouse-pointer]
end
set [lost] to 0
set [go] to 1` },
    { name: 'Box', from: 'Box', x: -80, y: -30, sounds: ['Pop', 'Car Horn'], code: `
when green flag clicked
go to x: -80 y: -30

when this sprite clicked
start sound [Pop]
repeat until <not <mouse down?>>
  go to [mouse-pointer]
end

when green flag clicked
forever
  if <<(distance to [Robot]) < 48> and <(go) = 1>> then
    start sound [Car Horn]
    repeat 3
      change x by 3
      wait 0.05 seconds
      change x by -3
      wait 0.05 seconds
    end
    wait 1 seconds
  end
end` },
    { name: 'Eye Lamps', from: 'Eyes', costume: 'none', x: 194, y: -157, code: `
when green flag clicked
forever
  switch costume to (((left eye) + ((right eye) * 2)) + 1)
end` },
    { name: 'Lost Light', from: 'Aim', costume: 'ring', x: -140, y: 97, visible: false, code: `
when green flag clicked
forever
  go to [Robot]
  if <(lost) > 18> then
    show
    change size by 6
    if <(size) > 160> then
      set size to 60 %
    end
  else
    hide
  end
end` },
    { name: 'Sign', from: 'Sign', x: 0, y: -10, visible: false, code: `
when green flag clicked
hide
forever
  if <<(go) = 0> and <<(backdrop number) = 3> and <([costume #] of [Lap Lamp]) = 6>>> then
    show
  else
    hide
  end
end` },
  ],
  steps: [
    { title: 'Drive', do: 'Move by speed in a forever loop. Speed is a variable, because the green spots will change it later.' },
    { title: 'Two eyes', do: 'The red eye is left, the blue eye is right. Write 1 into left eye if it sees black, else 0. The same for right eye. Only left is 1? The line is on the left: turn left by 7.', code: 'set [left eye] to (<color [#FF0000] is touching [#1A1A1A] ?> + 0)\nif <<(left eye) = 1> and <(right eye) = 0>> then\n  turn left 7 degrees\nend' },
    { title: 'Both or none', do: 'If both eyes see black, drive straight on. If none sees it, the line is lost. So you need if else inside if else: four cases.' },
    { title: 'Find it again', do: 'Side remembers which eye saw the line last. After 18 ticks without black: turn to this side, a lot at first and less and less. That makes a spiral, and a spiral finds every line.', code: 'if <(lost) > 18> then\n  turn right ((side) * (9 / (1 + ((lost) / 40)))) degrees\nend' },
    { title: 'Green and red', do: 'No black? Then look for a colored spot and write its name into spot. Each color has its own script. Green: speed 5 for a moment. Red: go is 0 for 1 second. After that wait 0.7 seconds, then spot is none again.' },
    { title: 'Blue', do: 'Stop, turn 18 times by 10 degrees, go on. Without the wait of 0.7 seconds at the end, the robot would turn on the spot for ever.' },
    { title: 'Lap lamp', do: 'The robot comes near: one light more and a bell. The lamp waits until the robot is far away before it counts again.' },
    { title: 'Three tracks', do: 'Five lights: the next backdrop comes. When the backdrop switches, robot and lamp go to their new places. The same rules must work on every track.' },
    { title: 'Box in the way', do: 'Drive only if go is 1 and the distance to Box is more than 46. The box honks. Take it away with the mouse, and the robot goes on.' },
    { title: 'Grab it', do: 'When the robot is clicked: go is 0, and it follows the mouse as long as the button is down. Then it is on its own again.' },
  ],
  hints: ['The robot runs away from the line? Left and right are mixed up.', 'It shakes all the time? 7 degrees are enough. With 20 it turns too far.', 'An eye never sees black? Pick the colors with the eyedropper, they must be exact.', 'It gets lost in curves? Drive slower or turn more.', 'On a spot there is no black. So go straight on for a moment before you call it lost.'],
  extra: ['Add an orange spot: a horn and a jump to the side.', 'Two robots on one track. How do they not crash?', 'Draw your own track in the paint editor. Which curve is too tight?'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The robot follows the line on track 1', test: [...go(1), ...follow(1, 5)] },
    { medal: 'silver', step: 8, text: 'The same rules work on tracks 2 and 3', test: [...go(2), ['is', 'backdrop() === "Track 2"', 'Key 2 should choose track 2.'], ...follow(2, 5), ['key', '3', 0.1], ['wait', 0.2], ...follow(3, 5)] },
    { medal: 'silver', step: 4, text: 'It finds the lost line again', test: [...go(1), ...[[40, 0]].flatMap(([x, y]) => [['put', 'Robot', x, y], ['wait', 0.3], ['until', `${near(1)} < 12`, 25, 'The robot should find the line from the middle.'], ['wait', 1.5], ['is', `${near(1)} < 30`, 'And then it should follow it.']])] },
    { medal: 'silver', step: 5, text: 'Green makes it faster, red stops it for a moment', test: [...go(1), ['until', 'v("speed") > 4', 6, 'On green the speed should go up.'], ['until', 'v("speed") < 3', 3, 'After green it should slow down again.'], ['put', 'Robot', -70, -109], ['until', 's("Robot").y < -60 && v("go") == 0', 4, 'On red the robot should stop.'], ['bot', '(window.x = s("Robot").x, [])', 0.05], ['wait', 0.5], ['is', 'Math.abs(s("Robot").x - window.x) < 1', 'It should stand still for a moment.'], ['wait', 1.4], ['is', 'Math.abs(s("Robot").x - window.x) > 30', 'Then it should drive on.']] },
    { medal: 'gold', step: 6, text: 'Blue turns it round', test: [...go(3), ['put', 'Robot', 180, 30], ['wait', 0.1], ['bot', '(window.up = s("Robot").y, [])', 0.05], ['until', 's("Robot").y > 60', 4, 'The robot should come to the blue spot.'], ['wait', 1.6], ['is', 'Math.abs(Math.abs(s("Robot").dir) - 180) < 25', 'It should look back now.'], ['wait', 1.4], ['is', `s("Robot").y < 85 && ${near(3)} < 30`, 'And drive back on the line.']] },
    { medal: 'silver', step: 9, text: 'It waits in front of a box', test: [...go(1), ['put', 'Box', 0, 100], ['wait', 2.5], ['is', 's("Robot").x > -100 && s("Robot").x < -36', 'The robot should drive, and stop before the box.'], ['put', 'Box', -80, -30], ['wait', 1], ['is', 's("Robot").x > -20', 'Without the box it should drive on.']] },
    { medal: 'silver', step: 10, text: 'You can put it anywhere with the mouse', test: [...go(1), ['bot', '(window.g = 0, window.ok = 0, [])', 0.05], ['bot', '(() => { const r = s("Robot"), g = ++window.g; if (g > 12 && Math.hypot(r.x - 60, r.y - 20) < 20) window.ok++; return { mouse: g < 6 ? [r.x - 4, r.y, g > 2] : [60, 20, true] } })()', 0.8], ['release'], ['is', 'window.ok > 5', 'While you hold it, the robot should go with the mouse.'], ['wait', 0.5], ['is', 'Math.hypot(s("Robot").x - 60, s("Robot").y - 20) > 5', 'Let go, and it should drive again.']] },
    { medal: 'gold', step: 8, text: 'Five laps light the lamp and open the next track', test: [...go(1), ...pass(1, 2), ['is', '["2 laps", "3 laps"].includes(s("Lap Lamp").costume)', 'Each time the robot comes by, one more light should go on.'], ...pass(1, 3), ['until', 'backdrop() === "Track 2"', 3, 'After five laps track 2 should come.'], ['wait', 0.2], ['is', `s("Lap Lamp").costume === "0 laps" && ${near(2)} < 30`, 'There all starts at 0.'], ...pass(2, 5), ['until', 'backdrop() === "Track 3"', 3, 'After five laps on track 2, track 3 should come.']] },
  ],
  play: [...go(1), ['until', 's("Robot").x > 60', 6, 'drives'], ...pass(1, 2), ['put', 'Robot', 100, 100], ['wait', 0.4], ['shot'], ...go(2), ['until', 's("Robot").x > -60 && s("Robot").y > 60', 12, 'drives'], ['shot'], ...go(3), ...pass(3, 5), ['wait', 1.5], ['is', 's("Sign").visible', 'the end'], ['shot'], ['key', '1', 0.1], ['wait', 0.6], ['is', 'v("go") == 1 && !s("Sign").visible', 'again']],
}
