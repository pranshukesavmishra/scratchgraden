export default {
  id: 'L2S19', title: 'Clones: many from one', concept: 'Making, starting and deleting copies of a sprite',
  goals: ['I can create clones and tell each one what to do.', 'I can give every clone its own size, speed and life time.', 'I can delete clones and keep a correct count of them.'],
  hook: 'You want two hundred snowflakes on the stage. Would you draw two hundred sprites and write the same script two hundred times?',
  explain: [
    "**create clone of [myself]** makes a copy of the sprite. The copy starts with the same place, size, costume and variables that the sprite has at that moment.",
    "**when I start as a clone** is the clone's own beginning. Put its random place, its **show** and its movement there. The original usually stays hidden and only makes copies.",
    "A variable made **for this sprite only** is copied into each clone. After that every clone has its own value, so one can be fast and another slow.",
    "A project can have up to 300 clones at a time. After that, no new ones appear. So a clone that is finished must run **delete this clone**. Anything you want to do last, such as counting, goes above that block."
  ],
  why: 'Rain, stars, coins, sparks and crowds in games are nearly always clones of one sprite.',
  blocks: ['create clone of ()', 'when I start as a clone', 'delete this clone', 'hide', 'show', 'pick random () to ()'],
  examples: [
    { title: 'A row of clones', code: 'when green flag clicked\ngo to x: -200 y: 0\nrepeat 5\n  create clone of [myself]\n  change x by 100\nend', note: 'Each clone stays where the sprite was when it was made.' },
    { title: 'Its own speed', code: 'when I start as a clone\nset [speed] to (pick random 2 to 8)\nshow\nrepeat until <touching [edge] ?>\n  change x by (speed)\nend\ndelete this clone', note: 'speed is made for this sprite only, so every clone keeps its own number.' },
    { title: 'Count both ways', code: 'when I start as a clone\nchange [bubbles] by 1\nglide 3 secs to x: 0 y: 170\nchange [bubbles] by -1\ndelete this clone', note: 'One more at birth, one less at the end. The count is done before the clone is deleted.' }
  ],
  vocab: ['Clone: a copy of a sprite that works by itself.', 'Original: the sprite the copies are made from.', 'For this sprite only: a variable that each clone has for itself.', 'Life time: how long a clone stays.'],
  teach: ['Put a hidden sprite on the stage and click create clone five times. Nothing shows. Ask why, then add show under the clone hat.', 'Let clones start at random places. Then swap the order of go to and show and look for the flicker.', 'Make speed once for all sprites and once for this sprite only. Compare how the clones move.', 'Take away delete this clone and run it for a minute. No new clones come after 300.', 'Keep a count on screen and let the class check it by counting the sprites.'],
  watch: ['A block under delete this clone never runs. Move the sound and the score above it.', 'All clones change speed together, because the variable is for all sprites. Make it again for this sprite only.', 'The original is in the way on the stage. Hide it under the green flag and show only the clones.'],
  ask: ['What does a clone copy from the original? Its place, size, costume, direction, effects and variables of that moment.', 'Why delete clones? There is a limit of 300, and hidden ones still count.', 'Where do you write what one clone does? Under when I start as a clone.'],
  support: 'Begin with three clones at fixed places. Add random places next, and movement last.',
  stretch: 'Let a clone make one smaller clone before it is deleted, and find a way to stop the family from growing for ever.',
  homework: 'List five things in games you know that are probably clones. For each, write what makes one copy different from the next.',
  easy: {
    title: 'Snowfall', story: 'It starts to snow on the snowman. Every flake is a clone with its own size and speed, and you control the wind.', how: 'Hold the left or right arrow to blow the snow.',
    backdrops: ['Winter'], vars: { wind: 0 }, show: ['wind'],
    sprites: [
      { name: 'Flake', from: 'Snowflake', x: 0, y: 170, size: 12, vars: { speed: 0 }, give: 'when green flag clicked\nhide\nset [wind] to 0', code: `
when green flag clicked
forever
  create clone of [myself]
  wait 0.1 seconds
end

when I start as a clone
set size to (pick random 5 to 18) %
set [speed] to ((size) / 4)
go to x: (pick random -235 to 235) y: 175
set [brightness] effect to 60
show
repeat until <(y position) < -165>
  change y by ((0) - (speed))
  change x by (wind)
  turn right 3 degrees
end
delete this clone` },
      { name: 'Snowman', x: 20, y: -70, size: 100, code: `
when green flag clicked
say [Snow! At last!] for 3 seconds
forever
  if <key [right arrow] pressed?> then
    set [wind] to 3
  else
    if <key [left arrow] pressed?> then
      set [wind] to -3
    else
      set [wind] to 0
    end
  end
end` }
    ],
    steps: [
      { title: 'Hide the original', do: 'Hide the flake under the green flag. Then create a clone of myself for ever, with a short wait.' },
      { title: 'Start each clone', do: 'Give it a random size, a random x at the top of the stage, and then show it.', code: 'when I start as a clone\nset size to (pick random 5 to 18) %\nshow' },
      { title: 'Give it a speed', do: 'Make the variable speed for this sprite only. Big flakes look near, so they fall faster: use the size divided by 4.' },
      { title: 'Fall and delete', do: 'Repeat until y is under -165, then delete the clone.', code: 'repeat until <(y position) < -165>\n  change y by ((0) - (speed))\nend\ndelete this clone' },
      { title: 'Add wind', do: 'Let the snowman set wind from the arrow keys. Each flake changes x by wind while it falls.' }
    ],
    play: [['is', '!s("Flake").visible', 'original is hidden'], ['wait', 4], ['is', 'clones("Flake") > 15', 'many flakes'], ['is', 'new Set(all("Flake").map((f) => Math.round(f.size))).size > 4', 'different sizes'], ['shot'], ['wait', 25], ['is', 'clones("Flake") < 150', 'old flakes are deleted'], ['down', 'right arrow'], ['wait', 0.2], ['is', 'v("wind") === 3', 'wind blows'], ['up', 'right arrow'], ['wait', 0.2], ['is', 'v("wind") === 0', 'wind stops'], ['flag'], ['is', 'clones("Flake") < 5', 'starts again with a clear sky']]
  },
  tough: {
    title: 'Firefly Night', story: 'Fireflies blink in the dark woods. Each one has its own size, path and life time. Fill the jar with 15 lights before the night ends.', how: 'Click the lights to catch them. A blue one is rare and counts as 3. You have 40 seconds.',
    backdrops: ['Woods', 'Stars'], vars: { caught: 0, flying: 0, night: 40, state: 'play' }, show: ['caught', 'flying', 'night'],
    sprites: [
      { name: 'Jar', x: -185, y: -110, size: 190, costume: 'jar-b', sounds: ['Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Woods]
set [state] to [play]
set [caught] to 0
set [night] to 40
say []
repeat until <<(night) = 0> or <(caught) > 14>>
  wait 1 seconds
  change [night] by -1
end
set [state] to [over]
if <(caught) > 14> then
  switch backdrop to [Stars]
  start sound [Win]
  say [What a bright jar! Now let them go.]
else
  start sound [Lose]
  say (join [The sun is up. Caught: ] (caught))
end

when green flag clicked
forever
  set [brightness] effect to ((caught) * 3)
end` },
      { name: 'Firefly', from: 'Ball', x: 0, y: 0, size: 30, visible: false, sounds: ['Collect', 'Fairydust'], vars: { life: 0, speed: 0, taken: 'no', worth: 1 }, code: `
when green flag clicked
hide
set [flying] to 0
wait 0.1 seconds
repeat until <(state) = [over]>
  if <(flying) < 9> then
    create clone of [myself]
  end
  wait (pick random 0.2 to 0.6) seconds
end

when I start as a clone
change [flying] by 1
set [taken] to [no]
set [worth] to 1
switch costume to [ball-a]
if <(pick random 1 to 6) = 1> then
  set [worth] to 3
  switch costume to [ball-b]
end
set size to (pick random 30 to 60) %
set [speed] to (pick random 1.5 to 4)
set [life] to (pick random 90 to 200)
go to x: (pick random -200 to 200) y: (pick random -60 to 150)
point in direction (pick random 1 to 360)
set [ghost] effect to 100
show
repeat until <<(life) < 1> or <<(taken) = [yes]> or <(state) = [over]>>>
  change [life] by -1
  move (speed) steps
  turn right (pick random -12 to 12) degrees
  if on edge, bounce
  set [ghost] effect to ((50) + ((45) * ([cos] of ((life) * 8))))
end
if <(taken) = [yes]> then
  change [caught] by (worth)
  start sound [Collect]
  set [ghost] effect to 0
  glide 0.4 secs to x: -185 y: -110
end
change [flying] by -1
delete this clone

when this sprite clicked
set [taken] to [yes]` }
    ],
    steps: [
      { title: 'Make a few at a time', do: 'The hidden original creates a clone only while flying is under 9. A random wait makes them come unevenly.' },
      { title: 'Give birth to a firefly', do: 'The clone adds 1 to flying. Then it picks its own size, speed, life, place and direction.', code: 'when I start as a clone\nchange [flying] by 1\nset [life] to (pick random 90 to 200)' },
      { title: 'Let it wander', do: 'Until life is 0, move, turn a small random angle and bounce at the edge. Take 1 from life in each round.' },
      { title: 'Blink', do: 'Use cos of life for the ghost effect. The light fades in and out by itself.', code: 'set [ghost] effect to ((50) + ((45) * ([cos] of ((life) * 8))))' },
      { title: 'Catch with a click', do: 'A click only sets the clone\'s own variable taken to yes. The main loop sees it and ends.' },
      { title: 'One way out', do: 'After the loop: if it was taken, score and fly to the jar. Then always take 1 from flying and delete the clone.' },
      { title: 'End the night', do: 'The jar counts down 40 seconds and stops at 15 lights. All clones end when state is over.' }
    ],
    hints: ['If flying is wrong, there are two places that delete the clone. Keep only one, at the end of its script.', 'If a click catches all fireflies, taken was made for all sprites. It must be for this sprite only.', 'A click on a clone starts the click script in that clone only. Use this to know which one was caught.'],
    play: [['wait', 3], ['is', '!s("Firefly").visible && clones("Firefly") >= 3', 'clones fly, the original hides'], ['is', 'v("flying") === clones("Firefly")', 'the count is right'], ['is', 'new Set(all("Firefly").map((f) => Math.round(f.size))).size >= 2', 'each has its own size'], ['wait', 2], ['shot'], ['click', 'Firefly', 0], ['wait', 0.7], ['is', 'v("caught") >= 1 && v("caught") <= 3', 'one click catches one'], ['is', 'v("flying") === clones("Firefly")', 'still right after a catch'], ['wait', 8], ['is', 'v("flying") === clones("Firefly") && clones("Firefly") <= 9', 'right after many have faded'], ['set', 'caught', 14], ['wait', 1.2], ['click', 'Firefly', 0], ['wait', 1.6], ['is', 'v("state") === "over" && backdrop() === "Stars"', '15 lights win'], ['wait', 1], ['is', 'clones("Firefly") === 0 && v("flying") === 0', 'all are gone at the end'], ['flag'], ['is', 'v("caught") === 0 && v("night") === 40 && backdrop() === "Woods"', 'resets'], ['set', 'night', 1], ['wait', 1.5], ['is', 'v("state") === "over" && s("Jar").saying.includes("sun")', 'time over']]
  },
  questions: [
    { l: 1, q: 'Which hat block starts a script in a new clone?', a: ['when I start as a clone', 'when green flag clicked', 'when I receive', 'when this sprite clicked'], why: 'A clone begins its life at this hat.' },
    { l: 1, q: 'Why do we often hide the original sprite?', a: ['Only its copies should be seen', 'A hidden sprite runs faster', 'Clones need a hidden sprite', 'It cannot make clones when shown'], why: 'The original is only the pattern. Its clones do the work.' },
    { l: 1, q: 'How many clones can a project have at one time?', a: ['300', '10', '30', 'As many as you like'], why: 'Scratch stops making new clones when 300 are there.' },
    { l: 1, q: 'What does delete this clone do?', a: ['Removes only that one copy', 'Removes all the copies', 'Hides the original', 'Stops the whole project'], why: 'Each clone deletes itself.' },
    { l: 2, q: 'How many sprites of this kind can you see?', code: 'when green flag clicked\nshow\nrepeat 4\n  change x by 40\n  create clone of [myself]\nend', proof: 'when green flag clicked\nset [n] to 1\nrepeat 4\n  change x by 40\n  create clone of [myself]\nend\n\nwhen I start as a clone\nchange [n] by 1', prove: ['v("n")'], a: ['5', '4', '3', '1'], why: 'There are four clones and the original.' },
    { l: 2, q: 'The original is hidden. Why can you not see any clones?', code: 'when green flag clicked\nhide\ncreate clone of [myself]\n\nwhen I start as a clone\ngo to x: 0 y: 0', a: ['The clone is a copy of a hidden sprite', 'Clones are never visible', 'The clone is deleted at once', 'go to hides the clone'], why: 'The copy is hidden too, so it needs its own show block.' },
    { l: 2, q: 'Why is there no sound?', code: 'when I start as a clone\nglide 1 secs to x: 0 y: 0\ndelete this clone\nstart sound [Pop]', a: ['The clone is gone before the sound', 'Clones cannot play sounds', 'The glide stops all sounds', 'The sound needs a wait'], why: 'Nothing after delete this clone can run.' },
    { l: 2, q: 'Each clone should have its own speed. How must the variable be made?', a: ['For this sprite only', 'For all sprites', 'As a list', 'As a message'], why: 'Then each clone carries its own copy of the value.' },
    { l: 2, q: 'Where is the clone when it starts?', code: 'when green flag clicked\ngo to x: 100 y: 50\ncreate clone of [myself]\ngo to x: 0 y: 0', a: ['At x 100, y 50', 'At x 0, y 0', 'At a random place', 'At x 50, y 100'], why: 'It copies the place of the sprite at the moment it is made.' },
    { l: 3, q: 'What is alive at the end?', code: 'when green flag clicked\nset [alive] to 0\nrepeat 6\n  create clone of [myself]\n  wait 0.1 seconds\nend\n\nwhen I start as a clone\nchange [alive] by 1\nif <((alive) mod 2) = 0> then\n  change [alive] by -1\n  delete this clone\nend', prove: ['v("alive")'], a: ['1', '3', '6', '0'], why: 'Clone 1 makes it 1. Every later clone makes it 2, which is even, so it takes 1 away and leaves.' },
    { l: 3, q: 'The counter says 5, but only 3 clones are on the stage. What was forgotten?', a: ['change by -1 before each delete', 'show under the clone hat', 'hide for the original sprite', 'a wait in the create loop'], why: 'Clones that leave must be taken from the count.' },
    { l: 3, q: 'A cloud makes one clone each 0.1 seconds, and each clone lives 2 seconds. About how many are there at one time?', a: ['20', '10', '200', '2'], why: 'In 2 seconds 20 clones are made, and by then the oldest leaves.' },
    { l: 3, q: 'What is sum at the end?', code: 'when green flag clicked\nset [sum] to 0\nset [id] to 0\nrepeat 4\n  change [id] by 1\n  create clone of [myself]\n  wait 0.1 seconds\nend\n\nwhen I start as a clone\nchange [sum] by (id)\ndelete this clone', prove: ['v("sum")'], a: ['10', '4', '16', '1'], why: 'The clones add 1, 2, 3 and 4.' },
    { l: 3, q: 'One click on a bubble pops all bubbles. What is the best fix?', code: 'when this sprite clicked\nset [popped] to [yes]\n\nwhen I start as a clone\nwait until <(popped) = [yes]>\ndelete this clone', a: ['Make popped for this sprite only', 'Create fewer clones each second', 'Hide the original before the click', 'Use a message in place of the variable'], why: 'A variable for all sprites is shared. With its own copy, only the clicked clone changes.' }
  ]
}
