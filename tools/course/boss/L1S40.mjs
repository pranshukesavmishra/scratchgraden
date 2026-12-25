import { C, pic, rnd } from '../../art/draw.mjs'
import { card, button } from './kit6.mjs'
// {{good||broken}}: the finished game takes the left side, the starting project the right side.
const pick = (s, k) => s.replace(/\{\{([\s\S]*?)\|\|([\s\S]*?)\}\}/g, (_, a, b) => (k ? b : a)), both = (s) => ({ code: pick(s, 0), start: pick(s, 1) })
const dial = (p, x, y, text) => p.circ(x, y, 27, ['#1B1648', '#0C0A28'], '#8B72FF', 3).text(text, x, y + 40, 10, '#CFC2FF')
const scene = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#0B0826', '#3A2C78']); const r = rnd(33); for (let i = 0; i < 110; i++) p.circ(r() * 480, r() * 250, 0.5 + r() * 1.3, `rgba(255,255,255,${0.3 + r() * 0.6})`)
  p.circ(392, 112, 34, ['#8FD8FF', '#2C6FD0', 'r']).path('M376 98q14-12 26-2q-6 12-20 10Z', '#59C878').path('M390 126q12-8 20 0q-6 10-18 8Z', '#59C878')
  p.path('M60 330Q150 226 220 278T300 262T380 286T480 250V360H60Z', '#4A3F86').path('M0 316Q60 300 130 324H480V360H0Z', ['#B9B2DC', '#6F679F']).path('M0 316Q60 300 130 324H480', null, '#E6E1FF', 3)
  for (const [x, w] of [[30, 16], [90, 10], [196, 14], [310, 16], [400, 12]]) p.oval(x, 345, w, 5, '#5C5488').oval(x, 347, w - 2, 3.4, '#8C84B8')
  p.rect(2, 2, 126, 262, 14, 'rgba(12,8,40,0.82)', '#8B72FF', 2.5); dial(p, 35, 32, 'side'); dial(p, 95, 32, 'up, down')
  p.path('M90.2 55.6A24 24 0 0 0 95 56A24 24 0 0 0 112.4 48.5', null, C.red, 5).path('M12 38A24 24 0 0 1 58 38', null, 'rgba(56,189,248,0.5)', 4).path('M112 15A24 24 0 0 1 119 36', null, C.mint, 4)
})
const pad = (lamp, n) => pic(72, 26, (p) => { p.rect(4, 8, 64, 10, 4, ['#DCE4F7', '#8791B5'], C.ink, 2.4).rect(10, 17, 6, 8, 1, '#5B628A', C.ink, 1.6).rect(56, 17, 6, 8, 1, '#5B628A', C.ink, 1.6); for (const x of [10, 62]) p.circ(x, 7, 4.4, lamp, C.ink, 1.8); p.text(`${n}`, 36, 17, 10, C.ink) })
const needle = (turn) => pic(50, 50, (p) => { turn ? p.path('M25 21L47 25L25 29Z', '#FFD54A', C.ink, 1.2) : p.path('M21 25L25 3L29 25Z', '#FFD54A', C.ink, 1.2); p.circ(25, 25, 4, '#FFFFFF', C.ink, 1.4) })
const Pad = (n, x) => ({ name: `Pad ${n}`, from: 'Moon Pad', costume: `wait ${n}`, x, y: -147, code: `
when green flag clicked
forever
  if <(pad) = ${n}> then
    set [pad x] to (x position)
  end
  if <(landed) > ${n - 1}> then
    switch costume to [ok ${n}]
  else
    switch costume to [wait ${n}]
  end
end` })
const tool = (name, x, key, code) => ({ name, from: 'Tool', costume: `${name} off`, costumes: [`${name} off`, `${name} on`], x, y: 158, sounds: ['Tap Snare'], code: `
when green flag clicked
switch costume to [${name} off]

when [${key}] key pressed
start sound [Tap Snare]
${code}`, start: `
when green flag clicked
switch costume to [${name} off]` })
const go = [['wait', 0.3], ['key', 'space', 0.1], ['wait', 0.3]]
export default {
  id: 'L1S40', title: 'Flight Recorder', idea: 'A pilot who cannot see must measure. Make time slow, write down what happened, change one number, test again.',
  story: 'The moon taxi flies by itself, but somebody spilled soda over the autopilot. Four numbers in it are wrong now. First build the tools of a flight engineer. Then use them to find the four numbers.', how: 'Space starts the flight. P stops the time and lets it go on. N makes one step. S is slow motion. Keys 1, 2 and 3 test only the landing on this pad.',
  power: [['insert [engine off] at 1 of [log]', 'writes a new line at the top of a list'], ['delete 9 of [log]', 'throws one line of the list away'], ['delete all of [log]', 'makes the list empty']],
  art: { 'Moon Pad': { costumes: Object.fromEntries([1, 2, 3].flatMap((n) => [[`wait ${n}`, pad(C.orange, n)], [`ok ${n}`, pad(C.mint, n)]])) }, Needle: { costumes: { side: needle(0), fall: needle(1) } }, Tool: { costumes: Object.fromEntries([['Stop', 'P Stop'], ['Step', 'N Step'], ['Slow', 'S Slow']].flatMap(([n, t]) => [[`${n} off`, button(t, '#6C6A9C', 70, 30, 14)], [`${n} on`, button(t, C.mint, 70, 30, 14)]])) }, Report: { costumes: { ready: card(260, 44, (p) => p.text('Space: start the flight', 130, 28, 17, '#FFE27A')), crash: card(260, 44, (p) => p.text('Crash! Read the log.', 130, 28, 17, '#FF9AA8')), test: card(260, 44, (p) => p.text('Landing test passed', 130, 28, 17, '#9BF0C8')), done: card(260, 44, (p) => p.text('All 3 pads. Perfect flight!', 130, 28, 17, '#9BF0C8')) } } },
  scenes: { 'Taxi Moon': scene }, backdrops: ['Taxi Moon'],
  vars: { mode: 'ready', phase: 'climb', pad: 1, 'pad x': 120, landed: 0, 'x speed': 0, 'y speed': 0, 'wish x': 0, 'wish y': 0, far: 0, height: 0, power: 0, steer: 0, brake: 0, ground: 0, ticks: 0, stopped: 0, 'one step': 0, slow: 0, event: '', 'test only': 0 },
  lists: { log: [] },
  show: [{ name: 'log', x: 7, y: 80, w: 116, h: 178 }, { name: 'ticks', x: 136, y: 5 }, { name: 'height', x: 136, y: 31 }, { name: 'far', x: 136, y: 57 }],
  stage: { sounds: ['Win'], ...both(`
when green flag clicked
set [mode] to [ready]
set [landed] to 0
set [pad] to 1
{{set [stopped] to 0
set [one step] to 0
set [slow] to 0
set [event] to []
delete all of [log]
forever
  if <not <(event) = []>> then
    insert (join (join (ticks) [: ]) (event)) at 1 of [log]
    set [event] to []
    if <(length of [log]) > 8> then
      delete 9 of [log]
    end
  end
end||}}`) },
  sprites: [
    Pad(1, 120), Pad(2, 14), Pad(3, 200),
    { name: 'Side Needle', from: 'Needle', costume: 'side', x: -205, y: 148, code: `
when green flag clicked
forever
  point in direction (90 + ((x speed) * 18))
end` },
    { name: 'Fall Needle', from: 'Needle', costume: 'fall', x: -145, y: 148, code: `
when green flag clicked
forever
  point in direction (90 - ((y speed) * 20))
end` },
    { name: 'Moon Taxi', from: 'Lander', costumes: ['lander', 'burn'], x: -76, y: -118, sounds: ['Jump', 'Coin', 'Crunch', 'Win'], ...both(`
when green flag clicked
set [power] to {{0.25||0.09}}
set [steer] to {{30||2}}
set [brake] to {{25||4}}
set [ground] to {{-118||-70}}
switch costume to [lander]
go to x: -76 y: -118
point in direction 90
set [x speed] to 0
set [y speed] to 0
forever
  if <{{<(mode) = [fly]> and <<(stopped) = 0> or <(one step) = 1>>||(mode) = [fly]}}> then
{{    set [one step] to 0
||}}    change [ticks] by 1
    set [far] to (round ((pad x) - (x position)))
    set [height] to (round ((y position) - (ground)))
    set [wish x] to ((far) / (steer))
    if <(wish x) > 4> then
      set [wish x] to 4
    end
    if <(wish x) < -4> then
      set [wish x] to -4
    end
    if <(x speed) < (wish x)> then
      change [x speed] by 0.15
    else
      change [x speed] by -0.15
    end
    if <(phase) = [climb]> then
      set [wish y] to ((60 - (y position)) / 15)
      if <(wish y) > 3> then
        set [wish y] to 3
      end
      if <<([abs] of (far)) < 8> and <([abs] of (x speed)) < 0.7>> then
        set [phase] to [land]
{{        set [event] to (join [over pad ] (pad))
||}}      end
    else
      set [wish y] to (-0.6 - ((height) / (brake)))
    end
    change [y speed] by -0.1
    switch costume to [lander]
    if <<(y speed) < (wish y)> and <<(phase) = [climb]> or <(height) > 0>>> then
      change [y speed] by (power)
      switch costume to [burn]
    end
{{    if <<(phase) = [land]> and <(height) < 1>> then
      set [phase] to [drop]
      set [event] to [engine off]
    end
||}}    change y by (y speed)
    if <(y position) > -118> then
      change x by (x speed)
    else
      set y to -118
      switch costume to [lander]
      if <(phase) = [climb]> then
        set [y speed] to 0
        set [x speed] to 0
      else
        if <<(y speed) > -2> and <([abs] of (far)) < 20>> then
          set [mode] to [down]
        else
          set [mode] to [crash]
        end
      end
    end
  end
{{  if <(slow) = 1> then
    wait 0.15 seconds
  end
||}}end

when green flag clicked
forever
  wait until <(mode) = [down]>
  start sound [Coin]
{{  set [event] to (join [landed ] (round ((y speed) * 10)))
||}}  set [x speed] to 0
  set [y speed] to 0
  if <(landed) < (pad)> then
    set [landed] to (pad)
  end
  wait 0.8 seconds
  if <(test only) = 1> then
    set [mode] to [test]
  else
    if <(pad) = 3> then
      set [mode] to [done]
      start sound [Win]
    else
      change [pad] by 1
      wait 0.1 seconds
      set [phase] to [climb]
      set [mode] to [fly]
{{      set [event] to [next pad]
||}}    end
  end
end

when green flag clicked
forever
  wait until <(mode) = [crash]>
  start sound [Crunch]
{{  set [event] to (join [CRASH ] (round ((y speed) * 10)))
||}}  repeat 6
    turn right 4 degrees
    change [brightness] effect by -6
  end
  wait until <not <(mode) = [crash]>>
  point in direction 90
  clear graphic effects
end

when [space] key pressed
if <not <<(mode) = [fly]> or <(mode) = [down]>>> then
  set [landed] to 0
  set [pad] to 1
  set [test only] to 0
  set [ticks] to 0
  set [x speed] to 0
  set [y speed] to 0
  go to x: -76 y: -118
  wait 0.1 seconds
  set [phase] to [climb]
  set [mode] to [fly]
{{  set [event] to [take off]
||}}  start sound [Jump]
end{{

when [1] key pressed
set [mode] to [wait]
set [pad] to 1
set [test only] to 1
set [ticks] to 0
set [x speed] to 0
set [y speed] to 0
wait 0.1 seconds
go to x: (pad x) y: 80
set [phase] to [land]
set [mode] to [fly]
set [event] to [test 1]

when [2] key pressed
set [mode] to [wait]
set [pad] to 2
set [test only] to 1
set [ticks] to 0
set [x speed] to 0
set [y speed] to 0
wait 0.1 seconds
go to x: (pad x) y: 80
set [phase] to [land]
set [mode] to [fly]
set [event] to [test 2]

when [3] key pressed
set [mode] to [wait]
set [pad] to 3
set [test only] to 1
set [ticks] to 0
set [x speed] to 0
set [y speed] to 0
wait 0.1 seconds
go to x: (pad x) y: 80
set [phase] to [land]
set [mode] to [fly]
set [event] to [test 3]||}}`) },
    tool('Stop', 56, 'p', `if <(stopped) = 0> then
  set [stopped] to 1
  switch costume to [Stop on]
else
  set [stopped] to 0
  switch costume to [Stop off]
end`),
    tool('Step', 129, 'n', `set [one step] to 1
switch costume to [Step on]
wait 0.1 seconds
switch costume to [Step off]`),
    tool('Slow', 202, 's', `if <(slow) = 0> then
  set [slow] to 1
  switch costume to [Slow on]
else
  set [slow] to 0
  switch costume to [Slow off]
end`),
    { name: 'Report', from: 'Report', costume: 'ready', x: 60, y: 20, code: `
when green flag clicked
forever
  if <<<(mode) = [fly]> or <(mode) = [down]>> or <(mode) = [wait]>> then
    hide
  else
    switch costume to (mode)
    show
  end
end` },
  ],
  steps: [
    { title: 'Watch it fail', do: 'Press space. The flame burns, but the taxi stays on the ground. Do not guess yet. First you build the tools.' },
    { title: 'Stop the time', do: 'Everything in the big loop of Moon Taxi is one tick. Let it run only if stopped is 0. Key P changes stopped from 0 to 1 and back.', code: 'if <<(mode) = [fly]> and <(stopped) = 0>> then' },
    { title: 'One single step', do: 'Key N sets one step to 1. The loop runs if stopped is 0 or one step is 1. The first block inside sets one step back to 0.' },
    { title: 'Slow motion', do: 'Key S changes slow. At the end of the big loop: if slow is 1, wait 0.15 seconds. Now you can read all numbers.' },
    { title: 'The log', do: 'Where something happens, write it into event: take off, over pad, engine off, landed, CRASH. The Stage puts it on top of the log with the tick, and empties event.', code: 'insert (join (join (ticks) [: ]) (event)) at 1 of [log]' },
    { title: 'Only the last eight', do: 'If the log is longer than 8, delete line 9. A log that never ends helps nobody.' },
    { title: 'Test one part', do: 'Keys 1, 2 and 3: put the taxi high over this pad, speeds 0, phase land. Now you test the landing without the long flight.' },
    { title: 'First number: power', do: 'Each tick the moon pulls with 0.1. Look what the engine gives back. Change only this number, then fly again.' },
    { title: 'Second number: steer', do: 'The taxi races past the pad and comes back, again and again. Watch far and the side needle. It brakes too late. What does a bigger steer do?' },
    { title: 'The last two', do: 'Press 1. Stop just over the pad. Which height does the taxi believe in? And does it fall slower when it comes near? ground and brake have the answers.' },
    { title: 'The long flight', do: 'Press space and take your hands off. Three pads, three soft landings, all by itself.' },
  ],
  hints: ['N does nothing? It must work while stopped is 1, so the loop needs the word or.', 'The same line comes again and again in the log? Set event back to empty after you used it.', 'You changed two numbers and it got better? Put one back. Now you know which one it was.', 'The height should be 0 when the taxi stands on the pad. Compare it with the y position.', 'Crash at -20 or faster? Try a bigger brake, so that the wish gets small earlier.'],
  extra: ['Let the engineer save fuel: count the ticks with a flame and beat your best number.', 'Add wind that pushes the taxi to one side. Do your numbers still work?', 'Give a friend the project with one wrong number of your own.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'P stops the time, P again lets it go on', test: [...go, ['key', 'p', 0.1], ['wait', 0.2], ['bot', '(window.t0 = v("ticks"), [])', 0.1], ['wait', 0.6], ['is', 'v("ticks") === window.t0 && v("mode") === "fly" && window.t0 > 0', 'While the time is stopped, ticks must not grow.'], ['key', 'p', 0.1], ['wait', 0.5], ['is', 'v("ticks") > window.t0 + 5', 'After the second P it should fly on.']] },
    { medal: 'silver', step: 3, text: 'N makes exactly one step', test: [...go, ['key', 'p', 0.1], ['wait', 0.2], ['bot', '(window.t0 = v("ticks"), [])', 0.1], ['key', 'n', 0.1], ['wait', 0.3], ['is', 'v("ticks") === window.t0 + 1', 'One press of N should add one tick.'], ['key', 'n', 0.1], ['wait', 0.3], ['key', 'n', 0.1], ['wait', 0.3], ['is', 'v("ticks") === window.t0 + 3', 'Three presses should be three ticks.']] },
    { medal: 'silver', step: 4, text: 'S makes slow motion and ends it again', test: [...go, ['key', 's', 0.1], ['wait', 0.3], ['bot', '(window.t0 = v("ticks"), [])', 0.1], ['wait', 1], ['is', 'v("ticks") > window.t0 + 1 && v("ticks") < window.t0 + 13', 'In slow motion there should be about 6 ticks in a second.'], ['key', 's', 0.1], ['wait', 0.3], ['bot', '(window.t0 = v("ticks"), [])', 0.1], ['wait', 1], ['is', 'v("ticks") > window.t0 + 18', 'After the second S it should be fast again.']] },
    { medal: 'silver', step: 6, text: 'The log keeps the last 8 events with their tick', test: [...go, ['wait', 0.3], ['is', 'l("log").length > 0 && /\\d/.test(l("log")[0])', 'The start should be in the log, with its tick.'], ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((n) => [['set', 'event', `check ${n}`], ['wait', 0.15]]), ['is', 'l("log").length === 8 && l("log")[0].includes("check 9") && l("log")[7].includes("check 2")', 'The newest event is on top and only 8 lines stay.']] },
    { medal: 'gold', step: 8, text: 'Number 1 healed: the taxi climbs', test: [...go, ['until', 's("Moon Taxi").y > 30', 8, 'The taxi should lift off and climb. Is the engine stronger than the pull of the moon?']] },
    { medal: 'gold', step: 9, text: 'Number 2 healed: it stops over the pad', test: [...go, ['bot', '(window.m = Math.max(time() < 1 ? -200 : window.m, s("Moon Taxi").x), [])', 12, 'v("phase") !== "climb"'], ['is', 'v("phase") !== "climb" && window.m < 135', 'The taxi should not race past pad 1.']] },
    { medal: 'gold', step: 10, text: 'Numbers 3 and 4 healed: a soft landing on every pad', test: [['wait', 0.3], ...[1, 2, 3].flatMap((n) => [['key', `${n}`, 0.1], ['wait', 0.4], ['is', `Math.abs(s("Moon Taxi").x - s("Pad ${n}").x) < 5 && v("mode") === "fly"`, `Key ${n} should put the taxi over pad ${n}.`], ['until', 'v("mode") === "test" || v("mode") === "crash"', 15, 'The taxi should come down.'], ['is', `v("mode") === "test" && v("landed") >= ${n}`, 'It came down too fast.']])] },
    { medal: 'gold', step: 11, text: 'One flight, three pads, no help', test: [...go, ['until', 'v("mode") === "done" || v("mode") === "crash"', 50, 'The flight should end after three pads.'], ['is', 'v("mode") === "done" && v("landed") === 3', 'It should land on all three pads.']] },
  ],
  play: [['wait', 0.3], ['key', 'space', 0.1], ['until', 's("Moon Taxi").y > -40 && s("Moon Taxi").costume === "burn"', 6, 'climbs'], ['shot'], ['until', 'v("landed") === 1', 20, 'pad 1'], ['until', 'v("pad") === 2 && v("phase") === "land"', 20, 'pad 2'], ['until', 's("Moon Taxi").costume === "burn"', 6, 'burns'], ['key', 'p', 0.1], ['shot'], ['key', 'p', 0.1], ['until', 'v("mode") === "done"', 30, 'done'], ['wait', 0.2], ['shot'], ['is', 'l("log").length === 8 && l("log")[0].includes("landed")', 'log'], ['flag'], ['wait', 0.3], ['key', 'space', 0.1], ['wait', 1], ['is', 'v("mode") === "fly" && v("landed") === 0', 'flies again']],
}
