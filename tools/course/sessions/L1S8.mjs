export default {
  id: 'L1S8', title: 'Animate a walk', concept: 'Costume, move and wait: the three parts of a walk',
  goals: ['I can animate a walk with costume, move and wait in a loop.', 'I can match the leg speed to the walking speed.', 'I can count loop rounds so one sprite starts exactly when another stops.'],
  hook: 'Flip the corner of a notebook with a drawing on every page. The drawing seems to move, but each page is still. Your eyes do the rest.',
  explain: [
    "Animation is many still pictures shown quickly. Each picture is a **frame**. A walk in Scratch needs three blocks in a loop: **next costume**, **move**, **wait**.",
    "The wait sets the **frame rate**. A wait of 0.1 seconds shows about 8 to 10 pictures each second, which looks smooth. A wait of 1 second looks like a slide show.",
    "The legs must fit the ground. A big move with slow legs looks like sliding on ice. A tiny move with fast legs looks like running on the spot. Change both numbers together.",
    "A loop needs a little extra time for every round, so 20 rounds of 0.1 seconds last longer than one wait of 2 seconds. To stay together, sprites should count the **same rounds**, not only seconds."
  ],
  why: 'Cartoons, games and flip books all use the same trick. Once you control the frame rate, a character can stroll, sneak or sprint.',
  blocks: ['repeat ()', 'next costume', 'move () steps', 'wait () seconds', 'set rotation style ()', 'switch costume to ()'],
  examples: [
    { title: 'A basic walk', code: 'when green flag clicked\nrepeat 20\n  next costume\n  move 8 steps\n  wait 0.1 seconds\nend', note: 'One round is one frame of the walk.' },
    { title: 'A sneaky walk', code: 'when green flag clicked\nrepeat 10\n  next costume\n  move 4 steps\n  wait 0.4 seconds\nend', note: 'Slow legs and small steps belong together.' },
    { title: 'Stand still at the end', code: 'when green flag clicked\nrepeat 12\n  next costume\n  move 8 steps\n  wait 0.1 seconds\nend\nswitch costume to [cat-a]', note: 'Without the last block the cat may freeze in the middle of a step.' }
  ],
  vocab: ['Animation: still pictures shown so fast that they seem to move.', 'Frame: one picture of an animation.', 'Frame rate: how many pictures are shown each second.', 'Walk cycle: the set of costumes for one full step.'],
  teach: ['Make a two page flip book on a sticky note. Flip slowly, then fast, and ask when it starts to look alive.', 'Build the loop with only move. Then with only next costume. Then with both. Name what each block adds.', 'Change the wait from 0.1 to 0.5 and to 0.02. Let the child describe the mood of each walk.', 'Double the move but not the leg speed. Ask why it looks like skating, and fix it.'],
  watch: ['The walker slides, because next costume is missing or outside the loop.', 'The walk is a blur. The wait is missing, so all rounds run too fast to see.', 'The walker ends on one leg. Add a switch to the standing costume after the loop.'],
  ask: ['Which three blocks make a walk? next costume, move and wait.', 'How do you turn a walk into a run? Bigger moves and a shorter wait.', 'Why count rounds in place of seconds? Each round takes a little longer than its wait.'],
  support: 'Set the walk cycle on the spot first, without a move. Add the move when the legs look right.',
  stretch: 'Let the walker get tired: three loops after each other, each with smaller moves and longer waits.',
  homework: 'Watch a pet, a bird or a person walk. How many different poses can you see in one step? Draw three.',
  easy: {
    title: 'Walking Bear', story: 'The bear wakes up on one side of the park and smells honey on the other. Eight pictures make one calm bear step.', how: 'Click the green flag and look at the legs.',
    backdrops: ['Woods And Bench'],
    sprites: [
      { name: 'Bear', from: 'Bear-walking', x: -180, y: -85, size: 55, rot: 'left-right', give: 'when [r] key pressed\ngo to x: -180 y: -85', sounds: ['Grunt'], code: `
when green flag clicked
go to x: -180 y: -85
switch costume to [bear-walk-a]
think [Honey...] for 1 seconds
repeat 40
  next costume
  move 9 steps
  wait 0.1 seconds
end
switch costume to [bear-walk-a]
start sound [Grunt]
say [Found it!] for 2 seconds` },
      { name: 'Honey', from: 'Jar', x: 222, y: -120, size: 90, costume: 'jar-b' }
    ],
    steps: [
      { title: 'Start on the left', do: 'Reset the place and the first costume. Let the bear think of honey for 1 second.' },
      { title: 'One frame', do: 'Build one frame of the walk: next costume, a small move, a short wait.', code: 'next costume\nmove 9 steps\nwait 0.1 seconds' },
      { title: 'Walk across', do: 'The honey is 360 steps away. Each frame moves 9 steps. How many rounds does the repeat need?' },
      { title: 'Stand still', do: 'After the loop, switch to the first costume so the bear does not freeze in a step. Then let it grunt and speak.' },
      { title: 'Change the mood', do: 'Try a wait of 0.05 and of 0.3. Pick the walk that fits a hungry bear.' }
    ],
    play: [['is', 's("Bear").x === -180 && s("Bear").saying === "Honey..."', 'starts on the left'], ['wait', 3.5], ['is', 's("Bear").x > -140 && s("Bear").x < 100 && s("Bear").costume !== "bear-walk-a" || s("Bear").x > -140', 'walks with moving legs'], ['shot'], ['wait', 6], ['is', 's("Bear").x === 180 && s("Bear").costume === "bear-walk-a"', 'arrives and stands still'], ['key', 'r'], ['is', 's("Bear").x === -180', 'r brings it back']]
  },
  tough: {
    title: 'Relay Walk', story: 'Three runners share one loaf of bread, and it must stay warm. Avery strolls, the cat trots and the unicorn gallops. Each one starts at the very moment the bread arrives.', how: 'Click the green flag. Nobody may start too early, and the bread must never float alone.',
    backdrops: ['Playing Field'],
    sprites: [
      { name: 'Avery', from: 'Avery Walking', x: -212, y: -68, size: 58, code: `
when green flag clicked
go to x: -212 y: -68
switch costume to [avery walking-a]
repeat 18
  next costume
  move 5 steps
  wait 0.15 seconds
end
switch costume to [avery walking-b]
say [Go, cat!] for 1 seconds` },
      { name: 'Cat', x: -72, y: -82, size: 80, code: `
when green flag clicked
go to x: -72 y: -82
switch costume to [cat-a]
repeat 18
  wait 0.15 seconds
end
repeat 12
  next costume
  move 9 steps
  wait 0.1 seconds
end
switch costume to [cat-a]
say [Your turn!] for 1 seconds` },
      { name: 'Unicorn', from: 'Unicorn Running', x: 85, y: -78, size: 48, sounds: ['Gallop', 'Cheer'], code: `
when green flag clicked
go to x: 85 y: -78
switch costume to [unicorn running-a]
repeat 18
  wait 0.15 seconds
end
repeat 12
  wait 0.1 seconds
end
start sound [Gallop]
repeat 10
  next costume
  move 10 steps
  wait 0.05 seconds
end
start sound [Cheer]
say [Still warm!] for 2 seconds` },
      { name: 'Bread', x: -190, y: -72, size: 60, code: `
when green flag clicked
go to x: -190 y: -72
repeat 18
  move 5 steps
  wait 0.15 seconds
end
move 60 steps
repeat 12
  move 9 steps
  wait 0.1 seconds
end
move 70 steps
repeat 10
  move 10 steps
  wait 0.05 seconds
end` }
    ],
    steps: [
      { title: 'Three speeds', do: 'Plan the legs: Avery makes 18 small slow steps, the cat 12 quicker ones, the unicorn 10 long fast ones. The faster the walk, the shorter the wait.' },
      { title: 'Avery walks', do: 'Build the first walk with costume, move and wait. End on a standing costume.' },
      { title: 'The cat counts along', do: 'The cat must start right after round 18. Let it run the same loop as Avery, but with only the wait inside.', code: 'repeat 18\n  wait 0.15 seconds\nend' },
      { title: 'The unicorn counts twice', do: 'The unicorn waits through the loop of Avery and the loop of the cat, and only then gallops.' },
      { title: 'The bread travels', do: 'Give the bread the same three loops with the same moves, but no costumes. It keeps step with each runner.' },
      { title: 'Hand it over', do: 'Between two loops, a single move jumps the bread from one runner to the next. Adjust the number until it lands in the right hands.' },
      { title: 'Watch the legs', do: 'Does anybody slide or run on the spot? Change the move and the wait of that runner, and the same numbers in the bread.' }
    ],
    hints: ['If the cat starts too early, compare its first loop with the loop of Avery. The count and the wait must be equal.', 'The bread drifts away from a runner when its move number is different.', 'Do not use one long wait for the cat. The loop rounds take a bit longer than their waits, and the cat would be too early.'],
    play: [['is', 's("Cat").x === -72 && s("Unicorn").x === 85', 'two runners wait'], ['wait', 1.5], ['is', 's("Avery").x > -200 && s("Cat").x === -72 && s("Unicorn").x === 85 && s("Bread").x - s("Avery").x === 22', 'only Avery walks, with the bread'], ['wait', 2.8], ['is', 's("Avery").x === -122 && s("Cat").x > -72 && s("Unicorn").x === 85 && s("Bread").x - s("Cat").x < 60', 'the cat has taken over'], ['shot'], ['wait', 1.7], ['is', 's("Cat").x === 36 && s("Unicorn").x > 85', 'the unicorn has taken over'], ['wait', 2], ['is', 's("Unicorn").x === 185 && s("Bread").x > 220 && s("Bread").x < 240', 'the bread arrives'], ['flag'], ['is', 's("Avery").x < -195 && s("Cat").x === -72 && s("Unicorn").x === 85 && s("Bread").x < -170', 'the race starts again']]
  },
  questions: [
    { l: 1, q: 'What is one picture of an animation called?', a: ['A frame', 'A loop', 'A script', 'A layer'], why: 'Many frames, one after the other, look like movement.' },
    { l: 1, q: 'Which block changes the legs in a walk?', a: ['next costume', 'move 10 steps', 'wait 0.1 seconds', 'say Hello'], why: 'Each costume shows the legs in another pose.' },
    { l: 1, q: 'What happens if there is no wait in the loop?', a: ['The walk is too fast to see', 'The sprite stops walking', 'The legs disappear', 'The sprite walks backward'], why: 'The wait holds each picture long enough for our eyes.' },
    { l: 1, q: 'What does frame rate mean?', a: ['How many pictures show each second', 'How many sprites are on the stage', 'How big each costume is', 'How far the sprite can walk'], why: 'More pictures in a second look smoother.' },
    { l: 2, q: 'How far does the sprite walk?', code: 'when green flag clicked\nrepeat 15\n  next costume\n  move 6 steps\n  wait 0.1 seconds\nend', prove: ["Math.round(s('Cat').x) + ' steps'"], a: ['90 steps', '15 steps', '6 steps', '21 steps'], why: '15 rounds of 6 steps: 15 times 6 = 90.' },
    { l: 2, q: 'What does this walk look like?', code: 'when green flag clicked\nnext costume\nrepeat 30\n  move 8 steps\n  wait 0.1 seconds\nend', a: ['Sliding with stiff legs', 'A normal walk', 'Running on the spot', 'Nothing moves'], why: 'next costume is outside the loop, so the legs change only once.' },
    { l: 2, q: 'And this one?', code: 'when green flag clicked\nrepeat 30\n  next costume\n  wait 0.1 seconds\nend', a: ['Walking on the spot', 'Sliding with stiff legs', 'Walking to the right', 'A single step'], why: 'The legs move, but there is no move block.' },
    { l: 2, q: 'You want a sleepy walk. Which pair of numbers fits?', a: ['move 3 and wait 0.4', 'move 20 and wait 0.02', 'move 3 and wait 0.01', 'move 30 and wait 0.4'], why: 'Small steps with a long wait look slow and heavy.' },
    { l: 2, q: 'The cat has 2 costumes. Which one shows at the end?', code: 'when green flag clicked\nswitch costume to [cat-a]\nrepeat 7\n  next costume\n  move 5 steps\n  wait 0.1 seconds\nend', prove: ["s('Cat').costume"], a: ['cat-b', 'cat-a', 'cat-g', 'Both at once'], why: 'After an even number of changes it is cat-a, after an odd number such as 7 it is cat-b.' },
    { l: 3, q: 'A turtle walks 100 steps with move 5. How many rounds does the repeat need?', a: ['20', '100', '5', '50'], why: '100 / 5 = 20.' },
    { l: 3, q: 'Two dogs run these loops. Which one is in front after 5 seconds?', code: '// Dog A\nrepeat 40\n  move 6 steps\n  wait 0.1 seconds\nend\n// Dog B has the same loop with move 10 and wait 0.3', a: ['Dog A', 'Dog B', 'They are side by side', 'Neither has moved'], why: 'A moves 6 steps about 8 times a second. B moves 10 steps only about 3 times a second.' },
    { l: 3, q: 'A walk cycle has 8 costumes. After how many rounds does the first pose show again?', a: ['8', '4', '7', '16'], why: 'Seven changes reach the last costume. The eighth goes back to the first.' },
    { l: 3, q: 'The second runner starts a little too early. The first runner has repeat 25 with wait 0.2. What is the best fix?', code: '// second runner\nwhen green flag clicked\nwait 5 seconds\nrepeat 25\n  move 6 steps\n  wait 0.2 seconds\nend', a: ['Replace wait 5 with repeat 25 and wait 0.2', 'Replace wait 5 with wait 4.5', 'Take the wait out of the second loop', 'Give the second runner bigger steps'], why: 'Each round takes a bit longer than 0.2 seconds. Counting the same rounds keeps both together.' },
    { l: 3, q: 'You double the move number to make a fox run, and now it seems to skate. What else should change?', a: ['Make the wait shorter so the legs go faster', 'Make the wait longer so the legs go slower', 'Remove next costume from the loop', 'Add more rounds to the repeat'], why: 'The legs must keep up with the ground. Faster feet need a shorter wait.' }
  ]
}
