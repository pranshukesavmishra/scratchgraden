export default {
  id: 'L2S50', title: 'Capstone: present and publish', concept: 'Telling the story of your project and planning version two',
  goals: ['I can show my project in one minute with a planned demo.', 'I can tell the story of the build: idea, problem, fix, result.', 'I can collect feedback in a list for version two.'],
  hook: 'Two children built equally good games. One said "um, so, this is it". The other said "watch what happens when the lights go out". Guess whose game everyone wanted to play.',
  explain: [
    "A demo needs a **path**: the few things you will show, in order. Start with the most exciting ten seconds. Never play through from the beginning and hope that something happens.",
    "People love the **story of the build**. It has four parts: what I wanted, what went wrong, how I fixed it, and what works now. Problems make the story better, so do not hide them.",
    "Make the demo **safe**. Give yourself a key that jumps to each scene, start from a clean reset and practice it twice. If something breaks, say it calmly and go on to the next scene.",
    "Then listen. Write each piece of feedback into a **version two list**. You do not have to do everything on it. But a list means that this project is not the end, only the first release."
  ],
  why: 'Inventors, scientists and game makers all have to explain their work. A good idea that nobody understands does not get built.',
  blocks: ['broadcast ()', 'switch backdrop to ()', 'add () to []', 'item () of []', 'ask () and wait', 'show list []', 'when backdrop switches to ()'],
  examples: [
    { title: 'Jump to any scene', code: 'when [right arrow] key pressed\nif <(scene) < 4> then\n  change [scene] by 1\n  broadcast [show scene]\nend\n\nwhen [left arrow] key pressed\nif <(scene) > 1> then\n  change [scene] by -1\n  broadcast [show scene]\nend', note: 'You are never stuck in the middle of a talk.' },
    { title: 'Collect feedback', code: 'ask [What should version 2 have?] and wait\nif <(length of (answer)) > 2> then\n  add (answer) to [version 2]\nend', note: 'Thank the person, write it down, decide later.' },
    { title: 'One total for many games', code: 'define finish game (points)\nchange [total] by (points)\nif <(points) > (item (game) of [best])> then\n  replace item (game) of [best] with (points)\nend', note: 'All games use the same block, so every result is saved in the same way.' }
  ],
  vocab: ['Demo path: the planned order of what you show.', 'Hub: a place from which you can enter all parts of a project.', 'Feedback: what others tell you about your work.', 'Version two: the next release, with the best ideas from the list.', 'Audience: the people who watch or play.'],
  teach: ['Give a bad demo on purpose: start slowly, get lost, say sorry often. Let the class list what to do better.', 'Every child fills in four sentences: I wanted ..., it broke when ..., I fixed it by ..., now you can ....', 'Practice in pairs with a one minute timer. The partner says one thing that was clear and one that was not.', 'Hold a real show with an audience. Each visitor leaves one line for the version two list.'],
  watch: ['The demo starts on the title and waits for a random event. Add a key that jumps to the exciting part.', 'The child reads code aloud. Ask instead: what does the player see and feel?', 'Feedback turns into an argument. The rule is: say thank you, write it down, decide later.'],
  ask: ['What do you show first? The most exciting ten seconds.', 'What are the four parts of the story? Wish, problem, fix, result.', 'Must you do everything on the version two list? No, you choose what fits your game.'],
  support: 'Let shy children record the talk as speech bubbles in the project and only press the arrow key.',
  stretch: 'Add a fourth cabinet to the arcade with one of your own older games as a mini version.',
  homework: 'Present your favorite project of the course to your family in one minute. Write down three pieces of feedback.',
  easy: {
    title: 'Demo Reel', story: 'Abby shows how she built Dragon Snack. Four scenes tell the story: the idea, the bug, the fix and the finished game.', how: 'Right and left arrows change the scene. In the last scene press F to add feedback.',
    backdrops: ['Bedroom 1', 'Castle 2', 'Mountain', 'Theater 2'], vars: { scene: 1 }, lists: { lines: ['I wanted a dragon that eats tacos.', 'My first dragon walked straight into the wall and got stuck.', 'So I made it turn around at a limit.', 'Now it hunts and grows. What should version 2 have?'], 'version 2': [] }, show: ['scene'],
    sprites: [
      { name: 'Taco', from: 'Taco', x: 0, y: -100, size: 32, visible: false, sounds: ['Chomp'], code: `
when I receive [show scene]
if <(scene) = 4> then
  go to x: 160 y: -110
  show
  repeat until <not <(scene) = 4>>
    if <touching [Dragon] ?> then
      start sound [Chomp]
      broadcast [yum]
      go to x: (pick random -40 to 200) y: -110
    end
  end
end
hide` },
      { name: 'Dragon', from: 'Dragon', x: 60, y: -60, size: 42, visible: false, rot: 'left-right', costumes: ['dragon-a', 'dragon-b'], code: `
when I receive [show scene]
set size to 42 %
point in direction 90
go to x: -30 y: -70
if <(scene) = 1> then
  hide
else
  show
end
if <(scene) = 2> then
  repeat until <not <(scene) = 2>>
    move 4 steps
  end
end
if <(scene) = 3> then
  repeat until <not <(scene) = 3>>
    move 4 steps
    if <(x position) > 170> then
      point in direction -90
    end
    if <(x position) < -40> then
      point in direction 90
    end
  end
end
if <(scene) = 4> then
  repeat until <not <(scene) = 4>>
    if <([x position] of [Taco]) > (x position)> then
      point in direction 90
    else
      point in direction -90
    end
    move 3 steps
  end
end

when I receive [yum]
switch costume to [dragon-b]
if <(size) < 60> then
  change size by 3
end
wait 0.2 seconds
switch costume to [dragon-a]` },
      { name: 'Abby', from: 'Abby', x: -180, y: -75, size: 72, costumes: ['abby-a', 'abby-b', 'abby-c'], sounds: ['Pop', 'Tada'], code: `
when green flag clicked
set [scene] to 1
delete all of [version 2]
hide list [version 2]
broadcast [show scene]

when I receive [show scene]
switch backdrop to (scene)
next costume
start sound [Pop]
say (item (scene) of [lines])
if <(scene) = 4> then
  show list [version 2]
else
  hide list [version 2]
end

when [right arrow] key pressed
if <(scene) < 4> then
  change [scene] by 1
  broadcast [show scene]
end

when [left arrow] key pressed
if <(scene) > 1> then
  change [scene] by -1
  broadcast [show scene]
end

when [f] key pressed
if <(scene) = 4> then
  ask [One idea for version 2?] and wait
  if <(length of (answer)) > 2> then
    add (answer) to [version 2]
    start sound [Tada]
    say [Thank you! It is on the list.]
  else
    say [Please say a bit more. Press F again.]
  end
end` }
    ],
    steps: [
      { title: 'Write four lines', do: 'The list lines holds one sentence for each scene: wish, problem, fix, result.' },
      { title: 'Move between scenes', do: 'The arrow keys change scene between 1 and 4 and send show scene.' },
      { title: 'Let Abby speak', do: 'On show scene she switches the backdrop to the number and says the line with the same number.', code: 'switch backdrop to (scene)\nsay (item (scene) of [lines])' },
      { title: 'Act out the bug and the fix', do: 'In scene 2 the dragon runs into the wall. In scene 3 it turns at two limits.' },
      { title: 'Show the real thing', do: 'In scene 4 the dragon follows the taco, eats it and grows a little.' },
      { title: 'Collect ideas', do: 'F asks for one idea and adds it to the list version 2.' }
    ],
    play: [['is', 'v("scene") === 1 && backdrop() === "Bedroom 1" && !s("Dragon").visible', 'starts with the idea'], ['is', 's("Abby").saying === l("lines")[0]', 'says the first line'], ['key', 'f'], ['is', 'asked() === null', 'no questions before the end'], ['key', 'right arrow'], ['wait', 4], ['is', 's("Dragon").visible && s("Dragon").x > 180', 'scene 2 shows the bug'], ['key', 'right arrow'], ['wait', 6], ['is', 's("Dragon").x < 176 && s("Dragon").x > -50 && backdrop() === "Mountain"', 'scene 3 shows the fix'], ['key', 'right arrow'], ['wait', 1], ['shot'], ['wait', 5], ['is', 's("Dragon").size > 42 && played().includes("Chomp")', 'scene 4 eats and grows'], ['key', 'right arrow'], ['is', 'v("scene") === 4', 'stops at the last scene'], ['key', 'f'], ['answer', 'fire bubbles'], ['is', 'l("version 2")[0] === "fire bubbles"', 'feedback is saved'], ['key', 'left arrow'], ['is', 'v("scene") === 3 && !s("Taco").visible', 'can go back'], ['flag'], ['is', 'v("scene") === 1 && l("version 2").length === 0', 'resets']]
  },
  tough: {
    title: 'Grand Arcade', story: 'Your last build is a whole arcade. Three cabinets, three different games and one box of tickets that keeps growing. Nibbles the host shows visitors around.', how: 'In the hall click a cabinet, or press 1, 2 or 3. H is help, C is credits, B goes back to the hall. Hold R in the hall to empty the ticket box.',
    backdrops: ['Night City With Street', 'Blue Sky', 'Urban', 'Theater 2', 'Hearts'], vars: { room: 'hall', tickets: 0, won: 0, seconds: 15, game: 0, note: 0, turn: 'show', place: 0, guess: 0, i: 0, news: '' }, lists: { best: [0, 0, 0], pattern: [] }, show: ['tickets', 'won', 'seconds'],
    stage: { sounds: ['Pop', 'Tada', 'Coin'], code: `
when green flag clicked
set [news] to [Welcome! Three cabinets are waiting.]
go to room [hall]

define go to room (name)
set [room] to (name)
if <(name) = [hall]> then
  switch backdrop to [Night City With Street]
end
if <(name) = [pop]> then
  begin game 1 [Blue Sky]
end
if <(name) = [feed]> then
  begin game 2 [Urban]
end
if <(name) = [echo]> then
  begin game 3 [Theater 2]
end
if <<(name) = [help]> or <(name) = [credits]>> then
  switch backdrop to [Hearts]
end
broadcast [new room]

define begin game (number) (picture)
set [game] to (number)
set [won] to 0
set [seconds] to 15
switch backdrop to (picture)

when I receive [new room]
if <<(room) = [pop]> or <(room) = [feed]>> then
  repeat until <<(seconds) = 0> or <<not <(room) = [pop]>> and <not <(room) = [feed]>>>>
    wait 1 seconds
    if <<(room) = [pop]> or <(room) = [feed]>> then
      change [seconds] by -1
    end
  end
  if <(seconds) = 0> then
    finish game
  end
end

when I receive [echo over]
finish game

define finish game
change [tickets] by (won)
set [news] to (join (join [You won ] (won)) [ tickets!])
if <(won) > (item (game) of [best])> then
  replace item (game) of [best] with (won)
  set [news] to (join (join [New best: ] (won)) [ tickets!])
end
start sound [Tada]
go to room [hall]

when [1] key pressed
if <(room) = [hall]> then
  go to room [pop]
end

when [2] key pressed
if <(room) = [hall]> then
  go to room [feed]
end

when [3] key pressed
if <(room) = [hall]> then
  go to room [echo]
end

when I receive [cabinet 1]
if <(room) = [hall]> then
  go to room [pop]
end

when I receive [cabinet 2]
if <(room) = [hall]> then
  go to room [feed]
end

when I receive [cabinet 3]
if <(room) = [hall]> then
  go to room [echo]
end

when [h] key pressed
if <(room) = [hall]> then
  go to room [help]
end

when [c] key pressed
if <(room) = [hall]> then
  go to room [credits]
end

when [b] key pressed
if <not <(room) = [hall]>> then
  set [news] to [Back in the hall. What next?]
  go to room [hall]
end

when [r] key pressed
if <(room) = [hall]> then
  reset timer
  wait until <<not <key [r] pressed?>> or <(timer) > 2>>
  if <key [r] pressed?> then
    set [tickets] to 0
    replace item 1 of [best] with 0
    replace item 2 of [best] with 0
    replace item 3 of [best] with 0
    set [news] to [The ticket box is empty.]
    go to room [hall]
  end
end` },
    sprites: [
      { name: 'Frame', from: 'Button3', x: -140, y: 0, size: 120, costume: 'button3-b', visible: false, vars: { n: 0 }, code: `
when green flag clicked
hide
set [n] to 0
repeat 3
  change [n] by 1
  create clone of [myself]
end
set [n] to 0

when I start as a clone
go to x: (((n) * 140) - 280) y: 30
set [color] effect to ((n) * 45)
forever
  if <(room) = [hall]> then
    show
    if <touching [mouse-pointer] ?> then
      set size to 130 %
    else
      set size to 120 %
    end
  else
    hide
  end
end

when this sprite clicked
if <(n) = 1> then
  broadcast [cabinet 1]
end
if <(n) = 2> then
  broadcast [cabinet 2]
end
if <(n) = 3> then
  broadcast [cabinet 3]
end` },
      { name: 'Sign 1', from: 'Balloon1', x: -140, y: 30, size: 42, code: `
when I receive [new room]
go to [front] layer
if <(room) = [hall]> then
  show
else
  hide
end

when this sprite clicked
broadcast [cabinet 1]` },
      { name: 'Sign 2', from: 'Taco', x: 0, y: 30, size: 48, code: `
when I receive [new room]
go to [front] layer
if <(room) = [hall]> then
  show
else
  hide
end

when this sprite clicked
broadcast [cabinet 2]` },
      { name: 'Sign 3', from: 'Drum', x: 140, y: 30, size: 75, code: `
when I receive [new room]
go to [front] layer
if <(room) = [hall]> then
  show
else
  hide
end

when this sprite clicked
broadcast [cabinet 3]` },
      { name: 'Balloon', from: 'Balloon1', x: 0, y: -170, size: 55, visible: false, sounds: ['Pop'], vars: { copy: 0, climb: 3 }, code: `
when I receive [new room]
if <(copy) = 0> then
  hide
  repeat until <not <(room) = [pop]>>
    set [copy] to 1
    create clone of [myself]
    set [copy] to 0
    wait 0.55 seconds
  end
end

when I start as a clone
switch costume to (pick random 1 to 3)
go to x: (pick random -200 to 200) y: -165
set [climb] to (pick random 2.5 to 5.0)
show
repeat until <<(y position) > 155> or <not <(room) = [pop]>>>
  change y by (climb)
  change x by ([sin] of ((timer) * 200))
end
delete this clone

when this sprite clicked
if <(copy) = 1> then
  change [won] by 1
  start sound [Pop]
  delete this clone
end` },
      { name: 'Snack', from: 'Taco', x: 0, y: 160, size: 32, visible: false, sounds: ['Crunch'], vars: { copy: 0 }, code: `
when I receive [new room]
if <(copy) = 0> then
  hide
  repeat until <not <(room) = [feed]>>
    set [copy] to 1
    create clone of [myself]
    set [copy] to 0
    wait 0.8 seconds
  end
end

when I start as a clone
go to x: (pick random -190 to 190) y: 165
show
repeat until <<(y position) < -140> or <not <(room) = [feed]>>>
  change y by -5
  turn right 4 degrees
  if <touching [Rex] ?> then
    change [won] by 1
    start sound [Crunch]
    delete this clone
  end
end
delete this clone` },
      { name: 'Rex', from: 'Dinosaur4', x: 0, y: -90, size: 75, visible: false, rot: 'left-right', costumes: ['dinosaur4-a', 'dinosaur4-d'], code: `
when I receive [new room]
hide
if <(room) = [feed]> then
  go to x: 0 y: -90
  show
  repeat until <not <(room) = [feed]>>
    if <<key [right arrow] pressed?> and <(x position) < 200>> then
      point in direction 90
      change x by 8
    end
    if <<key [left arrow] pressed?> and <(x position) > -200>> then
      point in direction -90
      change x by -8
    end
    if <((round ((timer) * 4)) mod 2) = 0> then
      switch costume to [dinosaur4-a]
    else
      switch costume to [dinosaur4-d]
    end
  end
  hide
end` },
      { name: 'Band', from: 'Drums Conga', x: -140, y: -40, size: 90, visible: false, vars: { n: 0 }, code: `
when green flag clicked
hide
set [n] to 0
repeat 3
  change [n] by 1
  create clone of [myself]
end
set [n] to 0

when I start as a clone
go to x: (((n) * 130) - 260) y: -35
set [color] effect to ((n) * 50)

when I receive [new room]
if <<(n) > 0> and <(room) = [echo]>> then
  show
else
  hide
end

when I receive [flash]
if <(n) = (note)> then
  switch costume to [Drums Conga-b]
  set size to 115 %
  set [brightness] effect to 30
  play drum ((n) + 12) for 0.25 beats
  switch costume to [Drums Conga-a]
  set size to 90 %
  set [brightness] effect to 0
end

when this sprite clicked
if <(turn) = [player]> then
  set [guess] to (n)
  broadcast [guessed]
end` },
      { name: 'Nibbles', from: 'Pico', x: 0, y: -120, size: 60, code: `
when I receive [new room]
say []
if <(room) = [hall]> then
  show
  go to x: 0 y: -110
  say (join (join (news) [ Tickets in the box: ]) (tickets)) for 4 seconds
  if <(room) = [hall]> then
    say [Click a cabinet. H is help, C is credits.]
  end
end
if <(room) = [help]> then
  go to x: 0 y: -90
  say [1: pop balloons. 2: feed Rex with the arrows. 3: repeat the drums. B: back.]
end
if <(room) = [credits]> then
  go to x: 0 y: -90
  say [Pictures and sounds: Scratch library. Design, code and tests: me!]
end
if <<(room) = [pop]> or <(room) = [feed]>> then
  hide
end
if <(room) = [echo]> then
  show
  go to x: 0 y: -130
  delete all of [pattern]
  say [Listen, then click the drums in the same order.]
  wait 1.5 seconds
  next round
end

define next round
set [turn] to [show]
say [Listen...]
add (pick random 1 to 3) to [pattern]
wait 0.5 seconds
set [i] to 0
repeat (length of [pattern])
  if <(room) = [echo]> then
    change [i] by 1
    set [note] to (item (i) of [pattern])
    broadcast [flash]
    wait 0.5 seconds
  end
end
if <(room) = [echo]> then
  set [place] to 0
  set [turn] to [player]
  say (join [Your turn! Drums: ] (length of [pattern]))
end

when I receive [guessed]
if <<(turn) = [player]> and <(room) = [echo]>> then
  set [note] to (guess)
  broadcast [flash]
  change [place] by 1
  if <(guess) = (item (place) of [pattern])> then
    if <(place) = (length of [pattern])> then
      change [won] by (length of [pattern])
      if <(length of [pattern]) = 5> then
        set [turn] to [show]
        broadcast [echo over]
      else
        next round
      end
    end
  else
    set [turn] to [show]
    say [Oh no, that was another drum.] for 1 seconds
    if <(room) = [echo]> then
      broadcast [echo over]
    end
  end
end` }
    ],
    steps: [
      { title: 'Draw the map', do: 'Six rooms: hall, pop, feed, echo, help and credits. The block go to room sets the name, the backdrop and tells everyone.' },
      { title: 'Open the hall', do: 'Three frames are clones with a number. A click sends the message of the cabinet. Keys 1, 2 and 3 do the same.' },
      { title: 'Game 1: pop', do: 'Balloon clones rise for 15 seconds. A click counts one and deletes the clone. All loops end when room changes.' },
      { title: 'Game 2: feed', do: 'Snacks fall, Rex runs with the arrow keys. A touch counts one.' },
      { title: 'Game 3: echo', do: 'Add a random drum to the list pattern and flash them all. Then compare each click with the next item.', code: 'if <(guess) = (item (place) of [pattern])> then\n  change [won] by 1\nend' },
      { title: 'One finish for all', do: 'finish game adds won to tickets, checks the best of this game and goes back to the hall.', code: 'define finish game\nchange [tickets] by (won)\nif <(won) > (item (game) of [best])> then\n  replace item (game) of [best] with (won)\nend' },
      { title: 'Keep the ticket box', do: 'Do not reset tickets on the flag. Scratch keeps the value in the project, so only holding R for 2 seconds empties the box.' },
      { title: 'Help, credits and your show', do: 'Add the two pages. Then plan a one minute demo: which game first, and which story do you tell?' }
    ],
    hints: ['If balloons fly through the hall, one loop does not ask for the room.', 'The echo game skips a drum? place must go back to 0 before each turn of the player.', 'Tickets lost after a game? Only finish game may touch tickets, and leaving with B gives none.'],
    play: [['wait', 0.2], ['is', 'v("room") === "hall" && clones("Frame") === 3 && s("Sign 1").visible && s("Nibbles").visible', 'opens in the hall'], ['is', 's("Nibbles").saying.startsWith("Welcome")', 'the host says hello'], ['wait', 4.2], ['shot'], ['key', 'h'], ['is', 'v("room") === "help" && s("Nibbles").saying.startsWith("1: pop") && !s("Sign 1").visible', 'help'], ['key', '1'], ['is', 'v("room") === "help"', 'no game starts from the help page'], ['key', 'b'], ['key', 'c'], ['is', 's("Nibbles").saying.includes("Scratch library")', 'credits'], ['key', 'b'], ['set', 'tickets', 0], ['click', 'Sign 1'], ['wait', 1.5], ['is', 'v("room") === "pop" && clones("Balloon") >= 2 && v("won") === 0', 'game 1 runs'], ['click', 'Balloon', 0], ['click', 'Balloon', 0], ['is', 'v("won") === 2', 'each balloon counts once'], ['wait', 15], ['is', 'v("room") === "hall" && v("tickets") === 2 && l("best")[0] == 2 && clones("Balloon") === 0', 'tickets are saved and the hall is clean'], ['key', '2'], ['wait', 0.3], ['is', 'v("room") === "feed" && s("Rex").visible && v("won") === 0', 'game 2 runs'], ['key', 'right arrow', 0.5], ['is', 's("Rex").x > 60', 'Rex runs'], ['set', 'won', 3], ['key', 'b'], ['wait', 0.2], ['is', 'v("room") === "hall" && v("tickets") === 2 && clones("Snack") === 0', 'leaving early gives no tickets'], ['key', '2'], ['wait', 5], ['set', 'won', 6], ['wait', 11], ['is', 'v("room") === "hall" && v("tickets") >= 8 && l("best")[1] >= 6', 'game 2 pays out'], ['is', '(window.t0 = v("tickets")) > 0', 'remember the box'], ['click', 'Frame', 2], ['wait', 2.8], ['is', 'v("room") === "echo" && v("turn") === "player" && l("pattern").length === 1', 'game 3 shows one drum'], ['set', 'pattern', [2]], ['click', 'Band', 1], ['wait', 1.9], ['is', 'v("won") === 1 && l("pattern").length === 2 && v("turn") === "player"', 'right answer, longer pattern'], ['set', 'pattern', [1, 3]], ['click', 'Band', 0], ['wait', 0.2], ['click', 'Band', 2], ['wait', 2.5], ['is', 'v("won") === 3 && l("pattern").length === 3', 'two in a row'], ['set', 'pattern', [1, 1, 1]], ['click', 'Band', 1], ['wait', 1.5], ['is', 'v("room") === "hall" && v("tickets") === window.t0 + 3 && l("best")[2] == 3', 'a wrong drum ends the game and pays 3'], ['flag'], ['wait', 0.2], ['is', 'v("tickets") === window.t0 + 3 && v("room") === "hall" && clones("Frame") === 3', 'the flag keeps the ticket box'], ['key', 'r', 0.3], ['wait', 0.2], ['is', 'v("tickets") > 0', 'a short press is safe'], ['key', 'r', 2.4], ['is', 'v("tickets") === 0 && l("best").every((q) => q == 0)', 'holding R empties the box']]
  },
  questions: [
    { l: 1, q: 'What should a demo start with?', a: ['The most exciting ten seconds', 'A long list of all blocks', 'The settings of the game', 'An excuse for the bugs'], why: 'The first moments decide whether people keep watching.' },
    { l: 1, q: 'What are the four parts of the story of a build?', a: ['Wish, problem, fix, result', 'Title, score, sound, end', 'Red, green, blue, white', 'Player, enemy, coin, door'], why: 'They tell the audience how the project really came to life.' },
    { l: 1, q: 'What is a hub?', a: ['A place that leads to all parts', 'The last level of a game', 'A sprite with many clones', 'A loop without an end'], why: 'From the hall of an arcade you can enter every game and come back.' },
    { l: 1, q: 'Someone gives you feedback that you do not like. What is a good answer?', a: ['Thank you, I will write it down', 'You played it the wrong way', 'Then build your own game', 'That is not my problem'], why: 'You can decide later. A list keeps the idea without an argument.' },
    { l: 2, q: 'scene is 4 and the right arrow is pressed twice. What is scene?', code: 'when [right arrow] key pressed\nif <(scene) < 4> then\n  change [scene] by 1\n  broadcast [show scene]\nend', a: ['4', '6', '5', '1'], why: 'The test is false at 4, so nothing changes.' },
    { l: 2, q: 'What is in the total after three games?', code: 'when green flag clicked\nset [total] to 10\nfinish game 4\nfinish game 0\nfinish game 7\n\ndefine finish game (points)\nchange [total] by (points)', prove: ['v("total")'], a: ['21', '11', '7', '10'], why: '10 plus 4 plus 0 plus 7 is 21.' },
    { l: 2, q: 'A variable is not reset on the green flag. What happens when you click the flag again?', a: ['It keeps its last value', 'It goes back to 0', 'It becomes empty', 'It is deleted'], why: 'Scratch changes a variable only when a block tells it to.' },
    { l: 2, q: 'The best list is 3, 9, 5. A player gets 7 in game 3. What is the list then?', code: 'delete all of [best]\nadd 3 to [best]\nadd 9 to [best]\nadd 5 to [best]\nif <(7) > (item 3 of [best])> then\n  replace item 3 of [best] with 7\nend', prove: ['l("best").join(", ")'], a: ['3, 9, 7', '3, 9, 5', '7, 9, 5', '3, 9, 5, 7'], why: '7 is more than 5, so item 3 is replaced.' },
    { l: 2, q: 'In the middle of your demo the hero gets stuck. What helps most?', a: ['A key that jumps to the next scene', 'A louder background song', 'Turning the computer off', 'Reading the code to the audience'], why: 'You go on calmly, and the audience still sees your best parts.' },
    { l: 3, q: 'The pattern is 2, 3, 1. The player clicks 2, 3, 3. How many clicks were right?', code: 'delete all of [pattern]\nadd 2 to [pattern]\nadd 3 to [pattern]\nadd 1 to [pattern]\nset [clicks] to 233\nset [right] to 0\nset [place] to 0\nrepeat 3\n  change [place] by 1\n  if <(letter (place) of (clicks)) = (item (place) of [pattern])> then\n    change [right] by 1\n  end\nend', prove: ['v("right")'], a: ['2', '3', '1', '0'], why: 'The first two match. The third should have been 1.' },
    { l: 3, q: 'Balloons from game 1 still fly in the hall. Which line should replace forever?', code: 'when I start as a clone\nshow\nforever\n  change y by 4\nend', a: ['repeat until room is not pop', 'repeat 15 times and then hide', 'wait until the hall is empty', 'repeat until a balloon is clicked'], why: 'The loop must end as soon as the player leaves, whatever the time is.' },
    { l: 3, q: 'Three mini games each add their points in their own way, and one of them adds twice. What is the best design?', a: ['One finish block that all games call', 'A second total for each of the games', 'A rule that players may play only once', 'A wait of one second before each change'], why: 'When only one place changes the total, there is only one place to get right.' },
    { l: 3, q: 'What does the presenter say?', code: 'delete all of [lines]\nadd [Idea] to [lines]\nadd [Bug] to [lines]\nadd [Fix] to [lines]\nset [scene] to 1\nset [talk] to []\nrepeat 5\n  set [talk] to (join (talk) (letter 1 of (item (scene) of [lines])))\n  if <(scene) < 3> then\n    change [scene] by 1\n  end\nend\nsay (talk)', prove: ['s("Cat").saying'], a: ['IBFFF', 'IBFIB', 'IBF', 'IIBBF'], why: 'The scene stops at 3, so the last line is used three times.' },
    { l: 3, q: 'Your version two list has 12 ideas and you have one week. What is the best plan?', a: ['Pick two that players asked for most, and test them', 'Start all 12 at once and finish what you can', 'Throw the list away and make a new game', 'Do the easiest ones only, and skip the tests'], why: 'A few finished and tested ideas make a real release. The rest can wait for version three.' }
  ]
}
