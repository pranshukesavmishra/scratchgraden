export default {
  id: 'L1S37', title: 'Bouncing and edges', concept: 'Edges, directions and what a bounce does to them',
  goals: ['I can keep a sprite on the stage with if on edge, bounce.', 'I can work out the new direction after a bounce.', 'I can add a small random turn so that a ball does not get stuck in one path.'],
  hook: 'Roll a ball straight at a wall and it comes straight back. Roll it on a slant and it leaves on a slant to the other side. The wall changes the direction, but not the speed.',
  explain: [
    "**if on edge, bounce** does two jobs: it checks if the sprite touches the edge of the stage, and if so it turns the sprite around like a ball at a wall. It has the if built in, so it can stand alone in a loop.",
    "Directions in Scratch: **0 is up, 90 is right, 180 is down and -90 is left**. On a slant, 45 is up and right, and 135 is down and right.",
    "On a floor or a paddle, up and down swap but left and right stay. The new direction is **180 - direction**. A ball that falls with 135 leaves with 45. At a side wall the new direction is **0 - direction**.",
    "Always the same angles make a boring path. Add a small **random turn** after a bounce, such as -10 to 10 degrees. Keep it small, or the bounce looks wrong."
  ],
  why: 'Pinball, air hockey, screensavers and brick games all live from bouncing. With one line of math you can bounce off anything and not only the edge.',
  blocks: ['if on edge, bounce', 'direction', 'point in direction ()', 'move () steps', 'pick random () to ()', '() - ()', 'turn right () degrees'],
  examples: [
    { title: 'A lost balloon', code: 'when green flag clicked\npoint in direction 60\nforever\n  move 3 steps\n  if on edge, bounce\nend', note: 'It travels for ever and never leaves the stage.' },
    { title: 'Bounce off a table', code: 'when green flag clicked\nforever\n  move 6 steps\n  if <touching [Table] ?> then\n    point in direction (180 - (direction))\n    move 12 steps\n  end\nend', note: 'The extra move takes the ball away from the table, so it does not bounce twice.' },
    { title: 'Change color at each wall', code: 'when green flag clicked\nforever\n  move 8 steps\n  if <touching [edge] ?> then\n    change [color] effect by 25\n  end\n  if on edge, bounce\nend', note: 'touching edge notices the wall, and bounce turns the sprite back.' }
  ],
  vocab: ['Direction: where a sprite points, as a number of degrees.', 'Bounce: to change direction at a wall and keep the speed.', 'Angle: how wide a turn is, measured in degrees.'],
  teach: ['Roll a real ball against a book on a table. Draw the path in and the path out and compare the slants.', 'Draw a cross with 0, 90, 180 and -90. Let the child place 45, 135, -45 and -135 between them.', 'Say a direction such as 150 and compute 180 minus 150 together. Draw both arrows and check that it looks like a bounce.', 'Leave out the extra move after the paddle and watch the ball shake inside it. Ask why it turns back and forth.'],
  watch: ['The ball sticks to the paddle and trembles, because it still touches it in the next round. Move it away or wait until it is clear.', 'The sprite flips upside down after a bounce. Set the rotation style to left-right or to do not rotate.', 'The ball gets stuck between left and right. A direction near 90 hardly goes up or down, so add a small random turn.'],
  ask: ['Which direction is down? 180.', 'A ball flies with 120 onto a paddle. What comes next? 60, because 180 minus 120 is 60.', 'Why does if on edge, bounce need no if around it? The question is already built in.'],
  support: 'Give the child a card with eight arrows and their numbers. For each bounce, find the arrow before, compute the number and point at the arrow after.',
  stretch: 'Let the ball get a little faster with each paddle hit, up to a top speed. Use a variable for the speed.',
  homework: 'Bounce a ball on the floor or roll it against a wall five times. Draw two of the paths and write a direction number next to each arrow.',
  easy: {
    title: 'Bouncing Beach Ball', story: 'A beach ball bounces across the sand all day long. Click it to give it a new push.', how: 'Watch the ball bounce. Click it to send it another way.',
    backdrops: ['Beach Rio'],
    sprites: [
      { name: 'Ball', from: 'Beachball', x: 0, y: 0, size: 90, sounds: ['Pop', 'Boing'], give: 'when green flag clicked\ngo to x: 0 y: 0\npoint in direction 50', code: `
when green flag clicked
forever
  move 7 steps
  if <touching [edge] ?> then
    start sound [Boing]
    change [color] effect by 20
  end
  if on edge, bounce
end

when this sprite clicked
start sound [Pop]
point in direction (pick random -180 to 180)` },
      { name: 'Crab', x: 120, y: -140, size: 50, rot: 'left-right', code: `
when green flag clicked
point in direction 90
forever
  move 2 steps
  next costume
  if on edge, bounce
  wait 0.1 seconds
end` }
    ],
    steps: [
      { title: 'Roll', do: 'The ball points in direction 50. Let it move 7 steps in a forever loop and watch it get stuck at the edge.' },
      { title: 'Bounce', do: 'Add if on edge, bounce inside the loop.', code: 'forever\n  move 7 steps\n  if on edge, bounce\nend' },
      { title: 'Celebrate each wall', do: 'Before the bounce, ask if the ball touches the edge. If so, play a sound and change the color.' },
      { title: 'Push it', do: 'When the ball is clicked, point it in a random direction from -180 to 180.' },
      { title: 'Add a crab', do: 'The crab walks along the sand and turns at the edge. Set its rotation style to left-right, so it stays on its feet.' }
    ],
    play: [['wait', 0.5], ['is', 's("Ball").x > 40 && s("Ball").y > 40', 'rolls up and right'], ['shot'], ['wait', 6], ['is', 'Math.abs(s("Ball").x) < 230 && Math.abs(s("Ball").y) < 170', 'stays on the stage'], ['is', 'played().includes("Boing")', 'bounces with a sound'], ['wait', 12], ['is', 'Math.abs(s("Ball").x) < 230 && Math.abs(s("Ball").y) < 170 && Math.abs(s("Crab").x) < 240', 'still there much later'], ['click', 'Ball'], ['is', 'played().includes("Pop")', 'can be pushed']]
  },
  tough: {
    title: 'Brick Bumper', story: 'Six glowing bricks float in the galaxy. Keep the ball in the air with your paddle and break them all.', how: 'Hold left and right to move the paddle. Break all 6 bricks. You have 3 balls.',
    backdrops: ['Galaxy', 'Party', 'Stars'], vars: { bricks: 6, balls: 3, bounce: 0 }, show: ['bricks', 'balls'],
    sprites: [
      ...[0, 1, 2, 3, 4, 5].map((i) => ({ name: 'Brick ' + (i + 1), from: 'Button3', costume: 'button3-b', x: -120 + (i % 3) * 120, y: i < 3 ? 125 : 70, size: 85, sounds: ['Glass Breaking'], code: `
when green flag clicked
set [color] effect to ${i * 25}
set [ghost] effect to 0
show
wait 0.2 seconds
wait until <touching [Ball] ?>
set [bounce] to 1
start sound [Glass Breaking]
change [bricks] by -1
repeat 5
  change [ghost] effect by 20
end
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
hide` })),
      { name: 'Paddle', x: 0, y: -135, size: 100, rot: "don't rotate", code: `
when green flag clicked
go to x: 0 y: -135
show
forever
  if <key [right arrow] pressed?> then
    change x by 9
  end
  if <key [left arrow] pressed?> then
    change x by -9
  end
  if <(x position) > 195> then
    set x to 195
  end
  if <(x position) < -195> then
    set x to -195
  end
end

when backdrop switches to [Party]
hide

when backdrop switches to [Stars]
hide` },
      { name: 'Ball', x: 0, y: -105, size: 55, costume: 'ball-a', sounds: ['Ping Pong Hit', 'Oops', 'Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Galaxy]
set [bricks] to 6
set [balls] to 3
set [bounce] to 0
say []
repeat until <(balls) = 0>
  go to x: 0 y: -60
  point in direction (pick random 25 to 45)
  wait 1 seconds
  repeat until <(y position) < -155>
    move 6 steps
    if on edge, bounce
    if <touching [Paddle] ?> then
      start sound [Ping Pong Hit]
      point in direction (180 - (direction))
      turn right (pick random -8 to 8) degrees
      set y to -112
    end
    if <(bounce) = 1> then
      set [bounce] to 0
      point in direction (180 - (direction))
    end
    if <(bricks) = 0> then
      switch backdrop to [Party]
      start sound [Win]
      go to x: 0 y: -40
      say [All bricks are gone!]
      stop [this script]
    end
  end
  start sound [Oops]
  change [balls] by -1
end
switch backdrop to [Stars]
start sound [Lose]
go to x: 0 y: 0
say [No balls left. Click the flag.]` }
    ],
    steps: [
      { title: 'Slide the paddle', do: 'Use key pressed in forever and keep the paddle between x -195 and 195.' },
      { title: 'Launch the ball', do: 'The ball starts in the middle, points up and right with a random angle from 25 to 45, waits a second and moves.' },
      { title: 'Bounce off the paddle', do: 'When it touches the paddle, the new direction is 180 minus the old one. Then lift the ball above the paddle, so it does not bounce twice.', code: 'point in direction (180 - (direction))\nset y to -112' },
      { title: 'Add a little luck', do: 'After the bounce, turn by a random number from -8 to 8, so no two games are the same.' },
      { title: 'Build one brick', do: 'It waits until the ball touches it, sets bounce to 1, takes 1 from bricks and fades out. Then duplicate it five times.' },
      { title: 'Let the ball listen', do: 'If bounce is 1, set it back to 0 and turn the ball with the same 180 rule. The ball does not need to know which brick it was.', code: 'if <(bounce) = 1> then\n  set [bounce] to 0\n  point in direction (180 - (direction))\nend' },
      { title: 'Lose a ball', do: 'The flight is a repeat until y is less than -155. After it, take one ball away and start again, until no balls are left.' },
      { title: 'Win', do: 'When bricks is 0, show the party and stop this script.' }
    ],
    hints: ['Ball trembles in the paddle? It still touches it after the turn. Set its y above the paddle at once.', 'Without the variable bounce, the ball would need one check for each of the six bricks.', 'Test the end quickly: set bricks to 1 by hand while the game runs.'],
    play: [['is', 'v("bricks") === 6 && v("balls") === 3', 'starts full'], ['is', 's("Ball").dir >= 25 && s("Ball").dir <= 45', 'launches up'], ['wait', 1.5], ['shot'], ['is', 's("Ball").y > -40', 'flies'], ['put', 'Paddle', 195, -135], ['key', 'right arrow', 0.3], ['is', 's("Paddle").x === 195', 'paddle stops at the side'], ['flag'], ['wait', 1.2], ['put', 'Paddle', 0, -135], ['put', 'Ball', 0, -130], ['wait', 0.1], ['is', 's("Ball").y > -115 && played().includes("Ping Pong Hit")', 'bounces off the paddle'], ['put', 'Ball', 0, 60], ['wait', 0.5], ['is', 'v("bricks") <= 5', 'a brick breaks'], ['wait', 0.3], ['is', '!s("Brick 5").visible && v("bounce") === 0', 'the brick is gone and the ball has turned'], ['put', 'Paddle', -195, -135], ['put', 'Ball', 150, -152], ['wait', 0.5], ['is', 'v("balls") <= 3 && Math.abs(s("Ball").x) < 235', 'ball stays on stage'], ['set', 'bricks', 0], ['wait', 1.5], ['is', 'backdrop() === "Party" && !s("Paddle").visible', 'wins without bricks'], ['flag'], ['wait', 0.1], ['is', 'v("bricks") === 6 && s("Brick 5").visible && s("Paddle").visible && backdrop() === "Galaxy"', 'plays again'], ['put', 'Paddle', -195, -135], ['set', 'balls', 1], ['wait', 1.2], ['down', 'left arrow'], ['put', 'Ball', 100, -160], ['wait', 0.5], ['up', 'left arrow'], ['is', 'v("balls") === 0 && backdrop() === "Stars" && s("Ball").saying.startsWith("No balls")', 'loses without balls']]
  },
  questions: [
    { l: 1, q: 'Which direction means straight up?', a: ['0', '90', '180', '-90'], why: '0 is up, 90 is right, 180 is down and -90 is left.' },
    { l: 1, q: 'What does if on edge, bounce do in the middle of the stage?', a: ['Nothing', 'It turns the sprite around', 'It stops the sprite', 'It moves the sprite to the edge'], why: 'The sprite is not at the edge, so the block does nothing.' },
    { l: 1, q: 'What stays the same when a ball bounces off a wall here?', a: ['The speed', 'The direction', 'The place', 'The angle number'], why: 'The bounce changes only where the sprite points.' },
    { l: 1, q: 'Which rotation style keeps a walking animal on its feet after a bounce?', a: ['left-right', 'all around', 'upside down', 'round and round'], why: 'left-right only mirrors the picture. With all around it would turn over.' },
    { l: 2, q: 'What does the sprite say?', code: 'when green flag clicked\npoint in direction 150\npoint in direction (180 - (direction))\nsay (direction)', prove: ['s("Cat").saying'], a: ['30', '-150', '150', '330'], why: '180 minus 150 is 30. Down and right becomes up and right.' },
    { l: 2, q: 'A ball flies with direction 45. Where is it going?', a: ['Up and right', 'Down and right', 'Up and left', 'Straight right'], why: '45 is halfway between 0, up, and 90, right.' },
    { l: 2, q: 'Why does this fish get stuck at the right side?', code: 'when green flag clicked\npoint in direction 90\nforever\n  move 4 steps\nend\nif on edge, bounce', a: ['The bounce is below the forever loop', 'The fish needs another costume', 'move 4 is too small to bounce', 'Direction 90 has no edge'], why: 'Blocks under forever never run. The bounce belongs inside.' },
    { l: 2, q: 'What does the sprite say?', code: 'when green flag clicked\npoint in direction 60\nrepeat 3\n  point in direction (0 - (direction))\nend\nsay (direction)', prove: ['s("Cat").saying'], a: ['-60', '60', '0', '-180'], why: 'It goes to -60, back to 60 and to -60 again.' },
    { l: 2, q: 'A ball always bounces between the same two spots. What helps most?', a: ['A small random turn after a bounce', 'A higher speed in every round', 'A second if on edge, bounce block', 'A bigger costume for the ball'], why: 'The turn changes the path a little, so the next bounce is somewhere else.' },
    { l: 3, q: 'The ball trembles inside the paddle. Why?', code: 'forever\n  move 5 steps\n  if <touching [Paddle] ?> then\n    point in direction (180 - (direction))\n  end\nend', a: ['It still touches and turns again and again', 'The 180 rule works only at the edge', 'The paddle also moves 5 steps', 'move 5 stands above the if'], why: 'After one turn it may still be inside the paddle, and the next round turns it back. Move it out first.' },
    { l: 3, q: 'What does the sprite say?', code: 'when green flag clicked\npoint in direction 170\npoint in direction (180 - (direction))\nturn right 20 degrees\npoint in direction (0 - (direction))\nsay (direction)', prove: ['s("Cat").saying'], a: ['-30', '30', '10', '-10'], why: '180 minus 170 is 10, plus 20 is 30, and 0 minus 30 is -30.' },
    { l: 3, q: 'A ball hits the wall on the right side with direction 70. Which direction comes next?', a: ['-70', '110', '70', '-110'], why: 'At a side wall left and right swap, so it is 0 minus 70. The ball goes on up, now to the left.' },
    { l: 3, q: 'The game should notice a lost ball at the bottom. The ball has if on edge, bounce. What is the best check?', a: ['y position < -155, just above the edge', 'y position < -300, far below the stage', 'touching edge, at any side', 'direction = 180, straight down'], why: 'touching edge is also true at the top and the sides, and y -300 is never reached because the ball bounces before.' },
    { l: 3, q: 'What is x at the end? The sprite never gets near the edge.', code: 'when green flag clicked\ngo to x: 0 y: 0\npoint in direction 90\nrepeat 5\n  move 20 steps\n  if on edge, bounce\n  if <(x position) > 50> then\n    point in direction (0 - (direction))\n  end\nend\nset x to (round (x position))', prove: ['s("Cat").x'], a: ['20', '100', '60', '40'], why: '20, 40, 60, then it turns to -90: 40, 20.' }
  ]
}
