const chick = (n, x, y) => ({ name: 'Baby ' + n, from: 'Hatchling', x, y, size: 85, costumes: ['hatchling-a', 'hatchling-b', 'hatchling-c'], code: `
when green flag clicked
go to x: ${x} y: ${y}
switch costume to [hatchling-a]
wait 0.1 seconds
wait until <touching [Hen] ?>
start sound [Chirp]
switch costume to [hatchling-b]
change [left] by -1
glide 1.5 secs to x: ${-215 + n * 25} y: ${-130}
switch costume to [hatchling-c]` })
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
    title: 'Garden Rescue', story: 'Four eggs rolled off into the garden. Mother hen has one goal: bring every baby back to the nest corner.', how: 'Arrow keys move the hen. Touch an egg, and the chick hatches and runs home.',
    backdrops: ['Forest'], vars: { left: 4 }, show: ['left'],
    sprites: [
      chick(1, 170, 40), chick(2, 60, -30), chick(3, 190, -110), chick(4, -60, 20),
      { name: 'Hen', from: 'Hen', x: -170, y: -70, size: 70, rot: 'left-right', costumes: ['hen-a', 'hen-b'], sounds: ['Triumph'], code: `
when green flag clicked
set [left] to 4
go to x: -170 y: -60
wait 0.1 seconds
repeat until <(left) = 0>
  say (join (left) [ to find])
  if <key [right arrow] pressed?> then
    point in direction 90
    move 5 steps
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 5 steps
  end
  if <key [up arrow] pressed?> then
    change y by 5
  end
  if <key [down arrow] pressed?> then
    change y by -5
  end
end
wait 1.5 seconds
start sound [Triumph]
say [All home! Goal reached.]` }
    ],
    steps: [
      { title: 'Say the goal', do: 'Make a variable called left and set it to 4. The hen always says how many eggs are still to find.', code: 'say (join (left) [ to find])' },
      { title: 'Move the hen', do: 'Add arrow keys inside a repeat until left is 0.' },
      { title: 'Rescue one chick', do: 'The egg waits until it touches the hen, then changes left by -1. With wait until it can count only once.' },
      { title: 'Show that it worked', do: 'Give feedback: a chirp, a new costume and a glide to the nest corner.', code: 'start sound [Chirp]\nglide 1.5 secs to x: -190 y: -130' },
      { title: 'All four, then the win', do: 'Copy the script to the other chicks. After the loop, the hen celebrates.' }
    ],
    play: [['is', 'v("left") === 4', 'starts'], ['key', 'right arrow', 0.5], ['is', 's("Hen").x > -140 && s("Hen").saying.includes("4 to find")', 'moves and says the goal'], ['put', 'Hen', -60, 20], ['wait', 0.3], ['is', 'v("left") === 3', 'a chick counts once'], ['wait', 0.4], ['put', 'Hen', -10, -80], ['shot'], ['wait', 1.2], ['is', 's("Baby 4").x < -100 && s("Baby 4").costume === "hatchling-c"', 'it runs home'], ['put', 'Hen', 60, -30], ['wait', 0.1], ['put', 'Hen', 170, 40], ['wait', 0.1], ['put', 'Hen', 190, -110], ['wait', 2], ['is', 'v("left") === 0 && s("Hen").saying.includes("All home")', 'win'], ['flag'], ['is', 'v("left") === 4 && s("Baby 1").x === 170', 'resets']]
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
