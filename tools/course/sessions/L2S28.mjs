export default {
  id: 'L2S28', title: 'Refactor a project', concept: 'The same result with cleaner code',
  goals: ['I can find copied code and turn it into one block.', 'I can give scripts and variables names that explain them.', 'I can check that the project still does the same after my changes.'],
  hook: 'Your desk drawer holds everything you need, but it takes five minutes to find a pencil. You tidy it. Nothing new is in the drawer, so why is it better now?',
  explain: [
    "To **refactor** means to make code cleaner without changing what it does. The player sees no difference. The person who works on it next sees a big one.",
    "Look for **copies** first. If the same blocks stand in three places, move them into one block of your own and call it three times. From then on, a mistake is fixed in one place.",
    "Then look at **length** and **names**. A script that does not fit on the screen does too many jobs, so split it into blocks. Give every part a name that says what it is for.",
    "Work in small steps: change one thing, run it, compare. If something breaks, you know which change did it. Keep the old script until the new one is proven."
  ],
  why: 'Programmers read code far more often than they write it, so tidy code saves time on every later change.',
  blocks: ['define ()', 'custom block', 'repeat ()', 'repeat until <>', 'set () to ()'],
  examples: [
    { title: 'Before', code: 'when green flag clicked\nchange size by 20\nwait 0.2 seconds\nchange size by -20\nmove 50 steps\nchange size by 20\nwait 0.2 seconds\nchange size by -20\nmove 50 steps', note: 'It works, but the pulse is there twice.' },
    { title: 'After', code: 'when green flag clicked\nrepeat 2\n  pulse\n  move 50 steps\nend\n\ndefine pulse\nchange size by 20\nwait 0.2 seconds\nchange size by -20', note: 'The same show. Now ten pulses need one new number and no new blocks.' },
    { title: 'A clear main loop', code: 'when green flag clicked\nset up\nrepeat until <(energy) = 0>\n  steer\n  use energy\nend\n\ndefine set up\nset [energy] to 50\ngo to x: 0 y: 0\n\ndefine steer\npoint towards [mouse-pointer]\nmove 3 steps\n\ndefine use energy\nchange [energy] by -1', note: 'The main script says what the game does. How it works is one level down.' }
  ],
  vocab: ['Refactor: to clean up code without changing the result.', 'Duplicate: code that is there more than once.', 'Extract: to move blocks out into a block of their own.', 'Rename: to choose a better name.'],
  teach: ['Show two scripts with the same result, one messy and one tidy. Ask which one the class would like to repair at night.', 'Hunt for copies: each pair marks blocks that repeat in a printed script.', 'Extract the first copy together. Run it, compare, and only then do the next.', 'Rename a variable from v to steps walked and read the script again.', 'Agree on a test before the change: the start, the end and three numbers that must stay the same.'],
  watch: ['Three things were changed at once and now it is broken. Go back and take one step at a time.', 'Two copies look the same but have one different number. Notice it before you merge them.', 'The old script is still there and runs beside the new one, so everything happens twice. Take its hat off or delete it.'],
  ask: ['What must stay the same when you refactor? What the project does.', 'Why start with copies? They are easy to find, and one block replaces many.', 'How do you know you are done? The main script reads like a plan and the test gives the same results.'],
  support: 'Give a printout with the copies in one color. The child only has to name the block and put in the calls.',
  stretch: 'Count the blocks of a project before and after. Try to save ten more without making it harder to read.',
  homework: 'Open one of your old projects. Rename two variables and turn one copy into a block. Write down how you tested it.',
  easy: {
    title: 'Tidy the Parade', story: 'Ella the elephant leads the parade. Her old script works, but it is one long copy of itself. Write the tidy one and prove that both end at the same spot.', how: 'Press m for the messy script and space for your tidy one.',
    backdrops: ['Colorful City'], vars: { steps: 0, toots: 0 }, show: ['steps', 'toots'],
    sprites: [
      { name: 'Ella', from: 'Elephant', x: -170, y: -100, size: 65, sounds: ['Trumpet1'], give: "when [m] key pressed\ngo to x: -170 y: -100\nset [steps] to 0\nset [toots] to 0\nrepeat 5\n  move 20 steps\n  next costume\n  change [steps] by 1\n  wait 0.1 seconds\nend\nstart sound [Trumpet1]\nchange [toots] by 1\nwait 0.3 seconds\nrepeat 5\n  move 20 steps\n  next costume\n  change [steps] by 1\n  wait 0.1 seconds\nend\nstart sound [Trumpet1]\nchange [toots] by 1\nwait 0.3 seconds", code: `
when green flag clicked
get ready

when [space] key pressed
get ready
repeat 2
  march
  toot
end
say [Same spot, less code!] for 2 seconds

define get ready
go to x: -170 y: -100
set [steps] to 0
set [toots] to 0

define march
repeat 5
  move 20 steps
  next costume
  change [steps] by 1
  wait 0.1 seconds
end

define toot
start sound [Trumpet1]
change [toots] by 1
wait 0.3 seconds` },
      { name: 'Drummer', from: 'Drum', x: 170, y: -125, size: 80, sounds: ['Tap Snare'], vars: { heard: 0 }, code: `
when green flag clicked
set [heard] to 0
forever
  if <not <(heard) = (steps)>> then
    set [heard] to (steps)
    next costume
    start sound [Tap Snare]
  end
end` }
    ],
    steps: [
      { title: 'Test the old one', do: 'Press m. Write down steps, toots and where Ella stops. This is your test.' },
      { title: 'Find the copies', do: 'Mark the parts that are there twice. There are two: walking and tooting.' },
      { title: 'Extract march', do: 'Define march with the walking loop from the messy script.', code: 'define march\nrepeat 5\n  move 20 steps\n  next costume\n  change [steps] by 1\n  wait 0.1 seconds\nend' },
      { title: 'Extract toot and get ready', do: 'Define toot for the sound. Define get ready for the start place and the two zeros.' },
      { title: 'Write the plan', do: 'Under the space key: get ready, then repeat 2 with march and toot.', code: 'get ready\nrepeat 2\n  march\n  toot\nend\n\ndefine get ready\nset [steps] to 0\n\ndefine march\nmove 20 steps\n\ndefine toot\nwait 0.3 seconds' },
      { title: 'Compare', do: 'Press space. All three results must be the same as in your test.' }
    ],
    play: [['is', 's("Ella").x === -170 && v("steps") === 0', 'ready'], ['key', 'm', 0.1], ['wait', 3], ['is', 's("Ella").x === 30 && v("steps") === 10 && v("toots") === 2', 'the messy script'], ['key', 'space', 0.1], ['wait', 0.2], ['is', 's("Ella").x < 0', 'starts from the start place again'], ['wait', 1.3], ['shot'], ['wait', 1.4], ['is', 's("Ella").x === 30 && v("steps") === 10 && v("toots") === 2', 'the tidy script gives the same result'], ['flag'], ['is', 's("Ella").x === -170 && v("steps") === 0', 'resets']]
  },
  tough: {
    title: 'Rescue Remix', story: 'Five chicks fell out of their nest and storm clouds roll in. The game once was one giant script. You rebuild it with six blocks, and a plan that fits on a sticky note.', how: 'Arrow keys fly the parrot. Pick up a chick and bring it to the nest. You have 3 hearts and 60 seconds.',
    backdrops: ['Wetland', 'Party'], vars: { saved: 0, hearts: 3, 'time left': 60, carrying: 'no', state: 'play' }, show: ['saved', 'hearts', 'time left'],
    sprites: [
      { name: 'Tree', from: 'Tree1', x: 185, y: -28, size: 100 },
      { name: 'Nest', from: 'Bowl', x: 185, y: 80, size: 120, code: `
when green flag clicked
forever
  if <(carrying) = [yes]> then
    set [brightness] effect to 30
  else
    set [brightness] effect to 0
  end
end` },
      { name: 'Parrot', x: -195, y: -40, size: 45, rot: 'left-right', sounds: ['Squawk', 'Chirp', 'Collect', 'Win', 'Lose'], code: `
when green flag clicked
reset game
repeat until <not <(state) = [play]>>
  steer parrot
  pick up chick
  bring home
  check hits
end
show result

when green flag clicked
wait 0.1 seconds
repeat until <not <(state) = [play]>>
  wait 1 seconds
  change [time left] by -1
  if <(time left) < 1> then
    set [state] to [late]
  end
end

when green flag clicked
forever
  next costume
  wait 0.15 seconds
end

define reset game
switch backdrop to [Wetland]
set [saved] to 0
set [hearts] to 3
set [time left] to 60
set [state] to [play]
say []
back to start

define back to start
set [carrying] to [no]
go to x: -195 y: -40
point in direction 90
broadcast [new chick]

define steer parrot
if <<key [right arrow] pressed?> and <(x position) < 210>> then
  point in direction 90
  change x by 6
end
if <<key [left arrow] pressed?> and <(x position) > -210>> then
  point in direction -90
  change x by -6
end
if <<key [up arrow] pressed?> and <(y position) < 150>> then
  change y by 6
end
if <<key [down arrow] pressed?> and <(y position) > -140>> then
  change y by -6
end

define pick up chick
if <<(carrying) = [no]> and <touching [Chick] ?>> then
  start sound [Chirp]
  set [carrying] to [yes]
end

define bring home
if <<(carrying) = [yes]> and <touching [Nest] ?>> then
  start sound [Collect]
  change [saved] by 1
  set [carrying] to [no]
  if <(saved) = 5> then
    set [state] to [won]
  else
    broadcast [new chick]
  end
end

define check hits
if <<touching [Storm A] ?> or <touching [Storm B] ?>> then
  start sound [Squawk]
  change [hearts] by -1
  if <(hearts) = 0> then
    set [state] to [lost]
  else
    back to start
  end
end

define show result
if <(state) = [won]> then
  switch backdrop to [Party]
  start sound [Win]
  say (join [All safe! Seconds left: ] (time left))
else
  start sound [Lose]
  say (join [Chicks saved: ] (saved))
end` },
      { name: 'Chick', x: 0, y: -145, size: 55, code: `
when I receive [new chick]
go to x: (pick random -120 to 200) y: -145
repeat until <<(carrying) = [yes]> or <not <(state) = [play]>>>
  next costume
  wait 0.3 seconds
end
repeat until <not <(carrying) = [yes]>>
  go to [Parrot]
  change y by -25
end` },
      ...[['A', 60, 1.6, -60], ['B', -20, 2.2, 90]].map(([n, y, secs, x]) => ({ name: 'Storm ' + n, from: 'Cloud', x, y, size: 45, code: `
when green flag clicked
set [brightness] effect to -50
go to x: ${x} y: ${y}
wait 0.1 seconds
repeat until <not <(state) = [play]>>
  glide ${secs} secs to x: 110 y: ${y}
  glide ${secs} secs to x: -110 y: ${y}
end` }))
    ],
    steps: [
      { title: 'Write the plan first', do: 'The main script has only names: reset game, then a loop with steer parrot, pick up chick, bring home, check hits, and show result after it.' },
      { title: 'Reset game', do: 'Put every start value in one block. The place and the new chick are needed after a hit too, so extract them as back to start.', code: 'define back to start\nset [carrying] to [no]\ngo to x: -195 y: -40\nbroadcast [new chick]' },
      { title: 'Steer parrot', do: 'Four key tests, each with a limit so that the parrot stays on the stage. Run it now, before you write the next block.' },
      { title: 'Pick up and bring home', do: 'Use carrying to remember a chick. Pick up only when it is no, and score at the nest only when it is yes.' },
      { title: 'Check hits', do: 'Touching a storm costs one heart. Then call back to start, so one touch counts once.', code: 'define check hits\nif <<touching [Storm A] ?> or <touching [Storm B] ?>> then\n  change [hearts] by -1\nend' },
      { title: 'Show result', do: 'One block for all ends: the state says whether it is won, lost or late.' },
      { title: 'Prove it', do: 'Test each block alone by clicking it. Then play twice and compare the start values.' }
    ],
    hints: ['Click a definition\'s call in the script area to run only that block. It is the quickest test.', 'If a hit takes all hearts at once, back to start is missing in check hits or comes too late.', 'If the chick stays behind, its script waits for carrying = yes. Look at pick up chick first.'],
    play: [['is', 'v("saved") === 0 && v("hearts") === 3 && v("time left") === 60 && s("Parrot").x === -195', 'reset game'], ['key', 'right arrow', 0.5], ['is', 's("Parrot").x > -140', 'steer parrot'], ['put', 'Chick', -60, -145], ['put', 'Parrot', -60, -130], ['wait', 0.5], ['is', 'v("carrying") === "yes"', 'pick up chick'], ['put', 'Parrot', 170, -100], ['wait', 0.2], ['is', 'Math.abs(s("Chick").x - 170) < 5', 'the chick comes along'], ['shot'], ['put', 'Parrot', 185, 100], ['wait', 0.2], ['is', 'v("saved") === 1 && v("carrying") === "no"', 'bring home counts once'], ['put', 'Parrot', 0, 60], ['wait', 0.1], ...Array(12).fill(0).flatMap(() => [['wait', 0.3]]), ['is', 'v("hearts") === 2 && s("Parrot").x === -195', 'one storm, one heart, back to start'], ['set', 'saved', 4], ['set', 'carrying', 'yes'], ['put', 'Parrot', 185, 100], ['wait', 0.3], ['is', 'v("state") === "won" && backdrop() === "Party" && s("Parrot").saying.includes("All safe")', 'five chicks win'], ['flag'], ['is', 'v("saved") === 0 && v("hearts") === 3 && backdrop() === "Wetland" && s("Parrot").saying === ""', 'the second game starts the same'], ['set', 'time left', 1], ['wait', 1.3], ['is', 'v("state") === "late" && s("Parrot").saying.includes("Chicks saved: 0")', 'time over'], ['flag'], ['set', 'hearts', 1], ['put', 'Parrot', 0, 60], ...Array(12).fill(0).flatMap(() => [['wait', 0.3]]), ['is', 'v("state") === "lost" && v("hearts") === 0', 'no hearts loses']]
  },
  questions: [
    { l: 1, q: 'What does it mean to refactor a project?', a: ['Make the code cleaner, with the same result', 'Add new levels and new sprites', 'Delete it and start again', 'Make the game harder'], why: 'What the project does stays the same. Only the code gets better.' },
    { l: 1, q: 'What is a duplicate?', a: ['Code that is there more than once', 'A block with a round shape', 'A sprite that is hidden', 'A variable set to 0'], why: 'Duplicates are the first thing to look for.' },
    { l: 1, q: 'Which variable name explains the most?', a: ['seconds left', 's', 'my variable', 'thing 2'], why: 'It says what the number means.' },
    { l: 1, q: 'When should you test while you refactor?', a: ['After every small change', 'Only when all is finished', 'Before the first change only', 'Never, the result is the same'], why: 'Then you know at once which change broke something.' },
    { l: 2, q: 'Which code does the same as this?', code: 'move 10 steps\nwait 1 seconds\nmove 10 steps\nwait 1 seconds\nmove 10 steps\nwait 1 seconds', a: ['repeat 3: move 10, wait 1', 'repeat 3: move 30, wait 1', 'move 30, then wait 3', 'repeat 6: move 10, wait 1'], why: 'The pair move and wait is there three times.' },
    { l: 2, q: 'The new script should give the same x as the old one, which was 60. What does it give?', code: 'when green flag clicked\nset x to 0\nrepeat 3\n  hop on\nend\n\ndefine hop on\nchange x by 25\nchange x by -5', prove: ['s("Cat").x'], a: ['60', '75', '20', '45'], why: 'Each call adds 20, and three calls make 60. The test passes.' },
    { l: 2, q: 'Two copies are the same, but one says wait 1 and the other wait 2. What should you do?', a: ['Find out whether the difference is wanted', 'Merge them at once with wait 1', 'Delete both of them', 'Make the wait 3 in both'], why: 'A small difference can matter. If you merge without looking, the result changes.' },
    { l: 2, q: 'After the clean up the score goes up by 2 for each coin. What was forgotten?', a: ['To delete the old script', 'To rename the coin', 'To set the score to 0', 'To define the block twice'], why: 'Old and new script both run, and each adds 1.' },
    { l: 2, q: 'What does the reader learn from this main script?', code: 'when green flag clicked\nbuild track\nrace\nhand out medals\n\ndefine build track\nshow\n\ndefine race\nglide 2 secs to x: 200 y: 0\n\ndefine hand out medals\nsay [Gold!]', a: ['The plan of the whole project', 'The speed of the race', 'The color of the track', 'The number of players'], why: 'Good names tell the order of the big steps. The details are in the definitions.' },
    { l: 3, q: 'Old code gives total 14. Which number belongs in place of the 0 so that the new code gives 14 too?', code: 'when green flag clicked\nset [total] to 0\nrepeat 0\n  score pair\nend\n\ndefine score pair\nchange [total] by 3\nchange [total] by 4', a: ['2', '7', '14', '4'], why: 'One call adds 7, and 14 is two times 7.' },
    { l: 3, q: 'Is this a good refactor of "set n to 0, then add 5 four times"?', code: 'when green flag clicked\nset [n] to 0\nadd five\nadd five\n\ndefine add five\nrepeat 2\n  change [n] by 5\nend', prove: ['v("n")'], a: ['20', '10', '40', '5'], why: 'n is 20 as before, but the name lies: the block adds ten. Rename it add ten.' },
    { l: 3, q: 'You have changed 10 things and the game is broken. What is the best next step?', a: ['Go back to the last good version and take small steps', 'Change 10 more things and hope that it helps', 'Delete the blocks that you do not understand', 'Rename the project and share it as it is'], why: 'From a working version, one change at a time shows where the mistake is.' },
    { l: 3, q: 'Which part of this script should become a block first?', code: 'when green flag clicked\nset [score] to 0\nstart sound [Pop]\nset size to 120 %\nset size to 100 %\nmove 50 steps\nstart sound [Pop]\nset size to 120 %\nset size to 100 %\nmove 80 steps', a: ['The sound with the two size blocks', 'The block that sets the score', 'The two move blocks', 'The green flag hat'], why: 'These three blocks are copied exactly. The moves have different numbers.' },
    { l: 3, q: 'How many blocks long is each version, if you count every line except hats and end?', code: 'when green flag clicked\nrepeat 4\n  blink\nend\n\ndefine blink\nhide\nwait 0.2 seconds\nshow\nwait 0.2 seconds', a: ['16 before, 6 after', '6 before, 16 after', '16 before, 16 after', '8 before, 4 after'], why: 'Before: 4 times 4 blocks. After: repeat, the call and the 4 blocks in the definition.' }
  ]
}
