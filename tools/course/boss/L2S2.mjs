import { C, pic } from '../../art/draw.mjs'
import { S, letters, button, card, write, wipe, born } from './kit.mjs'
const lamp = (a, b, glow, shine = 0.45) => pic(18, 54, (p) => { if (glow) p.rect(0, 0, 18, 54, 8, 'rgba(255,255,255,0.35)'); p.rect(2, 2, 14, 50, 6, [a, b], C.ink, 2).rect(5, 5, 8, 8, 3, `rgba(255,255,255,${shine})`) }), strip = pic(426, 54, (p) => { for (let i = 0; i < 25; i++) p.rect(i * 17 + 2, 2, 14, 50, 6, ['#7CF5D8', '#22B391'], C.ink, 2).rect(i * 17 + 5, 5, 8, 8, 3, 'rgba(255,255,255,0.45)') })
const screen = pic(270, 124, (p) => card(p, 3, 3, 264, 112, 22, ['#241A5C', '#140C3C']))
const reply = (n, low = 0) => ['bot', `(() => { const W = window; W.f = (W.f ?? 0) + 1; if (W.f % 8 < 5) return []; if (v('ready') != 1) return ['space']; const g = v('guess'); return [g < ${n} ? 'right arrow' : g > ${n} ? 'left arrow' : 'space'] })()`, 40, `v("who") == "you" ${low ? '|| v("robot tries") > ' + low : ''}`]
const you = (n, ...l) => [['until', 'v("who") == "you" && asked()', 9, 'Then it is your turn, and the game should ask for a number.'], ['set', 'secret', n], ...l.flatMap((a) => [['answer', a], ['wait', 1.1]])]
const lit = 'all("Lamp").filter((t) => t.costume != "off").length'
export default {
  id: 'L2S2', title: 'Mind Duel', idea: 'Halving: every question throws away half of all numbers, so 7 tries are enough for 100 and 11 for 2000.',
  story: 'Think of a number. The robot will find it, and it never needs many tries. Then it hides one, and you search. Five rounds, and the numbers grow. Who is the better mind reader?', how: 'Robot searches: left arrow means lower, right arrow means higher, space means yes. You search: type a number and press Enter.',
  power: [['define your turn', 'an own block keeps the story of the game short'], ['create clone of [myself]', 'one lamp, 25 copies'], ['(item (round) of [ranges])', 'reads one value from a list']],
  art: { Lamp: { costumes: { off: lamp('#3A2E70', '#271D55', false, 0.08), strip, on: lamp('#7CF5D8', '#22B391'), hit: lamp('#FFF3B0', '#FFB92E', true) } }, Screen: { costumes: { screen } }, Answer: { costumes: { lower: button('Lower', C.sky), yes: button('Yes!', C.mint), higher: button('Higher', C.pink), start: button('Ready', C.mint) } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWY?!:') } },
  backdrops: ['Puzzle Board'],
  vars: { round: 1, max: 100, most: 7, low: 1, high: 100, guess: 0, secret: 0, reply: '', ready: 0, who: 'robot', 'robot tries': 0, 'my tries': 0, 'robot wins': 0, 'my wins': 0, lies: 0, note: '', rest: 0 }, lists: { ranges: [100, 200, 500, 1000, 2000] },
  stage: { sounds: ['Win', 'Lose', 'Pop', 'Oops', 'Collect'], give: 'when [left arrow] key pressed\nset [reply] to [lower]\n\nwhen [right arrow] key pressed\nset [reply] to [higher]\n\nwhen [space] key pressed\nset [reply] to [yes]', code: `
when green flag clicked
set [round] to 1
set [robot wins] to 0
set [my wins] to 0
set [lies] to 0
repeat 5
  set [max] to (item (round) of [ranges])
  count the halvings
  robot turn
  your turn
  who was faster
  change [round] by 1
end
set [round] to 5
set [who] to [over]
if <(my wins) > (robot wins)> then
  set [note] to [YOU WIN THE DUEL!]
  start sound [Win]
else
  set [note] to [ROBOT WINS THE DUEL]
  start sound [Lose]
end
broadcast [draw]

define count the halvings :: fast
set [rest] to (max)
set [most] to 0
repeat until <(rest) = 0>
  set [rest] to ([floor] of ((rest) / 2))
  change [most] by 1
end

define open the whole range :: fast
set [low] to 1
set [high] to (max)
set [guess] to 0

define robot turn
set [who] to [robot]
set [robot tries] to 0
set [ready] to 0
open the whole range
set [note] to (join (join [THINK OF 1 TO ] (max)) [!])
broadcast [draw]
set [reply] to []
wait until <(reply) = [yes]>
set [ready] to 1
set [reply] to []
repeat until <<(reply) = [yes]> and <(robot tries) > 0>>
  if <(low) > (high)> then
    change [lies] by 1
    start sound [Oops]
    set [note] to [THAT DOES NOT FIT!]
    broadcast [draw]
    wait 1.5 seconds
    set [robot tries] to 0
    open the whole range
  end
  set [guess] to ([floor] of (((low) + (high)) / 2))
  change [robot tries] by 1
  set [note] to (join (join (join [TRY ] (robot tries)) [ OF ]) (most))
  set [reply] to []
  start sound [Pop]
  broadcast [draw]
  wait until <not <(reply) = []>>
  if <(reply) = [higher]> then
    set [low] to ((guess) + 1)
  end
  if <(reply) = [lower]> then
    set [high] to ((guess) - 1)
  end
end
start sound [Collect]
set [note] to (join (join [FOUND IN ] (robot tries)) [!])
broadcast [draw]
wait 1.2 seconds

define your turn
set [who] to [you]
set [my tries] to 0
open the whole range
set [secret] to (pick random 1 to (max))
set [note] to [NOW YOU SEARCH!]
broadcast [draw]
repeat until <(guess) = (secret)>
  ask (join (join (join [My number is from ] (low)) [ to ]) (high)) and wait
  check the answer
  broadcast [draw]
  wait 0.4 seconds
end

define check the answer :: fast
if <<<(answer) < (low)> or <(answer) > (high)>> or <not <(round (answer)) = (answer)>>> then
  set [note] to [NOT IN THE RANGE!]
  start sound [Oops]
else
  set [guess] to (answer)
  change [my tries] by 1
  if <(guess) = (secret)> then
    set [note] to (join (join [FOUND IN ] (my tries)) [!])
    start sound [Collect]
  else
    start sound [Pop]
    if <(guess) < (secret)> then
      set [low] to ((guess) + 1)
      set [note] to [HIGHER!]
    else
      set [high] to ((guess) - 1)
      set [note] to [LOWER!]
    end
  end
end

define who was faster
wait 1 seconds
set [note] to [A DRAW!]
if <(my tries) < (robot tries)> then
  change [my wins] by 1
  set [note] to [POINT FOR YOU!]
end
if <(robot tries) < (my tries)> then
  change [robot wins] by 1
  set [note] to [POINT FOR ROBOT]
end
broadcast [draw]
wait 1.5 seconds` },
  sprites: [
    { name: 'Screen', from: 'Screen', x: 70, y: 72 },
    { name: 'Lamp', from: 'Lamp', x: 0, y: -34, costume: 'strip', vars: { id: 0, from: 0, to: 0 }, code: `
when green flag clicked
hide
hang the lamps

define hang the lamps :: fast
switch costume to [on]
set [id] to 0
repeat 25
  go to x: (((id) * 17) - 204) y: -34
  change [id] by 1
  create clone of [myself]
end

when I start as a clone
show

when I receive [draw]
show my light

define show my light :: fast
set [from] to ((((id) - 1) * ((max) / 25)) + 1)
set [to] to ((id) * ((max) / 25))
switch costume to [off]
if <<(to) > ((low) - 1)> and <(from) < ((high) + 1)>> then
  switch costume to [on]
end
if <<(guess) > ((from) - 1)> and <(guess) < ((to) + 1)>> then
  switch costume to [hit]
end` },
    { name: 'Pixel', from: 'Pixel', x: -160, y: 62, size: 125, costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt', 'pixel-jump'], rot: 'left-right', code: `
when I receive [draw]
set y to 62
switch costume to [pixel-idle]
if <(note) contains [FOUND] ?> then
  switch costume to [pixel-cheer]
end
if <<(note) contains [NOT] ?> or <(note) contains [YOU WIN] ?>> then
  switch costume to [pixel-hurt]
end
if <(note) contains [TRY] ?> then
  repeat 4
    change y by 3
  end
  repeat 4
    change y by -3
  end
end` },
    { name: 'Answer', from: 'Answer', x: 0, y: -132, costume: 'start', vars: { id: 2 }, sounds: ['Pop'], code: `
when green flag clicked
hide
set [id] to 0
repeat 3
  change [id] by 1
  go to x: (((id) * 120) - 240) y: -132
  create clone of [myself]
end

when I receive [draw]
dress up

define dress up :: fast
hide
if <<(who) = [robot]> and <not <(note) contains [FOUND] ?>>> then
  if <(ready) = 1> then
    switch costume to (item (id) of [names])
    show
  else
    if <(id) = 2> then
      switch costume to [start]
      show
    end
  end
end

when this sprite clicked
start sound [Pop]
set [reply] to (item (id) of [names])

when green flag clicked
forever
  wait until <touching [mouse-pointer] ?>
  set [brightness] effect to 15
  wait until <not <touching [mouse-pointer] ?>>
  set [brightness] effect to 0
end`, lists: { names: ['lower', 'yes', 'higher'] } },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  fill the screen
end

define fill the screen :: fast
write (join (join [ROUND ] (round)) [ OF 5]) at -230 160 size 56
write (join [YOU ] (my wins)) at 40 160 size 56
write (join [ROBOT ] (robot wins)) at 130 160 size 56
write (note) at (62 - ((length of (note)) * 6.2)) 40 size 62
write (low) at -218 -80 size 60
write (high) at (208 - ((length of (high)) * 12)) -80 size 60
if <(guess) > 0> then
  write (guess) at (62 - ((length of (guess)) * 16)) 90 size 160
else
  write [?] at 40 90 size 160
end` },
  ],
  steps: [
    { title: 'The open range', do: 'Two variables are the heart of the game: low and high. Every number between them is still possible. At the start they are 1 and max.' },
    { title: 'Guess the middle', do: 'The robot always asks for the number in the middle. That way each reply throws away half of the numbers.', code: 'set [guess] to ([floor] of (((low) + (high)) / 2))' },
    { title: 'Use the reply', do: 'Higher: low moves to guess plus 1. Lower: high moves to guess minus 1. Repeat until the reply is yes.' },
    { title: 'Lamps for the range', do: 'Make 25 lamps as clones. Each lamp stands for a part of the numbers. It is on while its part touches the open range, and gold when the guess is inside.', code: 'if <<(to) > ((low) - 1)> and <(from) < ((high) + 1)>> then\n  switch costume to [on]\nend' },
    { title: 'Catch a wrong answer', do: 'If low is ever larger than high, no number is left. Somebody made a mistake! Say so, open the whole range again and start this search from 0.' },
    { title: 'Your turn', do: 'Now the game picks secret and you type guesses with ask. A number outside the open range does not count as a try. Shrink the range in the same way.' },
    { title: 'Who was faster?', do: 'Compare the tries of both. The one with fewer tries gets a point. The same number is a draw.' },
    { title: 'Five rounds', do: 'Read the largest number of each round from the list ranges. Halve it until 0 is left and count: that is the most tries the robot can need.', code: 'repeat until <(rest) = 0>\n  set [rest] to ([floor] of ((rest) / 2))\n  change [most] by 1\nend' },
  ],
  hints: ['The robot asks for the same number again and again? Then low or high was set to guess itself, not to one more or one less.', 'Try the ends: think of 1 and then of 100. They are the hardest numbers for a search.', 'One key press counts twice? Set reply to nothing before you wait for the next reply.', 'Lamps are wrong in round 2? They must work with max, not with 100.'],
  extra: ['Let the robot play badly with a chance of 1 in 4, so you win more often.', 'Show how many numbers are still possible after each reply.', 'Add a round where the robot may lie once.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The robot starts with the number in the middle', test: [['wait', 0.6], ['key', 'space', 0.1], ['until', 'v("guess") > 0', 3, 'After Ready the robot should guess.'], ['is', 'v("guess") == 50 || v("guess") == 51', 'From 1 to 100 the middle is 50.']] },
    { medal: 'bronze', step: 3, text: 'Each reply halves the open range', test: [['wait', 0.6], ['key', 'space', 0.1], ['wait', 0.5], ['key', 'right arrow', 0.1], ['wait', 0.4], ['is', 'v("low") > 50 && v("high") == 100 && v("guess") > 70 && v("guess") < 80', 'After higher, low should move up and the next guess should be about 75.'], ['key', 'left arrow', 0.1], ['wait', 0.4], ['is', 'v("high") < 76 && v("guess") > 58 && v("guess") < 68', 'After lower, high should move down.']] },
    { medal: 'silver', step: 3, text: 'The robot finds 1 in at most 7 tries', test: [['wait', 0.6], reply(1), ['is', 'v("who") == "you" && v("robot tries") > 4 && v("robot tries") < 8', 'Number 1 should be found with 7 tries or fewer.']] },
    { medal: 'silver', step: 4, text: 'Lamps go out when numbers are ruled out', test: [['wait', 0.6], ['is', `clones("Lamp") == 25 && ${lit} == 25`, 'At the start 25 lamps should be on.'], ['key', 'space', 0.1], ['wait', 0.4], ['key', 'right arrow', 0.1], ['wait', 0.4], ['is', `${lit} > 9 && ${lit} < 16`, 'After one reply about half of the lamps should be off.']] },
    { medal: 'silver', step: 5, text: 'The robot notices replies that cannot be true', test: [['wait', 0.6], ['bot', '(window.f = (window.f ?? 0) + 1, window.f % 8 < 5 ? [] : [v("ready") == 1 ? "right arrow" : "space"])', 20, 'v("lies") > 0'], ['is', 'v("lies") > 0', 'Always higher leaves no number. The robot should count that in lies.'], ['wait', 1.8], ['is', 'v("low") == 1 && v("high") == 100', 'Then the whole range should be open again.']] },
    { medal: 'gold', step: 6, text: 'You search and the range shrinks for you too', test: [['wait', 0.6], reply(30), ...you(37, '50', '25'), ['is', 'v("low") == 26 && v("high") == 49', 'After 50 and 25 the range for 37 is 26 to 49.'], ['answer', '80'], ['wait', 0.6], ['is', 'v("my tries") == 2', 'A number outside the open range should not count as a try.'], ['answer', '37'], ['wait', 0.3], ['is', 'v("my tries") == 3', 'Now 37 should be found with 3 tries.']] },
    { medal: 'gold', step: 8, text: 'Five rounds with larger numbers bring a winner', test: [['wait', 0.6], ...[100, 200, 500, 1000, 2000].flatMap((m, i) => [['until', `v("round") == ${i + 1} && v("max") == ${m} && v("who") == "robot"`, 9, `Round ${i + 1} should go from 1 to ${m}.`], ['wait', 0.3], reply(m), ...you(7, '7')]), ['until', 'v("who") == "over"', 9, 'After round 5 the duel should end.'], ['is', 'v("my wins") == 5', 'Five faster searches should give 5 points.']] },
  ],
  play: [['wait', 0.6], ['key', 'space', 0.1], ['wait', 0.4], ['key', 'right arrow', 0.1], ['wait', 0.4], ['key', 'right arrow', 0.1], ['wait', 0.4], ['key', 'left arrow', 0.1], ['wait', 0.4], ['shot'], reply(82), ['is', 'v("robot tries") < 8', 'found'], ...you(64, '50', '70'), ['shot'], ['answer', '60'], ['wait', 0.5], ['answer', '64'], ['wait', 1.4], ['shot'], ...[200, 500, 1000, 2000].flatMap((m, i) => [['until', `v("round") == ${i + 2} && v("who") == "robot"`, 9, 'next round'], ['wait', 0.3], reply(m - 3), ['is', `v("robot tries") <= ${8 + i}`, 'never more tries than halvings'], ...you(5, '5')]), ['until', 'v("who") == "over"', 9, 'ends'], ['wait', 0.4], ['shot'], ['is', 'v("my wins") > 3', 'you win'], ['flag'], ['wait', 0.5], ['is', 'v("round") == 1 && v("my wins") == 0 && clones("Lamp") == 25 && v("max") == 100', 'plays again']],
}
