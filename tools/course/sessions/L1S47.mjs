// warm-up helpers
const row47 = (n, from, look, size) => { const y = 124 - n * 62; return [
  { name: 'Number ' + n, from: 'Glyph', costumes: [String(n)], x: -196, y, size: 105, give: ONLY47 },
  { name: 'Icon ' + n, from, costumes: [look], x: -142, y, size, give: ONLY47 },
  { name: 'Bar ' + n, from: 'Meter', x: -14, y, size: 165, give: ONLY47 + `

when backdrop switches to [Puzzle Board]
switch costume to [m0]
if <(${NAME47[n]}) < 60> then
  switch costume to (22 - (round ((${NAME47[n]}) / 3)))
end` }] }
const NAME47 = { 1: 'keys time', 2: 'turn time', 3: 'mouse time' }
const ONLY47 = 'when backdrop switches to [Puzzle Board]\nshow\n\nwhen backdrop switches to [Warehouse Floor]\nhide'
const RINGS47 = [[-180, -80], [-20, -40], [180, -80], [100, 0], [180, 120], [-20, 120]]
const best47 = (n) => `if <(mode) = ${n}> then\n  if <(time) < (${NAME47[n]})> then\n    set [${NAME47[n]}] to (time)\n  end\nend`
const start47 = (n) => `when [${n}] key pressed\nif <(backdrop name) = [Puzzle Board]> then\n  set [mode] to ${n}\n  set [gate] to 1\n  switch backdrop to [Warehouse Floor]\nend`
// end of warm-up helpers
export default {
  id: 'L1S47', title: 'Capstone: build the controls', concept: 'Choosing controls and making them feel good',
  goals: ['I can build the same movement with keys, with the mouse and with a glide.', 'I can use a speed variable so a sprite speeds up and slows down.', 'I can keep the player on the stage and choose the controls that fit my game.'],
  hook: 'A bicycle, a sled and a shopping cart all move forward, but each one feels different in your hands. Your player will feel your controls long before they notice your graphics.',
  explain: [
    "There are three common ways to steer. **Keys** in a forever loop are exact and good for dodging. The **mouse** is quick and good for reaching places. A **glide** takes over until it is finished, so it suits board games, not chases.",
    "Real things do not start and stop at once. Keep the **speed in a variable**: the arrow key adds a little to it, and the sprite always moves by speed. The longer you push, the faster you go.",
    "Without a push, speed should shrink back to 0. That is **friction**: take a little away in every run of the loop. A strong brake takes away more. At the edge, put the player back inside and set speed to 0, or it will feel glued to the wall."
  ],
  why: 'Players forgive simple pictures. They do not forgive controls that are slow, slippery or surprising.',
  blocks: ['key () pressed?', 'point towards [mouse-pointer]', 'change x by ()', 'change () by ()', 'distance to ()', 'glide () secs to [mouse-pointer]'],
  examples: [
    { title: 'Push and roll', code: 'when green flag clicked\nset [speed] to 0\nforever\n  if <key [right arrow] pressed?> then\n    change [speed] by 0.5\n  end\n  change x by (speed)\nend', note: 'Let go of the key and it still rolls. Nothing slows it down yet.' },
    { title: 'Friction', code: 'forever\n  if <(speed) > 0> then\n    change [speed] by -0.25\n  end\n  change x by (speed)\nend', note: 'A quarter step is lost each time, until speed is 0.' },
    { title: 'Follow without shaking', code: 'forever\n  if <(distance to [mouse-pointer]) > 10> then\n    point towards [mouse-pointer]\n    move 5 steps\n  end\nend', note: 'Without the distance test, the sprite would jitter around the pointer.' }
  ],
  vocab: ['Control scheme: the way a player steers the game.', 'Speed variable: a number that says how far to move each time.', 'Friction: what slows a moving thing down.', 'Feel: how the controls seem to the player: heavy, light, quick or slippery.'],
  teach: ['Let three children steer the same sprite: one with keys, one with the mouse, one with a glide on click. The class votes for a chase game and for a painting game.', 'Show change x by 8 next to change x by speed. Ask which one feels like a car, and why.', 'Add friction. Try 0.05, 0.25 and 2, and let the class name each feeling: ice, road, mud.', 'Drive into the edge without a limit and wait. Then add the limit and set speed to 0.'],
  watch: ['Friction is added only for speed above 0, so the sprite slides left for ever. Moving left is a negative speed and needs its own test.', 'There is no top speed, so the sprite shoots across the stage. Add speed only while it is below the limit.', 'Key hats are used for smooth driving. They start with a pause after the first step, so use key pressed in a forever loop.'],
  ask: ['Why is a glide bad for a chase? You cannot steer until the glide is over.', 'What does a negative speed mean here? The sprite moves to the left.', 'What happens to speed when no key is pressed? Friction brings it back to 0.'],
  support: 'Start with one direction only. The child drives right, adds friction, and copies the pattern for left once it works.',
  stretch: 'Add an oil puddle. While the player touches it, friction is off.',
  homework: 'Try two games on any device. Write down how you steer each one and one word for how it feels.',
  easy: {
    title: 'Three Ways to Fly', story: 'A new drone has one course and three kinds of controls. Your job as a test pilot: build all three, fly the same six rings with each of them, and let the table say which one is best.', how: 'Press 1 for arrow keys, 2 for turn and go (left and right turn, up flies), 3 for the mouse. Fly through six rings as fast as you can.',
    backdrops: ['Puzzle Board', 'Warehouse Floor'], vars: { mode: 1, gate: 1, time: 0, 'keys time': 99, 'turn time': 99, 'mouse time': 99, best: 99 }, show: [{ name: 'keys time', x: 330, y: 108, mode: 'large' }, { name: 'turn time', x: 330, y: 170, mode: 'large' }, { name: 'mouse time', x: 330, y: 232, mode: 'large' }],
    stage: { sounds: ['Win', 'Pop'], give: `
when green flag clicked
set [keys time] to 99
set [turn time] to 99
set [mouse time] to 99
switch backdrop to [Puzzle Board]

${start47(1)}

${start47(2)}

${start47(3)}

when backdrop switches to [Puzzle Board]
show variable [keys time]
show variable [turn time]
show variable [mouse time]

when backdrop switches to [Warehouse Floor]
hide variable [keys time]
hide variable [turn time]
hide variable [mouse time]
start sound [Pop]`, code: `
when backdrop switches to [Warehouse Floor]
set [time] to 0
repeat until <(gate) > 6>
  wait 0.1 seconds
  change [time] by 0.1
end
set [time] to ((round ((time) * 10)) / 10)
${[1, 2, 3].map(best47).join('\n')}
start sound [Win]
wait 1.2 seconds
switch backdrop to [Puzzle Board]` },
    sprites: [
      { name: 'Walls', from: 'Maze Walls', costumes: ['store-1'], x: 0, y: 0, visible: false, give: 'when backdrop switches to [Puzzle Board]\nhide\n\nwhen backdrop switches to [Warehouse Floor]\nshow' },
      ...row47(1, 'Beat', 'right', 90), ...row47(2, 'Racer', 'gold', 85), ...row47(3, 'Aim', 'cross', 76),
      { name: 'Winner Star', from: 'Medal', costumes: ['gold'], x: 196, y: 62, size: 105, visible: false, code: `
when backdrop switches to [Warehouse Floor]
hide

when backdrop switches to [Puzzle Board]
hide
set [best] to (keys time)
go to x: 196 y: 62
if <(turn time) < (best)> then
  set [best] to (turn time)
  set y to 0
end
if <(mouse time) < (best)> then
  set [best] to (mouse time)
  set y to -62
end
if <(best) < 99> then
  show
  repeat 12
    turn right 30 degrees
  end
end` },
      { name: 'Ring', from: 'Aim', costumes: ['ring'], x: -180, y: -80, size: 78, visible: false, sounds: ['Coin'], give: `
when backdrop switches to [Puzzle Board]
hide

when backdrop switches to [Warehouse Floor]
set [pitch] effect to 0
show
${RINGS47.map(([x, y]) => `go to x: ${x} y: ${y}\nwait until <touching [Drone] ?>\nstart sound [Coin]\nchange [pitch] effect by 30\nchange [gate] by 1`).join('\n')}
hide` },
      { name: 'Arrow', from: 'Aim', costumes: ['arrow'], x: 0, y: 0, size: 34, visible: false, give: `
when backdrop switches to [Puzzle Board]
hide

when backdrop switches to [Warehouse Floor]
show
repeat until <(gate) > 6>
  go to [Drone]
  point in direction ([direction] of [Drone])
  move 22 steps
end
hide` },
      { name: 'Drone', x: 0, y: 128, size: 78, costumes: ['drone-calm'], rot: "don't rotate", vars: { 'old x': 0, 'old y': 0, 'new x': 0 }, give: `
when backdrop switches to [Puzzle Board]
go to x: 0 y: 128
set size to 78 %
say [Press 1, 2 or 3 to test the controls.]`, code: `
when backdrop switches to [Warehouse Floor]
say []
set size to 50 %
go to x: -180 y: 120
point in direction 180
repeat until <(gate) > 6>
  set [old x] to (x position)
  set [old y] to (y position)
  if <(mode) = 1> then
    if <key [right arrow] pressed?> then
      point in direction 90
      change x by 5
    end
    if <key [left arrow] pressed?> then
      point in direction -90
      change x by -5
    end
    if <key [up arrow] pressed?> then
      point in direction 0
      change y by 5
    end
    if <key [down arrow] pressed?> then
      point in direction 180
      change y by -5
    end
  end
  if <(mode) = 2> then
    if <key [left arrow] pressed?> then
      turn left 7 degrees
    end
    if <key [right arrow] pressed?> then
      turn right 7 degrees
    end
    if <key [up arrow] pressed?> then
      move 6 steps
    end
  end
  if <(mode) = 3> then
    if <(distance to [mouse-pointer]) > 8> then
      point towards [mouse-pointer]
      move 5 steps
    end
  end
  if <touching [Walls] ?> then
    set [new x] to (x position)
    set x to (old x)
    if <touching [Walls] ?> then
      go to x: (new x) y: (old y)
      if <touching [Walls] ?> then
        set x to (old x)
      end
    end
  end
end` }
    ],
    steps: [
      { title: 'Control 1: arrow keys', do: 'Remember the old place first. In mode 1, four key checks point the drone and move it 5 steps. Two keys together fly a slanted line.', code: 'set [old x] to (x position)\nset [old y] to (y position)' },
      { title: 'Control 2: turn and go', do: 'In mode 2, left and right only turn the drone. Up flies forward, wherever the arrow points.' },
      { title: 'Control 3: the mouse', do: 'In mode 3, the drone points towards the mouse and flies there, but only while the mouse is more than 8 away. Without this check it shakes.' },
      { title: 'Slide along walls', do: 'In a wall? Put only x back. Still in the wall? Then put back only y. Now the drone slides along the wall and does not stick.', code: 'if <touching [Walls] ?> then\n  set [new x] to (x position)\n  set x to (old x)\nend' },
      { title: 'A time for each', do: 'The stage counts tenths of a second until gate is larger than 6. Then it keeps the time for this mode, but only if it is a new best.', code: 'if <(time) < (keys time)> then\n  set [keys time] to (time)\nend' },
      { title: 'Find the smallest', do: 'The star starts at row 1 with best = keys time. If turn time is smaller, it moves to row 2 and best changes. Then it asks row 3.' }
    ],
    play: [['is', 'backdrop() === "Puzzle Board" && !s("Winner Star").visible && s("Bar 1").costume === "m0"', 'the table is empty'], ['key', '1', 0.1], ['wait', 0.2], ['is', 'backdrop() === "Warehouse Floor" && s("Drone").x === -180 && s("Ring").visible', 'the course opens'], ['key', 'right arrow', 1], ['is', 's("Drone").x < -112 && s("Drone").x > -150', 'a wall stops the drone'], ['down', 'left arrow'], ['key', 'down arrow', 1], ['up', 'left arrow'], ['is', 's("Drone").y < 0', 'it slides along the wall'], ['key', 'down arrow', 0.6], ['is', 'v("gate") === 2', 'ring 1 counts once'], ['key', 'up arrow', 0.25], ['key', 'right arrow', 0.5], ['shot'], ...[[-20, -40], [180, -80], [100, 0], [180, 120], [-20, 120]].flatMap(([x, y]) => [['put', 'Drone', x, y], ['wait', 0.2]]), ['wait', 1.8], ['is', 'backdrop() === "Puzzle Board" && v("keys time") < 20 && v("keys time") > 3 && s("Winner Star").visible && s("Winner Star").y === 62', 'the time stands in row 1 with a star'], ['key', '3', 0.1], ['mouse', -180, -80], ['wait', 1.6], ['is', 'v("gate") >= 2 && v("mode") === 3', 'the mouse flies it'], ...[[-20, -40], [180, -80], [100, 0], [180, 120], [-20, 120]].flatMap(([x, y]) => [['put', 'Drone', x, y], ['wait', 0.1]]), ['wait', 1.8], ['is', 'v("mouse time") < v("keys time") && s("Winner Star").y === -62 && s("Bar 3").costume !== "m0"', 'the star moves to the faster row'], ['key', '2', 0.1], ['wait', 0.2], ['key', 'left arrow', 0.44], ['key', 'up arrow', 0.5], ['is', 's("Drone").x > -160 && Math.abs(s("Drone").y - 120) < 9', 'turn and go works'], ['flag'], ['wait', 0.3], ['is', 'backdrop() === "Puzzle Board" && v("mouse time") === 99 && !s("Winner Star").visible && !s("Walls").visible', 'the flag clears the table']]
  },
  tough: {
    title: 'Skate Park', story: 'Andie has 45 seconds to impress the judges. A flag counts only if Andie comes to a full stop next to it, and loose balls keep rolling through the park.', how: 'Left and right push, space brakes, up jumps. Stop at 5 flags. A ball costs 3 seconds.',
    backdrops: ['Wall 1'], vars: { speed: 0, lift: 0, stops: 0, time: 45, state: 'playing' }, show: ['stops', 'time', 'speed'],
    stage: { code: `
when green flag clicked
set [time] to 45
wait 0.1 seconds
repeat until <(time) < 1>
  wait 1 seconds
  if <(state) = [playing]> then
    change [time] by -1
  end
end
if <(time) < 0> then
  set [time] to 0
end
if <(state) = [playing]> then
  set [time] to 0
  set [state] to [lost]
end` },
    sprites: [
      { name: 'Flag', from: 'Green Flag', x: 120, y: -95, size: 100, sounds: ['Cheer'], code: `
when green flag clicked
set [stops] to 0
go to x: 120 y: -95
show
wait 0.1 seconds
repeat until <not <(state) = [playing]>>
  if <touching [Andie] ?> then
    if <(speed) = 0> then
      start sound [Cheer]
      change [stops] by 1
      if <(x position) > 0> then
        go to x: (pick random -200 to -60) y: -95
      else
        go to x: (pick random 60 to 200) y: -95
      end
    end
  end
  if <(stops) = 5> then
    set [state] to [won]
  end
end
hide` },
      { name: 'Loose Ball', from: 'Soccer Ball', x: 200, y: -140, size: 75, sounds: ['Boing'], code: `
when green flag clicked
hide
wait 3 seconds
repeat until <not <(state) = [playing]>>
  go to x: 230 y: -142
  show
  repeat until <(x position) < -222>
    change x by -5
    turn left 12 degrees
    if <touching [Andie] ?> then
      start sound [Boing]
      set [speed] to 0
      if <(state) = [playing]> then
        change [time] by -3
      end
      set x to -230
    end
  end
  hide
  wait (pick random 1 to 3) seconds
end` },
      { name: 'Andie', from: 'Andie', x: -170, y: -108, size: 75, rot: 'left-right', costumes: ['andie-a', 'andie-b'], sounds: ['Skid', 'Win', 'Lose', 'Jump'], code: `
when green flag clicked
set [state] to [playing]
set [speed] to 0
set [lift] to 0
go to x: -170 y: -108
say []
repeat until <not <(state) = [playing]>>
  if <key [right arrow] pressed?> then
    if <(speed) < 9> then
      change [speed] by 0.5
    end
  end
  if <key [left arrow] pressed?> then
    if <(speed) > -9> then
      change [speed] by -0.5
    end
  end
  if <key [space] pressed?> then
    if <(speed) > 0.9> then
      change [speed] by -1
    end
    if <(speed) < -0.9> then
      change [speed] by 1
    end
  end
  if <(speed) > 0> then
    change [speed] by -0.25
  end
  if <(speed) < 0> then
    change [speed] by 0.25
  end
  change x by (speed)
  if <(x position) > 205> then
    set x to 205
    set [speed] to 0
  end
  if <(x position) < -205> then
    set x to -205
    set [speed] to 0
  end
  change y by (lift)
  change [lift] by -1
  if <(y position) < -107> then
    set y to -108
    set [lift] to 0
    if <key [up arrow] pressed?> then
      start sound [Jump]
      set [lift] to 14
    end
  end
end
set y to -108
if <(state) = [won]> then
  start sound [Win]
  say (join [Five perfect stops! Seconds left: ] (time))
else
  start sound [Lose]
  say (join [Time is up. Stops: ] (stops))
end
wait 3 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Push', do: 'The right arrow adds 0.5 to speed while speed is below 9. Then move by speed. Do the same to the left with negative numbers.', code: 'if <(speed) < 9> then\n  change [speed] by 0.5\nend' },
      { title: 'Friction', do: 'In each run of the loop bring speed 0.25 closer to 0, from both sides.' },
      { title: 'Brake', do: 'The space key brings speed 1 closer to 0. Test how long the way to a stop is with and without it.' },
      { title: 'Walls', do: 'If x goes past 205 on either side, set x back and speed to 0.' },
      { title: 'Jump', do: 'lift works like speed, but for y. Gravity takes 1 away each time, and the ground sets it back to 0.', code: 'change y by (lift)\nchange [lift] by -1' },
      { title: 'Stops that count', do: 'The flag asks two questions: am I touching Andie, and is speed 0? Then it moves to the other half of the park.' },
      { title: 'Ball and clock', do: 'Balls roll through again and again. A hit stops Andie and takes 3 seconds. End the game with a win at 5 stops or a loss at 0 seconds.' }
    ],
    hints: ['Use friction 0.25 and push 0.5. Then speed always lands exactly on 0, and the flag can see it.', 'Put the touching test and the speed test one inside the other. Both must be yes.', 'Allow the jump only on the ground, or Andie can fly.'],
    play: [['is', 'v("time") === 45 && v("speed") === 0', 'starts'], ['down', 'right arrow'], ['wait', 0.5], ['is', 'v("speed") >= 3 && v("speed") <= 9', 'speed builds up'], ['up', 'right arrow'], ['wait', 0.1], ['is', 'v("speed") > 1', 'still rolling after letting go'], ['wait', 2], ['is', 'v("speed") === 0', 'friction stops it'], ['put', 'Andie', -170, -108], ['down', 'right arrow'], ['wait', 0.7], ['up', 'right arrow'], ['down', 'space'], ['wait', 0.35], ['up', 'space'], ['is', 'v("speed") <= 0.5 && v("speed") >= 0', 'the brake is quick'], ['key', 'up arrow', 0.1], ['wait', 0.2], ['is', 's("Andie").y > -70', 'jumps'], ['wait', 0.2], ['shot'], ['wait', 1.2], ['is', 's("Andie").y === -108', 'lands'], ['down', 'right arrow'], ['wait', 4], ['up', 'right arrow'], ['is', 's("Andie").x <= 205', 'stays on the stage'], ['wait', 1], ['put', 'Flag', 120, -95], ['set', 'stops', 1], ['set', 'speed', 0], ['put', 'Andie', 120, -108], ['wait', 0.2], ['is', 'v("stops") === 2 && s("Flag").x < 0', 'a full stop counts once'], ['set', 'stops', 5], ['wait', 0.2], ['is', 'v("state") === "won"', 'win'], ['wait', 3.5], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("stops") === 0 && v("time") === 45 && v("state") === "playing" && s("Andie").x === -170', 'resets'], ['wait', 60], ['is', 'v("time") === 0', 'the clock ends the game'], ['is', 'v("state") === "lost"', 'loses when time is up']]
  },
  questions: [
    { l: 1, q: 'What does friction do in a game?', a: ['It slows things down', 'It speeds things up', 'It makes things jump', 'It changes costumes'], why: 'Friction takes a little speed away until nothing moves.' },
    { l: 1, q: 'Which way of moving cannot be steered until it is finished?', a: ['A glide', 'Keys in a forever loop', 'Following the mouse', 'A speed variable'], why: 'A glide always travels to its end point first.' },
    { l: 1, q: 'speed is -3 and the sprite runs change x by speed. Which way does it go?', a: ['Left', 'Right', 'Up', 'Nowhere'], why: 'A negative change of x moves the sprite to the left.' },
    { l: 1, q: 'What is a control scheme?', a: ['The way the player steers', 'The list of all the levels', 'The picture on the title', 'The rule for a high score'], why: 'Keys, mouse and clicks are different control schemes.' },
    { l: 2, q: 'What is speed after this script?', code: 'set [speed] to 0\nrepeat 6\n  change [speed] by 0.5\nend\nrepeat 4\n  change [speed] by -0.25\nend', prove: ['v("speed")'], a: ['2', '3', '1', '4'], why: 'Six pushes make 3, and friction takes away 1.' },
    { l: 2, q: 'A sled starts at x 0. Where does it stop?', code: 'set x to 0\nset [speed] to 4\nrepeat until <(speed) = 0>\n  change x by (speed)\n  change [speed] by -1\nend\nset [place] to (x position)', prove: ['v("place")'], a: ['10', '4', '16', '0'], why: 'It moves 4 + 3 + 2 + 1 steps.' },
    { l: 2, q: 'The player drives into the right wall and seems glued there for a while. Why?', code: 'if <(x position) > 210> then\n  set x to 210\nend', a: ['speed is still high and must run down first', 'The wall is touching the player sprite', 'The arrow keys are switched off at the wall', 'x position cannot be more than 100'], why: 'Set speed to 0 at the wall, and the player can turn around at once.' },
    { l: 2, q: 'What does the test for the distance prevent?', code: 'forever\n  if <(distance to [mouse-pointer]) > 10> then\n    point towards [mouse-pointer]\n    move 8 steps\n  end\nend', a: ['Shaking when the sprite is at the pointer', 'Moving when the pointer is far away', 'Leaving the stage at the right side', 'Turning towards another sprite'], why: 'Close to the pointer, 8 steps would jump past it and back for ever.' },
    { l: 2, q: 'Which controls fit a chess game best?', a: ['Click a square, then glide there', 'Hold a key to speed up', 'A piece that slides on ice', 'A piece that follows the mouse'], why: 'Chess has no hurry, so one calm move for each click is perfect.' },
    { l: 3, q: 'The boat should never go faster than 6. Which change is right?', code: 'if <key [right arrow] pressed?> then\n  change [speed] by 1\nend', a: ['Add 1 only if speed is less than 6', 'Set speed to 6 at every key press', 'Add 6 to speed at every key press', 'Take 6 away when the key is let go'], why: 'The test lets speed grow up to the limit and no further.' },
    { l: 3, q: 'With this friction, a sprite standing still starts to creep left. Why?', code: 'forever\n  change [speed] by -0.25\n  change x by (speed)\nend', a: ['Speed is lowered even when it is 0', 'The number 0.25 is much too large', 'change x cannot use decimal numbers', 'The loop needs a wait of one second'], why: 'Without a test, speed goes below 0. Lower it only if it is more than 0.' },
    { l: 3, q: 'What is top at the end?', code: 'set [speed] to 0\nset [top] to 0\nrepeat 10\n  if <(speed) < 5> then\n    change [speed] by 2\n  end\n  if <(speed) > (top)> then\n    set [top] to (speed)\n  end\nend', prove: ['v("top")'], a: ['6', '5', '20', '4'], why: 'At 4 the test is still true, so speed goes to 6, and then it stays there.' },
    { l: 3, q: 'Friction takes 0.4 away and a push adds 1. A script waits for speed = 0 but often never sees it. Why?', a: ['Speed jumps over 0 and is never exactly 0', 'Speed can only hold whole numbers in it', 'Friction works only while a key is held', 'The equals block cannot compare a zero'], why: 'From 0.2 it goes to -0.2 and back. Choose numbers that land on 0, or test a small range.' },
    { l: 3, q: 'Players say: "It feels like driving on ice." Which number do you change first?', a: ['Make friction stronger', 'Make friction weaker', 'Make the top speed higher', 'Make the sprite smaller'], why: 'On ice things slide too long. More friction stops them sooner.' }
  ]
}
