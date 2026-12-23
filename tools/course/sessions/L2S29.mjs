export default {
  id: 'L2S29', title: 'Blocks with inputs', concept: 'Number, text and yes or no inputs for your own blocks',
  goals: ['I can add an input to a block and use it in the definition.', 'I can choose between number, text and yes or no inputs.', 'I can call one block with different values to get different results.'],
  hook: 'At a juice bar you do not press a different machine for small, medium and large. You tell one machine the size. How could a block take an order like that?',
  explain: [
    "An **input** is a gap in your own block. **jump (height)** can jump 20 or 200. When you call it, you put a value in the gap, and the definition uses that value.",
    "Inside the definition, the input is a round block with its name. Drag it out of the define hat to where the number belongs. If you type a fixed number there, the input has no effect.",
    "There are two kinds. A **number or text** input is a round or oval gap. A **boolean** input has pointed ends and takes a yes or no block, so it fits in an **if**.",
    "An input lives only inside its definition. Other scripts and clones cannot see it. If a clone needs the value, copy it into a variable for this sprite only before you create the clone."
  ],
  why: 'Most Scratch blocks have inputs: move (10), say [Hello], wait (1). With inputs your own blocks are just as useful.',
  blocks: ['define () with inputs', 'custom block with number input', 'if <> then', 'repeat ()', '() / ()', 'create clone of ()'],
  examples: [
    { title: 'A number input', code: 'when green flag clicked\nslide 30\nslide 90\nslide -120\n\ndefine slide (far)\nrepeat 10\n  change x by ((far) / 10)\nend', note: 'One block, three different slides. The last one goes back to the start.' },
    { title: 'A text input', code: 'when green flag clicked\ngreet [Asha]\ngreet [Tom]\n\ndefine greet (name)\nsay (join [Nice to see you, ] (name)) for 2 seconds', note: 'The text in the call takes the place of name.' },
    { title: 'A yes or no input', code: 'when green flag clicked\nstep up <key [space] pressed?>\n\ndefine step up <twice>\nchange y by 20\nif <twice> then\n  change y by 20\nend', note: 'If space is held at that moment, the step is double.' }
  ],
  vocab: ['Input: a value that you give to a block when you call it.', 'Parameter: the name of the input inside the definition.', 'Boolean input: an input that is only true or false.', 'Call: using the block with values filled in.'],
  teach: ['Play "robot, walk (number)". Children call it with different numbers. Then try "robot, walk" and ask what is missing.', 'Make jump without an input, then copy it for a second height. Show how one input replaces the copies.', 'Drag height from the hat into the loop. Then type a number there on purpose and find out why all jumps are the same.', 'Add a text input for a shout and compare both kinds of gaps.', 'For the fireworks, write the inputs on a card first: where, how high, which color, loud or not.'],
  watch: ['The input is in the hat but not used inside. Every call does the same thing. Drag the round block into the definition.', 'The order of the values is mixed up, so 200 becomes the color. Put a word before each gap in the name of the block.', 'A clone uses the input and nothing shows. The input is gone by then. Save it in a variable of the sprite first.'],
  ask: ['What is the difference between an input and a variable? An input exists only inside its definition, for one call.', 'Which input fits into an if? The boolean one, with pointed ends.', 'Why divide the height by 10 in a loop of 10? So that the ten small steps add up to the height.'],
  support: 'Start with one number input and three calls on keys 1, 2 and 3. Add the text later.',
  stretch: 'Give jump one more input for the number of steps in the air, so that a jump can be slow or fast.',
  homework: 'Write the definition of a block called make sandwich with three inputs: bread, filling and toasted yes or no. Then write two calls.',
  easy: {
    title: 'Jump (height)', story: 'Gus the grasshopper wants three snacks that hang at three heights. One jump block with a height reaches them all.', how: 'Press 1, 2 or 3 for a low, middle or high jump.',
    backdrops: ['Forest'], vars: { snacks: 0 }, show: ['snacks'],
    sprites: [
      { name: 'Gus', from: 'Grasshopper', x: 0, y: -115, size: 55, costume: 'Grasshopper-a', sounds: ['Jump'], vars: { busy: 'no' }, give: 'when green flag clicked\nset [snacks] to 0\nset [busy] to [no]\ngo to x: 0 y: -115\nswitch costume to [Grasshopper-a]\nsay []', code: `
when [1] key pressed
jump 60 and shout [Hop!]

when [2] key pressed
jump 130 and shout [Hoppity!]

when [3] key pressed
jump 220 and shout [To the sky!]

define jump (height) and shout (word)
if <(busy) = [no]> then
  set [busy] to [yes]
  start sound [Jump]
  say (word)
  switch costume to [Grasshopper-c]
  repeat 10
    change y by ((height) / 10)
  end
  repeat 10
    change y by ((height) / -10)
  end
  switch costume to [Grasshopper-a]
  say []
  set [busy] to [no]
end` },
      ...[['Apple', 'Apple', -5, 60], ['Berry', 'Strawberry', 70, 55], ['Orange', 'Orange', 155, 90]].map(([name, from, y, size], i) => ({ name, from, x: [45, 50, 60][i], y, size, sounds: ['Collect'], code: `
when green flag clicked
show
wait until <touching [Gus] ?>
start sound [Collect]
change [snacks] by 1
hide` }))
    ],
    steps: [
      { title: 'Make the block', do: 'In My Blocks, make jump, add a number input called height and a text input called word.' },
      { title: 'Use the height', do: 'Go up in 10 small steps of height divided by 10. Come down in the same way with a minus.', code: 'define jump (height)\nrepeat 10\n  change y by ((height) / 10)\nend\nrepeat 10\n  change y by ((height) / -10)\nend' },
      { title: 'Use the word', do: 'Say word at the start of the jump and clear the bubble at the end.' },
      { title: 'Call it three times', do: 'Keys 1, 2 and 3 call the same block with 60, 130 and 220.' },
      { title: 'Block double jumps', do: 'Set busy to yes during a jump, and jump only when busy is no.' },
      { title: 'Hang up the snacks', do: 'Each snack waits until Gus touches it, adds 1 and hides.' }
    ],
    play: [['is', 'v("snacks") === 0 && s("Gus").y === -115', 'on the ground'], ['key', '1', 0.1], ['wait', 0.15], ['is', 's("Gus").y > -90 && s("Gus").y <= -54 && s("Gus").saying === "Hop!"', 'low jump'], ['wait', 1], ['is', 's("Gus").y === -115 && !s("Berry").visible === false', 'lands where it started, the berry still hangs'], ['key', '2', 0.1], ['wait', 1], ['is', 'v("snacks") === 2 && s("Orange").visible', 'the middle jump gets the second snack'], ['key', '3', 0.1], ['wait', 0.12], ['shot'], ['key', '3', 0.1], ['wait', 1], ['is', 'v("snacks") === 3 && s("Gus").y === -115', 'high jump, and no double jump'], ['flag'], ['is', 'v("snacks") === 0 && s("Apple").visible', 'plays again']]
  },
  tough: {
    title: 'Firework Lab', story: 'The mayor orders rockets: on the left or the right, loud or quiet. One launch block with four inputs does them all. After five good ones, the grand show begins.', how: 'Click the sky to launch a rocket there. Hold space while you click to make it loud. Three wrong rockets end the test.',
    backdrops: ['Night City'], vars: { good: 0, wrong: 0, side: 'left', noise: 'loud', state: 'test', 'last x': 0, 'last loud': 'no', order: '' }, show: ['good', 'wrong'],
    sprites: [
      { name: 'Firework', from: 'Ball', costume: 'ball-a', x: 0, y: -200, size: 30, visible: false, sounds: ['Zoop', 'Pop', 'Boom Cloud'], vars: { kind: 'rocket', top: 0, tint: 0, bang: 'no', angle: 0 }, code: `
when green flag clicked
hide
clear graphic effects
forever
  if <<mouse down?> and <(state) = [test]>> then
    launch (mouse x) (mouse y) (pick random 0 to 199) <key [space] pressed?>
    set [last x] to (mouse x)
    if <key [space] pressed?> then
      set [last loud] to [loud]
    else
      set [last loud] to [quiet]
    end
    broadcast [launched]
    wait until <not <mouse down?>>
    wait 0.3 seconds
  end
end

when I receive [show]
if <(kind) = [rocket]> then
  grand show
end

define launch (x) (height) (color) <loud>
set [kind] to [rocket]
set [top] to (height)
set [tint] to (color)
if <loud> then
  set [bang] to [yes]
else
  set [bang] to [no]
end
go to x: (x) y: -170
create clone of [myself]

define grand show
set [angle] to -200
repeat 9
  launch (angle) 60 ((angle) + 200) <(angle) = 0>
  change [angle] by 50
  wait 0.25 seconds
end
wait 1 seconds
repeat 3
  launch -120 (pick random 20 to 80) 20 <1 = 2>
  launch 0 130 120 <1 = 1>
  launch 120 (pick random 20 to 80) 20 <1 = 2>
  wait 0.8 seconds
end

define burst :: fast
set [kind] to [spark]
repeat 12
  change [angle] by 30
  create clone of [myself]
  if <(bang) = [yes]> then
    change [angle] by 15
    set size to 48 %
    create clone of [myself]
    change [angle] by -15
    set size to 30 %
  end
end

when I start as a clone
set [color] effect to (tint)
show
if <(kind) = [rocket]> then
  start sound [Zoop]
  set size to 30 %
  glide 0.7 secs to x: (x position) y: (top)
  if <(bang) = [yes]> then
    start sound [Boom Cloud]
  else
    start sound [Pop]
  end
  burst
else
  point in direction (angle)
  repeat 28
    move 4 steps
    change y by -1
    change [ghost] effect by 3.5
  end
end
delete this clone` },
      { name: 'Mayor', from: 'Owl', x: -185, y: -120, size: 85, sounds: ['Tada', 'Oops', 'Cheer'], code: `
when green flag clicked
set [good] to 0
set [wrong] to 0
set [state] to [test]
new order

when I receive [launched]
if <<<<(side) = [left]> and <(last x) < 0>> or <<(side) = [right]> and <(last x) > 0>>> and <(last loud) = (noise)>> then
  start sound [Tada]
  change [good] by 1
  if <(good) = 5> then
    set [state] to [show]
    say [Perfect! Start the grand show!]
    wait 1.5 seconds
    broadcast [show]
    start sound [Cheer]
  else
    new order
  end
else
  start sound [Oops]
  change [wrong] by 1
  if <(wrong) = 3> then
    set [state] to [over]
    say [Back to the lab. Click the flag.]
  end
end

define new order
if <(pick random 1 to 2) = 1> then
  set [side] to [left]
else
  set [side] to [right]
end
if <(pick random 1 to 2) = 1> then
  set [noise] to [loud]
else
  set [noise] to [quiet]
end
say (join (join (join [One ] (noise)) [ rocket on the ]) (side))` }
    ],
    steps: [
      { title: 'Plan the inputs', do: 'One rocket needs four facts: x, height, color and loud. The first three are numbers and the last one is yes or no.' },
      { title: 'Define launch', do: 'Copy the inputs into variables for this sprite only, go to the start place and create a clone. The clone takes the values with it.', code: 'define launch (x) (height) (color) <loud>\nset [top] to (height)\nset [tint] to (color)\ngo to x: (x) y: -170\ncreate clone of [myself]' },
      { title: 'Fly up', do: 'A clone of kind rocket glides to its top and then calls burst.' },
      { title: 'Burst into sparks', do: 'burst makes 12 clones of kind spark, each with another angle. A loud one makes 24. Run it without screen refresh, so all sparks start together.' },
      { title: 'Launch with the mouse', do: 'When the mouse is down, call launch with mouse x, mouse y, a random color and the test for the space key.', code: 'launch (mouse x) (mouse y) (pick random 0 to 199) <key [space] pressed?>\n\ndefine launch (x) (height) (color) <loud>\ngo to x: (x) y: -170' },
      { title: 'Take orders', do: 'The mayor picks a side and a noise. After each launch, compare both with what was fired. Count good and wrong.' },
      { title: 'Compose the show', do: 'grand show is made only of calls. Put sums into the inputs, so a loop sweeps across the sky.' }
    ],
    hints: ['If all rockets have the same height, the clone reads a number that you typed in, not the variable top.', 'If sparks make more sparks, check kind. Only a rocket may call burst.', 'For a yes that is always true, put 1 = 1 in the pointed gap. For no, use 1 = 2.'],
    play: [['is', 'v("state") === "test" && s("Mayor").saying.startsWith("One ")', 'the first order'], ['set', 'side', 'right'], ['set', 'noise', 'quiet'], ['mouse', 100, 60, true], ['mouse', 100, 60, false], ['is', 'v("good") === 1 && clones("Firework") === 1', 'one click, one rocket'], ['is', 'Math.abs(all("Firework")[0].x - 100) < 1', 'at the x of the input'], ['wait', 0.65], ['is', 'clones("Firework") === 12', 'a quiet rocket has 12 sparks'], ['wait', 1.5], ['is', 'clones("Firework") === 0', 'sparks are cleaned up'], ['set', 'side', 'left'], ['set', 'noise', 'loud'], ['down', 'space'], ['mouse', -80, 70, true], ['mouse', -80, 70, false], ['up', 'space'], ['is', 'v("good") === 2', 'a loud one on the left'], ['wait', 0.95], ['is', 'clones("Firework") === 24', 'a loud rocket has 24 sparks'], ['wait', 1], ['set', 'side', 'left'], ['set', 'noise', 'loud'], ['mouse', 90, 0, true], ['mouse', 90, 0, false], ['is', 'v("wrong") === 1 && v("good") === 2', 'wrong rocket'], ['wait', 1], ['set', 'good', 4], ['set', 'side', 'right'], ['set', 'noise', 'quiet'], ['mouse', 90, 0, true], ['mouse', 90, 0, false], ['is', 'v("state") === "show"', 'five good rockets'], ['wait', 3.6], ['shot'], ['is', 'clones("Firework") > 12 && clones("Firework") < 200', 'the grand show runs'], ['wait', 9], ['is', 'clones("Firework") === 0', 'the show ends'], ['flag'], ['is', 'v("good") === 0 && v("wrong") === 0 && v("state") === "test"', 'plays again'], ['set', 'wrong', 2], ['set', 'side', 'left'], ['mouse', 90, 0, true], ['mouse', 90, 0, false], ['is', 'v("state") === "over" && s("Mayor").saying.includes("lab")', 'three wrong ones end the test']]
  },
  questions: [
    { l: 1, q: 'What is an input of a block?', a: ['A value you give it when you call it', 'The sound it plays', 'The sprite that owns it', 'The last block in it'], why: 'The definition uses the value under the name of the input.' },
    { l: 1, q: 'Which input fits into the pointed gap of an if?', a: ['A boolean input', 'A number input', 'A text input', 'Any input'], why: 'if needs true or false, and only a boolean input gives that.' },
    { l: 1, q: 'Where can you use the round block of an input?', a: ['Only inside its definition', 'In every sprite', 'In every script of the sprite', 'Only on the Stage'], why: 'Outside of the definition the input does not exist.' },
    { l: 1, q: 'Which call fits define wave (times) with (word)?', a: ['wave 3 with [Hi]', 'wave [Hi]', 'wave with 3', 'times 3 word [Hi]'], why: 'Both gaps are filled, in the same order as in the definition.' },
    { l: 2, q: 'Where is the sprite at the end?', code: 'when green flag clicked\nset x to 0\nslide 40\nslide 15\n\ndefine slide (far)\nchange x by (far)\nchange x by (far)', prove: ['s("Cat").x'], a: ['110', '55', '80', '30'], why: 'Each call moves two times: 80 and then 30.' },
    { l: 2, q: 'Why are both jumps the same?', code: 'when green flag clicked\nleap 50\nleap 150\n\ndefine leap (height)\nchange y by 80\nwait 0.5 seconds\nchange y by -80', a: ['The input height is never used', 'A block can be called only once', '150 is too high for the stage', 'The wait resets the height'], why: 'The definition has a fixed 80. Put height in its place.' },
    { l: 2, q: 'What is text at the end?', code: 'when green flag clicked\nset [text] to []\nstick [sun] [flower]\n\ndefine stick (a) (b)\nset [text] to (join (b) (a))', prove: ['v("text")'], a: ['flowersun', 'sunflower', 'ab', 'ba'], why: 'a is sun and b is flower, and the join has b first.' },
    { l: 2, q: 'How many points are given?', code: 'when green flag clicked\nset [points] to 0\nreward 5 <1 = 1>\nreward 5 <1 = 2>\n\ndefine reward (n) <double>\nchange [points] by (n)\nif <double> then\n  change [points] by (n)\nend', prove: ['v("points")'], a: ['15', '10', '20', '5'], why: '1 = 1 is true, so the first call gives 10. The second one gives 5.' },
    { l: 2, q: 'Which block replaces march 5, march 10 and march 20 best?', a: ['march (steps)', 'march all', 'march 35', 'three blocks with other names'], why: 'Only the number is different, so it becomes the input.' },
    { l: 3, q: 'What is n at the end?', code: 'when green flag clicked\nset [n] to 2\ngrow (n)\ngrow (n)\n\ndefine grow (by)\nchange [n] by (by)\nchange [n] by (by)', prove: ['v("n")'], a: ['18', '6', '10', '8'], why: 'The input keeps the value from the call. First 2 + 2 + 2 is 6, then 6 + 6 + 6 is 18.' },
    { l: 3, q: 'A clone should fly as high as the input says. What is the right way?', a: ['Save the input in a sprite variable, then create the clone', 'Use the input under when I start as a clone', 'Create the clone and then save the input', 'Give the clone a costume with that name'], why: 'The clone copies the variables of the sprite. The input itself stays in the definition.' },
    { l: 3, q: 'How high is the sprite after both calls?', code: 'when green flag clicked\nset y to 0\nclimb 4 10\nclimb 10 4\n\ndefine climb (steps) (size)\nrepeat (steps)\n  change y by (size)\nend\nchange y by (steps)', prove: ['s("Cat").y'], a: ['94', '80', '90', '14'], why: '4 times 10 plus 4 is 44, and 10 times 4 plus 10 is 50.' },
    { l: 3, q: 'You often mix up the inputs of rocket (x) (y) (size). What helps most?', a: ['Words between the gaps: rocket at x (x) y (y) size (size)', 'Shorter names for all the inputs: rocket (a) (b) (c)', 'Only one input for all three of the values together', 'A longer pause between the calls of the rocket block'], why: 'With labels in the block, each call says what every number means.' },
    { l: 3, q: 'What is total at the end?', code: 'when green flag clicked\nset [total] to 0\nset [i] to 1\nrepeat 4\n  pay ((i) * (i))\n  change [i] by 1\nend\n\ndefine pay (amount)\nif <(amount) > 3> then\n  change [total] by (amount)\nend', prove: ['v("total")'], a: ['29', '30', '10', '7'], why: 'The calls are pay 1, 4, 9 and 16. The 1 is too small, so 4 + 9 + 16 is added.' }
  ]
}
