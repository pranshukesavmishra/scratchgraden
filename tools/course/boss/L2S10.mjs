import { C, lite, pic, star } from '../../art/draw.mjs'
import { S, letters, card, paper, wipe, born } from './kit.mjs'
// 12 rooms on a map of 4 by 3. Exits: north, east, south, west, 0 = no way
const ROOMS = [
  ['Cliff', 'A deep gap. Far across in the east you see a tunnel.', 0, 2, 5, 0], ['Echo Hall', 'Every step you take comes back three times.', 0, 3, 6, 1], ['Stone Face', 'A stone face guards the door in the east. It waits for a word.', 0, 4, 7, 2], ['Star Chamber', 'Golden light falls on a small table.', 0, 0, 8, 3],
  ['Old Camp', 'A cold fire and a torn tent. Someone was here.', 1, 0, 9, 0], ['Mushrooms', 'Blue mushrooms glow like little lamps.', 2, 7, 0, 0], ['Crossing', 'Four tunnels meet. The wind comes from the north.', 3, 0, 11, 6], ['Secret Gate', 'Daylight! But the gate is shut. It has a hole shaped like a crystal.', 4, 0, 0, 0],
  ['Entrance', 'You stand in the mouth of the cave. South leads home.', 5, 10, 0, 0], ['Wet Tunnel', 'Water drips. A can stands in the corner.', 0, 11, 0, 9], ['Bat Hall', 'Hundreds of bats sleep above you. Quiet!', 7, 12, 0, 10], ['Crystals', 'The walls sparkle in all colors.', 0, 0, 0, 11]]
