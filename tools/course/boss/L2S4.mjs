import { C, pic } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
import { more } from '../../art/scenes.mjs'
import { S, letters, button, card, put, write, wipe, born } from './kit.mjs'
const fit = (q, k) => pic(60, 60, (p) => put(p, { ...q, cx: q.w / 2, cy: q.h / 2 }, 30, 30, k)), R = more['River Friends'].costumes
const bar = pic(480, 40, (p) => card(p, 6, 4, 468, 30, 14, ['#3A2C72', '#241A4E']))
const LOSE = 'v("play") == "lost"', side = (k) => `Math.floor(v("state") / ${2 ** k}) % 2`
const go = [['wait', 0.2], ['key', 'space', 0.1], ['until', 'v("play") != "rowing"', 4, 'The boat should reach the other bank.'], ['wait', 0.2]]
const ride = (...ids) => [['clickall', 'Friend', `[${ids.map((i) => i - 1)}]`], ...go]
const ONE = [[2], [], [1], [2], [3], [], [2]]
export default {
  id: 'L2S4', title: 'River Crossing', idea: 'The whole riddle is one number: each friend adds 0 or its own value, so the computer can search through all states.',
  story: 'The fox chases the hen, and the hen picks the corn. Your boat is small, so somebody always waits on the bank. Who may stay alone with whom?', how: 'Click a friend to get in or out of the boat. Space or a click on the boat rows. U takes a move back, H lets the computer play the best way, N changes the riddle.',
  power: [['define safe (s)', 'an own block that checks one state'], ['add (s) to [queue]', 'lists as a waiting line'], ['create clone of [myself]', 'one clone for each friend']],
  art: { Friends: { costumes: { fox: fit(R.fox, 1), hen: fit(R.hen, 1), corn: fit(R.corn, 1), slime: fit(cast.Slime.costumes['slime-a'], 0.95), chip: fit(cast.Chip.costumes['chip-a'], 0.95) } }, Bar: { costumes: { bar } }, Buttons: { costumes: { undo: button('Undo', C.slate), help: button('Best way', C.violet, 116), next: button('Riddle 2', C.pink, 116), first: button('Riddle 1', C.pink, 116) } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWY:!<>') } },
  backdrops: ['River Bank'],
  vars: { state: 0, riddle: 1, friends: 3, room: 1, moves: 0, play: 'think', ok: 1, note: '', aboard: 0, s: 0, t: 0, i: 0, j: 0, k: 0, 'boat side': 0, helped: 0, best: 7, bit: 0, goal: 15 },
  lists: { value: [1, 2, 4, 8, 16, 32, 64], strong: [1, 2, 3, 1], weak: [2, 3, 4, 5], load: [0, 0, 0, 0, 0], history: [], queue: [], came: [], way: [], rules: ['FOX > HEN > CORN', 'FOX > HEN > CORN < SLIME   FOX > CHIP'] },
  stage: { sounds: ['Win', 'Lose', 'Splash', 'Pop', 'Oops'], give: `
when [space] key pressed
broadcast [row]

when [u] key pressed
broadcast [undo]

when [h] key pressed
broadcast [help]

when [n] key pressed
broadcast [next riddle]

when I receive [next riddle]
set [riddle] to (3 - (riddle))
broadcast [new game]`, code: `
when green flag clicked
set [riddle] to 1
broadcast [new game]

when I receive [new game]
get ready
broadcast [draw]

define get ready :: fast
set [friends] to (((riddle) * 2) + 1)
set [room] to (riddle)
set [state] to 0
set [moves] to 0
set [helped] to 0
set [play] to [think]
set [note] to (item (riddle) of [rules])
delete all of [history]
empty the boat
set [goal] to ((item ((friends) + 2) of [value]) - 1)
find the best way
set [best] to (length of [way])

define empty the boat :: fast
set [aboard] to 0
set [k] to 1
repeat 5
  replace item (k) of [load] with 0
  change [k] by 1
end

define look at (n) in (number) :: fast
set [bit] to (([floor] of ((number) / (item (n) of [value]))) mod 2)

define flip (n) :: fast
look at (n) in (t)
change [t] by ((item (n) of [value]) * (1 - ((bit) * 2)))

define safe (number) :: fast
look at 1 in (number)
set [boat side] to (bit)
set [ok] to 1
set [k] to 1
repeat ((riddle) * 2)
  look at ((item (k) of [strong]) + 1) in (number)
  if <not <(bit) = (boat side)>> then
    look at ((item (k) of [weak]) + 1) in (number)
    if <not <(bit) = (boat side)>> then
      set [ok] to 0
    end
  end
  change [k] by 1
end

when I receive [row]
if <(play) = [think]> then
  add (state) to [history]
  change [moves] by 1
  set [play] to [rowing]
  put the load across
  start sound [Splash]
  broadcast [draw]
  wait 1.1 seconds
  empty the boat
  check the banks
  broadcast [draw]
end

define put the load across :: fast
set [t] to (state)
flip 1
set [i] to 1
repeat (friends)
  if <(item (i) of [load]) > 0> then
    flip ((i) + 1)
  end
  change [i] by 1
end
set [state] to (t)

define check the banks :: fast
set [play] to [think]
set [note] to (join (join (join [MOVES: ] (moves)) [   BEST: ]) (best))
safe (state)
if <(ok) = 0> then
  set [play] to [lost]
  set [note] to [OH NO! TAKE THAT MOVE BACK!]
  start sound [Oops]
end
if <(state) = (goal)> then
  set [play] to [won]
  set [note] to (join (join (join [ALL SAFE! MOVES: ] (moves)) [   BEST: ]) (best))
  start sound [Win]
end

when I receive [undo]
if <<not <(play) = [rowing]>> and <(length of [history]) > 0>> then
  set [state] to (item (length of [history]) of [history])
  delete (length of [history]) of [history]
  change [moves] by -1
  start sound [Pop]
  empty the boat
  check the banks
  broadcast [draw]
end

define find the best way :: fast
delete all of [queue]
delete all of [came]
delete all of [way]
repeat 64
  add -1 to [came]
end
add (state) to [queue]
replace item ((state) + 1) of [came] with (state)
repeat until <(length of [queue]) = 0>
  set [s] to (item 1 of [queue])
  delete 1 of [queue]
  set [i] to 1
  repeat ((friends) + 1)
    set [j] to (i)
    repeat (((friends) + 2) - (i))
      try (i) and (j)
      change [j] by 1
    end
    change [i] by 1
  end
end
walk back from the goal

define try (a) and (b) :: fast
if <not <<(room) = 1> and <<(a) > 1> and <(b) > (a)>>>> then
  look at 1 in (s)
  set [boat side] to (bit)
  look at (a) in (s)
  if <(bit) = (boat side)> then
    look at (b) in (s)
    if <(bit) = (boat side)> then
      set [t] to (s)
      flip 1
      if <(a) > 1> then
        flip (a)
      end
      if <(b) > (a)> then
        flip (b)
      end
      safe (t)
      if <<(ok) = 1> and <(item ((t) + 1) of [came]) = -1>> then
        replace item ((t) + 1) of [came] with (s)
        add (t) to [queue]
      end
    end
  end
end

define walk back from the goal :: fast
set [t] to (goal)
if <(item ((t) + 1) of [came]) > -1> then
  repeat until <(t) = (state)>
    insert (t) at 1 of [way]
    set [t] to (item ((t) + 1) of [came])
  end
end

when I receive [help]
if <(play) = [lost]> then
  broadcast [undo] and wait
end
if <(play) = [think]> then
  set [helped] to 1
  find the best way
  repeat until <<(length of [way]) = 0> or <not <(play) = [think]>>>
    empty the boat
    load the boat for (item 1 of [way])
    delete 1 of [way]
    broadcast [draw]
    wait 0.5 seconds
    broadcast [row] and wait
    wait 0.3 seconds
  end
end

define load the boat for (next) :: fast
set [i] to 1
repeat (friends)
  look at ((i) + 1) in (state)
  set [s] to (bit)
  look at ((i) + 1) in (next)
  if <not <(bit) = (s)>> then
    change [aboard] by 1
    replace item (i) of [load] with (aboard)
  end
  change [i] by 1
end` },
  sprites: [
    { name: 'Bar', from: 'Bar', x: 0, y: 160 },
    { name: 'Pixel', from: 'Pixel', x: -62, y: -56, size: 58, costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], rot: 'left-right', code: `
when I receive [draw]
switch costume to [pixel-idle]
if <(play) = [won]> then
  switch costume to [pixel-cheer]
end
if <(play) = [lost]> then
  switch costume to [pixel-hurt]
end
if <((state) mod 2) = 0> then
  glide 1 secs to x: -62 y: -56
else
  glide 1 secs to x: 62 y: -56
end` },
    { name: 'Friend', from: 'Friends', x: -200, y: 6, size: 88, rot: "don't rotate", vars: { id: 0, side: 0, hurry: 0.3 }, lists: { 'bank x': [205, 158, 205, 158, 205], 'bank y': [30, -4, -36, -64, -96] }, sounds: ['Pop'], code: `
when I receive [new game]
if <(id) > 0> then
  delete this clone
end
hide
bring all friends

define bring all friends :: fast
repeat (((riddle) * 2) + 1)
  change [id] by 1
  switch costume to (id)
  go to x: (0 - (item (id) of [bank x])) y: (item (id) of [bank y])
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show

when I receive [draw]
if <(id) > 0> then
  find my side
  if <(item (id) of [load]) > 0> then
    glide (hurry) secs to x: ((((side) * 124) - 146) + ((item (id) of [load]) * 56)) y: -62
  else
    glide 0.3 secs to x: ((((side) * 2) - 1) * (item (id) of [bank x])) y: (item (id) of [bank y])
  end
end

define find my side :: fast
set [side] to (([floor] of ((state) / (item ((id) + 1) of [value]))) mod 2)
set [hurry] to 0.3
if <(play) = [rowing]> then
  set [hurry] to 1
end

when this sprite clicked
find my side
if <<(play) = [think]> and <(side) = ((state) mod 2)>> then
  if <(item (id) of [load]) > 0> then
    replace item (id) of [load] with 0
    change [aboard] by -1
  else
    if <(aboard) < (room)> then
      change [aboard] by 1
      replace item (id) of [load] with (1 + <[load] contains 1 ?>)
    end
  end
  start sound [Pop]
  broadcast [draw]
end` },
    { name: 'Boat', from: 'Boat', x: -62, y: -84, rot: "don't rotate", code: `
when I receive [draw]
if <((state) mod 2) = 0> then
  glide 1 secs to x: -62 y: -84
else
  glide 1 secs to x: 62 y: -84
end

when this sprite clicked
broadcast [row]` },
    { name: 'Buttons', from: 'Buttons', x: -160, y: -160, size: 78, visible: false, vars: { id: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 3
  change [id] by 1
  switch costume to (id)
  go to x: (((id) * 110) - 220) y: -158
  create clone of [myself]
end

when I start as a clone
show

when I receive [new game]
if <(id) = 3> then
  switch costume to ((riddle) + 2)
end

when this sprite clicked
if <(id) = 1> then
  broadcast [undo]
end
if <(id) = 2> then
  broadcast [help]
end
if <(id) = 3> then
  broadcast [next riddle]
end` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write (note) at (0 - ((length of (note)) * 6.6)) 158 size 62
end` },
  ],
  steps: [
    { title: 'One number for all', do: 'The boat is worth 1, fox 2, hen 4, corn 8. Add the values of all who are on the right bank: that number is state. 0 means nobody has crossed, 15 means all have.' },
    { title: 'Read one friend', do: 'Divide state by the value, round down, and take mod 2: 0 is the left bank, 1 is the right bank. Friends use this to find their place.', code: 'set [bit] to (([floor] of ((number) / (item (n) of [value]))) mod 2)' },
    { title: 'In and out of the boat', do: 'A click puts a friend into the boat if it stands on the side of the boat and there is room. A second click takes it out.' },
    { title: 'Row across', do: 'Flip the boat and all who sit in it: add the value if they were left, take it away if they were right. Count a move and keep the old state in history.' },
    { title: 'Check both banks', do: 'Go through the lists strong and weak. If both stand on the same bank and the boat is on the other one, it goes wrong.', code: 'if <not <(bit) = (boat side)>> then\n  set [ok] to 0\nend' },
    { title: 'Undo', do: 'Take the last number from history and make it state again. One number brings back the whole picture.' },
    { title: 'Search all ways', do: 'Put the state into queue. Take the first one out, try every trip from it, and add each new safe state at the end. In came, remember from where you got there.' },
    { title: 'Walk back', do: 'Start at the goal and follow came back to the state of now. Put each number in front of the list way. That is the shortest way, and its length is best.', code: 'insert (t) at 1 of [way]\nset [t] to (item ((t) + 1) of [came])' },
    { title: 'Riddle 2', do: 'Now five friends, four rules and a boat for two. If your blocks use friends, room and the lists, nothing else has to change.' },
  ],
  hints: ['Click your block look at with small numbers and check bit. State 5 means: boat and hen are on the right.', 'The search never ends? Mark a state in came before you add it to the queue.', 'If the best way is empty, some rule is too strict. Try it with one rule only.', 'Friends jump to wrong places? They must read state after the boat has started, not before.'],
  extra: ['Write a third riddle: change the lists strong and weak.', 'Show who chases whom with an arrow when a move goes wrong.', 'Show how many different states the search has looked at.'],
  goals: [
    { medal: 'bronze', step: 4, text: 'The hen crosses the river with you', test: [['wait', 0.6], ...ride(2), ['is', 'v("state") == 5 && v("moves") == 1', 'Boat 1 and hen 4 on the right make state 5.'], ['is', 's("Boat").x > 30 && all("Friend")[1].x > 100', 'Boat and hen should be on the right side.']] },
    { medal: 'bronze', step: 3, text: 'The small boat has room for one', test: [['wait', 0.6], ['clickall', 'Friend', '[1, 0]'], ['wait', 0.4], ['is', 'v("aboard") == 1', 'Only one friend may sit in the boat in riddle 1.'], ['clickall', 'Friend', '[1]'], ['wait', 0.4], ['is', 'v("aboard") == 0', 'A second click should take the friend out.']] },
    { medal: 'silver', step: 5, text: 'Fox and hen alone go wrong', test: [['wait', 0.6], ...ride(3), ['is', LOSE, 'With the corn gone, fox and hen are alone. play should be lost.'], ['key', 'space', 0.1], ['wait', 0.5], ['is', 'v("moves") == 1', 'After a loss the boat should stay.']] },
    { medal: 'silver', step: 6, text: 'Undo brings everything back', test: [['wait', 0.6], ...ride(2), ...go, ['key', 'u', 0.1], ['wait', 0.4], ['is', 'v("state") == 5 && v("moves") == 1 && v("play") === "think"', 'U should bring back the state before the last move.'], ['key', 'u', 0.1], ['wait', 0.4], ['is', 'v("state") == 0 && l("history").length === 0', 'A second U should lead to the start.']] },
    { medal: 'gold', step: 5, text: 'Riddle 1 can be solved with 7 moves', test: [['wait', 0.6], ...ONE.flatMap((r) => ride(...r)), ['is', 'v("play") === "won" && v("moves") == 7', 'Hen, back, fox, hen back, corn, back, hen: now all should be safe.']] },
    { medal: 'gold', step: 8, text: 'The computer finds the shortest way from any state', test: [['wait', 0.6], ...ride(2), ...go, ['key', 'h', 0.1], ['until', 'v("play") === "won"', 20, 'H should play the rest of the way.'], ['is', 'v("moves") == 7', 'After two good moves, five more are enough.']] },
    { medal: 'gold', step: 9, text: 'Riddle 2 with five friends is solved in 7 moves', test: [['wait', 0.6], ['key', 'n', 0.1], ['wait', 0.6], ['is', 'v("friends") == 5 && v("room") == 2 && clones("Friend") == 5', 'Riddle 2 has five friends and a boat for two.'], ['key', 'h', 0.1], ['until', 'v("play") === "won"', 25, 'The best way should also work for riddle 2.'], ['is', 'v("moves") == 7', 'The best way for riddle 2 has 7 moves.']] },
  ],
  play: [['wait', 0.6], ...ONE.slice(0, 3).flatMap((r) => ride(...r)), ['clickall', 'Friend', '[1]'], ['key', 'space', 0.1], ['wait', 0.45], ['shot'], ['until', 'v("play") === "think"', 3, 'arrives'], ['wait', 0.2], ...ONE.slice(4).flatMap((r) => ride(...r)), ['wait', 0.4], ['is', 'v("play") === "won"', 'won by hand'], ['shot'], ['key', 'n', 0.1], ['wait', 0.6], ['clickall', 'Friend', '[2, 3]'], ['wait', 0.4], ...go, ['wait', 0.4], ['shot'], ['is', LOSE, 'a wrong move'], ['key', 'h', 0.1], ['wait', 1.2], ['shot'], ['until', 'v("play") === "won"', 25, 'the computer solves riddle 2'], ['wait', 0.4], ['shot'], ['flag'], ['wait', 0.6], ['is', 'v("riddle") == 1 && v("state") == 0 && clones("Friend") == 3 && v("moves") == 0', 'plays again']],
}
