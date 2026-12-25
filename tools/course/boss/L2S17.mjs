import { C, lite, dark, pic } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
import { S, ALL, letters, card, put, write, wipe, born } from './kit.mjs'
// menu | label | what happens | with what
const ITEMS = `title|PLAY|start|
title|HEROES|open|heroes
title|OPTIONS|open|options
title|HOW TO PLAY|open|help
heroes|ROBOT PIXEL|hero|1
heroes|SLIMY|hero|2
heroes|CHIP|hero|3
heroes|BACK|back|
options|SOUND|slide|1
options|ROCK SPEED|slide|2
options|BACK|back|
help|BACK|back|
pause|GO ON|resume|
pause|OPTIONS|open|options
pause|GIVE UP|quit|
results|PLAY AGAIN|start|
results|HEROES|open|heroes
results|TITLE|home|`.split('\n').map((l) => l.split('|')), col = (i) => ITEMS.map((r) => r[i])
const plate = (on) => pic(230, 44, (p) => { const c = on ? C.pink : C.violet; p.rect(3, 5, 224, 36, 18, dark(c, 0.5)).rect(3, 2, 224, 35, 17, on ? [lite(c, 0.4), c] : [lite(c, 0.05), '#4B2FB8'], C.ink, 2.6).rect(14, 6, 202, 4, 2, 'rgba(255,255,255,0.35)'); if (on) p.path('M16 14L26 20L16 26Z', '#FFFFFF', C.ink, 1.8) })
const logo = pic(340, 80, (p) => p.text('ROCK DODGE', 170, 60, 56, 'rgba(20,8,60,0.6)', { stroke: 'rgba(20,8,60,0.6)', sw: 5 }).text('ROCK DODGE', 170, 55, 56, ['#FFFFFF', '#FFC83D'], { stroke: '#5A2A9E', sw: 5 }))
const hero = (q, k) => pic(80, 90, (p) => put(p, { ...q, cx: q.w / 2, cy: q.h / 2 }, 40, 45, k))
const at = (m, n = '') => ['is', `v("menu") === "${m}"`, n || `The menu ${m} should be open.`], k = (...l) => l.flatMap((x) => [['key', x === 'up' ? 'up arrow' : x === 'down' ? 'down arrow' : x === 'left' ? 'left arrow' : x === 'right' ? 'right arrow' : x, 0.05], ['wait', 0.2]])
const dodge = (secs, stop) => ['bot', `(() => { const h = s('Hero'), rocks = all('Rock').filter((r) => r.y > -125), st = all('Star').filter((x) => x.y < 80)[0]; let best = 1e9, go = h.x; for (let x = -210; x <= 210; x += 14) { let c = Math.abs(x - h.x) * 0.02 + (st ? Math.abs(x - st.x) * 0.03 : Math.abs(x) * 0.004); for (const r of rocks) { const t = (r.y + 60) / 5, far = Math.abs(x - h.x) / 7; if (Math.abs(r.x - x) < 52) c += 60 / Math.max(1, Math.abs(t) / 6); if (t < far && t > -14 && (r.x - h.x) * (x - h.x) > 0 && Math.abs(r.x - h.x) < Math.abs(x - h.x) + 40) c += 30 } if (c < best) { best = c; go = x } } return Math.abs(go - h.x) < 8 ? [] : [go > h.x ? 'right arrow' : 'left arrow'] })()`, secs, stop]
export default {
  id: 'L2S17', title: 'Menu Engine', idea: 'One tool draws every menu from lists, and a stack remembers the way back.',
  story: 'Real games have menus: title, options, heroes, pause, results. You build one engine for all of them, and a small game that runs behind it. New menus are only new lines in a list!', how: 'Up and down choose, space presses, left and right move a slider, B goes back. Or use the mouse. In the game, arrows move and P makes a pause.',
  power: [['define open menu (name)', 'one block for every menu'], ['delete (length of [trail]) of [trail]', 'takes the last one off the stack'], ['create clone of [myself]', 'as many buttons as a menu needs']],
  art: { Plate: { costumes: { off: plate(0), on: plate(1) } }, Logo: { costumes: { logo } }, Hero: { costumes: { h1: hero(cast.Pixel.costumes['pixel-idle'], 0.9), h2: hero(cast.Slime.costumes['slime-a'], 1.1), h3: hero(cast.Chip.costumes['chip-a'], 1.15) } }, Help: { costumes: { help: pic(330, 120, (p) => { card(p, 5, 4, 320, 104, 20); ['Rocks fall down. Do not get hit!', 'Stars give 5 points.', 'P makes a pause.'].forEach((t, i) => p.text(t, 165, 34 + i * 28, 18, '#FFFFFF')) }) } }, Ink: { costumes: letters(ALL + 'abcdefghijklmnopqrstuvwxyz') } },
  backdrops: ['Soft Night'],
  vars: { menu: '', selected: 1, from: 1, count: 0, state: 'menu', hero: 1, points: 0, best: 0, hit: 0, i: 0, row: 0, ticks: 0, title: '', made: 0, need: 0, moved: 0, 'mouse was': 0 },
  lists: { 'in menu': col(0), label: col(1), action: col(2), target: col(3), trail: [], slider: [5, 5] },
  stage: { sounds: ['Pop', 'Collect', 'Lose', 'Zoop'], give: `
when green flag clicked
forever
  set volume to ((item 1 of [slider]) * 10) %
  set [moved] to 0
  if <not <((mouse x) + ((mouse y) * 500)) = (mouse was)>> then
    set [moved] to 1
  end
  set [mouse was] to ((mouse x) + ((mouse y) * 500))
  wait 0 seconds
end`, code: `
when green flag clicked
set [state] to [menu]
set [menu] to []
set [made] to 0
delete all of [trail]
open menu [title]

define open menu (name) :: fast
if <not <(menu) = []>> then
  add (menu) to [trail]
end
show menu (name)

define show menu (name) :: fast
set [menu] to (name)
set [from] to (item # of (name) in [in menu])
set [count] to 0
set [i] to 1
repeat (length of [in menu])
  if <(item (i) of [in menu]) = (name)> then
    change [count] by 1
  end
  change [i] by 1
end
set [selected] to 1
broadcast [draw]

define go back :: fast
if <(length of [trail]) > 0> then
  start sound [Zoop]
  show menu (item (length of [trail]) of [trail])
  delete (length of [trail]) of [trail]
end

define leave the menus :: fast
delete all of [trail]
set [menu] to []
set [count] to 0
broadcast [draw]

when [up arrow] key pressed
if <(state) = [menu]> then
  set [selected] to ((((selected) - 2) mod (count)) + 1)
  start sound [Pop]
  broadcast [draw]
end

when [down arrow] key pressed
if <(state) = [menu]> then
  set [selected] to (((selected) mod (count)) + 1)
  start sound [Pop]
  broadcast [draw]
end

when [left arrow] key pressed
slide by -1

when [right arrow] key pressed
slide by 1

define slide by (step) :: fast
set [row] to (((from) + (selected)) - 1)
if <<(state) = [menu]> and <(item (row) of [action]) = [slide]>> then
  set [i] to ((item (item (row) of [target]) of [slider]) + (step))
  if <<(i) > -1> and <(i) < 11>> then
    replace item (item (row) of [target]) of [slider] with (i)
    start sound [Pop]
    broadcast [draw]
  end
end

when [space] key pressed
broadcast [press]

when [b] key pressed
if <(state) = [menu]> then
  go back
end

when I receive [press]
if <(state) = [menu]> then
  set [row] to (((from) + (selected)) - 1)
  start sound [Collect]
  if <(item (row) of [action]) = [open]> then
    open menu (item (row) of [target])
  else
    do (item (row) of [action]) (item (row) of [target])
  end
end

define do (what) (which) :: fast
if <(what) = [back]> then
  go back
end
if <(what) = [hero]> then
  set [hero] to (which)
  go back
end
if <(what) = [start]> then
  set [points] to 0
  set [hit] to 0
  set [ticks] to 0
  leave the menus
  set [state] to [play]
  broadcast [new game]
end
if <(what) = [resume]> then
  leave the menus
  set [state] to [play]
end
if <<(what) = [quit]> or <(what) = [home]>> then
  leave the menus
  open menu [title]
end

when [p] key pressed
if <(state) = [play]> then
  set [state] to [menu]
  open menu [pause]
end

when I receive [new game]
repeat until <(hit) = 1>
  wait until <<(state) = [play]> or <<(menu) = [title]> or <(menu) = []>>>
  if <(menu) = [title]> then
    stop [this script]
  end
  change [ticks] by 1
  if <((ticks) mod 30) = 0> then
    change [points] by 1
    broadcast [draw]
  end
  if <((ticks) mod 18) = 0> then
    broadcast [rock]
  end
  if <((ticks) mod 100) = 0> then
    broadcast [star]
  end
  wait 0 seconds
end
set [state] to [menu]
start sound [Lose]
if <(points) > (best)> then
  set [best] to (points)
end
open menu [results]` },
  sprites: [
    { name: 'Ground', from: 'Ground Strip', costumes: ['moon'], x: 0, y: -158 },
    { name: 'Star', from: 'Medal', costumes: ['gold'], size: 70, visible: false, vars: { copy: 0 }, sounds: ['Coin'], code: `
when I receive [star]
if <(copy) = 0> then
  set [copy] to 1
  go to x: (pick random -200 to 200) y: 170
  create clone of [myself]
  set [copy] to 0
end

when I start as a clone
show
repeat until <<(y position) < -112> or <<(menu) = [title]> or <(menu) = [results]>>>
  if <(state) = [play]> then
    change y by -3.5
    turn right 4 degrees
    if <touching [Hero] ?> then
      change [points] by 5
      start sound [Coin]
      broadcast [draw]
      delete this clone
    end
  end
end
delete this clone` },
    { name: 'Rock', from: 'Space Rock', costumes: ['small'], size: 95, visible: false, vars: { copy: 0, pace: 0 }, sounds: ['Crunch'], code: `
when I receive [rock]
if <(copy) = 0> then
  set [copy] to 1
  go to x: (pick random -215 to 215) y: 175
  set [pace] to (0 - (((item 2 of [slider]) * 0.5) + (2 + ((ticks) / 1200))))
  create clone of [myself]
  set [copy] to 0
end

when I start as a clone
show
repeat until <<(y position) < -118> or <<(menu) = [title]> or <(menu) = [results]>>>
  if <(state) = [play]> then
    change y by (pace)
    turn left 5 degrees
    if <touching [Hero] ?> then
      set [hit] to 1
      start sound [Crunch]
    end
  end
end
delete this clone` },
    { name: 'Hero', from: 'Hero', x: 0, y: -96, size: 78, costume: 'h1', rot: 'left-right', code: `
when green flag clicked
go to x: 0 y: -92
forever
  switch costume to (join [h] (hero))
  if <(state) = [play]> then
    if <<key [right arrow] pressed?> and <(x position) < 215>> then
      change x by 7
      point in direction 90
    end
    if <<key [left arrow] pressed?> and <(x position) > -215>> then
      change x by -7
      point in direction -90
    end
    set y to (-97 + (([abs] of ([sin] of ((ticks) * 14))) * 6))
  end
end` },
    { name: 'Logo', from: 'Logo', x: 0, y: 118, code: 'when I receive [draw]\nif <(menu) = [title]> then\n  show\nelse\n  hide\nend' }, { name: 'Help', from: 'Help', x: 0, y: 70, visible: false, code: 'when I receive [draw]\nif <(menu) = [help]> then\n  show\nelse\n  hide\nend' },
    { name: 'Button', from: 'Plate', x: 0, y: 52, costume: 'on', vars: { id: 0 }, code: `
when I receive [draw]
if <(id) > (count)> then
  delete this clone
end
if <(id) = 0> then
  hide
  set [need] to (count)
  make missing buttons
else
  find my place
end

define make missing buttons :: fast
repeat until <(made) = (need)>
  if <(made) > (need)> then
    set [made] to (need)
  else
    change [made] by 1
    set [id] to (made)
    find my place
    create clone of [myself]
  end
end
set [id] to 0

define find my place :: fast
go to x: 0 y: ((66 - (<(menu) = [help]> * 90)) - (((id) - 1) * 41))
if <(id) = (selected)> then
  switch costume to [on]
else
  switch costume to [off]
end

when I start as a clone
show
forever
  if <<<(moved) = 1> and <(state) = [menu]>> and <<touching [mouse-pointer] ?> and <not <(selected) = (id)>>>> then
    set [selected] to (id)
    broadcast [draw]
  end
end

when this sprite clicked
if <(state) = [menu]> then
  set [selected] to (id)
  broadcast [press]
end` },
    { name: 'Slider', from: 'Meter', size: 70, visible: false, costume: 'm10', vars: { id: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 2
  change [id] by 1
  go to x: 62 y: (108 - ((id) * 41))
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <<(id) > 0> and <(menu) = [options]>> then
  switch costume to (join [m] ((item (id) of [slider]) * 2))
  show
else
  hide
end` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the menu
end

define write the menu :: fast
set [i] to 1
repeat (count)
  set [title] to (item (((from) + (i)) - 1) of [label])
  if <(item (((from) + (i)) - 1) of [action]) = [slide]> then
    write (title) at -86 (66 - (((i) - 1) * 41)) size 44
  else
    write (title) at (0 - (((length of (title)) + 1) * 6)) ((67 - (<(menu) = [help]> * 90)) - (((i) - 1) * 41)) size 60
  end
  change [i] by 1
end
write (join [POINTS ] (points)) at -230 164 size 50
write (join [BEST ] (best)) at 120 164 size 50
if <<not <(menu) = [title]>> and <not <(menu) = []>>> then
  write (menu) at (0 - (((length of (menu)) + 1) * 9)) 122 size 90
end` },
  ],
  steps: [
    { title: 'Menus as lines', do: 'Every line of the four lists is one menu item: in which menu it is, its label, its action and a target. Read them and find the six menus.' },
    { title: 'Show a menu', do: 'show menu finds the first line of this menu, counts its lines, sets selected to 1 and sends draw. This one block works for all six.', code: 'set [from] to (item # of (name) in [in menu])' },
    { title: 'Buttons that fit', do: 'There must be as many button clones as count says. Make missing ones, delete those that are too many. The selected one is gold.' },
    { title: 'Keys', do: 'Down adds 1, but after the last item comes the first. mod does this for you. Up works in the same way.', code: 'set [selected] to (((selected) mod (count)) + 1)' },
    { title: 'Press', do: 'Space or a click reads action and target of the selected line. The block do knows all actions: back, hero, start, resume, quit and home.' },
    { title: 'The way back', do: 'When you open a menu, add the old one to the list trail. Back shows the last one of trail and deletes it. So options know if you came from the title or from the pause.', code: 'show menu (item (length of [trail]) of [trail])\ndelete (length of [trail]) of [trail]' },
    { title: 'Sliders', do: 'Left and right change a number in the list slider, but only from 0 to 10. One is the sound, the other the speed of the rocks.' },
    { title: 'A game behind it', do: 'state is menu or play. All moving things ask for it. Pause opens a menu on top of the game, and go on simply sets state back to play.' },
  ],
  hints: ['A mouse that lies still chooses again and again? Only a mouse that has moved may select.', 'Back goes to the wrong menu? Only open may add to trail. show and back must not.', 'Up from the first item goes to 0? Take 2 away, then mod, then add 1.', 'Old buttons stay? Each clone compares its id with count.', 'Rocks fall in the menu? Every moving loop must ask for state.'],
  extra: ['Add a menu credits: two new lines in the lists are enough.', 'Add a third slider for the size of the hero.', 'Ask yes or no before giving up, with a menu of its own.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The title menu shows its four items', test: [['wait', 0.5], at('title'), ['is', 'v("count") == 4 && clones("Button") === 4', 'The title has four items, so four buttons are needed.'], ['is', 'all("Button").filter((b) => b.costume === "on").length === 1', 'Exactly one button should be selected.']] },
    { medal: 'bronze', step: 4, text: 'The keys go round and round', test: [['wait', 0.5], ...k('down', 'down'), ['is', 'v("selected") == 3', 'Down twice should select item 3.'], ...k('down', 'down'), ['is', 'v("selected") == 1', 'After the last item comes the first.'], ...k('up'), ['is', 'v("selected") == 4', 'Up from the first should go to the last.']] },
    { medal: 'silver', step: 6, text: 'Back remembers the way', test: [['wait', 0.5], ...k('down', 'space'), at('heroes'), ['is', 'l("trail").join() === "title" && clones("Button") === 4', 'trail should hold the title.'], ...k('down', 'space'), at('title', 'After choosing a hero the title should be back.'), ['is', 'v("hero") == 2 && l("trail").length === 0', 'Slimy is hero 2, and trail should be empty.']] },
    { medal: 'silver', step: 7, text: 'Sliders stay between 0 and 10', test: [['wait', 0.5], ...k('down', 'down', 'space'), at('options'), ...k('left', 'left'), ['is', 'l("slider")[0] == 3', 'Left twice should make 3 out of 5.'], ...k('down', ...Array(8).fill('right')), ['is', 'l("slider")[1] == 10 && l("slider")[0] == 3', 'The second slider should stop at 10.'], ...k('b'), at('title')] },
    { medal: 'gold', step: 8, text: 'Pause, options and back into the same game', test: [['wait', 0.5], ...k('space'), ['is', 'v("state") === "play" && clones("Button") === 0', 'Play should close the menu and start the game.'], ['wait', 1], ...k('p'), at('pause'), ['is', '(window.t = v("ticks")) > 5', 'The game should have been running.'], ...k('down', 'space'), at('options'), ...k('b'), at('pause', 'From here, back must lead to pause, not to the title.'), ['is', 'v("ticks") == window.t', 'In the pause the game must stand still.'], ...k('space'), ['wait', 0.3], ['is', 'v("state") === "play" && v("ticks") > window.t', 'Go on should continue the same game.']] },
    { medal: 'gold', step: 8, text: 'A hit opens the results, and you can play again', test: [['wait', 0.5], ...k('space'), ['wait', 0.5], ['set', 'hit', 1], ['wait', 0.4], at('results'), ['is', 'v("state") === "menu" && l("trail").length === 0', 'The results are a menu without a way back.'], ...k('space'), ['is', 'v("state") === "play" && v("hit") == 0', 'Play again should start a new game.']] },
    { medal: 'gold', step: 5, text: 'The mouse works like the keys', test: [['wait', 0.5], ['clickall', 'Button', '[3]'], ['wait', 0.3], at('help'), ['is', 's("Help").visible && clones("Button") === 1', 'Help shows its text and one button.'], ['clickall', 'Button', '[0]'], ['wait', 0.3], at('title')] },
  ],
  play: [['wait', 0.6], ['shot'], ...k('down', 'space'), ...k('down', 'down', 'space'), ['is', 'v("hero") == 3', 'Chip'], ...k('down', 'down', 'space', 'down', 'left', 'left'), ['shot'], ...k('b', 'space'), dodge(14, 'v("points") > 13 || v("hit") == 1'), ['shot'], ...k('p'), ['wait', 0.2], ['shot'], ...k('space'), dodge(40, 'v("points") > 24 || v("hit") == 1'), ['is', 'v("points") > 9', 'the game can be played'], ['set', 'hit', 1], ['wait', 0.5], ['shot'], at('results'), ['is', 'v("best") > 9', 'best'], ...k('down', 'down', 'space'), at('title'), ['flag'], ['wait', 0.5], at('title'), ['is', 'v("state") === "menu" && clones("Button") === 4', 'plays again']],
}
