export default {
  id: 'L2S25', title: 'List-driven quizzes', concept: 'Matching lists, one index for both, and no repeats',
  goals: ['I can keep questions and answers in two matching lists.', 'I can use one index to read from both lists.', 'I can ask in random order without asking twice.'],
  hook: 'A quiz with fifty questions could be fifty ask blocks and fifty if blocks. Or it could be ten blocks. What does the short one know that the long one does not?',
  explain: [
    "Two lists **match** when the same place number belongs together: item 4 of questions goes with item 4 of answers. If you add to one, add to the other as well.",
    "Pick one number, the **index**, and use it in both lists. The code never says which question it is. To make the quiz longer, you only add items, and no block changes.",
    "For no repeats, **delete** what was asked. Delete the same place from both lists, or they do not match any more. Pick the next index from 1 to the new length.",
    "If you need the lists later, keep them and make a third list with the numbers of the questions still to ask. It works like a line at a shop: take item 1, delete it, and send a wrong one back to the end."
  ],
  why: 'Flash card apps keep the cards as data and one small piece of code runs them all.',
  blocks: ['item () of []', 'length of []', 'delete () of []', 'add () to []', 'pick random () to ()', 'repeat until <>', 'ask () and wait'],
  examples: [
    { title: 'One index, two lists', code: 'when green flag clicked\nset [n] to (pick random 1 to (length of [animals]))\nask (join (item (n) of [animals]) [: how many legs?]) and wait\nif <(answer) = (item (n) of [legs])> then\n  say [Right!] for 1 seconds\nend', note: 'n reads the animal and the matching number of legs.' },
    { title: 'Ask once, then delete', code: 'when green flag clicked\nrepeat until <(length of [animals]) = 0>\n  set [n] to (pick random 1 to (length of [animals]))\n  say (item (n) of [animals]) for 1 seconds\n  delete (n) of [animals]\n  delete (n) of [legs]\nend', note: 'Both lists get shorter together, so they still match.' },
    { title: 'Back to the end of the line', code: 'when green flag clicked\nset [n] to (item 1 of [line])\ndelete 1 of [line]\nask (item (n) of [questions]) and wait\nif <not <(answer) = (item (n) of [answers])>> then\n  add (n) to [line]\nend', note: 'line holds numbers only. A wrong question joins the line again.' }
  ],
  vocab: ['Matching lists: lists where the same place belongs together.', 'Index: the number that picks one place in the lists.', 'Data: the values that a program works with.', 'Queue: a line where the first one in is the first one out.'],
  teach: ['Lay two rows of cards on the table, countries above and capitals below. Point at place 3 in both.', 'Take card 2 away from the top row only. Let the class find out what goes wrong. Then take it from both.', 'Build a quiz with three questions. Add two more items to the lists and show that no block has changed.', 'Play the line game: a child with a wrong answer goes to the end of the line and gets a second try.', 'Ask which part is data and which part is code. Swap in new data and you have a new quiz.'],
  watch: ['Right answers are marked wrong after a while, because one list was deleted from and the other was not.', 'pick random 1 to 8 still runs when only 3 are left, so an empty question comes. Use length of the list.', 'The random block is used twice, once for the question and once for the answer. Save the index in a variable.'],
  ask: ['What makes two lists match? The same place number belongs together.', 'How do you add a question? Add one item to each list. The code stays the same.', 'Why keep a list of numbers as the line? The questions stay in place and can be asked again.'],
  support: 'Print the two lists side by side in a table with a number for each row, and let the child put a finger on the row that is asked.',
  stretch: 'Add a list with the number of wrong tries for each question, and name the hardest one at the end.',
  homework: 'Collect six words in another language and what they mean. Write them as two matching lists for a new quiz.',
  easy: {
    title: 'Capital Quiz', story: 'Captain Toucan flies round the world. Name the capital of each country. No country is asked twice.', how: 'Type the capital and press Enter.',
    backdrops: ['Beach Rio'], vars: { n: 0, right: 0 }, lists: { countries: [], capitals: [] }, show: ['right'],
    sprites: [
      { name: 'Captain', from: 'Toucan', x: -100, y: -60, size: 110, sounds: ['Collect', 'Squawk'], give: 'when green flag clicked\ndelete all of [countries]\ndelete all of [capitals]\nadd [France] to [countries]\nadd [Paris] to [capitals]\nadd [Japan] to [countries]\nadd [Tokyo] to [capitals]\nadd [Egypt] to [countries]\nadd [Cairo] to [capitals]', code: `
when green flag clicked
set [right] to 0
wait 0.1 seconds
add [Italy] to [countries]
add [Rome] to [capitals]
add [Peru] to [countries]
add [Lima] to [capitals]
repeat until <(length of [countries]) = 0>
  set [n] to (pick random 1 to (length of [countries]))
  switch costume to [toucan-a]
  ask (join (join [What is the capital of ] (item (n) of [countries])) [?]) and wait
  if <(answer) = (item (n) of [capitals])> then
    start sound [Collect]
    change [right] by 1
    switch costume to [toucan-c]
    say [Yes! On we fly.] for 1 seconds
  else
    start sound [Squawk]
    say (join [It is ] (item (n) of [capitals])) for 2 seconds
  end
  delete (n) of [countries]
  delete (n) of [capitals]
end
switch costume to [toucan-b]
say (join (right) [ of 5 capitals!])` },
      { name: 'Globe', from: 'Earth', x: 150, y: 80, size: 90, code: `
when green flag clicked
forever
  turn right 1 degrees
end` }
    ],
    steps: [
      { title: 'Fill the lists', do: 'Three countries are ready. Add Italy and Peru to countries, and Rome and Lima to capitals, in the same order.' },
      { title: 'Pick an index', do: 'Set n to a random number from 1 to the length of countries.', code: 'set [n] to (pick random 1 to (length of [countries]))' },
      { title: 'Ask and check', do: 'Ask for item n of countries. Compare the answer with item n of capitals.' },
      { title: 'Delete both', do: 'Take place n out of both lists, whether the answer was right or not.', code: 'delete (n) of [countries]\ndelete (n) of [capitals]' },
      { title: 'Repeat to the end', do: 'Put it all in repeat until the length is 0. Then say the score.' }
    ],
    play: [['wait', 0.3], ['is', 'l("countries").length === 5 && l("capitals").length === 5', 'five pairs'], ['is', 's("Captain").saying.includes(l("countries")[v("n") - 1])', 'asks the chosen country'], ['shot'], ['answer', 'xyz'], ['is', 's("Captain").saying === "It is " + ({ France: "Paris", Japan: "Tokyo", Egypt: "Cairo", Italy: "Rome", Peru: "Lima" })[l("countries")[v("n") - 1]]', 'the lists match'], ['wait', 2.2], ['is', 'l("countries").length === 4 && l("capitals").length === 4 && v("right") === 0', 'both lists get shorter'], ...Array(4).fill(0).flatMap(() => [['answer', 'no'], ['wait', 2.3]]), ['is', 'l("countries").length === 0 && s("Captain").saying === "0 of 5 capitals!"', 'ends after five'], ['flag'], ['wait', 0.2], ['is', 'l("countries").length === 5', 'fills up again']]
  },
  tough: {
    title: 'Deep Dive Quiz Engine', story: 'Every right answer takes the diver deeper toward the glowing star. Eight questions come in a new order each time, and the ones you miss come back at the end.', how: 'Type the answer. Type hint for a hint. The dive ends when all eight are answered.',
    backdrops: ['Underwater 1', 'Party'], vars: { n: 0, i: 0, pick: 0, asked: 0, 'first tries': 0, state: 'dive', hinted: 'no' }, lists: { questions: [], answers: [], hints: [], pool: [], line: [], missed: [] }, show: ['asked', 'first tries', 'line'],
    sprites: [
      { name: 'Octopus', x: -145, y: 0, size: 80, sounds: ['Collect', 'Bonk', 'Win'], code: `
when green flag clicked
switch backdrop to [Underwater 1]
set [state] to [dive]
set [asked] to 0
set [first tries] to 0
delete all of [questions]
delete all of [answers]
delete all of [hints]
delete all of [pool]
delete all of [line]
delete all of [missed]
add [How many arms do I have?] to [questions]
add [8] to [answers]
add [One less than nine.] to [hints]
add [Which sea animal is the biggest of all?] to [questions]
add [blue whale] to [answers]
add [Two words. The first is a color.] to [hints]
add [What do fish breathe with?] to [questions]
add [gills] to [answers]
add [Slits behind the head.] to [hints]
add [What makes sea water taste odd?] to [questions]
add [salt] to [answers]
add [It is on your fries too.] to [hints]
add [Which sea animal has five arms and no brain?] to [questions]
add [starfish] to [answers]
add [It is named after a thing in the sky.] to [hints]
add [What pulls the tides up and down?] to [questions]
add [moon] to [answers]
add [You see it at night.] to [hints]
add [Which fish puffs up like a ball?] to [questions]
add [pufferfish] to [answers]
add [The word puff is in it.] to [hints]
add [What is a group of fish called?] to [questions]
add [school] to [answers]
add [You go there to learn.] to [hints]
set [i] to 1
repeat (length of [questions])
  add (i) to [pool]
  change [i] by 1
end
repeat until <(length of [pool]) = 0>
  set [pick] to (pick random 1 to (length of [pool]))
  add (item (pick) of [pool]) to [line]
  delete (pick) of [pool]
end
repeat until <(length of [line]) = 0>
  set [n] to (item 1 of [line])
  delete 1 of [line]
  set [hinted] to [no]
  switch costume to [octopus-a]
  ask (item (n) of [questions]) and wait
  if <(answer) = [hint]> then
    set [hinted] to [yes]
    ask (item (n) of [hints]) and wait
  end
  change [asked] by 1
  if <(answer) = (item (n) of [answers])> then
    start sound [Collect]
    switch costume to [octopus-e]
    if <not <<[missed] contains (n) ?> or <(hinted) = [yes]>>> then
      change [first tries] by 1
    end
    broadcast [deeper]
    say [Deeper we go!] for 1 seconds
  else
    start sound [Bonk]
    add (n) to [line]
    if <not <[missed] contains (n) ?>> then
      add (n) to [missed]
    end
    say [Not this time. It will come back.] for 2 seconds
  end
end
set [state] to [done]
switch backdrop to [Party]
start sound [Win]
switch costume to [octopus-e]
say (join (join [Star reached! First tries: ] (first tries)) [ of 8])` },
      { name: 'Diver', from: 'Diver1', x: 90, y: 140, size: 65, rot: "don't rotate", code: `
when green flag clicked
go to x: 90 y: 140

when I receive [deeper]
repeat 16
  change y by -2
end` },
      { name: 'Goal', from: 'Star', x: 95, y: -140, size: 90, code: `
when green flag clicked
forever
  turn right 3 degrees
  set [brightness] effect to ((20) * ([sin] of ((timer) * 200)))
end` },
      { name: 'Fish', x: 200, y: -60, size: 45, rot: 'left-right', costume: 'fish-b', code: `
when green flag clicked
go to x: 200 y: -60
point in direction -90
forever
  if <(state) = [dive]> then
    move 2 steps
    if on edge, bounce
  end
end` }
    ],
    steps: [
      { title: 'Load the data', do: 'Empty all lists. Then add eight questions, eight answers and eight hints, always three adds together.' },
      { title: 'Number the questions', do: 'Fill pool with the numbers from 1 to the length of questions.', code: 'set [i] to 1\nrepeat (length of [questions])\n  add (i) to [pool]\n  change [i] by 1\nend' },
      { title: 'Make a random line', do: 'Move the numbers one by one from a random place in pool to the end of line.' },
      { title: 'Ask the first in line', do: 'Set n to item 1 of line and delete it there. Ask question n and check it against answer n.' },
      { title: 'Give a hint', do: 'If the player types hint, ask again with item n of hints. Remember it, because it is no first try any more.' },
      { title: 'Send back a miss', do: 'Add n to the end of line, and to missed if it is not in there yet.', code: 'add (n) to [line]\nif <not <[missed] contains (n) ?>> then\n  add (n) to [missed]\nend' },
      { title: 'Dive and finish', do: 'A right answer broadcasts deeper, and the diver sinks 32 steps. When line is empty, tell the first tries.' }
    ],
    hints: ['Show the list called line while you test. It should lose one number for each right answer and stay as long for each wrong one.', 'If the order is always 1, 2, 3, the pick is random but you add i and not item pick.', 'A new question needs one add in each of the three lists. If one is missing, every later question has the wrong answer.'],
    play: [['wait', 2], ['is', 'l("questions").length === 8 && l("answers").length === 8 && l("hints").length === 8', 'three matching lists'], ['is', 'l("line").length === 7 && new Set([...l("line"), v("n")].map(Number)).size === 8', 'all eight, no repeats'], ['is', 's("Octopus").saying === l("questions")[v("n") - 1]', 'asks the first in line'], ['answer', 'hint'], ['is', 's("Octopus").saying === l("hints")[v("n") - 1]', 'gives the matching hint'], ['shot'], ['answer', 'wrong'], ['wait', 2.2], ['is', 'l("line").length === 7 && l("missed").length === 1 && Number(l("line")[6]) === Number(l("missed")[0])', 'the missed one goes to the end'], ['is', 's("Diver").y === 140', 'no dive yet'], ...[1, 2, 3, 4, 5, 6, 7].flatMap(() => [['answer', 'wrong'], ['wait', 2.2]]), ['is', 'l("line").length === 7 && l("missed").length === 8', 'all of them come back'], ['is', 'v("asked") === 8 && v("first tries") === 0 && v("state") === "dive"', 'counts right'], ['flag'], ['wait', 2], ['is', 'v("asked") === 0 && l("missed").length === 0 && l("line").length === 7', 'new game, new line'], ['set', 'answers', Array(8).fill('ok')], ...Array(8).fill(0).flatMap(() => [['answer', 'ok'], ['wait', 1.4]]), ['is', 'v("state") === "done" && v("first tries") === 8 && v("asked") === 8 && backdrop() === "Party"', 'eight right answers finish the dive'], ['is', 's("Diver").y < -110', 'the diver reaches the star']]
  },
  questions: [
    { l: 1, q: 'When do two lists match?', a: ['When the same place number belongs together', 'When both hold the same words', 'When both are shown on the stage', 'When their names sound alike'], why: 'Item 5 of one list then goes with item 5 of the other.' },
    { l: 1, q: 'How do you make a list-driven quiz longer?', a: ['Add items to the lists', 'Add more if blocks', 'Copy the whole script', 'Make a new sprite'], why: 'The code works for any length. Only the data grows.' },
    { l: 1, q: 'What should you do after deleting place 3 from questions?', a: ['Delete place 3 from answers too', 'Add a new question at 3', 'Set the score to 0', 'Delete all answers'], why: 'If you do not, the lists stop matching from place 3 on.' },
    { l: 1, q: 'Which blocks pick a random place in a list called words?', a: ['pick random 1 to length of words', 'pick random 0 to 100', 'item 1 of words', 'letter 1 of words'], why: 'The places go from 1 to the length.' },
    { l: 2, q: 'What does the sprite say?', code: 'delete all of [food]\ndelete all of [color]\nadd [lemon] to [food]\nadd [yellow] to [color]\nadd [plum] to [food]\nadd [purple] to [color]\nset [n] to (item # of [plum] in [food])\nsay (item (n) of [color])', prove: ['s("Cat").saying'], a: ['purple', 'yellow', 'plum', '2'], why: 'plum is at place 2, and item 2 of color is purple.' },
    { l: 2, q: 'Why does this check often fail?', code: 'ask (item (pick random 1 to 5) of [q]) and wait\nif <(answer) = (item (pick random 1 to 5) of [a])> then\n  say [Right!]\nend', a: ['The two picks can be different', 'A list cannot be used in ask', 'answer is empty after ask', 'The lists must be longer'], why: 'Pick once, save it in n, and use n in both places.' },
    { l: 2, q: 'The list has 6 questions. After 2 right answers and 1 wrong one, how many are left?', code: 'if <(answer) = (item (n) of [a])> then\n  delete (n) of [q]\n  delete (n) of [a]\nend', a: ['4', '3', '6', '5'], why: 'Only right answers delete a question, so 6 - 2 are left.' },
    { l: 2, q: 'Only questions loses an item here. What happens next?', code: 'delete all of [questions]\ndelete all of [answers]\nadd [2 + 2] to [questions]\nadd 4 to [answers]\nadd [3 + 3] to [questions]\nadd 6 to [answers]\ndelete 1 of [questions]', a: ['3 + 3 now goes with the answer 4', '3 + 3 still goes with the answer 6', 'Both lists are empty', 'The answers are deleted as well'], why: '3 + 3 moved up to place 1, where answers still has 4.' },
    { l: 2, q: 'A line holds 5, 2, 7. Number 5 is taken and answered wrong. What is the line now?', a: ['2, 7, 5', '5, 2, 7', '2, 7', '7, 2, 5'], why: 'It is deleted from the front and added at the end.' },
    { l: 3, q: 'What is out at the end?', code: 'delete all of [line]\nadd 1 to [line]\nadd 2 to [line]\nadd 3 to [line]\nset [out] to []\nrepeat 5\n  set [n] to (item 1 of [line])\n  delete 1 of [line]\n  set [out] to (join (out) (n))\n  add (n) to [line]\nend', prove: ['v("out")'], a: ['12312', '12345', '11111', '12333'], why: 'Each number goes back to the end, so after 3 it starts again with 1.' },
    { l: 3, q: 'How many questions are asked in all?', code: 'set [asked] to 0\nset [left] to 4\nset [misses] to 3\nrepeat until <(left) = 0>\n  change [asked] by 1\n  if <(misses) > 0> then\n    change [misses] by -1\n  else\n    change [left] by -1\n  end\nend', prove: ['v("asked")'], a: ['7', '4', '3', '12'], why: 'Four questions must be answered right, and three misses come back: 4 + 3.' },
    { l: 3, q: 'You want to play the quiz again without filling the lists. Which design is best?', a: ['Keep the questions and delete from a list of numbers', 'Delete asked questions from all lists', 'Copy each question into a variable', 'Ask always in the same order'], why: 'The list of numbers is used up, and the questions stay for the next game.' },
    { l: 3, q: 'What is made by this code?', code: 'delete all of [pool]\ndelete all of [mix]\nset [i] to 1\nrepeat 5\n  add (i) to [pool]\n  change [i] by 1\nend\nrepeat 5\n  set [p] to (pick random 1 to (length of [pool]))\n  add (item (p) of [pool]) to [mix]\n  delete (p) of [pool]\nend', a: ['1 to 5 in random order, each once', 'Five random numbers with repeats', '1 to 5 in the same order', 'An empty list'], why: 'Each number is deleted from the pool after it is picked, so it cannot come twice.' },
    { l: 3, q: 'What is score at the end?', code: 'delete all of [key]\nadd [b] to [key]\nadd [a] to [key]\nadd [c] to [key]\nset [mine] to [bcc]\nset [score] to 0\nset [i] to 1\nrepeat (length of [key])\n  if <(letter (i) of (mine)) = (item (i) of [key])> then\n    change [score] by 1\n  end\n  change [i] by 1\nend', prove: ['v("score")'], a: ['2', '3', '1', '0'], why: 'Places 1 and 3 match. Place 2 is c, but the key says a.' }
  ]
}
