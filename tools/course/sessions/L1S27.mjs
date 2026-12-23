export default {
  id: 'L1S27', title: 'Smooth controls', concept: 'Key pressed inside forever, diagonals and speed',
  goals: ['I can explain why a key hat moves in jerks and key pressed moves smoothly.', 'I can move in eight directions by using four separate ifs.', 'I can change how fast a sprite feels by changing one number.'],
  hook: 'Hold down a letter in a text box. One letter appears, then there is a gap, then many letters run out. Your sprite did the same with key hats. Today we get rid of that gap.',
  explain: [
    "A hat such as **when right arrow key pressed** waits for the keyboard to send the key. While you hold it, the keyboard sends it once, takes a short break and then repeats. That is why the sprite jerks.",
    "The **key pressed?** block is a question: is this key down right now? Inside **forever** it is asked again on every pass, so the sprite starts at once and glides along for as long as you hold the key.",
    "Use one **if** for each key. If you hold up and right together, both ifs are true and the sprite moves on a slant. That gives you 8 directions with 4 keys.",
    "The number in the move is the **speed**. A small number feels heavy and calm, a large one feels fast. A chaser with a smaller number than the player can be escaped, but only if you keep moving."
  ],
  why: 'Players feel the controls before they notice anything else. Smooth controls make even a tiny game feel like a real one.',
  blocks: ['key () pressed?', 'if <> then', 'forever', 'change x by ()', 'change y by ()', 'point towards ()', 'move () steps'],
  examples: [
    { title: 'Smooth to the right', code: 'when green flag clicked\nforever\n  if <key [right arrow] pressed?> then\n    change x by 5\n  end\nend', note: 'Hold the key: there is no gap after the first step.' },
    { title: 'Walk or run', code: 'when green flag clicked\nforever\n  if <key [d] pressed?> then\n    change x by 3\n    if <key [space] pressed?> then\n      change x by 4\n    end\n  end\nend', note: 'D alone moves 3. With space as well it moves 3 and then 4 more, which is 7.' },
    { title: 'Still the job of a hat', code: 'when [h] key pressed\nstart sound [Car Horn]', note: 'One press, one honk. A hat is the right tool when something should happen once.' }
  ],
  vocab: ['Smooth control: movement that starts at once and has no gaps.', 'Diagonal: on a slant, such as up and right together.', 'Speed: how far a sprite moves in one round of the loop.'],
  teach: ['Put two sprites side by side, one with a key hat and one with key pressed in forever. Hold the same key and watch the race.', 'Hold up and right together and let the child explain from the code why the sprite moves on a slant.', 'Change the 5 to 2 and then to 12. Ask for a word for each one, such as heavy, normal or wild.', 'Sort actions into two groups: hold it (walk, fly) and press it once (honk, jump). Match each group to key pressed or a key hat.'],
  watch: ['The if is not inside forever, so the key is checked only once, right after the flag.', 'The four ifs are stacked inside each other, so the sprite moves only when all keys are down. Place them one under the other.', 'The hat blocks are still there together with the new loop, so the sprite moves twice. Remove the old scripts.'],
  ask: ['Which block is better for a jump sound, a hat or key pressed in forever? A hat, because it should play once.', 'What happens when left and right are held together? Both run and cancel out, so the sprite stays.', 'How can a slow chaser still be dangerous? It never stops, and the player has to turn and go back.'],
  support: 'Build the if for the right arrow together. The child duplicates it three times and changes only the key and the number.',
  stretch: 'Make the turbo cost something: while space is held, the swimmer also gets a little bigger and is easier to catch. It shrinks again when space is let go.',
  homework: 'Play any game at home for five minutes. List three things you hold a key or button for, and three things you press once.',
  easy: {
    title: 'Hoverboard Glide', story: 'Robo got a hoverboard and wants to float through the neon tunnel without a single jerk.', how: 'Hold the arrow keys to glide. Hold two keys to go on a slant. Press H to honk.',
    backdrops: ['Neon Tunnel'],
    sprites: [
      { name: 'Board', from: 'Paddle', x: 0, y: -80, size: 110, sounds: ['Car Horn'], give: 'when green flag clicked\ngo to x: 0 y: -80', code: `
when green flag clicked
forever
  if <key [right arrow] pressed?> then
    change x by 6
  end
  if <key [left arrow] pressed?> then
    change x by -6
  end
  if <key [up arrow] pressed?> then
    change y by 6
  end
  if <key [down arrow] pressed?> then
    change y by -6
  end
end

when [h] key pressed
start sound [Car Horn]` },
      { name: 'Robo', from: 'Pico', x: 0, y: -25, size: 80, costume: 'pico-a', code: `
when green flag clicked
forever
  go to [Board]
  change y by 58
  switch costume to [pico-a]
  if <key [up arrow] pressed?> then
    switch costume to [pico-c]
  end
end` }
    ],
    steps: [
      { title: 'Ask about one key', do: 'On the board, put an if with key right arrow pressed? inside forever. Change x by 6 when it is true.', code: 'if <key [right arrow] pressed?> then\n  change x by 6\nend' },
      { title: 'Add three more keys', do: 'Duplicate the if for left, up and down. Keep all four one under the other.' },
      { title: 'Put Robo on the board', do: 'Robo goes to the board again and again and then moves up 58, so his feet stand on it.', code: 'forever\n  go to [Board]\n  change y by 58\nend' },
      { title: 'Compare', do: 'Add the H key as a hat that honks. Hold H, then hold an arrow. Notice the difference between press once and hold.' }
    ],
    play: [['is', 's("Board").x === 0 && s("Board").y === -80', 'starts at the bottom'], ['key', 'right arrow', 0.5], ['is', 's("Board").x > 60', 'holding glides on'], ['is', 'Math.abs(s("Robo").x - s("Board").x) < 8', 'Robo rides along'], ['put', 'Board', 0, -80], ['down', 'up arrow'], ['down', 'left arrow'], ['wait', 0.4], ['shot'], ['is', 's("Board").x < -40 && s("Board").y > -40', 'diagonal works'], ['up', 'up arrow'], ['up', 'left arrow'], ['key', 'h'], ['is', 'played().filter((x) => x === "Car Horn").length === 1', 'one press, one honk']]
  },
  tough: {
    title: 'Shark Chase', story: 'Three starfish were washed off the boat. Swim down, touch each one so it floats back on deck, and do not let the shark bite your fins.', how: 'Hold the arrow keys to swim in 8 directions. Hold space for turbo, but the noise makes the shark faster too. The shark cannot reach the surface.',
    backdrops: ['Underwater 1', 'Beach Malibu'],
    sprites: [
      { name: 'Boat', from: 'Sailboat', x: -150, y: 130, size: 60, sounds: ['Win'], code: `
when green flag clicked
switch backdrop to [Underwater 1]
go to x: -150 y: 130
wait until <touching [Red Star] ?>
wait until <touching [Blue Star] ?>
wait until <touching [Gold Star] ?>
switch backdrop to [Beach Malibu]
start sound [Win]
glide 1 secs to x: -20 y: 40` },
      ...[['Red Star', 33, 190, 100, -190], ['Blue Star', 165, -190, -130, -150], ['Gold Star', 61, 60, -145, -110]].map(([name, col, x, y, bx]) => ({ name, from: 'Starfish', x, y, size: 32, sounds: ['Collect'], code: `
when green flag clicked
set [color] effect to ${col}
go to x: ${x} y: ${y}
show
wait until <touching [Diver] ?>
start sound [Collect]
next costume
glide 0.6 secs to x: ${bx} y: 105

when backdrop switches to [Beach Malibu]
hide` })),
      { name: 'Diver', from: 'Diver2', x: -60, y: 100, size: 50, rot: 'left-right', sounds: ['Oops'], code: `
when green flag clicked
go to x: -60 y: 100
point in direction 90
show
forever
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by 4
    if <key [space] pressed?> then
      change x by 3
    end
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by -4
    if <key [space] pressed?> then
      change x by -3
    end
  end
  if <key [up arrow] pressed?> then
    change y by 4
    if <key [space] pressed?> then
      change y by 3
    end
  end
  if <key [down arrow] pressed?> then
    change y by -4
    if <key [space] pressed?> then
      change y by -3
    end
  end
end

when green flag clicked
wait until <touching [Shark] ?>
stop [other scripts in sprite]
start sound [Oops]
say [My fins! Click the flag to try again.] for 2 seconds
stop [all]

when backdrop switches to [Beach Malibu]
stop [other scripts in sprite]
hide` },
      { name: 'Shark', from: 'Shark 2', x: 170, y: -90, size: 60, rot: 'left-right', costume: 'shark2-a', code: `
when green flag clicked
go to x: 170 y: -90
switch costume to [shark2-a]
show
forever
  point towards [Diver]
  move 2.5 steps
  if <key [space] pressed?> then
    move 2 steps
  end
  if <(y position) > 55> then
    set y to 55
  end
end

when green flag clicked
wait until <touching [Diver] ?>
switch costume to [shark2-b]
start sound [Bite]

when backdrop switches to [Beach Malibu]
stop [other scripts in sprite]
hide` }
    ],
    steps: [
      { title: 'Swim in 8 directions', do: 'Four ifs, one for each arrow key, change x or y by 4 inside one forever loop.' },
      { title: 'Add the turbo', do: 'Inside each if, ask if space is pressed as well. If it is, move 3 more.', code: 'if <key [right arrow] pressed?> then\n  point in direction 90\n  change x by 4\n  if <key [space] pressed?> then\n    change x by 3\n  end\nend' },
      { title: 'Let the shark hunt', do: 'The shark points towards the diver and moves 2.5 steps in a forever loop. It must be slower than the diver.', code: 'forever\n  point towards [Diver]\n  move 2.5 steps\nend' },
      { title: 'Build a safe surface', do: 'An if on y position keeps the shark below 55. While space is held, let it move 2 steps more.' },
      { title: 'Send the starfish home', do: 'Each starfish waits for the diver and then glides to its own place on the boat.' },
      { title: 'Win when all three are back', do: 'The boat waits for the red, the blue and the gold star, one after the other. The order in which you collect them does not matter.', code: 'wait until <touching [Red Star] ?>\nwait until <touching [Blue Star] ?>\nwait until <touching [Gold Star] ?>' },
      { title: 'Lose with a bite', do: 'The diver waits until the shark touches it, stops its own controls, speaks and then stops the game.' }
    ],
    hints: ['Is the shark too hard to escape? Compare the two numbers. The diver has 4, so the shark needs less than 4.', 'If the diver keeps swimming after the bite, use stop other scripts in sprite.', 'Three waits in a row work in any order, because a starfish on the deck keeps touching the boat.'],
    play: [['is', 's("Diver").x === -60 && s("Red Star").x === 190', 'starts at the surface'], ['down', 'right arrow'], ['wait', 0.5], ['is', 's("Diver").x > -15 && s("Diver").x < 25', 'normal speed'], ['down', 'down arrow'], ['wait', 0.2], ['is', 's("Diver").y < 90', 'diagonal'], ['up', 'down arrow'], ['up', 'right arrow'], ['put', 'Diver', -60, 110], ['down', 'space'], ['down', 'right arrow'], ['wait', 0.5], ['is', 's("Diver").x > 35', 'turbo is faster'], ['up', 'space'], ['up', 'right arrow'], ['put', 'Diver', -100, 120], ['wait', 3], ['is', 's("Shark").y <= 55 && running()', 'the surface is safe'], ['shot'], ['put', 'Diver', 60, -145], ['wait', 0.1], ['put', 'Diver', -190, -130], ['wait', 0.1], ['put', 'Diver', 190, 100], ['wait', 0.1], ['is', 'backdrop() === "Underwater 1"', 'not yet won'], ['put', 'Diver', -30, 130], ['wait', 1.2], ['is', 'backdrop() === "Beach Malibu" && !s("Shark").visible && !s("Diver").visible', 'three starfish win'], ['flag'], ['is', 's("Shark").visible && s("Diver").visible && s("Gold Star").y === -145 && backdrop() === "Underwater 1"', 'resets'], ['put', 'Diver', 150, -80], ['wait', 0.3], ['is', 'played().includes("Oops") && s("Diver").saying !== ""', 'the shark bites'], ['wait', 2.3], ['is', '!running()', 'the game ends']]
  },
  questions: [
    { l: 1, q: 'What does the key pressed? block tell you?', a: ['If a key is down right now', 'How often a key was used', 'Which key comes next', 'How long the keyboard is'], why: 'It is a true or false question about this moment.' },
    { l: 1, q: 'Where must the key check go for smooth movement?', a: ['Inside a forever loop', 'Under a wait block', 'On the backdrop', 'Inside repeat 1'], why: 'The question has to be asked again and again.' },
    { l: 1, q: 'How many directions can you get from the four arrow keys with four separate ifs?', a: ['8', '4', '2', '16'], why: 'Four straight ones and four slanted ones, when two keys are held together.' },
    { l: 1, q: 'Which action fits a when key pressed hat best?', a: ['Honk once', 'Walk while held', 'Fly while held', 'Swim on a slant'], why: 'A honk should happen once for each press.' },
    { l: 2, q: 'You hold up and right together. How does the sprite move?', code: 'forever\n  if <key [up arrow] pressed?> then\n    change y by 5\n  end\n  if <key [right arrow] pressed?> then\n    change x by 5\n  end\nend', a: ['On a slant, up and right', 'Only up', 'Only right', 'It does not move'], why: 'Both ifs are true in every round, so x and y both grow.' },
    { l: 2, q: 'No key is held while this runs. What is x at the end?', code: 'when green flag clicked\nset x to 10\nrepeat 5\n  if <key [right arrow] pressed?> then\n    change x by 10\n  end\n  change x by 1\nend', prove: ['s("Cat").x'], a: ['15', '65', '60', '10'], why: 'The if is skipped 5 times. change x by 1 stands outside it and runs 5 times.' },
    { l: 2, q: 'Left and right are held together. What happens?', code: 'forever\n  if <key [left arrow] pressed?> then\n    change x by -4\n  end\n  if <key [right arrow] pressed?> then\n    change x by 4\n  end\nend', a: ['The sprite stays where it is', 'The sprite moves right', 'The sprite moves left', 'The script stops'], why: 'Minus 4 and plus 4 cancel out in every round.' },
    { l: 2, q: 'The player moves 5 and the chaser moves 5 in each round. Why is that hard?', a: ['The gap never gets bigger', 'The chaser cannot turn', 'The player cannot move', 'The chaser stops at walls'], why: 'With the same speed you can never get further away, and every turn brings the chaser closer.' },
    { l: 2, q: 'A child holds the right arrow. Why does this sprite pause after the first step?', code: 'when [right arrow] key pressed\nchange x by 10', a: ['The keyboard waits before it repeats', 'The number 10 is too big', 'The sprite is at the edge', 'A hat works only one time'], why: 'The hat needs a new signal from the keyboard for each step.' },
    { l: 3, q: 'How fast does the sprite move per round when D and space are both held?', code: 'forever\n  if <key [d] pressed?> then\n    change x by 4\n    if <key [space] pressed?> then\n      change x by 5\n    end\n  end\nend', a: ['9', '5', '4', '20'], why: 'First 4 and then 5 more, which is 9.' },
    { l: 3, q: 'What happens with this script when only the right arrow is held?', code: 'forever\n  if <key [up arrow] pressed?> then\n    change y by 5\n    if <key [right arrow] pressed?> then\n      change x by 5\n    end\n  end\nend', a: ['Nothing, up must be held as well', 'It moves right', 'It moves up and right', 'It moves up only'], why: 'The second if sits inside the first one, so it is skipped when up is not held.' },
    { l: 3, q: 'The right arrow is held for one second, then let go. Does x go back to 0 after that?', code: 'when green flag clicked\nset x to 0\nforever\n  if <key [right arrow] pressed?> then\n    set x to 80\n  end\nend', prove: ['"No, x stays at " + s("Cat").x', 2, [['right arrow', 1]]], a: ['No, x stays at 80', 'Yes, x is 0 again', 'No, x stays at 2400', 'Yes, but only slowly'], why: 'Nothing in the script sets x back. A normal value would have to come before the if.' },
    { l: 3, q: 'The horn should sound once per press, but it rattles like a machine. What is the best fix?', code: 'forever\n  if <key [h] pressed?> then\n    start sound [Car Horn]\n  end\nend', a: ['Use a when h key pressed hat', 'Make the horn sound louder', 'Move the if out of the loop', 'Add a second if for the h key'], why: 'The loop starts the sound again and again while H is held. Out of the loop it would be checked only once.' },
    { l: 3, q: 'A swimmer moves 6 per round and a shark 4. The shark starts 40 behind. How far apart are they after 10 rounds of swimming straight away?', a: ['60', '20', '40', '100'], why: 'The gap grows by 2 per round. 10 times 2 is 20, and 40 plus 20 is 60.' }
  ]
}
