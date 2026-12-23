export default {
  id: 'L1S14', title: 'X and Y coordinates', concept: 'The grid: every place has two numbers',
  goals: ['I can read the x and y of a place on the stage.', 'I can send a sprite to an exact point.', 'I can show the position of a sprite while it moves.'],
  hook: 'I am thinking of one spot on this wall. How could you tell me where to put a sticker without pointing? Two numbers are enough.',
  explain: [
    "The stage is a grid. **x** says how far left or right: from -240 on the left to 240 on the right. **y** says how far down or up: from -180 at the bottom to 180 at the top.",
    "The middle is **x 0, y 0**. Minus numbers are left of the middle or below it. We always say x first, then y.",
    "**go to x: y:** jumps to a point. **set x to** changes only x and leaves y alone. **set y to** changes only y.",
    "The round blocks **x position** and **y position** always know where the sprite is. Put them in a say block to read them while the sprite moves."
  ],
  why: 'Maps, games, 3D printers and the touch screen of a phone all find places with coordinates.',
  blocks: ['go to x: () y: ()', 'set x to ()', 'set y to ()', 'x position', 'y position', 'join () ()'],
  examples: [
    { title: 'Two corners', code: 'when green flag clicked\ngo to x: -200 y: 140\nwait 1 seconds\ngo to x: 200 y: -140', note: 'Top left, then bottom right. Both signs are swapped.' },
    { title: 'Only one number', code: 'when green flag clicked\ngo to x: -100 y: 50\nwait 1 seconds\nset x to 100', note: 'The sprite moves sideways. y is still 50.' },
    { title: 'Read the position', code: 'when green flag clicked\ngo to x: 30 y: -70\nsay (join (x position) (join [, ] (y position))) for 2 seconds', note: 'The bubble shows 30, -70.' }
  ],
  vocab: ['Coordinates: the two numbers of a place, x and y.', 'x axis: the line from left to right through the middle.', 'y axis: the line from bottom to top through the middle.', 'Origin: the point x 0, y 0 in the middle.'],
  teach: ['Lay two strings on the floor as axes and be the sprite. Call out points and let the child stand on them.', 'Drag a sprite around and read the x and y under the stage. Stop at zero, at minus numbers and at the edges.', 'Play guess the corner: you say the signs, such as minus and plus, and the child points to the part of the stage.', 'Compare set x to 50 with go to x: 50 y: 0 from different places. When is the result the same?'],
  watch: ['x and y are swapped, so the sprite is high when it should be far right. Say it aloud: x is across, y is up.', 'A minus sign is missing and the sprite lands on the wrong side.', 'The numbers are too big and the sprite sticks to the edge. The stage ends at 240 and 180.'],
  ask: ['Where is x -200, y 0? On the left side, halfway up.', 'Which block changes the height but not the side? set y to.', 'What is the y of a sprite in the middle? 0.'],
  support: 'Use the grid backdrop and only plus numbers first: the top right part of the stage.',
  stretch: 'Write four points that make a diamond. Let a sprite visit them in order and come back to the first.',
  homework: 'Draw a map of your room with a zero point in the middle. Write the coordinates of your bed, your door and your favorite thing.',
  easy: {
    title: 'Treasure Map', story: 'The old map has no words, only numbers. The parrot reads them aloud and flies from point to point until it finds the gold.', how: 'Click the green flag. Compare each point with the numbers on the grid.',
    backdrops: ['Xy-grid'],
    sprites: [
      { name: 'Palm Tree', from: 'Tree1', x: -150, y: 80, size: 40 },
      { name: 'Rocks', x: 120, y: 60, size: 60 },
      { name: 'Crab', x: -120, y: -100, size: 60 },
      { name: 'Treasure', from: 'Crystal', x: 150, y: -125, size: 200, visible: false, code: `
when green flag clicked
hide
wait 0.5 seconds
wait until <([x position] of [Parrot]) = 150>
show
start sound [collect]` },
      { name: 'Parrot', x: 0, y: 0, size: 38, rot: 'left-right', sounds: ['Squawk'], code: `
when green flag clicked
go to x: 0 y: 0
say [Start at zero, zero!] for 2 seconds
go to x: -150 y: 110
say [Tree: minus 150, 110] for 2 seconds
go to x: 120 y: 100
say [Rocks: 120, 100] for 2 seconds
go to x: -120 y: -60
say [Crab: minus 120, minus 60] for 2 seconds
go to x: 150 y: -80
start sound [Squawk]
say [Gold! 150, minus 80] for 3 seconds` }
    ],
    steps: [
      { title: 'Start in the middle', do: 'Send the parrot to x 0, y 0 and let it say where it is.' },
      { title: 'Read the grid', do: 'Find the tree on the map. Read x along the line across and y along the line up, then write a go to block.', code: 'go to x: -150 y: 110\nsay [Tree: minus 150, 110] for 2 seconds' },
      { title: 'Rocks and crab', do: 'Do the same for the next two places. The crab is on the left and at the bottom. What does that mean for the signs?' },
      { title: 'The last point', do: 'The final numbers on the map are 150 and -80. Send the parrot there with a loud squawk.' },
      { title: 'Show the treasure', do: 'Hide the crystal at the start and show it when the x position of the parrot is 150.' }
    ],
    play: [['is', 's("Parrot").x === 0 && s("Parrot").y === 0 && !s("Treasure").visible', 'starts at the origin'], ['wait', 2.1], ['is', 's("Parrot").x === -150 && s("Parrot").y === 110', 'point 1'], ['wait', 2], ['is', 's("Parrot").x === 120 && s("Parrot").y === 100', 'point 2'], ['wait', 2], ['is', 's("Parrot").x === -120 && s("Parrot").y === -60 && !s("Treasure").visible', 'point 3'], ['wait', 2.2], ['is', 's("Parrot").x === 150 && s("Parrot").y === -80 && s("Treasure").visible', 'finds the treasure'], ['shot']]
  },
  tough: {
    title: 'Air Traffic', story: 'Three rockets circle above Purple City, and there is only one voice in the tower. Each rocket calls out its coordinates all the way down and must stop exactly on its own pad. The next one may not move before that.', how: 'Click the green flag. Read the numbers in the bubbles. A perfect landing ends at y -90.',
    backdrops: ['Space City 2'],
    sprites: [
      { name: 'Pad A', from: 'Paddle', x: -120, y: -114, size: 100 },
      { name: 'Pad B', from: 'Paddle', x: 0, y: -114, size: 100 },
      { name: 'Pad C', from: 'Paddle', x: 140, y: -114, size: 100 },
      { name: 'Tower', from: 'Retro Robot', x: -200, y: -70, size: 45, sounds: ['Alert', 'Win'], code: `
when green flag clicked
wait 0.5 seconds
start sound [Alert]
say [A, you may land.]
wait until <([y position] of [Rocket A]) = -90>
say [B, your turn.]
wait until <([y position] of [Rocket B]) = -90>
say [C, come down.]
wait until <([y position] of [Rocket C]) = -90>
start sound [Win]
say [Three perfect landings!] for 3 seconds` },
      { name: 'Rocket A', from: 'Rocketship', x: -180, y: 120, size: 42, costumes: ['rocketship-a', 'rocketship-e'], sounds: ['Space Flyby'], code: `
when green flag clicked
go to x: -180 y: 120
switch costume to [rocketship-a]
wait 1 seconds
start sound [Space Flyby]
repeat 30
  change x by 2
  change y by -7
  say (join (x position) (join [, ] (y position)))
  wait 0.05 seconds
end
switch costume to [rocketship-e]
say []` },
      { name: 'Rocket B', from: 'Rocketship', x: 60, y: 120, size: 42, costumes: ['rocketship-a', 'rocketship-e'], sounds: ['Space Flyby'], code: `
when green flag clicked
go to x: 60 y: 120
switch costume to [rocketship-a]
wait 1 seconds
wait until <([y position] of [Rocket A]) = -90>
start sound [Space Flyby]
repeat 30
  change x by -2
  change y by -7
  say (join (x position) (join [, ] (y position)))
  wait 0.05 seconds
end
switch costume to [rocketship-e]
say []` },
      { name: 'Rocket C', from: 'Rocketship', x: 200, y: 110, size: 42, costumes: ['rocketship-a', 'rocketship-e'], sounds: ['Space Flyby'], code: `
when green flag clicked
go to x: 200 y: 110
switch costume to [rocketship-a]
wait 1 seconds
wait until <([y position] of [Rocket B]) = -90>
start sound [Space Flyby]
repeat 20
  change x by -3
  change y by -10
  say (join (x position) (join [, ] (y position)))
  wait 0.08 seconds
end
switch costume to [rocketship-e]
say []` }
    ],
    steps: [
      { title: 'Know your numbers', do: 'The pads are at x -120, 0 and 140. A rocket stands on a pad when its y is -90. Write the start and the landing point of every rocket in a table.' },
      { title: 'Plan rocket A', do: 'It starts at -180, 120. How far must x and y change to reach -120, -90? Divide both by 30 rounds.', code: 'change x by 2\nchange y by -7' },
      { title: 'Call out the numbers', do: 'Inside the loop, join x position, a comma and y position in one bubble.', code: 'say (join (x position) (join [, ] (y position)))' },
      { title: 'Touch down', do: 'After the loop, switch to the costume without fire and clear the bubble. Check the numbers under the stage.' },
      { title: 'Rocket B', do: 'It starts at 60, 120 and has the middle pad. This time x must get smaller. It waits until rocket A stands at y -90.' },
      { title: 'Rocket C', do: 'It starts at 200, 110 and is in a hurry: only 20 rounds. Work out the two numbers for one round.' },
      { title: 'The tower', do: 'The tower calls the rockets one by one. It watches the same y position before it speaks to the next one.' }
    ],
    hints: ['Rocket C: x goes from 200 to 140, so 60 to the left. 60 shared by 20 rounds is 3 in each round.', 'If the next rocket never starts, the y of the one before is not exactly -90. Check the rounds and the step.', 'A landing that is too far right has the wrong sign in change x.'],
    play: [['is', 's("Rocket A").x === -180 && s("Rocket B").x === 60 && s("Rocket C").x === 200', 'three rockets wait'], ['wait', 1.8], ['is', 's("Rocket A").y < 110 && s("Rocket A").saying === s("Rocket A").x + ", " + s("Rocket A").y && s("Rocket B").y === 120', 'calls out its real position'], ['wait', 2.8], ['is', 's("Rocket A").x === -120 && s("Rocket A").y === -90 && s("Rocket A").costume === "rocketship-e" && s("Rocket C").y === 110', 'A lands on its pad'], ['shot'], ['wait', 2.3], ['is', 's("Rocket B").x === 0 && s("Rocket B").y === -90', 'B lands on its pad'], ['wait', 2.5], ['is', 's("Rocket C").x === 140 && s("Rocket C").y === -90 && s("Tower").saying.includes("Three")', 'C lands and the tower is happy'], ['flag'], ['wait', 0.6], ['is', 's("Rocket B").y === 120 && s("Rocket C").y === 110 && s("Tower").saying === "A, you may land."', 'a new flight']]
  },
  questions: [
    { l: 1, q: 'Which point is in the middle of the stage?', a: ['x 0, y 0', 'x 240, y 180', 'x 1, y 1', 'x 100, y 100'], why: 'Both axes cross at zero.' },
    { l: 1, q: 'What does y tell you?', a: ['How high or low the sprite is', 'How far left or right it is', 'How big the sprite is', 'Which way the sprite faces'], why: 'y goes up and down.' },
    { l: 1, q: 'How far does x go on the right side?', a: ['240', '180', '100', '360'], why: 'The stage is 480 wide, so 240 to each side.' },
    { l: 1, q: 'Which block changes only the side, not the height?', a: ['set x to 50', 'set y to 50', 'go to x: 50 y: 50', 'point in direction 50'], why: 'set x leaves y alone.' },
    { l: 2, q: 'Where is x -150, y -100?', a: ['Bottom left', 'Top left', 'Bottom right', 'Top right'], why: 'Minus x is left and minus y is down.' },
    { l: 2, q: 'What does the bubble show?', code: 'when green flag clicked\ngo to x: 40 y: 90\nset x to -40\nsay (join (x position) (join [, ] (y position)))', prove: ["s('Cat').saying"], a: ['-40, 90', '40, 90', '0, 90', '-40, 0'], why: 'Only x was set again. y is still 90.' },
    { l: 2, q: 'Two kites are at x 20, y 130 and x 20, y -60. How do they stand?', a: ['One exactly above the other', 'Side by side at one height', 'On the same spot', 'In two opposite corners'], why: 'Their x is the same and only the height is different.' },
    { l: 2, q: 'The boat should go to the top right. What must change?', code: 'go to x: -180 y: 120', a: ['x must be 180', 'y must be -120', 'x must be -240', 'y must be 180'], why: 'Minus 180 is on the left side.' },
    { l: 2, q: 'Which y does the sprite have at the end?', code: 'when green flag clicked\ngo to x: 0 y: -50\nrepeat 4\n  change y by 30\nend', prove: ["s('Cat').y"], a: ['70', '120', '-170', '30'], why: '-50 plus 4 times 30 is 70.' },
    { l: 3, q: 'A drone must go from x -90 to x 60 in 5 equal jumps. Which number is missing?', code: 'when green flag clicked\nset x to -90\nrepeat 5\n  // change x by the missing number\nend\nsay [I am at 60]', a: ['30', '-30', '150', '12'], why: 'From -90 to 60 is 150 steps, and 150 / 5 = 30.' },
    { l: 3, q: 'A sprite visits (-80, 60), (80, 60), (80, -60) and (-80, -60). Which shape is that?', a: ['A wide rectangle', 'A triangle', 'A square', 'A straight line'], why: 'It is 160 wide and 120 high, with four square corners.' },
    { l: 3, q: 'What does the sprite say?', code: 'when green flag clicked\ngo to x: 70 y: -20\nset x to (y position)\nset y to (x position)\nsay (join (x position) (join [, ] (y position)))', prove: ["s('Cat').saying"], a: ['-20, -20', '-20, 70', '70, -20', '70, 70'], why: 'x becomes -20 first. Then y gets the new x, which is also -20. The 70 is gone.' },
    { l: 3, q: 'Another sprite waits until the y of this balloon is 100, but it never starts. Why?', code: 'when green flag clicked\nset y to -100\nrepeat 7\n  change y by 30\nend', a: ['The balloon ends at 110', 'The balloon ends at 90', 'set y does not change y', 'The repeat never ends'], why: '-100 plus 7 times 30 is 110. The steps never hit 100.' },
    { l: 3, q: 'You know only that a coin is above the middle and left of the middle. Which point can it be?', a: ['x -5, y 170', 'x 5, y 170', 'x -170, y -5', 'x 170, y 5'], why: 'Left means x is minus. Above means y is plus.' }
  ]
}
