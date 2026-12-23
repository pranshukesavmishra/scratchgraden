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
    title: 'Adjustable Catcher', story: 'It is raining strawberries on the farm. Choose how fast they fall. Brave farmers earn more for each berry.', how: 'Arrow keys move the bowl. Keys 1, 2 and 3 set the speed. Three misses end the game.',
    backdrops: ['Farm'], vars: { speed: -5, points: 2, score: 0, misses: 0 }, show: ['score', 'misses', 'speed'],
    stage: { code: `
when green flag clicked
set [speed] to -5
set [points] to 2

when [1] key pressed
set [speed] to -3
set [points] to 1

when [2] key pressed
set [speed] to -5
set [points] to 2

when [3] key pressed
set [speed] to -9
set [points] to 4` },
    sprites: [
      { name: 'Berry', from: 'Strawberry', x: 60, y: 60, size: 60, costumes: ['strawberry-a'], sounds: ['Collect', 'Oops'], code: `
when green flag clicked
set [score] to 0
set [misses] to 0
show
repeat until <(misses) = 3>
  go to x: (pick random -200 to 200) y: 160
  repeat until <(y position) < -150>
    change y by (speed)
    if <touching [Bowl] ?> then
      start sound [Collect]
      change [score] by (points)
      go to x: (pick random -200 to 200) y: 160
    end
  end
  change [misses] by 1
  start sound [Oops]
end
hide` },
      { name: 'Bowl', from: 'Bowl', x: 0, y: -125, size: 170, code: `
when green flag clicked
go to x: 0 y: -125
say [] for 0.1 seconds
repeat until <(misses) = 3>
  if <key [right arrow] pressed?> then
    change x by 9
  end
  if <key [left arrow] pressed?> then
    change x by -9
  end
end
say (join [Done! Score: ] (score))` }
    ],
    steps: [
      { title: 'A fall with a variable', do: 'The berry falls with change y by speed, not with a number.', code: 'change y by (speed)' },
      { title: 'Catch', do: 'If the berry touches the bowl, change score by points and send the berry back to the top.' },
      { title: 'Miss', do: 'If the inner loop ends, the berry reached the ground. Add a miss. Three misses end the game.' },
      { title: 'Three modes', do: 'On the stage, let the keys 1, 2 and 3 set speed and points together.', code: 'when [3] key pressed\nset [speed] to -9\nset [points] to 4' },
      { title: 'Tune it', do: 'Play each mode for one minute. Which one gives the most points? Change the numbers until all three feel worth playing.' }
    ],
    play: [['is', 'v("score") === 0 && v("speed") === -5', 'starts in normal mode'], ['key', 'right arrow', 0.4], ['is', 's("Bowl").x > 50', 'bowl moves'], ['put', 'Berry', 20, 40], ['put', 'Bowl', 40, -125], ['shot'], ['put', 'Bowl', 0, -125], ['key', '3'], ['is', 'v("speed") === -9 && v("points") === 4', 'hard mode'], ['put', 'Berry', 0, -115], ['wait', 0.1], ['is', 'v("score") === 4', 'one catch pays 4 once'], ['key', '1'], ['is', 'v("speed") === -3 && v("points") === 1', 'easy mode'], ['set', 'misses', 2], ['put', 'Bowl', -200, -125], ['put', 'Berry', 200, -148], ['wait', 0.3], ['is', 'v("misses") === 3 && s("Bowl").saying.includes("Done") && !s("Berry").visible', 'three misses end it'], ['flag'], ['is', 'v("misses") === 0 && v("score") === 0 && s("Berry").visible && v("speed") === -5', 'plays again']]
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
