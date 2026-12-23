export default {
  id: 'L2S21', title: 'Clone waves', concept: 'Groups of clones, a count of what is left, and the next wave',
  goals: ['I can create a whole wave of clones at once.', 'I can use a variable that tells me how many are left.', 'I can start the next wave when the last clone is gone.'],
  hook: 'Waves in the sea come in groups with a calm moment between them. Why do games send enemies the same way, and not one by one for ever?',
  explain: [
    "A **wave** is a group of clones made by a repeat loop. Set the variable **left** to the size of the wave first, then create that many clones.",
    "Every clone that leaves the game does **change left by -1** just before it is deleted. So left always tells how many are still there.",
    "**wait until left = 0** holds the wave script until the stage is empty. After that the loop goes round again and builds the next wave.",
    "To move a whole wave together, do not let each clone decide. Keep one shared variable, such as **shift**. Every clone goes to its own home place plus the shift."
  ],
  why: 'Waves give a game rhythm: a rush, a short rest, and then a harder rush.',
  blocks: ['repeat ()', 'create clone of ()', 'wait until <>', 'change () by ()', 'when I start as a clone', 'delete this clone'],
  examples: [
    { title: 'Three waves', code: 'when green flag clicked\nset [wave] to 0\nrepeat 3\n  change [wave] by 1\n  set [left] to 4\n  repeat 4\n    create clone of [myself]\n  end\n  wait until <(left) = 0>\nend\nsay [All waves done!] for 2 seconds', note: 'The outer loop counts waves. The inner loop makes the clones.' },
    { title: 'Leaving the wave', code: 'when this sprite clicked\nchange [left] by -1\ndelete this clone', note: 'First count, then delete. In the other order the count never happens.' },
    { title: 'March together', code: 'when I start as a clone\nshow\nforever\n  set x to ((home) + (shift))\nend', note: 'home belongs to one clone. shift is shared by all, so they keep their distances.' }
  ],
  vocab: ['Wave: a group that comes together.', 'Left: how many are still in the game.', 'Home: the place of a clone inside the group.', 'Shift: how far the whole group has moved.'],
  teach: ['Let five children stand up as a wave. Each sits down when tapped and the class counts down what is left. At zero the next five stand up.', 'Build one wave with a repeat loop. Show left on the stage.', 'Remove change left by -1 and find out why the next wave never comes.', 'Lay out coins in rows on graph paper. Move the whole sheet: every coin moves by the same shift.', 'Write the home place of row 2, column 3 as a sum, then turn it into blocks.'],
  watch: ['left is set after the clones are made. A quick clone may have left already. Set it first.', 'left is set only once, above the loop, so it is still 0 in wave two and the waves rush by. Set it at the top of the loop.', 'Clones slide apart, since each one changes its own x when it touches the edge. Turn the whole group in one script.'],
  ask: ['How does the script know that a wave is over? left is 0.', 'What is the inner loop for? It makes the clones of one wave.', 'Why use a shared shift? So that all clones move by the same amount.'],
  support: 'Use waves of two at first. It is easy to see whether left is right.',
  stretch: 'Let every new wave bring one clone more than the last.',
  homework: 'Draw four wave shapes on graph paper, such as a line, a V or a square. Write the x and y of each member.',
  easy: {
    title: 'Ghost Wave of 5', story: 'Shy ghosts drift over the city, five at a time. Click each one to send it home. Every wave is a bit quicker.', how: 'Click the ghosts. Clear 4 waves.',
    backdrops: ['Night City'], vars: { wave: 0, left: 0 }, show: ['wave', 'left'],
    sprites: [
      { name: 'Ghost', x: 0, y: 0, size: 55, rot: 'left-right', sounds: ['Pop', 'Win'], give: 'when green flag clicked\nhide\nset [wave] to 0', code: `
when green flag clicked
wait 0.1 seconds
repeat 4
  change [wave] by 1
  set [left] to 5
  repeat 5
    create clone of [myself]
  end
  wait until <(left) = 0>
  wait 1 seconds
end
start sound [Win]
go to x: 0 y: -20
show
say [Good night!]

when I start as a clone
switch costume to (pick random 1 to 4)
go to x: (pick random -200 to 200) y: (pick random -120 to 130)
set [ghost] effect to 100
show
repeat 8
  change [ghost] effect by -10
end
forever
  glide ((3) - ((wave) * 0.5)) secs to x: (pick random -200 to 200) y: (pick random -120 to 130)
end

when this sprite clicked
if <(left) > 0> then
  start sound [Pop]
  change [left] by -1
  delete this clone
end` },
      { name: 'Owl', x: 185, y: -110, size: 90, code: `
when green flag clicked
forever
  if <(wave) > 0> then
    say (join (left) [ left])
  end
end` }
    ],
    steps: [
      { title: 'Make one wave', do: 'Hide the ghost. Set left to 5 and create 5 clones in a repeat loop.', code: 'set [left] to 5\nrepeat 5\n  create clone of [myself]\nend' },
      { title: 'Let them drift', do: 'Each clone picks a costume and a random place, fades in and glides around for ever.' },
      { title: 'Send them home', do: 'A click plays a sound, takes 1 from left and deletes the clone.' },
      { title: 'Bring the next wave', do: 'Wait until left = 0. Put everything in repeat 4 and count the waves.', code: 'wait until <(left) = 0>' },
      { title: 'Get quicker', do: 'Use the wave number in the glide time, so that later ghosts move faster.' }
    ],
    play: [['wait', 0.2], ['is', 'v("wave") === 1 && v("left") === 5 && clones("Ghost") === 5', 'five ghosts'], ['wait', 1.5], ['shot'], ['click', 'Ghost', 0], ['is', 'v("left") === 4 && clones("Ghost") === 4', 'one click sends one home'], ...Array(4).fill(['click', 'Ghost', 0]), ['is', 'v("left") === 0 && clones("Ghost") === 0', 'wave is empty'], ['wait', 1.2], ['is', 'v("wave") === 2 && clones("Ghost") === 5', 'next wave'], ...[2, 3, 4].flatMap(() => [...Array(5).fill(['click', 'Ghost', 0]), ['wait', 1.2]]), ['is', 'v("wave") === 4 && s("Ghost").visible && s("Ghost").saying.includes("night")', 'four waves end the game'], ['flag'], ['wait', 0.2], ['is', 'v("wave") === 1 && clones("Ghost") === 5 && !s("Ghost").visible', 'plays again']]
  },
  tough: {
    title: 'Alien Grid', story: 'Three grids of sleepwalking aliens march down from the sky. Throw stars to wake them, and they fly home happy. Do not let them land.', how: 'Left and right arrows steer the rocket. Space throws a star. Clear 3 waves.',
    backdrops: ['Stars', 'Space City 1'], vars: { wave: 0, left: 0, score: 0, 'shift x': 0, 'shift y': 0, way: 1, state: 'play' }, show: ['wave', 'left', 'score'],
    stage: { sounds: ['Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Stars]
set [state] to [play]
set [score] to 0
set [shift x] to 0
set [shift y] to 0
set [way] to 1
wait until <not <(state) = [play]>>
if <(state) = [won]> then
  switch backdrop to [Space City 1]
  start sound [Win]
else
  start sound [Lose]
end

when green flag clicked
wait 0.2 seconds
repeat until <not <(state) = [play]>>
  change [shift x] by ((way) * ((1) + ((wave) * 0.5)))
  if <<(shift x) > 70> or <(shift x) < -70>> then
    set [way] to ((0) - (way))
    change [shift x] by ((way) * 5)
    change [shift y] by -14
  end
  wait 0 seconds
end` },
    sprites: [
      { name: 'Alien', from: 'Giga', x: 0, y: 200, size: 30, visible: false, sounds: ['Collect'], vars: { 'home x': 0, 'home y': 0, awake: 'no' }, code: `
when green flag clicked
hide
set [wave] to 0
wait 0.1 seconds
repeat 3
  change [wave] by 1
  set [shift x] to 0
  set [shift y] to 0
  set [left] to 18
  switch costume to [giga-d]
  set [home y] to 135
  repeat 3
    set [home x] to -125
    repeat 6
      create clone of [myself]
      change [home x] by 50
    end
    change [home y] by -45
    change [color] effect by 60
  end
  clear graphic effects
  wait until <(left) = 0>
  wait 1 seconds
end
set [state] to [won]

when I start as a clone
set [awake] to [no]
go to x: ((home x) + (shift x)) y: ((home y) + (shift y))
show
repeat until <(awake) = [yes]>
  go to x: ((home x) + (shift x)) y: ((home y) + (shift y))
  if <touching [Star] ?> then
    set [awake] to [yes]
  end
  if <(y position) < -95> then
    set [state] to [landed]
  end
  if <(state) = [landed]> then
    stop [this script]
  end
end
start sound [Collect]
switch costume to [giga-c]
change [score] by ((10) * (wave))
change [left] by -1
repeat 10
  change y by 12
  change size by -2
end
delete this clone` },
      { name: 'Rocket', from: 'Rocketship', costume: 'rocketship-e', x: 0, y: -145, size: 42, code: `
when green flag clicked
go to x: 0 y: -145
say []
wait 0.1 seconds
repeat until <not <(state) = [play]>>
  if <<key [right arrow] pressed?> and <(x position) < 210>> then
    change x by 7
  end
  if <<key [left arrow] pressed?> and <(x position) > -210>> then
    change x by -7
  end
end
if <(state) = [won]> then
  say (join [Everybody is home! Score: ] (score))
else
  say [They landed! Click the flag to try again.]
end` },
      { name: 'Star', x: 0, y: -200, size: 45, visible: false, sounds: ['Zoop'], code: `
when green flag clicked
hide
wait 0.2 seconds
repeat until <not <(state) = [play]>>
  if <key [space] pressed?> then
    start sound [Zoop]
    create clone of [myself]
    wait 0.35 seconds
  end
end

when I start as a clone
go to [Rocket]
show
repeat until <<touching [Alien] ?> or <(y position) > 170>>
  change y by 11
  turn right 15 degrees
end
wait 0.05 seconds
delete this clone` }
    ],
    steps: [
      { title: 'Give each clone a home', do: 'Make home x and home y for this sprite only. A loop in a loop fills 3 rows of 6. Set the values before you create the clone.', code: 'repeat 3\n  set [home x] to -125\n  repeat 6\n    create clone of [myself]\n    change [home x] by 50\n  end\n  change [home y] by -45\nend' },
      { title: 'March as one', do: 'Every clone goes to home plus shift for as long as it sleeps.' },
      { title: 'Turn and step down', do: 'One script on the Stage changes shift x. Past 70 on either side it turns round and lowers shift y by 14. A wait of 0 seconds in the loop keeps the march even.' },
      { title: 'Throw stars', do: 'While space is held, clone the star every 0.35 seconds. It flies up until it touches an alien or leaves the stage.' },
      { title: 'Wake an alien', do: 'A star sets awake to yes. Then the alien scores, takes 1 from left, floats up and is deleted.' },
      { title: 'Next wave', do: 'Wait until left = 0. Then reset both shifts and build again. The speed uses the wave number.', code: 'change [shift x] by ((way) * ((1) + ((wave) * 0.5)))' },
      { title: 'Win or land', do: 'After three waves the state is won. If an alien gets under y -95, the state is landed.' }
    ],
    hints: ['If all aliens sit on one spot, home x is made for all sprites. It must be for this sprite only.', 'If the grid falls straight down after a turn, it is still past 70. Step back inside with change shift x when it turns.', 'The star must wait a tiny moment before it is deleted, so that the alien can notice the touch.'],
    play: [['wait', 0.8], ['is', 'v("wave") === 1 && v("left") === 18 && clones("Alien") === 18', 'a grid of 18'], ['is', 'new Set(all("Alien").map((a) => Math.round(a.y))).size === 3', 'three rows'], ['key', 'right arrow', 0.4], ['is', 's("Rocket").x > 50', 'rocket steers'], ['put', 'Rocket', 0, -145], ['down', 'space'], ['wait', 1.4], ['shot'], ['wait', 1], ['up', 'space'], ['wait', 1.5], ['is', 'v("left") < 18 && v("score") === (18 - v("left")) * 10', 'each woken alien counts once'], ['is', 'v("left") === clones("Alien")', 'left is the real number'], ['wait', 4], ['is', 'v("shift y") < 0', 'steps down'], ['down', 'space'], ...Array(60).fill(0).flatMap((_, i) => [['put', 'Rocket', -170 + (i % 12) * 31, -145], ['wait', 0.4]]), ['up', 'space'], ['is', 'v("wave") >= 2', 'next wave comes when all are gone'], ['flag'], ['wait', 0.8], ['is', 'v("wave") === 1 && clones("Alien") === 18 && v("score") === 0', 'plays again'], ['set', 'left', 0], ['wait', 2.1], ['set', 'left', 0], ['wait', 2.1], ['set', 'left', 0], ['wait', 1.4], ['is', 'v("state") === "won" && backdrop() === "Space City 1"', 'three waves win'], ['flag'], ['wait', 0.4], ['set', 'shift y', -150], ['wait', 0.3], ['is', 'v("state") === "landed" && s("Rocket").saying.includes("landed") && backdrop() === "Stars"', 'landing loses']]
  },
  questions: [
    { l: 1, q: 'What is a wave in a game?', a: ['A group that comes together', 'A sound that gets louder', 'One very big enemy', 'A costume for water'], why: 'The members of a wave are made at the same time.' },
    { l: 1, q: 'Which test tells you that a wave is over?', a: ['left = 0', 'wave = 0', 'left > 0', 'score = 0'], why: 'left counts the clones that are still in the game.' },
    { l: 1, q: 'When should left be set to the size of the wave?', a: ['Before the clones are made', 'After all clones are gone', 'Each time a clone is clicked', 'Only at the end of the game'], why: 'Then no clone can leave before the count is ready.' },
    { l: 1, q: 'What does a clone do right before it is deleted?', a: ['Takes 1 from left', 'Adds 1 to left', 'Sets left to 0', 'Creates a new wave'], why: 'One fewer is in the game, so the count goes down by 1.' },
    { l: 2, q: 'How many clones does the sprite make in total?', code: 'when green flag clicked\nset [made] to 0\nrepeat 3\n  repeat 4\n    change [made] by 1\n    create clone of [myself]\n  end\nend', prove: ['v("made")'], a: ['12', '7', '4', '3'], why: 'The inner loop makes 4, and it runs 3 times.' },
    { l: 2, q: 'All clones are gone, but wave 2 never starts. Why?', code: 'when this sprite clicked\ndelete this clone\nchange [left] by -1', a: ['The count is never changed', 'The clone cannot be clicked', 'left must be a list', 'The wave is too small'], why: 'The clone is deleted first, so the block below it does not run.' },
    { l: 2, q: 'A clone has the home x 40 and shift is -25. Where is it?', code: 'set [home] to 40\nset [shift] to -25\nset x to ((home) + (shift))', prove: ['s("Cat").x'], a: ['15', '65', '-65', '-25'], why: '40 plus -25 is 15.' },
    { l: 2, q: 'What does the outer loop count in a wave game?', a: ['The waves', 'The clones of one wave', 'The seconds', 'The clicks'], why: 'The outer loop goes round once for each wave.' },
    { l: 2, q: 'What is left after this?', code: 'set [left] to 0\nset [wave] to 3\nrepeat (wave)\n  change [left] by 2\nend\nchange [left] by -1', prove: ['v("left")'], a: ['5', '6', '1', '3'], why: '3 times 2 is 6, and one of them has gone.' },
    { l: 3, q: 'Each clone turns round when it touches the edge. What happens to the grid?', a: ['It breaks apart, as they turn at different times', 'It turns round together as one group', 'It stops at the edge and waits', 'It is mirrored on the other side'], why: 'The outer clones touch first. A shared shift keeps the group together.' },
    { l: 3, q: 'What is the y of the third row?', code: 'set [home y] to 120\nset [row] to 1\nrepeat until <(row) = 3>\n  change [row] by 1\n  change [home y] by -35\nend', prove: ['v("home y")'], a: ['50', '15', '85', '35'], why: 'Row 1 is at 120, row 2 at 85 and row 3 at 50.' },
    { l: 3, q: 'What is wrong with this wave script?', code: 'repeat 3\n  repeat 5\n    create clone of [myself]\n  end\n  set [left] to 5\nend', a: ['It does not wait, so all 15 come at once', 'It makes three clones and then stops', 'The inner loop runs only one time', 'left should be set to 3 and not 5'], why: 'Without wait until left = 0 the outer loop goes straight on.' },
    { l: 3, q: 'How many clones are in wave 6?', code: 'set [group] to 4\nset [wave] to 1\nrepeat until <(wave) = 6>\n  change [wave] by 1\n  change [group] by 3\nend', prove: ['v("group")'], a: ['19', '22', '18', '24'], why: 'Wave 1 has 4. Five more waves add 3 each: 4 + 15.' },
    { l: 3, q: 'A clone leaves by a click or by the bottom edge. How do you keep left correct?', a: ['Count down once, in both ways out', 'Count down only for the click', 'Set left to 0 at the edge', 'Count down twice at the edge'], why: 'Every clone that goes must be taken off exactly once, however it goes.' }
  ]
}
