import { C, lite, dark, pic, star } from '../../art/draw.mjs'
import { S, letters, button, card, paper, put, write, wipe, born } from './kit.mjs'
const COL = [C.pink, C.sky, C.mint, C.orange]
const choice = (k) => pic(98, 56, (p) => { p.rect(2, 6, 94, 48, 16, dark(COL[k], 0.5)).rect(2, 2, 94, 47, 16, [lite(COL[k], 0.25), COL[k]], C.ink, 3).circ(17, 14, 8, 'rgba(255,255,255,0.85)').text(String(k + 1), 17, 18.5, 13, C.deep) })
const big = pic(300, 150, (p) => paper(p, 5, 4, 290, 134, 24)), panel = pic(150, 210, (p) => { card(p, 5, 4, 140, 194, 20); ['PLUS', 'TIMES', 'ROW', 'LOOK'].forEach((s, i) => p.circ(24, 32 + i * 46, 7, COL[i], '#FFFFFF', 1.8).text(s, 38, 38 + i * 46, 17, '#FFFFFF', { align: 'start' })) })
const dot = pic(24, 24, (p) => p.poly(star(12, 13, 10), ['#FF9AD8', C.pink], C.ink, 1.8))
const start = [['wait', 0.4], ['key', 'space', 0.1], ['until', 'v("mode") === "task"', 6, 'Space should start the training, mode should be task.']]
const coach = (secs, stop, wrong = 'false') => ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; if (v('mode') !== 'task' || W.f % 14) return []; const c = l('choices'), r = c.findIndex((x) => Number(x) === Number(v('right'))); return [String((${wrong}) ? ((r + 1) % 4) + 1 : r + 1)] })()`, secs, stop]
export default {
  id: 'L2S12', title: 'Brain Gym', idea: 'A program that adapts: every skill has its own level, two right answers lift it, and one miss lowers it.',
  story: '90 seconds, four skills, tasks that never end. The gym notices how good you are and makes the tasks just hard enough. What is your strongest side?', how: 'Press space to start. Click an answer or press 1, 2, 3 or 4. Fast answers earn more. In Look, count the stars before they are gone.',
  power: [['define make a task (skill)', 'invents a new task'], ['(item (skill) of [level])', 'every skill has its own number'], ['create clone of [myself]', 'stars and answer cards']],
  art: { Choice: { costumes: Object.fromEntries([0, 1, 2, 3].map((k) => ['c' + (k + 1), choice(k)]).concat([['all', pic(400, 56, (p) => [0, 1, 2, 3].forEach((k) => put(p, choice(k), 50 + k * 100, 28)))]])) }, Board: { costumes: { big, panel } }, Dot: { costumes: { dot } }, Again: { costumes: { start: button('Start', C.mint) } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWY+-×?!:.') } },
  backdrops: ['Puzzle Board'],
  vars: { mode: 'ready', skill: 1, task: '', right: 0, first: 0, second: 0, points: 0, best: 0, left: 90, began: 0, bonus: 0, stars: 0, i: 0, picked: 0, number: 0, strong: 1, weak: 1, 'all right': 0, line: '' },
  lists: { names: ['PLUS', 'TIMES', 'ROW', 'LOOK'], level: [1, 1, 1, 1], run: [0, 0, 0, 0], hits: [0, 0, 0, 0], misses: [0, 0, 0, 0], choices: [] },
  stage: { sounds: ['Collect', 'Oops', 'Win', 'Pop', 'Zoop'], give: `
when [1] key pressed
set [picked] to 1

when [2] key pressed
set [picked] to 2

when [3] key pressed
set [picked] to 3

when [4] key pressed
set [picked] to 4

when [space] key pressed
broadcast [start]`, code: `
when green flag clicked
set [mode] to [ready]
clear the book
broadcast [draw]

when I receive [start]
if <<(mode) = [ready]> or <(mode) = [report]>> then
  clear the book
  reset timer
  set [mode] to [task]
  repeat until <(left) = 0>
    make a task ((((number) - 1) mod 4) + 1)
    broadcast [draw]
    broadcast [new task]
    wait for an answer
  end
  write the report
end

define clear the book :: fast
set [points] to 0
set [left] to 90
set [number] to 1
set [all right] to 0
set [i] to 1
repeat 4
  replace item (i) of [level] with 1
  replace item (i) of [run] with 0
  replace item (i) of [hits] with 0
  replace item (i) of [misses] with 0
  change [i] by 1
end

when green flag clicked
forever
  if <<(mode) = [task]> or <(mode) = [answer]>> then
    set [left] to (90 - ([floor] of (timer)))
    if <(left) < 0> then
      set [left] to 0
    end
  end
  wait 0 seconds
end

define make a task (which) :: fast
set [skill] to (which)
set [stars] to 0
if <(skill) = 1> then
  plus task (item 1 of [level])
