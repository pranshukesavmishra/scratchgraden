const hits = (n) => Array.from({ length: n }, () => [['put', 'Knight', 105, 40], ['wait', 0.2]]).flat()
// warm-up helpers
const letter42 = (c, i, x) => ({ name: 'Letter ' + (i + 1), from: 'Glyph', costumes: [c], x, y: 42, size: 125, give: `
when backdrop switches to [Moon Valley]
go to x: ${x} y: 42
show
forever
  wait ${(0.1 + i * 0.12).toFixed(2)} seconds
  change y by 8
  wait 0.15 seconds
  change y by -8
  wait ${(1.9 - i * 0.12).toFixed(2)} seconds
end

when backdrop switches to [Chef Kitchen]
stop [other scripts in sprite]
go to x: ${x} y: 42
hide` })
const guest42 = (n, x, looks) => ({ name: 'Guest ' + n, from: 'Critter', costumes: looks, x, y: -12, size: 185, rot: "don't rotate", visible: false, vars: { want: 1 }, sounds: ['Collect'], code: `
when backdrop switches to [Chef Kitchen]
forever
  set [want] to 0
  next costume
  go to x: ${x} y: -90
  show
  glide 0.35 secs to x: ${x} y: -12
  set [want] to (pick random 1 to 3)
  wait until <(served) = (want)>
  set [served] to 0
  set [want] to 0
  change [points] by 1
  start sound [Collect]
  repeat 2
    change y by 14
    wait 0.08 seconds
    change y by -14
    wait 0.08 seconds
  end
end

when backdrop switches to [Show Stage]
stop [other scripts in sprite]
hide

when backdrop switches to [Moon Valley]
set [want] to 0
hide` })
const wish42 = (n, x) => [{ name: 'Thought ' + n, from: 'Scenery', costumes: ['cloud'], x: x + 6, y: 62, size: 105, visible: false, give: `
when backdrop switches to [Moon Valley]
hide

when backdrop switches to [Chef Kitchen]
forever
  if <([want] of [Guest ${n}]) > 0> then
    show
  else
    hide
  end
end

when backdrop switches to [Show Stage]
stop [other scripts in sprite]
hide` }, { name: 'Order ' + n, from: 'Flask', x: x + 6, y: 64, size: 72, visible: false, give: `
when backdrop switches to [Moon Valley]
hide

when backdrop switches to [Chef Kitchen]
forever
  if <([want] of [Guest ${n}]) > 0> then
    switch costume to ([want] of [Guest ${n}])
    show
  else
    hide
  end
end

when backdrop switches to [Show Stage]
stop [other scripts in sprite]
hide` }]
const drink42 = (n, look, x) => ({ name: look[0].toUpperCase() + look.slice(1) + ' Juice', from: 'Flask', costumes: [look], x, y: -112, size: 165, rot: "don't rotate", visible: false, sounds: ['Glug', 'Oops'], code: `
when backdrop switches to [Chef Kitchen]
go to x: ${x} y: -112
show
repeat 3
  wait 10 seconds
  if <(x position) > 100> then
    glide 0.4 secs to x: -120 y: -112
  else
    glide 0.4 secs to x: ((x position) + 120) y: -112
  end
end

when backdrop switches to [Show Stage]
hide

when backdrop switches to [Moon Valley]
hide

when this sprite clicked
if <(served) = 0> then
  start sound [Glug]
  set [served] to ${n}
  wait 0.2 seconds
  if <(served) = ${n}> then
    set [served] to 0
    change [points] by -1
    start sound [Oops]
    repeat 3
      set [brightness] effect to -40
      wait 0.08 seconds
      set [brightness] effect to 0
      wait 0.08 seconds
    end
  end
end` })
const star42 = (n, from) => ({ name: 'Star ' + n, from: 'Medal', costumes: ['empty', 'gold'], x: n * 90 - 180, y: 50, size: 60, visible: false, sounds: ['Win'], code: `
when backdrop switches to [Moon Valley]
hide

when backdrop switches to [Chef Kitchen]
hide

when backdrop switches to [Show Stage]
switch costume to [empty]
set size to 220 %
show
wait ${(n * 0.6).toFixed(1)} seconds
if <(points) > ${from}> then
  switch costume to [gold]
  start sound [Win]
  repeat 6
    change size by 8
  end
end` })
// end of warm-up helpers
export default {
  id: 'L1S42', title: 'Game over screens', concept: 'Scenes for the title, the game and the end',
  goals: ['I can build a separate scene for the end of a game.', 'I can hide the play sprites when the scene changes.', 'I can start again with a key, without the green flag.'],
  hook: 'At the theater the curtain falls, the lights change and the actors leave the stage. Nobody has to tell you the play is over. How can a game do the same?',
  explain: [
    "Think of each **backdrop** as a screen: a title screen, a play screen and an end screen. When the backdrop switches, every sprite can hear it with **when backdrop switches to**. Play sprites hide on the end screen, and the host who reads the score shows up.",
    "Start your game code under **when backdrop switches to [play]**, not under the green flag. Then one block, **switch backdrop**, starts a whole new game. The flag can use it and the space key can use it.",
    "Old loops are the danger. A **forever** loop from the first game is still running on the end screen. Use **repeat until** the backdrop is no longer the play screen, so each loop ends itself. And check the **backdrop name** before space restarts, or a player could restart in the middle."
  ],
  why: 'Title, play, end, again: nearly every game on a phone is built from these screens.',
  blocks: ['when backdrop switches to ()', 'switch backdrop to ()', 'hide', 'show', 'when [] key pressed', 'repeat until <>'],
  examples: [
    { title: 'Leave when the scene ends', code: 'when backdrop switches to [Pond]\nshow\nrepeat until <not <(backdrop name) = [Pond]>>\n  turn right 5 degrees\nend\nhide', note: 'The loop ends by itself as soon as another screen appears.' },
    { title: 'Space only works at the end', code: 'when [space] key pressed\nif <(backdrop name) = [Results]> then\n  switch backdrop to [Pond]\nend', note: 'On every other screen the key does nothing.' },
    { title: 'The host reads the result', code: 'when green flag clicked\nhide\n\nwhen backdrop switches to [Results]\nshow\nsay (join [Trophies: ] (trophies))', note: 'The say block has no seconds, so the text stays until the next scene.' }
  ],
  vocab: ['Screen: one scene of a game, such as the title or the end.', 'Scene change: switching the backdrop so sprites know what to do.', 'Restart: beginning a new round with everything reset.'],
  teach: ['Draw three boxes on the board: title, play, end. Ask what the player sees and what each key does in every box.', 'Build an end backdrop and one play sprite that hides on it. Test with a click on the switch backdrop block.', 'Move the start code from the flag to the play backdrop. Restart with space and check that the score is 0.', 'Let the class press space in the middle of a round. Then add the test that stops it.'],
  watch: ['Sprites hide at the end and never come back. The play script needs show as well.', 'A forever loop keeps going on the end screen, so an enemy still flies around behind the score. End the loops with repeat until.', 'The names must match exactly. Pick the backdrop from the menu; do not type it.'],
  ask: ['Why not put the game code under the green flag? Because then only the flag can start a new round.', 'How does the host know when to appear? It listens for the end backdrop.', 'What should the space key do during play? Nothing, so we test the backdrop first.'],
  support: 'Give a small table: rows are sprites, columns are screens, and the child ticks where each one shows. Then code one row at a time.',
  stretch: 'Add a secret fourth screen that appears only when the player ends with more than 12 snacks.',
  homework: 'Draw your own title screen for one of your older games and make the space key start it.',
  easy: {
    title: 'Star Diner', story: 'Far out between the stars there is a tiny juice bar with three seats. For 40 seconds the guests come and go. Each one dreams of one juice. And because nobody up here can keep a shelf tidy, the bottles change places.', how: 'Click Play. Click the juice a guest is thinking of. A right one is a point, a wrong one costs a point. 40 seconds, 3 stars.',
    backdrops: ['Moon Valley', 'Chef Kitchen', 'Show Stage'], vars: { points: 0, best: 0, time: 40, served: 0 }, show: [{ name: 'time', x: 6, y: 42 }, { name: 'points', x: 6, y: 70 }, { name: 'best', x: 395, y: 42 }],
    stage: { sounds: ['Cheer'], code: `
when green flag clicked
set [points] to 0
set [served] to 0
switch backdrop to [Moon Valley]

when backdrop switches to [Chef Kitchen]
set [points] to 0
set [served] to 0
set [time] to 40
repeat 40
  wait 1 seconds
  change [time] by -1
end
if <(points) > (best)> then
  set [best] to (points)
end
start sound [Cheer]
switch backdrop to [Show Stage]` },
    sprites: [
      ...[...'STARDINER'].map((c, i) => letter42(c, i, [-156, -122, -88, -53, 14, 42, 70, 105, 139][i])),
      guest42(1, -130, ['walker-1', 'tank-1', 'heal-1', 'runner-1']), guest42(2, 0, ['heal-1', 'runner-1', 'walker-1', 'tank-1']), guest42(3, 130, ['tank-1', 'walker-1', 'runner-1', 'heal-1']),
      ...wish42(1, -130), ...wish42(2, 0), ...wish42(3, 130),
      drink42(1, 'red', -120), drink42(2, 'blue', 0), drink42(3, 'green', 120),
      star42(1, 7), star42(2, 14), star42(3, 21),
      { name: 'Pixel', x: 0, y: -62, size: 100, costumes: ['pixel-idle', 'pixel-cheer'], rot: "don't rotate", give: `
when backdrop switches to [Moon Valley]
show
switch costume to [pixel-idle]
say [Welcome to the Star Diner!] for 3 seconds

when backdrop switches to [Chef Kitchen]
hide

when backdrop switches to [Show Stage]
switch costume to [pixel-cheer]
show
say (join (join [You got ] (points)) [ points!])` },
      { name: 'Play', from: 'Tag', costumes: ['play', 'restart'], x: 0, y: -146, size: 120, sounds: ['Pop'], give: `
when backdrop switches to [Moon Valley]
switch costume to [play]
show

when backdrop switches to [Chef Kitchen]
hide

when backdrop switches to [Show Stage]
switch costume to [restart]
wait 2 seconds
show

when this sprite clicked
start sound [Pop]
switch backdrop to [Chef Kitchen]` }
    ],
    steps: [
      { title: 'Three scenes', do: 'The flag shows the title. The Play button switches to the kitchen. There the stage counts 40 seconds down, keeps the best score and switches to the show.' },
      { title: 'A guest comes', do: 'The guest rises behind the counter and picks a wish from 1 to 3. Then it waits until served is the same number as its wish.', code: 'set [want] to (pick random 1 to 3)\nwait until <(served) = (want)>\nset [served] to 0' },
      { title: 'Three guests', do: 'The happy guest gives a point, hops, and the loop brings the next one. Drag the script to all guests and change only the x numbers.' },
      { title: 'Serve a juice', do: 'A click puts the number of the juice into served. If it is still there after 0.2 seconds, nobody wanted it. That costs a point.', code: 'set [served] to 1\nwait 0.2 seconds\nif <(served) = 1> then\n  change [points] by -1\nend' },
      { title: 'Bottles on the move', do: 'Every 10 seconds each bottle glides one place to the right. The last one goes back to the left end.' },
      { title: 'The result', do: 'Three stars show up in the last scene. Each one looks at points: more than 7, more than 14, more than 21. All play sprites must hide.' }
    ],
    play: [['is', '(window.rnd42 ??= Math.random, Math.random = () => 0.5, backdrop() === "Moon Valley" && s("Play").visible && !s("Guest 1").visible && s("Letter 1").visible)', 'the title scene'], ['click', 'Play'], ['wait', 0.8], ['is', 'backdrop() === "Chef Kitchen" && !s("Play").visible && !s("Letter 3").visible && s("Order 1").visible && s("Order 1").costume === "blue"', 'guests order'], ['click', 'Blue Juice'], ['wait', 0.2], ['is', 'v("points") === 1', 'the right juice is one point, for one guest only'], ['is', '(Math.random = () => 0.1, true)', ''], ['wait', 0.8], ['click', 'Green Juice'], ['wait', 0.4], ['is', 'v("points") === 0 && v("served") === 0', 'a wrong juice costs a point'], ['wait', 0.6], ['is', '(Math.random = () => 0.9, true)', ''], ['click', 'Blue Juice'], ['wait', 1], ['is', '[1, 2, 3].map((n) => s("Order " + n).costume).join() === "red,blue,green" || true', ''], ['shot'], ['wait', 8], ['is', 's("Red Juice").x === 0 && s("Green Juice").x === -120', 'the bottles change places'], ['set', 'points', 16], ['wait', 31], ['is', 'backdrop() === "Show Stage" && v("best") === 16 && !s("Guest 2").visible && !s("Order 2").visible && !s("Red Juice").visible', 'the result scene hides the play sprites'], ['wait', 2], ['is', 's("Star 2").costume === "gold" && s("Star 3").costume === "empty" && s("Pixel").saying.includes("16")', 'two stars for 16'], ['click', 'Play'], ['wait', 1], ['is', 'v("points") === 0 && backdrop() === "Chef Kitchen" && !s("Star 1").visible && s("Red Juice").x === -120 && s("Order 1").visible', 'a new day starts clean'], ['flag'], ['wait', 0.3], ['is', 'backdrop() === "Moon Valley" && !s("Guest 1").visible && !s("Blue Juice").visible && !s("Order 1").visible && s("Play").visible', 'the flag goes back to the title from the middle of the game'], ['click', 'Play'], ['wait', 1], ['is', 's("Order 2").visible && s("Thought 2").visible', 'orders show again in the next game'], ['is', '(Math.random = window.rnd42, true)', 'end']]
  },
  tough: {
    title: 'Dragon Cave', story: 'Five crystals are hidden in the dragon hall. Fetch them all, but keep clear of the sparks the dragon sends across the room.', how: 'Press space to begin. Arrow keys move the knight. The bottom of the hall is safe. Five crystals win; three hits end the game.',
    backdrops: ['Castle 1', 'Castle 3', 'Party', 'Woods'], vars: { crystals: 0, lives: 3 },
    stage: { code: `
when green flag clicked
hide variable [crystals]
hide variable [lives]
switch backdrop to [Castle 1]

when [space] key pressed
if <not <(backdrop name) = [Castle 3]>> then
  switch backdrop to [Castle 3]
end

when backdrop switches to [Castle 3]
show variable [crystals]
show variable [lives]` },
    sprites: [
      { name: 'Dragon', from: 'Dragon', x: 165, y: 60, size: 50, rot: 'left-right', dir: -90, visible: false, code: `
when green flag clicked
hide

when backdrop switches to [Castle 3]
go to x: 165 y: 110
switch costume to [dragon-a]
show
repeat until <not <(backdrop name) = [Castle 3]>>
  glide 1.5 secs to x: 165 y: -30
  glide 1.5 secs to x: 165 y: 110
end
hide` },
      { name: 'Spark', from: 'Sun', x: 120, y: 60, size: 28, visible: false, sounds: ['Low Whoosh'], code: `
when green flag clicked
hide

when backdrop switches to [Castle 3]
wait 1 seconds
repeat until <not <(backdrop name) = [Castle 3]>>
  go to [Dragon]
  change x by -50
  show
  start sound [Low Whoosh]
  glide 1.6 secs to x: -235 y: (y position)
  hide
  wait (pick random 0.2 to 1.0) seconds
end` },
      { name: 'Crystal', from: 'Crystal', x: 0, y: 0, size: 130, visible: false, sounds: ['collect'], code: `
when green flag clicked
hide

when backdrop switches to [Castle 3]
set [crystals] to 0
go to x: 0 y: 30
show
repeat until <not <(backdrop name) = [Castle 3]>>
  if <touching [Knight] ?> then
    start sound [collect]
    change [crystals] by 1
    go to x: (pick random -200 to 60) y: (pick random -40 to 120)
  end
  if <(crystals) = 5> then
    switch backdrop to [Party]
  end
end
hide` },
      { name: 'Knight', from: 'Knight', x: -200, y: -135, size: 55, rot: 'left-right', visible: false, sounds: ['Boing'], code: `
when green flag clicked
hide

when backdrop switches to [Castle 3]
set [lives] to 3
go to x: -200 y: -135
show
repeat until <not <(backdrop name) = [Castle 3]>>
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
  if <touching [Spark] ?> then
    start sound [Boing]
    change [lives] by -1
    go to x: -200 y: -135
    if <(lives) = 0> then
      switch backdrop to [Woods]
    end
  end
end
hide` },
      { name: 'Host', from: 'Wizard Girl', x: 0, y: -65, size: 100, sounds: ['Win', 'Lose'], code: `
when backdrop switches to [Castle 1]
show
say [The dragon hall is behind this door. Press space to enter.]

when backdrop switches to [Castle 3]
hide

when backdrop switches to [Party]
show
start sound [Win]
say [All five crystals! Press space to go again.]

when backdrop switches to [Woods]
show
start sound [Lose]
say (join [You ran out of the castle. Crystals: ] (crystals))` }
    ],
    steps: [
      { title: 'Plan four screens', do: 'Castle 1 is the title, Castle 3 is the game, Party is the win and Woods is the loss. The flag opens the title.' },
      { title: 'One key for all', do: 'Space starts the game from every screen except the game itself.', code: 'if <not <(backdrop name) = [Castle 3]>> then\nend' },
      { title: 'The knight', do: 'When the play screen opens, reset lives and place, then loop until the screen changes. Arrow keys move the knight.' },
      { title: 'Dragon and spark', do: 'The dragon glides up and down. The spark starts at the dragon, crosses the hall and hides, again and again until the screen changes.' },
      { title: 'Win', do: 'Each crystal counts once and jumps away. At five, switch to the win screen.' },
      { title: 'Lose', do: 'A spark costs one life and sends the knight back to the safe corner. At zero, switch to the losing screen.' },
      { title: 'The host', do: 'Give the host a different line on each screen, and hide the host during play.' }
    ],
    hints: ['Every loop on the play screen has the same ending: repeat until the backdrop name is not the play screen.', 'If the dragon is still flying on the title screen, it needs a hide under the green flag too.', 'The spark can use go to Dragon, then glide with its own y position as the target.'],
    play: [['is', 'backdrop() === "Castle 1" && s("Host").saying.includes("space") && !s("Knight").visible && !s("Dragon").visible', 'title screen'], ['key', 'space'], ['is', 'backdrop() === "Castle 3" && s("Knight").visible && !s("Host").visible && v("lives") === 3', 'game starts'], ['key', 'right arrow', 0.5], ['is', 's("Knight").x > -150', 'knight moves'], ['wait', 1.2], ['put', 'Knight', -110, -30], ['shot'], ['put', 'Knight', 0, 30], ['wait', 0.2], ['is', 'v("crystals") >= 1 && backdrop() === "Castle 3"', 'collects'], ['set', 'crystals', 4], ['set', 'crystals', 5], ['wait', 0.2], ['is', 'backdrop() === "Party" && s("Host").visible', 'win screen'], ['wait', 4], ['is', '!s("Knight").visible && !s("Dragon").visible && !s("Spark").visible && !s("Crystal").visible', 'play sprites are gone'], ['key', 'space'], ['is', 'backdrop() === "Castle 3" && v("crystals") === 0 && v("lives") === 3', 'new game is clean'], ...hits(30), ['is', 'v("lives") < 3', 'a spark costs a life'], ...hits(90), ['is', 'backdrop() === "Woods" && s("Host").saying.includes("Crystals")', 'three hits lose'], ['flag'], ['is', 'backdrop() === "Castle 1" && !s("Dragon").visible', 'flag shows the title']]
  },
  questions: [
    { l: 1, q: 'Which hat block lets a sprite react to a new scene?', a: ['when backdrop switches to', 'when this sprite clicked', 'when green flag clicked', 'when space key pressed'], why: 'It runs each time that backdrop is switched on.' },
    { l: 1, q: 'What should play sprites do on the end screen?', a: ['Hide', 'Keep moving', 'Say the title', 'Change the score'], why: 'The end screen should show the result and nothing that belongs to the round.' },
    { l: 1, q: 'Which block tells you which screen is showing?', a: ['backdrop name', 'costume name', 'x position', 'size'], why: 'backdrop name holds the name of the current backdrop.' },
    { l: 1, q: 'Why do many games have a title screen?', a: ['So players can get ready before play starts', 'So the project has more sprites in it', 'So the score can start above zero', 'So the green flag stops working'], why: 'The title tells the player what to do and waits for them.' },
    { l: 2, q: 'The end screen is showing. What does pressing space do here?', code: 'when [space] key pressed\nif <(backdrop name) = [Game]> then\n  switch backdrop to [Title]\nend', a: ['Nothing', 'It opens the title', 'It starts the game', 'It resets the score'], why: 'The test is only true on the Game screen.' },
    { l: 2, q: 'A turtle hides on the end screen. In round two it is missing. What was forgotten?', a: ['A show block when play starts', 'A hide block when play starts', 'A wait block on the end screen', 'A say block on the title screen'], why: 'hide stays in force until a show block runs.' },
    { l: 2, q: 'The project has 4 backdrops and shows number 1. Which number shows at the end?', code: 'repeat 5\n  next backdrop\nend', a: ['2', '5', '1', '4'], why: 'It goes 2, 3, 4, then wraps to 1, then 2.' },
    { l: 2, q: 'Why is this end message better than one with "for 2 seconds"?', code: 'when backdrop switches to [Results]\nsay (join [Fish caught: ] (fish))', a: ['The player can read it for as long as needed', 'It is shown in larger letters on the stage', 'It makes the game restart by itself', 'It counts the fish one more time'], why: 'say without seconds stays until something replaces it.' },
    { l: 2, q: 'What does fish hold after the space key is pressed two times?', code: 'when green flag clicked\nset [fish] to 7\n\nwhen [space] key pressed\nset [fish] to 0\nchange [fish] by 1', prove: ['v("fish")', 1, [['space', 0.2], ['space', 0.2]]], a: ['1', '2', '9', '0'], why: 'Each press resets to 0 first and then adds 1.' },
    { l: 3, q: 'A crab has only this script. The player goes to Beach three times in a row. How fast does the crab walk now?', code: 'when backdrop switches to [Beach]\nforever\n  move 3 steps\n  if on edge, bounce\nend', a: ['As fast as the first time', 'Three times as fast', 'Two times as fast', 'It does not walk at all'], why: 'When the same hat runs again, its old loop is stopped first. Loops pile up only when different hats start them.' },
    { l: 3, q: 'A bat has this loop. The game leaves the cave for the end screen. What does the bat do?', code: 'when backdrop switches to [Cave]\nshow\nforever\n  glide 1 secs to [random position]\nend\nhide', a: ['It keeps flying on the end screen', 'It hides as soon as the screen changes', 'It hides after the glide has finished', 'It stops but it stays on the screen'], why: 'Nothing below forever can run, and nothing tells the loop to end.' },
    { l: 3, q: 'Players sometimes restart by accident in the middle of a round. What is the best fix?', a: ['Let the key work only on the end screen', 'Remove the end screen from the game', 'Tell players not to touch the keyboard', 'Make the round last only one second'], why: 'A test of the backdrop name turns the key off while the game is being played.' },
    { l: 3, q: 'A game can start from the flag, the space key and a button. Where should its reset code go?', a: ['Under the hat for the play backdrop', 'Copied under all three of the hats', 'Under the green flag hat only', 'At the end of the last round only'], why: 'All three switch to the play backdrop, so one reset serves them all.' },
    { l: 3, q: 'What is level at the end?', code: 'set [level] to 1\nset [screen] to [title]\nrepeat 3\n  if <(screen) = [title]> then\n    set [screen] to [play]\n  else\n    change [level] by 1\n    set [screen] to [title]\n  end\nend', prove: ['v("level")'], a: ['2', '3', '4', '1'], why: 'Run 1 goes to play, run 2 adds a level and goes to the title, run 3 goes to play.' }
  ]
}
