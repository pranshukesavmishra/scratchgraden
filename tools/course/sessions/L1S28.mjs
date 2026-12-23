export default {
  id: 'L1S28', title: 'Random numbers', concept: 'pick random, its range, and random places',
  goals: ['I can use pick random and say which numbers can come out.', 'I can put a random number inside another block.', 'I can choose between a few places by turning a random number into a position.'],
  hook: 'Close your eyes and take one sock from a drawer with six socks. You know it will be one of the six, but not which one. That is a random choice.',
  explain: [
    "**pick random 1 to 6** gives one number from 1 up to 6. Both ends count. Each number has the same chance every time, so the same number can also come twice in a row.",
    "It is a round block, so it fits in any round or white gap: a wait, a costume, an x or a size. Scratch picks a **new number each time the block runs**. Two random blocks usually give two different numbers.",
    "Random numbers can choose places. **pick random -1 to 1** gives -1, 0 or 1. Multiply by 150 and you get -150, 0 or 150: left, middle or right. Three choices, and never a place in between."
  ],
  why: 'Dice, shuffled cards and hidden treasure all need luck. Without random numbers a guessing game would be over after one round.',
  blocks: ['pick random () to ()', 'switch costume to ()', 'set x to ()', 'go to x: () y: ()', 'costume number', 'go to [random position]', '() * ()'],
  examples: [
    { title: 'A new size each click', code: 'when this sprite clicked\nset size to (pick random 50 to 150) %', note: 'Any whole number from 50 to 150 can come out.' },
    { title: 'Land in the top half', code: 'when green flag clicked\ngo to x: (pick random -220 to 220) y: (pick random 0 to 160)', note: 'x can be anything, but y stays at 0 or higher.' },
    { title: 'One of three lanes', code: 'when green flag clicked\nset y to ((pick random -1 to 1) * 100)', note: 'The result is -100, 0 or 100 and nothing else.' }
  ],
  vocab: ['Random: decided by chance, so nobody can know it in advance.', 'Range: all the numbers from the lowest to the highest.', 'Chance: how likely something is to happen.'],
  teach: ['Click a lone pick random 1 to 6 block ten times and write down the results. Look for doubles and for numbers that are still missing.', 'Ask for a range that gives a coin flip. Accept 0 to 1 or 1 to 2 and talk about what each number means.', 'Draw the three places -150, 0 and 150 on a line. Let the child find a sum that hits exactly these three.', 'Put a random number in set x twice in a row and ask why the sprite is seen only in the second place.'],
  watch: ['Children think a number that has not come for a while must come now. Every pick is new and knows nothing about the last one.', 'The random block is used once to move the gem and a second time to show where it is. These are two different numbers.', 'The range is too wide, such as 1 to 7 for six costumes. Check that both ends make sense.'],
  ask: ['Can pick random 1 to 3 give a 3? Yes, both ends count.', 'Which numbers can (pick random 0 to 2) * 50 give? 0, 50 or 100.', 'If a die shows 6 two times, what is the chance of another 6? The same as before, one in six.'],
  support: 'Use a real die or six paper cards first. The child draws a card, then finds the same move in the pick random block.',
  stretch: 'Turn it into four bowls. You need a new sum that gives exactly four places with equal gaps.',
  homework: 'Roll a die 20 times, or draw from six paper notes. Make a tally for each number and see how even your luck was.',
  easy: {
    title: 'Lucky Egg Dice', story: 'These two eggs are dice. Each costume stands for a number from 1 to 6. Roll them both and see who gets more.', how: 'Press space to roll both eggs. The higher number wins the round.',
    backdrops: ['Room 2'],
    sprites: [
      { name: 'Your Egg', from: 'Egg', x: -90, y: -20, size: 230, costume: 'egg-a', sounds: ['Rattle', 'Pop'], give: 'when green flag clicked\nsay [Press space to roll.]', code: `
when [space] key pressed
say []
start sound [Rattle]
repeat 10
  switch costume to (pick random 1 to 6)
  turn right 10 degrees
  wait 0.05 seconds
  turn left 10 degrees
  wait 0.05 seconds
end
start sound [Pop]
say (costume number)` },
      { name: 'Computer Egg', from: 'Egg', x: 110, y: -20, size: 230, costume: 'egg-b', sounds: ['Pop'], code: `
when green flag clicked
say []

when [space] key pressed
say []
repeat 14
  switch costume to (pick random 1 to 6)
  turn left 10 degrees
  wait 0.05 seconds
  turn right 10 degrees
  wait 0.05 seconds
end
start sound [Pop]
say (costume number)` }
    ],
    steps: [
      { title: 'Look at the costumes', do: 'Open the costumes of the egg. There are six, numbered 1 to 6. That makes it a die.' },
      { title: 'Roll one number', do: 'When space is pressed, switch to a random costume from 1 to 6.', code: 'switch costume to (pick random 1 to 6)' },
      { title: 'Make it tumble', do: 'Repeat the switch 10 times with a small shake and short waits. Only the last costume counts.' },
      { title: 'Tell the number', do: 'After the loop, say the costume number. Do not use a second random block here, because it would give another number.', code: 'say (costume number)' },
      { title: 'Give the computer an egg', do: 'Copy the script to the second egg and let it roll a little longer.' }
    ],
    play: [['is', 's("Your Egg").saying !== ""', 'tells the player what to do'], ['key', 'space'], ['wait', 2.5], ['shot'], ['is', 'Number(s("Your Egg").saying) >= 1 && Number(s("Your Egg").saying) <= 6', 'your roll is 1 to 6'], ['is', 's("Your Egg").costume === "egg-" + "abcdef"[Number(s("Your Egg").saying) - 1]', 'the number matches the egg'], ['is', 'Number(s("Computer Egg").saying) >= 1 && Number(s("Computer Egg").saying) <= 6', 'computer roll is 1 to 6'], ['key', 'space'], ['wait', 0.3], ['is', 's("Your Egg").saying === ""', 'rolls again'], ['wait', 2], ['is', 's("Your Egg").dir === 90', 'stands straight again']]
  },
  tough: {
    title: 'Shell Game', story: 'A gem hides under one of three bowls. Guess right and the mouse runs closer to its snack. Guess wrong and it has to walk back a little.', how: 'Wait for the shuffle, then click a bowl. Every guess starts a new round. Bring the mouse to the cheesy puffs to win.',
    backdrops: ['Theater 2', 'Spotlight', 'Theater'],
    stage: { code: `
when green flag clicked
switch backdrop to [Theater 2]

when backdrop switches to [Spotlight]
wait 2 seconds
switch backdrop to [Theater 2]

when backdrop switches to [Theater]
wait 2 seconds
switch backdrop to [Theater 2]` },
    sprites: [
      { name: 'Gem', from: 'Crystal', x: 0, y: -22, size: 170, costume: 'crystal-a', visible: false, code: `
when backdrop switches to [Theater 2]
hide
wait 1 seconds
go to x: ((pick random -1 to 1) * 140) y: -22
show` },
      ...[[-140, 0], [0, 140], [140, -140]].map(([x, to], i) => ({ name: 'Bowl ' + (i + 1), from: 'Bowl', x, y: -10, size: 190, dir: -90, sounds: ['Tada', 'Low Boing'], code: `
when backdrop switches to [Theater 2]
say []
go to x: ${x} y: -10
glide 0.4 secs to x: ${to} y: -10
glide 0.4 secs to x: ${x} y: -10

when this sprite clicked
if <(y position) < 0> then
  if <not <touching [Gem] ?>> then
    start sound [Low Boing]
    switch backdrop to [Theater]
    glide 0.3 secs to x: ${x} y: 70
    say [Empty!]
  end
  if <touching [Gem] ?> then
    start sound [Tada]
    switch backdrop to [Spotlight]
    glide 0.3 secs to x: ${x} y: 70
    say [You found it!]
  end
end` })),
      { name: 'Snack', from: 'Cheesy Puffs', x: 200, y: -135, size: 75 },
      { name: 'Mouse', from: 'Mouse1', x: -190, y: -145, size: 60, rot: 'left-right', sounds: ['Win', 'Squeaks'], code: `
when green flag clicked
go to x: -190 y: -145
point in direction 90
say [So hungry!]

when backdrop switches to [Spotlight]
say []
start sound [Squeaks]
repeat 16
  change x by 5
  next costume
end
if <touching [Snack] ?> then
  start sound [Win]
  say [Crunch! Thank you!] for 1.5 seconds
  stop [all]
end

when backdrop switches to [Theater]
say []
point in direction -90
repeat 6
  change x by -5
  next costume
end
point in direction 90
if <(x position) < -190> then
  set x to -190
end` }
    ],
    steps: [
      { title: 'Hide the gem', do: 'At the start of a round, hide the gem and send it to one of three places. The sum gives -140, 0 or 140.', code: 'go to x: ((pick random -1 to 1) * 140) y: -22' },
      { title: 'Shuffle the bowls', do: 'When the round backdrop appears, each bowl glides to another place and back. The show hides the moment when the gem moves.' },
      { title: 'Check a guess', do: 'When a bowl is clicked, ask if it is touching the gem before it lifts. Check the empty case first.' },
      { title: 'Lift the bowl', do: 'After the check, switch to the happy or the sad backdrop and glide the bowl up.' },
      { title: 'Start new rounds', do: 'The stage waits 2 seconds after each result and then goes back to the first backdrop. Gem and bowls react to it.' },
      { title: 'Move the mouse', do: 'On the happy backdrop the mouse runs 80 forward, on the sad one 30 back. It must never go further left than the start.' },
      { title: 'End the game', do: 'After each run the mouse asks if it is touching the snack. If it is, it says thank you and everything stops.' }
    ],
    hints: ['A bowl that is up in the air must not count as a guess. The first if on y position takes care of that.', 'If a right guess also says Empty, look at the order. After the lift the bowl does not touch the gem any more.', 'Pick the random place only once per round. The bowls find the gem by touch, so they do not need the number.'],
    play: [['wait', 1.5], ['is', 's("Gem").visible && [-140, 0, 140].includes(s("Gem").x)', 'gem sits in one of three places'], ['is', 's("Mouse").x === -190 && s("Bowl 1").x === -140 && s("Bowl 3").x === 140', 'bowls are back in place'], ['put', 'Gem', 0, -22], ['click', 'Bowl 2'], ['wait', 0.8], ['shot'], ['is', 'backdrop() === "Spotlight" && s("Mouse").x === -110 && s("Bowl 2").saying === "You found it!"', 'right guess'], ['click', 'Bowl 2'], ['wait', 0.2], ['is', 's("Bowl 2").saying === "You found it!"', 'a lifted bowl cannot be clicked'], ['wait', 3], ['is', 'backdrop() === "Theater 2" && Math.round(s("Bowl 2").y) === -10 && s("Gem").visible', 'new round'], ['put', 'Gem', 0, -22], ['click', 'Bowl 3'], ['wait', 0.8], ['is', 'backdrop() === "Theater" && s("Mouse").x === -140 && s("Bowl 3").saying === "Empty!"', 'wrong guess'], ['wait', 3], ['put', 'Mouse', 110, -145], ['put', 'Gem', -140, -22], ['click', 'Bowl 1'], ['wait', 0.9], ['is', 's("Mouse").saying.startsWith("Crunch")', 'reaches the snack'], ['wait', 2], ['is', '!running()', 'game over'], ['flag'], ['is', 's("Mouse").x === -190 && backdrop() === "Theater 2"', 'plays again']]
  },
  questions: [
    { l: 1, q: 'Which numbers can pick random 1 to 4 give?', a: ['1, 2, 3 or 4', '2 or 3 only', '0, 1, 2, 3 or 4', '1 or 4 only'], why: 'Both ends count, and so does everything between them.' },
    { l: 1, q: 'What does random mean?', a: ['Decided by chance', 'Always the highest', 'In the right order', 'The same each time'], why: 'Nobody can know the result before it happens.' },
    { l: 1, q: 'Which block sends a sprite to a surprise place on the stage?', a: ['go to random position', 'go to x: 0 y: 0', 'point in direction 90', 'if on edge, bounce'], why: 'Scratch picks a new x and a new y for you.' },
    { l: 1, q: 'What shape is the pick random block?', a: ['Round, so it fits where a number goes', 'Pointed, so it fits into an if', 'A hat, so it starts a script', 'Flat, so it stands on its own'], why: 'It reports a number, and numbers go into round gaps.' },
    { l: 2, q: 'Which x can this sprite never have?', code: 'set x to ((pick random 1 to 3) * 50)', a: ['0', '50', '100', '150'], why: 'The sum is 1, 2 or 3 times 50, so 0 is not possible.' },
    { l: 2, q: 'Where can this sprite land?', code: 'go to x: (pick random -200 to 0) y: 0', a: ['Only in the left half', 'Only in the right half', 'Only in the top half', 'Anywhere on the stage'], why: 'x is 0 or less, and that is the left half.' },
    { l: 2, q: 'You need a coin flip with two equal results. Which block fits?', a: ['pick random 1 to 2', 'pick random 1 to 3', 'pick random 2 to 2', 'pick random 0 to 2'], why: '1 to 2 has exactly two results. 0 to 2 has three.' },
    { l: 2, q: 'What does the sprite say?', code: 'when green flag clicked\nrepeat 5\n  set x to (pick random 7 to 7)\nend\nsay (x position)', prove: ['s("Cat").saying'], a: ['7', '35', '5', '14'], why: 'From 7 to 7 there is only one number, however often you pick.' },
    { l: 2, q: 'A die has shown 5 three times in a row. What is true for the next roll?', a: ['5 is as likely as before', '5 cannot come again', '5 must come again', '6 is more likely now'], why: 'Each roll is new and does not remember the others.' },
    { l: 3, q: 'The cat says a different number from the costume it shows. Why?', code: 'switch costume to (pick random 1 to 6)\nsay (pick random 1 to 6)', a: ['It picks two separate numbers', 'Costumes start counting at 0', 'say always adds one', 'The range should be 1 to 5'], why: 'Each random block makes its own pick. Say the costume number instead.' },
    { l: 3, q: 'Which sum gives exactly the four places -150, -50, 50 and 150?', a: ['(pick random 0 to 3) * 100, then minus 150', '(pick random 1 to 4) * 50, then minus 150', '(pick random -1 to 1) * 150, then plus 50', '(pick random 0 to 4) * 100, then minus 150'], why: '0, 100, 200 and 300 minus 150 give the four places. 0 to 4 would add a fifth one.' },
    { l: 3, q: 'Can x be 0 after this script?', code: 'when green flag clicked\nset x to 0\nrepeat 3\n  change x by (pick random 1 to 5)\nend', prove: ['s("Cat").x >= 3 && s("Cat").x <= 15 ? "No, it is from 3 to 15" : "wrong"'], a: ['No, it is from 3 to 15', 'Yes, it is from 0 to 15', 'No, it is from 1 to 5', 'Yes, it is from 0 to 5'], why: 'Three picks of at least 1 make 3 or more, and three picks of 5 make 15.' },
    { l: 3, q: 'A clicked bowl first checks for the gem, lifts, and then checks for no gem. What goes wrong?', code: 'if <touching [Gem] ?> then\n  say [Found]\n  change y by 90\nend\nif <not <touching [Gem] ?>> then\n  say [Empty]\nend', a: ['A right guess ends with Empty', 'A wrong guess ends with Found', 'The bowl is never lifted', 'Both checks are always false'], why: 'After the lift the bowl no longer touches the gem, so the second if is true too.' },
    { l: 3, q: 'One gem hides under one of 3 bowls. You play 30 rounds and always click the left bowl. About how often do you win?', a: ['About 10 times', 'About 3 times', 'About 15 times', 'About 27 times'], why: 'The gem is under the left bowl about one time in three, and 30 divided by 3 is 10.' }
  ]
}
