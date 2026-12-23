export default {
  id: 'L1S26', title: 'Color sensing', concept: 'Touching a color to make floors, walls and goals',
  goals: ['I can check if a sprite is touching a color.', 'I can use one color for danger and another color for the goal.', 'I can pick the exact color from the stage with the eyedropper.'],
  hook: 'Walk across the room and step only on the light tiles. You never asked for the name of a tile. You only looked at its color. Sprites can do that too.',
  explain: [
    "**touching color** asks if any part of the sprite is on a certain color. The color can be in the backdrop or on another sprite. So one block can guard a whole river of lava, however many pieces it has.",
    "Scratch looks for the **exact** color, not something close. Click the color circle in the block, choose the **eyedropper** at the bottom and click the color on the stage. Never guess by eye.",
    "Flat colors work best. Photos and shaded pictures have thousands of slightly different colors, so a check on them often fails. A sprite never counts its own colors, so an orange cat can look for orange tiles."
  ],
  why: 'With one color check you can paint a maze, a race track or a floor of lava. The picture becomes the rule book.',
  blocks: ['touching color ()?', 'if <> then', 'repeat until <>', 'forever', 'go to x: () y: ()', 'when [] key pressed'],
  examples: [
    { title: 'Lava floor', code: 'when green flag clicked\nforever\n  if <touching color [#ec503b] ?> then\n    go to x: -200 y: -140\n  end\nend', note: 'Every red tile is covered by this one check.' },
    { title: 'Ink stain', code: 'when green flag clicked\nforever\n  set [color] effect to 0\n  if <touching color [#27aae1] ?> then\n    set [color] effect to 90\n  end\nend', note: 'The sprite changes its look only while it stands on the blue.' },
    { title: 'Walk until the line', code: 'when green flag clicked\nrepeat until <touching color [#ff0000] ?>\n  change x by 3\nend\nsay [Finish line!]', note: 'The red line ends the walk.' }
  ],
  vocab: ['Eyedropper: a tool that copies the exact color of the spot you click.', 'Flat color: one plain color with no shading.', 'Checkpoint: a place you return to in place of the very start.'],
  teach: ['Put a lone touching color block in the code area. Drag the sprite over different colors and click the block each time to read true or false.', 'Choose a red by eye with the sliders and test it. It fails. Then use the eyedropper and test again.', 'Ask how many touch checks a floor with 12 lava tiles would need by sprite name, and how many by color.', 'Drag the sprite so that only one foot is on the lava. Ask what the block will say, then check.'],
  watch: ['The color was chosen by eye and is a little bit off. Use the eyedropper every time.', 'The danger color is also in the decoration, such as a red flower. Pick a color that appears only on the lava.', 'The sprite is wider than the path, so it can never pass. Make the sprite smaller or the path wider.'],
  ask: ['Does touching color work with the backdrop? Yes, with the backdrop and with other sprites.', 'Why is a photo a poor choice for lava? Its colors change a little at every spot.', 'Which is faster to build for 10 red tiles, touching a sprite or touching a color? One color check covers all of them.'],
  support: 'Set the eyedropper color together on the first block. The child then duplicates that block and only changes what happens inside the if.',
  stretch: 'Add blue tiles that carry the player: while it touches blue, it slides 2 to the right in every loop.',
  homework: 'Find a board game or a floor at home with at least three colors. Make up one rule for each color and write it as an if sentence.',
  easy: {
    title: 'Follow the Lawn', story: 'Biscuit the dog just had a bath. Take him across the green lawn to his ball, and keep his paws off the brown dirt.', how: 'Arrow keys move Biscuit. Brown dirt sends him back.',
    backdrops: ['Baseball 1'],
    sprites: [
      { name: 'Ball', from: 'Beachball', x: 190, y: -105, size: 60 },
      { name: 'Biscuit', from: 'Dog2', x: -195, y: -105, size: 45, rot: 'left-right', sounds: ['Squish Pop', 'Tada'], give: 'when [right arrow] key pressed\npoint in direction 90\nchange x by 10\nnext costume\n\nwhen [left arrow] key pressed\npoint in direction -90\nchange x by -10\nnext costume', code: `
when green flag clicked
go to x: -195 y: -105
say []
repeat until <touching [Ball] ?>
  if <touching color [#a0640a] ?> then
    start sound [Squish Pop]
    go to x: -195 y: -105
    say [Muddy paws! Back to the start.] for 1 seconds
  end
end
start sound [Tada]
say [Got it, and still clean!]

when [up arrow] key pressed
change y by 10

when [down arrow] key pressed
change y by -10` }
    ],
    steps: [
      { title: 'Finish the controls', do: 'Right and left are ready. Add up and down, and set a start place at the green flag.' },
      { title: 'Pick the brown', do: 'Take a touching color block. Click its color circle, choose the eyedropper and click the brown dirt.', code: 'if <touching color [#a0640a] ?> then\nend' },
      { title: 'React to the dirt', do: 'Inside the if, play a sound, say something and go back to the start.' },
      { title: 'Keep checking until the ball', do: 'Put the if inside repeat until touching Ball, so the checking ends when Biscuit arrives.', code: 'repeat until <touching [Ball] ?>\nend' },
      { title: 'Celebrate', do: 'Under the loop, play Tada and let Biscuit speak.' }
    ],
    play: [['is', 's("Biscuit").x === -195 && s("Biscuit").saying === ""', 'the start is clean'], ['key', 'right arrow'], ['is', 's("Biscuit").x === -185', 'walks'], ['put', 'Biscuit', -60, -30], ['wait', 0.2], ['is', 's("Biscuit").x === -195 && s("Biscuit").saying !== ""', 'dirt sends him back'], ['wait', 1], ['put', 'Biscuit', 40, -105], ['wait', 0.2], ['is', 's("Biscuit").x === 40', 'the lawn is safe'], ['shot'], ['put', 'Biscuit', 180, -105], ['wait', 0.2], ['is', 's("Biscuit").saying.startsWith("Got it")', 'reaches the ball']]
  },
  tough: {
    title: 'Lava Path', story: 'The volcano is awake and lava pools cover the beach. Lead the little dinosaur past the red, touch the yellow star to save your place and reach the green flag.', how: 'Arrow keys move the dinosaur. Red is danger, yellow is the checkpoint, green wins.',
    backdrops: ['Jurassic', 'Party'],
    sprites: [
      ...[[-120, -45], [-120, -92], [-40, -152], [-40, -105], [140, -158]].map(([x, y], i) => ({ name: 'Lava ' + (i + 1), from: 'Stop', x, y, size: 95, code: `
when green flag clicked
show

when backdrop switches to [Party]
hide` })),
      { name: 'Bubbling Lava', from: 'Stop', x: 140, y: -60, size: 90, code: `
when green flag clicked
show
set size to 60 %
forever
  repeat 15
    change size by 4
    wait 0.05 seconds
  end
  repeat 15
    change size by -4
    wait 0.05 seconds
  end
end

when backdrop switches to [Party]
hide` },
      { name: 'Lava Stream', from: 'Stop', x: 85, y: -160, size: 80, code: `
when green flag clicked
show
go to x: 85 y: -160
forever
  glide 1.5 secs to x: 85 y: -40
  glide 1.5 secs to x: 85 y: -160
end

when backdrop switches to [Party]
hide` },
      { name: 'Star', x: 20, y: -50, size: 70, code: `
when green flag clicked
show
forever
  turn right 5 degrees
end

when backdrop switches to [Party]
hide` },
      { name: 'Flag', from: 'Green Flag', x: 195, y: -30, size: 90, code: `
when green flag clicked
show

when backdrop switches to [Party]
hide` },
      { name: 'Dino', from: 'Dinosaur4', x: -200, y: -145, size: 25, rot: 'left-right', sounds: ['Splash', 'Collect', 'Win'], code: `
when green flag clicked
switch backdrop to [Jurassic]
set size to 25 %
go to x: -200 y: -145
say [Mind the red!]
repeat until <touching color [#ffff00] ?>
  if <touching color [#ec503b] ?> then
    start sound [Splash]
    go to x: -200 y: -145
  end
end
start sound [Collect]
say [Place saved!]
repeat until <touching color [#549a10] ?>
  if <touching color [#ec503b] ?> then
    start sound [Splash]
    go to x: 20 y: -50
  end
end
switch backdrop to [Party]
start sound [Win]
set size to 80 %
go to x: 0 y: -60
say [We made it!]

when [up arrow] key pressed
change y by 10
if <(y position) > -30> then
  set y to -30
end

when [down arrow] key pressed
change y by -10

when [left arrow] key pressed
point in direction -90
change x by -10

when [right arrow] key pressed
point in direction 90
change x by 10` }
    ],
    steps: [
      { title: 'Walk on the sand', do: 'Give the dinosaur arrow keys that move it by 10. In the up script, use an if on y position to keep it off the sea.' },
      { title: 'Make red dangerous', do: 'Use the eyedropper on a lava tile. If the dinosaur touches that color, it goes back to the start.', code: 'if <touching color [#ec503b] ?> then\n  start sound [Splash]\n  go to x: -200 y: -145\nend' },
      { title: 'Save the place', do: 'Run the check inside repeat until touching the yellow of the star. When that loop ends, say that the place is saved.' },
      { title: 'Change the way back', do: 'Build a second loop that runs until the green of the flag. In this one, lava sends the dinosaur to the star.' },
      { title: 'Wake the lava', do: 'One tile glides up and down. Another grows and shrinks. The color check still works, because it looks at the color and not at the tile.' },
      { title: 'Win', do: 'After the second loop, switch the backdrop and let every other sprite hide when it sees the change.' }
    ],
    hints: ['Two loops, one after the other, remember how far you got. No extra block is needed for that.', 'If the check never works, pick the color again with the eyedropper from the middle of the tile.', 'Is the dinosaur sent back although it looks safe? A tail or a foot may be on the red. Make it a little smaller.'],
    play: [['is', 's("Dino").x === -200 && backdrop() === "Jurassic"', 'starts on sand'], ['wait', 3], ['is', 's("Dino").x === -200 && s("Dino").saying === "Mind the red!"', 'the start is safe'], ['key', 'right arrow'], ['is', 's("Dino").x === -190', 'walks'], ['put', 'Dino', -120, -60], ['wait', 0.2], ['is', 's("Dino").x === -200', 'lava sends it to the start'], ['put', 'Dino', -120, -148], ['wait', 0.2], ['is', 's("Dino").x === -120', 'the gap at the bottom is safe'], ['put', 'Dino', -40, -48], ['wait', 0.2], ['is', 's("Dino").x === -40', 'the gap at the top is safe'], ['shot'], ['put', 'Dino', 20, -50], ['wait', 0.2], ['is', 's("Dino").saying === "Place saved!"', 'checkpoint'], ['put', 'Dino', -40, -140], ['wait', 0.2], ['is', 's("Dino").x === 20 && s("Dino").y === -50', 'lava now sends it to the star'], ['put', 'Dino', 140, -108], ['wait', 0.1], ['is', 's("Dino").x === 140 || s("Dino").x === 20', 'the last gap depends on the bubbling tile'], ['put', 'Dino', 195, -35], ['wait', 0.2], ['is', 'backdrop() === "Party" && !s("Lava 1").visible && !s("Flag").visible', 'green wins'], ['flag'], ['is', 'backdrop() === "Jurassic" && s("Lava 1").visible && s("Dino").x === -200 && s("Dino").size < 26', 'plays again']]
  },
  questions: [
    { l: 1, q: 'What does the touching color block check?', a: ['If the sprite is on a certain color', 'If the sprite has a certain color', 'If the mouse is on a certain color', 'If the backdrop has just changed'], why: 'It looks at the colors under and around the sprite.' },
    { l: 1, q: 'Which tool copies the exact color from the stage?', a: ['The eyedropper', 'The eraser', 'The brightness slider', 'The green flag'], why: 'Click the color circle, take the eyedropper and click the spot you want.' },
    { l: 1, q: 'Where can the color be that a sprite is touching?', a: ['In the backdrop or on another sprite', 'Only in the backdrop', 'Only on another sprite', 'Only in its own costume'], why: 'Both count, and its own costume never does.' },
    { l: 1, q: 'What is a checkpoint?', a: ['A saved place to go back to', 'A block that stops the game', 'A list of all the colors', 'The last level of a game'], why: 'After a checkpoint you no longer have to go back to the very start.' },
    { l: 2, q: 'The stage has a blue sky and green hills, and no red at all. What is x at the end?', code: 'when green flag clicked\nset x to 0\nif <touching color [#ff0000] ?> then\n  set x to 100\nend\nchange x by 5', prove: ['s("Cat").x'], a: ['5', '105', '100', '0'], why: 'There is no red, so the if is skipped. Then x changes by 5.' },
    { l: 2, q: 'An orange cat stands in a blue sky and looks for its own orange. What is its size at the end?', code: 'when green flag clicked\nset size to 100 %\nif <touching color [#ffab19] ?> then\n  set size to 50 %\nend', prove: ['Math.round(s("Cat").size)'], a: ['100', '50', '150', '0'], why: 'A sprite does not count its own colors, so the answer is false.' },
    { l: 2, q: 'A level has 15 red tiles that all use one flat red. How many color checks are needed?', a: ['1', '15', '14', '30'], why: 'The block looks for the color, wherever it is.' },
    { l: 2, q: 'What happens when the robot steps on both colors at once?', code: 'forever\n  if <touching color [#ff0000] ?> then\n    say [Hot]\n  end\n  if <touching color [#0000ff] ?> then\n    say [Cold]\n  end\nend', a: ['It ends up saying Cold', 'It ends up saying Hot', 'It says both in one bubble', 'It says nothing'], why: 'Both ifs run. The second say replaces the first one.' },
    { l: 2, q: 'Why does this check often fail on a photo of grass?', a: ['The photo has many different greens', 'Photos cannot be used as backdrops', 'Green cannot be sensed', 'The photo is behind the sprite'], why: 'The block wants one exact color, and in a photo it is found only in a few spots.' },
    { l: 3, q: 'The player reached the star and then fell in the lava. Where does it go?', code: 'repeat until <touching color [#ffff00] ?>\n  if <touching color [#ec503b] ?> then\n    go to x: -200 y: 0\n  end\nend\nforever\n  if <touching color [#ec503b] ?> then\n    go to x: 50 y: 0\n  end\nend', a: ['x 50', 'x -200', 'x 0', 'It stays in the lava'], why: 'The first loop ended at the yellow star. From then on only the second loop runs.' },
    { l: 3, q: 'What is y at the end? The cat stands in the sky and the hills are far below.', code: 'when green flag clicked\ngo to x: 0 y: 100\nrepeat 4\n  if <not <touching color [#ff0000] ?>> then\n    change y by -5\n  end\nend', prove: ['s("Cat").y'], a: ['80', '100', '95', '120'], why: 'It touches no red, so not is true all 4 times: 4 times 5 is 20.' },
    { l: 3, q: 'A wide car always crashes, even in the middle of the road. The road edges are red. What is the best fix?', a: ['Make the car smaller', 'Use a different red for the check', 'Check only once at the start', 'Move the car faster'], why: 'Any part of the sprite counts. A car that is wider than the road always touches the edge.' },
    { l: 3, q: 'You want ice that slides the player to the right for as long as it stands on it. Which script works?', a: ['forever, if touching blue, change x by 2', 'if touching blue, then forever change x by 2', 'repeat 2, if touching blue, set x to 2', 'wait until touching blue, change x by 2'], why: 'The question must be asked in each round. The second script would never stop sliding.' },
    { l: 3, q: 'The goal is the green flag, but the player wins on the grass at the start. What is the best change?', code: 'wait until <touching color [#00cc44] ?>\nsay [You win!]', a: ['Give the flag a color used nowhere else', 'Put the wait inside a forever loop', 'Make the flag two times bigger', 'Say You win for two seconds only'], why: 'The grass and the flag share a color, and the check cannot tell them apart.' }
  ]
}