end
if <(skill) = 2> then
  times task (item 2 of [level])
end
if <(skill) = 3> then
  row task (item 3 of [level])
end
if <(skill) = 4> then
  set [stars] to (pick random ((item 4 of [level]) + 2) to (((item 4 of [level]) * 3) + 3))
  set [right] to (stars)
  set [task] to [HOW MANY?]
end
mix the choices

define plus task (hard) :: fast
set [first] to (pick random ((hard) * 5) to ((hard) * 18))
set [second] to (pick random 2 to ((hard) * 10))
set [right] to ((first) + (second))
set [task] to (join (join (first) [+]) (second))
if <<(hard) > 1> and <(pick random 1 to 2) = 1>> then
  set [task] to (join (join (right) [-]) (second))
  set [right] to (first)
end

define times task (hard) :: fast
set [first] to (pick random 2 to ((hard) * 3))
set [second] to (pick random ((hard) + 1) to ((hard) + 6))
set [right] to ((first) * (second))
set [task] to (join (join (first) [×]) (second))

define row task (hard) :: fast
set [first] to (pick random 1 to ((hard) * 4))
set [second] to (pick random 2 to ((hard) + 3))
set [task] to []
set [i] to 1
repeat 3
  set [task] to (join (task) (join (first) [ ]))
  if <(hard) > 3> then
    set [first] to ((first) * 2)
    change [first] by 1
  else
    change [first] by (second)
    if <(hard) > 1> then
      change [second] by 1
    end
  end
end
set [task] to (join (task) [?])
set [right] to (first)

define mix the choices :: fast
delete all of [choices]
add (right) to [choices]
repeat until <(length of [choices]) = 4>
  set [first] to ((right) + (pick random -6 to 6))
  if <<(first) > 0> and <not <[choices] contains (first) ?>>> then
    insert (first) at (pick random 1 to ((length of [choices]) + 1)) of [choices]
  end
end

define wait for an answer
set [picked] to 0
set [began] to (timer)
wait until <<(picked) > 0> or <(left) = 0>>
if <(picked) > 0> then
  set [mode] to [answer]
  judge
  broadcast [judged]
  broadcast [draw]
  wait 0.5 seconds
  set [mode] to [task]
  change [number] by 1
end

define judge :: fast
if <(item (picked) of [choices]) = (right)> then
  set [bonus] to (5 - ([floor] of ((timer) - (began))))
  if <(bonus) < 0> then
    set [bonus] to 0
  end
  change [points] by (((item (skill) of [level]) * 10) + (bonus))
  change [all right] by 1
  replace item (skill) of [hits] with ((item (skill) of [hits]) + 1)
  replace item (skill) of [run] with ((item (skill) of [run]) + 1)
  if <<(item (skill) of [run]) = 2> and <(item (skill) of [level]) < 5>> then
    replace item (skill) of [level] with ((item (skill) of [level]) + 1)
    replace item (skill) of [run] with 0
    start sound [Zoop]
  end
  start sound [Collect]
else
  replace item (skill) of [misses] with ((item (skill) of [misses]) + 1)
  replace item (skill) of [run] with 0
  if <(item (skill) of [level]) > 1> then
    replace item (skill) of [level] with ((item (skill) of [level]) - 1)
  end
  start sound [Oops]
end

define write the report :: fast
set [strong] to 1
set [weak] to 1
set [i] to 2
repeat 3
  compare (i)
  change [i] by 1
end
if <(points) > (best)> then
  set [best] to (points)
end
set [mode] to [report]
start sound [Win]
broadcast [draw]

define compare (which) :: fast
if <(((item (which) of [level]) * 10) + ((item (which) of [hits]) - (item (which) of [misses]))) > (((item (strong) of [level]) * 10) + ((item (strong) of [hits]) - (item (strong) of [misses])))> then
  set [strong] to (which)
end
if <(((item (which) of [level]) * 10) + ((item (which) of [hits]) - (item (which) of [misses]))) < (((item (weak) of [level]) * 10) + ((item (weak) of [hits]) - (item (weak) of [misses])))> then
  set [weak] to (which)
end` },
  sprites: [
    { name: 'Panel', from: 'Board', x: -160, y: 28, costume: 'panel' }, { name: 'Card', from: 'Board', x: 76, y: 54, costume: 'big' },
    { name: 'Time Bar', from: 'Meter', x: 76, y: 152, size: 160, costume: 'm20', code: `
when green flag clicked
forever
  switch costume to (join [m] ([ceiling] of ((left) / 4.5)))
end` },
    { name: 'Level Bar', from: 'Meter', x: -156, y: 82, size: 104, costume: 'm4', vars: { id: 0, shown: 4 }, code: `
