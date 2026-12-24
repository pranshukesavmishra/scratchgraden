import { C, pic } from '../../art/draw.mjs'
import { S, letters, button, paper, write, wipe, born } from './kit.mjs'
// The keypad picture: 4 columns of 56 and 5 rows of 44 steps, first key at x -224, y 65. The names of the keys stand in the variable keys.
const body = pic(260, 344, (p) => { p.rect(4, 10, 252, 330, 30, 'rgba(10,4,30,0.45)').rect(4, 4, 252, 330, 30, ['#6B4CE0', '#3A2490'], C.ink, 4).rect(16, 16, 228, 62, 14, '#0E2B33', '#0A1A22', 4).rect(20, 20, 220, 26, 10, 'rgba(255,255,255,0.07)'); p.circ(130, 326, 0, C.ink) })
const lampPic = (on) => pic(24, 24, (p) => p.circ(12, 12, 10, on ? ['#FFF3B0', '#FFB92E', 'r'] : ['#3A5058', '#1B2E36', 'r'], C.ink, 2).text('M', 12, 17, 15, on ? '#7A4300' : '#6A8088'))
const sheet = pic(210, 214, (p) => { paper(p, 4, 4, 202, 200); for (let i = 0; i < 4; i++) p.line(18, 78 + i * 36, 192, 78 + i * 36, '#DCD2FF', 2) })
const keys = (s) => [...s].map((k) => { const i = '789÷456×123-C0.+'.indexOf(k); return ['tap', k === '=' ? -115 : -200 + 56 * (i % 4), k === '=' ? -118 : 58 - 44 * Math.floor(i / 4)] })
const solve = ['bot', `(() => { const W = window; if (v('mode') !== 'test') return []; const a = String(v('goal')); W.f = (W.f ?? 0) + 1; if (W.f % 6 < 3) return []; const done = String(v('shown')), fresh = v('fresh') == 1; if (!fresh && done === a) return ['e']; const c = a[fresh ? 0 : done.length]; return c === undefined ? ['c'] : [c] })()`, 55, 'v("mode") !== "test"']