const panel = pic(322, 158, (p) => paper(p, 5, 4, 312, 142, 18)), side = pic(140, 158, (p) => card(p, 5, 4, 130, 142, 18))
const bag = pic(272, 74, (p) => { card(p, 5, 4, 262, 60, 16); p.text('BAG', 34, 42, 18, '#FFE27A') })
const cell = (c, e) => pic(26, 26, (p) => p.rect(2, 2, 22, 22, 6, c, e, 2.4))
const icon = { rope: (p) => p.oval(22, 22, 14, 10, undefined, C.ink, 9).oval(22, 22, 14, 10, undefined, '#E2AE6D', 5).path('M34 26q6 6 2 12', null, '#E2AE6D', 4), oil: (p) => p.rect(9, 14, 24, 24, 5, ['#FF9A7A', '#D8503F'], C.ink, 2.6).path('M33 20L42 12', null, C.ink, 5).rect(14, 7, 12, 8, 3, '#B7AFD6', C.ink, 2.2), crystal: (p) => p.poly([[22, 4], [34, 18], [28, 40], [16, 40], [10, 18]], [lite(C.sky, 0.5), C.sky], C.ink, 2.6).line(22, 6, 22, 38, 'rgba(255,255,255,0.7)', 2), star: (p) => p.poly(star(22, 23, 19), ['#FFF6CF', '#FFC83D'], C.ink, 2.6) }
const talk = (...l) => l.flatMap((t) => [['until', 'asked() !== null', 4, 'The cave should ask what you do.'], ['answer', t], ['wait', 0.25]])
const CODE = '1133101991101121043184', SUM = [...CODE].reduce((a, d, i) => a + d * (i + 1), 0) % 10
export default {
  id: 'L2S10', title: 'Word Cave', idea: 'A world made of data: rooms, ways and things are lists, and a few verbs work in every room.',
  story: 'Deep in the cave lies a lost star. Your lamp burns only for a while, a stone face asks a riddle, and there are three ways this story can end.', how: 'Type and press Enter: go north, look, take rope, use rope, bag, save, help. Short forms like n, e, s and w work too.',
  power: [['(item (room) of [north])', 'the number of the room in the north'], ['define words of (text)', 'cuts a line into a verb and a thing'], ['pen down', 'draws the map while you walk']],
  art: { Panel: { costumes: { panel, bag } }, 'Map Cell': { costumes: { side, seen: cell(['#9C86FF', '#6B4CE8'], '#FFFFFF'), here: cell(['#FFF3B0', '#FFB92E'], '#FFFFFF'), new: cell('rgba(255,255,255,0.08)', 'rgba(255,255,255,0.35)') } }, Bag: { costumes: Object.fromEntries(Object.entries(icon).map(([k, f]) => [k, pic(44, 44, f)])) }, Glow: { costumes: { glow: pic(240, 240, (p) => p.circ(120, 120, 118, ['rgba(255,240,170,0.75)', 'rgba(255,220,120,0)', 'glow'])) } }, Ink: { costumes: letters('0123456789 ABCDEFGHIJKLMNOPRSTUVWYabcdefghijklmnopqrstuvwxyz.,!?:', '#2A1B4E') } },
  backdrops: ['Crystal Cave'],
  vars: { room: 9, light: 25, verb: '', thing: '', message: '', state: 'play', i: 0, k: 0, line: '', word: '', bridge: 0, door: 0, next: 0, code: '', check: 0, steps: 0, row: 0, seen: 0 },
  lists: { title: ROOMS.map((r) => r[0]), story: ROOMS.map((r) => r[1]), north: ROOMS.map((r) => r[2]), east: ROOMS.map((r) => r[3]), south: ROOMS.map((r) => r[4]), west: ROOMS.map((r) => r[5]), visited: Array(12).fill(0), things: ['rope', 'oil', 'crystal', 'star'], place: [5, 10, 12, 4], 'first place': [5, 10, 12, 4], lines: [] },
  stage: { sounds: ['Win', 'Lose', 'Collect', 'Pop', 'Oops', 'Magic Spell'], code: `
when green flag clicked
start the story
broadcast [draw]
repeat until <not <(state) = [play]>>
  ask [What do you do?] and wait
  words of (answer)
  obey
  if <<(light) < 1> and <(state) = [play]>> then
    set [state] to [dark]
    set [message] to [The lamp goes out. Kind bats lead you home. You lost, but you have a story to tell!]
    start sound [Lose]
  end
  broadcast [draw]
end

define start the story :: fast
set [state] to [play]
set [room] to 9
set [light] to 25
set [bridge] to 0
set [door] to 0
set [steps] to 0
set [i] to 1
repeat 12
  replace item (i) of [visited] with 0
  replace item (i) of [place] with (item (i) of [first place])
  change [i] by 1
end
describe the room

define describe the room :: fast
replace item (room) of [visited] with 1
set [message] to (join (item (room) of [story]) [ ])
set [i] to 1
repeat 4
  if <(item (i) of [place]) = (room)> then
    set [message] to (join (message) (join (join [Here is: ] (item (i) of [things])) [. ]))
  end
  change [i] by 1
end
set [message] to (join (message) [Ways:])
name a way [north] (item (room) of [north])
name a way [east] (item (room) of [east])
name a way [south] (item (room) of [south])
name a way [west] (item (room) of [west])

define name a way (name) (number) :: fast
if <(number) > 0> then
  set [message] to (join (message) (join [ ] (name)))
end

define words of (text) :: fast
set [verb] to []
set [thing] to []
set [k] to 0
set [i] to 1
repeat (length of (text))
  if <<(letter (i) of (text)) = [ ]> and <(k) = 0>> then
    set [k] to 1
  else
    if <(k) = 0> then
      set [verb] to (join (verb) (letter (i) of (text)))
    else
      set [thing] to (join (thing) (letter (i) of (text)))
    end
  end
  change [i] by 1
end

define obey :: fast
set [message] to [I do not know that word. Type help.]
if <(length of (verb)) = 1> then
  set [thing] to (verb)
  set [verb] to [go]
end
if <(verb) = [go]> then
  go somewhere
end
if <(verb) = [look]> then
  describe the room
end
if <(verb) = [take]> then
  take something
end
if <(verb) = [use]> then
  use something
end
if <(verb) = [say]> then
  answer the stone
end
if <(verb) = [bag]> then
  set [message] to (join (join [Your lamp burns for ] (light)) [ more steps. The things in your bag lie below.])
end
if <(verb) = [help]> then
  set [message] to [Words: go north, look, take rope, use rope, say something, bag, save, load.]
end
if <(verb) = [save]> then
  make the code
end
if <(verb) = [load]> then
  read the code
end

define go somewhere :: fast
set [next] to 0
set [k] to (letter 1 of (thing))
if <(k) = [n]> then
  set [next] to (item (room) of [north])
end
if <(k) = [e]> then
  set [next] to (item (room) of [east])
end
if <(k) = [s]> then
  set [next] to (item (room) of [south])
end
if <(k) = [w]> then
  set [next] to (item (room) of [west])
end
if <<(room) = 9> and <(k) = [s]>> then
  go home
else
  if <(next) = 0> then
    set [message] to [There is no way.]
    start sound [Oops]
  else
    if <<<(room) = 1> and <(next) = 2>> and <(bridge) = 0>> then
      set [message] to [The gap is too wide. A rope would help.]
    else
      if <<<(room) = 3> and <(next) = 4>> and <(door) = 0>> then
        set [message] to [The face asks: What has a mouth but never eats? Type say and your answer.]
      else
        set [room] to (next)
        change [light] by -1
        change [steps] by 1
        start sound [Pop]
        describe the room
      end
    end
  end
end

define go home :: fast
if <(item 4 of [place]) = 0> then
  set [state] to [home]
  set [message] to [You carry the star out into the sun. Everybody cheers! But who opens the secret gate?]
  start sound [Win]
else
  set [state] to [empty]
  set [message] to [You walk home without the star. Maybe tomorrow?]
end

define take something :: fast
set [i] to (item # of (thing) in [things])
if <<(i) > 0> and <(item (i) of [place]) = (room)>> then
  replace item (i) of [place] with 0
  set [message] to (join (join [You take the ] (thing)) [.])
  start sound [Collect]
else
  set [message] to [You can not see that here.]
end

define use something :: fast
set [i] to (item # of (thing) in [things])
set [message] to [That does not help here.]
if <<(i) = 0> or <not <(item (i) of [place]) = 0>>> then
  set [message] to [You do not have that.]
else
  if <<(i) = 1> and <(room) = 1>> then
    set [bridge] to 1
    replace item 1 of [place] with 99
    set [message] to [You tie the rope across the gap. The way east is open.]
    start sound [Magic Spell]
  end
  if <(i) = 2> then
    change [light] by 20
    replace item 2 of [place] with 99
    set [message] to [The lamp burns bright again.]
    start sound [Magic Spell]
  end
  if <<(i) = 3> and <(room) = 8>> then
    set [state] to [gate]
    set [message] to [The crystal fits! The gate opens and a new land lies in front of you.]
    if <(item 4 of [place]) = 0> then
      set [state] to [legend]
      set [message] to [Gate open, star in your hand: you are a legend of the cave!]
    end
    start sound [Win]
  end
end

define answer the stone :: fast
set [message] to [Nobody listens.]
if <(room) = 3> then
  if <(thing) contains [river] ?> then
    set [door] to 1
    set [message] to [The face smiles. The door in the east is open.]
    start sound [Magic Spell]
  else
    set [message] to [Wrong, says the face. Think of water.]
    start sound [Oops]
  end
end

define make the code :: fast
set [seen] to 0
set [i] to 1
repeat 12
  set [seen] to (((seen) * 2) + (item (i) of [visited]))
  change [i] by 1
end
set [code] to (join ((room) + 10) (join ((light) + 10) (join (bridge) (door))))
set [i] to 1
repeat 4
  set [code] to (join (code) ((item (i) of [place]) + 100))
  change [i] by 1
end
set [code] to (join (code) ((seen) + 1000))
add up (code)
set [message] to (join (join [Write down: load ] (code)) (check))

define add up (digits) :: fast
set [check] to 0
set [i] to 1
repeat 22
  change [check] by ((letter (i) of (digits)) * (i))
  change [i] by 1
end
set [check] to ((check) mod 10)

define read the code :: fast
add up (thing)
if <not <<(length of (thing)) = 23> and <(letter 23 of (thing)) = (check)>>> then
  set [message] to [This code is wrong.]
  start sound [Oops]
else
  set [room] to ((join (letter 1 of (thing)) (letter 2 of (thing))) - 10)
  set [light] to ((join (letter 3 of (thing)) (letter 4 of (thing))) - 10)
  set [bridge] to (letter 5 of (thing))
  set [door] to (letter 6 of (thing))
  set [i] to 1
  repeat 4
    set [k] to (((i) * 3) + 4)
    replace item (i) of [place] with ((join (letter (k) of (thing)) (join (letter ((k) + 1) of (thing)) (letter ((k) + 2) of (thing)))) - 100)
    change [i] by 1
  end
  set [seen] to ((join (join (letter 19 of (thing)) (letter 20 of (thing))) (join (letter 21 of (thing)) (letter 22 of (thing)))) - 1000)
  set [i] to 12
  repeat 12
    replace item (i) of [visited] with ((seen) mod 2)
    set [seen] to ([floor] of ((seen) / 2))
    change [i] by -1
  end
  describe the room
end` },
  sprites: [
    { name: 'Panel', from: 'Panel', x: -74, y: 92, costume: 'panel' }, { name: 'Bag Card', from: 'Panel', x: 90, y: -36, costume: 'bag' },
    { name: 'Glow', from: 'Glow', x: -170, y: -58, size: 100, code: `
when green flag clicked
forever
  set size to ((40 + ((light) * 2)) + (([sin] of ((timer) * 300)) * 3)) %
  set [ghost] effect to (20 + (60 - ((light) * 2)))
end` },
    { name: 'Pixel', from: 'Pixel', x: -170, y: -62, size: 92, costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], rot: 'left-right', code: `
when I receive [draw]
switch costume to [pixel-idle]
if <<<(state) = [home]> or <(state) = [legend]>> or <(state) = [gate]>> then
  switch costume to [pixel-cheer]
end
if <(state) = [dark]> then
  switch costume to [pixel-hurt]
end` },
    { name: 'Map', from: 'Map Cell', x: 164, y: 92, costume: 'side', vars: { copy: 0, id: 0 }, code: `
when I receive [draw]
if <(copy) = 1> then
  delete this clone
end
draw the map

define draw the map :: fast
hide
erase all
go to x: 164 y: 92
switch costume to [side]
stamp
set pen size to 5
set pen color to [#c9bcff]
set [copy] to 1
set [id] to 1
repeat 12
  go to x: (((((id) - 1) mod 4) * 28) + 122) y: (128 - (([floor] of (((id) - 1) / 4)) * 28))
  switch costume to [new]
  if <(item (id) of [visited]) = 1> then
    switch costume to [seen]
    draw a way (item (id) of [north]) 0
    draw a way (item (id) of [east]) 90
    draw a way (item (id) of [south]) 180
    draw a way (item (id) of [west]) -90
  end
  if <(id) = (room)> then
    switch costume to [here]
  end
  create clone of [myself]
  change [id] by 1
end
set [copy] to 0

define draw a way (number) (turn) :: fast
if <(number) > 0> then
  pen down
  point in direction (turn)
  move 28 steps
  move -28 steps
  pen up
end

when I start as a clone
show`, rot: "don't rotate" },
    { name: 'Lamp Bar', from: 'Meter', x: 164, y: 40, costume: 'm12', code: `
when I receive [draw]
if <(light) > 40> then
  switch costume to [m20]
else
  switch costume to (join [m] (round ((light) / 2)))
end` },
    { name: 'Bag', from: 'Bag', x: -90, y: -76, costume: 'rope', vars: { copy: 0, id: 0 }, visible: false, code: `
when I receive [draw]
if <(copy) = 1> then
  delete this clone
end
hide
open the bag

define open the bag :: fast
set [copy] to 1
set [id] to 1
repeat 4
  if <(item (id) of [place]) = 0> then
    set size to 90 %
    go to x: (((id) * 48) - 14) y: -33
    switch costume to (id)
    create clone of [myself]
  end
  if <(item (id) of [place]) = (room)> then
    set size to 120 %
    go to x: -92 y: -84
    switch costume to (id)
    create clone of [myself]
  end
  change [id] by 1
end
set [copy] to 0

when I start as a clone
show` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0, col: 0 }, give: S(wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  break (message) into lines of 27
  write the page
end

define break (text) into lines of (wide) :: fast
delete all of [lines]
add (join (item (room) of [title]) [:]) to [lines]
set [line] to []
set [word] to []
set [n] to 1
repeat ((length of (text)) + 1)
  if <<(letter (n) of (text)) = [ ]> or <(n) > (length of (text))>> then
    if <((length of (line)) + (length of (word))) > (wide)> then
      add (line) to [lines]
      set [line] to []
    end
    set [line] to (join (line) (join (word) [ ]))
    set [word] to []
  else
    set [word] to (join (word) (letter (n) of (text)))
  end
  change [n] by 1
end
add (line) to [lines]

define write the page :: fast
set size to 50 %
set [copy] to 1
set [row] to 1
repeat (length of [lines])
  set [col] to 1
  repeat (length of (item (row) of [lines]))
    if <not <(letter (col) of (item (row) of [lines])) = [ ]>> then
      go to x: (((col) * 10.2) - 220) y: (172 - ((row) * 21))
      switch costume to (letter (col) of (item (row) of [lines]))
      create clone of [myself]
    end
    change [col] by 1
  end
  change [row] by 1
end
set [copy] to 0` },
  ],
  steps: [
    { title: 'Rooms as lists', do: 'Every room has a number. The lists title and story tell about it. The lists north, east, south and west hold the number of the next room, or 0 for a wall.' },
    { title: 'Verb and thing', do: 'Read the typed line letter by letter. Everything before the first space is the verb, the rest is the thing. A single letter such as n means go n.' },
    { title: 'Go', do: 'The first letter of the thing decides which list to read. 0 means there is no way. Each step costs the lamp one point of light.', code: 'if <(k) = [n]> then\n  set [next] to (item (room) of [north])\nend' },
    { title: 'Things and the bag', do: 'The list place knows where each thing lies: a room number, 0 for your bag, 99 for used up. take changes the number to 0 if you are in the right room.' },
    { title: 'Use', do: 'The rope works only at the cliff, the oil everywhere, the crystal only at the gate. Say clearly why something does not help.' },
    { title: 'The riddle door', do: 'The way east of the stone face needs door to be 1. Only the right answer after say opens it.' },
    { title: 'A map that grows', do: 'Mark every room you enter in visited. Draw a cell for it at column (id - 1) mod 4 and lines to its exits. So players see where a way is still open.' },
    { title: 'Save code', do: 'Glue all important numbers together, always with the same number of digits. Add 10 or 100 to keep the zeros. The last digit is a check, so typing mistakes are found.', code: 'set [code] to (join ((room) + 10) ((light) + 10))' },
    { title: 'Three endings', do: 'The light ends, you go home, or you open the secret gate. With the star in your bag, each of the last two is better.' },
  ],
  hints: ['A way leads to the wrong room? Draw the 12 rooms on paper and check the numbers in both directions.', 'take works from far away? Compare place with room, not only with 0.', 'The loaded game is strange? Count the digits: every part must always have the same length.', 'item # of gives 0 if the thing is not in the list. Test that first.'],
  extra: ['Add a dragon that only sleeps when you say something nice.', 'Write a second riddle and choose one by chance.', 'Add four more rooms. Which lists must grow?'],
  goals: [
    { medal: 'bronze', step: 3, text: 'You walk from room to room', test: [['wait', 0.4], ...talk('go north'), ['is', 'v("room") == 5', 'North of the entrance is room 5, the Old Camp.'], ...talk('s'), ['is', 'v("room") == 9', 'The short form s should lead back.'], ...talk('go west'), ['is', 'v("room") == 9', 'Where no way is, you should stay.'], ['is', 'v("light") == 23', 'Two steps should cost 2 points of light.']] },
    { medal: 'bronze', step: 4, text: 'Things can be taken only where they are', test: [['wait', 0.4], ...talk('take rope'), ['is', 'l("place")[0] == 5', 'The rope is not in the entrance.'], ...talk('n', 'take rope'), ['is', 'l("place")[0] == 0', 'In room 5 take rope should put it into the bag: place 0.']] },
    { medal: 'silver', step: 5, text: 'The rope opens the way over the gap', test: [['wait', 0.4], ...talk('n', 'take rope', 'n', 'e'), ['is', 'v("room") == 1', 'Without a bridge you must stay at the cliff.'], ...talk('use rope', 'e'), ['is', 'v("room") == 2 && v("bridge") == 1', 'After use rope the way east should be open.']] },
    { medal: 'silver', step: 6, text: 'The stone face wants the right word', test: [['wait', 0.4], ...talk('n', 'take rope', 'n', 'use rope', 'e', 'e', 'e'), ['is', 'v("room") == 3', 'The door should be shut.'], ...talk('say pizza', 'e'), ['is', 'v("room") == 3', 'A wrong answer must not open it.'], ...talk('say a river', 'e'), ['is', 'v("room") == 4', 'The river is right, the door should open.']] },
    { medal: 'silver', step: 7, text: 'The map remembers where you were', test: [['wait', 0.4], ...talk('e', 'e', 'n'), ['is', 'l("visited").map(Number).join("") === "000000101110"', 'Rooms 7, 9, 10 and 11 should be marked in visited.'], ['is', 'clones("Map") === 12 && ink() > 100', 'The map should show 12 cells and lines for the ways.']] },
    { medal: 'gold', step: 8, text: 'A save code brings everything back', test: [['wait', 0.4], ...talk('n', 'take rope', 'n', 'use rope', 'save'), ['is', '/\\d{23}/.test(v("message"))', 'A code with 23 digits should be shown.'], ['flag'], ['wait', 0.4], ['until', 'asked() !== null', 3, 'The story should start again.'], ...talk('load ' + CODE + (SUM + 1) % 10), ['is', 'v("room") == 9', 'A code with a wrong last digit must change nothing.'], ...talk('load ' + CODE + SUM), ['is', 'v("room") == 1 && v("light") == 23 && v("bridge") == 1 && l("visited").map(Number).join("") === "100010001000"', 'The right code should bring back room, light, bridge and map.']] },
    { medal: 'gold', step: 9, text: 'Star and crystal together make a legend', test: [['wait', 0.4], ...talk('e', 'take oil', 'use oil', 'e', 'e', 'take crystal', 'w', 'n', 'n', 'say river', 'e', 'take star', 's', 'use crystal'), ['is', 'v("state") === "legend"', 'Through the secret gate with the star: this is the best ending.']] },
  ],
  play: [['wait', 0.5], ...talk('n', 'take rope', 'n', 'use rope', 'e', 's', 'e', 's', 'e', 'take crystal', 'w', 'w'), ['wait', 0.3], ['shot'], ...talk('e', 'n', 'n', 'e'), ['wait', 0.3], ['shot'], ...talk('save'), ['wait', 0.2], ['is', '/\\d{23}/.test(v("message"))', 'code'], ['shot'], ['flag'], ['wait', 0.4], ...talk('s'), ['is', 'v("state") === "empty"', 'home without the star'], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.4], ...talk(...Array(26).fill(0).map((_, i) => (i % 2 ? 's' : 'n'))), ['is', 'v("state") === "dark"', 'the lamp goes out'], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.4], ['is', 'v("room") == 9 && v("light") == 25 && l("place")[0] == 5', 'plays again']],
}
