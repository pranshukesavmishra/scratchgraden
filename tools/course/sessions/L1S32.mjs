export default {
  id: 'L1S32', title: 'Score and targets', concept: 'Goals, comparing with a target, levels by score',
  goals: ['I can give a game a target and check when it is reached.', 'I can keep the target in a variable so that it can grow.', 'I can make a game harder at each new level.'],
  hook: 'Jump rope 5 times. Done? Now try 10. The rope did not change, only the goal did, and that is enough to make you try again.',
  explain: [
    "A **target** is the number you want to reach. The game compares **score** and **target** again and again. When they are equal, something good happens: a cheer, a new level or the end.",
    "A number typed into the block never changes. A target in a **variable** can grow. After 5 it becomes 10, then 15, and the same check works for every level.",
    "A **level** is a set of numbers. When the target is reached, raise the level, the target and the speed together. Do it all in one script, so the numbers always fit.",
    "**=** is true only for exactly the same number. If your score can jump over the target, for example in steps of 3, ask for **not less than** the target."
  ],
  why: 'A score alone just goes up. A target gives it meaning: only three to go! Levels keep a game interesting when the player gets better.',
  blocks: ['() = ()', '() > ()', 'wait until <>', 'set () to ()', 'change () by ()', 'join () ()', 'repeat until <>'],
  examples: [
    { title: 'Reach the goal once', code: 'when green flag clicked\nset [steps] to 0\nset [target] to 20\nwait until <(steps) = (target)>\nsay [Goal reached!] for 2 seconds', note: 'The script sleeps until both numbers match.' },
    { title: 'The goal grows', code: 'when green flag clicked\nset [target] to 5\nforever\n  wait until <(score) = (target)>\n  change [target] by 5\n  start sound [Win]\nend', note: 'After each goal the next one is 5 higher, so the sound plays once per goal.' },
    { title: 'How many are left?', code: 'when [h] key pressed\nsay (join ((target) - (score)) [ to go!]) for 1 seconds', note: 'The target minus the score shows the rest of the way.' }
  ],
  vocab: ['Target: the number you need to reach.', 'Level: a part of the game with its own speed or rules.', 'Equal (=): both sides have the same value.'],
  teach: ['Play a quick clapping game with a target of 6 and then 9. Ask what stayed the same and what changed.', 'Show a check with a typed 10 and then one with a variable. Ask which one can be used for level 2.', 'Fill in a small table together: level, target, speed. Let the child choose the numbers for level 3 and 4.', 'Let the score go up in steps of 3 with a target of 10. Watch the check with = fail and fix it.'],
  watch: ['The target is not raised after it is reached, so the level goes up many times in a second.', 'Speed is never reset at the flag, so the second game starts at full speed.', 'The check with = is jumped over, because the points come in bigger steps.'],
  ask: ['Why put the target in a variable? So it can change during the game.', 'What must change at a new level? The level number, the target and something that makes it harder.', 'Score 12, target 15: what should the player see? 3 to go.'],
  support: 'Print the table with level, target and speed already filled in. The child only turns one row at a time into change blocks.',
  stretch: 'Add a hidden level: if the player loses no life before level 3, the speed drops for five seconds as a present.',
  homework: 'Set yourself a target for tomorrow, such as 20 pages or 15 ball bounces. Write down how you will count and what your next target will be.',
  easy: {
    title: 'Fill the Jar', story: 'Grandma needs 10 strawberries for her jam. Slide the jar under the falling berries.', how: 'Hold left and right to move the jar. Catch 10 strawberries.',
    backdrops: ['Hay Field', 'Hearts'], vars: { berries: 0, target: 10 }, show: ['berries', 'target'],
    sprites: [
      { name: 'Jar', x: 0, y: -130, size: 170, costume: 'jar-a', sounds: ['Win'], give: 'when green flag clicked\nswitch backdrop to [Hay Field]\ngo to x: 0 y: -130', code: `
when green flag clicked
set [berries] to 0
set [target] to 10
set size to 170 %
say []
repeat until <(berries) = (target)>
  if <key [right arrow] pressed?> then
    change x by 8
  end
  if <key [left arrow] pressed?> then
    change x by -8
  end
end
switch backdrop to [Hearts]
start sound [Win]
go to x: 0 y: -40
set size to 350 %
say [The jam jar is full!]` },
      { name: 'Berry', from: 'Strawberry', x: 60, y: 160, size: 45, costume: 'strawberry-a', sounds: ['Pop'], code: `
when green flag clicked
show
forever
  go to x: (pick random -200 to 200) y: 160
  repeat until <(y position) < -160>
    change y by -6
    if <touching [Jar] ?> then
      start sound [Pop]
      change [berries] by 1
      set y to -170
    end
  end
end

when backdrop switches to [Hearts]
hide` }
    ],
    steps: [
      { title: 'Set the goal', do: 'Make two variables, berries and target. At the flag, set berries to 0 and target to 10.' },
      { title: 'Move until the goal', do: 'The jar moves inside repeat until berries = target. When the goal is reached, the loop ends by itself.', code: 'repeat until <(berries) = (target)>\nend' },
      { title: 'Drop the berry', do: 'The berry starts at a random x at the top and falls until it is below y -160. Then it starts again.' },
      { title: 'Count a catch', do: 'If the falling berry touches the jar, add 1 and set y to -170, so this fall is over.' },
      { title: 'Celebrate', do: 'Below the jar loop, switch the backdrop and show the jar big in the middle.' }
    ],
    play: [['is', 'v("berries") === 0 && v("target") === 10', 'starts empty'], ['key', 'right arrow', 0.5], ['is', 's("Jar").x > 80', 'jar slides'], ['put', 'Jar', 0, -130], ['put', 'Berry', 0, -70], ['wait', 0.4], ['is', 'v("berries") === 1', 'one berry counts once'], ['put', 'Berry', 60, 60], ['shot'], ['set', 'berries', 9], ['put', 'Berry', 0, -70], ['wait', 0.5], ['is', 'v("berries") === 10 && backdrop() === "Hearts" && !s("Berry").visible', 'full at ten'], ['flag'], ['is', 'v("berries") === 0 && backdrop() === "Hay Field" && s("Berry").visible', 'plays again']]
  },
  tough: {
    title: 'Level Up Runner', story: 'Robo jogs through the night city, and rocks roll down the street. Every 5 rocks bring a new level, a higher target and faster rocks. Reach 20 to win the gold star.', how: 'Press space to jump. Each rock that passes gives 1 point. You have 3 lives.',
    backdrops: ['Night City With Street', 'Concert', 'Night City'], vars: { score: 0, target: 5, level: 1, lives: 3, speed: 6 }, show: ['score', 'target', 'level', 'lives'],
    stage: { code: `
when green flag clicked
switch backdrop to [Night City With Street]
set [score] to 0
set [target] to 5
set [level] to 1
set [lives] to 3
set [speed] to 6

when green flag clicked
wait 0.1 seconds
repeat until <(level) = 5>
  wait until <(score) = (target)>
  change [level] by 1
  change [target] by 5
  change [speed] by 2
  start sound [Win]
end
switch backdrop to [Concert]`, sounds: ['Win'] },
    sprites: [
      { name: 'Rock', from: 'Rocks', x: 230, y: -128, size: 42, sounds: ['Collect'], code: `
when green flag clicked
show
go to x: 260 y: -128
wait 1 seconds
forever
  go to x: 260 y: -128
  wait (pick random 0.2 to 1.0) seconds
  repeat until <(x position) < -225>
    change x by (0 - (speed))
  end
  start sound [Collect]
  change [score] by 1
end

when backdrop switches to [Concert]
stop [other scripts in sprite]
hide

when backdrop switches to [Night City]
stop [other scripts in sprite]
hide` },
      { name: 'Robo', from: 'Pico Walking', x: -130, y: -95, size: 60, sounds: ['Boing', 'Oops', 'Lose'], code: `
when green flag clicked
go to x: -130 y: -95
set [ghost] effect to 0
say []
forever
  next costume
  wait 0.08 seconds
end

when [space] key pressed
start sound [Boing]
repeat 12
  change y by 10
end
wait 0.15 seconds
repeat 12
  change y by -10
end

when green flag clicked
wait 0.2 seconds
repeat until <(lives) = 0>
  wait until <touching [Rock] ?>
  start sound [Oops]
  change [lives] by -1
  set [ghost] effect to 50
  wait until <not <touching [Rock] ?>>
  set [ghost] effect to 0
end
switch backdrop to [Night City]
start sound [Lose]
say (join [Out of lives at level ] (level))

when backdrop switches to [Concert]
stop [other scripts in sprite]
go to x: -60 y: -60
set [ghost] effect to 0
say [Twenty! What a run!]` },
      { name: 'Coach', from: 'Owl', x: 185, y: 60, size: 85, code: `
when green flag clicked
show
forever
  say (join [Goal: ] (target))
  if <(score) = ((target) - 1)> then
    say [One more!]
  end
  wait 0.1 seconds
end

when backdrop switches to [Concert]
stop [other scripts in sprite]
say []
hide

when backdrop switches to [Night City]
stop [other scripts in sprite]
say []` },
      { name: 'Gold Star', from: 'Star', x: 70, y: 0, size: 100, visible: false, sounds: ['Triumph'], code: `
when green flag clicked
hide

when backdrop switches to [Concert]
go to x: 70 y: -20
set size to 20 %
show
start sound [Triumph]
repeat 24
  change size by 10
  turn right 15 degrees
end` }
    ],
    steps: [
      { title: 'Set up the numbers', do: 'You need score, target, level, lives and speed. The stage sets all five when the flag is clicked.' },
      { title: 'Roll the rock', do: 'The rock moves left by speed until it has left the street. Then it gives 1 point and starts again.', code: 'repeat until <(x position) < -225>\n  change x by (0 - (speed))\nend' },
      { title: 'Jump', do: 'When space is pressed, Robo goes up in 12 small moves, hangs for a moment and comes down in 12 moves.' },
      { title: 'Lose a life', do: 'Robo waits until he touches the rock, loses one life, looks pale and waits until the rock is gone.' },
      { title: 'Level up', do: 'On the stage, wait until score = target. Then raise the level by 1, the target by 5 and the speed by 2.', code: 'wait until <(score) = (target)>\nchange [level] by 1\nchange [target] by 5\nchange [speed] by 2' },
      { title: 'Make two endings', do: 'At level 5 the backdrop changes to the concert. With no lives left it changes to the dark city. The other sprites react to these backdrops.' },
      { title: 'Add a coach', do: 'The owl shows the goal at all times and says One more! when the score is one below the target.' }
    ],
    hints: ['If several levels go by at once, the target is not raised, so score = target stays true.', 'Does the second game start too fast? Speed and target have to be reset, not only the score.', 'Raise the speed by a small number. Test level 4 first by setting score, target and speed by hand.'],
    play: [['is', 'v("score") === 0 && v("target") === 5 && v("level") === 1 && v("speed") === 6 && v("lives") === 3', 'all five reset'], ['key', 'space'], ['wait', 0.3], ['is', 's("Robo").y > 0', 'jumps'], ['wait', 1], ['is', 's("Robo").y === -95', 'lands'], ['put', 'Robo', -130, 60], ['wait', 4], ['is', 'v("score") >= 1', 'a passed rock counts'], ['set', 'score', 4], ['put', 'Rock', -210, -128], ['wait', 0.4], ['is', 'v("level") === 2 && v("target") === 10 && v("speed") === 8', 'one level, not more'], ['put', 'Robo', -130, -95], ['put', 'Rock', 20, -128], ['shot'], ['wait', 1], ['is', 'v("lives") === 2', 'one rock costs one life'], ['put', 'Robo', -130, 60], ['wait', 1], ['set', 'score', 14], ['set', 'target', 15], ['set', 'level', 3], ['wait', 5], ['is', 'v("level") === 4 && v("target") === 20', 'level 4'], ['set', 'score', 19], ['wait', 5], ['is', 'backdrop() === "Concert" && s("Gold Star").visible && !s("Rock").visible', 'wins at 20'], ['flag'], ['is', 'v("speed") === 6 && v("target") === 5 && !s("Gold Star").visible && backdrop() === "Night City With Street"', 'plays again'], ['wait', 0.5], ['set', 'lives', 1], ['wait', 4], ['is', 'v("lives") === 0 && backdrop() === "Night City" && !s("Rock").visible', 'loses at 0 lives']]
  },
  questions: [
    { l: 1, q: 'What is a target in a game?', a: ['A number you try to reach', 'A number that never matters', 'The name of the player', 'The first level'], why: 'The game compares your score with it.' },
    { l: 1, q: 'When is score = target true?', a: ['When both have the same value', 'When the score is higher', 'When the target is higher', 'When both are visible'], why: 'Equal means exactly the same.' },
    { l: 1, q: 'Why keep the target in a variable?', a: ['So that it can grow in the game', 'So that nobody can see it', 'So that the score stays at 0', 'So that the game runs faster'], why: 'A typed number is always the same. A variable can be changed.' },
    { l: 1, q: 'What usually changes when a new level starts?', a: ['The game gets harder', 'The project gets deleted', 'The player gets a new name', 'The sound is turned off'], why: 'More speed, a higher target or a new danger keep it interesting.' },
    { l: 2, q: 'What is target at the end?', code: 'when green flag clicked\nset [score] to 0\nset [target] to 3\nrepeat 7\n  change [score] by 1\n  if <(score) = (target)> then\n    change [target] by 3\n  end\nend', prove: ['v("target")'], a: ['9', '6', '3', '24'], why: 'The target is reached at 3 and at 6. It grows to 6 and then to 9.' },
    { l: 2, q: 'The score goes up by 4 each time. Which target will the check with = miss?', a: ['10', '12', '8', '20'], why: 'The score is 4, 8, 12, 16, 20. It never equals 10.' },
    { l: 2, q: 'score is 13 and target is 20. What does the sprite say?', code: 'when green flag clicked\nset [score] to 13\nset [target] to 20\nsay (join ((target) - (score)) [ to go])', prove: ['s("Cat").saying'], a: ['7 to go', '33 to go', '-7 to go', '13 to go'], why: '20 minus 13 is 7.' },
    { l: 2, q: 'What happens when the score reaches 5?', code: 'forever\n  if <(score) = 5> then\n    change [level] by 1\n  end\nend', a: ['The level shoots up while the score is 5', 'The level goes up by exactly one', 'The level goes back to 1', 'The level is not changed at all'], why: 'The score stays 5 for a while, and the loop says yes each time.' },
    { l: 2, q: 'speed starts at 4 and grows by 1.5 at each new level. How fast is level 3?', a: ['7', '5.5', '8.5', '4.5'], why: 'From level 1 to 3 there are two steps: 4 plus 1.5 plus 1.5 is 7.' },
    { l: 3, q: 'What is level at the end?', code: 'when green flag clicked\nset [score] to 0\nset [target] to 10\nset [level] to 1\nrepeat 8\n  change [score] by 4\n  if <(score) > ((target) - 1)> then\n    change [level] by 1\n    change [target] by 10\n  end\nend', prove: ['v("level")'], a: ['4', '1', '3', '9'], why: 'The score passes 10 at 12, reaches 20 at 20 and passes 30 at 32. That makes three level ups.' },
    { l: 3, q: 'The second game starts much too fast. Which line is missing?', code: 'when green flag clicked\nset [score] to 0\nset [level] to 1\nset [target] to 5', a: ['set speed to its first value', 'change speed by the level', 'set score to the target', 'change target by 5'], why: 'Every number that changes in the game must be reset, and speed was forgotten.' },
    { l: 3, q: 'The target doubles at each level and starts at 5. What is the target of level 4?', a: ['40', '20', '35', '80'], why: '5, 10, 20, 40. That is the fourth number.' },
    { l: 3, q: 'You collect gems worth 1, 3 and 5. When should the door open for a target of 12?', a: ['When the score is not less than 12', 'When the score is exactly 12', 'When the score is less than 12', 'When the target is not 12'], why: 'The score may jump from 11 to 14. Not less than 12 is true for 12 and for more.' },
    { l: 3, q: 'What is the score when the loop ends?', code: 'when green flag clicked\nset [score] to 1\nset [target] to 20\nrepeat until <(score) > (target)>\n  change [score] by (score)\nend', prove: ['v("score")'], a: ['32', '20', '21', '16'], why: 'Adding the score to itself doubles it: 1, 2, 4, 8, 16, 32. 32 is the first number above 20.' }
  ]
}
