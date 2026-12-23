export default {
  id: 'L1S25', title: 'Collect and avoid', concept: 'Two kinds of touch with two different outcomes',
  goals: ['I can give good things and bad things different results.', 'I can decide which sprite is in charge of each touch.', 'I can choose a safe start so that the game is fair.'],
  hook: 'In a game of tag, one person means run away. In a treasure hunt, one spot means run there. Put both in one game and every step becomes a choice.',
  explain: [
    "A **collect and avoid** game has two kinds of touch. The good touch gives something and carries on. The bad touch takes something away or ends the round. Two touches need two separate **if** blocks, or two scripts.",
    "Give each touch one **owner**. The honey can notice the player, play its sound and move away. The player can notice the enemy and go home. If two sprites both react to the same touch, one may move away before the other one has looked.",
    "Start **safe**. Put the player in a corner that no enemy visits, and send the player back there after a hit. A game that hurts you in the first second feels like a mistake, not a challenge."
  ],
  why: 'Most games you know are built on this pair. The prize pulls you in, the danger pushes you back, and the fun is in the space between.',
  blocks: ['touching ()?', 'if <> then', 'wait until <>', 'not <>', 'go to x: () y: ()', 'glide () secs to x: () y: ()', 'stop [all]'],
  examples: [
    { title: 'The prize is in charge', code: 'when green flag clicked\nforever\n  if <touching [Cat] ?> then\n    start sound [Coin]\n    go to [random position]\n  end\nend', note: 'This script sits on the prize. It notices the cat and moves itself.' },
    { title: 'The player is in charge', code: 'when green flag clicked\nforever\n  if <touching [Spiky Plant] ?> then\n    start sound [Oops]\n    go to x: -200 y: -140\n  end\nend', note: 'This script sits on the cat. A bad touch sends it home.' },
    { title: 'Prizes in a planned order', code: 'when green flag clicked\ngo to x: -100 y: 100\nwait until <touching [Cat] ?>\ngo to x: 150 y: 50\nwait until <touching [Cat] ?>\nhide', note: 'You choose each place, so no prize ever lands on a danger.' }
  ],
  vocab: ['Outcome: what happens because of a touch.', 'Hazard: a thing in a game that you should avoid.', 'Safe start: a place where nothing can hurt the player when the game begins.'],
  teach: ['Draw two columns on paper, good touch and bad touch. Let the child fill in the sound, the look and the result for each.', 'Build the good touch alone and test it. Add the bad touch only when the first one works.', 'Move the enemy path across the start on purpose and press the flag. Ask what feels unfair, then fix it.', 'Ask who should notice each touch. Read the script aloud with the name of its sprite: I am the honey, am I touching the butterfly?'],
  watch: ['Both sprites react to the same touch and sometimes one of them misses it. Move all of that touch into one script.', 'The good and the bad touch are inside the same if, so the player is rewarded and punished at once.', 'After a hit the player goes back to a place that the enemy crosses, and is hit again.'],
  ask: ['What makes a start safe? No enemy path comes near it.', 'Why should good and bad touches sound different? So the player knows at once what happened.', 'Who should move after a prize is taken? The prize, because then the touch is over.'],
  support: 'Give both if blocks with empty insides and two sets of cards, good results and bad results. The child sorts the blocks into the right if.',
  stretch: 'Add a risky prize: it sits right on the path of an enemy, but it makes the player small and hard to hit for five seconds.',
  homework: 'Invent a collect and avoid game about your lunch box. Draw the player, two good things, one bad thing and the safe start.',
  easy: {
    title: 'Honey Hunt', story: 'The butterfly carries honey home for the bees. Pick up the jars, but stay away from the hungry frog in the grass.', how: 'Arrow keys move the butterfly.',
    backdrops: ['Wetland'],
    sprites: [
      { name: 'Honey', from: 'Jar', x: 60, y: 90, size: 110, costume: 'jar-b', sounds: ['Collect'], code: `
when green flag clicked
go to x: 60 y: 90
set [pitch] effect to 0
forever
  if <touching [Butterfly] ?> then
    start sound [Collect]
    change [pitch] effect by 20
    go to [random position]
  end
end` },
      { name: 'Frog', x: 160, y: -120, size: 100, rot: 'left-right', sounds: ['Croak'], code: `
when green flag clicked
go to x: 160 y: -120
forever
  glide 1.5 secs to x: 0 y: -20
  glide 1.5 secs to x: 160 y: -120
end` },
      { name: 'Butterfly', from: 'Butterfly 2', x: -180, y: 110, size: 55, rot: 'left-right', sounds: ['Croak'], give: 'when [right arrow] key pressed\npoint in direction 90\nchange x by 15\n\nwhen [left arrow] key pressed\npoint in direction -90\nchange x by -15', code: `
when green flag clicked
go to x: -180 y: 110
forever
  next costume
  wait 0.2 seconds
end

when green flag clicked
forever
  if <touching [Frog] ?> then
    start sound [Croak]
    go to x: -180 y: 110
    say [Phew, that was close!] for 1 seconds
  end
end

when [up arrow] key pressed
change y by 15

when [down arrow] key pressed
change y by -15` }
    ],
    steps: [
      { title: 'Finish the controls', do: 'Right and left are ready. Add the up and down arrow keys, and put the butterfly in the top left corner when the flag is clicked.' },
      { title: 'Make the good touch', do: 'The honey is in charge. When it touches the butterfly, it plays a sound and goes to a random position.', code: 'if <touching [Butterfly] ?> then\n  start sound [Collect]\n  go to [random position]\nend' },
      { title: 'Move the hazard', do: 'Let the frog jump back and forth between two points. Keep both points far from the start.' },
      { title: 'Make the bad touch', do: 'The butterfly is in charge here. When it touches the frog, it croaks and goes back to the safe corner.' },
      { title: 'Reward a long hunt', do: 'Raise the pitch a little for every jar, so a good hunt sounds better and better.' }
    ],
    play: [['wait', 0.15], ['is', 's("Butterfly").x === -180 && s("Honey").x === 60', 'starts apart'], ['key', 'right arrow'], ['is', 's("Butterfly").x === -165', 'moves right'], ['put', 'Butterfly', 60, 90], ['wait', 0.2], ['wait', 0.15], ['is', 's("Honey").x !== 60 && played().includes("Collect")', 'honey is taken and moves'], ['put', 'Butterfly', -90, 60], ['put', 'Honey', 130, 80], ['shot'], ['put', 'Butterfly', 80, -70], ['wait', 1.6], ['is', 's("Butterfly").x === -180 && played().includes("Croak")', 'the frog sends it home']]
  },
  tough: {
    title: 'Space Salvage', story: 'Your ship is almost empty. Five fuel bottles float between two drifting rocks. A bubble shield can save you from one crash, and only one.', how: 'Arrow keys move the ship. Collect 5 fuel bottles to fly home. Touch the green bubble to wear the shield.',
    backdrops: ['Nebula', 'Space City 2'],
    sprites: [
      { name: 'Fuel', from: 'Potion', x: -120, y: 90, size: 100, sounds: ['Collect', 'Win'], code: `
when green flag clicked
switch backdrop to [Nebula]
show
set [pitch] effect to 0
go to x: -120 y: 70
say [1 of 5]
wait until <touching [Ship] ?>
start sound [Collect]
change [pitch] effect by 30
go to x: 80 y: -130
say [2 of 5]
wait until <touching [Ship] ?>
start sound [Collect]
change [pitch] effect by 30
go to x: 200 y: 20
say [3 of 5]
wait until <touching [Ship] ?>
start sound [Collect]
change [pitch] effect by 30
go to x: 70 y: 90
say [4 of 5]
wait until <touching [Ship] ?>
start sound [Collect]
change [pitch] effect by 30
go to x: -190 y: 0
say [5 of 5]
wait until <touching [Ship] ?>
say []
hide
switch backdrop to [Space City 2]
start sound [Win]` },
      { name: 'Rock 1', from: 'Rocks', x: 0, y: 140, size: 60, code: `
when green flag clicked
show
go to x: 0 y: 140
forever
  glide 1.6 secs to x: 0 y: -140
  glide 1.6 secs to x: 0 y: 140
end

when backdrop switches to [Space City 2]
hide` },
      { name: 'Rock 2', from: 'Rocks', x: 70, y: 50, size: 45, code: `
when green flag clicked
show
go to x: 80 y: 50
forever
  glide 1 secs to x: 210 y: -80
  glide 1 secs to x: 80 y: 50
end

when backdrop switches to [Space City 2]
hide` },
      { name: 'Ship', from: 'Rocketship', x: -200, y: -130, size: 40, costume: 'rocketship-e', sounds: ['Boom Cloud', 'Lose'], code: `
when green flag clicked
go to x: -200 y: -130
say []

when green flag clicked
forever
  wait until <touching [Rock 1] ?>
  if <not <touching [Shield] ?>> then
    start sound [Lose]
    say [Crash! Click the flag.] for 1.5 seconds
    stop [all]
  end
  wait until <not <touching [Rock 1] ?>>
end

when green flag clicked
forever
  wait until <touching [Rock 2] ?>
  if <not <touching [Shield] ?>> then
    start sound [Lose]
    say [Crash! Click the flag.] for 1.5 seconds
    stop [all]
  end
  wait until <not <touching [Rock 2] ?>>
end

when backdrop switches to [Space City 2]
say [Home, with full tanks!]
glide 1 secs to x: 0 y: -30

when [up arrow] key pressed
change y by 15

when [down arrow] key pressed
change y by -15

when [left arrow] key pressed
change x by -15

when [right arrow] key pressed
change x by 15` },
      { name: 'Shield', from: 'Button1', x: -80, y: -90, size: 40, sounds: ['Magic Spell', 'Glass Breaking'], code: `
when green flag clicked
go to x: -80 y: -60
set size to 40 %
set [ghost] effect to 30
show
wait until <touching [Ship] ?>
start sound [Magic Spell]
set size to 95 %
set [ghost] effect to 60
forever
  go to [Ship]
end

when green flag clicked
wait until <touching [Ship] ?>
wait until <touching [Rock 1] ?>
start sound [Glass Breaking]
wait 1.5 seconds
hide

when green flag clicked
wait until <touching [Ship] ?>
wait until <touching [Rock 2] ?>
start sound [Glass Breaking]
wait 1.5 seconds
hide

when backdrop switches to [Space City 2]
hide` }
    ],
    steps: [
      { title: 'Fly the ship', do: 'Four arrow keys move the ship by 15. It starts in the bottom left corner, where no rock ever goes.' },
      { title: 'Plan the fuel', do: 'The bottle goes to a place, waits until the ship touches it, plays a sound and goes to the next place. Do this for five places.', code: 'go to x: 80 y: -130\nsay [2 of 5]\nwait until <touching [Ship] ?>\nstart sound [Collect]' },
      { title: 'Send in the rocks', do: 'One rock glides up and down in the middle. The other drifts on a slant on the right. Test that both miss the start.' },
      { title: 'Make the crash', do: 'The ship waits until it touches a rock, says Crash for 1.5 seconds and then stops everything. stop all also clears speech bubbles, so the time to read must come first. Build one script for each rock.' },
      { title: 'Win the trip', do: 'After the fifth bottle, switch the backdrop. Rocks and shield hide when they see it.' },
      { title: 'Wear the shield', do: 'The bubble waits for the ship, gets bigger and then follows it for ever.', code: 'wait until <touching [Ship] ?>\nset size to 95 %\nforever\n  go to [Ship]\nend' },
      { title: 'Use it only once', do: 'Before the ship crashes, it asks if it is touching the shield. After a hit the shield waits a moment and then hides, so the next hit counts.' }
    ],
    hints: ['A hidden sprite can never be touched. That is why hiding the shield is enough to switch it off.', 'The shield should hide a little after the hit. If it hides at once, the ship still touches the rock and crashes.', 'Use not touching Shield as the condition for the crash.'],
    play: [['wait', 0.15], ['is', 's("Ship").x === -200 && s("Fuel").saying === "1 of 5"', 'starts safe'], ['wait', 4], ['is', 's("Ship").saying === ""', 'the start stays safe'], ['key', 'up arrow'], ['is', 's("Ship").y === -115', 'moves up'], ['put', 'Ship', -120, 70], ['wait', 0.1], ['wait', 0.1], ['is', 's("Fuel").saying === "2 of 5"', 'collects one'], ['put', 'Ship', -80, -60], ['wait', 0.1], ['wait', 0.1], ['is', 's("Shield").size > 90', 'wears the shield'], ['put', 'Ship', -110, 30], ['wait', 0.1], ['shot'], ['is', 'Math.abs(s("Shield").x + 110) < 2', 'shield follows'], ['flag'], ['wait', 0.15], ['put', 'Ship', -80, -60], ['wait', 0.1], ['put', 'Ship', 0, -40], ['wait', 1.1], ['is', 'played().includes("Glass Breaking") && s("Ship").saying === ""', 'first hit is safe'], ['put', 'Ship', -200, -130], ['wait', 2], ['is', '!s("Shield").visible && running()', 'shield is used up'], ['put', 'Ship', 0, -20], ['wait', 4.5], ['is', 'played().includes("Lose") && !running()', 'second hit ends the game'], ['flag'], ['wait', 0.15], ['is', 's("Fuel").saying === "1 of 5" && s("Ship").saying === "" && s("Shield").visible', 'resets'], ['put', 'Ship', -120, 70], ['wait', 0.15], ['put', 'Ship', 80, -130], ['wait', 0.15], ['put', 'Ship', 200, 20], ['wait', 0.15], ['put', 'Ship', 70, 90], ['wait', 0.15], ['put', 'Ship', -190, 0], ['wait', 0.15], ['wait', 0.2], ['is', 'backdrop() === "Space City 2" && !s("Rock 1").visible && !s("Fuel").visible', 'five bottles win']]
  },
  questions: [
    { l: 1, q: 'What do we call a thing in a game that the player should avoid?', a: ['A hazard', 'A prize', 'A backdrop', 'A costume'], why: 'Hazards push the player away, prizes pull the player in.' },
    { l: 1, q: 'What is a safe start?', a: ['A place no enemy reaches', 'A place full of prizes', 'The middle of the stage', 'A game with no enemies'], why: 'The player gets a moment to look around before the danger begins.' },
    { l: 1, q: 'A game has one good thing and one bad thing to touch. How many different touch checks does it need?', a: ['2', '1', '0', '10'], why: 'Each kind of touch has its own result, so each needs its own check.' },
    { l: 1, q: 'Which block sends the player back to the start after a hit?', a: ['go to x: -200 y: -140', 'next costume', 'point in direction 90', 'wait until touching edge'], why: 'It puts the player at the start position at once.' },
    { l: 2, q: 'This script is on the Acorn. What happens when the squirrel arrives?', code: 'forever\n  if <touching [Squirrel] ?> then\n    start sound [Crunch]\n    go to [random position]\n  end\nend', a: ['The acorn jumps to a new place', 'The squirrel jumps to a new place', 'Both of them jump away', 'Only the sound plays'], why: 'The script is on the acorn, so the acorn is the one that moves.' },
    { l: 2, q: 'Where does the player end up after a hit?', code: 'forever\n  if <touching [Thorn] ?> then\n    start sound [Oops]\n    go to x: -200 y: 0\n  end\nend', a: ['On the left side, in the middle', 'On the right side, in the middle', 'In the bottom left corner', 'Where the thorn is'], why: 'x -200 is far left, and y 0 is halfway up.' },
    { l: 2, q: 'The prize should move three times and then vanish. How many places does this prize visit?', code: 'go to x: 0 y: 100\nwait until <touching [Cat] ?>\ngo to x: 100 y: 0\nwait until <touching [Cat] ?>\nhide', a: ['2', '3', '1', '4'], why: 'There are two go to blocks, so one more place is still missing.' },
    { l: 2, q: 'The enemy glides from x -200 to x 200 at y 0. Which start is safe for a small player?', a: ['x 0, y -150', 'x -200, y 0', 'x 200, y 0', 'x 0, y 10'], why: 'The path is a line at y 0. The place at y -150 is far below it.' },
    { l: 2, q: 'Why should the prize sound and the hazard sound be different?', a: ['The player can tell at once what happened', 'Scratch cannot play one sound twice', 'The game would run too slowly', 'The hazard sound must be the longest'], why: 'Good feedback tells the two outcomes apart without words.' },
    { l: 3, q: 'The first script is on the Seed, the second is on the Bird. Sometimes the bird does not grow. Why?', code: 'when green flag clicked\nforever\n  if <touching [Bird] ?> then\n    go to [random position]\n  end\nend\n\nwhen green flag clicked\nforever\n  if <touching [Seed] ?> then\n    change size by 5\n  end\nend', a: ['The seed may move before the bird checks', 'The bird is too big to touch the seed', 'change size only works after a hit', 'Two forever loops cannot run together'], why: 'When the seed has jumped away, the bird asks too late. Let one sprite own the touch.' },
    { l: 3, q: 'What is wrong with this script on the player?', code: 'forever\n  if <touching [Cookie] ?> then\n    start sound [Win]\n    if <touching [Wasp] ?> then\n      go to x: -200 y: -140\n    end\n  end\nend', a: ['The wasp only counts while you touch a cookie', 'The cookie sends you back to the start', 'The wasp plays the win sound every time', 'The player can never touch a cookie'], why: 'The second if is inside the first, so it is skipped when there is no cookie.' },
    { l: 3, q: 'A shield should save the player one time. Which condition should guard the crash?', a: ['not touching Shield', 'touching Shield', 'touching edge', 'not touching Rock'], why: 'The crash may only happen when no shield is there.' },
    { l: 3, q: 'The player is sent to the start after a hit, but is hit again and again. What is the best fix?', code: 'when green flag clicked\nforever\n  glide 2 secs to x: -200 y: 100\n  glide 2 secs to x: -200 y: -100\nend', a: ['Move the start away from x -200', 'Make the enemy glide faster', 'Send the player home twice', 'Hide the prizes after a hit'], why: 'This enemy moves along x -200, right through a start on the left side.' },
    { l: 3, q: 'What is x at the end if nothing else is on the stage?', code: 'when green flag clicked\nset x to 0\nrepeat 5\n  change x by 30\n  if <not <touching [edge] ?>> then\n    change x by -10\n  end\nend', prove: ['s("Cat").x'], a: ['100', '150', '50', '140'], why: 'The sprite never reaches the edge, so each round adds 30 and takes 10. Five times 20 is 100.' }
  ]
}
