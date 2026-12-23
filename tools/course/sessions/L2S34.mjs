export default {
  id: 'L2S34', title: 'Build a level', concept: 'Levels stored as data, and worlds bigger than one screen',
  goals: ['I can store the places of platforms and dangers in lists.', 'I can build a new screen from the lists when the player walks off the edge.', 'I can make a moving platform carry the player.'],
  hook: 'A big game may have two hundred levels. Nobody wrote two hundred programs. There is one program that reads two hundred little lists of places.',
  explain: [
    "**Level data** is a set of lists that belong together. One list says which screen a stone is on, one says its x and one says its y. Item 3 in all three lists describes stone number 3.",
    "One script builds any screen. It walks through the lists and makes a clone for each row that belongs to this screen. To change the level you edit numbers, not code.",
    "The stage is only 480 wide, but a world can be wider. When the player passes the right edge, add 1 to the screen number, switch the backdrop and put the player at the left edge. It feels like walking on.",
    "A **moving platform** has a speed. A player who stands on it does not move by magic. Add the platform's speed to the player's x on every pass, and the player rides along."
  ],
  why: 'Splitting the level from the program lets one person design levels while another person writes code. Real studios work that way.',
  blocks: ['item () of []', 'length of []', 'create clone of ()', 'delete this clone', 'backdrop number', 'broadcast ()', 'x position'],
  examples: [
    { title: 'Read one row of level data', code: 'go to x: (item (row) of [stone x]) y: (item (row) of [stone y])\ncreate clone of [myself]', note: 'The same row number goes into both lists.' },
    { title: 'Build only this screen', code: 'set [row] to 0\nrepeat (length of [stone room])\n  change [row] by 1\n  if <(item (row) of [stone room]) = (room)> then\n    create clone of [myself]\n  end\nend', note: 'Rows for other screens are skipped.' },
    { title: 'Walk to the next screen', code: 'if <(x position) > 225> then\n  change [room] by 1\n  set x to -215\n  broadcast [new room]\nend', note: 'Leaving on the right means arriving on the left.' }
  ],
  vocab: ['Level data: numbers that describe a level, kept apart from the code.', 'Row: the items with the same number in lists that belong together.', 'Screen flip: changing the scene when the player crosses an edge.', 'Designer: the person who decides where things go in a level.'],
  teach: ['Lay sticky notes on the floor as stones. Write their places in three columns on the board. Ask a child to rebuild the floor from the columns alone.', 'Run the build script and add one row by hand to the lists. The new stone appears with no new code.', 'Walk through the right edge without moving the player to the left. The room number races up. Let the class explain why.', 'Stand on the moving platform before the carry code is added. The platform slides away under the feet. Then add its speed to the player.'],
  watch: ['One list has more items than the others, so rows no longer match. Count the items in each list first.', 'Old stones stay when a new room starts. Clones must delete themselves when they hear the message.', 'The original sprite deletes itself or shows up as an extra stone. Give clones a variable that tells them apart.'],
  ask: ['What do you change to move one stone? One number in a list.', 'Why put the player at -215 and not at -240? At the very edge the player could flip straight back.', 'Who moves the player on a moving platform? The player adds the speed of the platform to its own x.'],
  support: 'Give the filled lists and let the child write only the loop that makes the clones.',
  stretch: 'Design a fourth room by adding rows to the lists and one more backdrop, with no other change to the code.',
  homework: 'Draw a room on squared paper and write its three lists: room, x and y.',
  easy: {
    title: 'Two-screen Walk', story: 'Jaime walks from town to the park and back. There is one snack on each screen, and a list knows where they are.', how: 'Left and right arrows walk. Leave at the edge to change the screen.',
    backdrops: ['Colorful City', 'Woods And Bench'], vars: { screen: 1, snacks: 0 }, lists: { 'snack x': [120, -20], 'still there': [1, 1] }, show: ['snacks'],
    sprites: [
      { name: 'Bus', from: 'City Bus', x: -40, y: -90, size: 60, code: `
when I receive [new screen]
if <(screen) = 1> then
  show
else
  hide
end` },
      { name: 'Snack', from: 'Donut', x: 120, y: -125, size: 45, sounds: ['Chomp'], code: `
when I receive [new screen]
go to x: (item (screen) of [snack x]) y: -125
if <(item (screen) of [still there]) = 1> then
  show
else
  hide
end

when green flag clicked
forever
  if <touching [Jaime] ?> then
    start sound [Chomp]
    change [snacks] by 1
    replace item (screen) of [still there] with 0
    hide
  end
end` },
      { name: 'Jaime', from: 'Jaime', x: -170, y: -95, size: 60, rot: 'left-right', costumes: ['jaime walking-a', 'jaime walking-b', 'jaime walking-c', 'jaime walking-d', 'jaime walking-e'], code: `
when green flag clicked
go to x: -170 y: -95
set [screen] to 1
set [snacks] to 0
replace item 1 of [still there] with 1
replace item 2 of [still there] with 1
switch backdrop to (screen)
broadcast [new screen]
forever
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by 5
    next costume
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by -5
    next costume
  end
  if <<(x position) > 215> and <(screen) = 1>> then
    set x to -205
    change [screen] by 1
    switch backdrop to (screen)
    broadcast [new screen]
  end
  if <<(x position) < -215> and <(screen) = 2>> then
    set x to 205
    change [screen] by -1
    switch backdrop to (screen)
    broadcast [new screen]
  end
end` }
    ],
    steps: [
      { title: 'Walk', do: 'Give Jaime left and right keys with walking costumes.' },
      { title: 'Cross the right edge', do: 'If x is over 215 on screen 1, jump to x -205, add 1 to screen, switch the backdrop and tell everyone.', code: 'if <<(x position) > 215> and <(screen) = 1>> then\n  set x to -205\n  change [screen] by 1\n  switch backdrop to (screen)\n  broadcast [new screen]\nend' },
      { title: 'Cross back', do: 'Do the same on the left edge of screen 2, in the other direction.' },
      { title: 'Dress each screen', do: 'The bus shows only on screen 1. The snack reads its x from the list snack x.' },
      { title: 'Remember what was eaten', do: 'After a bite, put 0 in the list still there, so the snack is gone when you come back.', code: 'replace item (screen) of [still there] with 0' }
    ],
    play: [['is', 'v("screen") === 1 && s("Bus").visible && s("Snack").x === 120', 'starts in town'], ['key', 'right arrow', 1.2], ['shot'], ['key', 'right arrow', 1.6], ['is', 'v("screen") === 2 && backdrop() === "Woods And Bench" && !s("Bus").visible', 'walks into the park'], ['is', 'v("snacks") === 1', 'ate one snack on the way'], ['is', 's("Snack").visible && s("Snack").x === -20', 'the park has its own snack'], ['put', 'Jaime', -205, -95], ['key', 'left arrow', 0.3], ['is', 'v("screen") === 1 && !s("Snack").visible', 'back in town the snack is still gone'], ['flag'], ['is', 'v("snacks") === 0 && s("Snack").visible && backdrop() === "Colorful City"', 'resets']]
  },
  tough: {
    title: 'Lost Temple', story: 'A monkey searches a temple of three rooms. Spiky hedgehogs guard the floor, one stone moves by itself, and the last door needs a key.', how: 'Left and right arrows walk. Space jumps. Leave each room on the right. In room 3 fetch the key and go to the big door.',
    backdrops: ['Jungle', 'Mountain', 'Castle 1', 'Castle 3'], vars: { room: 1, lives: 5, 'has key': 0, 'lift speed': 3 }, show: ['room', 'lives'],
    lists: { 'stone room': [1, 1, 2, 2, 3, 3, 3], 'stone x': [-70, 45, -200, 205, 120, 15, -95], 'stone y': [-95, -60, -95, -95, -95, -30, 35], 'spike room': [1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3], 'spike x': [-20, 30, 80, 130, -140, -95, -50, -5, 40, 85, 130, 200] },
    sprites: [
      { name: 'Stone', from: 'Button3', x: -70, y: -95, size: 80, costume: 'button3-a', vars: { row: 0, copy: 0 }, code: `
when green flag clicked
hide
set [copy] to 0

when I receive [new room]
if <(copy) = 1> then
  delete this clone
end
build room

define build room :: fast
set [row] to 0
set [copy] to 1
repeat (length of [stone room])
  change [row] by 1
  if <(item (row) of [stone room]) = (room)> then
    go to x: (item (row) of [stone x]) y: (item (row) of [stone y])
    create clone of [myself]
  end
end
set [copy] to 0

when I start as a clone
set [brightness] effect to (((room) * 12) - 30)
show` },
      { name: 'Spike', from: 'Hedgehog', x: 30, y: -138, size: 42, costume: 'hedgehog-e', vars: { row: 0, copy: 0 }, code: `
when green flag clicked
hide
set [copy] to 0

when I receive [new room]
if <(copy) = 1> then
  delete this clone
end
build spikes

define build spikes :: fast
set [row] to 0
set [copy] to 1
repeat (length of [spike room])
  change [row] by 1
  if <(item (row) of [spike room]) = (room)> then
    go to x: (item (row) of [spike x]) y: -138
    create clone of [myself]
  end
end
set [copy] to 0

when I start as a clone
show` },
      { name: 'Lift', from: 'Button3', x: -100, y: -95, size: 80, costume: 'button3-b', visible: false, code: `
when green flag clicked
hide
set [lift speed] to 3
forever
  if <(room) = 2> then
    change x by (lift speed)
    if <(x position) > 115> then
      set [lift speed] to -3
    end
    if <(x position) < -112> then
      set [lift speed] to 3
    end
  end
end

when I receive [new room]
if <(room) = 2> then
  go to x: -100 y: -95
  show
else
  hide
end` },
      { name: 'Key', from: 'Key', x: -95, y: 105, size: 55, visible: false, sounds: ['Collect'], code: `
when I receive [new room]
hide
set [has key] to 0
if <(room) = 3> then
  go to x: -95 y: 105
  show
  wait until <touching [Monkey] ?>
  set [has key] to 1
  start sound [Collect]
  repeat until <<(has key) = 0> or <(room) = 4>>
    go to [Monkey]
    change y by 45
  end
  hide
end` },
      { name: 'Treasure', from: 'Crystal', x: 60, y: -60, size: 300, visible: false, code: `
when green flag clicked
hide

when I receive [win]
show
forever
  turn right 3 degrees
end` },
      { name: 'Monkey', from: 'Monkey', x: -205, y: -30, size: 32, rot: 'left-right', sounds: ['Jump', 'Oops', 'Win', 'Lose'], vars: { 'speed y': 0, inside: 0, hit: 0, standing: 0 }, code: `
when green flag clicked
set [lives] to 5
set [room] to 1
enter room
forever
  walk
  fall
  if <<(standing) = 1> and <key [space] pressed?>> then
    set [speed y] to 14
    start sound [Jump]
  end
  if <touching [Spike] ?> then
    start sound [Oops]
    change [lives] by -1
    go to x: -205 y: -30
    set [speed y] to 0
    if <(lives) = 0> then
      broadcast [lose]
    end
  end
  if <<(x position) > 224> and <(room) < 3>> then
    change [room] by 1
    enter room
  end
  if <<(has key) = 1> and <<([abs] of (x position)) < 25> and <(y position) < -100>>> then
    broadcast [win]
  end
end

define enter room
switch backdrop to (room)
set [speed y] to 0
go to x: -205 y: -30
broadcast [new room]

define walk
if <key [right arrow] pressed?> then
  point in direction 90
  change x by 5
  next costume
end
if <key [left arrow] pressed?> then
  point in direction -90
  change x by -5
  next costume
end

define check solid
if <<touching [Stone] ?> or <touching [Lift] ?>> then
  set [hit] to 1
else
  set [hit] to 0
end

define fall :: fast
check solid
set [inside] to (hit)
set [standing] to 0
change [speed y] by -1
change y by (speed y)
if <(y position) < -125> then
  set y to -125
  set [speed y] to 0
  set [standing] to 1
end
check solid
if <<(speed y) < 0> and <<(hit) = 1> and <(inside) = 0>>> then
  if <touching [Lift] ?> then
    change x by (lift speed)
  end
  repeat until <(hit) = 0>
    change y by 1
    check solid
  end
  set [speed y] to 0
  set [standing] to 1
end

when I receive [win]
stop [other scripts in sprite]
set [room] to 4
switch backdrop to [Castle 3]
go to x: -40 y: -100
start sound [Win]
say (join [The temple is open! Lives left: ] (lives)) for 3 seconds
stop [all]

when I receive [lose]
stop [other scripts in sprite]
start sound [Lose]
say [The hedgehogs win this time.] for 2 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Read the map', do: 'Look at the lists stone room, stone x and stone y. Say out loud where row 3 is before you write any code.' },
      { title: 'Build a room', do: 'When it hears new room, the stone goes through all rows and clones itself for each row of this room. Old clones delete themselves first.', code: 'if <(item (row) of [stone room]) = (room)> then\n  go to x: (item (row) of [stone x]) y: (item (row) of [stone y])\n  create clone of [myself]\nend' },
      { title: 'Place the hedgehogs', do: 'The spikes need the same script with their own two lists.' },
      { title: 'Give the monkey its physics', do: 'Reuse walk and fall from your platform work. A floor sits at y -125, and stones and the lift are both solid.' },
      { title: 'Change rooms', do: 'Past x 224, add 1 to room, switch the backdrop, move the monkey to the left and send new room.' },
      { title: 'Ride the lift', do: 'The lift slides between two limits. When the monkey lands on it, add lift speed to the x of the monkey.' },
      { title: 'Spikes cost a life', do: 'A touch takes one life and sends the monkey to the start of the room. At 0 lives send lose.' },
      { title: 'Key and door', do: 'In room 3 the key follows the monkey after a touch. Standing at the big door with the key wins.' }
    ],
    hints: ['Stones from room 1 still there in room 2? The clones must hear new room too. Give clones copy = 1 and the original copy = 0.', 'If the monkey falls through the first stone, the room was built too slowly. Build it in a block that runs without screen refresh.', 'The monkey slides off the lift if you add the speed only once. It must be added on every pass while standing there.'],
    play: [['is', 'v("room") === 1 && clones("Stone") === 2 && clones("Spike") === 4', 'room 1 is built from the lists'], ['wait', 0.8], ['put', 'Monkey', 45, 20], ['wait', 0.8], ['is', 'v("standing") === 1 && Math.abs(s("Monkey").y + 8) < 8', 'stands on a stone'], ['put', 'Monkey', 80, -125], ['wait', 0.4], ['is', 'v("lives") === 4 && s("Monkey").x < -190', 'spikes cost one life and send it back'], ['put', 'Monkey', 215, -125], ['key', 'right arrow', 0.3], ['wait', 0.7], ['is', 'v("room") === 2 && backdrop() === "Mountain" && clones("Stone") === 2 && clones("Spike") === 7', 'room 2 replaces room 1'], ['is', 's("Lift").visible && v("standing") === 1', 'lift runs and the monkey stands on the first stone'], ['put', 'Monkey', -100, 0], ['wait', 0.1], ['is', '(window.dx = s("Lift").x) !== null', ''], ['put', 'Monkey', 0, -200], ['wait', 1], ['is', 'v("lives") === 3', 'the floor of room 2 is all spikes'], ['set', 'room', 3], ['put', 'Monkey', -205, -30], ['flag'], ['is', 'v("room") === 1 && v("lives") === 5 && clones("Stone") === 2', 'flag builds room 1 again'], ['set', 'room', 2], ['put', 'Monkey', 224, -125], ['key', 'right arrow', 0.1], ['wait', 0.3], ['is', 'v("room") === 3 && s("Key").visible && clones("Stone") === 3', 'room 3 has the key'], ['put', 'Monkey', 0, -120], ['wait', 0.4], ['is', 'backdrop() === "Castle 1"', 'door stays shut without the key'], ['put', 'Monkey', -95, 100], ['wait', 0.9], ['is', 'v("has key") === 1', 'key is taken'], ['shot'], ['put', 'Monkey', 0, -120], ['wait', 0.4], ['is', 'backdrop() === "Castle 3" && s("Treasure").visible', 'the key opens the door'], ['flag'], ['is', 'v("room") === 1 && v("lives") === 5 && !s("Treasure").visible && backdrop() === "Jungle"', 'plays again cleanly'], ['set', 'lives', 1], ['put', 'Monkey', 80, -125], ['wait', 0.3], ['is', 's("Monkey").saying.startsWith("The hedgehogs")', 'loses at 0 lives']]
  },
  questions: [
    { l: 1, q: 'What is level data?', a: ['Numbers that say where things go', 'The code that moves the player', 'The best score of a level', 'A sound for each level'], why: 'Level data describes the level. The code only reads it.' },
    { l: 1, q: 'Three lists hold the room, the x and the y of each stone. What describes stone 4?', a: ['Item 4 in all three lists', 'The fourth list', 'Items 1 to 4 of the x list', 'The last item of each list'], why: 'Items with the same number belong together.' },
    { l: 1, q: 'The player leaves the screen on the right. Where should it appear in the next room?', a: ['Near the left edge', 'Near the right edge', 'In the exact middle', 'At a random place'], why: 'It then feels like one long world.' },
    { l: 1, q: 'What must happen to the old clones when a new room starts?', a: ['They delete themselves', 'They move to the front', 'They change costume', 'They make more clones'], why: 'If they stay, stones from two rooms are mixed.' },
    { l: 2, q: 'How many clones does this make for room 2?', code: 'when green flag clicked\ndelete all of [stone room]\nadd 1 to [stone room]\nadd 2 to [stone room]\nadd 2 to [stone room]\nadd 3 to [stone room]\nset [made] to 0\nset [row] to 0\nrepeat (length of [stone room])\n  change [row] by 1\n  if <(item (row) of [stone room]) = 2> then\n    change [made] by 1\n    create clone of [myself]\n  end\nend', prove: ['v("made")'], a: ['2', '4', '1', '3'], why: 'Two rows have a 2 in them, so the test is true twice.' },
    { l: 2, q: 'The lift has speed 3. A monkey stands on it for 10 passes. How far does the monkey ride?', code: 'repeat 10\n  change x by (lift speed)\nend', proof: 'set [lift speed] to 3\nset x to 0\nrepeat 10\n  change x by (lift speed)\nend', prove: ['s("Cat").x'], a: ['30', '3', '13', '0'], why: 'It adds 3 on each of the 10 passes.' },
    { l: 2, q: 'You want one more stone in room 1. What do you do?', a: ['Add one item to each of the three lists', 'Copy the stone sprite and its code', 'Write a new clone script for it', 'Change the number of rooms'], why: 'The loop uses the length of the list, so it picks up the new row by itself.' },
    { l: 2, q: 'The backdrops are Beach, Cave and Tower, in that order. What shows?', code: 'set [room] to 1\nchange [room] by 1\nswitch backdrop to (room)', a: ['Cave', 'Beach', 'Tower', 'The same as before'], why: 'room is 2, and backdrop number 2 is Cave.' },
    { l: 2, q: 'What goes wrong here when the player stands at x 230?', code: 'forever\n  if <(x position) > 225> then\n    change [room] by 1\n  end\nend', a: ['The room number races up', 'The room never changes', 'The player falls down', 'The room goes back to 1'], why: 'The player is still past 225 on every pass. Move it to the left edge first.' },
    { l: 3, q: 'What is the x of the clone that this row makes?', code: 'delete all of [stone x]\nadd -70 to [stone x]\nadd 45 to [stone x]\nadd 120 to [stone x]\nset [row] to 1\nchange [row] by 1\nset x to (item (row) of [stone x])', prove: ['s("Cat").x'], a: ['45', '-70', '120', '2'], why: 'row becomes 2, and item 2 of the list is 45.' },
    { l: 3, q: 'stone x has 7 items but stone y has only 6. What happens to stone 7?', a: ['It gets an empty y, which counts as 0', 'It takes the y of stone 1', 'Scratch stops with an error', 'It is never made at all'], why: 'An item that does not exist is empty, and Scratch uses an empty value as 0 in motion blocks.' },
    { l: 3, q: 'Clones and the original both hear new room. How can only the clones delete themselves?', a: ['A variable of their own that says clone', 'A variable shared by all sprites', 'A longer wait in the original', 'A different message for each stone'], why: 'Each clone carries its own value, so the original can keep 0 while clones hold 1.' },
    { l: 3, q: 'A player rides a lift. Which design keeps the feet in place on the lift?', a: ['Add the lift speed to x while standing on it', 'Go to the middle of the lift on every pass', 'Stop the lift while somebody stands on it', 'Add the lift speed to x once, on landing'], why: 'The player moves as fast as the lift but can still walk about on it.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [text] to []\nset [room] to 1\nrepeat 2\n  if <(room) = 3> then\n    set [room] to 1\n  else\n    change [room] by 1\n  end\n  set [text] to (join (text) (room))\nend\nsay (text)', prove: ['s("Cat").saying'], a: ['23', '12', '31', '13'], why: 'Room 1 becomes 2, then 2 becomes 3. The text joins both numbers.' }
  ]
}
