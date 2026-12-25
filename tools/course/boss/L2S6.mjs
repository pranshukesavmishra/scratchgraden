import { pic } from '../../art/draw.mjs'
import { S, letters, card } from './kit.mjs'
// Way points of the three tracks. The last point of each track is its start line.
const WAY = [[[170, 60], [170, -60], [0, -120], [-170, -60], [-170, 60], [0, 120]], [[-90, 120], [10, 70], [95, 50], [180, -10], [105, -120], [-80, -125], [-170, -5]], [[100, -105], [-80, -110], [-175, -5], [-120, 125], [-55, 70], [5, 5], [65, 65], [130, 120], [190, -5]]]
const strip = pic(480, 26, (p) => p.rect(2, 1, 476, 23, 11, 'rgba(28,14,70,0.82)', 'rgba(255,255,255,0.4)', 1.4)), note = pic(300, 130, (p) => card(p, 5, 4, 290, 114, 24))
const gate = pic(60, 60, (p) => p.circ(30, 30, 24, 'rgba(255,240,150,0.25)', '#FFE27A', 4).circ(30, 30, 12, undefined, 'rgba(255,255,255,0.8)', 2.5))
const drive = (secs, stop, gas = 1) => ['bot', `(() => { const c = s('Car'), i = v('from') + v('gate'), tx = l('way x')[i], ty = l('way y')[i]; let a = Math.atan2(tx - c.x, ty - c.y) * 57.3 - c.dir; a = ((a + 540) % 360) - 180; const k = []; if (a > 6) k.push('right arrow'); if (a < -6) k.push('left arrow'); if (${gas} && (Math.abs(a) < 45 || c.v('speed') < 2.2)) k.push('up arrow'); return k })()`, secs, stop]
const ready = [['until', 'v("mode") === "race"', 7, 'After the lights, mode should be race.']]
export default {
  id: 'L2S6', title: 'Ghost Racer', idea: 'Record a lap as lists of places and play it back by the clock: then you can race against yourself.',
  story: 'Your toughest rival is you! Drive three laps. Your best lap is recorded, and a pale ghost car drives it again next to you. Can you beat your own ghost?', how: 'Up is gas, down brakes, left and right steer. Drive through the yellow rings in order. Keys 1, 2 and 3 choose the track, space starts again.',
  power: [['add (x position) to [now x]', 'writes a place into a list'], ['(item (spot) of [ghost x])', 'reads it again later'], ['(([sin] of (direction)) * (speed))', 'how much of the speed goes sideways']],
  art: { Strip: { costumes: { strip } }, Note: { costumes: { note } }, Ring: { costumes: { ring: gate } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWXY/:.!+-') } },
  backdrops: ['Race Track 1', 'Race Track 2', 'Race Track 3'],
  vars: { track: 1, mode: 'lights', lap: 1, gate: 0, from: 0, 'gate count': 6, 'lap began': 0, 'lap time': 0, 'last lap': 0, 'ghost time': 0, hud: '', line: '', wins: 0, i: 0, sent: 0 },
  lists: { 'way x': WAY.flat().map((p) => p[0]), 'way y': WAY.flat().map((p) => p[1]), 'first gate': [0, 6, 13], 'gates of track': [6, 7, 9], 'start dir': [90, 0, 180], best: [0, 0, 0], reports: ['', '', ''], 'now x': [], 'now y': [], 'now dir': [], 'ghost x': [], 'ghost y': [], 'ghost dir': [] },
  stage: { sounds: ['Computer Beep', 'Win', 'Collect', 'Pop'], give: 'when [1] key pressed\nset [track] to 1\nbroadcast [new race]\n\nwhen [2] key pressed\nset [track] to 2\nbroadcast [new race]\n\nwhen [3] key pressed\nset [track] to 3\nbroadcast [new race]\n\nwhen [space] key pressed\nbroadcast [again]', code: `
when green flag clicked
set [track] to 1
broadcast [new race]

when I receive [new race]
switch backdrop to (track)
delete all of [ghost x]
delete all of [ghost y]
delete all of [ghost dir]
set [ghost time] to 0
broadcast [again]

when I receive [again]
line up
broadcast [lights]
wait 3 seconds
reset timer
set [lap began] to 0
set [mode] to [race]
repeat until <(lap) > 3>
  set [lap time] to ((timer) - (lap began))
  write the strip
  wait 0 seconds
end
set [mode] to [done]
set [lap] to 3
write the strip
start sound [Win]
broadcast [results]

define line up :: fast
set [mode] to [lights]
set [lap] to 1
set [gate] to 0
set [sent] to 0
set [wins] to 0
set [lap time] to 0
set [from] to (item (track) of [first gate])
set [gate count] to (item (track) of [gates of track])
start a new tape
write the strip

define start a new tape :: fast
delete all of [now x]
delete all of [now y]
delete all of [now dir]

define write the strip :: fast
set [hud] to (join (join [LAP ] (lap)) [/3])
set [hud] to (join (hud) (join [   TIME ] ((round ((lap time) * 100)) / 100)))
if <(item (track) of [best]) > 0> then
  set [hud] to (join (hud) (join [   BEST ] (item (track) of [best])))
end

when I receive [gate reached]
change [gate] by 1
if <(gate) = (gate count)> then
  finish the lap
else
  start sound [Pop]
end

define finish the lap :: fast
set [last lap] to ((round ((lap time) * 100)) / 100)
if <<(ghost time) = 0> or <(last lap) < (ghost time)>> then
  set [ghost time] to (last lap)
  keep the tape as ghost
  change [wins] by 1
end
if <<(item (track) of [best]) = 0> or <(last lap) < (item (track) of [best])>> then
  replace item (track) of [best] with (last lap)
end
set [lap began] to (timer)
set [lap time] to 0
set [gate] to 0
set [sent] to 0
change [lap] by 1
start a new tape
start sound [Collect]

define keep the tape as ghost :: fast
delete all of [ghost x]
delete all of [ghost y]
delete all of [ghost dir]
set [i] to 1
repeat (length of [now x])
  add (item (i) of [now x]) to [ghost x]
  add (item (i) of [now y]) to [ghost y]
  add (item (i) of [now dir]) to [ghost dir]
  change [i] by 1
end` },
  sprites: [
    { name: 'Ring', from: 'Ring', x: 170, y: 60, size: 85, code: `
when green flag clicked
forever
  if <(mode) = [done]> then
    hide
  else
    go to x: (item (((from) + (gate)) + 1) of [way x]) y: (item (((from) + (gate)) + 1) of [way y])
    show
    turn right 3 degrees
  end
end` },
    { name: 'Ghost', from: 'Racer', x: -30, y: 120, size: 50, costumes: ['blue'], visible: false, vars: { spot: 0 }, code: `
when green flag clicked
set [ghost] effect to 55
forever
  set [spot] to (([floor] of ((lap time) * 30)) + 1)
  if <<(mode) = [race]> and <(spot) < (length of [ghost x])>> then
    go to x: (item (spot) of [ghost x]) y: (item (spot) of [ghost y])
    point in direction (item (spot) of [ghost dir])
    show
  else
    hide
  end
end` },
    { name: 'Car', from: 'Racer', x: 0, y: 120, size: 50, costumes: ['red'], vars: { speed: 0, 'side x': 0, 'side y': 0, grip: 0.2 }, sounds: ['Skid'], code: `
when I receive [lights]
stop [other scripts in sprite]
erase all
pen up
set pen size to 3
set pen color to [#3E4156]
set [speed] to 0
set [side x] to 0
set [side y] to 0
go to x: (item ((from) + (gate count)) of [way x]) y: (item ((from) + (gate count)) of [way y])
point in direction (item (track) of [start dir])
wait until <(mode) = [race]>
repeat until <(mode) = [done]>
  steer and slide
  record my place
  look for the ring
end

define steer and slide :: fast
set [grip] to 0.2
if <key [up arrow] pressed?> then
  change [speed] by 0.16
end
if <key [down arrow] pressed?> then
  change [speed] by -0.3
end
if <key [left arrow] pressed?> then
  turn left ((speed) * 1.3) degrees
end
if <key [right arrow] pressed?> then
  turn right ((speed) * 1.3) degrees
end
set [speed] to ((speed) * 0.97)
if <touching color [#5CC46A] ?> then
  set [speed] to ((speed) * 0.93)
  set [grip] to 0.1
end
if <(speed) < 0> then
  set [speed] to 0
end
set [side x] to (((side x) * (1 - (grip))) + ((([sin] of (direction)) * (speed)) * (grip)))
set [side y] to (((side y) * (1 - (grip))) + ((([cos] of (direction)) * (speed)) * (grip)))
draw a skid mark
go to x: ((x position) + (side x)) y: ((y position) + (side y))

define draw a skid mark :: fast
if <([abs] of (((side x) * ([cos] of (direction))) - ((side y) * ([sin] of (direction))))) > 1.3> then
  pen down
else
  pen up
end

define record my place :: fast
repeat until <(length of [now x]) > ((lap time) * 30)>
  add (x position) to [now x]
  add (y position) to [now y]
  add (direction) to [now dir]
end

define look for the ring :: fast
if <(distance to [Ring]) < 38> then
  if <(sent) = (gate)> then
    set [sent] to ((gate) + 1)
    broadcast [gate reached]
  end
end` },
    { name: 'Lights', from: 'Signal Light', x: 0, y: -52, size: 78, costume: 'red', costumes: ['red', 'yellow', 'green'], sounds: ['Computer Beep'], code: `
when I receive [lights]
stop [other scripts in sprite]
switch costume to [red]
show
wait 1.5 seconds
switch costume to [yellow]
wait 1.5 seconds
switch costume to [green]
start sound [Computer Beep]
wait 0.6 seconds
hide` },
    { name: 'Strip', from: 'Strip', x: 0, y: 167 },
    { name: 'Note', from: 'Note', x: 0, y: 0, visible: false, code: 'when I receive [results]\nshow\n\nwhen I receive [lights]\nhide' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { id: 0, kind: 0 }, code: `
when green flag clicked
hide
hang up the letters

define hang up the letters :: fast
set [kind] to 1
set [id] to 0
set size to 50 %
repeat 38
  change [id] by 1
  go to x: (((id) * 11.5) - 236) y: 166
  create clone of [myself]
end
set [kind] to 2
set size to 58 %
set [id] to 0
repeat 40
  change [id] by 1
  go to x: (((((id) - 1) mod 20) * 13) - 124) y: (22 - (([floor] of (((id) - 1) / 20)) * 34))
  create clone of [myself]
end
set [kind] to 0

when I start as a clone
forever
  if <(kind) = 1> then
    set [line] to (hud)
  else
    set [line] to (item (track) of [reports])
  end
  if <<(letter (id) of (line)) = []> or <<(kind) = 2> and <not <(mode) = [done]>>>> then
    hide
  else
    switch costume to (letter (id) of (line))
    show
  end
end

when I receive [results]
if <(kind) = 0> then
  if <(wins) > 1> then
    replace item (track) of [reports] with (join [YOU BEAT THE GHOST!   GHOST LAP ] (ghost time))
  else
    replace item (track) of [reports] with (join [THREE LAPS DONE!     GHOST LAP ] (ghost time))
  end
end` },
  ],
  steps: [
    { title: 'Speed and grip', do: 'speed grows with gas and shrinks by itself. The car does not go where it points at once: only a part of its movement, the grip, follows the nose. That makes it drift.', code: 'set [side x] to (((side x) * (1 - (grip))) + ((([sin] of (direction)) * (speed)) * (grip)))' },
    { title: 'Grass is slow', do: 'On the green color the car loses speed much faster and has less grip. Then cutting a corner does not pay.' },
    { title: 'Rings in order', do: 'The lists way x and way y hold the places of all rings. The ring shows only the next one. Near it, gate goes up by 1. Nobody can skip one.' },
    { title: 'Laps by the timer', do: 'When the last ring of a track is reached, the lap is done. Lap time is the timer minus lap began. Round it to 0.01.', code: 'set [last lap] to ((round ((lap time) * 100)) / 100)' },
    { title: 'Record the lap', do: 'Write place and direction into three lists, 30 times a second. Do not count loops, ask the clock: add items until the list is as long as lap time times 30.', code: 'repeat until <(length of [now x]) > ((lap time) * 30)>\n  add (x position) to [now x]\nend' },
    { title: 'Keep the best tape', do: 'A lap that is faster than ghost time becomes the new ghost: empty the ghost lists and copy every item over. Then start a new tape.' },
    { title: 'Play it back', do: 'The ghost looks at lap time too. Time times 30 plus 1 is the item it needs. So it drives exactly as fast as you did.', code: 'set [spot] to (([floor] of ((lap time) * 30)) + 1)' },
    { title: 'Three tracks and a race', do: 'Lights, three laps, a result, and keys 1 to 3 for the tracks. Each track keeps its own best lap. A new track needs a new ghost.' },
  ],
  hints: ['The ghost is ahead or behind on a slow computer? Then you counted loops. Both tape and ghost must use lap time.', 'The ghost drives a mix of two laps? Empty all three ghost lists before you copy.', 'One ring counts twice? Remember in sent which gate you have already reported.', 'The car slides like on ice? Make grip larger. On rails? Make it smaller.'],
  extra: ['Add a bridge of oil where grip is only 0.03.', 'Show how many hundredths you are ahead of the ghost at each ring.', 'Let a friend choose the color of the ghost.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Gas makes the car faster, and it rolls out', test: [...ready, ['key', 'up arrow', 1], ['is', 's("Car").v("speed") > 1.5 && s("Car").x > 25', 'With the up arrow the car should drive to the right.'], ['is', '(window.a = s("Car").v("speed"), true)', 'The race should run.'], ['wait', 0.6], ['is', 's("Car").v("speed") < window.a && s("Car").v("speed") > 0', 'Without gas it should slow down little by little.']] },
    { medal: 'bronze', step: 3, text: 'The rings must be passed in order', test: [...ready, ['put', 'Car', 0, -120], ['wait', 0.3], ['is', 'v("gate") == 0', 'Ring 3 must not count before ring 1.'], ['put', 'Car', 170, 60], ['until', 'v("gate") == 1', 1, 'Ring 1 should count.'], ['put', 'Car', 170, -60], ['until', 'v("gate") == 2', 1, 'Then ring 2 should count.']] },
    { medal: 'silver', step: 4, text: 'A full lap is timed', test: [...ready, drive(40, 'v("lap") == 2'), ['is', 'v("lap") == 2 && v("last lap") > 3 && v("last lap") < 40', 'After all six rings lap should be 2 and last lap hold the time.'], ['is', 'Math.abs(l("best")[0] - v("last lap")) < 0.001', 'The first lap is also the best one.']] },
    { medal: 'silver', step: 5, text: 'Your lap is recorded', test: [...ready, drive(3, 'v("lap time") > 2'), ['is', 'l("now x").length > 50 && l("now x").length < 72 && l("now dir").length === l("now x").length', 'After 2 seconds there should be about 60 places on the tape.']] },
    { medal: 'gold', step: 7, text: 'The ghost drives your best lap again', test: [...ready, ['is', '!s("Ghost").visible', 'In the first lap there is no ghost.'], drive(40, 'v("lap") == 2'), ['is', '(window.g = l("ghost x").length) > 90', 'The first lap should become the ghost.'], ['wait', 1.5], ['is', 's("Ghost").visible && Math.abs(s("Ghost").x - l("ghost x")[Math.floor(v("lap time") * 30)]) < 15', 'The ghost should be where you were at this moment of the best lap.']] },
    { medal: 'gold', step: 6, text: 'A slow lap does not replace the ghost', test: [...ready, drive(40, 'v("lap") == 2'), ['is', '(window.t = v("ghost time")) > 0', 'ghost time should hold the first lap.'], ['wait', 6], drive(40, 'v("lap") == 3'), ['is', 'v("ghost time") == window.t && v("last lap") > window.t', 'The ghost should stay the faster one.']] },
    { medal: 'gold', step: 8, text: 'Three laps end the race, and track 2 has its own best', test: [...ready, drive(60, 'v("mode") === "done"'), ['is', 'v("mode") === "done"', 'After lap 3 mode should be done.'], ['key', '2', 0.1], ['until', 'v("mode") === "race" && backdrop() === "Race Track 2"', 7, 'Key 2 should start track 2.'], ['is', 'l("best")[0] > 0 && l("best")[1] == 0 && l("ghost x").length === 0', 'Track 2 starts without a ghost and without a best lap.']] },
  ],
  play: [...ready, drive(40, 'v("lap") == 2'), drive(3, 'v("lap time") > 1.6', 0), drive(9, 's("Ghost").visible && v("gate") == 3'), ['shot'], drive(60, 'v("mode") === "done"'), ['wait', 0.5], ['is', 'v("mode") === "done"', 'track 1'], ['shot'], ['key', '2', 0.1], ['wait', 1], ['shot'], ...ready, drive(80, 'v("mode") === "done"'), ['is', 'v("mode") === "done" && l("best")[1] > 0', 'track 2'], ['key', '3', 0.1], ['wait', 0.3], ...ready, drive(100, 'v("lap") == 3 && v("gate") == 5'), ['shot'], drive(60, 'v("mode") === "done"'), ['is', 'v("mode") === "done" && l("best")[2] > 0', 'track 3'], ['key', 'space', 0.1], ['wait', 0.3], ...ready, ['is', 'v("lap") == 1 && l("ghost x").length > 50', 'again with ghost'], ['flag'], ['wait', 0.5], ['is', 'v("track") == 1 && v("mode") === "lights" && l("ghost x").length === 0', 'plays again']],
}
