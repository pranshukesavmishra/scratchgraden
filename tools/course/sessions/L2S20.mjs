export default {
  id: 'L2S20', title: 'Falling objects', concept: 'A spawner loop, falling clones, catch or miss',
  goals: ['I can build a loop that keeps making falling objects.', 'I can tell a catch from a miss and count each one once.', 'I can make the fall faster as the game goes on.'],
  hook: 'Raindrops, tennis balls, leaves: things that fall all come to the same end. Either someone catches them, or they reach the ground. How would you write that as code?',
  explain: [
    "A **spawner** is a forever loop that makes a clone, waits, and makes the next one. The wait decides how crowded the sky is. The sprite with the spawner stays hidden.",
    "Every falling clone goes to a random x at the top and then repeats **change y by** a negative number. A bigger step means a faster fall.",
    "The fall can end in two ways, so the loop gets both: **repeat until touching the catcher or y is under -160**. After the loop, one **if else** asks which one it was: catch or miss.",
    "Whatever happened, the last block is **delete this clone**. Then each object is counted one time and the stage never fills up."
  ],
  why: 'Catching games, falling block puzzles, rain and snow all use this spawner and fall pattern.',
  blocks: ['create clone of ()', 'when I start as a clone', 'change y by ()', 'repeat until <>', 'touching ()?', '<> or <>', 'delete this clone'],
  examples: [
    { title: 'The spawner', code: 'when green flag clicked\nhide\nforever\n  create clone of [myself]\n  wait 1.5 seconds\nend', note: 'One new object every one and a half seconds.' },
    { title: 'Two ways to end a fall', code: 'when I start as a clone\ngo to x: (pick random -200 to 200) y: 170\nshow\nrepeat until <<touching [Basket] ?> or <(y position) < -160>>\n  change y by -5\nend\nif <touching [Basket] ?> then\n  change [score] by 1\nelse\n  change [missed] by 1\nend\ndelete this clone', note: 'One loop, one question, one end. Nothing is counted twice.' },
    { title: 'Faster with the score', code: 'when I start as a clone\nset [speed] to ((3) + ((score) / 10))\nrepeat 60\n  change y by ((0) - (speed))\nend', note: 'With a score of 0 the speed is 3. With a score of 20 it is 5.' }
  ],
  vocab: ['Spawner: a loop that keeps making new objects.', 'Miss: an object that got to the ground.', 'Catcher: the sprite that the player moves.', 'Costume number: the place of a costume in the list, useful as a kind of item.'],
  teach: ['Drop paper balls and let one child catch. The class calls "catch" or "miss" for each. Point out that every ball gets exactly one call.', 'Build one falling clone first. Test the fall before there is a spawner.', 'Add the or test to the loop and the if else after it. Drag the catcher under a clone and then away from it.', 'Change the wait in the spawner to 0.2 and to 3. Ask what is too easy and what is unfair.', 'Show that costume numbers can mean kinds of items, and let the class plan the rule for each kind.'],
  watch: ['Misses are never counted, because the test asks for y under -200 and Scratch stops the sprite near the bottom edge before that. Test for -160.', 'A catch counts many times. The touch test is inside the loop with no delete after it.', 'The catcher starts to fall as well. The fall script was put on the wrong sprite.'],
  ask: ['What are the two ends of a fall? It is caught or it reaches the ground.', 'Which number makes the sky more crowded? A smaller wait in the spawner.', 'Why ask which end it was after the loop? So that each object is counted one time.'],
  support: 'Give the catcher with its arrow keys ready. The child builds only the falling object.',
  stretch: 'Add a slow golden object that is worth 5, but only one in ten is golden.',
  homework: 'Watch leaves or drops of water fall for two minutes. Write how you would choose the size, speed and wait to copy them.',
  easy: {
    title: 'Catch the Donuts', story: 'The donut machine on the roof has gone wild. Hold out the bowl and catch what you can. Five on the ground and the snack is over.', how: 'Left and right arrows move the bowl.',
    backdrops: ['Blue Sky'], vars: { score: 0, missed: 0 }, show: ['score', 'missed'],
    sprites: [
      { name: 'Bowl', x: 0, y: -130, size: 150, rot: "don't rotate", sounds: ['Lose'], give: 'when green flag clicked\nset [score] to 0\nset [missed] to 0\ngo to x: 0 y: -130', code: `
when green flag clicked
repeat until <(missed) > 4>
  if <key [right arrow] pressed?> then
    change x by 9
  end
  if <key [left arrow] pressed?> then
    change x by -9
  end
end
start sound [Lose]
say (join [Donuts caught: ] (score)) for 3 seconds
stop [all]` },
      { name: 'Donut', x: 0, y: 200, size: 45, visible: false, sounds: ['Chomp', 'Bonk'], code: `
when green flag clicked
hide
wait 0.5 seconds
repeat until <(missed) > 4>
  create clone of [myself]
  wait 1.2 seconds
end

when I start as a clone
go to x: (pick random -200 to 200) y: 165
show
repeat until <<touching [Bowl] ?> or <(y position) < -155>>
  change y by ((-4) - ((score) / 8))
  turn right 4 degrees
end
if <touching [Bowl] ?> then
  start sound [Chomp]
  change [score] by 1
else
  if <(missed) < 5> then
    start sound [Bonk]
    change [missed] by 1
  end
end
delete this clone` }
    ],
    steps: [
      { title: 'Move the bowl', do: 'Repeat until missed is more than 4. Inside, let the arrow keys change x.' },
      { title: 'Make the spawner', do: 'Hide the donut. Until missed is more than 4, create a clone and wait 1.2 seconds.', code: 'repeat until <(missed) > 4>\n  create clone of [myself]\n  wait 1.2 seconds\nend' },
      { title: 'Let it fall', do: 'The clone goes to a random x at the top, shows and falls until it touches the bowl or is under -155.', code: 'repeat until <<touching [Bowl] ?> or <(y position) < -155>>\n  change y by -4\nend' },
      { title: 'Catch or miss', do: 'After the loop, one if else adds to score or to missed. Then delete the clone.' },
      { title: 'Get faster', do: 'Take score divided by 8 off the fall step, so that the donuts speed up slowly.' },
      { title: 'End the game', do: 'After five misses, the bowl says the score for 3 seconds and stops everything.' }
    ],
    play: [['is', 'v("score") === 0 && !s("Donut").visible', 'clean start'], ['wait', 1], ['is', 'clones("Donut") >= 1', 'donuts are made'], ['key', 'right arrow', 0.5], ['is', 's("Bowl").x > 60', 'bowl moves'], ['put', 'Bowl', 0, -130], ['wait', 1.2], ['shot'], ['set', 'score', 0], ['set', 'missed', 0], ['wait', 6], ['is', 'v("score") + v("missed") >= 4 && v("score") + v("missed") <= 7', 'each donut is counted once'], ['is', 'clones("Donut") <= 4', 'old donuts are deleted'], ['put', 'Bowl', -235, 170], ['set', 'missed', 4], ['wait', 2.4], ['is', 'v("missed") === 5 && s("Bowl").saying.includes("caught")', 'five misses end the game'], ['wait', 4], ['is', '!running() && clones("Donut") === 0', 'everything stops'], ['flag'], ['is', 'v("score") === 0 && v("missed") === 0 && s("Bowl").x === 0', 'plays again']]
  },
  tough: {
    title: 'Recycling Plant', story: 'Old bottles rain into the plant: green, blue and purple glass. Each kind must land in a bin of its own color, or the melt is spoiled. Sort 20 bottles.', how: 'Left and right arrows move the bin. Space changes its color. Five mistakes stop the plant.',
    backdrops: ['Metro', 'Rays'], vars: { sorted: 0, mistakes: 0, level: 1, bin: 1, state: 'play' }, show: ['sorted', 'mistakes', 'level'],
    sprites: [
      { name: 'Bin', from: 'Takeout', costume: 'takeout-a', x: 0, y: -120, size: 85, rot: "don't rotate", sounds: ['Connect'], code: `
when green flag clicked
go to x: 0 y: -120
set [bin] to 1
set [color] effect to -46
forever
  if <(state) = [play]> then
    if <<key [right arrow] pressed?> and <(x position) < 205>> then
      change x by 9
    end
    if <<key [left arrow] pressed?> and <(x position) > -205>> then
      change x by -9
    end
  end
end

when [space] key pressed
if <(state) = [play]> then
  start sound [Connect]
  set [bin] to (((bin) mod 3) + 1)
  if <(bin) = 1> then
    set [color] effect to -46
  end
  if <(bin) = 2> then
    set [color] effect to 12
  end
  if <(bin) = 3> then
    set [color] effect to 50
  end
end` },
      { name: 'Bottle', from: 'Potion', x: 0, y: 200, size: 130, visible: false, sounds: ['Collect', 'Glass Breaking'], vars: { speed: 0 }, code: `
when green flag clicked
hide
wait 0.6 seconds
repeat until <not <(state) = [play]>>
  create clone of [myself]
  wait ((2.2) - ((level) * 0.3)) seconds
end

when I start as a clone
switch costume to (pick random 1 to 3)
set [speed] to ((2) + ((level) * 0.8))
go to x: (pick random -190 to 190) y: 165
show
repeat until <<touching [Bin] ?> or <<(y position) < -150> or <not <(state) = [play]>>>>
  change y by ((0) - (speed))
end
if <(state) = [play]> then
  if <<touching [Bin] ?> and <(costume number) = (bin)>> then
    start sound [Collect]
    change [sorted] by 1
    set [level] to (([floor] of ((sorted) / 5)) + 1)
  else
    start sound [Glass Breaking]
    change [mistakes] by 1
  end
end
delete this clone` },
      { name: 'Foreman', from: 'Retro Robot', x: -195, y: 20, size: 65, costume: 'Retro Robot a', sounds: ['Win', 'Lose', 'Alert'], vars: { seen: 1 }, code: `
when green flag clicked
switch backdrop to [Metro]
set [sorted] to 0
set [mistakes] to 0
set [level] to 1
set [seen] to 1
set [state] to [play]
say [Match the colors!] for 2 seconds
repeat until <<(sorted) > 19> or <(mistakes) > 4>>
  if <(level) > (seen)> then
    set [seen] to (level)
    start sound [Alert]
    say (join [Faster! Level ] (level)) for 1 seconds
  end
end
if <(sorted) > 19> then
  set [state] to [won]
  switch backdrop to [Rays]
  start sound [Win]
  say [Clean glass! Well sorted.]
else
  set [state] to [stopped]
  start sound [Lose]
  say (join [Plant stopped. Sorted: ] (sorted))
end` }
    ],
    steps: [
      { title: 'Change the bin', do: 'The variable bin goes 1, 2, 3 and back to 1. Give each number its own color effect.', code: 'set [bin] to (((bin) mod 3) + 1)' },
      { title: 'Spawn three kinds', do: 'Each clone switches to a random costume from 1 to 3. The costume number is the kind of glass.' },
      { title: 'Fall with a level', do: 'Work out speed once at the start of the clone: 2 plus level times 0.8.' },
      { title: 'Check the color', do: 'It counts as sorted only if it touches the bin and the costume number equals bin. All other ends are mistakes.', code: 'if <<touching [Bin] ?> and <(costume number) = (bin)>> then\n  change [sorted] by 1\nelse\n  change [mistakes] by 1\nend' },
      { title: 'Raise the level', do: 'Use floor of sorted divided by 5, plus 1. Bottles 0 to 4 are level 1, and 5 to 9 are level 2.' },
      { title: 'Shorten the wait', do: 'The spawner waits 2.2 seconds minus 0.3 for each level.' },
      { title: 'Stop the plant', do: 'The foreman waits for 20 sorted or 5 mistakes, changes the state and tells the result.' }
    ],
    hints: ['mod gives what is left after dividing. 3 mod 3 is 0, so plus 1 brings you back to bin 1.', 'If right bottles count as wrong, check that the costume order is green, blue, purple and the bin colors follow the same order.', 'When state is no longer play, the falling bottles must vanish without counting. Test the state before you score.'],
    play: [['is', 'v("bin") === 1 && v("sorted") === 0', 'green bin'], ['key', 'space', 0.1], ['is', 'v("bin") === 2', 'space changes the bin'], ['key', 'space', 0.1], ['key', 'space', 0.1], ['is', 'v("bin") === 1', 'back to the first color'], ['key', 'right arrow', 0.4], ['is', 's("Bin").x > 60', 'bin moves'], ['key', 'left arrow', 3], ['is', 's("Bin").x > -220', 'bin stays on the stage'], ['put', 'Bin', 40, -120], ['wait', 1], ['shot'], ['set', 'sorted', 0], ['set', 'mistakes', 0], ['wait', 5.5], ['is', 'v("sorted") + v("mistakes") >= 2 && v("sorted") + v("mistakes") <= 4', 'each bottle counts once'],
      ['set', 'mistakes', 0], ['set', 'sorted', 4], ...Array(14).fill(0).flatMap(() => [['set', 'bin', 1], ['set', 'mistakes', 0], ['put', 'Bin', 0, 110], ['wait', 0.2], ['put', 'Bin', -130, 110], ['wait', 0.2], ['put', 'Bin', 130, 110], ['wait', 0.2]]), ['is', 'v("sorted") > 4 && v("level") === Math.floor(v("sorted") / 5) + 1', 'matching bottles raise the level'],
      ['set', 'mistakes', 0], ['set', 'sorted', 20], ['wait', 1.4], ['is', 'v("state") === "won" && backdrop() === "Rays" && clones("Bottle") === 0', 'twenty sorted wins'], ['flag'], ['is', 'v("sorted") === 0 && v("level") === 1 && backdrop() === "Metro"', 'plays again'], ['set', 'mistakes', 5], ['wait', 3], ['is', 'v("state") === "stopped" && s("Foreman").saying.includes("stopped")', 'five mistakes lose']]
  },
  questions: [
    { l: 1, q: 'What does a spawner loop do?', a: ['Makes new objects again and again', 'Moves the player left and right', 'Counts the missed objects', 'Deletes all clones at once'], why: 'It creates a clone, waits and starts over.' },
    { l: 1, q: 'A donut has to drop toward the floor. Which block does it?', a: ['change y by -5', 'change y by 5', 'change x by -5', 'set y to 180'], why: 'Down means that y gets smaller.' },
    { l: 1, q: 'What should be the last block for a falling clone?', a: ['delete this clone', 'hide', 'stop all', 'create clone of myself'], why: 'A hidden clone still counts toward the limit of 300. A deleted one is gone.' },
    { l: 1, q: 'Where do falling objects usually start?', a: ['At a random x near the top', 'At x 0, y 0', 'At the bottom edge', 'On the player'], why: 'A random x makes the player move, and the top gives time to react.' },
    { l: 2, q: 'How do you make objects appear twice as often?', code: 'forever\n  create clone of [myself]\n  wait 2 seconds\nend', a: ['Wait 1 second', 'Wait 4 seconds', 'Change y by -2', 'Repeat 2 in place of forever'], why: 'Half the wait means twice as many clones in the same time.' },
    { l: 2, q: 'How many steps does this fall take?', code: 'set [y] to 160\nset [steps] to 0\nrepeat until <(y) < -160>\n  change [y] by -8\n  change [steps] by 1\nend', prove: ['v("steps")'], a: ['41', '40', '20', '320'], why: '40 steps lead to exactly -160, which is not less than -160, so one more step is needed.' },
    { l: 2, q: 'The object is caught. What is counted?', code: 'repeat until <<touching [Net] ?> or <(y position) < -160>>\n  change y by -4\nend\nif <touching [Net] ?> then\n  change [score] by 1\nelse\n  change [missed] by 1\nend', a: ['Only score', 'Only missed', 'Both score and missed', 'Neither of them'], why: 'The loop ended because of the touch, so the if part runs and else is skipped.' },
    { l: 2, q: 'What is the fall speed when score is 30?', code: 'set [score] to 30\nset [speed] to ((3) + ((score) / 10))', prove: ['v("speed")'], a: ['6', '33', '3', '3.3'], why: '30 divided by 10 is 3, and 3 + 3 is 6.' },
    { l: 2, q: 'Why does this catch score more than 1?', code: 'forever\n  change y by -4\n  if <touching [Net] ?> then\n    change [score] by 1\n  end\nend', a: ['The object keeps touching the net', 'The net is too big', 'The object falls too slowly', 'score was not set to 0'], why: 'It takes many small steps to pass through the net, and each one adds a point.' },
    { l: 3, q: 'Costume 1 is an apple, 2 is a pear and 3 is a stone. A stone must cost a point. Which check fits after a catch?', a: ['if costume number = 3, change score by -1', 'if costume number > 0, change score by -1', 'if score = 3, change score by -1', 'if costume number = 3, change score by 1'], why: 'Only the stone has costume number 3.' },
    { l: 3, q: 'Which level belongs to a score of 14?', code: 'set [score] to 14\nset [level] to (([floor] of ((score) / 5)) + 1)', prove: ['v("level")'], a: ['3', '2', '4', '2.8'], why: '14 divided by 5 is 2.8. floor makes it 2, and plus 1 is 3.' },
    { l: 3, q: 'What is kind at the end?', code: 'set [kind] to 1\nrepeat 7\n  set [kind] to (((kind) mod 4) + 1)\nend', prove: ['v("kind")'], a: ['4', '7', '1', '3'], why: 'It goes 2, 3, 4, 1, 2, 3, 4.' },
    { l: 3, q: 'Objects get faster in the middle of their fall when the level rises. You want each one to keep its speed. What do you change?', a: ['Save speed in the clone when it starts', 'Read the level inside the fall loop', 'Make the spawner wait longer', 'Set the level only at the end'], why: 'The value is worked out once and kept in a variable of that clone.' },
    { l: 3, q: 'The spawner waits 1 - score / 50 seconds. What goes wrong at a score of 60?', a: ['The wait is below 0, so clones pour out', 'The clones begin to fall upward', 'The spawner stops for ever', 'The score goes back to 0'], why: 'A negative wait acts like no wait. Keep a smallest value for the wait.' }
  ]
}