export default {
  id: 'L2S1', title: 'Pocket Calculator', idea: 'One picture with 17 keys: column and row are worked out from the mouse, and a few states decide what the next key means.',
  story: 'Build a real pocket calculator: chains, decimals, memory and a paper with the last results. Then switch to test mode. Can your head beat the clock?', how: 'Click the keys or use the keyboard: 0 to 9, A add, S subtract, M times, D divide, P point, E equals, C clear. K keeps a number, R brings it back, T starts the test.',
  power: [['define press (key)', 'an own block with an input'], ['lists', 'the last four results'], ['create clone of [myself]', 'one copy for each letter on the screen']],
  art: { Case: { costumes: { case: body } }, Paper: { costumes: { paper: sheet } }, Memory: { costumes: { off: lampPic(false), on: lampPic(true) } }, Ink: { costumes: letters('0123456789.-+×÷=? ABCDEGHIKLMNOPRSTUWY!:/', '#FFFFFF') }, 'Test Button': { costumes: { test: button('Test', C.pink), stop: button('Stop', C.slate) } }, Flash: { costumes: { key: pic(52, 40, (p) => p.rect(2, 2, 48, 36, 10, 'rgba(255,255,255,0.75)')), wide: pic(220, 40, (p) => p.rect(2, 2, 216, 34, 10, 'rgba(255,255,255,0.75)')) } } },
  backdrops: ['Puzzle Board Light'],
  vars: { keys: '789÷456×123-C0.+====', shown: '0', total: 0, sign: '', fresh: 1, memory: 0, mode: 'sums', goal: 0, task: '', number: 0, seconds: 0, best: 0, first: 0, second: 0, result: 0, col: 0, row: 0, wrong: 0, spot: 1, digit: 0 },
  lists: { results: [] },
  stage: { sounds: ['Win', 'Collect', 'Oops', 'Pop'], code: `
when green flag clicked
set [mode] to [sums]
set [memory] to 0
delete all of [results]
broadcast [new paper]

when [t] key pressed
broadcast [test]

when I receive [test]
if <(mode) = [test]> then
  set [mode] to [sums]
else
  set [mode] to [test]
  set [number] to 1
  set [seconds] to 0
  set [wrong] to 0
  think of a task
end
broadcast [new paper]

define think of a task :: fast
set [first] to (pick random 2 to ((number) + 9))
set [second] to (pick random 2 to ((number) + 2))
set [sign] to (letter (pick random 1 to 4) of [+-×÷])
if <(sign) = [-]> then
  change [first] by (second)
end
if <(sign) = [÷]> then
  set [first] to ((first) * (second))
end
work out (first) (sign) (second)
set [goal] to (result)
set [task] to (join (join (first) (sign)) (second))
set [sign] to []
set [shown] to [0]
set [fresh] to 1

when I receive [answer]
if <(shown) = (goal)> then
  change [number] by 1
  start sound [Collect]
  if <(number) = 11> then
    set [mode] to [done]
    start sound [Win]
    if <<(best) = 0> or <(seconds) < (best)>> then
      set [best] to (seconds)
    end
  else
    think of a task
  end
else
  change [wrong] by 1
  change [seconds] by 3
  start sound [Oops]
  set [shown] to [0]
  set [fresh] to 1
end
broadcast [new paper]

when green flag clicked
forever
  wait 1 seconds
  if <(mode) = [test]> then
    change [seconds] by 1
    broadcast [new paper]
  end
end

define work out (a) (what) (b) :: fast
if <(what) = [+]> then
  set [result] to ((a) + (b))
end
if <(what) = [-]> then
  set [result] to ((a) - (b))
end
if <(what) = [×]> then
  set [result] to ((a) * (b))
end
if <(what) = [÷]> then
  set [result] to ((a) / (b))
end` },
  sprites: [
    { name: 'Case', from: 'Case', x: -112, y: 0 },
    { name: 'Keypad', from: 'Keypad', x: -112, y: -48, size: 100, sounds: ['Tap Snare', 'Oops'], code: `
when this sprite clicked
set [col] to ([floor] of (((mouse x) + 224) / 56))
set [row] to ([floor] of ((66 - (mouse y)) / 44))
if <<(col) > -1> and <<(col) < 4> and <<(row) > -1> and <(row) < 5>>>> then
  press (letter ((((row) * 4) + (col)) + 1) of (keys))
  broadcast [flash]
end

when green flag clicked
clear all

define clear all :: fast
set [shown] to [0]
set [total] to 0
set [sign] to []
set [fresh] to 1

define press (key) :: fast
start sound [Tap Snare]
if <not <([abs] of (shown)) < 99999999999>> then
  clear all
end
if <[0123456789.] contains (key) ?> then
  type (key)
end
if <(key) = [C]> then
  clear all
end
if <[+-×÷] contains (key) ?> then
  if <(fresh) = 0> then
    finish the sum
  end
  set [total] to (shown)
  set [sign] to (key)
  set [fresh] to 1
end
if <(key) = [=]> then
  if <(mode) = [test]> then
    broadcast [answer]
  else
    finish the sum
  end
end

define type (key) :: fast
if <(fresh) = 1> then
  set [shown] to [0]
  set [fresh] to 0
end
if <(length of (shown)) < 10> then
  if <(key) = [.]> then
    if <not <(shown) contains [.] ?>> then
      set [shown] to (join (shown) [.])
    end
  else
    if <<(shown) = [0]> and <(length of (shown)) = 1>> then
      set [shown] to (key)
    else
      set [shown] to (join (shown) (key))
    end
  end
end

define finish the sum :: fast
set [fresh] to 1
if <not <(sign) = []>> then
  if <<(sign) = [÷]> and <(shown) = 0>> then
    set [shown] to [NOT BY 0]
    set [sign] to []
    start sound [Oops]
  else
    set [second] to (shown)
    work out the total
    write it down
    set [sign] to []
  end
end

define work out the total :: fast
if <(sign) = [+]> then
  change [total] by (second)
end
if <(sign) = [-]> then
  set [total] to ((total) - (second))
end
if <(sign) = [×]> then
  set [total] to ((total) * (second))
end
if <(sign) = [÷]> then
  set [total] to ((total) / (second))
end
set [total] to ((round ((total) * 100000)) / 100000)
set [shown] to (total)
if <([abs] of (total)) > 9999999999> then
  set [shown] to [TOO BIG]
end

define write it down :: fast
add (shown) to [results]
if <(length of [results]) > 4> then
  delete 1 of [results]
end
broadcast [new paper]

when [any] key pressed
look at the digits

define look at the digits :: fast
set [digit] to 0
repeat 10
  if <key (digit) pressed?> then
    press (digit)
  end
  change [digit] by 1
end

when [a] key pressed
press [+]

when [s] key pressed
press [-]

when [m] key pressed
press [×]

when [d] key pressed
press [÷]

when [p] key pressed
press [.]

when [e] key pressed
press [=]

when [c] key pressed
press [C]

when [k] key pressed
if <not <[NT] contains (letter 1 of (shown)) ?>> then
  set [memory] to (shown)
end

when [r] key pressed
set [shown] to (memory)
set [fresh] to 0` },
    { name: 'Flash', from: 'Flash', visible: false, code: `
when I receive [flash]
if <(row) = 4> then
  switch costume to [wide]
  go to x: -112 y: -132
else
  switch costume to [key]
  go to x: (((col) * 56) - 196) y: (40 - ((row) * 44))
end
set [ghost] effect to 20
show
repeat 5
  change [ghost] effect by 16
end
hide` },
    { name: 'Memory', from: 'Memory', x: -212, y: 143, size: 80, code: `
when green flag clicked
forever
  if <(memory) = 0> then
    switch costume to [off]
  else
    switch costume to [on]
  end
end` },
    { name: 'Screen', from: 'Ink', x: -16, y: 125, size: 68, costume: '0', vars: { place: 0 }, code: `
when green flag clicked
hide
set [place] to 0
repeat 11
  go to x: (-16 - ((place) * 18.5)) y: 125
  create clone of [myself]
  change [place] by 1
end

when I start as a clone
set [color] effect to 0
forever
  if <(place) < (length of (shown))> then
    switch costume to (letter ((length of (shown)) - (place)) of (shown))
    show
  else
    hide
  end
end` },
    { name: 'Paper', from: 'Paper', x: 124, y: 56 },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('new paper'), born), code: `
when I receive [new paper]
wait 0 seconds
if <(copy) = 0> then
  fill the paper
end

define fill the paper :: fast
set [brightness] effect to -75
if <(mode) = [sums]> then
  write [LAST RESULTS] at 33 124 size 58
  set [spot] to 1
  repeat (length of [results])
    write (item (spot) of [results]) at 40 (126 - ((spot) * 36)) size 72
    change [spot] by 1
  end
end
if <(mode) = [test]> then
  write (join (join [TASK ] (number)) [/10]) at 33 124 size 62
  write (join (task) [=?]) at 34 86 size 95
  write (join [TIME ] (seconds)) at 40 18 size 72
  write (join [WRONG ] (wrong)) at 40 -18 size 72
end
if <(mode) = [done]> then
  write [TEST DONE!] at 33 124 size 66
  write (join [TIME ] (seconds)) at 40 90 size 72
  write (join [WRONG ] (wrong)) at 40 54 size 72
  write (join [BEST ] (best)) at 40 18 size 72
end` },
    { name: 'Test Button', from: 'Test Button', x: 78, y: -92, code: `
when this sprite clicked
broadcast [test]

when I receive [new paper]
if <(mode) = [test]> then
  switch costume to [stop]
else
  switch costume to [test]
end` },
    { name: 'Pixel', from: 'Pixel', x: 184, y: -110, size: 105, costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], rot: 'left-right', code: `
when I receive [new paper]
if <(mode) = [done]> then
  switch costume to [pixel-cheer]
end
if <(mode) = [sums]> then
  switch costume to [pixel-idle]
end

when I receive [answer]
if <(shown) = (goal)> then
  switch costume to [pixel-cheer]
else
  switch costume to [pixel-hurt]
end
wait 0.6 seconds
if <(mode) = [test]> then
  switch costume to [pixel-idle]
end` },
  ],
  steps: [
    { title: 'Find the key', do: 'A click on the keypad gives mouse x and mouse y. Turn them into a column from 0 to 3 and a row from 0 to 4. No key needs its own sprite.', code: 'set [col] to ([floor] of (((mouse x) + 224) / 56))\nset [row] to ([floor] of ((66 - (mouse y)) / 44))' },
    { title: 'Name the key', do: 'The variable keys holds the names of all keys in reading order. Row times 4 plus column plus 1 is the place of your letter. Send it to the block press.', code: 'press (letter ((((row) * 4) + (col)) + 1) of (keys))' },
    { title: 'Type a number', do: 'Join the new digit to shown. When fresh is 1, begin a new number instead. Allow only one point and at most 10 letters.' },
    { title: 'Remember the sign', do: 'On + - × or ÷ store shown in total and the key in sign, and set fresh to 1. The next digit then starts the second number.' },
    { title: 'Work it out', do: 'On = use sign to combine total and shown. Round to 5 places after the point, or 0.1 + 0.2 looks strange.', code: 'set [total] to ((round ((total) * 100000)) / 100000)' },
    { title: 'Chains', do: 'If a sign is pressed while a sum is waiting (fresh is 0), finish that sum first. Now 2 + 3 + 4 = works in one go.' },
    { title: 'Dividing by 0', do: 'Nobody can divide by 0. Check it before you divide and show NOT BY 0. The next key must start clean.' },
    { title: 'Paper and memory', do: 'Add each result to the list results and keep only the last 4. K stores the number in memory, R brings it back. The lamp shows if something is kept.' },
    { title: 'Test mode', do: 'Make 10 tasks that end in whole numbers. For ÷ choose the answer first and multiply. Now = checks the answer: a miss costs 3 seconds.' },
  ],
  hints: ['Wrong key found? Let the sprite say col and row while you click all four corners.', 'The first digit joins the old result? Then fresh was not set to 1 after = or after a sign.', 'If 5 + = counts something strange, look at fresh: no second number was typed.', '0.1 + 0.2 gives 0.30000000000000004 in every computer. That is why you round.'],
  extra: ['Add a key that changes plus into minus.', 'Show the whole sum on the paper, not only its result.', 'Give the test three levels with harder tasks.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'Clicks on the keypad type a number', test: [['wait', 0.5], ...keys('4072'), ['is', 'v("shown") == 4072', 'Clicking 4, 0, 7 and 2 should show 4072.'], ...keys('C'), ['is', 'v("shown") == 0', 'C should bring back 0.']] },
    { medal: 'bronze', step: 5, text: 'All four signs work', test: [['wait', 0.5], ...keys('12+7='), ['is', 'v("shown") == 19', '12 + 7 should be 19.'], ...keys('C50-8='), ['is', 'v("shown") == 42', '50 - 8 should be 42.'], ...keys('C6×9='), ['is', 'v("shown") == 54', '6 × 9 should be 54.'], ...keys('C56÷7='), ['is', 'v("shown") == 8', '56 ÷ 7 should be 8.']] },
    { medal: 'silver', step: 5, text: 'Decimals are typed once and rounded well', test: [['wait', 0.5], ...keys('.1+.2='), ['is', 'Math.abs(v("shown") - 0.3) < 1e-9 && String(v("shown")).length < 5', '.1 + .2 should be 0.3 without a long tail.'], ...keys('C1.5.2'), ['is', 'v("shown") == 1.52', 'A second point should be ignored.']] },
    { medal: 'silver', step: 6, text: 'Chains and going on with a result', test: [['wait', 0.5], ...keys('2+3+4='), ['is', 'v("shown") == 9', '2 + 3 + 4 should be 9.'], ...keys('×2='), ['is', 'v("shown") == 18', 'After =, a sign should go on with the result: 9 × 2 is 18.'], ...keys('7='), ['is', 'v("shown") == 7', 'After =, a digit should start a new number.']] },
    { medal: 'silver', step: 7, text: 'Dividing by 0 gives a message, not a crash', test: [['wait', 0.5], ...keys('5÷0='), ['is', 'isNaN(v("shown"))', '5 ÷ 0 should show words, not a number.'], ...keys('3+4='), ['is', 'v("shown") == 7', 'After the message the calculator should work again.']] },
    { medal: 'gold', step: 8, text: 'Keyboard, memory and the last four results', test: [['wait', 0.5], ...['8', 'm', '7', 'e'].map((k) => ['key', k, 0.05]), ['is', 'v("shown") == 56', 'On the keyboard 8 M 7 E should give 56.'], ['key', 'k', 0.05], ...keys('C'), ['key', 'r', 0.05], ['is', 'v("shown") == 56 && v("memory") == 56', 'K should keep a number and R bring it back.'], ...keys('C1+1=2+2=3+3=4+4='), ['is', 'l("results").length === 4 && l("results").map(Number).join() === "2,4,6,8"', 'The list results should hold the last four results.']] },
    { medal: 'gold', step: 9, text: 'The test asks 10 tasks and keeps the best time', test: [['wait', 0.5], ['key', 't', 0.05], ['wait', 0.2], ['is', 'v("mode") === "test" && v("number") == 1', 'T should start the test with task 1.'], ['is', 'Number.isInteger(Number(v("goal")))', 'Every task should have a whole number as its answer.'], solve, ['is', 'v("mode") === "done" && v("best") > 0', 'After 10 right answers mode should be done and best should hold the time.']] },
  ],
  play: [['wait', 0.5], ...keys('12.5×8='), ...keys('+44='), ...keys('÷6='), ['key', 'k', 0.05], ...keys('-3.75'), ['wait', 0.2], ['shot'], ...keys('='), ['is', 'l("results").length === 4', 'four results'], ...keys('÷0='), ['wait', 0.3], ['shot'], ...keys('99999×99999='), ...keys('×99='), ['is', 'v("shown") === "TOO BIG"', 'too big'], ...keys('2'), ['is', 'v("shown") == 2', 'goes on'], ['click', 'Test Button'], ['wait', 1.5], ['shot'], ...keys('999='), ['wait', 0.2], ['is', 'v("wrong") == 1 && v("number") == 1', 'a miss'], solve, ['wait', 0.4], ['shot'], ['is', 'v("mode") === "done" && v("seconds") > 2', 'test done'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "sums" && v("shown") == 0 && l("results").length === 0 && v("best") > 0', 'starts clean and keeps best']],
}
