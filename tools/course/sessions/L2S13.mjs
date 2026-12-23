export default {
  id: 'L2S13', title: 'Your own quiz', concept: 'Questions made by random numbers, with good wrong choices',
  goals: ['I can make endless questions from random numbers.', 'I can make wrong choices that are never the same as the right one.', 'I can stop the same question from coming twice in a row.'],
  hook: 'A quiz with ten fixed questions is boring on the second try. What if the project could invent a new question every time?',
  explain: [
    "A question is a pattern with gaps. **pick random** fills the gaps, and the code works out the right answer from the same numbers. Ten lines can make hundreds of questions.",
    "Save each random number in a variable first. Every **pick random** block rolls again, so using it twice gives two different numbers, and the check no longer fits the question.",
    "Good wrong choices are close to the right one but never equal to it. Pick one, then **repeat until** it is different from the right answer and from the other choices.",
    "To avoid the same question twice in a row, remember the last one in a variable. Pick again until the new one is not equal to it."
  ],
  why: 'Learning apps make their practice from random numbers, so no one can win by remembering the list.',
  blocks: ['pick random () to ()', 'set () to ()', 'repeat until <>', 'not <>', '() = ()', 'switch costume to ()', 'join () ()'],
  examples: [
    { title: 'A question from a pattern', code: 'when green flag clicked\nset [a] to (pick random 2 to 9)\nset [b] to (pick random 10 to 50)\nask (join (join (b) [ + ]) (a)) and wait\nif <(answer) = ((a) + (b))> then\n  say [Correct!] for 1 seconds\nend', note: 'The question and the check use the same two variables.' },
    { title: 'Never twice in a row', code: 'when green flag clicked\nset [last] to (pick)\nrepeat until <not <(pick) = (last)>>\n  set [pick] to (pick random 1 to 6)\nend\nsay (pick)', note: 'last keeps the old number, so the loop rolls until it is new.' },
    { title: 'A wrong choice that fits', code: 'when green flag clicked\nset [right] to 24\nset [wrong] to (right)\nrepeat until <not <(wrong) = (right)>>\n  set [wrong] to ((right) + (pick random -3 to 3))\nend', note: 'Setting wrong equal to right first makes sure the loop runs at least once.' }
  ],
  vocab: ['Generate: to make something new by a rule.', 'Distractor: a wrong choice that looks possible.', 'Slot: a place where one of the choices goes.', 'Silhouette: a dark shape with no details inside.'],
  teach: ['Write "__ times __" on the board and roll two dice to fill it. Ask who knows the answer: the dice, or the rule?', 'Build it wrongly on purpose, with pick random inside ask and again inside the check. Let the class find out why right answers fail.', 'List wrong choices for 7 x 8. Compare silly ones (3) with tempting ones (54, 63).', 'Roll a dice ten times and note repeats. Add the last variable and roll again.', 'Give each choice sprite a slot number. Discuss why the right answer must not always sit in the same slot.'],
  watch: ['The right answer is marked wrong, because pick random is used again in the check. Save the numbers in variables.', 'Two choices show the same picture. Each new wrong choice must be checked against all the others.', 'The player clicks twice and scores twice. Use a phase variable, so that clicks count only while the game is waiting.'],
  ask: ['Why do we save random numbers in variables? So that the question and the check use the same numbers.', 'What makes a wrong choice good? It is close to the right one, but not equal.', 'How do we avoid repeats? Remember the last pick and roll until it changes.'],
  support: 'Start with one random number and one fixed number, such as 5 times something. Add the second random number later.',
  stretch: 'After three right answers in a row, let the trainer pick from bigger numbers.',
  homework: 'Invent a question pattern about something other than math, such as days of the week. Write the rule that finds its answer.',
  easy: {
    title: 'Times Table Trainer', story: 'Coach Casey invents eight times table questions. Nobody knows which ones, not even Casey.', how: 'Type the answer and press Enter.',
    backdrops: ['Basketball 1'], vars: { a: 0, b: 0, last: 0, right: 0, asked: 0 }, show: ['right', 'asked'],
    sprites: [
      { name: 'Coach', from: 'Casey', x: -110, y: -70, size: 110, sounds: ['Cheer', 'Boing'], give: 'when green flag clicked\nset [right] to 0\nset [asked] to 0', code: `
when green flag clicked
say [Eight questions. Go!] for 1 seconds
repeat 8
  set [last] to (a)
  repeat until <not <(a) = (last)>>
    set [a] to (pick random 2 to 10)
  end
  set [b] to (pick random 2 to 10)
  switch costume to [casey-c]
  ask (join (join (a) [ x ]) (join (b) [ = ?])) and wait
  change [asked] by 1
  if <(answer) = ((a) * (b))> then
    start sound [Cheer]
    change [right] by 1
    switch costume to [casey-a]
    say [Nothing but net!] for 1 seconds
  else
    start sound [Boing]
    switch costume to [casey-d]
    say (join [It is ] ((a) * (b))) for 2 seconds
  end
end
switch costume to [casey-b]
say (join (right) [ out of 8!])` },
      { name: 'Ball', from: 'Basketball', x: 60, y: -130, size: 90, sounds: ['Basketball Bounce'], vars: { seen: 0 }, code: `
when green flag clicked
go to x: 60 y: -130
set [seen] to 0
forever
  if <(right) > (seen)> then
    set [seen] to (right)
    glide 0.4 secs to x: 0 y: 110
    glide 0.3 secs to x: 0 y: 50
    start sound [Basketball Bounce]
    glide 0.4 secs to x: 60 y: -130
  end
end` }
    ],
    steps: [
      { title: 'Pick two numbers', do: 'Inside repeat 8, set a and b to random numbers from 2 to 10.' },
      { title: 'Ask with join', do: 'Join a, the x sign and b into one question.', code: 'ask (join (join (a) [ x ]) (join (b) [ = ?])) and wait' },
      { title: 'Check with the same numbers', do: 'Compare the answer with a times b. Praise a right answer, and show the product after a wrong one.' },
      { title: 'Stop repeats', do: 'Save the old a in last. Pick a again until it is different.', code: 'repeat until <not <(a) = (last)>>\n  set [a] to (pick random 2 to 10)\nend' },
      { title: 'Shoot the ball', do: 'The ball remembers how many right answers it has seen. When right is bigger, it flies to the hoop.' }
    ],
    play: [['is', 'v("right") === 0 && v("asked") === 0', 'starts at zero'], ['wait', 1], ['is', 'v("a") >= 2 && v("a") <= 10 && v("b") >= 2 && s("Coach").saying === v("a") + " x " + v("b") + " = ?"', 'the question uses the variables'], ['set', 'a', 7], ['set', 'b', 6], ['answer', '42'], ['is', 'v("right") === 1', '7 x 6 is 42'], ['wait', 0.15], ['shot'], ['wait', 1], ['is', 'v("a") !== 7', 'a new first number'], ['answer', '1'], ['is', 'v("right") === 1 && v("asked") === 2 && s("Coach").saying === "It is " + v("a") * v("b")', 'wrong shows the answer'], ['flag'], ['is', 'v("asked") === 0', 'resets']]
  },
  tough: {
    title: 'Shadow Dancer', story: 'A dancer strikes a pose behind the curtain. You see only the shadow. Which of the three dancers made it?', how: 'Click the dancer that matches the shadow. Eight rounds. A right click scores 10, plus a bonus for speed.',
    backdrops: ['Theater 2', 'Spotlight'], vars: { pose: 1, last: 0, slot: 0, 'decoy A': 0, 'decoy B': 0, picked: 0, phase: 'wait', round: 0, score: 0, bonus: 0 }, show: ['score', 'bonus'],
    sprites: [
      { name: 'Shadow', from: 'Ten80 Dance', costumes: ['Ten80 top R step', 'Ten80 top L step', 'Ten80 top freeze', 'Ten80 top R cross', 'Ten80 pop down', 'Ten80 pop left', 'Ten80 pop right', 'Ten80 stance'], x: -150, y: 0, size: 68, sounds: ['Tada', 'Oops', 'Win'], code: `
when green flag clicked
switch backdrop to [Theater 2]
set [score] to 0
set [round] to 0
set [phase] to [wait]
set [brightness] effect to -100
show
repeat 8
  change [round] by 1
  set [last] to (pose)
  repeat until <not <(pose) = (last)>>
    set [pose] to (pick random 1 to 8)
  end
  set [decoy A] to (pose)
  repeat until <not <(decoy A) = (pose)>>
    set [decoy A] to (pick random 1 to 8)
  end
  set [decoy B] to (pose)
  repeat until <not <<(decoy B) = (pose)> or <(decoy B) = (decoy A)>>>
    set [decoy B] to (pick random 1 to 8)
  end
  set [slot] to (pick random 1 to 3)
  switch costume to (pose)
  set [picked] to 0
  set [bonus] to 5
  set [phase] to [choose]
  wait until <(picked) > 0>
  set [phase] to [answer]
  if <(picked) = (slot)> then
    start sound [Tada]
    change [score] by ((10) + (bonus))
    say [That is the one!] for 1 seconds
  else
    start sound [Oops]
    say [Look again at this pose.] for 1.5 seconds
  end
end
set [phase] to [over]
switch backdrop to [Spotlight]
start sound [Win]
clear graphic effects
say (join [Final score: ] (score))

when green flag clicked
forever
  wait 1 seconds
  if <<(phase) = [choose]> and <(bonus) > 0>> then
    change [bonus] by -1
  end
end` },
      ...[1, 2, 3].map((n) => ({ name: 'Dancer ' + n, from: 'Ten80 Dance', costumes: ['Ten80 top R step', 'Ten80 top L step', 'Ten80 top freeze', 'Ten80 top R cross', 'Ten80 pop down', 'Ten80 pop left', 'Ten80 pop right', 'Ten80 stance'], costume: ['Ten80 top L step', 'Ten80 pop left', 'Ten80 pop down'][n - 1], x: -70 + n * 85, y: -60, size: 55, code: `
when green flag clicked
hide
forever
  wait until <(phase) = [choose]>
  if <(slot) = ${n}> then
    switch costume to (pose)
  else
    ${n === 1 ? 'switch costume to (decoy A)' : n === 3 ? 'switch costume to (decoy B)' : 'if <(slot) = 1> then\n      switch costume to (decoy A)\n    else\n      switch costume to (decoy B)\n    end'}
  end
  clear graphic effects
  show
  wait until <not <(phase) = [choose]>>
  if <not <(slot) = ${n}>> then
    set [ghost] effect to 75
  end
end

when backdrop switches to [Spotlight]
hide

when this sprite clicked
if <(phase) = [choose]> then
  set [picked] to ${n}
end` }))
    ],
    steps: [
      { title: 'Make the shadow', do: 'Set brightness to -100 and the dancer turns black. Pick a pose from 1 to 8 that is not the last one, and switch to that costume number.', code: 'switch costume to (pose)' },
      { title: 'Pick two wrong poses', do: 'decoy A must differ from pose. decoy B must differ from both.', code: 'repeat until <not <<(decoy B) = (pose)> or <(decoy B) = (decoy A)>>>\n  set [decoy B] to (pick random 1 to 8)\nend' },
      { title: 'Choose a slot', do: 'Pick slot from 1 to 3. The right pose goes to that dancer, so its place is a surprise.' },
      { title: 'Dress the three dancers', do: 'Each dancer waits for phase = choose. The dancer in the slot shows the right pose and the others show the wrong ones.' },
      { title: 'Click once', do: 'A click sets picked, but only while phase is choose. The shadow script waits for it.', code: 'if <(phase) = [choose]> then\n  set [picked] to 1\nend' },
      { title: 'Score with a bonus', do: 'Bonus starts at 5 and loses 1 each second while the player chooses.' },
      { title: 'End the show', do: 'After eight rounds, set phase to over, turn on the lights and say the score.' }
    ],
    hints: ['Draw three boxes for slots 1, 2 and 3. For each slot, write who shows pose, decoy A and decoy B.', 'If two dancers look the same, check that both parts of the or test are there for decoy B.', 'If one click scores many times, set phase to answer before you add the points.'],
    play: [['wait', 0.2], ['is', 'v("phase") === "choose" && v("round") === 1', 'round 1 is ready'], ['is', 'new Set([v("pose"), v("decoy A"), v("decoy B")]).size === 3', 'three different poses'], ['is', 's("Dancer " + v("slot")).costume === s("Shadow").costume', 'the right dancer matches the shadow'], ['is', 'new Set([1,2,3].map((n) => s("Dancer " + n).costume)).size === 3', 'dancers all differ'], ['set', 'slot', 2], ['shot'], ['click', 'Dancer 2'], ['is', 'v("score") >= 14 && v("score") <= 15', 'right click scores with a bonus'], ['click', 'Dancer 2'], ['is', 'v("score") <= 15', 'a second click does not count'], ['wait', 1.2], ['is', 'v("round") === 2 && v("pose") !== v("last")', 'a new pose'], ['wait', 7], ['is', 'v("bonus") === 0', 'bonus runs out'], ['set', 'slot', 1], ['click', 'Dancer 3'], ['is', 'v("score") <= 15 && s("Shadow").saying.includes("again")', 'wrong click scores nothing'], ['wait', 1.7], ...[3, 4, 5, 6, 7, 8].flatMap(() => [['set', 'slot', 3], ['click', 'Dancer 3'], ['wait', 1.3]]), ['is', 'v("phase") === "over" && backdrop() === "Spotlight" && !s("Dancer 1").visible', 'ends after eight rounds'], ['is', 'v("score") >= 95', 'points add up'], ['flag'], ['is', 'v("score") === 0 && v("round") === 1 && backdrop() === "Theater 2"', 'plays again']]
  },
  questions: [
    { l: 1, q: 'Which block gives a quiz new numbers every time?', a: ['pick random 1 to 10', 'set size to 10 %', 'letter 1 of answer', 'wait 10 seconds'], why: 'pick random gives a number from the range each time it runs.' },
    { l: 1, q: 'Why save a random number in a variable?', a: ['To use the same number again later', 'To make the number bigger', 'To stop all other scripts', 'To make it a whole number'], why: 'A variable keeps the value. pick random would roll a new one.' },
    { l: 1, q: 'What is a good wrong choice for 6 x 7 = 42?', a: ['48', '42', '900', 'blue'], why: '48 is 6 x 8, so it is close and tempting, but wrong.' },
    { l: 1, q: 'What does switch costume to (pose) do when pose is 3?', a: ['Shows costume number 3', 'Shows three costumes', 'Skips three costumes', 'Makes a costume named pose'], why: 'A number in this block picks the costume by its place in the list.' },
    { l: 2, q: 'Why are right answers sometimes marked wrong here?', code: 'ask (pick random 1 to 9) and wait\nif <(answer) = (pick random 1 to 9)> then\n  say [Same!]\nend', a: ['The second pick is a new number', 'answer can only hold text', 'ask cannot show a number', 'The if block runs too early'], why: 'Each pick random rolls again, so the check uses another number.' },
    { l: 2, q: 'How many different questions can this make?', code: 'set [a] to (pick random 1 to 5)\nset [b] to (pick random 1 to 4)\nask (join (a) (join [ - ] (b))) and wait', a: ['20', '9', '5', '45'], why: 'Each of the 5 values of a can go with each of the 4 values of b: 5 x 4.' },
    { l: 2, q: 'What can you say about n after this code?', code: 'set [n] to 4\nrepeat until <not <(n) = 4>>\n  set [n] to (pick random 1 to 6)\nend', a: ['It is 1, 2, 3, 5 or 6', 'It is always 4', 'It is 0', 'It is any number from 1 to 6'], why: 'The loop rolls again whenever it gets 4.' },
    { l: 2, q: 'What does this script ask?', code: 'set [a] to 8\nset [b] to 3\nset [q] to (join (a) (join [ x ] (b)))\nsay (q)', prove: ['s("Cat").saying'], a: ['8 x 3', '24', 'a x b', '83 x'], why: 'join builds text from the two values. It does not multiply.' },
    { l: 2, q: 'The right choice is always in slot 1. What is the problem?', a: ['Players learn to click slot 1', 'The quiz runs too slowly', 'The wrong choices become right', 'The score cannot be counted'], why: 'A pattern in the places gives the answer away.' },
    { l: 3, q: 'Which numbers can wrong be at the end?', code: 'set [right] to 10\nset [wrong] to 10\nrepeat until <not <(wrong) = (right)>>\n  set [wrong] to ((right) + (pick random -1 to 1))\nend', a: ['9 or 11', '9, 10 or 11', 'Only 11', '-1 or 1'], why: 'Adding 0 gives 10 again, so the loop rolls once more until it is 9 or 11.' },
    { l: 3, q: 'Three choices must all differ. Which check is right for the third one, c?', a: ['Repeat until c is not a and not b', 'Repeat until c is not a', 'Repeat until a is not b', 'Repeat until c = a or c = b'], why: 'The third choice has to be compared with both of the others.' },
    { l: 3, q: 'What happens with this code?', code: 'set [n] to 1\nrepeat until <not <(n) = 1>>\n  set [n] to (pick random 1 to 1)\nend', a: ['It loops for ever', 'n becomes 2', 'n becomes 0', 'It stops after one roll'], why: 'pick random 1 to 1 can only give 1, so the test never becomes true.' },
    { l: 3, q: 'What is count at the end?', code: 'set [count] to 0\nset [a] to 2\nrepeat 3\n  set [b] to 1\n  repeat 4\n    if <((a) * (b)) > 6> then\n      change [count] by 1\n    end\n    change [b] by 1\n  end\n  change [a] by 1\nend', prove: ['v("count")'], a: ['6', '5', '3', '12'], why: 'With a = 2 only 8 is over 6. With a = 3 it is 9 and 12. With a = 4 it is 8, 12 and 16. That is 1 + 2 + 3.' },
    { l: 3, q: 'A fast player clicks a choice twice and gets the points twice. What is the best fix?', a: ['Count a click only while phase is choose', 'Wait 1 second before every question', 'Make the choices smaller on the stage', 'Take points off after every click'], why: 'The first click changes the phase, so the second one is ignored.' }
  ]
}
