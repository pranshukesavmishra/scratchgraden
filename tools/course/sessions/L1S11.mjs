export default {
  id: 'L1S11', title: 'Arrow key controls', concept: 'Four keys, four directions',
  goals: ['I can move a sprite in four directions with the arrow keys.', 'I can use change x and change y with plus and minus numbers.', 'I can keep a sprite upright when it turns around.'],
  hook: 'Steer me through the room with only four words: left, right, up, down. I take one step for each word. That is all a player can do with arrow keys, too.',
  explain: [
    "**x** is how far left or right a sprite is. **y** is how far up or down. **change x by 10** goes right and **change x by -10** goes left. **change y by 10** goes up and **change y by -10** goes down.",
    "Four controls need **four scripts**, one for each arrow key. They look alike, so build one, duplicate it, and change the key and the number.",
    "Let the sprite look where it goes with **point in direction**. The **rotation style** left-right flips the picture, so the sprite never walks on its head.",
    "One tap is one step. If you hold the key, there is one step, a tiny pause, and then many steps, just like a letter that you hold down in a text."
  ],
  why: 'Most games with a character start with this. When the controls feel right, the rest of the game is fun to build.',
  blocks: ['when [] key pressed', 'change x by ()', 'change y by ()', 'point in direction ()', 'set rotation style ()', 'distance to ()', 'wait until <>'],
  examples: [
    { title: 'Right and left', code: 'when [right arrow] key pressed\npoint in direction 90\nchange x by 10\n\nwhen [left arrow] key pressed\npoint in direction -90\nchange x by -10', note: 'Only the key, the direction and the sign are different.' },
    { title: 'Up and down', code: 'when [up arrow] key pressed\nchange y by 10\n\nwhen [down arrow] key pressed\nchange y by -10', note: 'No turn is needed here. The sprite keeps looking left or right.' },
    { title: 'Did you arrive?', code: 'when green flag clicked\nwait until <(distance to [Goal]) < 30>\nsay [Got it!] for 2 seconds', note: 'Distance is measured from the middle of one sprite to the middle of the other.' }
  ],
  vocab: ['x: the place of a sprite from left to right.', 'y: the place of a sprite from bottom to top.', 'Rotation style: the rule for how a picture turns.', 'Controls: the keys a player uses.'],
  teach: ['Put tape crosses on the floor. The child steps while you call x plus one, y minus one, and so on.', 'Build the right arrow script together. Duplicate it for left and ask which three things must change.', 'Turn left with the style all around and laugh at the upside down mouse. Then fix it with left-right.', 'Test all four keys in a square: right, up, left, down. The sprite must be back where it started.'],
  watch: ['Two keys go the same way, because a copied script was not changed. Check the key and the sign in every copy.', 'Up and down are swapped. Up is plus, down is minus.', 'The sprite walks on its head after turning left. Set the rotation style to left-right.'],
  ask: ['Which block moves a sprite down by 20? change y by -20.', 'What do you change when you duplicate the right arrow script for left? The key, the direction and the sign.', 'Why do we use left-right and not all around? So the sprite stays on its feet.'],
  support: 'Start with only left and right on a flat floor. Add up and down when those two are easy.',
  stretch: 'Add a second player on the same keyboard with the keys w, a, s and d.',
  homework: 'Draw a maze on squared paper. Write the arrow keys that lead through it, then let someone follow your list.',
  easy: {
    title: 'Mouse in the Garden', story: 'A bowl of cheesy puffs has been left on the grass. The mouse is hungry, but it only knows the way if you steer.', how: 'Use the four arrow keys to bring the mouse to the bowl.',
    backdrops: ['Garden-rock'],
    sprites: [
      { name: 'Cheesy Puffs', x: 175, y: -125, size: 65, sounds: ['Crunch'], give: 'when green flag clicked\nshow\nwait 0.5 seconds\nwait until <(distance to [Mouse]) < 40>\nstart sound [Crunch]\nhide' },
      { name: 'Mouse', from: 'Mouse1', x: -190, y: -20, size: 70, rot: 'left-right', sounds: ['Squeaks'], code: `
when green flag clicked
set rotation style [left-right]
go to x: -190 y: -20
point in direction 90

when [right arrow] key pressed
point in direction 90
change x by 15
next costume

when [left arrow] key pressed
point in direction -90
change x by -15
next costume

when [up arrow] key pressed
change y by 15
next costume

when [down arrow] key pressed
change y by -15
next costume` }
    ],
    steps: [
      { title: 'A safe start', do: 'On the green flag, set the rotation style, go to the left side and look right.' },
      { title: 'Go right', do: 'When the right arrow is pressed, look right, change x and show the next costume so the legs move.', code: 'when [right arrow] key pressed\npoint in direction 90\nchange x by 15\nnext costume' },
      { title: 'Go left', do: 'Duplicate the script. Change three things: the key, the direction and the sign.' },
      { title: 'Up and down', do: 'Make two more scripts with change y. The mouse keeps looking left or right.' },
      { title: 'Find the bowl', do: 'The bowl already knows what to do when the mouse is near. Walk around the rock and test it.' }
    ],
    play: [['wait', 0.6], ['key', 'right arrow'], ['is', 's("Mouse").x === -175 && s("Mouse").dir === 90', 'right goes right'], ['key', 'up arrow'], ['is', 's("Mouse").y === -5', 'up goes up'], ['key', 'left arrow'], ['is', 's("Mouse").x === -190 && s("Mouse").dir === -90', 'left goes left'], ['key', 'down arrow'], ['key', 'down arrow'], ['is', 's("Mouse").y === -35', 'down goes down'], ['put', 'Mouse', 70, -120], ['key', 'right arrow'], ['is', 's("Cheesy Puffs").visible', 'the bowl waits'], ['shot'], ['put', 'Mouse', 160, -120], ['wait', 0.2], ['is', '!s("Cheesy Puffs").visible', 'the mouse eats'], ['flag'], ['is', 's("Cheesy Puffs").visible && s("Mouse").x === -190', 'a new meal']]
  },
  tough: {
    title: 'Ice Maze', story: 'The penguin wants the fish on the far side of the lake. Four squares are thin ice. You see them for three seconds, then snow covers them. Remember them, or start again.', how: 'Each arrow key jumps one square. Avoid the hidden thin ice and stay on the lake. Reach the fish.',
    backdrops: ['Xy-grid-20px'],
    sprites: [
      ...[[1, -40, -80], [2, -40, 0], [3, 120, 0], [4, 120, 80]].map(([n, x, y]) => ({ name: 'Thin Ice ' + n, from: 'Snowflake', x, y, size: 36, code: `
when green flag clicked
show
wait 3 seconds
hide` })),
      { name: 'Fish', from: 'Fishbowl', x: 200, y: 80, size: 110, sounds: ['Win'], code: `
when green flag clicked
switch costume to [Fishbowl-a]
wait 0.5 seconds
wait until <(distance to [Penguin]) < 30>
start sound [Win]
switch costume to [Fishbowl-b]
say [You found the safe path!] for 3 seconds
stop [all]` },
      { name: 'Penguin', x: -200, y: -80, size: 62, rot: 'left-right', sounds: ['Splash', 'Snap'], code: `
when green flag clicked
set rotation style [left-right]
go to x: -200 y: -80
point in direction 90
say [Look at the ice!] for 3 seconds

when [right arrow] key pressed
point in direction 90
change x by 80
start sound [Snap]

when [left arrow] key pressed
point in direction -90
change x by -80
start sound [Snap]

when [up arrow] key pressed
change y by 80
start sound [Snap]

when [down arrow] key pressed
change y by -80
start sound [Snap]

when green flag clicked
forever
  wait until <(distance to [Thin Ice 1]) < 30>
  start sound [Splash]
  go to x: -200 y: -80
end

when green flag clicked
forever
  wait until <(distance to [Thin Ice 2]) < 30>
  start sound [Splash]
  go to x: -200 y: -80
end

when green flag clicked
forever
  wait until <(distance to [Thin Ice 3]) < 30>
  start sound [Splash]
  go to x: -200 y: -80
end

when green flag clicked
forever
  wait until <(distance to [Thin Ice 4]) < 30>
  start sound [Splash]
  go to x: -200 y: -80
end

when green flag clicked
forever
  wait until <([abs] of (x position)) > 210>
  start sound [Splash]
  go to x: -200 y: -80
end

when green flag clicked
forever
  wait until <([abs] of (y position)) > 100>
  start sound [Splash]
  go to x: -200 y: -80
end` }
    ],
    steps: [
      { title: 'Read the map', do: 'One jump is 80 steps, which is 4 grid boxes. The lake has 6 squares across and 3 up. Draw it on paper and mark the four thin squares.' },
      { title: 'Jump, do not walk', do: 'Build the four arrow scripts with steps of 80. A jump always lands in the middle of a square.', code: 'when [right arrow] key pressed\npoint in direction 90\nchange x by 80' },
      { title: 'One thin square', do: 'On the penguin, keep waiting until the first thin ice is close. Then splash and go back to the start.', code: 'forever\n  wait until <(distance to [Thin Ice 1]) < 30>\n  start sound [Splash]\n  go to x: -200 y: -80\nend' },
      { title: 'Three more', do: 'Duplicate that script three times and choose another thin ice in each copy. Test every square.' },
      { title: 'Off the lake', do: 'Jumping off the grid also costs you the trip. The abs block drops the minus sign, so one test works for left and right.', code: 'wait until <([abs] of (x position)) > 210>' },
      { title: 'Reach the fish', do: 'The fish waits until the penguin is close, then celebrates and stops the game.' },
      { title: 'Snow falls', do: 'Let every thin ice hide after 3 seconds. Distance still works for a hidden sprite, so the danger stays.' }
    ],
    hints: ['Close means less than 30, because the squares are 80 apart. The next square can never be counted by mistake.', 'For y the lake ends at 80, so 100 is a good limit.', 'The safe path makes a big wave: over the first pair at the top, under the second pair at the bottom.'],
    play: [['is', 's("Thin Ice 1").visible && s("Penguin").x === -200', 'shows the danger first'], ['wait', 0.4], ['key', 'right arrow'], ['is', 's("Penguin").x === -120 && s("Penguin").y === -80', 'one jump is one square'], ['shot'], ['key', 'right arrow'], ['is', 's("Penguin").x === -200 && played().includes("Splash")', 'thin ice sends it back'], ['wait', 3], ['is', '!s("Thin Ice 1").visible && !s("Thin Ice 4").visible', 'the snow covers the ice'], ['key', 'up arrow'], ['key', 'right arrow'], ['is', 's("Penguin").x === -120 && s("Penguin").y === 0', 'second row'], ['key', 'right arrow'], ['is', 's("Penguin").x === -200 && s("Penguin").y === -80', 'hidden ice still counts'], ['key', 'left arrow'], ['is', 's("Penguin").x === -200', 'leaving the lake sends it back'], ['key', 'down arrow'], ['is', 's("Penguin").y === -80', 'also at the bottom'], ...['up', 'up', 'right', 'right', 'right', 'down', 'down', 'right', 'right', 'up'].map((k) => ['key', k + ' arrow']), ['is', 's("Penguin").x === 200 && s("Penguin").y === 0 && s("Fish").costume === "Fishbowl-a"', 'the safe path works'], ['key', 'up arrow'], ['is', 's("Fish").costume === "Fishbowl-b"', 'reaches the fish'], ['wait', 3.5], ['is', '!running()', 'the game ends'], ['flag'], ['is', 's("Penguin").x === -200 && s("Thin Ice 3").visible && s("Fish").costume === "Fishbowl-a"', 'a new game']]
  },
  questions: [
    { l: 1, q: 'Which block moves a sprite up?', a: ['change y by 10', 'change x by 10', 'change y by -10', 'change x by -10'], why: 'y is the up and down number, and plus means up.' },
    { l: 1, q: 'How many key scripts do you need for four-way controls?', a: ['4', '1', '2', '8'], why: 'Each arrow key has its own hat block.' },
    { l: 1, q: 'Which rotation style flips a sprite without turning it upside down?', a: ['left-right', 'all around', 'up-down', 'front'], why: 'left-right only mirrors the picture.' },
    { l: 1, q: 'What does a minus sign in change x do?', a: ['Moves the sprite to the left', 'Moves the sprite down', 'Makes the sprite smaller', 'Stops the sprite'], why: 'x gets smaller toward the left side.' },
    { l: 2, q: 'The sprite is at x 0, y 0. You tap right, right, up. Where is it?', code: 'when [right arrow] key pressed\nchange x by 30\n\nwhen [up arrow] key pressed\nchange y by 50', prove: ["'x ' + s('Cat').x + ', y ' + s('Cat').y", 0.2, [['right arrow', 0.07], ['a', 0.1], ['right arrow', 0.07], ['up arrow', 0.07]]], a: ['x 60, y 50', 'x 30, y 50', 'x 50, y 60', 'x 80, y 0'], why: 'Two taps right give 2 times 30, one tap up gives 50.' },
    { l: 2, q: 'What is wrong with this left key?', code: 'when [left arrow] key pressed\npoint in direction -90\nchange x by 10', a: ['The number must be -10', 'The direction must be 90', 'It must use change y', 'The key must be right'], why: 'The sprite looks left but slides right, because x grows.' },
    { l: 2, q: 'The horse faces left and stands on its head. Which block helps?', code: 'when [left arrow] key pressed\npoint in direction -90\nchange x by -10', a: ['set rotation style left-right', 'point in direction 180', 'change y by -10', 'next costume'], why: 'With all around, direction -90 turns the picture upside down.' },
    { l: 2, q: 'You tap the up key 4 times and the down key 3 times. What is y if it began at 0?', code: 'when [up arrow] key pressed\nchange y by 12\n\nwhen [down arrow] key pressed\nchange y by -12', a: ['12', '84', '0', '-12'], why: 'One more step up than down: 4 - 3 = 1, and 1 times 12 = 12.' },
    { l: 2, q: 'A second player wants the keys a and d for left and right. What do you do?', a: ['Add two key scripts to the second sprite', 'Change the arrow scripts of player one', 'Rename the second sprite to a', 'Add the letters to the costume'], why: 'Each player is a sprite with its own keys, so nobody loses controls.' },
    { l: 3, q: 'A maze has squares of 40 steps. The player starts at x -100. Which x can the player never reach with jumps of 40?', a: ['0', '-20', '20', '60'], why: '-100, -60, -20, 20, 60. The number 0 is not in this chain.' },
    { l: 3, q: 'What does this extra script do for a player who can walk off to the right?', code: 'when green flag clicked\nforever\n  wait until <(x position) > 200>\n  set x to -200\nend', a: ['The player comes back in on the left', 'The player stops at the right side', 'The player can no longer go right', 'The game ends at the right side'], why: 'As soon as x is more than 200, the sprite jumps to -200.' },
    { l: 3, q: 'Which taps bring the sprite from x 0, y 0 to x -40, y 60? Each tap is 20 steps.', a: ['Left 2 times, up 3 times', 'Left 3 times, up 2 times', 'Right 2 times, up 3 times', 'Left 2 times, down 3 times'], why: '-40 is 2 times -20 and 60 is 3 times 20.' },
    { l: 3, q: 'What does the sprite say after one tap on the right arrow, if it began at x 0, y 0?', code: 'when [right arrow] key pressed\nchange x by 25\nchange y by -5\nsay ((x position) + (y position))', prove: ["s('Cat').saying", 0.2, [['right arrow', 0.07]]], a: ['20', '25', '30', '-5'], why: 'x is 25 and y is -5. Together they make 20.' },
    { l: 3, q: 'Sprites sit 50 steps apart. Which test finds only the one square you stand on?', a: ['distance less than 25', 'distance less than 55', 'distance less than 100', 'distance more than 25'], why: 'The neighbors are 50 away, so a limit well under 50 never catches them.' }
  ]
}