when green flag clicked
hide
set [id] to 0
set [shown] to 4
repeat 4
  change [id] by 1
  go to x: -156 y: (122 - ((id) * 46))
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show
forever
  change [shown] by ((((item (id) of [level]) * 4) - (shown)) / 5)
  switch costume to (join [m] (round (shown)))
end` },
    { name: 'Choice', from: 'Choice', x: 76, y: -84, size: 80, costume: 'all', vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
hide
set [id] to 0
repeat 4
  change [id] by 1
  switch costume to (id)
  go to x: (((id) * 80) - 124) y: -84
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show

when this sprite clicked
start sound [Pop]
set [picked] to (id)

when I receive [judged]
if <(item (id) of [choices]) = (right)> then
  repeat 5
    change y by 3
    change [brightness] effect by 7
  end
  repeat 5
    change y by -3
    change [brightness] effect by -7
  end
else
  if <(picked) = (id)> then
    set [ghost] effect to 60
    repeat 3
      change x by 5
      wait 0.04 seconds
      change x by -5
      wait 0.04 seconds
    end
    set [ghost] effect to 0
  end
end` },
    { name: 'Star', from: 'Dot', visible: false, vars: { copy: 0, id: 0 }, code: `
when I receive [new task]
if <(copy) = 1> then
  delete this clone
end
hide
show the stars

define show the stars :: fast
set [copy] to 1
set [id] to 0
repeat (stars)
  go to x: (((((id) mod 6) * 40) - 24) + (pick random -8 to 8)) y: ((66 - (([floor] of ((id) / 6)) * 30)) + (pick random -5 to 5))
  change [id] by 1
  create clone of [myself]
end
set [copy] to 0

when I start as a clone
set size to 110 %
show
wait 2 seconds
repeat 8
  change [ghost] effect by 12
end
delete this clone` },
    { name: 'Pixel', from: 'Pixel', x: -168, y: -124, size: 88, costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], rot: 'left-right', code: `
when I receive [judged]
if <(item (picked) of [choices]) = (right)> then
  switch costume to [pixel-cheer]
else
  switch costume to [pixel-hurt]
end
wait 0.6 seconds
switch costume to [pixel-idle]` },
    { name: 'Start Button', from: 'Again', x: 76, y: -146, costume: 'start', code: `
when this sprite clicked
broadcast [start]

when I receive [draw]
if <<(mode) = [ready]> or <(mode) = [report]>> then
  show
else
  hide
end` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the page
end

define write the page :: fast
set [brightness] effect to 0
write (join [POINTS ] (points)) at -232 154 size 56
if <(mode) = [task]> then
  set [i] to 1
  repeat 4
    write (item (i) of [choices]) at (((i) * 80) - (124 + (((length of (item (i) of [choices])) + 1) * 6.4))) -84 size 64
    change [i] by 1
  end
end
set [brightness] effect to -80
if <(mode) = [task]> then
  if <(skill) = 4> then
    write (task) at 10 94 size 60
  else
    write (item (skill) of [names]) at 40 98 size 50
    write (task) at (76 - (((length of (task)) + 1) * 11)) 48 size 110
  end
end
if <(mode) = [ready]> then
  write [90 SECONDS] at -20 72 size 90
  write [PRESS SPACE] at 4 32 size 62
end
if <(mode) = [report]> then
  write (join [STRONG: ] (item (strong) of [names])) at -46 94 size 62
  write (join [TRAIN MORE: ] (item (weak) of [names])) at -46 68 size 62
  write (join [RIGHT: ] (all right)) at -46 42 size 62
  write (join [BEST: ] (best)) at -46 16 size 62
end` },
  ],
  steps: [
    { title: 'A task maker', do: 'Make one block for each skill. It gets hard, a number from 1 to 5, and invents a task with numbers that grow with it. Each one sets task and right.' },
    { title: 'Four choices', do: 'Put the right answer into choices. Then insert numbers near it at random places, but never the same one twice and nothing below 1.', code: 'if <not <[choices] contains (first) ?>> then\n  insert (first) at (pick random 1 to ((length of [choices]) + 1)) of [choices]\nend' },
    { title: 'Look', do: 'The fourth skill shows stars for 2 seconds. Each star is a clone. After that you must know how many there were.' },
    { title: 'Judge', do: 'Compare the picked choice with right. Count hits and misses for each skill in lists, so you can write a report later.' },
    { title: 'Up and down', do: 'run counts right answers in a row for this skill. At 2 the level goes up and run starts again. A miss sets run to 0 and the level down by 1.', code: 'if <<(item (skill) of [run]) = 2> and <(item (skill) of [level]) < 5>> then\n  replace item (skill) of [level] with ((item (skill) of [level]) + 1)\nend' },
    { title: 'Speed bonus', do: 'Remember the timer when the task appears. A right answer earns 10 times the level plus 5, minus the seconds you needed, but never less than nothing.' },
    { title: '90 seconds', do: 'left is 90 minus the timer. The training goes on until left is 0. The bar at the top shows it.' },
    { title: 'The report', do: 'Give each skill a value: its level times 10 plus hits minus misses. The largest is your strong side, the smallest is the one to train.' },
  ],
  hints: ['The choices loop never ends? With a right answer of 1 there are few numbers near it. Give the random range enough space.', 'Level jumps by two? Set run back to 0 when the level goes up.', 'Time goes on in the report? Only change left while a task is running.', 'All skills get harder together? Use the item of the skill, not one variable for all.'],
  extra: ['Add a fifth skill of your own.', 'Keep the report of the last three trainings in a list.', 'Let the gym ask the weak skill more often.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'A task has four different choices, one is right', test: [...start, ...[1, 2, 3, 4].flatMap(() => [['is', 'l("choices").length === 4 && new Set(l("choices").map(Number)).size === 4', 'There should be four different numbers in choices.'], ['is', 'l("choices").map(Number).includes(Number(v("right")))', 'One of the choices must be the right answer.'], coach(1, 'v("mode") === "answer"'), ['wait', 0.7]])] },
    { medal: 'bronze', step: 1, text: 'Tasks for plus are worked out correctly', test: [...start, ['is', 'v("skill") == 1 && /\\d+[+-]\\d+/.test(v("task")) && eval(v("task")) == v("right")', 'right should be the answer of the shown task.'], coach(2, 'v("skill") == 2'), ['wait', 0.2], ['is', 'eval(String(v("task")).replace("×", "*")) == v("right")', 'The second skill multiplies.']] },
    { medal: 'silver', step: 5, text: 'Two right answers lift the level of this skill', test: [...start, coach(9, 'v("number") == 6'), ['is', 'l("level")[0] == 2 && l("level")[1] == 1', 'After two right plus tasks the level of plus should be 2, the others still 1.'], coach(9, 'v("number") == 9'), ['is', 'l("level").every((x) => x == 2)', 'After two rounds all levels should be 2.']] },
    { medal: 'silver', step: 5, text: 'A miss lowers the level, but never below 1', test: [...start, ['is', '(l("level")[0] = 3, true)', 'A task should run.'], coach(1, 'v("mode") === "answer"', 'true'), ['wait', 0.2], ['is', 'l("level")[0] == 2 && l("misses")[0] == 1 && v("points") == 0', 'After a miss level 3 should become 2.'], ['wait', 0.5], coach(1, 'v("mode") === "answer"', 'true'), ['wait', 0.2], ['is', 'l("level")[1] == 1', 'Level 1 is the lowest.']] },
    { medal: 'silver', step: 3, text: 'Look shows as many stars as the answer says', test: [...start, coach(6, 'v("skill") == 4 && v("mode") === "task"'), ['wait', 0.2], ['is', 'clones("Star") == v("right") && v("right") > 1', 'The number of stars should be the right answer.'], ['wait', 3], ['is', 'clones("Star") === 0', 'After a moment the stars should be gone.']] },
    { medal: 'gold', step: 6, text: 'Fast answers earn more than slow ones', test: [...start, ['wait', 0.2], coach(1, 'v("mode") === "answer"'), ['is', 'v("points") > 13 && v("points") < 16', 'A fast answer on level 1 should earn about 15.'], ['wait', 7], ['is', '(window.p = v("points"), true)', 'A task should run.'], coach(1, 'v("mode") === "answer"'), ['is', 'v("points") - window.p == 10', 'After 6 seconds only the 10 points of level 1 are left.']] },
    { medal: 'gold', step: 8, text: 'After 90 seconds the report names both sides', test: [...start, coach(95, 'v("mode") === "report"', 'v("skill") == 2'), ['until', 'v("mode") === "report"', 5, 'After 90 seconds the report should come.'], ['is', 'v("weak") == 2 && v("strong") != 2 && v("best") > 100', 'Only times was wrong: that is the weak side.']] },
  ],
  play: [...start, coach(12, 'v("number") == 16 && v("mode") === "task"'), ['wait', 0.3], ['shot'], coach(9, 'v("number") == 20 && v("mode") === "task"'), ['wait', 0.3], ['shot'], coach(90, 'v("mode") === "report"', 'v("skill") == 3 && v("number") % 3 == 0'), ['until', 'v("mode") === "report"', 5, 'report'], ['wait', 0.4], ['shot'], ['is', 'l("level")[0] == 5 && v("left") == 0', 'goes up to level 5'], ['key', 'space', 0.1], ['wait', 0.6], ['is', 'v("points") == 0 && v("left") > 88 && l("level")[0] == 1', 'plays again'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "ready" && v("best") > 100', 'ready'], ['shot']],
}
