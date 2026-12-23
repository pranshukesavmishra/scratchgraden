export default {
  id: 'L1S35', title: 'Follow the mouse', concept: 'Following a pointer, and keeping a distance',
  goals: ['I can make a sprite go to the mouse, glide to it or walk towards it.', 'I can use distance to so that a follower stops in time.', 'I can make a sprite run away by turning around.'],
  hook: 'Your shadow sticks to you. A puppy runs after you and stops at your feet. A pigeon flies off when you come close. Three ways to react to one moving thing.',
  explain: [
    "There are three ways to follow. **go to mouse-pointer** sticks to it at once. **glide to mouse-pointer** arrives a little late. **point towards** together with **move** walks after it at a steady speed.",
    "A glide looks where the mouse is **when it starts** and flies to that place. If the mouse moves on, the sprite finds out only at the next glide. This **lag** makes a net or a balloon feel heavy.",
    "A walking follower that has arrived starts to shake, because it steps over the pointer and turns again and again. **distance to** solves this: walk only if the distance is greater than 60.",
    "To **flee**, point towards the danger, turn 180 degrees and move. Do it only when the danger is near, and the animal looks calm at first and then startled."
  ],
  why: 'Pets, helpers, chasers and shy animals all use this idea. The numbers for speed and distance give each one its character.',
  blocks: ['go to [mouse-pointer]', 'glide () secs to [mouse-pointer]', 'point towards [mouse-pointer]', 'distance to ()', 'move () steps', 'if <> then else'],
  examples: [
    { title: 'Magic lantern', code: 'when green flag clicked\nforever\n  go to [mouse-pointer]\nend', note: 'The sprite sticks to the pointer with no lag at all.' },
    { title: 'A polite duckling', code: 'when green flag clicked\nset rotation style [left-right]\nforever\n  point towards [mouse-pointer]\n  if <(distance to [mouse-pointer]) > 80> then\n    move 3 steps\n  end\nend', note: 'It comes closer but always leaves a gap of about 80.' },
    { title: 'A shy snail', code: 'when green flag clicked\nforever\n  if <(distance to [mouse-pointer]) < 70> then\n    set size to 40 %\n  else\n    set size to 100 %\n  end\nend', note: 'It does not run. It gets small while the mouse is near.' }
  ],
  vocab: ['Mouse-pointer: the arrow you move with the mouse, or your finger on a tablet.', 'Lag: a short delay before something reacts.', 'Flee: to move away from danger.'],
  teach: ['Put three sprites on the stage, one for each way of following. Move the mouse in a circle and compare the three paths.', 'Let the child play the mouse and you play the follower. Stop one step before the child each time and ask how you knew when to stop.', 'Show the value of distance to mouse-pointer and read out the numbers while the mouse comes closer.', 'Turn a follower into a runaway by adding one block, turn 180 degrees. Let the child find out which one.'],
  watch: ['The follower shakes when it arrives. Add an if with a distance.', 'The follower walks on its head, because it points to the left. Set the rotation style to left-right.', 'A long glide is used for a fast reaction. The sprite cannot change its mind until the glide is over.'],
  ask: ['Which way of following has no lag? go to mouse-pointer.', 'Why does a follower shake at the end? It steps past the target and turns around again and again.', 'How do you make an animal braver? Use a smaller distance before it flees.'],
  support: 'Begin with go to mouse-pointer, which works at once. Then swap it for point towards and move, one change at a time.',
  stretch: 'Make a parade: the second animal follows the first one, and the third one follows the second, each with its own gap.',
  homework: 'Watch a pet, a pigeon or a small brother or sister. At what distance do they come closer, stay or move away? Write it as an if else.',
  easy: {
    title: 'Dog Follows Ball', story: 'You hold the ball, and Pepper the dog runs after it. When she is close enough, she sits and waits for you to move on.', how: 'Move the mouse to move the ball.',
    backdrops: ['Playing Field'],
    sprites: [
      { name: 'Ball', from: 'Tennis Ball', x: 100, y: 0, size: 100, give: 'when green flag clicked\nforever\n  go to [mouse-pointer]\nend' },
      { name: 'Pepper', from: 'Dog2', x: -150, y: -80, size: 60, rot: 'left-right', sounds: ['dog1'], code: `
when green flag clicked
go to x: -150 y: -80
forever
  point towards [Ball]
  if <(distance to [Ball]) > 70> then
    say []
    move 6 steps
    next costume
    wait 0.05 seconds
  else
    switch costume to [dog2-c]
    say [Throw it!]
  end
end

when this sprite clicked
start sound [dog1]` }
    ],
    steps: [
      { title: 'Hold the ball', do: 'The ball already goes to the mouse-pointer in a forever loop. Try it out.' },
      { title: 'Run after it', do: 'Pepper points towards the ball and moves 6 steps in a forever loop.', code: 'forever\n  point towards [Ball]\n  move 6 steps\nend' },
      { title: 'Stop in time', do: 'She shakes when she arrives. Move only if the distance to the ball is greater than 70.', code: 'if <(distance to [Ball]) > 70> then\n  move 6 steps\nend' },
      { title: 'Wait for a throw', do: 'Change the if into an if else. In the else part she uses another costume and speaks.' },
      { title: 'Tune her', do: 'Try other numbers for the speed and the distance. Which ones make a lazy dog, and which a wild one?' }
    ],
    play: [['mouse', 150, 60], ['wait', 0.2], ['is', 's("Ball").x === 150 && s("Ball").y === 60', 'ball sticks to the mouse'], ['wait', 4], ['is', 'Math.hypot(s("Pepper").x - 150, s("Pepper").y - 60) < 75 && Math.hypot(s("Pepper").x - 150, s("Pepper").y - 60) > 55', 'stops in front of the ball'], ['is', 's("Pepper").saying === "Throw it!"', 'asks for a throw'], ['mouse', -150, -100], ['wait', 1], ['is', 's("Pepper").x < 90 && s("Pepper").dir < 0', 'runs after the ball again'], ['wait', 3], ['mouse', 40, -130], ['wait', 1.2], ['shot']]
  },
  tough: {
    title: 'Fishing Net', story: 'The reef must be cleaned, so eight fish need a lift to the aquarium. Your glass net is heavy and always a bit late. The fish dart off when it comes near, and the spiky pufferfish cracks the glass.', how: 'Move the mouse to pull the net. Catch 8 fish. Three cracks and the net is broken.',
    backdrops: ['Underwater 2', 'Party', 'Stars'], vars: { caught: 0, cracks: 0 }, show: ['caught', 'cracks'],
    sprites: [
      ...[['fish-a', -170, 90, 45], ['fish-b', 160, 110, 45], ['fish-c', 170, -60, 45], ['fish-d', -60, 130, 45]].map(([costume, x, y, size], i) => ({ name: 'Fish ' + (i + 1), from: 'Fish', costume, x, y, size, rot: 'left-right', sounds: ['Collect'], code: `
when green flag clicked
go to x: ${x} y: ${y}
point in direction (pick random 30 to 150)
show
forever
  if <(distance to [Net]) < 100> then
    point towards [Net]
    turn right 180 degrees
    move 4 steps
  else
    move 2 steps
  end
  if on edge, bounce
  if <touching [Net] ?> then
    start sound [Collect]
    change [caught] by 1
    hide
    wait 1.5 seconds
    go to x: ${x} y: ${y}
    point in direction (pick random 30 to 150)
    show
  end
end

when backdrop switches to [Party]
stop [other scripts in sprite]
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
hide` })),
      { name: 'Puffer', from: 'Pufferfish', x: 180, y: -130, size: 45, rot: 'left-right', sounds: ['Glass Breaking'], code: `
when green flag clicked
go to x: 180 y: -130
switch costume to [pufferfish-a]
show
forever
  point towards [Net]
  move 1.5 steps
  if <touching [Net] ?> then
    start sound [Glass Breaking]
    change [cracks] by 1
    switch costume to [pufferfish-c]
    glide 1 secs to x: 180 y: -130
    switch costume to [pufferfish-a]
  end
end

when backdrop switches to [Party]
stop [other scripts in sprite]
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
hide` },
      { name: 'Net', from: 'Fishbowl', x: -40, y: -60, size: 150, costume: 'Fishbowl-b', sounds: ['Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Underwater 2]
set [caught] to 0
set [cracks] to 0
switch costume to [Fishbowl-b]
say []
go to x: -40 y: -60
wait 0.5 seconds
forever
  glide 0.4 secs to [mouse-pointer]
end

when green flag clicked
wait 0.1 seconds
wait until <(caught) > 7>
switch backdrop to [Party]
stop [other scripts in sprite]
switch costume to [Fishbowl-a]
go to x: 0 y: -40
start sound [Win]
say [Eight fish are safe!]

when green flag clicked
wait 0.1 seconds
wait until <(cracks) > 2>
switch backdrop to [Stars]
stop [other scripts in sprite]
start sound [Lose]
say [The net is broken. Click the flag.]` }
    ],
    steps: [
      { title: 'Pull the net', do: 'The net glides to the mouse-pointer in 0.4 seconds, again and again. Feel how it comes late.', code: 'forever\n  glide 0.4 secs to [mouse-pointer]\nend' },
      { title: 'Let a fish swim', do: 'A fish moves 2 steps for ever and bounces at the edge. Use the left-right rotation style.' },
      { title: 'Make it shy', do: 'If the net is closer than 100, the fish points towards it, turns around and moves 4. Else it swims calmly.', code: 'if <(distance to [Net]) < 100> then\n  point towards [Net]\n  turn right 180 degrees\n  move 4 steps\nelse\n  move 2 steps\nend' },
      { title: 'Catch it', do: 'When the fish touches the net, count it, hide it and bring it back at its first place after 1.5 seconds.' },
      { title: 'Fill the reef', do: 'Duplicate the fish three times and choose another costume and another place for each.' },
      { title: 'Add the pufferfish', do: 'It does the opposite of the fish: it slowly follows the net. When it touches the glass, count a crack and send it back to its corner.' },
      { title: 'End the game', do: 'The net waits for more than 7 fish in one script and for more than 2 cracks in another. Each one switches to its own backdrop.' }
    ],
    hints: ['Fish too fast to catch? Push them towards a corner. There they have nowhere to go.', 'For a lighter net, use fewer seconds in the glide. For a harder game, use more.', 'The pufferfish must leave after a hit, or it counts all three cracks at once.'],
    play: [['is', 'v("caught") === 0 && v("cracks") === 0', 'starts at 0'], ['mouse', 100, 80], ['wait', 0.6], ['is', 's("Net").x < 90', 'the net is late'], ['wait', 1], ['is', 'Math.abs(s("Net").x - 100) < 3', 'then it arrives'], ['set', 'cracks', 0], ['put', 'Puffer', 100, 70], ['wait', 0.6], ['is', 'v("cracks") === 1', 'one touch, one crack'], ['put', 'Fish 1', 30, 80], ['wait', 0.3], ['is', 's("Fish 1").x < 20 || v("caught") > 0', 'fish flee'], ['shot'], ['set', 'caught', 0], ['put', 'Fish 2', 100, 80], ['wait', 0.2], ['is', 'v("caught") >= 1 && !s("Fish 2").visible', 'a touch catches'], ['wait', 1.8], ['is', 's("Fish 2").visible', 'and it comes back'], ['set', 'caught', 8], ['wait', 0.3], ['is', 'backdrop() === "Party" && !s("Fish 1").visible && !s("Puffer").visible', 'wins with 8'], ['flag'], ['is', 'backdrop() === "Underwater 2" && v("caught") === 0 && s("Fish 1").visible && s("Net").costume === "Fishbowl-b"', 'plays again'], ['wait', 0.3], ['set', 'cracks', 3], ['wait', 0.3], ['is', 'backdrop() === "Stars" && s("Net").saying.startsWith("The net is broken")', 'loses with 3 cracks']]
  },
  questions: [
    { l: 1, q: 'Which block keeps a sprite exactly on the pointer, inside forever?', a: ['go to mouse-pointer', 'point towards mouse-pointer', 'go to random position', 'glide 5 secs to mouse-pointer'], why: 'go to jumps there at once in every round.' },
    { l: 1, q: 'What is lag?', a: ['A short delay', 'A long jump', 'A loud sound', 'A sharp turn'], why: 'With lag, the sprite reacts a little later than you do.' },
    { l: 1, q: 'Which two blocks make a sprite walk towards the mouse?', a: ['point towards and move', 'go to and hide', 'turn right and wait', 'set x and set y to 0'], why: 'First it looks at the mouse, then it steps in that direction.' },
    { l: 1, q: 'A sprite points towards the mouse. Which block makes it face away?', a: ['turn right 180 degrees', 'turn right 90 degrees', 'point in direction 0', 'turn right 360 degrees'], why: '180 degrees is half a turn, and that is the opposite way.' },
    { l: 2, q: 'How does this bee behave?', code: 'forever\n  point towards [mouse-pointer]\n  if <(distance to [mouse-pointer]) > 50> then\n    move 5 steps\n  end\nend', a: ['It follows and stops near the pointer', 'It follows until it covers the pointer', 'It flees when the pointer is near', 'It stays where it is all the time'], why: 'Closer than 50 the if is false, so it only looks at the pointer.' },
    { l: 2, q: 'What does the mouse-pointer do to this sprite?', code: 'forever\n  if <(distance to [mouse-pointer]) < 90> then\n    point towards [mouse-pointer]\n    turn right 180 degrees\n    move 6 steps\n  end\nend', a: ['It scares it away', 'It pulls it closer', 'It makes it spin', 'It does nothing'], why: 'Near the pointer, the sprite turns its back to it and runs.' },
    { l: 2, q: 'A net uses glide 3 secs to mouse-pointer in a loop. You move the mouse just after a glide starts. What happens?', a: ['It first ends the glide to the old place', 'It turns at once to the new place', 'It stops and waits for the mouse', 'It jumps to the pointer at once'], why: 'The goal of a glide is fixed when it starts.' },
    { l: 2, q: 'Which numbers fit a brave cat that lets you come very close?', a: ['It flees below a distance of 20', 'It flees below a distance of 200', 'It flees above a distance of 20', 'It flees at any distance'], why: 'The smaller the number, the later it runs away.' },
    { l: 2, q: 'The snail starts 100 steps from the leaf. How far away is it when it stops moving?', code: 'forever\n  point towards [Leaf]\n  if <(distance to [Leaf]) > 45> then\n    move 10 steps\n  end\nend', a: ['40', '45', '0', '50'], why: '100, 90, 80, 70, 60, 50, 40. At 50 it still moves, and at 40 it stops.' },
    { l: 3, q: 'What is the distance to x 0 at the end?', code: 'when green flag clicked\ngo to x: 200 y: 0\npoint in direction -90\nrepeat 20\n  if <(x position) > 65> then\n    move 20 steps\n  end\nend\nset x to (round (x position))', prove: ['s("Cat").x'], a: ['60', '65', '80', '0'], why: 'It walks 200, 180 and so on to 80 and 60. 60 is not above 65, so it stays there.' },
    { l: 3, q: 'A dog trembles when it reaches the ball. Why?', code: 'forever\n  point towards [Ball]\n  move 10 steps\nend', a: ['It steps past the ball and turns back', 'The ball pushes the dog away', 'move 10 is too slow for a dog', 'point towards works only once'], why: 'With 10 steps at a time it jumps over the ball in every round. A distance check stops it.' },
    { l: 3, q: 'Three ducks should walk in a line behind the mouse. Which plan works?', a: ['Duck 1 follows the mouse, 2 follows 1, 3 follows 2', 'All three go to the mouse-pointer in a loop', 'All three follow the mouse at the same speed', 'Duck 3 follows the mouse, the others follow 3'], why: 'Each duck looks at the one in front of it, so a line forms.' },
    { l: 3, q: 'The fish should flee near the net and swim calmly far away. It always flees. What is the bug?', code: 'forever\n  if <(distance to [Net]) > 100> then\n    point towards [Net]\n    turn right 180 degrees\n    move 4 steps\n  end\nend', a: ['The sign > must be <', 'The 180 must be 90', 'The 4 must be 40', 'forever must be repeat'], why: 'Greater than 100 means far away. For near you need less than 100.' },
    { l: 3, q: 'You want a ghost that comes closer only when you do not move near it: far away it follows at 2, within 60 it flees at 5. What is the best design?', a: ['One if else with the distance 60', 'Two forever loops with move', 'One glide to the mouse-pointer', 'A repeat 60 with move 2'], why: 'There are two cases, near and far, and exactly one of them is true at any time.' }
  ]
}
