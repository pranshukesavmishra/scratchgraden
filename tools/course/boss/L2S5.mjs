import { C, lite, dark, pic } from '../../art/draw.mjs'
import { S, letters, card, put, write, wipe, born } from './kit.mjs'
const COLOR = [C.sky, C.mint, C.gold, C.pink]
const machine = (c, state, id) => pic(92, 124, (p) => {
  const hot = state === 'hot', done = state === 'ready'
  if (done) p.circ(46, 62, 45, ['rgba(255,244,170,0.9)', 'rgba(255,220,90,0)', 'glow'])
  p.rect(10, 108, 14, 12, 3, C.slate, C.ink, 2.4).rect(68, 108, 14, 12, 3, C.slate, C.ink, 2.4)
  p.rect(6, 22, 80, 90, 16, [lite(c, 0.3), dark(c, 0.12)], C.ink, 3).rect(12, 27, 68, 6, 3, 'rgba(255,255,255,0.45)')
  p.rect(34, 6, 24, 18, 5, ['#C9D3E6', '#7E92B4'], C.ink, 2.6)
  p.text(String(id), 46, 20.5, 15, C.deep)
  p.circ(46, 64, 25, hot ? ['#FF9B3D', '#9C1F2E', 'r'] : ['#2B3F6E', '#121A3C', 'r'], C.ink, 3)
  if (state === 'busy') p.path('M26 66q10-7 20 0t20 0v4a20 18 0 0 1-40 0Z', [lite(c, 0.4), c]).circ(38, 58, 3, '#FFFFFF').circ(52, 52, 2.4, '#FFFFFF').circ(47, 62, 2, '#FFFFFF')
  if (done) p.poly([[46, 45], [60, 58], [54, 80], [38, 80], [32, 58]], ['#FFFFFF', c], C.ink, 2.4).line(46, 47, 46, 78, 'rgba(255,255,255,0.8)', 2)
  if (hot) p.path('M34 58l10 9M44 58l-10 9M50 58l10 9M60 58l-10 9', null, '#FFE3C0', 3.4).circ(24, 12, 9, 'rgba(70,60,90,0.55)').circ(68, 6, 6, 'rgba(70,60,90,0.45)').circ(12, 24, 5, 'rgba(70,60,90,0.4)')
  for (const x of [24, 46, 68]) p.circ(x, 100, 3.6, hot ? C.red : done ? '#FFF27A' : 'rgba(20,10,50,0.35)', C.ink, 1.4)
}, 46, 66)
const LOOKS = ['idle', 'busy', 'ready', 'hot'], costumes = Object.fromEntries(COLOR.flatMap((c, i) => LOOKS.map((l) => [l + (i + 1), machine(c, l, i + 1)])))
costumes.all = pic(440, 124, (p) => COLOR.forEach((c, i) => put(p, machine(c, 'idle', i + 1), 55 + i * 110, 66)), 220, 66)
const panel = pic(480, 40, (p) => card(p, 6, 3, 468, 30, 14, ['#3A2C72', '#241A4E'])), note = pic(330, 150, (p) => card(p, 5, 4, 320, 134, 24))
const run = [['until', 'v("mode") === "play"', 5, 'After the note, mode should be play.'], ['wait', 0.2]], ph = (i) => `l("phase")[${i}]`
const worker = (secs, stop) => ['bot', '(() => { const W = window; W.f = (W.f ?? 0) + 1; if (v("mode") !== "play" || W.f % 4) return []; const i = l("phase").findIndex((x) => x === "ready"), k = i < 0 ? l("phase").findIndex((x) => x === "idle") : i; return k < 0 ? [] : [String(k + 1)] })()', secs, stop]
export default {
  id: 'L2S5', title: 'Four Pads', idea: 'There is only one timer. Four machines get their own clocks because each remembers the moment when it was started.',
  story: 'Four machines grow crystals, each at its own speed. Take a crystal as soon as it is ready. Too early spoils it, too late overheats the machine. Can you keep four clocks in your head?', how: 'Click a machine or press 1, 2, 3 or 4: start it, then take the crystal when it glows. P makes a pause. Space goes on.',
  power: [['(item (id) of [started])', 'the start time of one machine'], ['create clone of [myself]', 'four machines, one script'], ['define check my clock', 'an own block for each moment']],
  art: { Machine: { costumes }, Panel: { costumes: { panel } }, Note: { costumes: { note } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWXY/:!+-') } },
  backdrops: ['Robot Workshop'],
  vars: { mode: 'note', level: 1, points: 0, now: 0, 'pause began': 0, 'pauses': 0, 'level began': 0, left: 45, best: 0, total: 0, text: '', pay: 0 },
  lists: { started: [0, 0, 0, 0], 'needs': [3, 5, 7, 9], phase: ['idle', 'idle', 'idle', 'idle'], cook: [3, 5, 7, 9], gift: [1, 2, 3, 5], targets: [25, 40, 55], speed: [1, 0.85, 0.7], grace: [3, 2.4, 1.8] },
  stage: { sounds: ['Win', 'Lose', 'Pop', 'Triumph'], code: `
when green flag clicked
broadcast [again]

define play the level
clear all machines
set [points] to 0
set [mode] to [note]
broadcast [draw]
wait 2 seconds
reset timer
set [pauses] to 0
set [now] to 0
set [mode] to [play]
broadcast [draw]
repeat until <<(left) = 0> or <(points) > ((item (level) of [targets]) - 1)>>
  run the clock
  wait 0 seconds
end
change [total] by (points)
if <(points) < (item (level) of [targets])> then
  set [mode] to [lost]
  start sound [Lose]
else
  start sound [Win]
  set [mode] to [done]
end
broadcast [draw]
wait 1.5 seconds
if <(mode) = [done]> then
  change [level] by 1
end

define clear all machines :: fast
set [left] to 45
delete all of [phase]
delete all of [started]
delete all of [needs]
repeat 4
  add [idle] to [phase]
  add 0 to [started]
  add ((item ((length of [needs]) + 1) of [cook]) * (item (level) of [speed])) to [needs]
end

define run the clock :: fast
if <(mode) = [play]> then
  set [now] to ((timer) - (pauses))
  if <not <(left) = (45 - ([floor] of (now)))>> then
    set [left] to (45 - ([floor] of (now)))
    broadcast [draw]
  end
end

when [p] key pressed
if <(mode) = [play]> then
  set [pause began] to (timer)
  set [mode] to [pause]
else
  if <(mode) = [pause]> then
    change [pauses] by ((timer) - (pause began))
    set [mode] to [play]
  end
end
broadcast [draw]

when [space] key pressed
if <<(mode) = [lost]> or <(mode) = [won]>> then
  broadcast [again]
end

when I receive [again]
set [mode] to [note]
set [total] to 0
set [level] to 1
repeat until <<(level) > 3> or <(mode) = [lost]>>
  play the level
end
if <(level) > 3> then
  set [level] to 3
  set [mode] to [won]
  start sound [Triumph]
  if <(total) > (best)> then
    set [best] to (total)
  end
  broadcast [draw]
end` },
  sprites: [
    { name: 'Machine', from: 'Machine', x: 0, y: -30, costume: 'all', vars: { id: 0, age: 0 }, sounds: ['Low Whoosh', 'Collect', 'Oops', 'Crunch', 'Pop'], code: `
when green flag clicked
hide
set [id] to 0
repeat 4
  change [id] by 1
  go to x: (((id) * 110) - 275) y: -30
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show
forever
  if <(mode) = [play]> then
    check my clock
  end
  switch costume to (join (item (id) of [phase]) (id))
  if <(item (id) of [phase]) = [ready]> then
    set y to (-30 + (([sin] of ((now) * 700)) * 3))
  else
    set y to -30
  end
end

define check my clock :: fast
set [age] to ((now) - (item (id) of [started]))
if <<(item (id) of [phase]) = [busy]> and <(age) > (item (id) of [needs])>> then
  replace item (id) of [phase] with [ready]
  start sound [Collect]
end
if <<(item (id) of [phase]) = [ready]> and <(age) > ((item (id) of [needs]) + (item (level) of [grace]))>> then
  replace item (id) of [phase] with [hot]
  start sound [Crunch]
  change [points] by -1
  broadcast [draw]
end
if <<(item (id) of [phase]) = [hot]> and <(age) > (((item (id) of [needs]) + (item (level) of [grace])) + 4)>> then
  replace item (id) of [phase] with [idle]
end

define use me :: fast
if <(mode) = [play]> then
  if <(item (id) of [phase]) = [ready]> then
    replace item (id) of [phase] with [idle]
    change [points] by (item (id) of [gift])
    start sound [Pop]
    broadcast [draw]
  else
    if <(item (id) of [phase]) = [busy]> then
      replace item (id) of [phase] with [idle]
      start sound [Oops]
    else
      if <(item (id) of [phase]) = [idle]> then
        replace item (id) of [phase] with [busy]
        replace item (id) of [started] with (now)
        choose a time
        start sound [Low Whoosh]
      end
    end
  end
end

define choose a time :: fast
if <(level) = 3> then
  replace item (id) of [needs] with (((item (id) of [cook]) * 0.7) * ((pick random 8 to 14) / 10))
end

when this sprite clicked
use me

when [1] key pressed
if <(id) = 1> then
  use me
end

when [2] key pressed
if <(id) = 2> then
  use me
end

when [3] key pressed
if <(id) = 3> then
  use me
end

when [4] key pressed
if <(id) = 4> then
  use me
end` },
    { name: 'Bar', from: 'Meter', x: -165, y: 52, size: 82, costume: 'm0', vars: { id: 0, age: 0, part: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 4
  change [id] by 1
  go to x: (((id) * 110) - 275) y: 52
  create clone of [myself]
end

when I start as a clone
show
forever
  measure
  switch costume to (join [m] (round (part)))
end

define measure :: fast
set [age] to ((now) - (item (id) of [started]))
set [part] to 0
if <(item (id) of [phase]) = [busy]> then
  set [part] to (((age) / (item (id) of [needs])) * 20)
end
if <(item (id) of [phase]) = [ready]> then
  set [part] to (20 - ((((age) - (item (id) of [needs])) / (item (level) of [grace])) * 20))
end
if <(part) < 0> then
  set [part] to 0
end
if <(part) > 20> then
  set [part] to 20
end` },
    { name: 'Panel', from: 'Panel', x: 0, y: 160 },
    { name: 'Note', from: 'Note', x: 0, y: 40, visible: false, code: `
when I receive [draw]
if <(mode) = [play]> then
  hide
else
  show
end` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the screen
end

define write the screen :: fast
write (join [LEVEL ] (level)) at -226 159 size 60
write (join (join (join [POINTS ] (points)) [/]) (item (level) of [targets])) at -90 159 size 60
write (join [TIME ] (left)) at 122 159 size 60
if <(mode) = [note]> then
  middle (join [LEVEL ] (level)) 62 110
  middle (join (join [REACH ] (item (level) of [targets])) [ POINTS!]) 14 66
end
if <(mode) = [pause]> then
  middle [PAUSE] 62 110
  middle [ALL CLOCKS STAND STILL] 14 52
end
if <(mode) = [done]> then
  middle [WELL DONE!] 40 100
end
if <(mode) = [lost]> then
  middle [TIME IS UP!] 62 100
  middle [SPACE: TRY AGAIN] 14 66
end
if <(mode) = [won]> then
  middle (join [TOTAL ] (total)) 62 100
  middle (join [BEST ] (best)) 14 80
end

define middle (words) (up) (big) :: fast
write (words) at (0 - (((length of (words)) + 1) * ((big) * 0.1))) (up) size (big)` },
  ],
  steps: [
    { title: 'Four machines', do: 'Make four clones with id 1 to 4 next to each other. What a machine is doing stands in the list phase: idle, busy, ready or hot. The costume follows the list.', code: 'switch costume to (join (item (id) of [phase]) (id))' },
    { title: 'One clock for all', do: 'The stage resets the timer when a level begins and copies it into now, again and again. All machines read now, never the timer.' },
    { title: 'Remember the start', do: 'A click on an idle machine makes it busy and writes now into its place in the list started. No waiting blocks at all!', code: 'replace item (id) of [started] with (now)' },
    { title: 'Its own clock', do: 'Every machine works out its age: now minus started. When age is larger than its item in needs, it is ready.', code: 'set [age] to ((now) - (item (id) of [started]))' },
    { title: 'Collect in time', do: 'A click on a ready machine pays its gift and makes it idle. A click while it is busy spoils the crystal. After the grace time it is hot for 4 seconds and costs a point.' },
    { title: 'Bars', do: 'A bar has costumes m0 to m20. While busy it fills: age divided by needs, times 20. When ready it runs empty and shows how long you may still wait.' },
    { title: 'An honest pause', do: 'The timer never stops. Save the moment when the pause begins. At the end add its length to pauses, and use timer minus pauses for now.', code: 'change [pauses] by ((timer) - (pause began))' },
    { title: 'Three levels', do: 'Targets, speed and grace come from lists, one item for each level. In level 3 every start needs another time, so you must watch the bars.' },
  ],
  hints: ['All machines are ready at the same moment? Then they share one number. Each needs its own item in started.', 'A machine is ready at once in the second level? Clear the list started and set now back to 0.', 'After a pause everything overheats? You use the timer somewhere instead of now.', 'Points drop again and again? A hot machine must pay only once, when it changes from ready to hot.'],
  extra: ['Let players buy a fifth machine with their points.', 'Add a cold spray that saves one hot machine.', 'Show how many seconds you lost because a ready machine had to wait.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'Key 1 starts only machine 1', test: [...run, ['key', '1', 0.1], ['wait', 0.2], ['is', `${ph(0)} === "busy" && ${ph(1)} === "idle" && ${ph(3)} === "idle"`, 'After key 1 only the first machine should be busy.'], ['is', 'v("now") > 0.1', 'now should run with the timer.']] },
    { medal: 'bronze', step: 4, text: 'Each machine is ready at its own time', test: [...run, ['keys', ['1', '2', '3', '4'], 0.1], ['wait', 3.4], ['is', `${ph(0)} === "ready" && ${ph(1)} === "busy" && ${ph(3)} === "busy"`, 'After 3.5 seconds only machine 1 should be ready.'], ['wait', 2], ['is', `${ph(1)} === "ready" && ${ph(2)} === "busy"`, 'After 5.5 seconds machine 2 should be ready too.']] },
    { medal: 'silver', step: 5, text: 'A crystal pays once', test: [...run, ['key', '2', 0.1], ['wait', 5.4], ['key', '2', 0.1], ['wait', 0.2], ['is', `v("points") == 2 && ${ph(1)} === "idle"`, 'Machine 2 should pay 2 points and be idle again.']] },
    { medal: 'silver', step: 5, text: 'Too early spoils, too late overheats', test: [...run, ['key', '3', 0.1], ['wait', 1], ['key', '3', 0.1], ['wait', 0.2], ['is', `${ph(2)} === "idle" && v("points") == 0`, 'A click while busy should spoil the crystal.'], ['key', '1', 0.1], ['wait', 6.6], ['is', `${ph(0)} === "hot"`, 'A crystal that waits too long should overheat the machine.'], ['until', `${ph(0)} === "idle"`, 6, 'After cooling down the machine should be idle again.']] },
    { medal: 'silver', step: 7, text: 'A pause does not cheat the clocks', test: [...run, ['key', '4', 0.1], ['wait', 1], ['key', 'p', 0.1], ['wait', 0.2], ['is', '(window.n = v("now"), v("mode") === "pause")', 'P should make a pause.'], ['wait', 12], ['key', 'p', 0.1], ['wait', 0.3], ['is', `${ph(3)} === "busy" && v("now") - window.n < 1.5`, 'After 12 seconds of pause, now should go on where it was.']] },
    { medal: 'gold', step: 8, text: 'A busy worker reaches the target of level 1', test: [...run, worker(46, 'v("level") > 1'), ['is', 'v("level") == 2', 'With 25 points level 2 should begin.'], ['until', 'v("mode") === "play" && v("points") == 0', 7, 'Level 2 should start with 0 points.']] },
    { medal: 'gold', step: 8, text: 'Without points the time runs out', test: [...run, ['wait', 44], ['until', 'v("mode") === "lost"', 5, 'After 45 seconds without points the game should be lost.'], ['wait', 2], ['key', 'space', 0.1], ['until', 'v("mode") === "play" && v("left") > 40', 6, 'Space should start a new game.']] },
  ],
  play: [...run, worker(15, 'v("points") > 7 && l("phase").includes("ready") && l("phase").includes("busy")'), ['shot'], ['key', 'p', 0.1], ['wait', 0.4], ['shot'], ['key', 'p', 0.1], worker(46, 'v("mode") === "won"'), worker(110, 'v("mode") === "won" || v("mode") === "lost"'), ['wait', 0.5], ['is', 'v("mode") === "won" && v("total") > 100', 'three levels can be won'], ['shot'], ['key', 'space', 0.1], ...run, ['keys', ['1', '2', '3', '4'], 0.1], ['wait', 7.6], ['shot'], ['is', `${ph(0)} === "hot"`, 'overheats'], ['until', 'v("mode") === "lost"', 50, 'loses'], ['wait', 0.3], ['shot'], ['flag'], ...run, ['is', 'v("level") == 1 && v("points") == 0 && clones("Machine") == 4', 'plays again']],
}
