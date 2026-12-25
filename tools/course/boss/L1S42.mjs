import { C, pic } from '../../art/draw.mjs'
import { MAPS } from '../../art/scenes.mjs'
import { card, put, spot, NAV } from './kit6.mjs'
import { things } from '../../art/things.mjs'
// The castle: 3 2 1 above, 4 5 below. Room 1 has the big gate at the top.
const ROOMS = [1, 2, 3, 4, 5].map((k) => MAPS['room' + k]), at = (c, r) => { const [x, y] = spot(c, r); return `go to x: ${x} y: ${y}` }, xy = (c, r) => { const [x, y] = spot(c, r); return { x, y } }
const title = card(400, 236, (p) => { p.text('Castle of', 200, 48, 34, '#FFFFFF').text('Five Rooms', 200, 98, 54, ['#FFE98A', '#FF9F3D'], { stroke: '#3B1F8F', sw: 4 }); [['gold', 110], ['pink', 200], ['blue', 290]].forEach(([k, x]) => put(p, things['Room Key'].costumes[k], x, 134, 1.1)); p.text('Find three keys and leave by the big gate', 200, 182, 18, '#E9E2FF').text('Press space', 200, 212, 22, '#FFE27A') })
const words = (a, b, c = '#FFE27A') => card(320, 120, (p) => p.text(a, 160, 54, 38, c).text(b, 160, 92, 18, '#E9E2FF'))
const map = (n) => pic(96, 64, (p) => { p.rect(1, 1, 94, 62, 9, 'rgba(26,16,64,0.85)', '#A493FF', 2); for (const [k, x, y] of [[3, 8, 8], [2, 36, 8], [1, 64, 8], [4, 8, 35], [5, 36, 35]]) p.rect(x, y, 24, 22, 4, k === n ? C.gold : '#6B5CB0', C.ink, 1.6) })
const thing = (name, from, costume, room, c, r, size, flag, inside, start = '') => ({ name, from, costumes: [costume], ...xy(c, r), size, visible: false, rot: "don't rotate", sounds: ['Collect'], give: start, code: `
when green flag clicked
hide
forever
  if <<(room) = ${room}> and <(${flag}) = 0>> then
    show
    if <touching [Robot] ?> then
${inside}
    end
  else
    hide
  end
end` })
const take = (flag, extra = '') => `      set [${flag}] to 1
      start sound [Collect]${extra}`
