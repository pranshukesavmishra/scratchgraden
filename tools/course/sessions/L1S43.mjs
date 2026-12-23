const drop = (n) => ({ name: 'Drop ' + n, from: 'Ball', x: -170 + n * 85, y: 150 - n * 35, size: 55, costumes: ['ball-b'], code: `
when green flag clicked
hide
wait ${(n * 0.6).toFixed(1)} seconds
show
forever
  go to x: (pick random -210 to 210) y: 170
  repeat until <(y position) < -165>
    change y by (fall)
    if <touching [Cat] ?> then
      set [wet] to 1
    end
  end
end` })
const meteor = (n, extra, wait, size) => ({ name: 'Meteor ' + n, from: 'Rocks', x: n === 1 ? -120 : 90, y: n === 1 ? 120 : 60, size, vars: { close: 0 }, sounds: ['Coin', 'Clang'], code: `
when green flag clicked
hide
wait ${wait} seconds
show
forever
  go to x: (pick random -210 to 210) y: 170
  set [close] to 0
  repeat until <(y position) < -165>
    change y by (fall)
    change y by ${extra}
    turn right 4 degrees
    if <(distance to [Rocket]) < 85> then
      set [close] to 1
    end
    if <touching [Rocket] ?> then
      set [close] to 0
      set y to -170
      start sound [Clang]
      if <(shield) = 1> then
        set [shield] to 0
      else
        set [over] to 1
      end
    end
  end
  if <(close) = 1> then
    change [score] by 5
    start sound [Coin]
  end
end` })
export default {
  id: 'L1S43', title: 'Dodge and survive', concept: 'Survival games: stay safe while the danger grows',
  goals: ['I can count survived seconds as the score.', 'I can make things fall from the top or fly in from the side, again and again.', 'I can make a game harder little by little with a speed variable.'],
  hook: 'Think of dodgeball. There is nothing to collect and nowhere to run to. You win simply by lasting longer than everyone else, and it gets harder every minute.',
  explain: [
    "In a survival game the **score is time**. One small script waits 1 second and adds 1, over and over, for as long as the player is safe. The longer you last, the bigger the number.",
    "Each hazard runs a **round trip**: jump to a random place at the top, fall until it is below the player, and jump back up. One sprite can fall a hundred times. For a sideways hazard, do the same with x: start at the right edge with a random y and fly to the left.",
    "Keep the falling speed in a **variable**. When a script changes it a tiny bit every few seconds, all hazards speed up together. Small changes matter: 0.2 more feels fair, while 5 more is suddenly impossible."
  ],
  why: 'Endless games are fun because the player always loses in the end and always wants to last one second more.',
  blocks: ['change y by ()', 'repeat until <>', 'pick random () to ()', '() < ()', 'change () by ()', 'distance to ()'],
  examples: [
    { title: 'A leaf that always comes back', code: 'when green flag clicked\nforever\n  go to x: (pick random -200 to 200) y: 170\n  repeat until <(y position) < -160>\n    change y by -4\n  end\nend', note: 'The inner loop is one fall. The outer loop starts the next one.' },
    { title: 'Time as the score', code: 'when green flag clicked\nset [seconds] to 0\nrepeat until <(caught) = 1>\n  wait 1 seconds\n  change [seconds] by 1\nend', note: 'The counting stops by itself when the player is caught.' },
    { title: 'From the side', code: 'when green flag clicked\nforever\n  go to x: 220 y: (pick random -120 to 120)\n  repeat until <(x position) < -210>\n    change x by -7\n  end\nend', note: 'Fixed x, random y: the opposite of falling.' }
  ],
  vocab: ['Hazard: a thing the player must not touch.', 'Survival: a game where lasting longer is the goal.', 'Difficulty curve: how quickly a game gets harder.'],
  teach: ['Drop a paper ball from different places and ask what is fixed and what is random: the height is fixed, the side is random.', 'Build the inner loop alone, with one fall. Then wrap it in forever.', 'Add the survival clock and read out the final time of three players.', 'Replace the number in change y with a variable. Change it live while a child plays, and ask when it stops being fun.'],
  watch: ['The hazard falls once and sticks to the bottom. The jump back to the top must be inside the outer loop.', 'The test y < -300 can never be true, because Scratch keeps sprites on the stage. Test for about -165.', 'All hazards start together in one row. Give each a different wait at the start.'],
  ask: ['Why put the speed in a variable? One change then speeds up every hazard at once.', 'What is random for a rock that comes from the right side? Its y, the height.', 'Why start each hazard after a different wait? So there is always a gap to slip through.'],
  support: 'Give the falling loop finished and let the child choose the start height, the speed and the number of drops.',
  stretch: 'Add a calm moment: every 20 seconds all hazards slow down for 3 seconds.',
  homework: 'Ask two people at home to play your game three times each. Write down the times. Is it too easy, too hard or fair?',
  easy: {
    title: 'Raindrop Dodge', story: 'This cat cannot stand getting wet, and the clouds have just opened. How many seconds can it stay dry?', how: 'Left and right arrows move the cat.',
    backdrops: ['Urban'], vars: { seconds: 0, fall: -5, wet: 0 }, show: ['seconds'],
    stage: { code: `
when green flag clicked
set [seconds] to 0
set [fall] to -5
wait 0.1 seconds
repeat until <(wet) = 1>
  wait 1 seconds
  change [seconds] by 1
  change [fall] by -0.2
end` },
    sprites: [drop(1), drop(2), drop(3),
      { name: 'Cat', from: 'Cat 2', x: 0, y: -130, size: 60, rot: 'left-right', sounds: ['Splash'], code: `
when green flag clicked
set [wet] to 0
go to x: 0 y: -130
say []
repeat until <(wet) = 1>
  if <key [right arrow] pressed?> then
    point in direction 90
    move 8 steps
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 8 steps
  end
end
start sound [Splash]
say (join [Soaked! Dry seconds: ] (seconds)) for 3 seconds
stop [all]` }
    ],
    steps: [
      { title: 'One falling drop', do: 'A drop jumps to a random x at the top, then falls until its y is below -165. Put this in forever.', code: 'go to x: (pick random -210 to 210) y: 170\nrepeat until <(y position) < -165>\n  change y by (fall)\nend' },
      { title: 'Move the cat', do: 'Give the cat left and right controls that work until wet is 1.' },
      { title: 'Get wet', do: 'While it falls, each drop asks if it touches the cat. If so, it sets wet to 1.' },
      { title: 'Count the dry time', do: 'The stage adds 1 to seconds after every second, and makes fall a little more negative.', code: 'wait 1 seconds\nchange [seconds] by 1\nchange [fall] by -0.2' },
      { title: 'More rain', do: 'Copy the code to the other two drops, with a different wait at the start of each.' }
    ],
    play: [['is', 'v("wet") === 0 && v("fall") === -5', 'resets'], ['set', 'fall', 0], ['key', 'right arrow', 0.4], ['is', 's("Cat").x > 50', 'cat runs'], ['wait', 2], ['is', 's("Drop 1").visible && s("Drop 3").visible', 'drops are out'], ['put', 'Drop 1', -150, 90], ['put', 'Drop 2', -20, 10], ['put', 'Drop 3', 190, 60], ['shot'], ['is', 'v("seconds") >= 2 && v("wet") === 0', 'time is the score'], ['put', 'Cat', 0, -130], ['put', 'Drop 2', 0, -125], ['wait', 0.2], ['is', 'v("wet") === 1 && s("Cat").saying.includes("Soaked")', 'one drop ends it'], ['wait', 3.3], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("seconds") === 0 && v("wet") === 0 && s("Cat").x === 0', 'plays again']]
  },
  tough: {
    title: 'Meteor Rush', story: 'Your rocket is lost in a stream of space rocks. Every second counts, and flying close to a rock without touching it earns extra points.', how: 'Arrow keys fly the rocket. +1 for each second, +5 for a near miss. Catch the star for a shield that takes one hit.',
    backdrops: ['Stars'], vars: { score: 0, shield: 0, fall: -4, over: 0 }, show: ['score', 'shield'],
    stage: { code: `
when green flag clicked
set [score] to 0
set [shield] to 0
set [fall] to -4
wait 0.1 seconds
repeat until <(over) = 1>
  repeat 5
    wait 1 seconds
    if <(over) = 0> then
      change [score] by 1
    end
  end
  if <(fall) > -11> then
    change [fall] by -1
  end
end` },
    sprites: [
      meteor(1, 1, '0.5', 50), meteor(2, -2, '1.5', 38),
      { name: 'Comet', from: 'Rocks', x: 180, y: -60, size: 32, vars: { close: 0 }, sounds: ['Coin', 'Clang'], code: `
when green flag clicked
hide
set [color] effect to 120
wait 4 seconds
show
forever
  go to x: 225 y: (pick random -130 to 130)
  set [close] to 0
  repeat until <(x position) < -215>
    change x by (fall)
    change x by -2
    if <(distance to [Rocket]) < 85> then
      set [close] to 1
    end
    if <touching [Rocket] ?> then
      set [close] to 0
      set x to -225
      start sound [Clang]
      if <(shield) = 1> then
        set [shield] to 0
      else
        set [over] to 1
      end
    end
  end
  if <(close) = 1> then
    change [score] by 5
    start sound [Coin]
  end
end` },
      { name: 'Shield Star', from: 'Star', x: 20, y: 130, size: 80, sounds: ['Fairydust'], code: `
when green flag clicked
hide
forever
  wait (pick random 5 to 9) seconds
  go to x: (pick random -200 to 200) y: 170
  show
  repeat until <(y position) < -165>
    change y by -3
    if <touching [Rocket] ?> then
      start sound [Fairydust]
      set [shield] to 1
      set y to -170
    end
  end
  hide
end` },
      { name: 'Rocket', from: 'Rocketship', x: 0, y: -100, size: 36, sounds: ['Lose'], code: `
when green flag clicked
set [over] to 0
go to x: 0 y: -100
clear graphic effects
say []
repeat until <(over) = 1>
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
  if <(shield) = 1> then
    set [color] effect to 100
  else
    set [color] effect to 0
  end
end
start sound [Lose]
say (join [Final score: ] (score)) for 3 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Fly', do: 'The rocket moves in four directions until over is 1. Reset over and the place on the flag.' },
      { title: 'Two falling meteors', do: 'Both use the shared fall speed. Add a small extra change to each so one is slow and one is fast.', code: 'change y by (fall)\nchange y by -2' },
      { title: 'A comet from the side', do: 'Start at the right edge with a random y, and use change x.' },
      { title: 'Hit or shield', do: 'When a rock touches the rocket, send the rock away first. Then: if there is a shield, use it up, else the game is over.' },
      { title: 'Near misses', do: 'Give each rock its own variable called close. If the distance to the rocket gets below 85, set it to 1. At the end of the flight, close and no hit means 5 points.', code: 'if <(distance to [Rocket]) < 85> then\n  set [close] to 1\nend' },
      { title: 'Score and speed', do: 'The stage adds a point each second. After every 5 seconds it makes fall one step faster, but never beyond -11.' },
      { title: 'The shield star', do: 'It falls after a random wait. Show the player that the shield is on by changing the rocket color.' }
    ],
    hints: ['Sending the rock past the end of its trip, with set y to -170, also ends the inner loop. That is why one hit can never count twice.', 'close must belong to one sprite only. Pick "For this sprite only" when you make it.', 'Set close back to 0 on a hit, or the player gets a bonus for crashing.'],
    play: [['is', 'v("score") === 0 && v("over") === 0', 'starts'], ['set', 'fall', 0], ['put', 'Rocket', -200, -140], ['key', 'up arrow', 0.3], ['is', 's("Rocket").y > -110', 'flies'], ['wait', 1.6], ['put', 'Meteor 1', 48, 8], ['put', 'Meteor 2', 150, 100], ['put', 'Rocket', -10, -40], ['shot'], ['wait', 0.1], ['put', 'Rocket', -200, -140], ['put', 'Meteor 1', 60, -170], ['wait', 0.2], ['is', 'v("score") >= 6', 'a near miss earns 5'], ['set', 'fall', 0], ['set', 'shield', 1], ['put', 'Meteor 2', -200, -138], ['wait', 0.2], ['is', 'v("shield") === 0 && v("over") === 0', 'the shield takes one hit'], ['set', 'fall', 0], ['put', 'Meteor 2', -200, -138], ['wait', 0.2], ['is', 'v("over") === 1 && s("Rocket").saying.includes("Final")', 'the next hit ends the game'], ['wait', 3.5], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("score") === 0 && v("over") === 0 && v("fall") === -4 && s("Rocket").x === 0', 'plays again'], ['put', 'Rocket', -225, 160], ['set', 'shield', 1], ['wait', 5.3], ['is', 'v("fall") === -5', 'faster after 5 seconds']]
  },
  questions: [
    { l: 1, q: 'What is the score in a survival game?', a: ['How long the player lasts', 'How many sprites there are', 'How big the player is', 'How far the mouse moves'], why: 'Surviving is the goal, so the time is the score.' },
    { l: 1, q: 'Which block makes a sprite fall?', a: ['change y by -5', 'change y by 5', 'change x by -5', 'set size to 5 %'], why: 'A negative change of y moves the sprite down.' },
    { l: 1, q: 'A rock flies in from the right edge. Which value should be random?', a: ['Its y', 'Its x', 'Its size', 'Its layer'], why: 'x is always the right edge. The height changes each time.' },
    { l: 1, q: 'What is a hazard?', a: ['Something the player must avoid', 'Something the player collects', 'The name of the best player', 'The last screen of a game'], why: 'Touching a hazard costs the player something.' },
    { l: 2, q: 'How many times does the inner loop run?', code: 'set [runs] to 0\nset y to 100\nrepeat until <(y position) < 0>\n  change y by -20\n  change [runs] by 1\nend', prove: ['v("runs")'], a: ['6', '5', '4', '20'], why: 'After 5 moves y is exactly 0, which is not less than 0, so one more move is needed.' },
    { l: 2, q: 'What is fall after this script?', code: 'set [fall] to -4\nrepeat 3\n  change [fall] by -2\nend', prove: ['v("fall")'], a: ['-10', '-6', '2', '10'], why: '-4 takes away 2 three times: -6, -8, -10. The sprite falls faster.' },
    { l: 2, q: 'An icicle falls one time and then stays at the bottom. What is missing?', code: 'when green flag clicked\ngo to x: 50 y: 170\nrepeat until <(y position) < -160>\n  change y by -6\nend', a: ['A forever loop around both parts', 'A bigger number in change y', 'A hide block at the very start', 'A wait of one second at the end'], why: 'The way back to the top must be repeated as well as the fall.' },
    { l: 2, q: 'The player is hit after 7.5 seconds. What does seconds show?', code: 'repeat until <(hit) = 1>\n  wait 1 seconds\n  change [seconds] by 1\nend', a: ['8', '7', '7.5', '1'], why: 'The loop looks at hit only between waits, so the eighth second is finished and counted.' },
    { l: 2, q: 'Three hazards share the variable fall. A script changes fall from -5 to -9. What happens?', a: ['All three fall faster', 'Only the first falls faster', 'All three fall more slowly', 'They fall up to the top'], why: 'They all read the same variable, and -9 is a bigger step down.' },
    { l: 3, q: 'Nobody survives longer than 4 seconds. Which change helps most?', a: ['Start slower and speed up in small steps', 'Add three more hazards at the start', 'Make the player sprite twice as large', 'Hide the score until the game is over'], why: 'A gentle start lets players learn before the game gets hard.' },
    { l: 3, q: 'What is bonus at the end?', code: 'set [bonus] to 0\nset [near] to 0\nrepeat 4\n  change [near] by 1\n  if <(near) = 2> then\n    change [bonus] by 5\n    set [near] to 0\n  end\nend', prove: ['v("bonus")'], a: ['10', '5', '20', '0'], why: 'near reaches 2 twice in 4 runs, and each time it pays 5.' },
    { l: 3, q: 'This loop freezes the game: the sprite sits at the bottom and never returns. Why?', code: 'repeat until <(y position) < -500>\n  change y by -8\nend', a: ['The stage does not let y get that low', 'The number -8 is too small to matter', 'repeat until can only test x position', 'y position is always a positive number'], why: 'Scratch keeps part of every sprite on the stage, so y stops near the edge and the test stays false.' },
    { l: 3, q: 'A crash also pays the near-miss bonus. Where is the mistake?', a: ['The near mark is not cleared on a crash', 'The bonus is worth too many points', 'The distance test is inside the loop', 'The rock starts at a random place'], why: 'A crash is close too, so the mark has to be set back to 0.' },
    { l: 3, q: 'Every hazard waits a different time before its first fall. What does this prevent?', a: ['A solid wall with no gap to pass', 'A score that goes down each second', 'Hazards that fall at another speed', 'A player who leaves the stage'], why: 'If all fall in one row, there may be no way through, and that is not fair.' }
  ]
}
