import { C, pic, rnd, star } from '../../art/draw.mjs'
import { card, button } from './kit6.mjs'
// name, library sprite, size, dx, dy, facts: fly, water, very big, eggs, at night, colorful, fur, can talk, tiny, spots
const A = [['Parrot', 'Parrot', 27, 0, 0, 'ynnynynynn'], ['Toucan', 'Toucan', 37, 0, 0, 'ynnynynnnn'], ['Owl', 'Owl', 72, 0, 0, 'ynnyynnnnn'], ['Dove', 'Dove', 34, 0, 0, 'ynnynnnnnn'], ['Ladybug', 'Ladybug1', 60, 0, 0, 'ynnynynnyy'], ['Butterfly', 'Butterfly 2', 48, 0, 0, 'ynnynynnyn'], ['Dragon', 'Dragon', 25, 0, 0, 'ynyynnnnnn'], ['Bat', 'Bat', 42, 0, 0, 'ynnnynynnn'], ['Shark', 'Shark 2', 46, 0, 0, 'nyynnnnnnn'], ['Fish', 'Fish', 46, 0, 0, 'nynynynnnn'], ['Crab', 'Crab', 46, 0, -9, 'nynynnnnnn'], ['Octopus', 'Octopus', 33, 0, 0, 'nynyynnnnn'], ['Giraffe', 'Giraffe', 24, 0, 0, 'nnynnnynny'], ['Elephant', 'Elephant', 34, 0, 0, 'nnynnnnnnn'], ['Hedgehog', 'Hedgehog', 40, 0, 0, 'nnnnynnnnn'], ['Rabbit', 'Rabbit', 36, 0, 0, 'nnnnnnynnn']]
const home = (i) => [-203 + 67 * (i % 4), 132 - 80 * Math.floor(i / 4)], N = A.map((a) => a[0])
const Q = { fly: 'Can it fly?', feathers: 'Does it have|feathers?', colorful: 'Is it very|colorful?', talk: 'Can it learn|to talk?', night: 'Is it awake|at night?', insect: 'Is it an|insect?', dots: 'Does it|have dots?', fire: 'Can it|breathe fire?', water: 'Does it live|in the water?', fins: 'Does it have|fins?', big: 'Is it bigger|than you?', claws: 'Does it have|claws?', tall: 'Is it bigger|than a man?', neck: 'Is its neck|very long?', spines: 'Does it have|spines?', menu: 'Think of one of|these animals!', guess: 'It is this one.|I read your mind!', pick: 'I think of one.|Ask, then click it!', yes: 'Yes!', no: 'No!', wrong: 'No, that is|not my animal.', found: 'Right! You read|my mind!' }
const Tree = [['fly'], ['feathers', 'water'], ['colorful', 'insect', 'fins', 'tall'], ['talk', 'night', 'dots', 'fire', 'big', 'claws', 'neck', 'spines']]
// the tree as blocks: a range of 16, 8, 4 or 2 animals, one question for each
const tree = (lo, hi, k) => { const w = hi - lo + 1, d = Math.log2(16 / w), me = `${k}set [question] to [${Tree[d][(lo - 1) / w]}]`; if (w === 2) return me; const m = (lo + hi - 1) / 2; return `${k}if <((high) - (low)) = ${w - 1}> then\n${me.replace(k, k + '  ')}\n${k}else\n${k}  if <(high) < ${m + 1}> then\n${tree(lo, m, k + '    ')}\n${k}  else\n${tree(m + 1, hi, k + '    ')}\n${k}  end\n${k}end` }
const room = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#3A2380', '#170D3F']); const q = rnd(4); for (let i = 0; i < 70; i++) p.circ(q() * 480, q() * 360, 0.6 + q() * 1.3, 'rgba(255,255,255,0.5)')
  for (let i = 0; i < 16; i++) { const [x, y] = home(i); p.rect(x + 240 - 31, 180 - y - 37, 62, 74, 12, ['#F9F4FF', '#DCD0FA'], '#A493FF', 2.5) }
  p.rect(287, 8, 191, 344, 20, 'rgba(20,10,58,0.75)', '#A493FF', 2.5).circ(383, 118, 60, ['rgba(255,106,198,0.35)', 'rgba(255,106,198,0)', 'glow'])
})
const bubble = (t) => pic(180, 78, (p) => { const L = t.split('|'); p.path('M80 62L90 77L104 62Z', '#FFFFFF', C.ink, 3).rect(3, 3, 174, 60, 16, '#FFFFFF', C.ink, 3).rect(82, 57, 20, 5, 0, '#FFFFFF'); L.forEach((s, i) => p.text(s, 90, L.length > 1 ? 28 + i * 22 : 41, L.length > 1 ? 17.5 : 24, C.ink)) })
const CH = ['can fly', 'in water', 'very big', 'lays eggs', 'at night', 'colorful', 'has fur', 'can talk', 'tiny', 'has spots'], CC = [C.sky, C.pink]
const chips = pic(180, 140, (p) => CH.forEach((t, i) => { const x = (i % 2) * 90 + 2, y = Math.floor(i / 2) * 28 + 1; p.rect(x, y + 2, 86, 25, 12, C.ink).rect(x, y, 86, 25, 12, ['#7F6BE8', '#5B3FD0'], C.ink, 2.2).text(t, x + 43, y + 17.5, 13.5, '#FFFFFF') }))
const ring = pic(90, 100, (p) => { p.rect(8, 8, 74, 84, 16, 'none', C.gold, 6); for (const [x, y] of [[10, 10], [80, 10], [10, 90], [80, 90]]) star(p, x, y, 9, C.gold, C.ink, 2) })
const start = (key) => [['wait', 0.3], ['click', key], ['wait', 0.8]], say = (yes) => [['click', yes ? 'Yes' : 'No'], ['wait', 0.9]]
const left = 'l("fade").filter((q) => Number(q) < 50).length'
const word = (n) => [...(n - 1).toString(2).padStart(4, '0')].map((b) => b === '0')
const chip = (k) => [['click at', k]], tap = (k) => [['mouse', 143 - 45 + ((k - 1) % 2) * 90, -48 + 56 - Math.floor((k - 1) / 2) * 28], ['wait', 0.1], ['press'], ['wait', 0.1], ['release'], ['wait', 0.9]]
export default {
  id: 'L1S33', title: 'Mind Reader', idea: 'A good question cuts the rest in half. 16, 8, 4, 2, 1: four answers are enough to find one animal out of 16.',
  story: 'Think of an animal and tell nobody. The robot asks four questions, and then it knows. After that you change places: it has a secret, and you must ask well.', how: 'Click I ASK and answer with Yes or No. Click YOU ASK, choose questions, then click the animal. Every question and every wrong guess counts.',
  power: [['item 3 of [facts]', 'line 3 of a list'], ['replace item 3 of [fade] with 85', 'writes a new value into line 3']],
  art: { Bubble: { costumes: Object.fromEntries(Object.entries(Q).map(([n, t]) => [n, bubble(t)])) }, Chips: { costumes: { chips } }, Ring: { costumes: { ring } }, Switch: { costumes: { 'I ask': button('I ASK', C.violet, 86, 36, 17), 'You ask': button('YOU ASK', C.pink, 86, 36, 16) } } },
  scenes: { 'Mind Room': room }, backdrops: ['Mind Room'],
  vars: { mode: 'menu', question: 'menu', low: 1, high: 16, secret: 0, chip: 0, reply: '', guessed: 0, tries: 0, i: 1 },
  lists: { fade: Array(16).fill(0), facts: A.map((a) => a[5]) },
  show: [{ name: 'tries', x: 292, y: 100 }],
  stage: { sounds: ['Magic Spell', 'Win', 'Lose'], code: `
when green flag clicked
set [mode] to [menu]
set [question] to [menu]
set [tries] to 0
set [low] to 1
set [high] to 16
set [i] to 1
repeat 16
  replace item (i) of [fade] with 0
  change [i] by 1
end
forever
  if <(mode) = [new]> then
    set [low] to 1
    set [high] to 16
    set [tries] to 0
    set [chip] to 0
    set [guessed] to 0
    set [i] to 1
    repeat 16
      replace item (i) of [fade] with 0
      change [i] by 1
    end
    if <(secret) = 0> then
      set [mode] to [read]
    else
      set [question] to [pick]
      set [mode] to [ask]
    end
  end
  if <(mode) = [look]> then
    set [i] to 1
    repeat 16
      if <<(i) < (low)> or <(i) > (high)>> then
        replace item (i) of [fade] with 85
      end
      change [i] by 1
    end
    if <(low) = (high)> then
      set [question] to [guess]
      set [mode] to [done]
      start sound [Win]
    else
      set [mode] to [read]
    end
  end
  if <<(mode) = [ask]> and <(chip) > 0>> then
    change [tries] by 1
    set [reply] to (letter (chip) of (item (secret) of [facts]))
    if <(reply) = [y]> then
      set [question] to [yes]
    else
      set [question] to [no]
    end
    set [i] to 1
    repeat 16
      if <not <(letter (chip) of (item (i) of [facts])) = (reply)>> then
        replace item (i) of [fade] with 85
      end
      change [i] by 1
    end
    set [chip] to 0
  end
  if <<(mode) = [ask]> and <(guessed) > 0>> then
    if <(guessed) = (secret)> then
      set [question] to [found]
      set [low] to (secret)
      set [mode] to [done]
      start sound [Win]
    else
      change [tries] by 1
      set [question] to [wrong]
      replace item (guessed) of [fade] with 85
      start sound [Lose]
    end
    set [guessed] to 0
  end
end` },
  sprites: [
    ...A.map(([name, from, size, dx, dy], i) => ({ name, from, x: home(i)[0] + dx, y: home(i)[1] + dy, size, code: `
when green flag clicked
forever
  set [ghost] effect to (item ${i + 1} of [fade])
end

when this sprite clicked
set [guessed] to ${i + 1}` })),
    { name: 'Ring', from: 'Ring', x: home(0)[0], y: home(0)[1], visible: false, code: `
when green flag clicked
hide
forever
  if <(mode) = [done]> then
    go to x: (-203 + ((((low) - 1) mod 4) * 67)) y: (132 - (([floor] of (((low) - 1) / 4)) * 80))
    show
    change size by 8
    wait 0.15 seconds
    change size by -8
    wait 0.15 seconds
  else
    hide
  end
end` },
    { name: 'Pixel', from: 'Pixel', costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], x: 143, y: 52, size: 78, code: `
when green flag clicked
forever
  if <(mode) = [read]> then
${tree(1, 16, '    ')}
  end
  if <(mode) = [done]> then
    switch costume to [pixel-cheer]
  else
    if <(question) = [wrong]> then
      switch costume to [pixel-hurt]
    else
      switch costume to [pixel-idle]
    end
  end
end` },
    { name: 'Bubble', from: 'Bubble', costume: 'menu', x: 143, y: 132, code: `
when green flag clicked
forever
  switch costume to (question)
end` },
    ...[['Yes', 'yes', 100, 'set [high] to ((((low) + (high)) - 1) / 2)'], ['No', 'no', 186, 'set [low] to ((((low) + (high)) + 1) / 2)']].map(([name, costume, x, code]) => ({ name, from: 'Tag', costume, x, y: -40, size: 78, visible: false, sounds: ['Pop'], code: `
when green flag clicked
forever
  if <<(mode) = [read]> or <(mode) = [look]>> then
    show
  else
    hide
  end
end

when this sprite clicked
if <(mode) = [read]> then
  start sound [Pop]
  ${code}
  change [tries] by 1
  set [mode] to [look]
end` })),
    { name: 'Chips', from: 'Chips', x: 143, y: -48, visible: false, sounds: ['Pop'], code: `
when green flag clicked
forever
  if <(mode) = [ask]> then
    show
  else
    hide
  end
end

when this sprite clicked
if <(chip) = 0> then
  start sound [Pop]
  set [chip] to ((([floor] of ((22 - (mouse y)) / 28)) * 2) + 1)
  if <(mouse x) > 143> then
    change [chip] by 1
  end
end` },
    ...[['I Ask', 'I ask', 98, 'set [secret] to 0'], ['You Ask', 'You ask', 188, 'set [secret] to (pick random 1 to 16)']].map(([name, costume, x, code]) => ({ name, from: 'Switch', costume, x, y: -148, sounds: ['Pop'], code: `
when this sprite clicked
start sound [Pop]
${code}
set [mode] to [new]` })),
  ],
  steps: [
    { title: 'Sixteen animals in a row', do: 'Give each animal a number from 1 to 16. Fliers get 1 to 8, all others 9 to 16. Inside each half put alike animals next to each other again.' },
    { title: 'Low and high', do: 'The animal is somewhere from low to high. Yes means the first half: high moves to the middle. No means the second half: low moves up.', code: 'set [high] to ((((low) + (high)) - 1) / 2)' },
    { title: 'Fade the rest', do: 'The list fade has 16 lines. Go through all numbers: smaller than low or bigger than high? Write 85 into this line. Every animal reads its own line as its ghost effect.' },
    { title: 'The tree', do: 'Which question comes next? If 16 are left: can it fly. Else, if high is less than 9, ask about feathers, else about water. And so on inside each branch.', code: 'if <((high) - (low)) = 15> then\n  set [question] to [fly]\nelse\n  if <(high) < 9> then\n    set [question] to [feathers]\n  else\n    set [question] to [water]\n  end\nend' },
    { title: 'Got it', do: 'If low and high are the same number, only one animal is left. The ring flies to its place: from the number you can work out row and column.' },
    { title: 'Change places', do: 'YOU ASK: the robot picks a secret number. The list facts has ten letters for each animal, y or n, one for each question.' },
    { title: 'An honest answer', do: 'The reply is letter chip of the line of the secret animal. Then fade all animals that have another letter there.', code: 'set [reply] to (letter (chip) of (item (secret) of [facts]))' },
    { title: 'Guess', do: 'A click on an animal is a guess. Wrong ones fade and count as a try. Can you do it with five tries every time?' },
  ],
  hints: ['After three answers two animals must be left. Count them.', 'The wrong half fades? Look which one you called yes: the lower numbers.', 'The robot asks about feathers of a shark? Your else belongs to the wrong if. Take the tree apart and test one branch.', 'No fade at all? The number i must start at 1 and grow by 1 in each round.', 'Asking for tiny first is a bad idea: it can only rule out two.'],
  extra: ['Draw one more animal and give it a place in the tree. What must change?', 'Let the robot show its best question after you have won.', 'Make a mind reader for your friends or for foods.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'One answer rules out one half', test: [...start('I Ask'), ['is', `${left} === 16 && s("Bubble").costume === "fly"`, 'At first all 16 are there, and the robot asks if it can fly.'], ...say(true), ['is', `${left} === 8 && s("Shark").ghost > 50 && s("Owl").ghost < 20`, 'After yes only the eight fliers should be left.']] },
    { medal: 'silver', step: 4, text: 'Each branch has its own questions', test: [...start('I Ask'), ...say(false), ['is', 's("Bubble").costume === "water"', 'After no it should ask about water.'], ...say(true), ['is', `s("Bubble").costume === "fins" && ${left} === 4`, 'Then about fins, with four animals left.'], ...start('I Ask'), ...say(true), ['is', 's("Bubble").costume === "feathers"', 'After yes it should ask about feathers.'], ...say(false), ['is', 's("Bubble").costume === "insect"', 'Then about insects.']] },
    { medal: 'silver', step: 5, text: 'Four answers find the animal, and the ring shows it', test: [6, 11, 16].flatMap((n) => [...start('I Ask'), ...word(n).flatMap(say), ['is', `${left} === 1 && s("${N[n - 1]}").ghost < 20 && v("tries") == 4`, `These answers should lead to ${N[n - 1]}.`], ['is', `s("Ring").visible && Math.hypot(s("Ring").x - s("${N[n - 1]}").x, s("Ring").y - s("${N[n - 1]}").y) < 30`, 'The ring should be around it.']]) },
    { medal: 'gold', step: 5, text: 'The robot can find all 16', test: [...Array(16)].flatMap((_, k) => [...start('I Ask'), ...word(k + 1).flatMap((y) => [['click', y ? 'Yes' : 'No'], ['wait', 0.7]]), ['is', `l("fade").every((q, i) => (i === ${k}) === (Number(q) < 50)) && s("Bubble").costume === "guess"`, `It should find ${N[k]}.`]]) },
    { medal: 'silver', step: 7, text: 'It answers your question about its secret', test: [...start('You Ask'), ['is', 'Number(v("secret")) > 0 && Number(v("secret")) < 17', 'The robot should pick a secret from 1 to 16.'], ['set', 'secret', 12], ...tap(2), ['is', `s("Bubble").costume === "yes" && ${left} === 4 && v("tries") == 1`, 'The octopus lives in the water: yes, and four animals stay.'], ...tap(5), ['is', `${left} === 1 && s("Octopus").ghost < 20`, 'Only the octopus is awake at night.']] },
    { medal: 'gold', step: 8, text: 'Wrong guesses cost a try, the right one wins', test: [...start('You Ask'), ['set', 'secret', 3], ['click', 'Fish'], ['wait', 0.3], ['is', 'v("tries") == 1 && s("Fish").ghost > 50 && s("Bubble").costume === "wrong"', 'A wrong guess should fade and cost a try.'], ['click', 'Owl'], ['wait', 0.3], ['is', 's("Bubble").costume === "found" && s("Ring").visible && Math.abs(s("Ring").x - s("Owl").x) < 25', 'The right animal should win.'], ...start('You Ask'), ['is', `${left} === 16 && v("tries") == 0`, 'A new round starts fresh.']] },
  ],
  play: [['wait', 0.3], ['click', 'I Ask'], ['wait', 0.8], ...say(false), ...say(true), ['shot'], ...say(false), ...say(true), ['wait', 0.3], ['shot'], ...start('You Ask'), ['set', 'secret', 13], ...tap(1), ...tap(3), ['shot'], ['click', 'Giraffe'], ['wait', 0.3], ['is', 'v("mode") === "done"', 'found']],
}
void CC, chip
