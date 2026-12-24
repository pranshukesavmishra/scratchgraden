// warm-up helpers
const near48 = (inner, pad) => [`if <(raining) = 1> then`, `  if <(([x position] of [Cloud]) - (x position)) > -42> then`, `    if <(([x position] of [Cloud]) - (x position)) < 42> then`, ...inner.map((l) => '      ' + l), `    end`, `  end`, `end`].map((l) => pad + l).join('\n')
const plant48 = (n, look, thirst) => ({ name: 'Plant ' + n, from: 'Scenery', costumes: [look], x: -270 + n * 90, y: -80, size: 100, vars: { water: 13, thirst }, sounds: ['Pop'], give: `
when green flag clicked
set [thirst] to ${thirst}`, code: `
when green flag clicked
clear graphic effects
set [water] to 13
wait 0.1 seconds
repeat until <(part) = [end]>
  if <(water) > 0> then
    change [water] by (0 - (thirst))
${near48(['change [water] by 0.6'], '    ')}
    if <touching [Slime] ?> then
      change [water] by -0.06
    end
    if <(water) > 20> then
      set [water] to 20
    end
  else
    set [water] to 0
    set [brightness] effect to -60
  end
  set size to (45 + ((water) * 4)) %
  set y to (((size) * 0.41) - 121)
end
if <(water) > 0> then
  change [alive] by 1
  start sound [Pop]
end` })
const meter48 = (n) => ({ name: 'Water ' + n, from: 'Meter', x: -270 + n * 90, y: -147, size: 72, costume: 'm13', give: `
when green flag clicked
forever
  switch costume to ((round ([water] of [Plant ${n}])) + 1)
end` })
const drop48 = (n) => ({ name: 'Drop ' + n, from: 'Shot', costumes: ['orb'], x: -40 + n * 20, y: 62 - n * 22, size: 48, visible: false, give: `
when green flag clicked
hide
forever
  wait until <(raining) = 1>
  go to x: (([x position] of [Cloud]) + ${n * 20 - 40}) y: ${88 - n * 6}
  show
  repeat until <(y position) < -112>
    change y by -${13 + n * 2}
  end
  hide
end` })
const star48 = (n, wish) => ({ name: 'Star ' + n, from: 'Medal', costumes: ['empty', 'gold'], x: -160 + n * 80, y: 20, size: 60, visible: false, sounds: ['Win', 'Low Boing'], code: `
when green flag clicked
hide
switch costume to [empty]
wait 0.1 seconds
wait until <(part) = [end]>
wait ${(n * 0.6).toFixed(1)} seconds
if <${wish}> then
  switch costume to [gold]
  start sound [Win]
else
  start sound [Low Boing]
end
set size to 60 %
show
repeat 10
  change size by 14
end` })
// end of warm-up helpers
export default {
  id: 'L1S48', title: 'Capstone: objective and score', concept: 'Main goal, side goals and feedback',
  goals: ['I can give a game one clear main goal.', 'I can add a side goal that players may choose.', 'I can answer every important action with a message, a sound or a score.'],
  hook: 'On a treasure walk you must find the last stop, but there are extra stamps hidden along the way. Nobody has to find them. Why do so many people look for them anyway?',
  explain: [
    "The **main objective** finishes the game. A player should be able to say it in one sentence, such as: bring all four babies home. If you need three sentences, the goal is too complicated.",
    "A **side objective** is a choice. Coins, stamps or secrets give extra points, but the game can be won without them. It gets interesting when the two pull apart: every coin costs time that you need for the main goal.",
    "**Feedback** tells the player that something counted. Show how much is left, play a sound, or change a costume. At the end, a **score table** explains where the points came from, line by line, so the player knows what to do better."
  ],
  why: 'People keep playing when they know what they want, see that they are getting closer, and can choose their own extra challenge.',
  blocks: ['set () to ()', 'change () by ()', 'join () ()', 'wait until <>', 'say ()', '() + ()'],
  examples: [
    { title: 'What is left', code: 'when green flag clicked\nset [left] to 6\nrepeat until <(left) = 0>\n  say (join (left) [ lanterns to light])\nend\nsay [The path is bright!]', note: 'The message changes by itself, because the loop reads left again and again.' },
    { title: 'Not yet', code: 'when this sprite clicked\nif <(tickets) = 2> then\n  say [Welcome aboard!]\nelse\n  say (join [Tickets needed: ] ((2) - (tickets)))\nend', note: 'A closed gate that explains itself is much friendlier than one that does nothing.' },
    { title: 'A score table', code: 'say (join [Main goal: ] (mainPoints)) for 2 seconds\nsay (join [Extras: ] (extraPoints)) for 2 seconds\nsay (join [Total: ] ((mainPoints) + (extraPoints)))', note: 'Two kinds of points stay in two variables until the end.' }
  ],
  vocab: ['Main objective: what you must do to win.', 'Side objective: something extra that you may do.', 'Feedback: how the game shows that something counted.', 'Score table: a list that shows where the points come from.'],
  teach: ['Describe a game with no goal: "You are a duck. There is a lake." Ask what the player will do after ten seconds.', 'Let the class say a main goal in one sentence. Then add one side goal that is tempting but not needed.', 'Turn off every sound and message in a finished game and play it. Then turn them on again and compare.', 'Build the score table together and check that the lines add up to the total.'],
  watch: ['Side points can win the game by themselves. Keep them in their own variable, and let only the main goal end the game.', 'A gate stays silent when something is missing. Tell the player what is still needed.', 'The message is shown for so short a time that nobody can read it. Two seconds is a good start.'],
  ask: ['Can you win without the side goal? Yes, or it would be a main goal.', 'Why keep two score variables? So the table can show each part.', 'What feedback tells a player how far they are? A number that shows what is left.'],
  support: 'Give two sentence starters: "You win when ..." and "If you like, you can also ...". The child completes them before building.',
  stretch: 'Add a hidden third objective that is mentioned only in the final score table.',
  homework: 'Invent a main goal and a side goal for tidying a room. What feedback would tell you that you are half done?',
  easy: {
    title: 'You Are the Cloud', story: 'Five young trees stand in the hot sun, and each one is thirsty in its own way. You are the only cloud in the sky. Rain makes you smaller, so rain at the right place. And who is that slime at the left?', how: 'Left and right arrows fly the cloud, hold space to rain. Main goal: save the trees for 45 seconds. Side goal: catch 4 falling stars.',
    backdrops: ['Soft Day'], vars: { part: 'play', time: 45, tank: 100, raining: 0, seeds: 0, alive: 0 }, show: [{ name: 'time', x: 6, y: 6 }, { name: 'seeds', x: 6, y: 34 }],
    stage: { sounds: ['Cheer'], give: `
when green flag clicked
set [part] to [play]
set [time] to 45
set [seeds] to 0
set [alive] to 0
repeat 45
  wait 1 seconds
  change [time] by -1
end
set [part] to [end]
start sound [Cheer]` },
    sprites: [
      { name: 'Ground', from: 'Ground Strip', costumes: ['grass'], x: 0, y: -150 },
      plant48(1, 'tree', 0.022), plant48(2, 'pine', 0.036), plant48(3, 'tree', 0.026), plant48(4, 'pine', 0.045), plant48(5, 'tree', 0.031),
      meter48(1), meter48(2), meter48(3), meter48(4), meter48(5),
      { name: 'Slime', x: -212, y: -106, size: 75, costumes: ['slime-a', 'slime-b'], rot: 'left-right', sounds: ['Splash'], code: `
when green flag clicked
hide
wait 0.1 seconds
repeat until <(part) = [end]>
  go to x: -235 y: -106
  wait (pick random 2 to 5) seconds
  show
  repeat until <(x position) > 225>
    change x by 1.3
${near48(['start sound [Splash]', 'switch costume to [slime-b]', 'glide 0.7 secs to x: -235 y: -106', 'set x to 235'], '    ')}
  end
  switch costume to [slime-a]
  hide
end` },
      drop48(1), drop48(2), drop48(3),
      { name: 'Falling Star', from: 'Spark', costumes: ['star'], x: 120, y: 150, size: 140, sounds: ['Collect'], code: `
when green flag clicked
hide
wait 0.1 seconds
repeat until <(part) = [end]>
  wait (pick random 2 to 4) seconds
  go to x: (pick random -200 to 200) y: 175
  show
  repeat until <(y position) < 50>
    change y by -1.6
    turn right 6 degrees
    if <touching [Cloud] ?> then
      change [seeds] by 1
      start sound [Collect]
      set y to 40
    end
  end
  hide
end` },
      { name: 'Cloud', from: 'Scenery', costumes: ['cloud'], x: 0, y: 104, size: 160, rot: "don't rotate", give: `
when green flag clicked
set [brightness] effect to -14
say [Main goal: keep the trees green!] for 2.5 seconds
wait 1.5 seconds
say [Side goal: catch 4 stars!] for 2.5 seconds
wait until <(part) = [end]>
wait 2.4 seconds
say (join (join (alive) [ trees saved, ]) (join (seeds) [ stars caught]))`, code: `
when green flag clicked
go to x: 0 y: 104
set [tank] to 100
forever
  if <key [left arrow] pressed?> then
    change x by -7
  end
  if <key [right arrow] pressed?> then
    change x by 7
  end
  set [raining] to 0
  if <key [space] pressed?> then
    if <(tank) > 1> then
      set [raining] to 1
      change [tank] by -1
    end
  end
  if <(raining) = 0> then
    if <(tank) < 100> then
      change [tank] by 0.6
    end
  end
  set size to (70 + ((tank) * 0.9)) %
end` },
      star48(1, '(alive) > 2'), star48(2, '(alive) = 5'), star48(3, '(seeds) > 3')
    ],
    steps: [
      { title: 'Fly the cloud', do: 'Two key checks in one forever loop move the cloud. Its size comes from the variable tank, so you can see how much rain is left.', code: 'set size to (70 + ((tank) * 0.9)) %' },
      { title: 'Rain that runs out', do: 'While space is held and tank is larger than 1, raining is 1 and tank gets smaller. Without rain, the tank fills up again slowly.' },
      { title: 'A thirsty tree', do: 'Tree 1 loses its own thirst from its own water, again and again. The cloud helps only when it rains and stands less than 42 steps away. Size shows the water.', code: 'if <(([x position] of [Cloud]) - (x position)) < 42> then\n  change [water] by 0.6\nend' },
      { title: 'Five trees, one script', do: 'Drag the finished script onto the other four trees. Each tree already has its own number for thirst. Watch: which one dries out first?' },
      { title: 'The slime', do: 'It crawls through the garden and drinks from every tree it touches. Rain on its head and it hurries home.' },
      { title: 'Main goal and side goal', do: 'Stars fall now and then. At the end, three medals look at the numbers: 3 trees saved, all 5 trees saved, 4 stars caught.', code: 'if <(alive) = 5> then\n  switch costume to [gold]\nend' }
    ],
    play: [['wait', 0.3], ['down', 'space'], ['wait', 1], ['is', 'v("raining") === 1 && v("tank") < 85 && v("water", "Plant 3") > v("water", "Plant 1") + 5 && s("Cloud").size < 150', 'rain helps the tree below and the cloud gets smaller'], ['up', 'space'], ['key', 'left arrow', 0.85], ['is', 's("Cloud").x < -150 && v("raining") === 0', 'the cloud flies left'], ['down', 'space'], ['wait', 0.5], ['shot'], ['up', 'space'], ['put', 'Slime', -175, -106], ['wait', 0.2], ['is', 's("Slime").visible === false || s("Slime").x > -200', 'the slime is on its way'], ['wait', 4], ['down', 'space'], ['wait', 3.5], ['up', 'space'], ['is', 'v("tank") < 30', 'the tank runs low'], ['set', 'water', 0.01], ['wait', 0.5], ['is', '[1,2,3,4,5].some((n) => v("water", "Plant " + n) === 0)', 'a dry tree stays dry'], ['put', 'Falling Star', -174, 104], ['wait', 25], ['set', 'seeds', 4], ['wait', 16], ['is', 'v("part") === "end" && s("Star 3").costume === "gold" && s("Star 2").costume === "empty" && s("Star 2").visible', 'the medals tell main goal and side goal'], ['is', 's("Cloud").saying.includes("trees saved")', 'the cloud reads the result'], ['flag'], ['wait', 0.4], ['is', 'v("time") === 45 && v("seeds") === 0 && !s("Star 1").visible && [1,2,3,4,5].every((n) => v("water", "Plant " + n) > 12)', 'a new day starts clean']]
  },
  tough: {
    title: 'Pirate Bay', story: 'Captain Parrot can open the old chest only with a complete map. The three parts are in bottles on the beach. Gold coins lie around too, but the tide is coming in.', how: 'Arrow keys fly the parrot. Main goal: 3 bottles, then the chest. Side goal: up to 8 coins. The crab costs you 5 points.',
    backdrops: ['Jurassic'], vars: { maps: 0, coins: 0, mainPoints: 0, sidePoints: 0, tide: 45, state: 'playing' }, show: ['maps', 'coins', 'tide'],
    stage: { code: `
when green flag clicked
set [tide] to 45
wait 0.1 seconds
repeat until <(tide) = 0>
  wait 1 seconds
  if <(state) = [playing]> then
    change [tide] by -1
  end
end
if <(state) = [playing]> then
  set [state] to [flooded]
end` },
    sprites: [
      { name: 'Chest', from: 'Gift', x: 185, y: -95, size: 110, costumes: ['gift-a', 'gift-b'], sounds: ['Tada'], code: `
when green flag clicked
switch costume to [gift-a]
say [] for 0.1 seconds
repeat until <not <(state) = [playing]>>
  if <touching [Captain] ?> then
    if <(maps) = 3> then
      switch costume to [gift-b]
      start sound [Tada]
      set [mainPoints] to 50
      set [state] to [opened]
    else
      say (join [Map parts missing: ] ((3) - (maps)))
    end
  else
    say []
  end
end
say []` },
      ...[[1, -30, 120], [2, 120, 60], [3, -150, -130]].map(([n, x, y]) => ({ name: 'Bottle ' + n, from: 'Potion', x, y, size: 110, sounds: ['Glug'], code: `
when green flag clicked
go to x: ${x} y: ${y}
show
wait 0.1 seconds
wait until <touching [Captain] ?>
if <(state) = [playing]> then
  start sound [Glug]
  change [maps] by 1
  hide
end` })),
      { name: 'Coin', from: 'Ball', x: 40, y: -60, size: 65, costumes: ['ball-a'], sounds: ['Coin'], code: `
when green flag clicked
set [coins] to 0
set [sidePoints] to 0
go to x: 40 y: -60
show
wait 0.1 seconds
repeat until <not <(state) = [playing]>>
  if <touching [Captain] ?> then
    start sound [Coin]
    change [coins] by 1
    change [sidePoints] by 5
    if <(coins) = 8> then
      change [sidePoints] by 20
      hide
    end
    go to x: (pick random -200 to 130) y: (pick random -140 to 130)
  end
end
hide` },
      { name: 'Crab', from: 'Crab', x: 80, y: -130, size: 60, code: `
when green flag clicked
go to x: 110 y: -135
wait 0.1 seconds
repeat until <not <(state) = [playing]>>
  glide 1.8 secs to x: -80 y: -135
  next costume
  glide 1.8 secs to x: 110 y: -135
  next costume
end` },
      { name: 'Captain', from: 'Parrot', x: -180, y: 60, size: 45, rot: 'left-right', sounds: ['Squawk', 'Triumph', 'Ocean Wave'], code: `
when green flag clicked
set [state] to [playing]
set [maps] to 0
set [mainPoints] to 0
go to x: -180 y: 60
point in direction 90
say []
repeat until <not <(state) = [playing]>>
  if <key [right arrow] pressed?> then
    point in direction 90
    move 6 steps
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 6 steps
  end
  if <key [up arrow] pressed?> then
    change y by 6
    next costume
  end
  if <key [down arrow] pressed?> then
    change y by -6
  end
  if <touching [Crab] ?> then
    start sound [Squawk]
    change [sidePoints] by -5
    go to x: -180 y: 60
  end
end
go to x: -60 y: 0
if <(state) = [opened]> then
  start sound [Triumph]
  say [The chest is open!]
else
  start sound [Ocean Wave]
  say [The tide took the chest.]
end
wait 2 seconds
say (join [Main goal: ] (mainPoints)) for 2 seconds
say (join [Side goal: ] (sidePoints)) for 2 seconds
say (join [Total: ] ((mainPoints) + (sidePoints))) for 3 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Fly', do: 'The parrot moves with the arrow keys while state is playing.' },
      { title: 'Main goal, part one', do: 'Each bottle waits for the parrot, adds 1 to maps and hides. Reset maps on the flag.' },
      { title: 'A chest that explains itself', do: 'With 3 map parts the chest opens and gives 50 main points. With fewer, it says how many are missing.', code: 'say (join [Map parts missing: ] ((3) - (maps)))' },
      { title: 'Side goal', do: 'The coin moves after each touch and gives 5 side points. The eighth coin gives 20 more and then no coin appears.' },
      { title: 'Pull them apart', do: 'Add the tide, a clock of 45 seconds. Every coin costs time that you need for the chest.' },
      { title: 'The crab', do: 'The crab guards the sand. It takes 5 side points and sends the parrot back.' },
      { title: 'Score table', do: 'At the end, show the main goal, the side goal and the total one after the other.' }
    ],
    hints: ['Keep mainPoints and sidePoints apart to the very end. Only the last line of the table adds them.', 'The coin hides after the eighth touch, and a hidden sprite can never be touched.', 'Clear the text of the chest in the else part, or it keeps talking when nobody is near.'],
    play: [['is', 'v("maps") === 0 && v("tide") === 45 && s("Bottle 1").visible', 'starts'], ['key', 'right arrow', 0.3], ['is', 's("Captain").x > -160', 'flies'], ['wait', 0.8], ['put', 'Captain', -100, 40], ['shot'], ['put', 'Captain', 185, -95], ['wait', 0.2], ['is', 's("Chest").saying.includes("3") && v("state") === "playing"', 'the chest says what is missing'], ['put', 'Captain', -30, 120], ['wait', 0.2], ['put', 'Captain', 120, 60], ['wait', 0.2], ['put', 'Captain', -150, -130], ['wait', 0.2], ['is', 'v("maps") === 3 && !s("Bottle 3").visible', 'three parts'], ['put', 'Captain', -180, 60], ['set', 'coins', 7], ['set', 'sidePoints', 35], ['put', 'Coin', -180, 60], ['wait', 0.2], ['is', 'v("coins") === 8 && v("sidePoints") === 60 && !s("Coin").visible', 'the eighth coin pays extra and is the last'], ['put', 'Captain', 185, -95], ['wait', 0.2], ['is', 'v("state") === "opened" && v("mainPoints") === 50', 'the chest opens'], ['wait', 6.2], ['is', 's("Captain").saying === "Total: 110"', 'the table adds up'], ['wait', 4], ['flag'], ['is', 'v("maps") === 0 && v("coins") === 0 && v("mainPoints") === 0 && s("Chest").costume === "gift-a"', 'resets'], ['put', 'Captain', -80, -135], ['wait', 3], ['is', 'v("sidePoints") < 0 && s("Captain").x === -180', 'the crab costs points'], ['wait', 46], ['is', 'v("state") === "flooded"', 'the tide ends the game']]
  },
  questions: [
    { l: 1, q: 'What is the main objective of a game?', a: ['What you must do to win', 'What you may do for fun', 'What the player looks like', 'What the title screen says'], why: 'The main objective finishes the game.' },
    { l: 1, q: 'Which of these is a side objective?', a: ['Optional stamps to collect', 'The last door you must reach', 'The keys that move the hero', 'The rule for losing a life'], why: 'Stamps are extra. The game can be won without them.' },
    { l: 1, q: 'Which of these is feedback?', a: ['A chime when a gem is found', 'A list of blocks in the menu', 'A sprite that is never used', 'A plan drawn on some paper'], why: 'The chime tells the player that the gem counted.' },
    { l: 1, q: 'What does a score table show?', a: ['Where the points came from', 'Which sprites are hidden', 'How the scripts are written', 'What time the game began'], why: 'Each line shows the points of one part.' },
    { l: 2, q: 'What does the ferry say when the player has 1 shell?', code: 'if <(shells) = 4> then\n  say [Welcome!]\nelse\n  say (join [Shells missing: ] ((4) - (shells)))\nend', a: ['Shells missing: 3', 'Shells missing: 1', 'Shells missing: 4', 'Welcome!'], why: '4 - 1 is 3, so three are still needed.' },
    { l: 2, q: 'What is total?', code: 'set [mainPoints] to 40\nset [extra] to 0\nrepeat 3\n  change [extra] by 5\nend\nset [total] to ((mainPoints) + (extra))', prove: ['v("total")'], a: ['55', '45', '40', '120'], why: 'Three extras of 5 make 15, and 40 + 15 is 55.' },
    { l: 2, q: 'Players collect acorns but do not know why. What is the best change?', a: ['Tell them the goal and show how many are left', 'Add more acorns in many different sizes', 'Hide the acorns behind the biggest trees', 'Play the same music during the whole game'], why: 'A clear goal and a count give the collecting a purpose.' },
    { l: 2, q: 'What does the player see while left goes from 3 to 0?', code: 'repeat until <(left) = 0>\n  say (join (left) [ to go])\nend\nsay [Done!]', a: ['3, 2, 1 to go, then Done!', 'Only 3 to go, then Done!', '3, 2, 1, 0 to go, no Done!', 'Done! from the beginning'], why: 'The loop says the new number each time, and it ends when left is 0.' },
    { l: 2, q: 'A game is won at 100 points. A player wins with side coins and never goes near the main goal. What is wrong?', a: ['Side points end the game', 'The coins are too small', 'The main goal is too near', 'The score starts at zero'], why: 'Only the main objective should finish the game. Side points need their own variable.' },
    { l: 3, q: 'Which side objective makes the most interesting choice?', a: ['Gold on a dangerous longer path', 'Gold right on the shortest path', 'Gold that is taken for the player', 'Gold that is worth zero points'], why: 'The player must decide if the gold is worth the risk.' },
    { l: 3, q: 'What is side at the end?', code: 'set [coins] to 0\nset [side] to 0\nrepeat 6\n  change [coins] by 1\n  change [side] by 2\n  if <(coins) = 5> then\n    change [side] by 10\n  end\nend', prove: ['v("side")'], a: ['22', '12', '20', '72'], why: 'Six coins give 12, and the fifth adds 10 once.' },
    { l: 3, q: 'The main goal gave 50 points and the side goals gave 30, but the last line says 30. What is wrong?', code: 'say (join [Main goal: ] (mainPoints)) for 2 seconds\nsay (join [Total: ] (sidePoints))', a: ['The total shows only the side points', 'The total was added up two times', 'The main goal was never reached', 'The side points were not reset'], why: '50 + 30 should be 80. Only the side variable was put into the message.' },
    { l: 3, q: 'A gate needs 3 gears. Players think the game is broken. Which fix is best?', code: 'when this sprite clicked\nif <(gears) = 3> then\n  hide\nend', a: ['Add an else that says what is missing', 'Make the gate need only one gear', 'Put a forever loop around the if', 'Hide the gate from the beginning'], why: 'Now the gate does nothing without 3 gears. An else can explain why.' },
    { l: 3, q: 'You tell a friend: "Find gems, feed the pony, beat the clock, paint the barn, then race." What is your best next step?', a: ['Pick one as the main goal', 'Add a sixth goal at the end', 'Give all goals the same name', 'Start by coding all of them'], why: 'A goal that fits in one short sentence is easy to play for. The others can be side goals.' }
  ]
}
