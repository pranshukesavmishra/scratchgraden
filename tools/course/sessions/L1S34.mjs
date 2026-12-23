export default {
  id: 'L1S34', title: 'Repeat until', concept: 'A loop that ends when its condition becomes true',
  goals: ['I can use repeat until when I do not know the number of rounds.', 'I can explain that the condition says when to stop.', 'I can put code after the loop for the moment of arrival.'],
  hook: 'Fill a glass until it is full. Nobody counts the drops. You keep pouring and looking, and when it is full you stop. That is repeat until.',
  explain: [
    "**repeat until** checks its condition **before** each round. While the answer is false, the blocks inside run. As soon as it is true, the loop ends and the script goes on **below** it.",
    "Choose the right loop: **repeat 10** when you know the number of rounds, **forever** when it should never end, and **repeat until** when something must happen first.",
    "The condition is the reason to **stop**, not the reason to go on. To climb up to the top you write until y position > 120. If the condition is already true at the start, the loop runs zero times.",
    "Avoid **=** with positions. A sprite that moves in steps of 7 may jump over 100 and never be exactly there. With **>** or **<** the loop always finds its end."
  ],
  why: 'Climb until the top, fall until the ground, ask until the answer is right. Most things in a game end when something happens and not after a fixed count.',
  blocks: ['repeat until <>', 'wait until <>', 'touching ()?', '() > ()', '() < ()', 'y position', 'if <> then'],
  examples: [
    { title: 'Fall to the ground', code: 'when green flag clicked\nset y to 150\nrepeat until <(y position) < -120>\n  change y by -8\nend\nstart sound [Bonk]', note: 'The bonk comes exactly once, at the moment of landing.' },
    { title: 'Grow like a balloon', code: 'when green flag clicked\nset size to 20 %\nrepeat until <(size) > 150>\n  change size by 5\n  wait 0.1 seconds\nend\nstart sound [Pop]\nhide', note: 'It stops growing at the first size above 150.' },
    { title: 'Walk to a friend', code: 'when green flag clicked\nrepeat until <touching [Friend] ?>\n  move 4 steps\n  next costume\n  wait 0.1 seconds\nend\nsay [Nice to see you!] for 2 seconds', note: 'Move the friend closer or further away. The code still works.' }
  ],
  vocab: ['Repeat until: a loop that runs until its condition is true.', 'Stop condition: the question that ends the loop.', 'Endless loop: a loop whose end never comes, on purpose or by mistake.'],
  teach: ['Walk with the child until you touch the wall. Count the steps, start from another place and walk again. The rule was the same, the count was not.', 'Write one task for each of the three loops: blink 5 times, swim for ever, fall until the floor.', 'Trace a loop with x 0, change by 30, until x > 100. Write down every x and mark where the check is made.', 'Change > to = in the climbing script and let the crab climb past the top. Ask why it did not stop.'],
  watch: ['The condition is written the wrong way round, as the reason to go on. The loop ends at once or never.', 'The position is compared with = and is jumped over, so the loop never ends.', 'Blocks for the arrival are inside the loop and run in every round. They belong below it.'],
  ask: ['When does repeat until check its condition? Before each round.', 'What happens if the condition is true at the start? The blocks inside do not run at all.', 'Which loop fits falling until the floor? repeat until, because you do not know the number of rounds.'],
  support: 'Say the sentence together first: do ___ until ___. The child fills in the two gaps and then places the same two parts into the block.',
  stretch: 'Let the crab get tired: with every lap it climbs a little slower. Use a variable for the climbing speed.',
  homework: 'Find four until sentences in your day, such as: I stir until the sugar is gone. Underline the stop condition in each one.',
  easy: {
    title: 'Rocket to the Moon', story: 'The rocket flies until it reaches the moon. You steer it, because the moon does not stand still.', how: 'Hold left and right to steer. The rocket flies up by itself.',
    backdrops: ['Stars'],
    sprites: [
      { name: 'Moon', from: 'Ball', x: -100, y: 120, size: 190, costume: 'ball-a', give: 'when green flag clicked\nforever\n  glide 3 secs to x: 150 y: 120\n  glide 3 secs to x: -150 y: 120\nend', code: `
when green flag clicked
set [brightness] effect to 0
wait until <touching [Rocket] ?>
repeat 10
  change [brightness] effect by 4
end` },
      { name: 'Rocket', from: 'Rocketship', x: 0, y: -130, size: 45, costume: 'rocketship-a', sounds: ['Space Noise', 'Win'], code: `
when green flag clicked
go to x: 0 y: -130
say []
switch costume to [rocketship-a]
start sound [Space Noise]
repeat until <touching [Moon] ?>
  change y by 2
  if <key [right arrow] pressed?> then
    change x by 5
  end
  if <key [left arrow] pressed?> then
    change x by -5
  end
  if <(y position) > 160> then
    set y to -130
  end
end
switch costume to [rocketship-e]
start sound [Win]
say [We have landed!]` }
    ],
    steps: [
      { title: 'Choose the stop', do: 'Put a repeat until on the rocket. The stop condition is touching Moon.', code: 'repeat until <touching [Moon] ?>\n  change y by 2\nend' },
      { title: 'Steer', do: 'Inside the loop, add two ifs for the left and right arrow. When the loop ends, the steering ends with it.' },
      { title: 'Try again after a miss', do: 'If the rocket gets above y 160, set it back to the bottom. The loop goes on, because the moon was not touched.' },
      { title: 'Land', do: 'Below the loop, switch to the costume without fire, play a sound and speak.' },
      { title: 'Let the moon shine', do: 'The moon waits for the rocket and then gets brighter in 10 small steps.' }
    ],
    play: [['is', 's("Rocket").y < -100', 'starts at the bottom'], ['key', 'right arrow', 0.5], ['is', 's("Rocket").x > 50', 'steers'], ['put', 'Rocket', 225, 158], ['wait', 0.3], ['is', 's("Rocket").y < -90', 'a miss starts again at the bottom'], ['put', 'Rocket', 60, -40], ['shot'], ['put', 'Rocket', 0, 60], ['wait', 4], ['put', 'Rocket', 0, 120], ['wait', 3], ['is', 's("Rocket").saying === "We have landed!" && s("Rocket").costume === "rocketship-e"', 'lands on the moon']]
  },
  tough: {
    title: 'Crab Climb', story: 'Clawdia the crab wants to see the sea from the top of the tower, three times. Up is hard work, down is a slide. But a storm cloud hangs over the tower, and its lightning strikes the upper part.', how: 'Hold the up arrow to climb and the down arrow to go back. When the cloud turns dark, get low! Climb to the top 3 times. Three zaps end the game.',
    backdrops: ['Beach Malibu', 'Party', 'Stars'], vars: { laps: 0, zaps: 0, storm: 0 }, show: ['laps', 'zaps'],
    sprites: [
      { name: 'Tower', from: 'Buildings', x: 0, y: -12, size: 95, costume: 'building-h' },
      { name: 'Lightning', x: 0, y: 40, size: 95, visible: false, code: `
when green flag clicked
forever
  if <(storm) = 2> then
    show
  else
    hide
  end
end

when backdrop switches to [Party]
stop [other scripts in sprite]
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
hide` },
      { name: 'Cloud', x: 0, y: 145, size: 110, sounds: ['Boom Cloud'], code: `
when green flag clicked
set [storm] to 0
set [brightness] effect to 0
show
forever
  wait (pick random 1.5 to 4.0) seconds
  set [storm] to 1
  repeat 12
    change [brightness] effect by -5
    wait 0.1 seconds
  end
  set [storm] to 2
  start sound [Boom Cloud]
  wait 0.5 seconds
  set [storm] to 0
  set [brightness] effect to 0
end

when backdrop switches to [Party]
stop [other scripts in sprite]
set [storm] to 0
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
set [storm] to 0` },
      { name: 'Crab', x: 0, y: -135, size: 45, sounds: ['Collect', 'Zoop', 'Slide Whistle', 'Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Beach Malibu]
set [laps] to 0
set [zaps] to 0
go to x: 0 y: -135
say [To the top!] for 1 seconds

when green flag clicked
wait 0.1 seconds
repeat until <(laps) = 3>
  repeat until <(y position) > 110>
    if <key [up arrow] pressed?> then
      change y by 3
      next costume
    end
    if <key [down arrow] pressed?> then
      change y by -5
    end
    if <(y position) < -135> then
      set y to -135
    end
    if <touching [Lightning] ?> then
      start sound [Zoop]
      change [zaps] by 1
      repeat until <(y position) < -130>
        change y by -10
        turn right 30 degrees
      end
      point in direction 90
      if <(zaps) = 3> then
        switch backdrop to [Stars]
        start sound [Lose]
        say [Too much storm for me. Click the flag.]
        stop [this script]
      end
    end
  end
  start sound [Collect]
  change [laps] by 1
  say (join [Laps: ] (laps)) for 0.5 seconds
  start sound [Slide Whistle]
  repeat until <(y position) < -130>
    change y by -7
  end
end
switch backdrop to [Party]
start sound [Win]
say [Three times! What a view!]` }
    ],
    steps: [
      { title: 'Climb to the top', do: 'Build a repeat until y position is greater than 110. Inside, the up arrow moves the crab by 3.', code: 'repeat until <(y position) > 110>\n  if <key [up arrow] pressed?> then\n    change y by 3\n  end\nend' },
      { title: 'Slide to the ground', do: 'Below that loop, count the lap. Then a second loop moves the crab down until y is below -130.' },
      { title: 'Do it three times', do: 'Put both loops into an outer repeat until laps = 3. Under it comes the win.' },
      { title: 'Make a storm clock', do: 'The cloud uses a variable called storm. It waits a random time, sets 1 and turns dark, sets 2 for the strike and then goes back to 0.' },
      { title: 'Strike', do: 'The lightning asks for ever if storm = 2. If so it shows, else it hides.' },
      { title: 'Fall when zapped', do: 'In the climbing loop, check for the lightning. Count a zap and use another repeat until to fall to the ground.', code: 'if <touching [Lightning] ?> then\n  change [zaps] by 1\n  repeat until <(y position) < -130>\n    change y by -10\n  end\nend' },
      { title: 'Add a way back', do: 'Let the down arrow move the crab down, so the player can escape. Three zaps end the game.' }
    ],
    hints: ['A loop inside a loop inside a loop is fine here. Read it aloud: three laps, each lap climbs and slides.', 'If one strike counts several zaps, check that the fall happens inside the same if, before the next check.', 'The lightning reaches down to about y -40. Below that the crab is safe.'],
    play: [['is', 'v("laps") === 0 && v("zaps") === 0 && s("Crab").y === -135', 'starts on the ground'], ['down', 'up arrow'], ['wait', 0.5], ['up', 'up arrow'], ['is', 's("Crab").y > -110 && s("Crab").y < -80', 'climbs while held'], ['put', 'Crab', 0, 20], ['shot'], ['key', 'down arrow', 0.3], ['is', 's("Crab").y < 0', 'climbs back down'], ['put', 'Crab', 0, 115], ['wait', 0.2], ['is', 'v("laps") === 1', 'counts a lap once'], ['wait', 3], ['is', 'v("laps") === 1 && s("Crab").y <= -130', 'slides to the ground'], ['set', 'storm', 2], ['put', 'Crab', 0, 40], ['wait', 1], ['is', 'v("zaps") >= 1 && s("Crab").y <= -130 && s("Crab").dir === 90', 'a zap sends it down'], ['set', 'laps', 2], ['put', 'Crab', 0, 115], ['wait', 3.5], ['is', 'backdrop() === "Party" && !s("Cloud").visible', 'three laps win'], ['flag'], ['wait', 0.2], ['is', 'v("laps") === 0 && v("zaps") === 0 && s("Cloud").visible', 'plays again'], ['set', 'zaps', 2], ['put', 'Crab', 0, 40], ['set', 'storm', 2], ['wait', 1.5], ['is', 'backdrop() === "Stars" && s("Crab").saying.startsWith("Too much")', 'three zaps lose']]
  },
  questions: [
    { l: 1, q: 'When does a repeat until loop end?', a: ['When its condition becomes true', 'When its condition becomes false', 'After exactly 10 rounds', 'When the player clicks it'], why: 'Until means: stop as soon as this is true.' },
    { l: 1, q: 'Which loop fits when you do not know how many rounds are needed?', a: ['repeat until', 'repeat 10', 'repeat 1', 'no loop'], why: 'It checks for the end by itself.' },
    { l: 1, q: 'Where do you put the blocks for the moment after the loop?', a: ['Below the loop', 'Inside the loop', 'Above the loop', 'In the condition'], why: 'The script goes on below when the loop is over.' },
    { l: 1, q: 'When does repeat until check its condition?', a: ['Before each round', 'Only at the start', 'Only at the end', 'Once every minute'], why: 'It looks first and then decides if one more round is needed.' },
    { l: 2, q: 'What is x at the end?', code: 'when green flag clicked\nset x to 0\nrepeat until <(x position) > 100>\n  change x by 30\nend', prove: ['s("Cat").x'], a: ['120', '90', '100', '130'], why: '30, 60, 90, 120. The first x above 100 is 120.' },
    { l: 2, q: 'How many times does the sprite move?', code: 'when green flag clicked\nset x to 50\nset [moves] to 0\nrepeat until <(x position) > 40>\n  change x by 10\n  change [moves] by 1\nend', prove: ['v("moves")'], a: ['0', '1', '4', '5'], why: 'x is already above 40, so the loop is over before the first round.' },
    { l: 2, q: 'Why does this loop never end?', code: 'set y to 0\nrepeat until <(y position) = 50>\n  change y by 20\nend', a: ['y jumps from 40 to 60', 'y must start at 50', 'change y is not allowed here', 'The number 20 is negative'], why: 'y is never exactly 50. Use > 50 in place of =.' },
    { l: 2, q: 'How often does the bell ring?', code: 'repeat until <touching [Door] ?>\n  move 5 steps\nend\nstart sound [Doorbell]', a: ['Once, at the door', 'After every 5 steps', 'Never', 'Until the door is gone'], why: 'The sound stands below the loop, so it plays one time on arrival.' },
    { l: 2, q: 'The bird should fly down to the ground. Which condition is right?', a: ['repeat until y position < -120', 'repeat until y position > -120', 'repeat until y position < 120', 'repeat until y position = 0'], why: 'High up, y is greater than -120. Near the ground it falls below -120, and that is the stop.' },
    { l: 3, q: 'What is n at the end?', code: 'when green flag clicked\nset [n] to 40\nset [rounds] to 0\nrepeat until <(n) < 5>\n  set [n] to ((n) / 2)\n  change [rounds] by 1\nend', prove: ['v("n")'], a: ['2.5', '5', '4', '0'], why: '40, 20, 10, 5, 2.5. 5 is not less than 5, so one more round is needed.' },
    { l: 3, q: 'How many stars does the sprite count?', code: 'when green flag clicked\nset [stars] to 0\nrepeat 3\n  set x to 0\n  repeat until <(x position) > 20>\n    change x by 10\n    change [stars] by 1\n  end\nend', prove: ['v("stars")'], a: ['9', '6', '3', '27'], why: 'x needs three moves to get above 20: 10, 20, 30. That happens in each of the 3 outer rounds.' },
    { l: 3, q: 'A player should steer only until the finish. Afterwards the keys must do nothing. Which design works without more blocks?', a: ['The key checks inside repeat until touching Finish', 'The key checks inside a forever loop', 'The key checks below repeat until touching Finish', 'Key hats and a wait until touching Finish'], why: 'When the loop ends, the checks inside it end as well. Key hats would go on working.' },
    { l: 3, q: 'What is x at the end?', code: 'when green flag clicked\nset x to 0\nrepeat until <(x position) > 50>\n  change x by 40\n  if <(x position) > 70> then\n    change x by -60\n  end\nend', prove: ['s("Cat").x'], a: ['60', '80', '40', '20'], why: 'x goes to 40, then 80 and back to 20, then 60. 60 is above 50 but not above 70, so the loop ends.' },
    { l: 3, q: 'The rocket shakes before the start, but it never flies. What is wrong?', code: 'when green flag clicked\nforever\n  change x by 2\n  change x by -2\nend\nrepeat until <touching [Moon] ?>\n  change y by 4\nend', a: ['The code below forever is never reached', 'repeat until needs a number of rounds', 'The moon is touched too early', 'change y must stand above change x'], why: 'forever has no end. Use repeat 20 for the shake, and the flight can begin.' }
  ]
}
