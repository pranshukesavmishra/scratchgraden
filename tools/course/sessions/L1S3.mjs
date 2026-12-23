export default {
  id: 'L1S3', title: 'Move and turn', concept: 'Steps, degrees and direction',
  goals: ['I can say which way a sprite faces from its direction number.', 'I can pick the turn that makes a corner sharp or wide.', 'I can plan a route and drive it back the same way.'],
  hook: 'Stand up. Walk three steps, turn a quarter to the right, and do it four times. Where are you now? You just walked a shape with your feet.',
  explain: [
    "**move** walks in the direction the sprite is facing. Direction is a number: **90** is right, **0** is up, **-90** is left and **180** is down.",
    "**turn right 90 degrees** is a quarter turn. 180 degrees faces back, and 360 degrees is a full spin that ends where it started.",
    "The number in the turn block is how far the sprite **turns away from its path**, not the corner you see in the drawing. For a triangle with 60 degree corners the sprite must turn 120, because 180 - 60 = 120.",
    "To drive a route back, turn around, use the moves in the opposite order, and swap every left turn with a right turn."
  ],
  why: 'Delivery drones, robot vacuums and the maps in a phone all describe a path the same way: go this far, turn this much, go again.',
  blocks: ['move () steps', 'turn right () degrees', 'turn left () degrees', 'point in direction ()', 'go to x: () y: ()', 'wait () seconds'],
  examples: [
    { title: 'An L shape', code: 'when green flag clicked\npoint in direction 90\nmove 100 steps\nwait 0.5 seconds\nturn left 90 degrees\nmove 60 steps', note: 'Right first, then up. The turn changes what move means.' },
    { title: 'A triangle', code: 'when green flag clicked\nmove 100 steps\nturn left 120 degrees\nwait 0.5 seconds\nmove 100 steps\nturn left 120 degrees\nwait 0.5 seconds\nmove 100 steps\nturn left 120 degrees', note: 'Three turns of 120 make 360, so it ends facing the way it began.' },
    { title: 'There and back', code: 'when green flag clicked\nmove 120 steps\nwait 1 seconds\nturn right 180 degrees\nmove 120 steps', note: 'After a turn of 180 the same move brings it home.' }
  ],
  vocab: ['Degree: the unit for a turn. A full turn has 360.', 'Direction: the way a sprite faces, as a number.', 'Quarter turn: a turn of 90 degrees.', 'Route: a path made of moves and turns.'],
  teach: ['Click the direction box in a point in direction block and drag the arrow around the dial. Say the four main numbers together.', 'Let the child be the bug and walk your spoken orders. Then the child gives you orders to reach the door.', 'Drive a square with four quarter turns. Ask what the four turns add up to.', 'Try to drive a triangle with turns of 60. It fails. Draw the straight line on past the corner and measure the turn from there.'],
  watch: ['The bug points a strange way at the start, because the last run left it turned. Begin with point in direction 90.', 'Left and right are mixed up when the bug faces down. Turn the page, or your body, to face the same way as the bug.', 'The corner angle was used in place of the turn. Subtract the corner from 180.'],
  ask: ['Which way is direction 0? Up.', 'What do the turns of a closed square add up to? 360 degrees, one full turn.', 'You turned right 45 on the way out. What do you turn on the way back? Left 45.'],
  support: 'Put a paper arrow on the table and turn it by hand for each turn block before you build it.',
  stretch: 'Drive a star with five points. The turn at each point is 144 degrees. How far does the bug spin in total?',
  homework: 'Write a route from your bed to the kitchen with steps and quarter turns. Test it with your eyes nearly closed.',
  easy: {
    title: 'Patrol Square', story: 'One ripe strawberry and one loyal ladybug. The guard walks a perfect square around it and stops exactly where the patrol began.', how: 'Click the green flag. One grid box is 30 steps wide, so you can count.',
    backdrops: ['Xy-grid-30px'],
    sprites: [
      { name: 'Ladybug', from: 'Ladybug1', x: -90, y: 90, size: 60, code: `
when green flag clicked
go to x: -90 y: 90
point in direction 90
say [Patrol time!] for 1 seconds
move 180 steps
turn right 90 degrees
wait 0.5 seconds
move 180 steps
turn right 90 degrees
wait 0.5 seconds
move 180 steps
turn right 90 degrees
wait 0.5 seconds
move 180 steps
turn right 90 degrees
say [All safe.] for 2 seconds` },
      { name: 'Strawberry', x: 0, y: 0, size: 80 }
    ],
    steps: [
      { title: 'Put the guard in place', do: 'Send the ladybug to x -90, y 90 and point it to the right.', code: 'go to x: -90 y: 90\npoint in direction 90' },
      { title: 'Walk one side', do: 'The side is 6 boxes long and each box is 30 steps. Work out the number, move, and make a quarter turn to the right.' },
      { title: 'Add a short wait', do: 'Wait half a second after each turn, so you can see every corner.' },
      { title: 'Finish the square', do: 'Build the side, turn and wait three more times. The guard must stop on the box where it started.' },
      { title: 'Report', do: 'End with a line such as All safe. Check that the ladybug faces right again.' }
    ],
    play: [['is', 's("Ladybug").x === -90 && s("Ladybug").y === 90 && s("Ladybug").dir === 90', 'starts on the corner'], ['wait', 1.1], ['is', 'Math.round(s("Ladybug").x) === 90 && Math.round(s("Ladybug").y) === 90', 'first corner'], ['wait', 0.5], ['is', 'Math.round(s("Ladybug").y) === -90 && Math.round(s("Ladybug").x) === 90', 'second corner'], ['shot'], ['wait', 1.2], ['is', 'Math.round(s("Ladybug").x) === -90 && Math.round(s("Ladybug").y) === 90 && s("Ladybug").dir === 90', 'back home facing right']]
  },
  tough: {
    title: 'Bug Road Trip', story: 'A beetle races across the savanna to the green flag. The road zigzags around rocks and trees, and no two parts are the same. Then it has to find the same way home.', how: 'Click the green flag. The beetle drives five legs out, honks at the flag, and drives five legs back.',
    backdrops: ['Savanna'],
    sprites: [
      { name: 'Rock', from: 'Rocks', x: 5, y: -112, size: 70 },
      { name: 'Tree', from: 'Trees', x: 98, y: 44, size: 45 },
      { name: 'Flag', from: 'Green Flag', x: 212, y: 22, size: 90, code: `
when green flag clicked
wait 4 seconds
say [You made it!] for 2 seconds` },
      { name: 'Beetle', x: -200, y: -120, size: 55, sounds: ['Clown Honk', 'Tada'], code: `
when green flag clicked
go to x: -200 y: -120
point in direction 90
wait 1 seconds
move 100 steps
turn left 45 degrees
wait 0.6 seconds
move 140 steps
turn right 90 degrees
wait 0.6 seconds
move 140 steps
turn left 135 degrees
wait 0.6 seconds
move 90 steps
turn right 90 degrees
wait 0.6 seconds
move 95 steps
start sound [Clown Honk]
wait 2 seconds
turn right 180 degrees
move 95 steps
turn left 90 degrees
wait 0.6 seconds
move 90 steps
turn right 135 degrees
wait 0.6 seconds
move 140 steps
turn left 90 degrees
wait 0.6 seconds
move 140 steps
turn right 45 degrees
wait 0.6 seconds
move 100 steps
turn right 180 degrees
start sound [Tada]
say [Home again!] for 2 seconds` }
    ],
    steps: [
      { title: 'Draw the map', do: 'On paper, draw: right 100, slope up 140, slope down 140, straight up 90, right 95. Write the turn next to each corner.' },
      { title: 'Reset the beetle', do: 'Start at x -200, y -120, facing right, every time.' },
      { title: 'First slope', do: 'Drive 100 steps, then turn left 45 degrees to climb. Test after each corner, not at the end.', code: 'move 100 steps\nturn left 45 degrees\nwait 0.6 seconds\nmove 140 steps' },
      { title: 'Over the top', do: 'At the top the beetle must swing from the climb to the slope down. Work out how many degrees that is.' },
      { title: 'Up to the flag', do: 'From the slope down, turn until the beetle points straight up. This is the biggest turn of the trip. Then reach the flag and honk.' },
      { title: 'Turn around', do: 'Turn 180 degrees and read your own code from the bottom to the top. Use the same moves and swap each left with right.' },
      { title: 'Park at home', do: 'The beetle must stop on its first spot and face right. If it is off, look for one turn that was not swapped.' }
    ],
    hints: ['The beetle climbs at direction 45 and must go down at direction 135. How far apart are those numbers?', 'From direction 135 to direction 0 is 135 degrees to the left.', 'On the way back the first turn undoes the last turn of the way out.'],
    play: [['is', 's("Beetle").x === -200 && s("Beetle").dir === 90', 'starts at home'], ['wait', 1.4], ['is', 'Math.round(s("Beetle").x) === -100 && s("Beetle").dir === 45', 'first leg'], ['wait', 0.6], ['is', 'Math.abs(s("Beetle").y + 21) < 1.5 && s("Beetle").dir === 135', 'top of the slope'], ['wait', 1.9], ['is', 'Math.abs(s("Beetle").x - 193) < 1.5 && Math.abs(s("Beetle").y + 30) < 1.5', 'reaches the flag'], ['is', 'played().length === 1', 'honks at the flag'], ['wait', 0.3], ['shot'], ['wait', 5], ['is', 'Math.abs(s("Beetle").x + 200) < 0.5 && Math.abs(s("Beetle").y + 120) < 0.5 && Math.round(s("Beetle").dir) === 90', 'comes home the same way'], ['put', 'Beetle', 0, 0], ['flag'], ['is', 's("Beetle").x === -200 && s("Beetle").y === -120', 'resets']]
  },
  questions: [
    { l: 1, q: 'Which direction number points to the right?', a: ['90', '0', '180', '-90'], why: 'Scratch counts from up, which is 0. A quarter turn to the right is 90.' },
    { l: 1, q: 'How many degrees are in a full turn?', a: ['360', '90', '180', '100'], why: 'Four quarter turns of 90 make 360.' },
    { l: 1, q: 'What does the move block do?', a: ['Walks the way the sprite faces', 'Always walks to the right', 'Turns the sprite around', 'Jumps to the middle'], why: 'move follows the direction of the sprite.' },
    { l: 1, q: 'Which block makes the sprite face up, however it stands now?', a: ['point in direction 0', 'turn right 0 degrees', 'move 0 steps', 'turn left 90 degrees'], why: 'point sets the direction. A turn only adds to the direction it already has.' },
    { l: 2, q: 'Which direction does the sprite face at the end?', code: 'when green flag clicked\npoint in direction 90\nturn right 45 degrees\nturn right 45 degrees', prove: ["Math.round(s('Cat').dir)"], a: ['180', '90', '0', '45'], why: '90 + 45 + 45 = 180, which is down.' },
    { l: 2, q: 'The sprite starts at x 0, y 0. What is its y at the end?', code: 'when green flag clicked\npoint in direction 90\nmove 100 steps\nturn right 90 degrees\nmove 40 steps', prove: ["Math.round(s('Cat').y)"], a: ['-40', '40', '100', '-100'], why: 'After the turn it faces down, so the 40 steps lower y to -40.' },
    { l: 2, q: 'What does this change?', code: 'when green flag clicked\npoint in direction 90\nturn right 360 degrees', a: ['Nothing you can see', 'It faces left', 'It faces up', 'It moves 360 steps'], why: 'A full turn ends in the same direction. With no wait, you do not even see the spin.' },
    { l: 2, q: 'A sprite faces left (-90). Which turn makes it face up (0)?', a: ['turn right 90 degrees', 'turn left 90 degrees', 'turn right 180 degrees', 'turn left 45 degrees'], why: 'A right turn adds to the direction: -90 + 90 = 0.' },
    { l: 2, q: 'The bug should walk a square, but it only goes back and forth. What is wrong?', code: 'move 80 steps\nturn right 180 degrees\nmove 80 steps\nturn right 180 degrees', a: ['The turn must be 90', 'The moves must be longer', 'The turns must go left', 'A wait is missing'], why: '180 faces straight back. A square corner needs a quarter turn.' },
    { l: 3, q: 'You want a path with a sharp corner of 30 degrees. How far must the sprite turn there?', a: ['150 degrees', '30 degrees', '60 degrees', '330 degrees'], why: 'The turn is measured from the straight path: 180 - 30 = 150.' },
    { l: 3, q: 'How far is the sprite from where it started?', code: 'when green flag clicked\npoint in direction 90\nmove 70 steps\nturn left 90 degrees\nmove 20 steps\nturn left 90 degrees\nmove 70 steps', prove: ["Math.round(Math.hypot(s('Cat').x, s('Cat').y)) + ' steps'"], a: ['20 steps', '160 steps', '0 steps', '70 steps'], why: '70 right and 70 left cancel out. Only the 20 steps up are left.' },
    { l: 3, q: 'A route out is: move 60, turn left 30, move 90. After turning around, which route goes home?', a: ['move 90, turn right 30, move 60', 'move 60, turn left 30, move 90', 'move 90, turn left 30, move 60', 'move 60, turn right 30, move 90'], why: 'Use the moves backward and swap left with right.' },
    { l: 3, q: 'How many times must these two blocks run to walk a closed shape once?', code: 'move 50 steps\nturn right 45 degrees', a: ['8', '4', '6', '45'], why: 'The turns must add up to 360, and 360 / 45 = 8.' },
    { l: 3, q: 'The first run is perfect, but the second run goes off the stage. Where is the bug?', code: 'when green flag clicked\ngo to x: 0 y: 0\nmove 100 steps\nturn right 90 degrees\nmove 100 steps', a: ['The direction is never reset', 'The place is never reset', 'The second move is too long', 'The turn needs a wait first'], why: 'The second run starts facing down. Add point in direction 90 to the reset.' }
  ]
}
