export default {
  id: 'L1S33', title: 'If ... else', concept: 'Two ways, and always exactly one of them',
  goals: ['I can use if else to choose between two ways.', 'I can explain why exactly one of the two parts runs.', 'I can put one if else inside another to get more than two results.'],
  hook: 'If it is a school day, set the alarm, else sleep in. You always do one of the two, never both and never neither. That little word else is new today.',
  explain: [
    "**if then else** has two mouths. If the condition is true, the upper part runs. If it is false, the lower part runs. **Exactly one** of the two runs each time.",
    "Two separate ifs can go wrong. After the first one has changed something, the second one may become true as well, and both run. With else that cannot happen, because the question is asked only once.",
    "Inside a **forever** loop, if else works like a switch that is always in one of two positions. You do not need a normal value first, because else takes care of it.",
    "For more than two results, put an if else into the else of another one. That is called **nesting**. One question splits the ways in two, and the next question splits them again."
  ],
  why: 'Win or lose, day or night, open or closed: many things in a game have two sides. With else, you never forget the other side.',
  blocks: ['if <> then else', 'if <> then', 'forever', 'pick random () to ()', '() < ()', '() = ()', 'mouse y'],
  examples: [
    { title: 'Heads or tails', code: 'when this sprite clicked\nif <(pick random 1 to 2) = 1> then\n  say [Heads] for 1 seconds\nelse\n  say [Tails] for 1 seconds\nend', note: 'One pick, one question, one answer.' },
    { title: 'Look left or right', code: 'when green flag clicked\nset rotation style [left-right]\nforever\n  if <(mouse x) > (x position)> then\n    point in direction 90\n  else\n    point in direction -90\n  end\nend', note: 'The sprite always looks to the side where the mouse is.' },
    { title: 'Three ways', code: 'when [space] key pressed\nif <(score) > 20> then\n  say [Expert]\nelse\n  if <(score) > 10> then\n    say [Good]\n  else\n    say [Beginner]\n  end\nend', note: 'The second question is asked only if the first answer was no.' }
  ],
  vocab: ['Else: the way that is taken when the condition is false.', 'Branch: one of the possible ways through the code.', 'Nesting: putting a block inside another block of the same kind.'],
  teach: ['Draw a road that splits in two. Put a question on the sign and let the child walk a toy down the right branch for yes and for no.', 'Build day or night with two ifs and then with one if else. Count the questions in each version.', 'Say a number between 1 and 4. The child traces the nested blocks with a finger until an answer is reached.', 'Ask for a game moment with two sides, such as a hit or a miss, and write it as if and else together.'],
  watch: ['The blocks for the second case are placed below the if else, so they always run. They belong in the lower mouth.', 'The random number is picked anew for each question. Save it in a variable first and compare the variable.', 'Children add a condition to else. Else needs none, because it means everything that is left.'],
  ask: ['Can both parts of one if else run in the same round? No, always exactly one.', 'How many results can two nested if else blocks give? Three, or four if both parts are split again.', 'When is a plain if enough? When nothing should happen in the other case.'],
  support: 'Use two cards, yes and no, with the actions written on them. The child lays the yes card in the upper mouth and the no card in the lower one.',
  stretch: 'Give the robot a fifth, very rare answer. It should come about one time in twenty and be worth five coins.',
  homework: 'Write three if else sentences about your evening. Then find one with three results and draw it as a road with two splits.',
  easy: {
    title: 'Day or Night', story: 'Your mouse is the sun. Lift it and the farm wakes up. Lower it and the night begins in the woods.', how: 'Move the mouse up for day and down for night.',
    backdrops: ['Farm', 'Woods'],
    sprites: [
      { name: 'Sun', x: 100, y: 100, size: 70, give: 'when green flag clicked\nforever\n  go to x: 100 y: (mouse y)\nend', code: `
when green flag clicked
forever
  if <(mouse y) > 0> then
    switch backdrop to [Farm]
    show
  else
    switch backdrop to [Woods]
    hide
  end
end` },
      { name: 'Rooster', x: -90, y: -80, size: 75, code: `
when green flag clicked
forever
  if <(mouse y) > 0> then
    show
  else
    hide
  end
end` },
      { name: 'Owl', x: -40, y: 20, size: 80, visible: false, code: `
when green flag clicked
forever
  if <(mouse y) > 0> then
    hide
  else
    show
  end
end` },
      { name: 'Hedgehog', x: 130, y: -120, size: 60, code: `
when green flag clicked
forever
  if <(mouse y) > 0> then
    switch costume to [hedgehog-e]
    say [Zzz]
  else
    switch costume to [hedgehog-a]
    say [Good evening!]
  end
end` }
    ],
    steps: [
      { title: 'Follow the mouse', do: 'The sun already copies the height of the mouse. Move the mouse up and down to see it.' },
      { title: 'Choose day or night', do: 'On the sun, ask if mouse y is greater than 0. Yes means farm and show. Else means woods and hide.', code: 'if <(mouse y) > 0> then\n  switch backdrop to [Farm]\n  show\nelse\n  switch backdrop to [Woods]\n  hide\nend' },
      { title: 'Day animals', do: 'The rooster shows in the day and hides at night. Use the same question.' },
      { title: 'Night animals', do: 'The owl does the opposite. You can swap what is in the two mouths.' },
      { title: 'One animal, two moods', do: 'The hedgehog sleeps in the day and says good evening at night.' }
    ],
    play: [['mouse', 0, 100], ['wait', 0.3], ['is', 'backdrop() === "Farm" && s("Rooster").visible && !s("Owl").visible && s("Sun").visible', 'day'], ['shot'], ['mouse', 0, -80], ['wait', 0.3], ['is', 'backdrop() === "Woods" && !s("Rooster").visible && s("Owl").visible && !s("Sun").visible', 'night'], ['is', 's("Hedgehog").saying === "Good evening!"', 'hedgehog wakes up'], ['mouse', 0, 60], ['wait', 0.3], ['is', 'backdrop() === "Farm" && s("Hedgehog").saying === "Zzz"', 'day again']]
  },
  tough: {
    title: 'Fortune Robot', story: 'Robo answers any yes or no question, but he decides by a random number. Think of a question, bet on yes or no and see if you can read his mind.', how: 'Press Y or N to place your bet, then press space to ask. A sure answer is worth 2 coins, a maybe is worth 1. Reach 10 coins to win. At 0 the show is over.',
    backdrops: ['Theater', 'Party', 'Theater 2'], vars: { coins: 5, bet: 'yes', roll: 0, answer: '', stake: 1 }, show: ['coins', 'bet'],
    stage: { code: `
when green flag clicked
switch backdrop to [Theater]
set [coins] to 5
set [bet] to [yes]

when [y] key pressed
set [bet] to [yes]

when [n] key pressed
set [bet] to [no]` },
    sprites: [
      { name: 'Yes Sign', from: 'Button4', x: -90, y: 0, size: 60, costume: 'button4-a', code: `
when green flag clicked
forever
  if <(bet) = [yes]> then
    set size to 100 %
    set [ghost] effect to 0
  else
    set size to 55 %
    set [ghost] effect to 60
  end
end` },
      { name: 'No Sign', from: 'Button5', x: 90, y: 0, size: 60, costume: 'button5-b', code: `
when green flag clicked
forever
  if <(bet) = [no]> then
    set size to 100 %
    set [ghost] effect to 0
  else
    set size to 55 %
    set [ghost] effect to 60
  end
end` },
      { name: 'Robo', from: 'Pico', x: 0, y: -65, size: 105, costume: 'pico-a', sounds: ['Computer Beep', 'Coin', 'Oops', 'Win', 'Lose'], code: `
when green flag clicked
switch costume to [pico-a]
say [Bet with Y or N, then press space.]

when [space] key pressed
if <(backdrop name) = [Theater]> then
  say [Let me think...]
  repeat 6
    start sound [Computer Beep]
    next costume
    turn right 8 degrees
    wait 0.1 seconds
    turn left 8 degrees
    wait 0.1 seconds
  end
  set [roll] to (pick random 1 to 4)
  if <(roll) < 3> then
    set [answer] to [yes]
    if <(roll) = 1> then
      switch costume to [pico-c]
      say [Yes, for sure!]
      set [stake] to 2
    else
      switch costume to [pico-b]
      say [Maybe yes.]
      set [stake] to 1
    end
  else
    set [answer] to [no]
    if <(roll) = 3> then
      switch costume to [pico-a]
      say [Rather not.]
      set [stake] to 1
    else
      switch costume to [pico-d]
      say [No way!]
      set [stake] to 2
    end
  end
  if <(answer) = (bet)> then
    start sound [Coin]
    change [coins] by (stake)
  else
    start sound [Oops]
    change [coins] by (0 - (stake))
  end
  if <(coins) > 9> then
    wait 1.5 seconds
    switch backdrop to [Party]
    start sound [Win]
    say [You can read my mind!]
  end
  if <(coins) < 1> then
    wait 1.5 seconds
    switch backdrop to [Theater 2]
    start sound [Lose]
    say [Out of coins. Click the flag.]
  end
end` }
    ],
    steps: [
      { title: 'Place a bet', do: 'Make a variable called bet. The Y key sets it to yes and the N key sets it to no.' },
      { title: 'Light the signs', do: 'Each sign asks for ever if the bet matches. If so, it is big and bright, else small and pale.', code: 'if <(bet) = [yes]> then\n  set size to 100 %\nelse\n  set size to 55 %\nend' },
      { title: 'Roll the answer', do: 'When space is pressed, Robo wobbles and then saves a random number from 1 to 4 in roll. Save it once, because you will compare it twice.' },
      { title: 'Split the ways', do: 'The outer if else divides yes numbers from no numbers. Set answer in each part.', code: 'if <(roll) < 3> then\n  set [answer] to [yes]\nelse\n  set [answer] to [no]\nend' },
      { title: 'Split again', do: 'Put another if else into each part. Each of the four ends gets its own costume, its own words and a stake of 1 or 2.' },
      { title: 'Pay out', do: 'Compare answer and bet. If they match, add the stake to the coins, else take it away.' },
      { title: 'End the show', do: 'With 10 coins or more you win, with less than 1 you lose. Use a backdrop for each ending and let space work only on the first backdrop.' }
    ],
    hints: ['If Robo makes a yes face and says no, check in which mouth each block sits.', 'Do not put pick random into every question. Each block would roll a new number.', 'To take away the stake, change coins by 0 minus stake.'],
    play: [['is', 'v("coins") === 5 && v("bet") === "yes"', 'starts with 5 coins'], ['key', 'n'], ['wait', 0.2], ['is', 'v("bet") === "no" && Math.round(s("No Sign").size) === 100 && Math.round(s("Yes Sign").size) === 55', 'the bet lights the right sign'], ['key', 'space'], ['wait', 2], ['shot'], ['is', '({ 1: ["Yes, for sure!", "pico-c", "yes", 2], 2: ["Maybe yes.", "pico-b", "yes", 1], 3: ["Rather not.", "pico-a", "no", 1], 4: ["No way!", "pico-d", "no", 2] })[v("roll")].join() === [s("Robo").saying, s("Robo").costume, v("answer"), v("stake")].join()', 'face, words and stake fit the roll'], ['is', 'v("coins") === 5 + (v("answer") === "no" ? 1 : -1) * v("stake")', 'pays by the bet'], ['set', 'coins', 20], ['key', 'space'], ['wait', 4], ['is', 'backdrop() === "Party"', 'wins with 10 or more'], ['set', 'roll', 0], ['key', 'space'], ['wait', 2], ['is', 'v("roll") === 0', 'no play after the end'], ['flag'], ['is', 'v("coins") === 5 && backdrop() === "Theater"', 'plays again'], ['set', 'coins', -5], ['key', 'space'], ['wait', 4], ['is', 'backdrop() === "Theater 2" && s("Robo").saying.startsWith("Out of coins")', 'loses without coins']]
  },
  questions: [
    { l: 1, q: 'When does the else part run?', a: ['When the condition is false', 'When the condition is true', 'In every case', 'Only in a loop'], why: 'Else means: in all other cases.' },
    { l: 1, q: 'How many parts of one if else run each time?', a: ['Exactly one', 'Both of them', 'None or both', 'At least two'], why: 'Either the upper or the lower part runs, never both.' },
    { l: 1, q: 'What is nesting?', a: ['Putting one block inside another', 'Deleting a block', 'Running two projects', 'Hiding a sprite'], why: 'Like boxes inside boxes: one if else sits in another one.' },
    { l: 1, q: 'Which one is a clear case for if else?', a: ['A coin shows heads or tails', 'A bell rings at each click', 'A fish swims for ever', 'A score starts at 0'], why: 'There are two results, and one of them always happens.' },
    { l: 2, q: 'What is x at the end?', code: 'when green flag clicked\nset x to 30\nif <(x position) > 50> then\n  change x by 100\nelse\n  change x by -10\nend', prove: ['s("Cat").x'], a: ['20', '130', '30', '120'], why: '30 is not greater than 50, so the else part takes 10 away.' },
    { l: 2, q: 'What does the sprite say for a score of 15?', code: 'if <(score) > 20> then\n  say [Gold]\nelse\n  if <(score) > 10> then\n    say [Silver]\n  else\n    say [Bronze]\n  end\nend', a: ['Silver', 'Gold', 'Bronze', 'Silver and Bronze'], why: '15 is not above 20, so the else part asks again. 15 is above 10.' },
    { l: 2, q: 'What is y at the end?', code: 'when green flag clicked\nset y to 0\nrepeat 4\n  if <(y position) < 25> then\n    change y by 10\n  else\n    set y to 0\n  end\nend', prove: ['s("Cat").y'], a: ['0', '40', '30', '10'], why: 'y goes 10, 20, 30. In the fourth round 30 is not below 25, so it goes back to 0.' },
    { l: 2, q: 'What does the lamp do here?', code: 'forever\n  if <mouse down?> then\n    switch costume to [on]\n  end\n  switch costume to [off]\nend', a: ['It ends each round switched off', 'It is on while you press', 'It is off while you press only', 'It stays on after one click'], why: 'The last block is not in an else, so it always runs and wins.' },
    { l: 2, q: 'How many different answers can this give?', code: 'if <(roll) < 3> then\n  if <(roll) = 1> then\n    say [A]\n  else\n    say [B]\n  end\nelse\n  say [C]\nend', a: ['3', '2', '4', '1'], why: 'The upper way splits into A and B. The lower way leads to C.' },
    { l: 3, q: 'What is lamp at the end?', code: 'when green flag clicked\nset [lamp] to 0\nif <(lamp) = 0> then\n  set [lamp] to 1\nend\nif <(lamp) = 1> then\n  set [lamp] to 0\nend', prove: ['v("lamp")'], a: ['0', '1', '2', 'It keeps blinking'], why: 'The first if makes it 1, and then the second if is true too. An if else would leave it at 1.' },
    { l: 3, q: 'Which result can never be seen here?', code: 'set [roll] to (pick random 1 to 6)\nif <(roll) > 2> then\n  say [Big]\nelse\n  if <(roll) > 4> then\n    say [Huge]\n  else\n    say [Small]\n  end\nend', a: ['Huge', 'Big', 'Small', 'All three can be seen'], why: 'The inner question is asked only for 1 and 2, and those are never above 4.' },
    { l: 3, q: 'Why is this dice game unfair?', code: 'if <(pick random 1 to 3) = 1> then\n  say [Red wins]\nelse\n  if <(pick random 1 to 3) = 2> then\n    say [Blue wins]\n  else\n    say [Green wins]\n  end\nend', a: ['It rolls a second time for blue', 'Red can never win the game', 'Blue wins more often than red', 'Green can never win the game'], why: 'Blue has 1 chance in 3 of the rest only, and green gets everything else. Save one roll in a variable.' },
    { l: 3, q: 'A door should be open while the key is held by the player and closed in all other moments. Which design is best?', a: ['forever, if has key open, else close', 'if has key open, else close, only once', 'forever, if has key open', 'open, then wait 1, then close'], why: 'The loop keeps asking, and else closes the door again.' },
    { l: 3, q: 'What is n at the end?', code: 'when green flag clicked\nset [n] to 10\nrepeat 4\n  if <(n) > 6> then\n    change [n] by -3\n  else\n    change [n] by 5\n  end\nend', prove: ['v("n")'], a: ['6', '-2', '30', '9'], why: '10 becomes 7, then 4. 4 is not above 6, so it grows to 9, and then 9 becomes 6.' }
  ]
}