const danger = (name, from, costumes, room, c, r, size, move) => ({ name, from, costumes, ...xy(c, r), size, visible: false, rot: 'left-right', code: `
when green flag clicked
hide
${at(c, r)}
forever
  if <<(room) = ${room}> and <(mode) = [play]>> then
    show
${move}
  end
  if <not <(room) = ${room}>> then
    hide
    ${at(c, r)}
  end
end` })
const hit = '    if <touching [Robot] ?> then\n      change [ouch] by 1\n    end'
const go = (room, c, r) => ['bot', `v('mode') === 'play' && v('room') === ${room} ? window.nav(${JSON.stringify(ROOMS[room - 1])}, s('Robot'), ${c}, ${r}) : []`, 15, `(v('room') === ${room} && window.there) || v('mode') !== 'play'`]
const door = (room, c, r, key, next) => ['bot', `v('room') === ${room} && Math.abs(s('Robot').x - ${xy(c, r).x}) + Math.abs(s('Robot').y - ${xy(c, r).y}) > 11 && !window.out ? window.nav(${JSON.stringify(ROOMS[room - 1])}, s('Robot'), ${c}, ${r}) : (window.out = true, ['${key}'])`, 15, `v('room') === ${next} && !(window.out = false)`]
const begin = [['wait', 0.4], ['key', 'space', 0.1], ['wait', 0.2], ['is', '(window.out = false, true)', 'x']]
export default {
  id: 'L1S42', title: 'Castle of Five Rooms', idea: 'One number, room, decides who is on the stage. Variables remember what you took, so every room stays as you left it.',
  story: 'You wake up in an old castle. The big gate has three locks, and the three keys lie in different rooms. In every room something else is on guard. Look at the map, take a deep breath, and go!', how: 'Arrow keys walk. Go through the doors in the walls. H uses the healing flask, P stops the game for a while. Space starts.',
  power: [['<<> and <>>', 'you know it: here it puts two rules together in one question']],
  art: { Title: { costumes: { title, pause: words('Pause', 'Press P to go on'), over: words('The castle wins', 'Space: try again', '#FF9AA8'), won: words('You are free!', 'Space: play again') } }, 'Small Map': { costumes: Object.fromEntries([1, 2, 3, 4, 5].map((n) => ['map-' + n, map(n)])) }, Gate: { costumes: { shut: pic(84, 44, (p) => { p.rect(2, 2, 80, 40, 6, ['#A8744A', '#7C4F2C'], C.ink, 3); for (const x of [22, 42, 62]) p.line(x, 4, x, 40, '#5E3A1E', 3); [['#FFC83D', 22], ['#FF6AC6', 42], ['#38BDF8', 62]].forEach(([c, x]) => p.circ(x, 24, 6.5, c, C.ink, 2)) }) } } },
  backdrops: ['Dungeon Floor'],
  vars: { mode: 'title', room: 4, hearts: 3, 'gold key': 0, 'pink key': 0, 'blue key': 0, chest: 0, flask: 0, 'flask taken': 0, ouch: 0, seconds: 0, best: 999 },
  show: [{ name: 'hearts', x: 5, y: 5 }, { name: 'seconds', x: 5, y: 32 }],
  stage: { sounds: ['Win', 'Lose', 'Doorbell'], code: `
when green flag clicked
set [mode] to [title]
set [room] to 4
wait until <(mode) = [play]>
forever
  wait 1 seconds
  if <(mode) = [play]> then
    change [seconds] by 1
  end
end

when [space] key pressed
if <not <<(mode) = [play]> or <(mode) = [pause]>>> then
  set [room] to 4
  set [hearts] to 3
  set [gold key] to 0
  set [pink key] to 0
  set [blue key] to 0
  set [chest] to 0
  set [flask] to 0
  set [flask taken] to 0
  set [ouch] to 0
  set [seconds] to 0
  set [mode] to [play]
end

when [p] key pressed
if <(mode) = [play]> then
  set [mode] to [pause]
else
  if <(mode) = [pause]> then
    set [mode] to [play]
  end
end

when [h] key pressed
if <<(flask) = 1> and <<(hearts) < 3> and <(mode) = [play]>>> then
  set [flask] to 0
  set [hearts] to 3
  start sound [Doorbell]
end` },
  sprites: [
    { name: 'Walls', from: 'Castle Walls', costume: 'room-4', x: 0, y: 0, code: `
when green flag clicked
forever
  switch costume to (room)
end` },
    { name: 'Gate', from: 'Gate', x: 0, y: 160, visible: false, sounds: ['Door Closing'], code: `
when green flag clicked
hide
forever
  if <<(room) = 1> and <<<(gold key) = 0> or <(pink key) = 0>> or <(blue key) = 0>>> then
    show
  else
    hide
  end
end` },
    thing('Pink Key', 'Room Key', 'pink', 2, 9, 7, 70, 'pink key', take('pink key')),
    thing('Gold Key', 'Room Key', 'gold', 5, 10, 7, 70, 'gold key', take('gold key')),
    { name: 'Chest', from: 'Ground', costumes: ['chest-shut', 'chest-open'], ...xy(1, 6), size: 88, visible: false, rot: "don't rotate", sounds: ['Magic Spell', 'Oops'], code: `
when green flag clicked
hide
forever
  if <(room) = 3> then
    show
    if <(chest) = 0> then
      switch costume to [chest-shut]
    else
      switch costume to [chest-open]
    end
    if <<touching [Robot] ?> and <(chest) = 0>> then
      if <(gold key) = 1> then
        set [chest] to 1
        set [blue key] to 1
        switch costume to [chest-open]
        start sound [Magic Spell]
        say [The blue key!] for 2 seconds
      else
        say [Only the gold key opens me.] for 2 seconds
      end
    end
  else
    say []
    hide
  end
end` },
    thing('Flask', 'Flask', 'red', 4, 10, 1, 72, 'flask taken', take('flask taken', '\n      set [flask] to 1')),
    danger('Slime', 'Slime', ['slime-a', 'slime-b'], 4, 1, 3, 54, `    move 3 steps
    if <<touching [Walls] ?> or <(x position) > 215>> then
      turn right 180 degrees
      move 6 steps
      next costume
    end
${hit}`),
    { name: 'Beam', from: 'Plank', costumes: ['beam'], x: 0, y: -20, visible: false, sounds: ['Zoop'], code: `
when green flag clicked
hide
forever
  if <<(room) = 5> and <(mode) = [play]>> then
    set [ghost] effect to 75
    show
    wait 0.7 seconds
    if <(room) = 5> then
      set [ghost] effect to 0
      start sound [Zoop]
      repeat 24
        if <<touching [Robot] ?> and <(room) = 5>> then
          change [ouch] by 1
        end
        wait 0.03 seconds
      end
    end
    hide
    wait 1.3 seconds
  else
    hide
  end
end` },
    danger('Drone', 'Drone', ['drone-a', 'drone-b'], 2, 10, 1, 60, `    next costume
    if <(distance to [Robot]) < 170> then
      point towards [Robot]
      move 1.7 steps
    end
${hit}`),
    { name: 'Spikes', from: 'Tile', costumes: ['spikes', 'empty'], ...xy(5, 4), size: 95, visible: false, rot: "don't rotate", code: `
when green flag clicked
hide
forever
  if <(room) = 3> then
    show
    switch costume to [spikes]
    repeat 30
      if <<touching [Robot] ?> and <(room) = 3>> then
        change [ouch] by 1
      end
      wait 0.03 seconds
    end
    switch costume to [empty]
    wait 1.2 seconds
  else
    hide
  end
end` },
    danger('Guard', 'Critter', ['tank-1', 'tank-2'], 1, 5, 2, 90, `    next costume
    move 5 steps
    if <touching [Walls] ?> then
      turn right 180 degrees
      move 10 steps
    end
${hit}`),
    { name: 'Robot', from: 'Pixel Map', costumes: ['down-1', 'down-2', 'up-1', 'up-2', 'side-1', 'side-2'], ...xy(5, 1), size: 56, rot: 'left-right', sounds: ['Boing', 'Win', 'Lose'], code: `
when green flag clicked
clear graphic effects
forever
  if <(mode) = [title]> then
    go to x: -20 y: 120
  end
  if <(mode) = [play]> then
    if <key [right arrow] pressed?> then
      point in direction 90
      switch costume to [side-1]
      change x by 4
      if <<touching [Walls] ?> or <touching [Gate] ?>> then
        change x by -4
      end
    end
    if <key [left arrow] pressed?> then
      point in direction -90
      switch costume to [side-1]
      change x by -4
      if <<touching [Walls] ?> or <touching [Gate] ?>> then
        change x by 4
      end
    end
    if <key [up arrow] pressed?> then
      switch costume to [up-1]
      change y by 4
      if <<touching [Walls] ?> or <touching [Gate] ?>> then
        change y by -4
      end
    end
    if <key [down arrow] pressed?> then
      switch costume to [down-1]
      change y by -4
      if <<touching [Walls] ?> or <touching [Gate] ?>> then
        change y by 4
      end
    end
  end
end

when green flag clicked
forever
  if <<(room) = 3> and <(x position) > 222>> then
    set [room] to 2
    set x to -206
  end
  if <<(room) = 2> and <(x position) < -222>> then
    set [room] to 3
    set x to 206
  end
  if <<(room) = 2> and <(x position) > 222>> then
    set [room] to 1
    set x to -206
  end
  if <<(room) = 1> and <(x position) < -222>> then
    set [room] to 2
    set x to 206
  end
  if <<(room) = 4> and <(x position) > 222>> then
    set [room] to 5
    set x to -206
  end
  if <<(room) = 5> and <(x position) < -222>> then
    set [room] to 4
    set x to 206
  end
  if <<(room) = 4> and <(y position) > 164>> then
    set [room] to 3
    set y to -146
  end
  if <<(room) = 3> and <(y position) < -164>> then
    set [room] to 4
    set y to 146
  end
  if <<(room) = 5> and <(y position) > 164>> then
    set [room] to 2
    set y to -146
  end
  if <<(room) = 2> and <(y position) < -164>> then
    set [room] to 5
    set y to 146
  end
  if <<<(room) = 1> and <(y position) > 160>> and <(mode) = [play]>> then
    set [mode] to [won]
    start sound [Win]
    if <(seconds) < (best)> then
      set [best] to (seconds)
    end
  end
end

when green flag clicked
forever
  wait until <<(ouch) > 0> and <(mode) = [play]>>
  change [hearts] by -1
  start sound [Boing]
  if <(hearts) = 0> then
    set [mode] to [over]
    start sound [Lose]
  end
  repeat 10
    change [ghost] effect by 60
    wait 0.08 seconds
    change [ghost] effect by -60
    wait 0.08 seconds
  end
  set [ouch] to 0
end` },
    { name: 'Small Map', from: 'Small Map', costume: 'map-4', x: 184, y: 144, size: 90, code: `
when green flag clicked
forever
  switch costume to (room)
  if <(distance to [Robot]) < 80> then
    set [ghost] effect to 75
  else
    set [ghost] effect to 0
  end
end` },
    ...[['gold', 0], ['pink', 1], ['blue', 2]].map(([k, i]) => ({ name: `${k[0].toUpperCase() + k.slice(1)} Sign`, from: 'Room Key', costumes: [k], x: -40 + i * 40, y: -164, size: 74, code: `
when green flag clicked
forever
  if <(${k} key) = 1> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 80
  end
end` })),
    { name: 'Title', from: 'Title', x: 0, y: 0, code: `
when green flag clicked
forever
  if <(mode) = [play]> then
    hide
  else
    switch costume to (mode)
    show
  end
end` },
  ],
  steps: [
    { title: 'One number for the room', do: 'The variable room says where you are. Walls shows the costume with this number. Change room by hand from 1 to 5 and look at the whole castle.' },
    { title: 'Walk', do: 'Move the robot by 4 for each arrow key. If it now touches the walls, take the 4 back. Do left and right apart from up and down, then it slides along the walls.' },
    { title: 'Doors', do: 'Leaving on the right of room 4 brings you to the left side of room 5. Set room, then set x a bit inside. Look at the small map and write one rule for each door, both ways.', code: 'if <<(room) = 4> and <(x position) > 222>> then\n  set [room] to 5\n  set x to -206\nend' },
    { title: 'Things that stay taken', do: 'A key is shown only in its own room and only if you do not have it yet. Taking it sets a variable to 1. So it never comes back, wherever you go.', code: 'if <<(room) = 5> and <(gold key) = 0>> then\n  show\nend' },
    { title: 'The chest', do: 'It opens only with the gold key and gives you the blue one. An open chest stays open. Without the key it tells you what is missing.' },
    { title: 'Five guards', do: 'Every room has a danger of its own: a slime, a beam, a drone that comes near, spikes that go up and down, a fast beetle. They move only while you are in their room.' },
    { title: 'Hearts', do: 'Every guard only adds 1 to ouch. One single script takes the heart, blinks, waits, and sets ouch back to 0. So two hits in the same moment cost one heart.' },
    { title: 'The flask', do: 'It lies in room 4 and can be carried. H uses it, but only when you have it and a heart is missing.' },
    { title: 'Title, pause, end', do: 'mode is title, play, pause, over or won. All moving things ask for play. The big card shows the costume with the name of the mode.' },
    { title: 'The way out', do: 'The gate in room 1 is there until you have all three keys. Behind it you win. Space sets all variables back and starts again.' },
  ],
  hints: ['You fly through all rooms at once? After a door the new place must be inside the room, not on the next door.', 'A key can be taken in the wrong room? A hidden sprite cannot be touched. Did you hide it?', 'All hearts are gone at once? Only one script may change hearts, and it must wait after a hit.', 'You are stuck in a wall behind a door? Walk through the middle of the door and check the numbers of both rooms.', 'Test a room quickly: set room to its number at the start.'],
  extra: ['Build a secret sixth room with a new costume of Walls.', 'Let the drone fly back to its corner when you leave the room.', 'Give the castle a second way to win without a single lost heart.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The robot walks and walls stop it', test: [...begin, ['key', 'left arrow', 2.5], ['is', 's("Robot").x < -40 && s("Robot").x > -190', 'The robot should walk left and stop at the wall.'], ['key', 'up arrow', 0.1], ['is', 's("Walls").costume === "room-4"', 'You start in room 4.']] },
    { medal: 'bronze', step: 3, text: 'A door leads into the next room and back', test: [...begin, ['put', 'Robot', 200, -40], ['key', 'right arrow', 0.5], ['until', 'v("room") === 5 && s("Walls").costume === "room-5"', 2, 'The right door of room 4 should lead into room 5.'], ['is', 's("Robot").x < 0', 'You should come in on the left side.'], ['key', 'left arrow', 1.2], ['until', 'v("room") === 4', 2, 'Going back should lead into room 4 again.']] },
    { medal: 'silver', step: 4, text: 'A key you took never comes back', test: [...begin, ['set', 'room', 5], ['put', 'Robot', 180, 60], ['wait', 0.2], ['is', 's("Gold Key").visible', 'The gold key should lie in room 5.'], ['put', 'Robot', 180, -120], ['wait', 0.3], ['is', 'v("gold key") === 1 && !s("Gold Key").visible', 'Touching the key should take it.'], ['set', 'room', 4], ['wait', 0.2], ['set', 'room', 5], ['wait', 0.2], ['is', '!s("Gold Key").visible', 'The key must not come back.']] },
    { medal: 'silver', step: 5, text: 'The chest opens only with the gold key', test: [...begin, ['set', 'room', 3], ['put', 'Robot', -180, -80], ['wait', 0.5], ['is', 'v("chest") === 0 && v("blue key") === 0', 'Without the gold key the chest must stay shut.'], ['set', 'gold key', 1], ['until', 'v("chest") === 1 && v("blue key") === 1', 4, 'With the gold key it should open and give the blue key.'], ['wait', 0.2], ['is', 's("Chest").costume === "chest-open"', 'The chest should look open.']] },
    { medal: 'gold', step: 7, text: 'A guard costs one heart, then you are safe for a moment', test: [...begin, ['set', 'room', 1], ['put', 'Robot', 60, 80], ['until', 'v("hearts") === 2', 8, 'The guard of room 1 should take a heart.'], ['put', 'Robot', 60, 80], ['wait', 0.9], ['is', 'v("hearts") === 2', 'Right after a hit no other heart may be lost.'], ['set', 'flask', 1], ['put', 'Robot', -180, -120], ['key', 'h', 0.1], ['wait', 0.2], ['is', 'v("hearts") === 3 && v("flask") === 0', 'H should use the flask and fill the hearts.']] },
    { medal: 'gold', step: 9, text: 'Pause stops everything, no hearts end the game', test: [...begin, ['set', 'room', 1], ['wait', 0.2], ['key', 'p', 0.1], ['wait', 0.2], ['is', '(window.a = [s("Guard").x, v("seconds")], v("mode") === "pause")', 'P should pause the game.'], ['wait', 1.5], ['is', 's("Guard").x === window.a[0] && v("seconds") === window.a[1]', 'In the pause nothing may move.'], ['key', 'p', 0.1], ['set', 'hearts', 1], ['set', 'ouch', 1], ['until', 'v("mode") === "over"', 2, 'Without hearts the game should be over.'], ['wait', 0.3], ['key', 'space', 0.1], ['wait', 0.3], ['is', 'v("mode") === "play" && v("hearts") === 3 && v("room") === 4', 'Space should start a new game in room 4.']] },
    { medal: 'gold', step: 10, text: 'Only all three keys open the gate', test: [...begin, ['set', 'room', 1], ['set', 'gold key', 1], ['set', 'pink key', 1], ['put', 'Robot', 0, 120], ['wait', 0.2], ['key', 'up arrow', 0.6], ['is', 'v("mode") === "play" && s("Gate").visible', 'Two keys are not enough.'], ['set', 'blue key', 1], ['wait', 0.2], ['key', 'up arrow', 0.8], ['until', 'v("mode") === "won"', 2, 'With three keys the way through the gate should win.'], ['is', 'v("best") < 999', 'The best time should be kept.']] },
  ],
  play: [['wait', 0.5], ...begin, NAV, go(4, 10, 1), ['is', 'v("flask") === 1', 'flask'], door(4, 10, 5, 'right arrow', 5), go(5, 10, 7), ['is', 'v("gold key") === 1', 'gold key by walking'], ['shot'], door(5, 5, 1, 'up arrow', 2), go(2, 9, 7), ['is', 'v("pink key") === 1', 'pink key'], ['shot'], door(2, 1, 4, 'left arrow', 3), go(3, 1, 6), ['until', 'v("blue key") === 1', 4, 'chest'], ['shot'], door(3, 10, 5, 'right arrow', 2), door(2, 10, 4, 'right arrow', 1), go(1, 5, 1), ['bot', '["up arrow"]', 3, 'v("mode") === "won"'], ['wait', 0.3], ['is', 'v("mode") === "won"', 'the robot walks out of the castle'], ['shot'], ['key', 'space', 0.1], ['wait', 0.3], ['is', 'v("pink key") === 0 && v("room") === 4', 'plays again'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "title"', 'title again']],
}
