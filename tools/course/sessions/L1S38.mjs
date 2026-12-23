export default {
  id: 'L1S38', title: 'Patrolling enemies', concept: 'Patrol by limits, and an enemy that notices you',
  goals: ['I can make a sprite patrol between two limits.', 'I can give two enemies different ranges and speeds.', 'I can make an enemy notice the player by distance.'],
  hook: 'A night guard walks to the end of the hall, turns around and walks back. If you watch long enough, you know when to run. That is why games with guards are so exciting.',
  explain: [
    "A **patrol** is a walk between two limits. The sprite moves all the time. If x is greater than the right limit, it points left. If x is less than the left limit, it points right.",
    "Point in a **fixed** direction at each limit, 90 or -90. If you turn by 180 degrees, the sprite may still be past the limit in the next round, turn again and tremble on the spot.",
    "A patrol follows a **pattern** and is fair because players can learn it. Two patrols with different speeds make new gaps each time, because they do not come back to the start at the same moment.",
    "A **watcher** does not need a touch. It measures the **distance to** the player. Close and seen is an alarm, far away is safe. A short warning before the alarm gives the player time to react."
  ],
  why: 'An enemy that only stands there is a wall. An enemy that walks and looks makes you plan, wait and dare.',
  blocks: ['() > ()', '() < ()', 'point in direction ()', 'distance to ()', 'if <> then', 'move () steps', 'x position'],
  examples: [
    { title: 'Between two trees', code: 'when green flag clicked\nset rotation style [left-right]\npoint in direction 90\nforever\n  move 2 steps\n  if <(x position) > 80> then\n    point in direction -90\n  end\n  if <(x position) < -40> then\n    point in direction 90\n  end\nend', note: 'The range goes from -40 to 80, so it is 120 wide.' },
    { title: 'Up and down', code: 'when green flag clicked\nset [step] to 3\nforever\n  change y by (step)\n  if <(y position) > 100> then\n    set [step] to -3\n  end\n  if <(y position) < -100> then\n    set [step] to 3\n  end\nend', note: 'A variable can remember the way as well as a direction can.' },
    { title: 'Who is there?', code: 'when green flag clicked\nforever\n  if <(distance to [Player]) < 90> then\n    say [I heard something!]\n  else\n    say []\n  end\nend', note: 'No touch needed. Being near is enough.' }
  ],
  vocab: ['Patrol: to walk the same way again and again to guard it.', 'Range: how far a sprite walks or sees.', 'Limit: the place where a patrol turns around.', 'Alarm: the signal that somebody was noticed.'],
  teach: ['Walk a patrol in the room between two chairs. Let the child say turn at the right moments and name the two limits.', 'Compare turn 180 with point in direction 90 at a limit. Put the sprite far outside its range and watch both versions.', 'Time two patrols with a clock. Look for the moment when both are far away and mark it as the gap.', 'Draw a circle around the watcher on paper. Move a coin in and out of it and say safe or seen.'],
  watch: ['The sprite trembles at the limit because it turns by 180 in every round. Use fixed directions.', 'The two signs are swapped, so the sprite runs away to the edge. At the right limit the check is greater than.', 'The enemy starts outside its own range or right next to the player. Set its place under the flag.'],
  ask: ['What does a patrol do at its right limit? It points left, to -90.', 'Why should a patrol have a pattern? So the player can learn it and plan.', 'What is the difference between a patrol and a watcher? One walks and must touch you, the other notices you from far away.'],
  support: 'Mark the two limits on the stage with two small sprites, such as two trees. The child reads their x positions and types them into the two ifs.',
  stretch: 'Let one guard run: if the player is on the same height, it moves twice as fast until the next limit.',
  homework: 'Draw a map of your home with two patrols, for example a cat and a robot cleaner. Mark their limits and find a safe way to the kitchen.',
  easy: {
    title: 'Guard Dog', story: 'Rex guards the hen house. He walks along the fence, sniffs at both ends and goes back. The hen has her own little walk.', how: 'Watch the two patrols. Click Rex to make him bark.',
    backdrops: ['Farm'],
    sprites: [
      { name: 'Hen', x: 60, y: -20, size: 45, rot: 'left-right', give: 'when green flag clicked\ngo to x: 60 y: -20\npoint in direction 90', code: `
when green flag clicked
forever
  move 1 steps
  if <(x position) > 130> then
    point in direction -90
  end
  if <(x position) < 40> then
    point in direction 90
  end
end` },
      { name: 'Rex', from: 'Dog1', x: -60, y: -110, size: 70, rot: 'left-right', sounds: ['dog1'], code: `
when green flag clicked
go to x: -60 y: -110
point in direction 90
forever
  move 4 steps
  next costume
  wait 0.05 seconds
  if <(x position) > 180> then
    point in direction -90
    say [Sniff...] for 1 seconds
  end
  if <(x position) < -100> then
    point in direction 90
    say [All quiet.] for 1 seconds
  end
end

when this sprite clicked
start sound [dog1]` }
    ],
    steps: [
      { title: 'Walk', do: 'Rex points to the right and moves 4 steps in a forever loop, with the next costume and a short wait.' },
      { title: 'Turn at the right limit', do: 'If x position is greater than 180, point in direction -90.', code: 'if <(x position) > 180> then\n  point in direction -90\nend' },
      { title: 'Turn at the left limit', do: 'If x position is less than -100, point in direction 90. Now he patrols.' },
      { title: 'Sniff', do: 'At each limit let him say something for 1 second. The whole script waits, so he stands still.' },
      { title: 'Give the hen a range', do: 'The hen uses the same code with other numbers: limits 40 and 130, and only 1 step.' }
    ],
    play: [['is', 's("Rex").x < 0 && s("Rex").dir === 90', 'starts to the right'], ['wait', 1.2], ['shot'], ['wait', 5], ['is', 's("Rex").x <= 186 && s("Rex").dir === -90', 'turned at the right limit'], ['wait', 20], ['is', 's("Rex").x <= 186 && s("Rex").x >= -106', 'stays in his range'], ['is', 's("Hen").x <= 132 && s("Hen").x >= 38', 'the hen stays in hers'], ['put', 'Rex', -100, -110], ['wait', 0.4], ['is', 's("Rex").dir === 90', 'turns at the left limit']]
  },
  tough: {
    title: 'Ninja Sneak', story: 'Shadow the panther is a ninja. A secret recipe is hidden in the big fortune cookie across the woods. Slip past the snake and the hedgehog, and mind the owl: when she is awake, she notices everyone who runs near her.', how: 'Arrow keys to move. Hold S to sneak: slow, but the owl hears you only from very near. Do not let the alarm reach 100.',
    backdrops: ['Woods', 'Party', 'Stars'], vars: { alarm: 0, noise: 120, awake: 0 }, show: ['alarm'],
    sprites: [
      { name: 'Cookie', from: 'Fortune Cookie', x: 195, y: 95, size: 75, sounds: ['Win'], code: `
when green flag clicked
switch backdrop to [Woods]
show
wait until <touching [Shadow] ?>
switch backdrop to [Party]
start sound [Win]

when backdrop switches to [Stars]
hide` },
      { name: 'Owl', x: 60, y: 80, size: 90, sounds: ['Owl', 'Suspense'], code: `
when green flag clicked
set [awake] to 0
show
forever
  set [awake] to 0
  set [brightness] effect to -40
  say [Zzz]
  wait (pick random 2.0 to 4.0) seconds
  say [Hm?]
  set [brightness] effect to 0
  wait 0.8 seconds
  start sound [Owl]
  set [awake] to 1
  say [Who is there?]
  wait (pick random 2.0 to 3.0) seconds
end

when green flag clicked
set [alarm] to 0
forever
  if <(awake) = 1> then
    if <(distance to [Shadow]) < (noise)> then
      change [alarm] by 5
    end
  end
  wait 0.1 seconds
end

when backdrop switches to [Party]
stop [other scripts in sprite]
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
say [Caught you!]` },
      { name: 'Snake', x: -20, y: -60, size: 45, rot: 'left-right', code: `
when green flag clicked
go to x: -20 y: -60
point in direction 90
show
forever
  move 3 steps
  if <(x position) > 60> then
    point in direction -90
  end
  if <(x position) < -140> then
    point in direction 90
  end
end

when backdrop switches to [Party]
hide

when backdrop switches to [Stars]
hide` },
      { name: 'Hedgehog', x: 130, y: -100, size: 50, vars: { step: 2 }, code: `
when green flag clicked
go to x: 130 y: -100
set [step] to 2
show
forever
  change y by (step)
  if <(y position) > 20> then
    set [step] to -2
  end
  if <(y position) < -140> then
    set [step] to 2
  end
end

when backdrop switches to [Party]
hide

when backdrop switches to [Stars]
hide` },
      { name: 'Shadow', from: 'Panther', x: -205, y: -140, size: 30, rot: 'left-right', sounds: ['Oops', 'Lose'], code: `
when green flag clicked
go to x: -205 y: -140
point in direction 90
say []
set size to 30 %
set [brightness] effect to 35
forever
  set [noise] to 120
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by 2
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by -2
  end
  if <key [up arrow] pressed?> then
    change y by 2
  end
  if <key [down arrow] pressed?> then
    change y by -2
  end
  if <key [s] pressed?> then
    set [noise] to 50
    wait 0.05 seconds
  end
end

when green flag clicked
forever
  wait until <touching [Snake] ?>
  start sound [Oops]
  change [alarm] by 25
  go to x: -205 y: -140
  wait until <not <touching [Snake] ?>>
end

when green flag clicked
forever
  wait until <touching [Hedgehog] ?>
  start sound [Oops]
  change [alarm] by 25
  go to x: -205 y: -140
  wait until <not <touching [Hedgehog] ?>>
end

when green flag clicked
wait 0.1 seconds
wait until <(alarm) > 99>
switch backdrop to [Stars]
start sound [Lose]
stop [other scripts in sprite]
say [Next time I will be quieter. Click the flag.]

when backdrop switches to [Party]
stop [other scripts in sprite]
go to x: 0 y: -70
set size to 60 %
say [The secret is cinnamon!]` }
    ],
    steps: [
      { title: 'Move and sneak', do: 'Four key checks move the panther by 2. While S is held, set noise to 50 and add a short wait, which makes him slower. Else noise is 120.' },
      { title: 'Snake patrol', do: 'The snake walks between x -140 and 60. Use fixed directions at both limits.', code: 'if <(x position) > 60> then\n  point in direction -90\nend' },
      { title: 'Hedgehog patrol', do: 'The hedgehog goes up and down between y -140 and 20. It keeps its way in a variable called step, which is 2 or -2.' },
      { title: 'Bump into a patrol', do: 'The panther loses his way: 25 more alarm and back to the start. Wait until the touch is over before you check again.' },
      { title: 'Owl asleep, owl awake', do: 'She sleeps for a random time, says Hm? as a warning and then sets awake to 1 for two or three seconds.' },
      { title: 'Notice the panther', do: 'If the owl is awake, compare the distance to the panther with noise. If he is nearer than that, the alarm rises.', code: 'if <(awake) = 1> then\n  if <(distance to [Shadow]) < (noise)> then\n    change [alarm] by 5\n  end\nend' },
      { title: 'Two endings', do: 'The cookie waits for the panther and shows the party. An alarm above 99 leads to the other backdrop.' }
    ],
    hints: ['Patrol trembles at the limit? Use point in direction, not turn 180.', 'The alarm must rise slowly. Without the wait of 0.1, it is full in a moment.', 'noise is a distance. Loud steps are heard from 120 away, quiet ones only from 50.'],
    play: [['is', 'v("alarm") === 0 && s("Shadow").x === -205', 'starts quiet'], ['wait', 12], ['is', 'v("alarm") === 0', 'the start is safe'], ['is', 's("Snake").x <= 64 && s("Snake").x >= -144 && s("Hedgehog").y <= 23 && s("Hedgehog").y >= -143', 'patrols keep their limits'], ['down', 'right arrow'], ['wait', 0.5], ['up', 'right arrow'], ['is', 's("Shadow").x > -182', 'moves'], ['put', 'Shadow', -205, -140], ['down', 's'], ['down', 'right arrow'], ['wait', 0.5], ['is', 's("Shadow").x < -185 && v("noise") === 50', 'sneaking is slower and quieter'], ['up', 's'], ['up', 'right arrow'], ['wait', 0.1], ['put', 'Shadow', -30, 60], ['shot'], ['wait', 8], ['is', 'v("alarm") > 0', 'the owl notices a loud panther'], ['flag'], ['put', 'Snake', 0, -60], ['put', 'Shadow', 0, -60], ['wait', 0.3], ['is', 'v("alarm") === 25 && s("Shadow").x === -205', 'one bump, 25 alarm'], ['put', 'Shadow', 195, 95], ['wait', 0.3], ['is', 'backdrop() === "Party" && !s("Snake").visible && !s("Owl").visible', 'reaches the cookie'], ['flag'], ['is', 'v("alarm") === 0 && backdrop() === "Woods" && s("Snake").visible', 'plays again'], ['wait', 0.2], ['set', 'alarm', 100], ['wait', 0.2], ['is', 'backdrop() === "Stars" && s("Shadow").saying.startsWith("Next time")', 'full alarm loses']]
  },
  questions: [
    { l: 1, q: 'What is a patrol?', a: ['Walking the same way back and forth', 'Standing still for the whole game', 'Moving to a random place each time', 'Following the player everywhere'], why: 'A patrol guards a path between two limits.' },
    { l: 1, q: 'What should a patrol do at its right limit?', a: ['Point to the left', 'Point to the right', 'Go to the middle', 'Move twice as fast'], why: 'It has to turn back into its range.' },
    { l: 1, q: 'How can an enemy notice a player without touching it?', a: ['By measuring the distance', 'By changing its costume', 'By playing a sound', 'By hiding for a moment'], why: 'distance to tells how near the player is.' },
    { l: 1, q: 'Why can a player get past a fair patrol?', a: ['It follows a pattern you can learn', 'It is always asleep at the start', 'It cannot be touched by players', 'It moves only when you stand still'], why: 'If you watch it for a while, you know when the way is free.' },
    { l: 2, q: 'How wide is the range of this patrol, about?', code: 'forever\n  move 2 steps\n  if <(x position) > 120> then\n    point in direction -90\n  end\n  if <(x position) < -30> then\n    point in direction 90\n  end\nend', a: ['150 steps', '120 steps', '90 steps', '240 steps'], why: 'From -30 to 120 there are 150 steps.' },
    { l: 2, q: 'In which direction does the sprite point at the end?', code: 'when green flag clicked\ngo to x: 0 y: 0\npoint in direction 90\nrepeat 12\n  move 10 steps\n  if <(x position) > 65> then\n    point in direction -90\n  end\n  if <(x position) < -65> then\n    point in direction 90\n  end\nend', prove: ['s("Cat").dir'], a: ['-90', '90', '0', '180'], why: 'It turns at 70 after 7 moves. Five moves back bring it to 20, so it still points left.' },
    { l: 2, q: 'This bat flies off to the right and never comes back. What is the bug?', code: 'when green flag clicked\npoint in direction 90\nforever\n  move 3 steps\n  if <(x position) < 100> then\n    point in direction 90\n  end\n  if <(x position) < -100> then\n    point in direction 90\n  end\nend', a: ['There is no turn to the left', 'The steps are too large', 'The start direction is wrong', 'The two ifs need a wait'], why: 'The first if should ask if x is greater than 100 and point to -90.' },
    { l: 2, q: 'Guard A needs 4 seconds for a round, guard B needs 6. Both start together. When are they together at the start again?', a: ['After 12 seconds', 'After 10 seconds', 'After 24 seconds', 'After 6 seconds'], why: 'A is back at 4, 8, 12 and B at 6, 12. Both share 12.' },
    { l: 2, q: 'The owl sees up to 80 steps. The player stands 80 steps away. What does the owl do?', code: 'if <(distance to [Player]) < 80> then\n  say [I see you]\nelse\n  say [Nobody here]\nend', a: ['It says Nobody here', 'It says I see you', 'It says both, one by one', 'It says nothing at all'], why: '80 is not less than 80, so the else part runs.' },
    { l: 3, q: 'The guard stands at x 100 and trembles. Why?', code: 'forever\n  move 2 steps\n  if <(x position) > 60> then\n    turn right 180 degrees\n  end\nend', a: ['It turns around in every round', 'It moves too slowly to turn', 'It needs a second forever loop', 'It is hidden behind the edge'], why: 'At 100 it stays past the limit for many rounds and turns back each time. A fixed direction fixes this.' },
    { l: 3, q: 'What is y at the end?', code: 'when green flag clicked\nset y to 0\nset [step] to 10\nrepeat 9\n  change y by (step)\n  if <(y position) > 35> then\n    set [step] to -10\n  end\n  if <(y position) < 5> then\n    set [step] to 10\n  end\nend', prove: ['s("Cat").y'], a: ['10', '90', '0', '40'], why: '10, 20, 30, 40, then down 30, 20, 10, 0, and up again to 10.' },
    { l: 3, q: 'A sneaking player should be noticed only from very near. Which design is the simplest?', a: ['A variable for the noise that the owl compares', 'A second owl that sleeps all the time', 'A smaller costume for the owl', 'A forever loop that hides the player'], why: 'The player sets noise to a small or large number, and the same check works for both.' },
    { l: 3, q: 'The alarm goes from 0 to 100 at once when the owl looks. What is the best fix?', code: 'forever\n  if <(distance to [Cat Burglar]) < 100> then\n    change [alarm] by 5\n  end\nend', a: ['Add a wait of 0.1 in the loop', 'Change the alarm by 50', 'Check for a distance of 200', 'Set the alarm to 100 at the start'], why: 'The loop runs many times a second. With the wait, the alarm needs about 2 seconds.' },
    { l: 3, q: 'You want a level that is hard but fair. Which plan is best?', a: ['Two patrols with other speeds and a safe spot', 'A patrol that covers the start as well', 'Enemies that jump to random places', 'A patrol so fast that no gap is left'], why: 'Patterns can be learned, and a safe spot gives time to watch them.' }
  ]
}
