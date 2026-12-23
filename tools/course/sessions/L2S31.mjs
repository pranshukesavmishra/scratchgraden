export default {
  id: 'L2S31', title: 'Gravity and jumping', concept: 'Gravity as a number that changes speed',
  goals: ['I can store the up and down speed of a sprite in a variable.', 'I can make gravity by taking a little away from that speed on every pass.', 'I can stop a falling sprite exactly on the ground.'],
  hook: 'Throw a ball straight up and watch it closely. It slows down, seems to hang for a moment, then drops faster and faster. One small number can do all of that.',
  explain: [
    "A real jump is not a glide up and a glide down. It is a speed that keeps changing. Make a variable called **speed y** and move the sprite with **change y by (speed y)** inside **forever**.",
    "**Gravity** is a small number taken away from speed y on every pass. If a jump starts at 10 and gravity is 1, the sprite moves 10, 9, 8 and so on. At 0 it hangs for a moment. Then the speed is negative, so the same block carries the sprite down.",
    "The ground is a test. When **y position** is below the ground line, put the sprite back on the line and set speed y to 0. Forget the second part and the speed keeps growing in secret, so the next jump goes wrong.",
    "Change one number and you change the planet. Small gravity gives long, floaty jumps. Big gravity gives short, heavy ones."
  ],
  why: 'Running games, bouncing balls, fountains and falling leaves all use this same pair: a speed, and a number that changes the speed.',
  blocks: ['change y by ()', 'set y to ()', 'y position', 'change () by ()', 'set () to ()', 'forever', '() < ()'],
  examples: [
    { title: 'Falling faster and faster', code: 'when green flag clicked\ngo to x: 0 y: 150\nset [speed y] to 0\nrepeat until <(y position) < -120>\n  change [speed y] by -1\n  change y by (speed y)\nend', note: 'The steps are 1, 2, 3, 4 and so on, so the sprite speeds up.' },
    { title: 'Land on the ground line', code: 'if <(y position) < -120> then\n  set y to -120\n  set [speed y] to 0\nend', note: 'Two jobs: fix the place and stop the speed.' },
    { title: 'Jump only from the ground', code: 'if <<key [space] pressed?> and <(y position) = -120>> then\n  set [speed y] to 14\nend', note: 'Without the second test, holding space would lift the sprite off the stage.' }
  ],
  vocab: ['Gravity: the amount taken from the up speed on every pass.', 'Velocity: speed with a direction. Here plus is up and minus is down.', 'Ground line: the y value where a fall must stop.', 'Peak: the top of a jump, where the speed is about 0.'],
  teach: ['Roll a ball up a ramp or toss one up. Ask where it is slowest. Write the speeds 5, 4, 3, 2, 1, 0, -1, -2 on the board as it moves.', 'Build the fall without a ground test. The sprite sinks to the bottom of the stage. Show speed y on the stage and watch it keep shrinking.', 'Add the ground test, first without setting speed y to 0. Jump and see that nothing works. Let the class find the missing block.', 'Change gravity from -1 to -0.3 and then -3. Ask for a planet name for each one.'],
  watch: ['speed y is never set back to 0 on the ground, so the sprite seems glued down. Show the variable on the stage to see it.', 'Gravity changes y directly, not speed y. The sprite then falls at one steady speed.', 'The test asks if y equals the ground. A fast fall jumps past that exact number, so use less than.'],
  ask: ['What is speed y at the very top of a jump? About 0.', 'Why set y to the ground line after a landing? The last step often goes a bit below the line.', 'How do you make the moon? Use a smaller gravity number.'],
  support: 'Give the falling loop ready made and let the child write only the ground test and the jump key.',
  stretch: 'Add a spring that sets speed y to 22 when the sprite lands on it.',
  homework: 'Make a ball bounce: when it hits the ground, set speed y to a smaller positive number in place of 0.',
  easy: {
    title: 'Jumping Frog', story: 'Dragonflies zip over the bushes. The frog must leap at the right moment to catch one.', how: 'Press space to jump. Catch dragonflies.',
    backdrops: ['Blue Sky'], vars: { 'speed y': 0, caught: 0 }, show: ['caught', 'speed y'],
    sprites: [
      { name: 'Frog', from: 'Frog', x: 0, y: -110, size: 90, sounds: ['Boing'], code: `
when green flag clicked
go to x: 0 y: -110
set [speed y] to 0
set [caught] to 0
forever
  if <<key [space] pressed?> and <(y position) = -110>> then
    set [speed y] to 16
    start sound [Boing]
  end
  change y by (speed y)
  change [speed y] by -1
  if <(y position) < -110> then
    set y to -110
    set [speed y] to 0
  end
end` },
      { name: 'Dragonfly', from: 'Dragonfly', x: -200, y: 30, size: 32, rot: 'left-right', sounds: ['Chomp'], code: `
when green flag clicked
forever
  go to x: -210 y: 30
  show
  repeat until <(x position) > 205>
    change x by 5
    if <touching [Frog] ?> then
      start sound [Chomp]
      change [caught] by 1
      hide
      set x to 210
    end
  end
  hide
  wait (pick random 1 to 2) seconds
end` }
    ],
    steps: [
      { title: 'Set the start', do: 'On the flag, put the frog at y -110 and set speed y and caught to 0.' },
      { title: 'Add gravity', do: 'In a forever loop, move the frog by speed y, then take 1 away from the speed.', code: 'change y by (speed y)\nchange [speed y] by -1' },
      { title: 'Make the ground solid', do: 'If the frog is below -110, put it back on -110 and stop its speed.' },
      { title: 'Jump', do: 'At the top of the loop, test for the space key and for standing on the ground. Then give the frog a big speed.', code: 'if <<key [space] pressed?> and <(y position) = -110>> then\n  set [speed y] to 16\nend' },
      { title: 'Send dragonflies', do: 'Let the dragonfly cross the stage at y 30. When it touches the frog, add 1 to caught and end its trip.' }
    ],
    play: [['is', 's("Frog").y === -110 && v("caught") === 0', 'starts on the ground'], ['key', 'space', 0.1], ['wait', 0.2], ['is', 's("Frog").y > -40', 'space makes it jump'], ['wait', 1.3], ['is', 's("Frog").y === -110 && v("speed y") <= 0', 'gravity brings it back to the ground'], ['flag'], ['wait', 1.0], ['down', 'space'], ['wait', 0.25], ['up', 'space'], ['shot'], ['wait', 0.6], ['is', 'v("caught") === 1', 'a well timed jump catches once'], ['flag'], ['is', 'v("caught") === 0', 'resets']]
  },
  tough: {
    title: 'Moon Jumper', story: 'Dot the space dog hunts coins on three worlds. Each world pulls with a different gravity, and the air tank only lasts 60 seconds.', how: 'Left and right arrows walk. Space jumps, and a second press in the air jumps again. Take 4 coins, then reach the rocket.',
    backdrops: ['Moon', 'Space City 2', 'Space City 1'], vars: { planet: 1, coins: 0, air: 60, gravity: 0.5 }, lists: { pulls: [0.5, 0.8, 1.1] }, show: ['planet', 'coins', 'air'],
    stage: { code: `
when I receive [land]
switch backdrop to (planet)
set [gravity] to (item (planet) of [pulls])

when green flag clicked
set [air] to 60
repeat until <<(air) = 0> or <(planet) = 4>>
  wait 1 seconds
  change [air] by -1
end
if <(air) = 0> then
  broadcast [no air]
end` },
    sprites: [
      { name: 'Rocket', from: 'Rocketship', x: 185, y: -75, size: 55, visible: false, sounds: ['Space Flyby'], code: `
when I receive [land]
hide
go to x: 185 y: -75
wait until <(coins) = 4>
show
wait until <touching [Dot] ?>
start sound [Space Flyby]
change [planet] by 1
if <(planet) = 4> then
  broadcast [win]
else
  set [coins] to 0
  broadcast [land]
end` },
      { name: 'Coin', from: 'Ball', x: 40, y: -20, size: 60, costume: 'ball-a', sounds: ['Coin'], code: `
when I receive [land]
show
repeat until <(coins) = 4>
  go to x: (pick random -190 to 120) y: (pick random -60 to (round (((90) / (gravity)) - 110)))
  wait until <touching [Dot] ?>
  start sound [Coin]
  change [coins] by 1
end
hide` },
      { name: 'Dot', from: 'Dot', x: -180, y: -110, size: 55, rot: 'left-right', vars: { 'speed y': 0, jumps: 0 }, sounds: ['Jump', 'Win', 'Lose'], code: `
when green flag clicked
set [planet] to 1
set [coins] to 0
broadcast [land]
forever
  change [speed y] by ((0) - (gravity))
  change y by (speed y)
  if <(y position) < -110> then
    set y to -110
    set [speed y] to 0
    set [jumps] to 0
  end
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by 5
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by -5
  end
end

when green flag clicked
forever
  wait until <key [space] pressed?>
  if <(jumps) < 2> then
    change [jumps] by 1
    set [speed y] to 11
    start sound [Jump]
  end
  wait until <not <key [space] pressed?>>
end

when I receive [land]
go to x: -180 y: -110
set [speed y] to 0
set [jumps] to 0

when I receive [win]
start sound [Win]
say (join [Three worlds! Air left: ] (air)) for 3 seconds
stop [all]

when I receive [no air]
start sound [Lose]
say [Out of air! Back to the ship.] for 2 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Build the fall', do: 'Give Dot a speed y of her own. In a forever loop, take gravity away from the speed, move by the speed, and stop at y -110.', code: 'change [speed y] by ((0) - (gravity))\nchange y by (speed y)' },
      { title: 'Walk', do: 'Add left and right inside the same loop so Dot can steer in the air too.' },
      { title: 'Jump twice, not more', do: 'In a second script, wait for a press, check that jumps is under 2, then jump. Wait for the key to be let go. Landing sets jumps back to 0.', code: 'wait until <key [space] pressed?>\nwait until <not <key [space] pressed?>>' },
      { title: 'Change the planet', do: 'When the stage hears land, it shows the right backdrop and reads the gravity from the list called pulls.' },
      { title: 'Place reachable coins', do: 'Pick a random height, but use the gravity to work out the highest place Dot can reach. Low gravity allows higher coins.' },
      { title: 'Fly on', do: 'The rocket shows at 4 coins. Touching it sets coins to 0 first, then sends land for the next planet.' },
      { title: 'Win or run out of air', do: 'After planet 3 send win. Count the air down each second and send no air at 0.' }
    ],
    hints: ['If the second jump never works, check that jumps goes back to 0 only on the ground, not on every pass.', 'Holding space should not use both jumps. The script must wait until the key is not pressed.', 'If the rocket shows at once on planet 2, coins was still 4. Reset it before you broadcast land.'],
    play: [['is', 'v("planet") === 1 && v("air") === 60 && v("gravity") === 0.5', 'starts on the moon'], ['is', '!s("Rocket").visible', 'rocket waits'], ['key', 'space', 0.07], ['wait', 0.4], ['is', '(window.h1 = s("Dot").y) > -60', 'first jump'], ['key', 'space', 0.07], ['is', 'v("jumps") === 2 && v("speed y") > 8', 'second jump in the air'], ['wait', 0.2], ['shot'], ['key', 'space', 0.07], ['is', 'v("speed y") < 9 && v("jumps") === 2', 'no third jump'], ['wait', 4], ['is', 's("Dot").y === -110 && v("jumps") === 0', 'lands and gets its jumps back'], ['set', 'coins', 3], ['wait', 0.2], ['is', '!s("Rocket").visible', 'three coins are not enough'], ['set', 'coins', 4], ['wait', 0.2], ['is', 's("Rocket").visible', 'rocket shows at 4'], ['put', 'Dot', 185, -100], ['wait', 0.4], ['is', 'v("planet") === 2 && v("coins") === 0 && v("gravity") === 0.8 && backdrop() === "Space City 2"', 'next world has more gravity'], ['is', '!s("Rocket").visible && s("Dot").x < -150', 'rocket hides and Dot starts again'], ['set', 'planet', 3], ['set', 'coins', 4], ['wait', 0.2], ['put', 'Dot', 185, -100], ['wait', 0.4], ['is', 's("Dot").saying.startsWith("Three worlds")', 'wins after three worlds'], ['flag'], ['is', 'v("planet") === 1 && v("coins") === 0 && v("air") === 60', 'plays again cleanly'], ['set', 'air', 1], ['wait', 1.3], ['is', 's("Dot").saying.startsWith("Out of air")', 'loses with no air']]
  },
  questions: [
    { l: 1, q: 'What does gravity change on every pass of the loop?', a: ['The up and down speed', 'The size of the sprite', 'The ground line', 'The jump key'], why: 'Gravity takes a little from speed y, and speed y moves the sprite.' },
    { l: 1, q: 'speed y is -6. Which way does change y by (speed y) move the sprite?', a: ['Down', 'Up', 'Left', 'It stays still'], why: 'A negative change in y moves a sprite down.' },
    { l: 1, q: 'What is the up and down speed at the very top of a jump?', a: ['About 0', 'The highest it can be', 'Always 10', 'The same as gravity'], why: 'The sprite has stopped going up and has not started to fall.' },
    { l: 1, q: 'Which two things must happen when a sprite lands?', a: ['Fix y and set the speed to 0', 'Hide it and change the size', 'Turn around and jump again', 'Set gravity and x to 0'], why: 'The place must be on the line and the fall must end.' },
    { l: 2, q: 'What is speed y after this runs?', code: 'set [speed y] to 10\nrepeat 4\n  change [speed y] by -3\nend', prove: ['v("speed y")'], a: ['-2', '-12', '2', '7'], why: '10 minus 3 four times is 10 minus 12, which is -2. The sprite is now falling.' },
    { l: 2, q: 'The sprite starts at y 0. Where is it at the end?', code: 'set y to 0\nset [speed y] to 5\nrepeat 5\n  change y by (speed y)\n  change [speed y] by -1\nend', prove: ['s("Cat").y'], a: ['15', '5', '25', '0'], why: 'It moves 5, 4, 3, 2 and 1. Those add up to 15.' },
    { l: 2, q: 'Two worlds use the same jump speed. On which one does the sprite go highest?', a: ['Gravity 0.3', 'Gravity 1', 'Gravity 2', 'All the same height'], why: 'A small gravity takes longer to use up the jump speed, so the sprite rises for longer.' },
    { l: 2, q: 'How does this sprite fall?', code: 'forever\n  change y by -4\nend', a: ['At one steady speed', 'Faster and faster', 'Slower and slower', 'Up first, then down'], why: 'The change is always -4. Nothing changes the speed, so there is no gravity here.' },
    { l: 2, q: 'Why does the landing test use less than and not equals?', code: 'if <(y position) < -120> then\n  set y to -120\nend', a: ['A fast fall can skip the exact number', 'Equals only works with words', 'Less than makes the sprite fall slower', 'y position can never be -120'], why: 'The sprite may go from -115 to -124 in one step, so y never equals -120.' },
    { l: 3, q: 'The sprite lands, but then space does almost nothing. What is missing?', code: 'if <(y position) < -120> then\n  set y to -120\nend', a: ['set speed y to 0', 'set gravity to 0', 'show', 'wait 1 seconds'], why: 'The speed keeps getting more negative while the sprite stands there.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [passes] to 0\nset [speed y] to 8\nrepeat until <(speed y) = 0>\n  change [speed y] by -2\n  change [passes] by 1\nend\nsay (passes)', prove: ['s("Cat").saying'], a: ['4', '8', '2', '3'], why: 'The speeds are 6, 4, 2 and 0, so the loop runs four times before the peak.' },
    { l: 3, q: 'A double jump must stop at two. Which test is right, if landing sets jumps to 0?', a: ['jumps < 2, then add 1', 'jumps > 2, then add 1', 'jumps = 2, then set it to 0', 'jumps < 3, then add 1'], why: 'With 0 and 1 the test is true, so two jumps are allowed. At 2 it is false.' },
    { l: 3, q: 'Holding space uses up both jumps at once. What is the best fix?', a: ['Wait until the key is let go', 'Allow four jumps in the air', 'Make gravity much bigger', 'Use a different backdrop'], why: 'The loop asks many times while the key is down. Waiting for the release makes one press one jump.' },
    { l: 3, q: 'What is the biggest y this sprite reaches?', code: 'set y to 0\nset [top] to 0\nset [speed y] to 6\nrepeat 10\n  change y by (speed y)\n  change [speed y] by -2\n  if <(y position) > (top)> then\n    set [top] to (y position)\n  end\nend', prove: ['v("top")'], a: ['12', '6', '20', '60'], why: 'It rises 6, then 4, then 2, which is 12. After that the speed is 0 and then negative.' }
  ]
}
