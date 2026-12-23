const L = (p, d) => (d ? `(([${p} position] of [Leader]) + ${d})` : `([${p} position] of [Leader])`)
const ball = (name, costume, x, one, two, three, pop) => ({ name, from: 'Ball', x, y: 150, size: 110, costume, sounds: ['Zoop'], code: `
when green flag clicked
go to x: ${x} y: 150

${[one, two, three].map(([a, b], i) => `when [${i + 1}] key pressed\n${pop ? 'start sound [Zoop]\n' : ''}set x to ${L('x', a)}\nset y to ${L('y', b)}`).join('\n\n')}

when [m] key pressed
set x to ((x position) * -1)` })
export default {
  id: 'L1S15', title: 'Coordinate challenge', concept: 'Set, change, minus numbers and mirrors',
  goals: ['I can choose between set and change.', 'I can find the mirror point of any place.', 'I can place a sprite next to another one with a sum.'],
  hook: 'Stand in front of a mirror and lift your right hand. Your mirror friend does the same, but on the other side. Today numbers do that.',
  explain: [
    "**set x to 50** goes to one place, whatever was before. **change x by 50** adds to where the sprite is now. Run set four times and the sprite stays at 50. Run change four times and it has moved 200 steps.",
    "A **mirror point** has the same distance from the middle, but on the other side. The mirror of x 80 is x -80. The y stays the same.",
    "To turn any number into its opposite, multiply it by -1: **(x position) * -1**. It also works for minus numbers, because -80 * -1 is 80.",
    "A place can be a **sum**. **x position of Leader + 60** is always 60 steps to the right of the leader, wherever the leader stands."
  ],
  why: 'Symmetry makes butterflies, faces and buildings. Sums with coordinates keep a crown on a head and a team in formation.',
  blocks: ['set x to ()', 'set y to ()', 'change x by ()', 'change y by ()', '[x position] of ()', '() + ()', '() * ()'],
  examples: [
    { title: 'Set or change', code: 'when [s] key pressed\nset x to 60\n\nwhen [c] key pressed\nchange x by 60', note: 'Press each key three times and compare.' },
    { title: 'Jump to the mirror point', code: 'when [m] key pressed\nset x to ((x position) * -1)', note: 'Press m again and the sprite is back.' },
    { title: 'Stay by my side', code: 'when green flag clicked\nforever\n  set x to (([x position] of [Leader]) + 60)\n  set y to ([y position] of [Leader])\nend', note: 'The sprite sticks to the right side of the leader.' }
  ],
  vocab: ['Opposite number: the same number with the other sign, such as 5 and -5.', 'Mirror line: the line in the middle that both sides share.', 'Formation: a fixed pattern of places in a group.', 'Offset: how far one thing is from another.'],
  teach: ['Fold a paper with a wet paint dot. Read the x of both dots and compare the signs.', 'Give the child a number and ask for its mirror. Mix in minus numbers and zero.', 'Put a set key and a change key on the same sprite. Predict each result before the key is pressed.', 'Put a leader and a friend on the stage. Move the leader and ask for the x of the friend with an offset of 60.'],
  watch: ['set is used for steps, so the sprite moves once and then never again. Use change for steps.', 'The mirror sprite goes the same way, because the minus sign is missing.', 'The formation is only right when the leader is in the middle. The place was typed as a number and not as a sum.'],
  ask: ['What is the mirror of x -35? x 35.', 'What is x if you set it to 20 and then change it by -50? -30.', 'How do you place a hat 40 above a head? y position of the head plus 40.'],
  support: 'Draw a number line from -100 to 100. Slide a button along it for each change block and jump for each set block.',
  stretch: 'Make four dancers: one leader and three mirrors, for left and right, up and down, and both.',
  homework: 'Draw half a butterfly on squared paper with six points. Write their numbers and work out the other half.',
  easy: {
    title: 'Mirror Dance', story: 'Two dancers, one stage, and an invisible mirror in the middle. When one steps to the left, the other steps to the right.', how: 'Use the arrow keys to dance. Press space for a new pose.',
    backdrops: ['Concert'],
    sprites: [['Dancer', -120, 1], ['Mirror', 120, -1]].map(([name, x, k]) => ({ name, from: 'Ten80 Dance', x, y: -40, size: 55, dir: 90 * k, rot: 'left-right', costumes: ['Ten80 top freeze', 'Ten80 top R cross', 'Ten80 pop left', 'Ten80 pop front'], code: `
when green flag clicked
go to x: ${x} y: -40

when [right arrow] key pressed
change x by ${20 * k}

when [left arrow] key pressed
change x by ${-20 * k}

when [up arrow] key pressed
change y by 10

when [down arrow] key pressed
change y by -10

when [space] key pressed
next costume` })),
    steps: [
      { title: 'Mirror places', do: 'The dancer starts at x -120. Work out the mirror point for the second dancer. Both have the same y.' },
      { title: 'The dancer moves', do: 'Give the dancer scripts for the right and left arrow with change x.', code: 'when [right arrow] key pressed\nchange x by 20' },
      { title: 'The mirror answers', do: 'The mirror listens to the same keys but uses the opposite numbers.' },
      { title: 'Up and down', do: 'A mirror on the wall does not swap up and down. Which numbers do both dancers need for y?' },
      { title: 'Poses', do: 'Let space show the next costume on both. Check the rule: the two x numbers always add up to 0.' }
    ],
    play: [['is', 's("Dancer").x + s("Mirror").x === 0', 'mirror places'], ['key', 'right arrow'], ['key', 'right arrow'], ['is', 's("Dancer").x === -80 && s("Mirror").x === 80', 'opposite steps'], ['key', 'up arrow'], ['is', 's("Dancer").y === -30 && s("Mirror").y === -30', 'same height'], ['key', 'space'], ['is', 's("Dancer").costume === s("Mirror").costume && s("Dancer").costume === "Ten80 top R cross"', 'same pose'], ['shot'], ['key', 'left arrow'], ['is', 's("Dancer").x === -100 && s("Mirror").x === 100', 'and back']]
  },
  tough: {
    title: 'Grid Artist', story: 'Five balls make living pictures on squared paper. The yellow one leads. Wherever it goes, the others build a pattern around it, and one key flips the whole picture to the other side.', how: 'Move the yellow ball with the arrow keys. Press 1 for a plus, 2 for a square, 3 for a line. Press m for the mirror picture.',
    backdrops: ['Xy-grid-30px'],
    sprites: [
      { name: 'Leader', from: 'Ball', x: -90, y: 30, size: 110, code: `
when green flag clicked
go to x: -90 y: 30

when [right arrow] key pressed
change x by 30

when [left arrow] key pressed
change x by -30

when [up arrow] key pressed
change y by 30

when [down arrow] key pressed
change y by -30

when [m] key pressed
set x to ((x position) * -1)` },
      ball('Blue', 'ball-b', -210, [60, 0], [60, 60], [60, 30], true),
      ball('Pink', 'ball-c', -150, [-60, 0], [-60, 60], [-60, -30]),
      ball('Green', 'ball-d', 150, [0, 60], [60, -60], [120, 60]),
      ball('Purple', 'ball-e', 210, [0, -60], [-60, -60], [-120, -60])
    ],
    steps: [
      { title: 'Draw first', do: 'Draw the three patterns on squared paper with the leader in the middle. Write the offset next to every ball, such as +60, 0.' },
      { title: 'Steer the leader', do: 'Four arrow scripts with steps of 30, one grid box each. Use change, not set. Can you say why?' },
      { title: 'Blue finds its place', do: 'For key 1, blue sits 60 to the right of the leader and at the same height.', code: 'when [1] key pressed\nset x to (([x position] of [Leader]) + 60)\nset y to ([y position] of [Leader])' },
      { title: 'The plus is complete', do: 'Pink sits on the left, green above, purple below. Adding -60 is the same as going 60 back.' },
      { title: 'A square', do: 'Key 2 puts the four balls on the corners. Every corner needs two sums, and all four pairs of signs come up once.' },
      { title: 'A slope', do: 'Key 3 makes a sloped line through the leader: two balls on each side, 60 across and 30 up for each step.' },
      { title: 'Mirror picture', do: 'Key m multiplies the x of all five balls by -1. Press it with a pattern on the left side, then press it again.' }
    ],
    hints: ['Move the leader away from the middle and press 1 again. If the plus falls apart, somebody uses a typed number in place of a sum.', 'The signs for the corners are: plus plus, minus plus, plus minus, minus minus.', 'If one ball stays behind when you press m, it has no m script.'],
    play: [['is', 's("Leader").x === -90 && s("Purple").x === 210', 'the balls wait at the top'], ['key', '1'], ['is', 's("Blue").x === -30 && s("Pink").x === -150 && s("Green").y === 90 && s("Purple").y === -30 && s("Green").x === -90', 'a plus around the leader'], ['key', 'down arrow'], ['key', 'right arrow'], ['is', 's("Leader").x === -60 && s("Leader").y === 0', 'the leader walks one box'], ['key', '3'], ['is', 's("Green").x === 60 && s("Green").y === 60 && s("Purple").x === -180 && s("Purple").y === -60 && s("Blue").y === 30 && s("Pink").y === -30', 'a sloped line'], ['key', '2'], ['is', 's("Blue").x === 0 && s("Blue").y === 60 && s("Purple").x === -120 && s("Purple").y === -60 && s("Green").x === 0 && s("Green").y === -60', 'a square around the new place'], ['shot'], ['key', 'm'], ['is', 's("Leader").x === 60 && s("Green").x === 0 && s("Purple").x === 120 && s("Purple").y === -60', 'the mirror picture'], ['key', 'm'], ['is', 's("Leader").x === -60 && s("Purple").x === -120', 'two mirrors bring it back'], ['flag'], ['is', 's("Leader").x === -90 && s("Blue").x === -210 && s("Purple").y === 150', 'resets']]
  },
  questions: [
    { l: 1, q: 'Which block adds to the place the sprite has now?', a: ['change x by 10', 'set x to 10', 'go to x: 10 y: 0', 'x position'], why: 'change means add. set forgets the old number.' },
    { l: 1, q: 'What is the opposite of 45?', a: ['-45', '54', '0', '450'], why: 'Same distance from zero, on the other side.' },
    { l: 1, q: 'A sprite is at x 0. Where is its mirror point?', a: ['Also at x 0', 'At x 240', 'At x -240', 'It has none'], why: 'It stands on the mirror line itself.' },
    { l: 1, q: 'What is an offset?', a: ['How far one thing is from another', 'A sprite outside the stage', 'A block that turns things off', 'The largest x number'], why: 'For example, 60 to the right of the leader.' },
    { l: 2, q: 'You press k three times. Where is the sprite if it began at x 0?', code: 'when [k] key pressed\nset x to 40', prove: ["s('Cat').x", 0.2, [['k', 0.07], ['a', 0.1], ['k', 0.07], ['a', 0.1], ['k', 0.07]]], a: ['40', '120', '0', '80'], why: 'set always goes to the same number.' },
    { l: 2, q: 'You press k twice, then z once. Where is the sprite if it began at x 0?', code: 'when [k] key pressed\nchange x by 40\n\nwhen [z] key pressed\nchange x by -15', prove: ["s('Cat').x", 0.2, [['k', 0.07], ['a', 0.1], ['k', 0.07], ['z', 0.07]]], a: ['65', '25', '80', '95'], why: 'change adds up: 40 + 40 - 15 = 65.' },
    { l: 2, q: 'A moth sits at x -70, y 55. The mirror line is the y axis. Where is the mirror moth?', a: ['x 70, y 55', 'x 70, y -55', 'x -70, y -55', 'x 55, y -70'], why: 'Only the side changes, so only x gets the other sign.' },
    { l: 2, q: 'What does the sprite say?', code: 'when green flag clicked\nset x to -25\nset x to ((x position) * -1)\nsay (x position)', prove: ["s('Cat').saying"], a: ['25', '-25', '0', '-26'], why: '-25 times -1 is 25.' },
    { l: 2, q: 'The king stands at x 30, y -40. Where is the crown?', code: '// on the Crown\nset x to ([x position] of [King])\nset y to (([y position] of [King]) + 50)', a: ['x 30, y 10', 'x 80, y -40', 'x 30, y 50', 'x 0, y 50'], why: 'The x is the same, and -40 + 50 = 10.' },
    { l: 3, q: 'What does the sprite say at the end?', code: 'when green flag clicked\nset x to 10\nrepeat 3\n  change x by 20\n  set x to ((x position) * -1)\nend\nsay (x position)', prove: ["s('Cat').saying"], a: ['-30', '70', '-70', '30'], why: '10 becomes 30, then -30. Then -10, then 10. Then 30, then -30.' },
    { l: 3, q: 'Two skaters start at x -60 and x 60. The first moves by change x by 15. What keeps the mirror right?', a: ['change x by -15', 'change x by 15', 'set x to -15', 'change y by -15'], why: 'The two x numbers must always add up to 0, so the second needs the opposite step.' },
    { l: 3, q: 'The bird sits right of the leader. When the leader moves on, the bird stays behind until you press 1. What helps?', code: 'when [1] key pressed\nset x to (([x position] of [Leader]) + 50)', a: ['Put the set block in a forever loop', 'Use change x by 50 for the bird', 'Write a bigger number than 50', 'Set the y position as well'], why: 'The sum is worked out only when the block runs. In a loop it is worked out again and again.' },
    { l: 3, q: 'Which point is the mirror of x 40, y -20 if you mirror both across and up and down?', a: ['x -40, y 20', 'x -40, y -20', 'x 40, y 20', 'x -20, y 40'], why: 'Both numbers get the other sign.' },
    { l: 3, q: 'Six ducks swim in a row, 25 steps apart. The first is at x -60. Where is the last?', a: ['x 65', 'x 90', 'x 25', 'x 150'], why: 'There are five gaps between six ducks: -60 + 5 times 25 = 65.' }
  ]
}
