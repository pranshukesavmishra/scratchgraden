export default {
  id: 'L2S30', title: 'Reusable tools', concept: 'Small blocks that solve one job in any project',
  goals: ['I can build a tool block that does one job well.', 'I can give a result back through a variable.', 'I can test a tool alone before I use it in a game.'],
  hook: 'A carpenter does not build a new hammer for every chair. Which blocks have you built again and again in your projects?',
  explain: [
    "A **tool** is a block that does one small job and fits into many projects. It has a clear name and inputs for everything that may change. It does not use the score, a level or the name of a sprite.",
    "Scratch blocks of your own cannot hand back a value like a round block does. So a tool that works something out saves it in a variable, such as **result**. The next block after the call reads it.",
    "**Limit** keeps a number in a range: if it is below low, use low, and if it is above high, use high. **Follow** moves a part of the way to a goal each time, so the movement starts fast and ends softly.",
    "Test a tool before you trust it. Call it with values whose answer you know: one below, one inside and one above the range. Keep good tools in the **backpack** and drag them into the next project."
  ],
  why: 'Every programmer keeps a box of small, tested tools. With them a new project does not start from zero.',
  blocks: ['define () with inputs', 'custom block with number input', 'set () to ()', 'if <> then', 'wait until <>', '() - ()', '() * ()'],
  examples: [
    { title: 'Keep in range', code: 'when green flag clicked\nlimit 340 from 0 to 100\nsay (result) for 2 seconds\n\ndefine limit (value) from (low) to (high)\nset [result] to (value)\nif <(result) < (low)> then\n  set [result] to (low)\nend\nif <(result) > (high)> then\n  set [result] to (high)\nend', note: 'It says 100. Numbers inside the range stay as they are.' },
    { title: 'Follow softly', code: 'when green flag clicked\nforever\n  follow (mouse x) (mouse y) part 0.1\nend\n\ndefine follow (gx) (gy) part (part)\nchange x by (((gx) - (x position)) * (part))\nchange y by (((gy) - (y position)) * (part))', note: 'Each time the sprite goes one tenth of the way that is left.' },
    { title: 'Wait for any key you name', code: 'when green flag clicked\nsay [Press space]\nwait for key [space]\nsay [Go!] for 1 seconds\n\ndefine wait for key (name)\nwait until <key (name) pressed?>\nwait until <not <key (name) pressed?>>', note: 'The second wait makes sure that the key is let go. One press then counts once.' }
  ],
  vocab: ['Tool block: a small block that is useful in many projects.', 'Result: the value a tool works out and saves for you.', 'Blend: to move a part of the way from one value to another.', 'Backpack: the place in the online Scratch editor for code you want to use again.'],
  teach: ['Collect jobs that came up in many projects: limits, timers, counting up, shaking. Vote for the three best tools.', 'Build limit and test it with 5, 50 and 500 for the range 10 to 100. Say the answer before each test.', 'Walk to the wall by always going half of the way that is left. That is follow with a part of 0.5.', 'Let each pair build one tool and write a card for it: name, inputs, result, one test.', 'Swap tools. A tool is good if the other pair can use it without asking.'],
  watch: ['The tool uses a variable of one game, such as lives, and breaks in the next project. Give it an input in its place.', 'Two scripts call the same tool and read result too late. Copy the result right after the call.', 'The shake leaves the sprite in another place. The steps of a shake must add up to zero.'],
  ask: ['How does a tool give back an answer? It saves it in a variable.', 'Which three values test limit well? One below, one inside and one above the range.', 'Why use inputs and not fixed numbers? The tool then fits other projects.'],
  support: 'Give the define line of the tool and a table with three tests. The child writes the inside until all tests are right.',
  stretch: 'Build a tool that says a number with a unit and handles one and many, such as 1 star and 2 stars.',
  homework: 'Look through three of your projects. Which part could be a tool? Write its name, its inputs and one test.',
  easy: {
    title: 'Counter Tool', story: 'Gobo runs a coin machine. Numbers should not jump. They should tick up and down, and one tool does it for every button.', how: 'Click the donut for 10 coins or the star for 25. Click the gift to spend 30.',
    backdrops: ['Boardwalk'], vars: { coins: 0, gifts: 0, busy: 'no' }, show: ['coins', 'gifts'],
    sprites: [
      { name: 'Gobo', x: -140, y: -75, size: 110, sounds: ['Coin', 'Tada', 'Bonk'], give: 'when green flag clicked\nset [coins] to 0\nset [gifts] to 0\nset [busy] to [no]\nsay [Fill the machine!]', code: `
when I receive [donut]
count 10 times by 1 wait 0.05

when I receive [star]
count 25 times by 1 wait 0.02

when I receive [gift]
if <(coins) < 30> then
  start sound [Bonk]
  say (join (join [You need ] ((30) - (coins))) [ more.]) for 1 seconds
else
  count 30 times by -1 wait 0.02
  change [gifts] by 1
  start sound [Tada]
  say [One gift for you!] for 1 seconds
end

define count (times) times by (step) wait (pause)
if <(busy) = [no]> then
  set [busy] to [yes]
  repeat (times)
    change [coins] by (step)
    start sound [Coin]
    say (coins)
    wait (pause) seconds
  end
  set [busy] to [no]
end` },
      ...[['Donut', 'Donut', 20, 60, 'donut'], ['Star', 'Star', 110, 130, 'star'], ['Gift', 'Gift', 190, 90, 'gift']].map(([name, from, x, size, msg]) => ({ name, from, x, y: -100, size, code: `
when this sprite clicked
if <(busy) = [no]> then
  broadcast [${msg}]
end` }))
    ],
    steps: [
      { title: 'Send the clicks', do: 'Donut, star and gift broadcast their own message, but only when the machine is not busy.' },
      { title: 'Define the counter', do: 'Make a block with three inputs: how many times, the step and the pause.', code: 'define count (times) times by (step) wait (pause)\nrepeat (times)\n  change [coins] by (step)\n  wait (pause) seconds\nend' },
      { title: 'Say each number', do: 'Inside the loop, play a sound and say coins. Set busy to yes before the loop and to no after it.' },
      { title: 'Use it three times', do: 'Donut counts 10 times by 1. Star counts 25 times with a shorter pause. The gift counts 30 times by -1.' },
      { title: 'Check the price', do: 'If there are not enough coins for a gift, say how many are missing.' }
    ],
    play: [['is', 'v("coins") === 0', 'empty'], ['click', 'Donut'], ['wait', 0.2], ['is', 'v("coins") > 0 && v("coins") < 10', 'ticks up, no jump'], ['wait', 1.2], ['is', 'v("coins") === 10', 'ten coins'], ['click', 'Gift'], ['is', 's("Gobo").saying === "You need 20 more."', 'too few coins'], ['wait', 1.1], ['click', 'Star'], ['wait', 0.6], ['shot'], ['click', 'Donut'], ['wait', 2], ['is', 'v("coins") === 35', 'clicks while busy are ignored'], ['click', 'Gift'], ['wait', 2.6], ['is', 'v("coins") === 5 && v("gifts") === 1', 'the same tool counts down'], ['flag'], ['is', 'v("coins") === 0 && v("gifts") === 0', 'resets']]
  },
  tough: {
    title: 'Tool Belt', story: 'Dot the space dog floats after your mouse and collects crystals. Four tools do the hard work: limit, follow, shake and wait for key. Test them first, then fly.', how: 'Press t to test the tools and space to start. Move the mouse to fly. Collect 10 crystals and keep away from the rocks. You have 3 hearts.',
    backdrops: ['Nebula', 'Space City 2'], vars: { crystals: 0, hearts: 3, result: 0, passed: 0, 'goal x': 0, 'goal y': 0, state: 'ready' }, show: ['crystals', 'hearts'],
    sprites: [
      { name: 'Dot', x: 0, y: -20, size: 50, rot: 'left-right', sounds: ['Win', 'Lose', 'Bonk', 'Collect'], code: `
when green flag clicked
switch backdrop to [Nebula]
clear graphic effects
go to x: 0 y: -20
set [state] to [ready]
set [crystals] to 0
set [hearts] to 3
say [Press t to test, space to fly]
wait for key [space]
say []
set [state] to [play]
repeat until <not <(state) = [play]>>
  limit (mouse x) from -200 to 200
  set [goal x] to (result)
  limit (mouse y) from -140 to 130
  set [goal y] to (result)
  follow (goal x) (goal y) part 0.12
  if <(crystals) > 9> then
    set [state] to [won]
  end
end
if <(state) = [won]> then
  switch backdrop to [Space City 2]
  start sound [Win]
  say [Ten crystals! Good dog.]
else
  start sound [Lose]
  say (join [Crystals: ] (crystals))
end

when green flag clicked
wait 0.1 seconds
forever
  if <<(state) = [play]> and <touching [Rock] ?>> then
    start sound [Bonk]
    change [hearts] by -1
    if <(hearts) < 1> then
      set [state] to [lost]
    end
    shake by 12
    set [ghost] effect to 50
    wait 1 seconds
    set [ghost] effect to 0
  end
end

when [t] key pressed
if <(state) = [ready]> then
  set [passed] to 0
  limit 500 from -200 to 200
  expect 200
  limit -500 from -200 to 200
  expect -200
  limit 7 from -200 to 200
  expect 7
  shake by 20
  set [result] to (x position)
  expect 0
  follow 100 -20 part 0.5
  set [result] to (x position)
  expect 50
  go to x: 0 y: -20
  say (join (passed) [ of 5 tests passed])
end

define limit (value) from (low) to (high)
set [result] to (value)
if <(result) < (low)> then
  set [result] to (low)
end
if <(result) > (high)> then
  set [result] to (high)
end

define follow (gx) (gy) part (part)
if <(gx) < (x position)> then
  point in direction -90
else
  point in direction 90
end
change x by (((gx) - (x position)) * (part))
change y by (((gy) - (y position)) * (part))

define shake by (power)
repeat 4
  change x by (power)
  wait 0.03 seconds
  change x by ((power) * -2)
  wait 0.03 seconds
  change x by (power)
end

define wait for key (name)
wait until <key (name) pressed?>
wait until <not <key (name) pressed?>>

define expect (number)
if <(result) = (number)> then
  change [passed] by 1
end` },
      { name: 'Crystal', x: 120, y: 80, size: 170, visible: false, sounds: ['collect'], code: `
when green flag clicked
hide
wait until <(state) = [play]>
go to x: 120 y: 80
show
repeat until <not <(state) = [play]>>
  if <touching [Dot] ?> then
    start sound [collect]
    change [crystals] by 1
    next costume
    go to x: (pick random -190 to 190) y: (pick random -130 to 120)
  end
  turn right 3 degrees
end
hide` },
      { name: 'Rock', from: 'Rocks', x: 260, y: 0, size: 38, visible: false, code: `
when green flag clicked
hide
wait until <(state) = [play]>
repeat until <not <(state) = [play]>>
  create clone of [myself]
  wait ((1.6) - ((crystals) * 0.08)) seconds
end

when I start as a clone
set size to (pick random 28 to 50) %
go to x: 235 y: (pick random -140 to 140)
show
repeat until <<(x position) < -225> or <not <(state) = [play]>>>
  change x by ((-3) - ((crystals) * 0.3))
  turn left 4 degrees
end
delete this clone` }
    ],
    steps: [
      { title: 'Build limit', do: 'Three inputs: value, low and high. Save the answer in result.', code: 'define limit (value) from (low) to (high)\nset [result] to (value)\nif <(result) < (low)> then\n  set [result] to (low)\nend' },
      { title: 'Build follow', do: 'Change x and y by a part of the distance that is left. A bigger part means a quicker dog.', code: 'define follow (gx) (gy) part (part)\nchange x by (((gx) - (x position)) * (part))\nchange y by (((gy) - (y position)) * (part))' },
      { title: 'Build shake and wait for key', do: 'A shake goes right, twice as far left and right again, so it ends where it began. The key tool waits for the press and for letting go.' },
      { title: 'Test with t', do: 'Call each tool with values whose answer you know. A small block called expect compares result with the right number and counts passed.', code: 'limit 500 from -200 to 200\nexpect 200\n\ndefine expect (number)\nif <(result) = (number)> then\n  change [passed] by 1\nend\n\ndefine limit (value) from (low) to (high)\nset [result] to (high)' },
      { title: 'Fly with tools', do: 'In the main loop, limit mouse x and mouse y, save each result in a goal, and follow the goals.' },
      { title: 'Add crystals and rocks', do: 'The crystal jumps to a new place when it is taken. Rocks are clones that get quicker with each crystal.' },
      { title: 'Feel the hit', do: 'A hit costs a heart, calls shake by 12 and makes Dot safe for one second.' }
    ],
    hints: ['limit has only one result. Copy it to goal x before you call limit again for y.', 'If a test fails, say result right after the call and compare it with the number you expect.', 'If Dot jumps to the mouse at once, part is 1. If Dot never moves, part is 0. Try 0.1 to 0.2.'],
    play: [['is', 'v("state") === "ready" && !s("Crystal").visible', 'waits for space'], ['key', 't', 0.1], ['wait', 1.2], ['is', 'v("passed") === 5 && s("Dot").saying === "5 of 5 tests passed"', 'all tools pass their tests'], ['is', 's("Dot").x === 0', 'the tests tidy up'], ['key', 'space', 0.1], ['wait', 0.2], ['is', 'v("state") === "play" && s("Crystal").visible', 'space starts'], ['mouse', 239, 0, false], ['wait', 0.2], ['is', 's("Dot").x > 40 && s("Dot").x < 190', 'follow is soft'], ['wait', 2], ['is', 's("Dot").x > 195 && s("Dot").x < 201', 'limit keeps Dot in range'], ['set', 'hearts', 3], ['mouse', -120, 40, false], ['put', 'Crystal', 60, 90], ['wait', 1.7], ['shot'], ['mouse', 60, 90, false], ['put', 'Crystal', 60, 90], ['wait', 1], ['is', 'v("crystals") >= 1 && v("crystals") <= 3', 'collects crystals'], ['set', 'hearts', 3], ['set', 'crystals', 10], ['wait', 0.2], ['is', 'v("state") === "won" && backdrop() === "Space City 2" && clones("Rock") === 0', 'ten crystals win'], ['flag'], ['is', 'v("state") === "ready" && v("crystals") === 0 && v("hearts") === 3 && backdrop() === "Nebula"', 'resets'], ['mouse', 0, -20, false], ['key', 'space', 0.1], ['wait', 0.2], ['set', 'hearts', 1], ['wait', 60], ['is', 'v("state") === "lost" && v("hearts") === 0', 'rocks take hearts'], ['is', 's("Dot").saying.startsWith("Crystals:") && !s("Crystal").visible', 'losing ends the flight']]
  },
  questions: [
    { l: 1, q: 'What makes a block a good tool?', a: ['It does one job and fits many projects', 'It uses as many blocks as possible', 'It works only in one game', 'It has no name'], why: 'Small, clear tools can be used again and again.' },
    { l: 1, q: 'How can your own block give back a value?', a: ['It saves the value in a variable', 'It says the value and stops', 'It turns into a round block', 'It changes its name'], why: 'The script reads the variable right after the call.' },
    { l: 1, q: 'What does a limit tool do?', a: ['Keeps a number between low and high', 'Stops the project after a time', 'Counts how often a key is pressed', 'Makes all numbers smaller'], why: 'Numbers outside of the range are set to the nearest end.' },
    { l: 1, q: 'Where can you keep blocks for your next project in the online editor?', a: ['In the backpack', 'In the costume list', 'On the Stage', 'In the timer'], why: 'You drag scripts into the backpack and out again in another project.' },
    { l: 2, q: 'What is result?', code: 'when green flag clicked\nlimit -8 from 0 to 50\n\ndefine limit (value) from (low) to (high)\nset [result] to (value)\nif <(result) < (low)> then\n  set [result] to (low)\nend\nif <(result) > (high)> then\n  set [result] to (high)\nend', prove: ['v("result")'], a: ['0', '-8', '50', '8'], why: '-8 is below the range, so it becomes the low end.' },
    { l: 2, q: 'Where is the sprite after one call?', code: 'when green flag clicked\nset x to 0\nnear 80 0.25\n\ndefine near (goal) (part)\nchange x by (((goal) - (x position)) * (part))', prove: ['s("Cat").x'], a: ['20', '80', '25', '60'], why: 'The way that is left is 80, and a quarter of it is 20.' },
    { l: 2, q: 'Which test is missing for limit with the range 10 to 20? Tested so far: 5 and 15.', a: ['A number above 20', 'A number below 5', 'The number 15 again', 'A word'], why: 'Test below, inside and above. The upper end has not been tried.' },
    { l: 2, q: 'Why does this tool fail in another project?', code: 'when green flag clicked\ngive bonus\n\ndefine give bonus\nchange [dragon points] by 5\nsay [The dragon is proud!] for 1 seconds', a: ['It is made for one game only', 'It has a say block inside', 'It is too short for a tool', 'A bonus must be above 10'], why: 'The variable and the text belong to the dragon game. Inputs would make it general.' },
    { l: 2, q: 'What is x after the shake?', code: 'when green flag clicked\nset x to 10\nrattle 6\n\ndefine rattle (power)\nrepeat 5\n  change x by (power)\n  change x by ((power) * -2)\n  change x by (power)\nend', prove: ['s("Cat").x'], a: ['10', '40', '-20', '16'], why: 'Each round adds 6, takes 12 and adds 6, which is 0 in all.' },
    { l: 3, q: 'What is sum at the end?', code: 'when green flag clicked\nset [sum] to 0\ncap 30 at 10\nchange [sum] by (result)\ncap 4 at 10\nchange [sum] by (result)\n\ndefine cap (value) at (high)\nset [result] to (value)\nif <(result) > (high)> then\n  set [result] to (high)\nend', prove: ['v("sum")'], a: ['14', '34', '20', '10'], why: '30 is cut to 10, and 4 stays 4.' },
    { l: 3, q: 'x should become 50 and y should become 20, but both become 20. Why?', code: 'when green flag clicked\nlimit 90 from 0 to 50\nlimit 20 from 0 to 50\nset x to (result)\nset y to (result)\n\ndefine limit (value) from (low) to (high)\nset [result] to (value)\nif <(result) > (high)> then\n  set [result] to (high)\nend', a: ['The second call overwrites result', 'limit can be called only once', '90 is not in the range', 'x and y are the same number'], why: 'Use or copy the result of the first call before you make the second one.' },
    { l: 3, q: 'A sprite is 160 steps from its goal and always goes half of the way that is left. How far is it after 4 calls?', code: 'when green flag clicked\nset [left] to 160\nrepeat 4\n  halve\nend\n\ndefine halve\nset [left] to ((left) - ((left) * 0.5))', prove: ['v("left")'], a: ['10', '0', '40', '20'], why: '80, 40, 20, 10. The steps get smaller and smaller, so the end is soft.' },
    { l: 3, q: 'Which tool would help in the largest number of projects?', a: ['count from (a) to (b)', 'open the red castle door', 'level 3 boss dance', 'say hello to Dot'], why: 'It has inputs and no link to one story, so it fits almost everywhere.' },
    { l: 3, q: 'low and high were swapped by mistake. What is result?', code: 'when green flag clicked\nlimit 30 from 100 to 0\n\ndefine limit (value) from (low) to (high)\nset [result] to (value)\nif <(result) < (low)> then\n  set [result] to (low)\nend\nif <(result) > (high)> then\n  set [result] to (high)\nend', prove: ['v("result")'], a: ['0', '30', '100', '130'], why: '30 is under 100, so it becomes 100. Then 100 is over 0, so it becomes 0.' }
  ]
}
