export default {
  id: 'L1S29', title: 'Unpredictable games', concept: 'Random time, speed and order, and still fair',
  goals: ['I can use a random wait so that nobody knows when something will happen.', 'I can use random seconds in a glide to change the speed.', 'I can choose a range that is surprising but still fair to the player.'],
  hook: 'Play catch and always throw after the count of three. Easy. Now throw whenever you like. The ball is the same, but your friend has to watch you all the time.',
  explain: [
    "If an enemy always comes after 2 seconds, players learn the pattern and stop looking. A **random wait** keeps them awake. **wait pick random 1 to 3 seconds** can last 1, 2 or 3 seconds.",
    "If one of the two numbers has a decimal point, the result can be a decimal too. **pick random 0.5 to 2.5** can give 0.83 or 1.97, so there are many more possible moments than with whole numbers.",
    "In a **glide**, the seconds decide the speed. Over the same path, 0.5 seconds is fast and 2 seconds is slow. A random number there makes every shot feel different.",
    "Random must stay **fair**. Test the hardest case: the fastest ball to the farthest corner. If nobody can reach it, make the range smaller. Surprise is fun, but the impossible is not."
  ],
  why: 'Games that you can play a hundred times need surprise. Random time, speed and side turn one small script into a new match each time.',
  blocks: ['pick random () to ()', 'wait () seconds', 'glide () secs to x: () y: ()', 'if <> then', 'repeat ()', '() > ()'],
  examples: [
    { title: 'Peekaboo', code: 'when green flag clicked\nforever\n  hide\n  wait (pick random 0.5 to 3.0) seconds\n  show\n  wait 0.7 seconds\nend', note: 'The time in hiding changes, but the time to react is always 0.7.' },
    { title: 'Slow or fast', code: 'when green flag clicked\nforever\n  go to x: -230 y: 60\n  glide (pick random 1 to 4) secs to x: 230 y: 60\nend', note: 'Same path, up to four times as fast.' },
    { title: 'Left or right', code: 'when green flag clicked\nforever\n  set x to -200\n  if <(pick random 1 to 2) > 1> then\n    set x to 200\n  end\n  wait 1 seconds\nend', note: 'Left is the normal side. About half of the time the if changes it to right.' }
  ],
  vocab: ['Unpredictable: impossible to know before it happens.', 'Pattern: something that repeats in the same way.', 'Fair: hard perhaps, but always possible.'],
  teach: ['Clap at an even beat and let the child clap with you. Then clap at random times. Ask which one needs more attention.', 'Run a glide with 0.4 and then with 3 seconds on the same path. Ask which number belongs to the fast one.', 'Build the peekaboo script and let the child guess when the sprite comes back. Then change the range together.', 'Find the hardest case on purpose: set the shortest time and the farthest corner. Can the keeper reach it?'],
  watch: ['A big number in the glide is taken for a high speed. It means more seconds, so it is slower.', 'The random wait is outside the loop, so it is picked once and only delays the start.', 'The range starts at 0, so sometimes there is no time to react. Raise the lower number.'],
  ask: ['Why is a random wait more exciting than wait 2? You cannot learn the moment by heart.', 'How do you make all balls a little faster? Use smaller numbers in the glide.', 'What makes a random game unfair? A case that nobody could ever reach.'],
  support: 'Start with a fixed wait of 2 seconds until the scene works. Then let the child drop pick random into the gap and compare.',
  stretch: 'Add a trick ball: about one time in five it stops for half a second in the middle of its flight.',
  homework: 'Watch a street or a window for five minutes and note the seconds between two birds, cars or people. Which range would you use to copy it in Scratch?',
  easy: {
    title: 'Popcorn Pop', story: 'The bowl is hot and popcorn jumps out whenever it wants. Click each piece before it falls back in.', how: 'Click the flying popcorn.',
    backdrops: ['Boardwalk'],
    sprites: [
      ...['Popcorn 1', 'Popcorn 2', 'Popcorn 3', 'Popcorn 4'].map((name, i) => ({ name, from: 'Cloud', x: [-60, -20, 30, 70][i], y: -95, size: 32, visible: false, sounds: ['Pop', 'Crunch'], code: `
when green flag clicked
forever
  hide
  go to x: 0 y: -95
  wait (pick random 0.3 to 2.5) seconds
  show
  start sound [Pop]
  glide (pick random 0.4 to 0.9) secs to x: (pick random -200 to 200) y: (pick random 40 to 140)
  glide 0.8 secs to x: 0 y: -95
end

when this sprite clicked
start sound [Crunch]
hide` })),
      { name: 'Bowl', x: 0, y: -115, size: 230, give: 'when green flag clicked\ngo to [front] layer', code: `
when green flag clicked
forever
  turn right 2 degrees
  wait 0.05 seconds
  turn left 2 degrees
  wait 0.05 seconds
end` }
    ],
    steps: [
      { title: 'Start in the bowl', do: 'On the first popcorn, loop for ever: hide and go to the bowl.' },
      { title: 'Wait a random time', do: 'Wait between 0.3 and 2.5 seconds, then show and pop. The decimal points allow many different times.', code: 'wait (pick random 0.3 to 2.5) seconds' },
      { title: 'Fly to a random place', do: 'Glide up to a random x and a random y, in a random number of seconds. Then fall back into the bowl.', code: 'glide (pick random 0.4 to 0.9) secs to x: (pick random -200 to 200) y: (pick random 40 to 140)' },
      { title: 'Make it crunchy', do: 'When a piece is clicked, crunch and hide it.' },
      { title: 'Add more pieces', do: 'Duplicate the popcorn three times. All of them have the same code, but no two behave alike.' }
    ],
    play: [['is', '!s("Popcorn 1").visible && !s("Popcorn 2").visible', 'all pieces wait in the bowl'], ['wait', 4.3], ['is', 'played().filter((x) => x === "Pop").length >= 3', 'every piece has jumped'], ['wait', 10], ['shot'], ['is', '["Popcorn 1", "Popcorn 2", "Popcorn 3"].every((n) => s(n).y >= -96 && s(n).y <= 141 && Math.abs(s(n).x) <= 200)', 'stays in range'], ['is', 'played().filter((x) => x === "Pop").length >= 8', 'keeps popping']]
  },
  tough: {
    title: 'Goalie Practice', story: 'Ten balls, three sides, and every shot has its own speed. Glovey the goalkeeper must be in the right place when the ball arrives. Saved balls make the ball bag grow.', how: 'Hold left and right to slide along the goal. Save as many of the 10 balls as you can.',
    backdrops: ['Soccer', 'Soccer 2'],
    sprites: [
      { name: 'Glovey', from: 'Goalie', x: 5, y: 45, size: 48, costume: 'goalie-a', code: `
when green flag clicked
switch backdrop to [Soccer]
switch costume to [goalie-a]
go to x: 5 y: 45
forever
  if <key [right arrow] pressed?> then
    change x by 6
  end
  if <key [left arrow] pressed?> then
    change x by -6
  end
  if <(x position) > 105> then
    set x to 105
  end
  if <(x position) < -95> then
    set x to -95
  end
end

when backdrop switches to [Soccer 2]
stop [other scripts in sprite]
switch costume to [goalie-b]
go to x: 0 y: -30` },
      { name: 'Ball Bag', from: 'Beachball', x: -195, y: -125, size: 60, sounds: ['Goal Cheer'], code: `
when green flag clicked
set size to 60 %
say []
forever
  wait until <touching [Ball] ?>
  change size by 10
  wait until <not <touching [Ball] ?>>
end

when backdrop switches to [Soccer 2]
stop [other scripts in sprite]
start sound [Goal Cheer]
say [Good try! Play again?]
if <(size) > 95> then
  say [Strong keeper!]
end
if <(size) > 135> then
  say [Amazing! Hardly anything got in!]
end` },
      { name: 'Ball', from: 'Soccer Ball', x: 0, y: -150, size: 70, visible: false, sounds: ['Low Whoosh', 'Clang', 'Crowd Gasp', 'Referee Whistle'], code: `
when green flag clicked
hide
wait 1 seconds
start sound [Referee Whistle]
repeat 10
  go to x: (pick random -120 to 120) y: -150
  if <(pick random 1 to 3) > 2> then
    go to x: -225 y: (pick random -60 to 20)
  end
  if <(pick random 1 to 3) > 2> then
    go to x: 225 y: (pick random -60 to 20)
  end
  show
  wait (pick random 0.5 to 1.5) seconds
  start sound [Low Whoosh]
  glide (pick random 0.9 to 1.6) secs to x: (pick random -85 to 95) y: 45
  if <not <touching [Glovey] ?>> then
    start sound [Crowd Gasp]
    glide 0.2 secs to x: (x position) y: 88
    wait 0.5 seconds
    hide
  end
  if <touching [Glovey] ?> then
    start sound [Clang]
    glide 0.4 secs to x: -195 y: -125
    wait 0.1 seconds
    hide
  end
  wait 0.3 seconds
end
start sound [Referee Whistle]
wait 1 seconds
switch backdrop to [Soccer 2]` }
    ],
    steps: [
      { title: 'Slide the keeper', do: 'Use key pressed inside forever for left and right. Two ifs on x position keep the keeper inside the goal.' },
      { title: 'Shoot one ball', do: 'Send the ball from the bottom to a random spot on the goal line. Use a random number for the seconds as well.', code: 'glide (pick random 0.9 to 1.6) secs to x: (pick random -85 to 95) y: 45' },
      { title: 'Add a random wait', do: 'The ball waits between 0.5 and 1.5 seconds before the shot, so nobody can guess the moment.' },
      { title: 'Choose a side', do: 'The bottom is the normal side. Two ifs with a random number sometimes move the ball to the left or the right before it shows.', code: 'if <(pick random 1 to 3) > 2> then\n  go to x: -225 y: (pick random -60 to 20)\nend' },
      { title: 'Goal or save', do: 'When the glide ends, check if the ball touches the keeper. If not, it rolls into the net. If it does, it flies to the ball bag.' },
      { title: 'Let the bag count', do: 'The bag grows by 10 for each ball that arrives. Wait until the ball has left before the next check.' },
      { title: 'End after 10 balls', do: 'Repeat the shot 10 times, blow the whistle and switch the backdrop. The bag looks at its own size and picks its words.' }
    ],
    hints: ['Fair check: the goal is 200 wide and the keeper moves 6 in each round. Could you cross it in the shortest glide?', 'Check the goal case first and hide the ball in it. Then the save check below cannot be true by mistake.', 'The bag starts at 60, so 4 saved balls make it 100. Use that to choose the numbers for the words.'],
    play: [['is', '!s("Ball").visible && s("Ball Bag").size > 59 && s("Ball Bag").size < 61', 'starts empty'], ['key', 'right arrow', 1.5], ['is', 's("Glovey").x === 105', 'stops at the right post'], ['key', 'left arrow', 2], ['is', 's("Glovey").x === -95', 'stops at the left post'], ['put', 'Glovey', 5, 45], ['wait', 1], ['shot'], ['wait', 45], ['is', 'backdrop() === "Soccer 2" && !s("Ball").visible', 'ends after 10 balls'], ['is', 'played().filter((x) => x === "Low Whoosh").length === 10', 'exactly 10 shots'], ['is', 'Math.round((s("Ball Bag").size - 60) / 10) === played().filter((x) => x === "Clang").length && played().filter((x) => x === "Clang").length + played().filter((x) => x === "Crowd Gasp").length === 10', 'each ball counts once'], ['is', 's("Ball Bag").saying !== ""', 'final words'], ['flag'], ['is', 'backdrop() === "Soccer" && Math.round(s("Ball Bag").size) === 60 && s("Ball Bag").saying === ""', 'plays again']]
  },
  questions: [
    { l: 1, q: 'What does a random wait do for a game?', a: ['Nobody can learn the moment by heart', 'The game always gets faster', 'The sprite moves in a straight line', 'The game ends by itself'], why: 'The time is new in each round, so players have to watch.' },
    { l: 1, q: 'Which glide is the fastest over the same path?', a: ['glide 0.3 secs', 'glide 1 secs', 'glide 3 secs', 'glide 30 secs'], why: 'Fewer seconds for the same path means more speed.' },
    { l: 1, q: 'Which block can give 1.4?', a: ['pick random 1.0 to 2.0', 'pick random 1 to 2', 'pick random 0 to 4', 'pick random 1 to 4'], why: 'With a decimal point in the block, Scratch also gives decimals. Whole numbers give only whole numbers.' },
    { l: 1, q: 'When is a random game fair?', a: ['When every case can be managed', 'When nobody can ever lose', 'When every round is the same', 'When the computer always wins'], why: 'It may be hard, but it must be possible.' },
    { l: 2, q: 'How long can the longest pause between two jumps be?', code: 'forever\n  change y by 40\n  wait 0.5 seconds\n  change y by -40\n  wait (pick random 1 to 4) seconds\nend', a: ['4 seconds', '4.5 seconds', '1 second', '2.5 seconds'], why: 'On the ground it waits at most 4 seconds. The 0.5 seconds are spent in the air.' },
    { l: 2, q: 'What is wrong with this surprise?', code: 'wait (pick random 1 to 5) seconds\nforever\n  start sound [Pop]\n  wait 1 seconds\nend', a: ['Only the start is random, then it is steady', 'The pops get faster and faster', 'It never makes any sound', 'The random number is too small'], why: 'The random wait stands above the loop, so it is picked once.' },
    { l: 2, q: 'Where can this ball start?', code: 'set x to -200\nif <(pick random 1 to 2) > 1> then\n  set x to 200\nend', a: ['On the left or on the right', 'Only on the left', 'Only on the right', 'Anywhere between them'], why: 'x is -200, and about half of the time the if changes it to 200.' },
    { l: 2, q: 'How often is this if true, about?', code: 'if <(pick random 1 to 4) > 3> then\n  say [Surprise]\nend', a: ['1 time in 4', '3 times in 4', '1 time in 3', 'Every time'], why: 'Only the 4 is greater than 3.' },
    { l: 2, q: 'All fish cross the sea in 2 to 6 seconds. You want them faster but still different. Which range fits?', a: ['1 to 3', '6 to 9', '2 to 2', '4 to 8'], why: 'Smaller numbers are faster, and two different ends keep the surprise.' },
    { l: 3, q: 'A ball crosses 300 steps in 0.2 to 2 seconds. Players say some shots are impossible. What is the best fix?', a: ['Raise 0.2 to about 0.8', 'Raise 2 to about 4', 'Use the same speed each time', 'Lower 0.2 to about 0.1'], why: 'The very fast shots are the problem. Raising the lower number removes only those.' },
    { l: 3, q: 'What can x be after this script?', code: 'when green flag clicked\nset x to 0\nrepeat 2\n  if <(pick random 1 to 2) > 1> then\n    change x by 50\n  end\nend', prove: ['[0, 50, 100].includes(s("Cat").x) ? "0, 50 or 100" : "x " + s("Cat").x'], a: ['0, 50 or 100', '50 or 100', '0 or 100', '0, 50, 100 or 150'], why: 'The if can be true never, once or twice.' },
    { l: 3, q: 'Two sprites should jump at the same random moment, but each has its own random wait. What happens?', a: ['They mostly jump at different times', 'They always jump together', 'Only the first sprite jumps', 'Both of them wait for ever'], why: 'Each block picks its own number. For the same moment, one sprite has to give the signal.' },
    { l: 3, q: 'What is the shortest time for one round of this loop?', code: 'forever\n  glide (pick random 1 to 3) secs to x: 100 y: 0\n  wait 0.5 seconds\n  glide (pick random 2 to 4) secs to x: -100 y: 0\nend', a: ['3.5 seconds', '7.5 seconds', '3 seconds', '1.5 seconds'], why: 'The smallest numbers are 1 and 2. With the wait of 0.5 that makes 3.5.' },
    { l: 3, q: 'The bonus star should show rarely, in about 1 of 10 rounds. Which condition fits?', a: ['(pick random 1 to 10) > 9', '(pick random 1 to 10) > 1', '(pick random 1 to 2) > 1', '(pick random 1 to 9) > 9'], why: 'Only the 10 is greater than 9. The last one can never be true.' }
  ]
}
