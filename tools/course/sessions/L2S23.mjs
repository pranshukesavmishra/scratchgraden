export default {
  id: 'L2S23', title: 'Difficulty waves', concept: 'Formulas that make each wave harder, with rests and bosses',
  goals: ['I can write a formula that uses the wave number.', 'I can balance speed, number and rest so a game stays fair.', 'I can make a special wave every third time.'],
  hook: 'If a game is too easy you get bored, and if it is too hard you stop. How do designers stay between the two for ten levels without writing ten games?',
  explain: [
    "Do not type each level by hand. Write a **formula** with the wave number in it, such as **count = 2 + wave * 2**. Wave 1 has 4, wave 5 has 12, and wave 50 works too.",
    "A formula has a start and a step. The start decides how hard the first wave is. The step decides how fast it gets harder. Change one of them at a time when you test.",
    "Harder can mean many things: more enemies, faster ones, shorter waits or a new kind. Raise only one or two of them. If all grow together, the game becomes impossible very soon.",
    "Players need calm moments. Give a short **rest** between waves. For a highlight, use **mod**: when wave mod 3 = 0, a boss comes, so waves 3, 6 and 9 feel special."
  ],
  why: 'Good difficulty is why people say "just one more try". It is planned with numbers, not with luck.',
  blocks: ['set () to ()', '() * ()', '() + ()', '() mod ()', 'wait () seconds', 'repeat ()', 'create clone of ()'],
  examples: [
    { title: 'Start and step', code: 'when green flag clicked\nset [wave] to 1\nrepeat 5\n  set [count] to ((3) + ((wave) * 2))\n  say (count) for 1 seconds\n  change [wave] by 1\nend', note: 'It says 5, 7, 9, 11, 13. The start is 3 and the step is 2.' },
    { title: 'A limit that keeps it fair', code: 'when green flag clicked\nset [pause] to ((2) - ((wave) * 0.2))\nif <(pause) < 0.4> then\n  set [pause] to 0.4\nend', note: 'The pause gets shorter with each wave but never shorter than 0.4 seconds.' },
    { title: 'Boss each fifth wave', code: 'when green flag clicked\nif <((wave) mod 5) = 0> then\n  say [Here comes the boss!] for 2 seconds\nend', note: 'True for waves 5, 10, 15 and so on.' }
  ],
  vocab: ['Formula: a sum that works out a value from other values.', 'Difficulty curve: how a game gets harder over time.', 'Boss: one strong enemy that needs many hits.', 'Balance: hard enough to be fun, easy enough to be fair.'],
  teach: ['Clap a pattern that gets a bit faster each round. Let the class say when it stops being fun.', 'Make a table for waves 1 to 6 and fill in 2 + wave * 2. Draw it as a line. Compare it with wave * wave.', 'Try two versions: one where the step is 10 and one where it is 0. Talk about both.', 'Add a rest of three seconds and ask how the game feels now.', 'Let pairs test each other\'s numbers. They may change one number per test and must write down what happened.'],
  watch: ['Wave 6 cannot be won, because speed, count and wait all grow at once. Hold two of them still and test again.', 'A shrinking wait goes below 0 and clones pour out. Add an if with the smallest value.', 'The boss comes in the first wave. The wave counter starts at 0, and 0 mod 3 is 0. Add 1 before the test.'],
  ask: ['What do the start and the step of a formula do? The start sets wave 1, and the step sets how much is added each time.', 'Why give the player a rest? To breathe, look at the score and get ready.', 'Which waves have a boss if you test wave mod 4 = 0? 4, 8, 12 and so on.'],
  support: 'Give a filled table for three waves and let the child find the step by looking at the differences.',
  stretch: 'Make the game look at the player: if no life was lost in a wave, add one more enemy to the next.',
  homework: 'Invent the first five waves of a game about washing dishes. Write count and speed for each one, then find a formula.',
  easy: {
    title: 'Speed Rain', story: 'The cat wants to stay dry. Every five seconds the storm reaches a new level, with more drops that fall faster.', how: 'Left and right arrows move the cat. Get through 6 levels with 5 dry spots.',
    backdrops: ['Night City With Street'], vars: { level: 1, dry: 5, speed: 0, pause: 0 }, show: ['level', 'dry'],
    sprites: [
      { name: 'Cat', x: 0, y: -125, size: 65, rot: 'left-right', sounds: ['Splash', 'Win'], give: 'when green flag clicked\nset [level] to 1\nset [dry] to 5\ngo to x: 0 y: -125', code: `
when green flag clicked
wait 0.1 seconds
repeat until <<(dry) < 1> or <(level) > 6>>
  if <key [right arrow] pressed?> then
    point in direction 90
    move 7 steps
    next costume
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 7 steps
    next costume
  end
end
if <(dry) < 1> then
  say [Soaked!] for 3 seconds
else
  start sound [Win]
  say [Still dry! The storm is over.] for 3 seconds
end
stop [all]

when green flag clicked
forever
  wait 5 seconds
  change [level] by 1
end` },
      { name: 'Drop', from: 'Ball', costume: 'ball-b', x: 0, y: 200, size: 35, visible: false, sounds: ['Water Drop'], code: `
when green flag clicked
hide
wait 0.2 seconds
forever
  set [speed] to ((3) + ((level) * 1.5))
  set [pause] to ((0.6) - ((level) * 0.05))
  create clone of [myself]
  wait (pause) seconds
end

when I start as a clone
go to x: (pick random -230 to 230) y: 170
show
repeat until <<touching [Cat] ?> or <(y position) < -165>>
  change y by ((0) - (speed))
end
if <touching [Cat] ?> then
  start sound [Water Drop]
  change [dry] by -1
end
delete this clone` }
    ],
    steps: [
      { title: 'Move the cat', do: 'Repeat until dry is under 1 or level is over 6. Let the arrow keys walk the cat.' },
      { title: 'Raise the level', do: 'In a script of its own, wait 5 seconds and add 1 to level, for ever.' },
      { title: 'Write two formulas', do: 'Speed grows and the pause shrinks with the level. Work them out before each drop.', code: 'set [speed] to ((3) + ((level) * 1.5))\nset [pause] to ((0.6) - ((level) * 0.05))' },
      { title: 'Let it rain', do: 'Each clone falls from a random x. If it touches the cat, take 1 from dry. Then delete it.' },
      { title: 'End the storm', do: 'After the loop, say whether the cat is soaked or dry, and stop everything.' }
    ],
    play: [['wait', 0.3], ['is', 'v("level") === 1 && v("speed") === 4.5 && Math.abs(v("pause") - 0.55) < 0.001', 'level 1 formulas'], ['key', 'right arrow', 0.5], ['is', 's("Cat").x > 40', 'cat walks'], ['put', 'Cat', 60, -125], ['wait', 4.6], ['is', 'v("level") === 2', 'next level after five seconds'], ['wait', 1], ['is', 'v("speed") === 6', 'faster rain'], ['set', 'level', 5], ['set', 'dry', 5], ['wait', 1.5], ['shot'], ['set', 'dry', 5], ['put', 'Cat', 0, 150], ['wait', 4], ['is', 'v("dry") <= 5 && clones("Drop") < 40', 'drops are cleaned up'], ['set', 'dry', 5], ['set', 'level', 7], ['wait', 0.2], ['is', 's("Cat").saying.includes("dry")', 'six levels win'], ['flag'], ['wait', 0.2], ['is', 'v("level") === 1 && v("dry") === 5', 'plays again'], ['set', 'dry', 0], ['wait', 0.2], ['is', 's("Cat").saying.includes("Soaked")', 'no dry spots lose']]
  },
  tough: {
    title: 'Robot Siege', story: 'Hungry robots march toward the birthday cake. Quick ones need one tap on the off switch, heavy ones need three. In waves 3 and 6 the boss comes.', how: 'Click the robots before they reach the cake. Get through 6 waves with some cake left.',
    backdrops: ['Farm', 'Party'], vars: { wave: 0, count: 0, left: 0, cake: 8, score: 0, state: 'play' }, show: ['wave', 'left', 'cake', 'score'],
    sprites: [
      { name: 'Cake', x: -180, y: -75, size: 80, sounds: ['Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Farm]
switch costume to [cake-a]
say []
set [cake] to 8
set [state] to [play]
wait 0.1 seconds
repeat until <not <(state) = [play]>>
  set size to ((30) + ((cake) * 6)) %
  if <(cake) < 1> then
    set [state] to [lost]
  end
end
if <(state) = [won]> then
  switch backdrop to [Party]
  start sound [Win]
  say (join [Saved! Score: ] (score))
else
  switch costume to [cake-b]
  start sound [Lose]
  say (join [All eaten in wave ] (wave))
end` },
      { name: 'Guard', from: 'Monkey', x: -205, y: 75, size: 50, sounds: ['Alert'], code: `
when green flag clicked
say []

when I receive [rest]
start sound [Alert]
say (join [Get ready for wave ] (wave)) for 2 seconds
if <((wave) mod 3) = 0> then
  say [A boss is coming!] for 1 seconds
end` },
      { name: 'Robot', x: 270, y: -80, size: 40, visible: false, sounds: ['Computer Beep', 'Disconnect', 'Bite'], vars: { kind: 'quick', hits: 1, speed: 1 }, code: `
when green flag clicked
hide
set [wave] to 0
set [score] to 0
wait 0.2 seconds
repeat until <<(wave) = 6> or <not <(state) = [play]>>>
  change [wave] by 1
  set [count] to ((2) + ((wave) * 2))
  set [left] to (count)
  if <((wave) mod 3) = 0> then
    change [left] by 1
  end
  broadcast [rest] and wait
  repeat (count)
    if <(pick random 1 to 3) = 1> then
      set [kind] to [heavy]
    else
      set [kind] to [quick]
    end
    if <(state) = [play]> then
      create clone of [myself]
    end
    wait ((1.9) - ((wave) * 0.2)) seconds
  end
  if <<((wave) mod 3) = 0> and <(state) = [play]>> then
    set [kind] to [boss]
    create clone of [myself]
  end
  wait until <<(left) < 1> or <not <(state) = [play]>>>
end
if <(state) = [play]> then
  set [state] to [won]
end

when I start as a clone
if <(kind) = [quick]> then
  switch costume to [robot-b]
  set size to 38 %
  set [hits] to 1
  set [speed] to ((1.2) + ((wave) * 0.25))
end
if <(kind) = [heavy]> then
  switch costume to [robot-c]
  set size to 60 %
  set [color] effect to 60
  set [hits] to 3
  set [speed] to ((0.8) + ((wave) * 0.1))
end
if <(kind) = [boss]> then
  switch costume to [robot-a]
  set size to 95 %
  set [color] effect to 130
  set [hits] to ((6) + (wave))
  set [speed] to 0.6
end
go to x: 235 y: (pick random -110 to -20)
show
repeat until <<<(hits) < 1> or <(x position) < -150>> or <not <(state) = [play]>>>
  change x by ((0) - (speed))
  if <(kind) = [boss]> then
    say (hits)
  end
end
say []
if <(state) = [play]> then
  if <(hits) < 1> then
    start sound [Disconnect]
    change [score] by ((wave) * 10)
  else
    start sound [Bite]
    change [cake] by -1
    if <(kind) = [boss]> then
      change [cake] by -2
    end
  end
  change [left] by -1
end
repeat 8
  change [ghost] effect by 12
end
delete this clone

when this sprite clicked
start sound [Computer Beep]
change [hits] by -1
set [brightness] effect to 40
wait 0.1 seconds
set [brightness] effect to 0` }
    ],
    steps: [
      { title: 'Write the wave formula', do: 'Each wave has 2 + wave * 2 robots. Fill in a table for waves 1 to 6 first and check it.', code: 'set [count] to ((2) + ((wave) * 2))' },
      { title: 'Give a rest', do: 'Broadcast rest and wait. The guard speaks for two seconds, and only then the robots come.' },
      { title: 'Choose a kind', do: 'One of three robots is heavy. Set kind before you create the clone.' },
      { title: 'Build the kinds', do: 'When a clone starts, kind decides its costume, size, hits and speed. The speed has the wave number in it.', code: 'if <(kind) = [heavy]> then\n  set [hits] to 3\n  set [speed] to ((0.8) + ((wave) * 0.1))\nend' },
      { title: 'March and tap', do: 'Walk left until hits is 0 or the cake is reached. A click takes 1 hit and makes the robot flash.' },
      { title: 'Count every end', do: 'Switched off gives wave times 10 points. At the cake, one piece is gone. Both take 1 from left.' },
      { title: 'Bring the boss', do: 'When wave mod 3 = 0, add one more clone of kind boss, and add 1 to left at the start of the wave.' },
      { title: 'Win or lose', do: 'After wave 6 the state is won. If cake is under 1, it is lost and all robots fade.' }
    ],
    hints: ['If wave 3 never ends, left is too small or too big by one. Count the boss as well.', 'kind, hits and speed must be for this sprite only. If not, one tap hits every robot.', 'Too hard? Change one number only, such as the 0.25 in the speed, and test again.'],
    play: [['wait', 0.3], ['is', 'v("wave") === 1 && v("left") === 4 && clones("Robot") === 0', 'rest before wave 1'], ['wait', 2.2], ['is', 'clones("Robot") >= 1', 'robots come after the rest'], ['wait', 6], ['is', 'v("left") <= 4 && v("wave") === 1', 'still wave 1'], ['wait', 16], ['is', 'v("cake") === 4 && v("wave") === 2 && v("score") === 0', 'four robots ate four pieces, then wave 2'], ['set', 'cake', 8], ['set', 'wave', 2], ['wait', 1], ['shot'], ['set', 'left', 0], ['wait', 12], ['set', 'cake', 8], ['is', 'v("wave") === 3 && v("count") === 8', 'the formula gives 8 in wave 3'], ['flag'], ['wait', 3.5], ['is', 'v("wave") === 1 && clones("Robot") >= 1', 'starts again'], ['click', 'Robot', 0], ['click', 'Robot', 0], ['click', 'Robot', 0], ['wait', 0.2], ['is', 'v("score") >= 10 && v("cake") === 8 && v("left") <= 3', 'taps switch it off'], ['set', 'cake', 0], ['wait', 0.6], ['is', 'v("state") === "lost" && s("Cake").saying.includes("wave 1")', 'no cake loses'], ['flag'], ['wait', 2.4], ['set', 'wave', 6], ['set', 'left', 0], ['wait', 9], ['set', 'left', 0], ['wait', 0.3], ['is', 'v("state") === "won" && backdrop() === "Party"', 'after wave 6 you win']]
  },
  questions: [
    { l: 1, q: 'What is a formula in a game good for?', a: ['It works out every level from one rule', 'It draws the enemies', 'It saves the project', 'It stops the player'], why: 'One sum with the level number replaces a long list of values.' },
    { l: 1, q: 'What is a boss?', a: ['One strong enemy that needs many hits', 'The first enemy of the game', 'The player with the best score', 'A sprite that never moves'], why: 'A boss is a special challenge at the end of some waves.' },
    { l: 1, q: 'Why do games give a rest between waves?', a: ['So that players can get ready', 'So that the project loads', 'So that the score goes down', 'So that clones can be drawn'], why: 'A calm moment makes the next rush feel exciting and fair.' },
    { l: 1, q: 'Which change makes a game harder?', a: ['A shorter wait between enemies', 'A longer wait between enemies', 'More lives', 'Slower enemies'], why: 'With less time between them, more enemies are there at once.' },
    { l: 2, q: 'How many enemies come in wave 4?', code: 'set [wave] to 4\nset [count] to ((5) + ((wave) * 3))', prove: ['v("count")'], a: ['17', '32', '12', '20'], why: '4 times 3 is 12, and 5 more is 17.' },
    { l: 2, q: 'Waves 1, 2 and 3 have 6, 10 and 14 enemies. Which formula fits?', a: ['2 + wave * 4', '6 + wave * 4', '4 + wave * 2', 'wave * 6'], why: 'The step is 4. For wave 1 the sum must be 6, so the start is 2.' },
    { l: 2, q: 'In which of these waves does the boss come?', code: 'if <((wave) mod 4) = 0> then\n  broadcast [boss]\nend', a: ['Wave 12', 'Wave 10', 'Wave 6', 'Wave 14'], why: '12 can be divided by 4 with nothing left over.' },
    { l: 2, q: 'What is pause in level 9?', code: 'set [level] to 9\nset [pause] to ((2) - ((level) * 0.25))\nif <(pause) < 0.5> then\n  set [pause] to 0.5\nend', prove: ['v("pause")'], a: ['0.5', '-0.25', '0.25', '2'], why: '2 minus 2.25 is below 0, so the smallest value 0.5 is used.' },
    { l: 2, q: 'Testers lose in wave 2 every time. What should you try first?', a: ['Make one step in a formula smaller', 'Delete all waves after wave 1', 'Change every number at once', 'Hide the wave counter'], why: 'Change one thing at a time, so you can see what helped.' },
    { l: 3, q: 'How many enemies come in the first 4 waves together?', code: 'set [sum] to 0\nset [wave] to 1\nrepeat 4\n  change [sum] by ((1) + ((wave) * 2))\n  change [wave] by 1\nend', prove: ['v("sum")'], a: ['24', '9', '20', '16'], why: 'The waves have 3, 5, 7 and 9 enemies.' },
    { l: 3, q: 'Game A uses count = 10 + wave. Game B uses count = wave * 3. From which wave on does B have more?', a: ['Wave 6', 'Wave 3', 'Wave 5', 'Wave 10'], why: 'In wave 5 both have 15. In wave 6 A has 16 and B has 18.' },
    { l: 3, q: 'How many bosses come in 20 waves?', code: 'set [bosses] to 0\nset [wave] to 0\nrepeat 20\n  change [wave] by 1\n  if <((wave) mod 3) = 0> then\n    change [bosses] by 1\n  end\nend', prove: ['v("bosses")'], a: ['6', '7', '3', '20'], why: 'They come in waves 3, 6, 9, 12, 15 and 18.' },
    { l: 3, q: 'Speed doubles in every wave. It is 1 in wave 1. What is the problem?', a: ['In wave 8 it is already 128', 'It never gets above 2', 'It is slower than adding 1', 'Doubling makes it negative'], why: '1, 2, 4, 8, 16, 32, 64, 128. Doubling grows far too fast for a fair game.' },
    { l: 3, q: 'The boss comes at once when the game starts. What is the mistake?', code: 'set [wave] to 0\nforever\n  if <((wave) mod 5) = 0> then\n    broadcast [boss]\n  end\n  change [wave] by 1\n  wait 10 seconds\nend', a: ['0 mod 5 is 0, so add 1 before the test', 'mod must come after the broadcast', 'The wait should be before forever', '5 mod 5 is 1, so test for 1'], why: 'With wave 0 the test is already true.' }
  ]
}
