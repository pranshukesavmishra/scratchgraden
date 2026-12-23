export default {
  id: 'L1S40', title: 'Debug detective', concept: 'Making values visible, slow motion and testing one part',
  goals: ['I can use say to show a value while the project runs.', 'I can slow a script down to see what it does.', 'I can test one part alone and find the step that goes wrong.'],
  hook: 'A detective does not guess. A detective looks for clues: a footprint, a time, a name. In code the clues are values, and you can make them speak.',
  explain: [
    "The computer knows every value, but you do not see it. **say x position** inside a loop makes it visible. With **join** you can add a label, such as x: 40, so you know which value you are reading.",
    "Many bugs happen too fast for your eyes. Put a **wait** into the loop and watch in **slow motion**. Take it out again when the bug is found.",
    "Test **one part alone**. Click a single script or a single block in the code area and it runs without the rest. If that part works, look for the bug somewhere else.",
    "A **debug key** is a switch for clues. While the variable debug is 1, the sprite says its values. If it is 0, the project looks normal. Nothing has to be built twice."
  ],
  why: 'Guessing can take all day. A value on the screen often shows the mistake in seconds.',
  blocks: ['say ()', 'join () ()', 'wait () seconds', 'x position', 'set () to ()', 'if <> then else', 'when [] key pressed'],
  examples: [
    { title: 'A speaking position', code: 'when green flag clicked\nforever\n  say (join [y: ] (y position))\nend', note: 'Drag the sprite and read its height.' },
    { title: 'A switch for slow motion', code: 'when green flag clicked\nset [delay] to 0\nforever\n  turn right 15 degrees\n  wait (delay) seconds\nend\n\nwhen [m] key pressed\nset [delay] to 0.5', note: 'One variable changes the speed of the whole loop.' },
    { title: 'Did we get here?', code: 'when green flag clicked\nrepeat until <touching [Door] ?>\n  move 3 steps\n  if on edge, bounce\nend\nthink [The loop has ended.]', note: 'If the thought never appears, the condition was never true.' }
  ],
  vocab: ['Debug: to search for bugs and remove them.', 'Slow motion: running code with extra waits so you can follow it.', 'Clue: a value that helps you find the mistake.', 'Debug key: a key that turns the clues on and off.'],
  teach: ['Hide a bug in a moving sprite and ask for guesses. Then let it say its x position and see how fast the guess changes.', 'Click a single block, such as x position, in the code area. Show that Scratch tells you its value without any script.', 'Run a wrong route at full speed, then with a wait of 1. Ask how many mistakes the child sees each time.', 'Let the child decide where to put the say block. Ask which value would prove or disprove their idea.'],
  watch: ['Values are shown without a label, and nobody knows if 40 is an x or a speed. Use join.', 'The say block is outside the loop and shows only the first or the last value.', 'The slow waits stay in the finished game. Use a variable or remove them when you are done.'],
  ask: ['How can you see a value while the project runs? Say it, or tick the box next to its block.', 'Why use slow motion? Some mistakes are too quick to see.', 'What is the use of testing one part alone? You learn if the bug is in that part or not.'],
  support: 'Place the block say join x: x position ready in the code area. The child drags it to three different places and tells you what each one shows.',
  stretch: 'Make the robot store the biggest mistake it ever made in a variable and say it at the end.',
  homework: 'Be a detective at home: something is not where it belongs. Write down three clues and the place in the day where it went wrong.',
  easy: {
    title: 'Speed Camera', story: 'A car races through town, and you have to check it. Let the car tell its position and let the camera report how fast it went.', how: 'Up and down arrows change the speed. Hold S for slow motion.',
    backdrops: ['Night City With Street'], vars: { speed: 6 }, show: ['speed'],
    sprites: [
      { name: 'Camera', from: 'Owl', x: 60, y: -40, size: 70, sounds: ['Finger Snap'], code: `
when green flag clicked
say [Ready.]
forever
  wait until <touching [Car] ?>
  start sound [Finger Snap]
  if <(speed) > 10> then
    say (join [Too fast! Speed ] (speed))
  else
    say (join [Fine. Speed ] (speed))
  end
  wait until <not <touching [Car] ?>>
end` },
      { name: 'Car', from: 'Convertible 2', x: -180, y: -60, size: 90, give: 'when green flag clicked\nset [speed] to 6\ngo to x: -180 y: -60', code: `
when green flag clicked
forever
  change x by (speed)
  say (join [x: ] (round (x position)))
  if <(x position) > 220> then
    set x to -220
  end
  if <key [s] pressed?> then
    wait 0.3 seconds
  end
end

when [up arrow] key pressed
change [speed] by 1

when [down arrow] key pressed
if <(speed) > 1> then
  change [speed] by -1
end` }
    ],
    steps: [
      { title: 'Drive', do: 'The car changes x by speed in a forever loop and starts again on the left when x is greater than 220.' },
      { title: 'Make it speak', do: 'Inside the loop, let the car say its x position. Use join for the label and round for a short number.', code: 'say (join [x: ] (round (x position)))' },
      { title: 'Change the speed', do: 'The up arrow adds 1, the down arrow takes 1 away, but never below 1.' },
      { title: 'Catch the value', do: 'The camera waits until it touches the car and says the speed at that moment. Above 10 is too fast.' },
      { title: 'Slow motion', do: 'If S is held, wait 0.3 seconds in each round. Now you can read every x. How big are the gaps between them?' }
    ],
    play: [['is', 'v("speed") === 6 && s("Car").saying.startsWith("x: ")', 'the car tells its x'], ['wait', 1.3], ['is', 's("Camera").saying === "Fine. Speed 6"', 'the camera reports'], ['shot'], ['key', 'down arrow'], ['is', 'v("speed") === 5', 'slower'], ['set', 'speed', 12], ['wait', 3], ['is', 's("Camera").saying === "Too fast! Speed 12"', 'too fast'], ['set', 'speed', 1], ['key', 'down arrow'], ['is', 'v("speed") === 1', 'never below 1'], ['set', 'speed', 10], ['put', 'Car', -200, -60], ['key', 's', 1], ['is', 's("Car").x < -120', 'slow motion works']]
  },
  tough: {
    title: 'Lost Robot', story: 'This robot should climb six steps and touch every dot. But one step is wrong, and it is a different one in each round. Use slow motion and the clues to find it, then press its number.', how: 'Space runs the route. S turns slow motion on or off, D turns the clues on or off. Press 1 to 6 to name the wrong step. Fix 3 robots before you run out of 3 tries.',
    backdrops: ['Xy-grid-30px', 'Party', 'Stars'], vars: { step: 0, wrong: 0, delay: 0.05, debug: 0, guess: 0, fixed: 0, tries: 3 }, show: ['fixed', 'tries'],
    stage: { code: `
when [1] key pressed
set [guess] to 1

when [2] key pressed
set [guess] to 2

when [3] key pressed
set [guess] to 3

when [4] key pressed
set [guess] to 4

when [5] key pressed
set [guess] to 5

when [6] key pressed
set [guess] to 6` },
    sprites: [
      ...[1, 2, 3, 4, 5, 6].map((n) => ({ name: 'Dot ' + n, from: 'Ball', costume: n % 2 ? 'ball-b' : 'ball-d', x: n * 60 - 210, y: n * 30 - 120, size: 45 })),
      { name: 'Teacher', from: 'Penguin 2', x: 190, y: -110, size: 75, costume: 'penguin2-c', code: `
when green flag clicked
say [Space runs the robot. Which step is wrong?] for 4 seconds
forever
  if <(debug) = 1> then
    say (join [Right y for this step: ] (((step) * 30) - 120))
  else
    say []
  end
end

when backdrop switches to [Party]
stop [other scripts in sprite]
say [You are a real debug detective!]

when backdrop switches to [Stars]
stop [other scripts in sprite]
say [Look at the y values. Click the flag.]` },
      { name: 'Robot', from: 'Retro Robot', x: -210, y: -120, size: 42, costume: 'Retro Robot a', sounds: ['Computer Beep', 'Win', 'Oops', 'Triumph', 'Lose'], code: `
when green flag clicked
switch backdrop to [Xy-grid-30px]
set [step] to 0
set [guess] to 0
set [fixed] to 0
set [tries] to 3
set [debug] to 0
set [delay] to 0.05
set [wrong] to (pick random 1 to 6)
say []
go to x: -210 y: -120
forever
  wait until <(guess) > 0>
  if <(guess) = (wrong)> then
    start sound [Win]
    change [fixed] by 1
    say (join [Fixed! It was step ] (wrong)) for 1.5 seconds
    set [wrong] to (pick random 1 to 6)
  else
    start sound [Oops]
    change [tries] by -1
    say (join [No, this step is fine: ] (guess)) for 1.5 seconds
  end
  set [guess] to 0
  if <(fixed) = 3> then
    switch backdrop to [Party]
    start sound [Triumph]
    stop [this script]
  end
  if <(tries) = 0> then
    switch backdrop to [Stars]
    start sound [Lose]
    stop [this script]
  end
end

when [space] key pressed
if <(backdrop name) = [Xy-grid-30px]> then
  set [step] to 0
  go to x: -210 y: -120
  repeat 6
    change [step] by 1
    go to x: (((step) * 60) - 210) y: (((step) * 30) - 120)
    if <(step) = (wrong)> then
      change y by -45
    end
    start sound [Computer Beep]
    if <(debug) = 1> then
      say (join (join [Step ] (step)) (join [, y: ] (y position)))
    end
    wait (delay) seconds
  end
  wait 0.5 seconds
  say []
  set [step] to 0
  go to x: -210 y: -120
end

when [d] key pressed
if <(debug) = 1> then
  set [debug] to 0
else
  set [debug] to 1
end

when [s] key pressed
if <(delay) = 1> then
  set [delay] to 0.05
else
  set [delay] to 1
end` }
    ],
    steps: [
      { title: 'Compute the route', do: 'The robot repeats six steps. Each step adds 1 to step and goes to a place computed from it. Check that it lands on every dot.', code: 'change [step] by 1\ngo to x: (((step) * 60) - 210) y: (((step) * 30) - 120)' },
      { title: 'Plant the bug', do: 'At the flag, set wrong to a random number from 1 to 6. In the route, if step = wrong, drop the robot 45 lower.' },
      { title: 'Switch to slow motion', do: 'Wait delay seconds after each step. The S key changes delay from 0.05 to 1 and back.', code: 'if <(delay) = 1> then\n  set [delay] to 0.05\nelse\n  set [delay] to 1\nend' },
      { title: 'Switch on the clues', do: 'The D key turns debug on and off. If debug is 1, the robot says its step and its y, and the penguin says the right y.' },
      { title: 'Take a guess', do: 'On the stage, the keys 1 to 6 set the variable guess. The robot waits until guess is greater than 0.' },
      { title: 'Check it', do: 'If guess = wrong, the robot is fixed and gets a new bug. Else you lose one try. Then set guess back to 0.' },
      { title: 'Finish the case', do: 'With 3 fixed robots switch to the party, with 0 tries to the night sky.' }
    ],
    hints: ['Test the route alone first. Set wrong to 0 by hand, and every step must hit its dot.', 'If one press counts as several guesses, guess is not set back to 0.', 'For the clue line you need a join inside a join: one for the step and one for the y.'],
    play: [['is', 'v("fixed") === 0 && v("tries") === 3 && v("wrong") >= 1 && v("wrong") <= 6', 'one hidden bug'], ['set', 'wrong', 4], ['key', 's'], ['key', 'd'], ['is', 'v("delay") === 1 && v("debug") === 1', 'switches work'], ['key', 'space'], ['wait', 2.4], ['is', 's("Robot").saying === "Step 3, y: -30" && s("Robot").y === -30', 'step 3 is right'], ['wait', 1], ['is', 's("Robot").saying === "Step 4, y: -45" && s("Robot").y === -45', 'step 4 is wrong'], ['wait', 1.2], ['is', 's("Robot").y === 30 && s("Teacher").saying.endsWith("30")', 'clues can be compared'], ['shot'], ['wait', 3], ['key', '2'], ['wait', 0.2], ['is', 'v("tries") === 2 && v("fixed") === 0', 'wrong guess costs a try'], ['wait', 2], ['key', '4'], ['wait', 0.2], ['is', 'v("fixed") === 1 && v("tries") === 2', 'right guess fixes the robot'], ['wait', 2], ['is', 'v("guess") === 0 && v("fixed") === 1', 'counts once'], ['key', 's'], ['key', 'd'], ['is', 'v("delay") === 0.05 && v("debug") === 0', 'switches go back'], ['set', 'fixed', 2], ['set', 'wrong', 5], ['key', '5'], ['wait', 2], ['is', 'backdrop() === "Party"', 'three fixed robots win'], ['flag'], ['is', 'v("fixed") === 0 && v("tries") === 3 && backdrop() === "Xy-grid-30px"', 'plays again'], ['set', 'tries', 1], ['set', 'wrong', 1], ['key', '6'], ['wait', 2], ['is', 'backdrop() === "Stars" && v("tries") === 0', 'no tries left']]
  },
  questions: [
    { l: 1, q: 'What does it mean to debug?', a: ['To find and remove mistakes', 'To add more sprites', 'To make the project louder', 'To start a new project'], why: 'You take the bugs out of the code.' },
    { l: 1, q: 'Which block can show a value on the stage while the project runs?', a: ['say', 'hide', 'stop all', 'next backdrop'], why: 'Put the value into the say block and the sprite tells it to you.' },
    { l: 1, q: 'How do you get slow motion in a loop?', a: ['Add a wait inside it', 'Add a second loop below it', 'Make the sprite smaller', 'Turn the volume down'], why: 'The wait gives your eyes time to follow each step.' },
    { l: 1, q: 'What does join do in say join x: x position?', a: ['It puts a label in front of the value', 'It adds two numbers together', 'It moves the sprite to x', 'It saves the value for later'], why: 'Then you read x: 40 and know what the 40 means.' },
    { l: 2, q: 'What does the sprite say at the end?', code: 'when green flag clicked\nset x to 15\nchange x by 20\nsay (join [x is ] (x position))', prove: ['s("Cat").saying'], a: ['x is 35', 'x is 15', 'x is 20', 'x is x position'], why: '15 plus 20 is 35, and join puts the words in front.' },
    { l: 2, q: 'The car says x: 8, x: 20, x: 32, x: 44. What is its speed?', a: ['12', '8', '20', '4'], why: 'From one number to the next it is always 12 more.' },
    { l: 2, q: 'You want to see y during the whole fall. Where does the say block go?', code: 'repeat 30\n  change y by -4\nend', a: ['Inside the loop, below change y', 'Above the loop, one time', 'Below the loop, one time', 'On another sprite, one time'], why: 'Only inside the loop it is said anew after each move.' },
    { l: 2, q: 'You click only this part in the code area and it works. What do you know?', a: ['The bug is somewhere else', 'The whole project works', 'This part must be deleted', 'The bug is in the costume'], why: 'You can cross this part off your list and look at the others.' },
    { l: 2, q: 'What does the D key do here?', code: 'when [d] key pressed\nif <(debug) = 1> then\n  set [debug] to 0\nelse\n  set [debug] to 1\nend', a: ['It switches debug on or off', 'It always turns debug on', 'It adds 1 each time', 'It deletes the variable'], why: 'If it is on, it goes off, and the other way round.' },
    { l: 3, q: 'What does the sprite say at the end?', code: 'when green flag clicked\nset [a] to 3\nset [b] to 4\nset [a] to (b)\nset [b] to (a)\nsay (join (a) (b))', prove: ['s("Cat").saying'], a: ['44', '43', '34', '7'], why: 'a becomes 4 and the 3 is lost, so b gets 4 as well. A swap needs a third variable.' },
    { l: 3, q: 'The robot should do steps of 30. It reports 0, 30, 60, 85, 115, 145. Which move is wrong?', a: ['The third move', 'The fourth move', 'The last move', 'The first move'], why: 'From 60 to 85 it is only 25. That is the third move, and all later values are only shifted.' },
    { l: 3, q: 'The thought Done never appears. What does this clue tell you?', code: 'when green flag clicked\nset [n] to 1\nrepeat until <(n) = 10>\n  change [n] by 2\nend\nthink [Done]', a: ['The loop never ends', 'The think block is broken', 'The loop runs zero times', 'n is set to 10 too early'], why: 'n is 1, 3, 5, 7, 9, 11 and never 10. A say n in the loop would show it.' },
    { l: 3, q: 'What does the sprite say at the end?', code: 'when green flag clicked\nset [log] to [go]\nrepeat 3\n  change x by 5\n  set [log] to (join (log) (x position))\nend\nsay (log)', prove: ['s("Cat").saying'], a: ['go51015', 'go15', 'go555', '51015go'], why: 'The log starts with go and gets 5, 10 and 15 at its end, one in each round.' },
    { l: 3, q: 'A score jumps from 4 to 6 sometimes. Which clue helps you most?', a: ['Each sprite says its name when it adds', 'The score is shown in a bigger font', 'The game runs faster than before', 'The score starts at 4 each time'], why: 'Then you see which two sprites add a point for the same event.' }
  ]
}
