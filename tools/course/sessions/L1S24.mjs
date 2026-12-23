export default {
  id: 'L1S24', title: 'Sensing a touch', concept: 'Touching a sprite, an edge or a color',
  goals: ['I can check if one sprite is touching another.', 'I can keep checking by putting the test inside a forever loop.', 'I can make one touch count only once.'],
  hook: 'Close your eyes and walk your hand along the table until it touches your cup. You were asking the same question again and again: am I touching it yet?',
  explain: [
    "The **touching** block asks a yes or no question. It has pointed ends because the answer is only ever true or false, so it fits inside **if**, **wait until** and **repeat until**.",
    "One question is not enough. If the test runs once, right after the green flag, the sprites have not met yet and the answer is no. Inside **forever**, Scratch asks many times every second, so no touch is missed.",
    "Asking that fast causes a new problem. A cat that stands on a star for one second is asked many times, and every yes adds another point. Move the star away at once, or **wait until not touching**, and one touch counts once."
  ],
  why: 'Collecting coins, hitting walls, opening doors and losing lives are all the same question: is this touching that?',
  blocks: ['touching ()?', 'if <> then', 'forever', 'wait until <>', 'not <>', 'go to [random position]'],
  examples: [
    { title: 'Ask again and again', code: 'when green flag clicked\nforever\n  if <touching [Star] ?> then\n    start sound [Pop]\n  end\nend', note: 'Without forever, the question is asked once and never again.' },
    { title: 'One touch, one point', code: 'when green flag clicked\nset [score] to 0\nforever\n  wait until <touching [Star] ?>\n  change [score] by 1\n  wait until <not <touching [Star] ?>>\nend', note: 'The second wait holds the script until the sprites part.' },
    { title: 'Stop at the edge', code: 'when green flag clicked\npoint in direction 90\nrepeat until <touching [edge] ?>\n  move 5 steps\nend\nsay [Made it!] for 2 seconds', note: 'The edge of the stage can be touched too.' }
  ],
  vocab: ['Sensing: a sprite finding out what is happening around it.', 'Boolean: an answer that is only true or false.', 'Collision: the moment two sprites touch.'],
  teach: ['Put a cat and an apple on the stage. Click a lone touching block with the sprites apart, then together, and read out false and true.', 'Build the test without forever, press the flag and drag the cat onto the apple. Nothing happens. Ask why before you add the loop.', 'Add change score by 1 and let the cat rest on the apple. Watch the score race, and ask how to make it count once.', 'Fix it in two ways: move the apple away, then wait until not touching. Talk about when each one is better.'],
  watch: ['The test sits outside the loop, so it runs once. Trace the script with a finger and say when the question is asked.', 'The script is on the wrong sprite and asks if the star touches the star. Read it aloud with the name of the sprite in front.', 'Sprites that look apart still touch, because the costume has a stray dot. Check the costume.'],
  ask: ['Why does the touching block have pointed ends? Because it answers true or false.', 'What happens if you remove forever? The question is asked once and later touches are missed.', 'How do you stop one touch from scoring lots of points? Move the sprite away or wait until it is not touching.'],
  support: 'Give the forever and if blocks already joined, and let the child choose what goes in the pointed gap and what happens inside.',
  stretch: 'Make a fake star that takes away two points and hides for three seconds when touched.',
  homework: 'Add a second fruit that is worth 5 points but only stays in one place for two seconds.',
  easy: {
    title: 'Apple Picnic', story: 'The bear is hungry. Move over an apple to eat it, and a new one appears somewhere else.', how: 'Arrow keys move the bear.',
    backdrops: ['Forest'], vars: { apples: 0 }, show: ['apples'],
    sprites: [
      { name: 'Bear', from: 'Bear-walking', x: -150, y: -90, size: 45, rot: 'left-right', sounds: ['Chomp'], give: 'when green flag clicked\ngo to x: -150 y: -90', code: `
when green flag clicked
forever
  if <key [right arrow] pressed?> then
    point in direction 90
    move 6 steps
    next costume
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 6 steps
    next costume
  end
  if <key [up arrow] pressed?> then
    change y by 6
  end
  if <key [down arrow] pressed?> then
    change y by -6
  end
end` },
      { name: 'Apple', x: 100, y: -60, size: 80, sounds: ['Chomp'], code: `
when green flag clicked
set [apples] to 0
go to x: 100 y: -90
forever
  if <touching [Bear] ?> then
    start sound [Chomp]
    change [apples] by 1
    go to [random position]
  end
end` }
    ],
    steps: [
      { title: 'Move the bear', do: 'On the bear, build a forever loop with four key tests, one for each arrow.', code: 'if <key [right arrow] pressed?> then\n  point in direction 90\n  move 6 steps\nend' },
      { title: 'Ask the question', do: 'On the apple, use forever and if to ask whether it is touching the bear.', code: 'forever\n  if <touching [Bear] ?> then\n  end\nend' },
      { title: 'Eat it', do: 'Inside the if, play a sound and change apples by 1.' },
      { title: 'Make it count once', do: 'Send the apple to a random position right after it scores.', code: 'go to [random position]' }
    ],
    play: [['is', 'v("apples") === 0', 'starts at 0'], ['key', 'right arrow', 1], ['is', 's("Bear").x > 0', 'bear walks right'], ['put', 'Bear', 100, -90], ['wait', 0.4], ['is', 'v("apples") >= 1 && v("apples") < 4', 'one touch counts about once'], ['put', 'Bear', -60, -80], ['shot'], ['is', 's("Apple").x !== 100', 'apple moved away']]
  },
  tough: {
    title: 'Museum Heist', story: 'Grab all five crystals and escape through the door. The guard paces the hall, and the door stays shut until you have every crystal.', how: 'Arrow keys move the cat. Reach the door with 5 crystals to win.',
    backdrops: ['Castle 1', 'Party'], vars: { crystals: 0, lives: 3 }, show: ['crystals', 'lives'],
    sprites: [
      { name: 'Cat', from: 'Cat', x: -205, y: -120, size: 45, rot: 'left-right', sounds: ['Boing'], code: `
when green flag clicked
switch backdrop to [Castle 1]
set [lives] to 3
go to x: -205 y: -120
show
forever
  if <key [right arrow] pressed?> then
    point in direction 90
    move 5 steps
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 5 steps
  end
  if <key [up arrow] pressed?> then
    change y by 5
  end
  if <key [down arrow] pressed?> then
    change y by -5
  end
end

when green flag clicked
forever
  wait until <touching [Guard] ?>
  start sound [Boing]
  change [lives] by -1
  go to x: -205 y: -120
  if <(lives) = 0> then
    say [Caught!] for 2 seconds
    stop [all]
  end
  wait until <not <touching [Guard] ?>>
end` },
      { name: 'Guard', from: 'Knight', x: 0, y: 60, size: 70, rot: 'left-right', code: `
when green flag clicked
go to x: 0 y: 120
show
forever
  glide 1.5 secs to x: 0 y: -120
  glide 1.5 secs to x: 0 y: 120
end

when backdrop switches to [Party]
hide` },
      { name: 'Crystal', x: 100, y: 100, sounds: ['Collect'], code: `
when green flag clicked
set [crystals] to 0
go to x: 100 y: 100
show
repeat until <(crystals) = 5>
  if <touching [Cat] ?> then
    start sound [Collect]
    change [crystals] by 1
    go to x: (pick random -180 to 180) y: (pick random -120 to 120)
  end
end
hide` },
      { name: 'Door', from: 'Button2', x: 205, y: -110, size: 90, sounds: ['Win'], code: `
when green flag clicked
go to x: 205 y: -110
switch costume to [button2-b]
wait until <(crystals) = 5>
switch costume to [button2-a]
wait until <touching [Cat] ?>
switch backdrop to [Party]
play sound [Win] until done
stop [all]` }
    ],
    steps: [
      { title: 'Move the cat', do: 'Give the cat arrow key controls and a starting place.' },
      { title: 'Send the guard on patrol', do: 'Make the guard glide up and down for ever.', code: 'forever\n  glide 1.5 secs to x: 0 y: -120\n  glide 1.5 secs to x: 0 y: 120\nend' },
      { title: 'Collect five crystals', do: 'Move the crystal each time the cat touches it, and hide it after the fifth.' },
      { title: 'Lose one life per hit', do: 'On the cat, wait until it touches the guard, take one life, go back to the start, then wait until it is clear.' },
      { title: 'Lock the door', do: 'The door waits for five crystals before it asks whether the cat is there.', code: 'wait until <(crystals) = 5>\nwait until <touching [Cat] ?>' },
      { title: 'Win and lose', do: 'Switch the backdrop when the cat escapes, and stop the game at 0 lives.' }
    ],
    hints: ['The crystal can use repeat until crystals = 5 in place of forever, so it knows when to hide.', 'Losing three lives at once? The cat is still touching the guard. Move it first, then wait until it is not touching.', 'The door needs two waits, one after the other. The order matters.'],
    play: [['is', 'v("lives") === 3 && v("crystals") === 0', 'resets'], ['put', 'Cat', 100, 100], ['wait', 0.2], ['is', 'v("crystals") >= 1', 'collects'], ['shot'], ['set', 'crystals', 4], ['put', 'Cat', 205, -110], ['wait', 0.3], ['is', 'backdrop() === "Castle 1"', 'door stays shut'], ['put', 'Cat', -205, 120], ['set', 'crystals', 5], ['wait', 0.3], ['is', '!s("Crystal").visible', 'crystal hides after five'], ['put', 'Cat', 0, 0], ['wait', 3.2], ['is', 'v("lives") === 2', 'one hit costs one life'], ['put', 'Cat', 205, -110], ['wait', 0.3], ['is', 'backdrop() === "Party"', 'wins at the door'], ['flag'], ['is', 'v("lives") === 3 && backdrop() === "Castle 1"', 'plays again cleanly']]
  },
  questions: [
    { l: 1, q: 'What kind of answer does the touching block give?', a: ['True or false', 'A number of steps', 'The name of a sprite', 'A color'], why: 'It is a yes or no question, so the answer is true or false.' },
    { l: 1, q: 'Which loop should hold a touch test in a game?', a: ['forever', 'repeat 1', 'repeat 10', 'No loop at all'], why: 'The game must keep asking for as long as it runs.' },
    { l: 1, q: 'Which of these can a sprite check that it is touching?', a: ['The edge of the stage', 'A variable', 'A sound', 'The green flag'], why: 'The menu lists the mouse-pointer, the edge and the other sprites.' },
    { l: 1, q: 'Where does the touching block fit?', a: ['In the pointed gap of an if block', 'Under the green flag hat block', 'In the round gap of a move block', 'At the very end of a script'], why: 'Pointed blocks fit pointed gaps.' },
    { l: 2, q: 'The cat touches the star two seconds after the flag is clicked. What does the score become?', code: 'when green flag clicked\nset [score] to 0\nif <touching [Star] ?> then\n  change [score] by 1\nend', a: ['0', '1', '2', '30'], why: 'The test runs once at the start, before the sprites meet.' },
    { l: 2, q: 'The cat rests on the star for a whole second. What happens to the score?', code: 'forever\n  if <touching [Star] ?> then\n    change [score] by 1\n  end\nend', a: ['It shoots up, far past 1', 'It goes up by exactly 1', 'It stays the same', 'It goes back to 0'], why: 'forever asks many times a second, and every answer is yes.' },
    { l: 2, q: 'Which block makes one touch count once?', a: ['wait until not touching', 'wait 0 seconds', 'repeat 30', 'stop all sounds'], why: 'The script pauses until the sprites part, so the next point needs a new touch.' },
    { l: 2, q: 'This script is on the Ghost. When does the sound play?', code: 'when green flag clicked\nwait until <touching [Cat] ?>\nstart sound [Pop]', a: ['The first time the ghost meets the cat', 'Every time the ghost meets the cat', 'As soon as the flag is clicked', 'It never plays'], why: 'wait until holds the script once. After the sound, the script is finished.' },
    { l: 2, q: 'How far does the sprite travel?', code: 'point in direction 90\nrepeat until <touching [edge] ?>\n  move 5 steps\nend', a: ['Until it reaches the edge', 'Exactly 5 steps', 'It does not move', 'It never stops'], why: 'The loop repeats the move until the answer becomes true.' },
    { l: 3, q: 'The player loses all 3 lives in one bump. What is the best fix?', code: 'forever\n  if <touching [Enemy] ?> then\n    change [lives] by -1\n  end\nend', a: ['Send the player back to the start after each hit', 'Start the game with 90 lives so it lasts longer', 'Take the if block out of the forever loop', 'Change lives by -3 instead of -1'], why: 'Moving away ends the touch, so the next loop answers no.' },
    { l: 3, q: 'What is the score at the end?', code: 'set [score] to 0\nrepeat 4\n  if <not <touching [edge] ?>> then\n    change [score] by 2\n  end\nend', prove: ['v("score")'], a: ['8', '2', '4', '0'], why: 'The sprite is in the middle, so not touching is true all 4 times: 4 times 2 is 8.' },
    { l: 3, q: 'The door must open only after the key is found. Which order works?', a: ['Wait for the key, then wait for the door', 'Wait for the door, then hide the key', 'Test the door once, then wait for the key', 'Test both in two scripts, then stop all'], why: 'The first wait blocks the second, so touching the door early does nothing.' },
    { l: 3, q: 'The cat runs this script and stays on the coin for a second. How many points are scored?', code: 'when green flag clicked\nset [score] to 0\nwait until <touching [Coin] ?>\nchange [score] by 1\nhide', a: ['1', '0', '2', '30'], why: 'wait until lets the script go on one time, so one point is added.' },
    { l: 3, q: 'A sprite is hidden. Another sprite asks if it is touching it. What is the answer?', a: ['Always false', 'Always true', 'True if they overlap', 'It depends on the layer'], why: 'Scratch does not count hidden sprites, so hiding a coin also stops it from scoring.' }
  ]
}
