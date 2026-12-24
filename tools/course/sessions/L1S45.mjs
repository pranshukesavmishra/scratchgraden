// warm-up helpers
const mode45 = (n, look, x, speed, width) => ({ name: look[0].toUpperCase() + look.slice(1), from: 'Tag', costumes: [look], x, y: 156, size: 92, sounds: ['Pop'], give: `
when green flag clicked
wait 0.1 seconds
forever
  if <(part) = [menu]> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 65
  end
end`, code: `
when this sprite clicked
if <(part) = [menu]> then
  start sound [Pop]
  set [mode] to ${n}
  set [speed] to ${speed}
  set [width] to ${width}
  set [part] to [play]
end` })
const star45 = (n, x) => ({ name: 'Star ' + n, from: 'Medal', costumes: ['empty', 'gold'], x, y: 122, size: 72, sounds: ['Win'], code: `
when green flag clicked
switch costume to [empty]
wait 0.1 seconds
wait until <(fair) = ${n}>
switch costume to [gold]
start sound [Win]
change [stars] by 1
repeat 12
  turn right 30 degrees
end` })
// end of warm-up helpers
export default {
  id: 'L1S45', title: 'Balancing your game', concept: 'Tuning numbers until a game feels fair',
  goals: ['I can keep the important numbers of a game in variables.', 'I can offer an easy, a normal and a hard mode.', 'I can work out if both sides have a fair chance.'],
  hook: 'A seesaw with a child on one end and an elephant on the other is no fun for anybody. Move the middle a little and it starts to swing. Games have a middle point too.',
  explain: [
    "**Balancing** means changing numbers, not code. Give each important number a name: speed, damage, points, rest. When the numbers live in variables, you can change the whole feel of a game in one place.",
    "A **mode** is just a set of numbers. The 1 key sets the easy numbers and the 3 key sets the hard ones. The rest of the code never asks which mode it is. It only reads the variables.",
    "Fair can be checked with math. If the boss has 100 health and each hit takes 20, you need 5 hits. If you have 100 health and lose 25 each time, you last 4 hits. So you must hit a bit more often than the boss does. Change **one number at a time** and test again."
  ],
  why: 'Game studios spend months on this step. A great idea with bad numbers is a boring game.',
  blocks: ['set () to ()', 'change () by ()', 'when [] key pressed', 'change y by ()', '() < ()', 'show variable ()'],
  examples: [
    { title: 'A mode is a set of numbers', code: 'when [1] key pressed\nset [wind] to 2\nset [prize] to 1\n\nwhen [3] key pressed\nset [wind] to 9\nset [prize] to 5', note: 'More danger pays more. That makes the hard mode worth trying.' },
    { title: 'The code reads the number', code: 'when green flag clicked\nforever\n  change x by (wind)\n  if on edge, bounce\nend', note: 'This script works for every mode without any change.' },
    { title: 'Damage as a negative number', code: 'set [shieldPower] to 60\nset [damage] to -15\nrepeat 4\n  change [shieldPower] by (damage)\nend\nsay (shieldPower)', note: '60 lasts for exactly 4 hits of 15.' }
  ],
  vocab: ['Balance: both sides, or all choices, have a fair chance.', 'Tuning: changing a number a little and testing again.', 'Mode: a set of numbers that makes a game easier or harder.'],
  teach: ['Play rock, paper, scissors, but say that rock beats everything. Ask why the game is ruined, and which rule would repair it.', 'Open a finished catch game. Change only the speed: 1, then 30. The class votes for the best number in between.', 'Move the number into a variable and let three keys set it. The falling script does not change at all.', 'Write health and damage on the board and work out how many hits each side can take. Then change one number and work it out again.'],
  watch: ['Three numbers are changed at once and nobody knows which one helped. One change, one test.', 'The child tunes the game for their own skill. The maker is always the best player, so let somebody new try it.', 'The number is typed in ten places. Put it in a variable, so one change is enough.'],
  ask: ['What is a mode made of? A set of values for the same variables.', 'How many hits does 80 health last if each takes 20? Four.', 'Why change only one number at a time? So you know what caused the difference.'],
  support: 'Use a paper table with three columns for easy, normal and hard. The child fills in the numbers first and then copies each column into one key script.',
  stretch: 'Make the game balance itself: after three catches in a row the speed goes up, after a miss it goes down.',
  homework: 'Pick a board game you own. Change one rule, play it twice, and write down whether it got fairer.',
  easy: {
    title: 'The Fair Kitchen', story: 'Your fruit game has three modes. But is Easy really easy, and can anybody win on Hard? A lamp on the wall tests your numbers. Green means fair. Tune the game until all three modes are green.', how: 'Click Easy, Medium or Hard. 12 fruits fall in a test. Left and right arrows run. Red lamp: too hard. Yellow lamp: too easy.',
    backdrops: ['Chef Kitchen'], vars: { part: 'menu', mode: 1, speed: 4, width: 130, caught: 0, missed: 0, low: 9, high: 12, fair: 0, stars: 0 }, show: [{ name: 'caught', x: 385, y: 6 }, { name: 'missed', x: 385, y: 34 }],
    stage: { give: `
when green flag clicked
set [part] to [menu]
set [caught] to 0
set [missed] to 0
set [fair] to 0
set [stars] to 0` },
    sprites: [
      { name: 'Pixel', x: 0, y: -122, size: 92, costumes: ['pixel-idle', 'pixel-run1', 'pixel-run2', 'pixel-run3', 'pixel-run4', 'pixel-cheer'], rot: 'left-right', sounds: ['Triumph'], give: `
when green flag clicked
go to x: 0 y: -122
forever
  switch costume to [pixel-idle]
  repeat until <not <key [left arrow] pressed?>>
    point in direction -90
    change x by -7
    next costume
    if <(costume number) = 6> then
      switch costume to [pixel-run1]
    end
  end
  repeat until <not <key [right arrow] pressed?>>
    point in direction 90
    change x by 7
    next costume
    if <(costume number) = 6> then
      switch costume to [pixel-run1]
    end
  end
end

when green flag clicked
say []
wait 0.1 seconds
wait until <(stars) = 3>
start sound [Triumph]
say [All three modes are fair!]` },
      { name: 'Fruit', from: 'Slice Fruit', costumes: ['melon', 'orange', 'plum', 'lime'], x: -60, y: 60, size: 62, sounds: ['Collect', 'Low Boing'], code: `
when green flag clicked
hide
wait 0.1 seconds
forever
  wait until <(part) = [play]>
  set [caught] to 0
  set [missed] to 0
  repeat 12
    switch costume to (pick random 1 to 4)
    go to x: (pick random -200 to 160) y: 120
    show
    repeat until <(y position) < -145>
      change y by (0 - (speed))
      turn right 6 degrees
      if <touching [Basket] ?> then
        change [caught] by 1
        start sound [Collect]
        set y to -170
      end
    end
    hide
    if <(y position) > -169> then
      change [missed] by 1
      start sound [Low Boing]
    end
  end
  set [part] to [result]
end` },
      { name: 'Basket', from: 'Aim', costumes: ['basket'], x: 0, y: -62, size: 100, rot: "don't rotate", give: `
when green flag clicked
forever
  go to x: ([x position] of [Pixel]) y: -62
  set size to (width) %
end` },
      { name: 'Catch Meter', from: 'Meter', costume: 'm0', x: 112, y: 156, size: 100, give: `
when green flag clicked
forever
  switch costume to ((round (((caught) * 20) / 12)) + 1)
end` },
      mode45(1, 'easy', -190, 4, 130), mode45(2, 'medium', -95, 8, 100), mode45(3, 'hard', 0, 13, 75),
      star45(1, -190), star45(2, -95), star45(3, 0),
      { name: 'Lamp', from: 'Signal Light', costumes: ['off', 'red', 'yellow', 'green'], x: 205, y: 62, size: 100, sounds: ['Computer Beep'], code: `
when green flag clicked
switch costume to [off]
say []
wait 0.1 seconds
forever
  wait until <(part) = [result]>
  start sound [Computer Beep]
  if <(mode) = 1> then
    set [low] to 9
    set [high] to 12
  end
  if <(mode) = 2> then
    set [low] to 6
    set [high] to 10
  end
  if <(mode) = 3> then
    set [low] to 3
    set [high] to 7
  end
  if <(caught) < (low)> then
    switch costume to [red]
    say (join (caught) [ of 12: too hard!]) for 3 seconds
  else
    if <(caught) > (high)> then
      switch costume to [yellow]
      say (join (caught) [ of 12: too easy!]) for 3 seconds
    else
      switch costume to [green]
      set [fair] to (mode)
      say (join (caught) [ of 12: fair!]) for 3 seconds
    end
  end
  switch costume to [off]
  set [part] to [menu]
end` }
    ],
    steps: [
      { title: 'Three modes, two numbers', do: 'Each button sets mode, speed and width, then part becomes play. Start with your own guess for the numbers. You will tune them later.', code: 'set [speed] to 8\nset [width] to 100\nset [part] to [play]' },
      { title: 'Twelve fruits', do: 'A fruit starts at a random place and falls with speed. In the basket it counts as caught and jumps to y -170. A fruit that stops higher was missed.', code: 'change y by (0 - (speed))' },
      { title: 'What is fair?', do: 'The lamp needs a range for each mode. Easy: 9 to 12 caught. Medium: 6 to 10. Hard: 3 to 7. Put the two ends into low and high.' },
      { title: 'The fairness lamp', do: 'Fewer than low is too hard, more than high is too easy, all the rest is fair. Say the result and light the lamp.', code: 'if <(caught) < (low)> then\n  switch costume to [red]\nelse\n  say [Now ask about high.]\nend' },
      { title: 'Stars for fair modes', do: 'A green lamp puts the number of the mode into fair. The star with this number turns gold.' },
      { title: 'Tune it', do: 'Test each mode, also with a friend. Red lamp: slower fruit or a wider basket. Yellow lamp: the other way round. Change only one number at a time.' }
    ],
    play: [['is', '(window.rnd45 ??= Math.random, Math.random = () => 0.5, v("part") === "menu" && s("Lamp").costume === "off")', 'starts in the menu'], ['click', 'Easy'], ['wait', 0.5], ['is', 'v("part") === "play" && v("speed") === 4 && s("Fruit").visible && s("Basket").size === 130', 'easy: slow fruit and a wide basket'], ['key', 'left arrow', 0.1], ['wait', 1.2], ['shot'], ['wait', 13.6], ['is', 'v("part") === "result" && v("caught") === 12 && v("missed") === 0 && s("Lamp").costume === "green"', '12 of 12 is fair for easy'], ['wait', 3.2], ['is', 's("Star 1").costume === "gold" && v("stars") === 1 && v("part") === "menu"', 'the first star is gold'], ['click', 'Hard'], ['wait', 6.4], ['is', 's("Lamp").costume === "yellow" && s("Star 3").costume === "empty"', '12 of 12 on hard is too easy'], ['wait', 3], ['key', 'left arrow', 0.8], ['click', 'Medium'], ['wait', 15], ['is', 'v("caught") === 0 && v("missed") === 12 && s("Lamp").costume === "red"', 'nothing caught is too hard'], ['wait', 3.2], ['set', 'fair', 2], ['wait', 0.6], ['set', 'fair', 3], ['wait', 0.6], ['is', 's("Pixel").saying.includes("fair")', 'three stars finish the job'], ['click', 'Easy'], ['wait', 1], ['flag'], ['wait', 0.4], ['is', 'v("part") === "menu" && v("stars") === 0 && !s("Fruit").visible && s("Star 1").costume === "empty" && s("Pixel").saying === ""', 'the flag starts over, also in the middle of a test'], ['is', '(Math.random = window.rnd45, true)', 'end']]
  },
  tough: {
    title: 'Beat the Boss', story: 'Big Octo has stolen the reef disco. Challenge it to a bubble duel. Can you find the mode where you win about half of the time?', how: 'Press 1, 2 or 3 to choose a mode. Up and down swim, space blows a bubble. Dodge the ink.',
    backdrops: ['Underwater 1', 'Party'], vars: { mode: 0, me: 100, boss: 100, myHit: -20, bossHit: -20, bossRest: 1, result: 'open' }, show: ['me', 'boss', 'mode'],
    stage: { code: `
when green flag clicked
switch backdrop to [Underwater 1]
set [mode] to 0

when [1] key pressed
if <(mode) = 0> then
  set [myHit] to -25
  set [bossHit] to -10
  set [bossRest] to 1.5
  set [mode] to 1
end

when [2] key pressed
if <(mode) = 0> then
  set [myHit] to -20
  set [bossHit] to -20
  set [bossRest] to 1
  set [mode] to 2
end

when [3] key pressed
if <(mode) = 0> then
  set [myHit] to -10
  set [bossHit] to -25
  set [bossRest] to 0.4
  set [mode] to 3
end` },
    sprites: [
      { name: 'Octo', from: 'Octopus', x: 165, y: 0, size: 75, costumes: ['octopus-a', 'octopus-b'], code: `
when green flag clicked
go to x: 165 y: 0
wait 0.1 seconds
wait until <(mode) > 0>
forever
  glide 0.8 secs to x: 165 y: (pick random -120 to 120)
  next costume
end` },
      { name: 'Ink', from: 'Ball', x: 60, y: 60, size: 70, costumes: ['ball-e'], visible: false, sounds: ['Splash'], code: `
when green flag clicked
hide
wait 0.1 seconds
wait until <(mode) > 0>
repeat until <not <(result) = [open]>>
  wait (bossRest) seconds
  go to [Octo]
  show
  repeat until <(x position) < -220>
    change x by -9
    if <touching [Diver] ?> then
      start sound [Splash]
      change [me] by (bossHit)
      set x to -230
    end
  end
  hide
end` },
      { name: 'Bubble', from: 'Ball', x: -90, y: 0, size: 60, costumes: ['ball-b'], visible: false, sounds: ['Pop'], code: `
when green flag clicked
hide
wait 0.1 seconds
wait until <(mode) > 0>
repeat until <not <(result) = [open]>>
  wait until <key [space] pressed?>
  go to [Diver]
  show
  repeat until <(x position) > 220>
    change x by 12
    if <touching [Octo] ?> then
      start sound [Pop]
      change [boss] by (myHit)
      set x to 230
    end
  end
  hide
end` },
      { name: 'Diver', from: 'Diver1', x: -165, y: 0, size: 100, sounds: ['Win', 'Lose'], code: `
when green flag clicked
go to x: -165 y: 0
say [1 easy, 2 normal, 3 hard]
wait 0.1 seconds
wait until <(mode) > 0>
say []
forever
  if <key [up arrow] pressed?> then
    change y by 6
  end
  if <key [down arrow] pressed?> then
    change y by -6
  end
end

when green flag clicked
set [result] to [open]
set [me] to 100
set [boss] to 100
repeat until <not <(result) = [open]>>
  if <(boss) < 1> then
    set [result] to [won]
  else
    if <(me) < 1> then
      set [result] to [lost]
    end
  end
end
if <(result) = [won]> then
  switch backdrop to [Party]
  start sound [Win]
  say (join [Party time! Health left: ] (me))
else
  start sound [Lose]
  say (join [Octo wins. Its health: ] (boss))
end
wait 3 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Name the numbers', do: 'Make variables for both health values, for the damage of both sides and for the time the boss rests. Damage is a negative number.' },
      { title: 'Three modes', do: 'Each number key sets all of them, but only while mode is still 0. After that nobody can switch in the middle.', code: 'if <(mode) = 0> then\n  set [myHit] to -20\n  set [mode] to 2\nend' },
      { title: 'The duelers', do: 'The diver swims up and down. Octo glides to random heights on the right side.' },
      { title: 'Bubble and ink', do: 'Each one starts at its owner and flies across. On a hit it changes the health of the other side by the damage and flies off the stage.', code: 'change [boss] by (myHit)' },
      { title: 'One referee', do: 'A second script on the diver watches both health values and sets one result.' },
      { title: 'Test for balance', do: 'Play normal mode five times and write down the wins. If you win five or zero times, change one number and test again.' }
    ],
    hints: ['Work out the hits first: health divided by damage. Easy is 4 hits against 10, normal is 5 against 5, hard is 10 against 4.', 'Everything must wait until mode is more than 0, or the ink flies before you have chosen.', 'To make a mode a bit easier, try the rest time first. It changes the feel of the duel without changing the math.'],
    play: [['is', 'v("mode") === 0 && s("Diver").saying.includes("easy") && !s("Ink").visible', 'waits for a mode'], ['wait', 3], ['is', '!s("Ink").visible && v("me") === 100', 'nothing starts before the choice'], ['key', '2'], ['is', 'v("mode") === 2 && v("myHit") === -20', 'normal'], ['key', '3'], ['is', 'v("mode") === 2', 'the mode is locked'], ['key', 'up arrow', 0.3], ['is', 's("Diver").y > 20', 'swims'], ['down', 'space'], ['wait', 0.35], ['up', 'space'], ['wait', 0.4], ['shot'], ['put', 'Diver', -165, -140], ['set', 'boss', 100], ['put', 'Bubble', 110, 0], ['down', 'space'], ['wait', 12], ['up', 'space'], ['is', 'v("boss") < 100 && v("boss") % 20 === 0', 'bubbles hurt the boss by 20'], ['set', 'boss', 0], ['set', 'me', 40], ['wait', 0.2], ['is', 'v("result") === "won" && backdrop() === "Party"', 'win'], ['wait', 3.5], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("me") === 100 && v("boss") === 100 && v("mode") === 0 && backdrop() === "Underwater 1"', 'resets'], ['key', '3'], ['wait', 60], ['is', 'v("result") === "lost" && v("boss") === 100 && v("me") === 0', 'a diver who sits still loses in hard mode']]
  },
  questions: [
    { l: 1, q: 'What does balancing a game mean?', a: ['Changing numbers until it feels fair', 'Drawing new costumes for the hero', 'Placing sprites in the middle', 'Adding many more levels to it'], why: 'Balance is about numbers such as speed, damage and points.' },
    { l: 1, q: 'What is an easy mode made of?', a: ['A gentler set of numbers', 'A different set of sprites', 'A game without a score', 'A copy of all the scripts'], why: 'The code stays the same and only the values change.' },
    { l: 1, q: 'How many numbers should you change between two tests?', a: ['One', 'Three', 'All of them', 'None'], why: 'With one change you know exactly what made the difference.' },
    { l: 1, q: 'Who is the best tester for a new game?', a: ['Someone who has never played it', 'The person who wrote the code', 'Someone who already knows the trick', 'Nobody, the maker knows best'], why: 'A new player shows how hard the game really is.' },
    { l: 2, q: 'How much health is left?', code: 'set [health] to 90\nset [damage] to -15\nrepeat 4\n  change [health] by (damage)\nend', prove: ['v("health")'], a: ['30', '60', '75', '150'], why: '4 hits of 15 take away 60, and 90 - 60 is 30.' },
    { l: 2, q: 'A gate has 100 health. Each hit takes 30. How many hits break it?', a: ['4', '3', '30', '5'], why: 'After 3 hits there is still 10 left, so a fourth hit is needed.' },
    { l: 2, q: 'Key 3 is pressed while the snail is crawling. What changes?', code: 'when green flag clicked\nset [pace] to 1\nforever\n  change x by (pace)\nend\n\nwhen [3] key pressed\nset [pace] to 6', a: ['It crawls faster at once', 'It waits for the next flag', 'It jumps 6 steps and stops', 'Nothing, the loop is running'], why: 'The loop reads the variable again each time, so the new value works at once.' },
    { l: 2, q: 'Which mode gives the most points for 10 catches?', code: 'when [1] key pressed\nset [prize] to 1\n\nwhen [2] key pressed\nset [prize] to 3\n\nwhen [3] key pressed\nset [prize] to 5', a: ['The mode on key 3', 'The mode on key 2', 'The mode on key 1', 'All of them the same'], why: '10 catches of 5 points are 50, more than 30 or 10.' },
    { l: 2, q: 'Why is the hard mode often worth more points?', a: ['It gives players a reason to risk it', 'It makes the project load faster', 'It stops the easy mode from working', 'It keeps the score below ten points'], why: 'More risk should bring more reward, or nobody would choose it.' },
    { l: 3, q: 'You have 60 health and lose 20 per hit. The troll has 90 and loses 15 per hit. Both hit equally often. Who wins?', a: ['The troll, it lasts 6 hits and you last 3', 'You, because 60 is less than 90', 'You, because 20 is more than 15', 'Nobody, both last the same time'], why: '60 / 20 is 3 hits and 90 / 15 is 6 hits.' },
    { l: 3, q: 'What is hits at the end?', code: 'set [wall] to 50\nset [hits] to 0\nrepeat until <(wall) < 1>\n  change [wall] by -12\n  change [hits] by 1\nend', prove: ['v("hits")'], a: ['5', '4', '12', '6'], why: 'After 4 hits the wall still has 2 left, so it takes a fifth.' },
    { l: 3, q: 'Players always stand in one safe corner and win. What is the best change?', a: ['Let some hazards aim at that corner', 'Give every player much more health', 'Make all the hazards a new color', 'Remove the score from the stage'], why: 'A trick that always works ends the fun, so the corner must carry some risk.' },
    { l: 3, q: 'A designer wants the diver to last 8 hits. Health is 120. Which damage is right?', code: 'set [health] to 120\nrepeat 8\n  change [health] by (damage)\nend', a: ['-15', '-8', '-12', '-20'], why: '120 divided by 8 is 15, and damage takes health away.' },
    { l: 3, q: 'What is the last value of speed?', code: 'set [speed] to 5\nset [streak] to 0\nrepeat 4\n  change [streak] by 1\n  if <(streak) = 2> then\n    change [speed] by 3\n    set [streak] to 0\n  else\n    change [speed] by -1\n  end\nend', prove: ['v("speed")'], a: ['9', '11', '5', '7'], why: 'It goes 4, 7, 6, 9: down by 1 on odd runs and up by 3 on even runs.' }
  ]
}
