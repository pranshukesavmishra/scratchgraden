import { C, lite, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { S, letters, button, card, put, write, wipe, born } from './kit.mjs'
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', K = things['Rocket Part'].costumes
const WORDS = { SPACE: 'ROCKET PLANET COMET GALAXY SATURN METEOR', ANIMALS: 'PENGUIN GIRAFFE RABBIT DOLPHIN SPIDER KOALA', FOOD: 'BANANA PANCAKE CHEESE TOMATO NOODLES PEPPER', SCHOOL: 'PENCIL TEACHER LIBRARY NUMBER SCIENCE BREAK', NATURE: 'THUNDER ISLAND FOREST DESERT RAINBOW RIVER' }
const list = Object.entries(WORDS).flatMap(([t, w]) => w.split(' ').map((x) => [x, t]))
const keycap = (c) => pic(34, 38, (p) => p.rect(2, 4, 30, 32, 8, '#3B2790').rect(2, 2, 30, 30, 8, ['#9C86FF', '#6B4CE8'], C.ink, 2.2).text(c, 17, 25, 21, '#FFFFFF'))
const tile = (c) => pic(38, 44, (p) => (c ? p.rect(2, 4, 34, 38, 8, '#B7A6EE').rect(2, 2, 34, 37, 8, ['#FFFFFF', '#E6DDFF'], C.ink, 2.4).text(c, 19, 30, 27, C.deep) : p.rect(2, 2, 34, 39, 8, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.5)', 2.2).rect(9, 31, 20, 4, 2, '#FFFFFF')))
const rocket = (f) => pic(80, 220, (p) => { if (f) put(p, K['flame-' + f], 40, 206, 0.9); put(p, K.bottom, 40, 154); put(p, K.middle, 40, 98); put(p, K.capsule, 40, 40) }, 40, 110)
const cellPic = (on) => pic(34, 20, (p) => { p.rect(2, 2, 30, 16, 6, on ? [lite(C.mint, 0.4), C.mint] : 'rgba(255,255,255,0.10)', on ? C.ink : 'rgba(255,255,255,0.4)', 2); if (on) p.path('M18 4l-6 6h5l-2 6l7-7h-5Z', '#FFF7C0') })
const base = pic(150, 60, (p) => p.path('M10 24H140L150 60H0Z', ['#8F88B8', '#4B4478'], C.ink, 3).rect(20, 14, 110, 12, 5, ['#C9C4E0', '#8F88B8'], C.ink, 2.6))
const press = (s, w = 0.12) => [...s.toLowerCase()].flatMap((k) => [['key', k, 0.05], ['wait', w]])
const secret = (w, t = 'ANIMALS') => [['set', 'word', w], ['set', 'topic', t], ['wait', 0.1]], ready = ['until', 'v("state") === "guess"', 5, 'A round should start: state is guess.']
const guess = ['bot', '(() => { const W = window; W.f = (W.f ?? 0) + 1; if (v("state") !== "guess" || W.f % 5) return []; const c = [...String(v("word"))].find((x) => !l("used").includes(x)); return c ? [c.toLowerCase()] : [] })()', 12, 'v("state") !== "guess"']
export default {
  id: 'L2S11', title: 'Rocket Word', idea: 'Compare letter by letter: one guess can open several places, and a list of used letters decides what everybody sees.',
  story: 'The rocket starts only with the secret word. Every letter that is not in the word drains one of seven fuel cells. Find the word before the tank is empty!', how: 'Type letters or click the keys. Space goes to the next word. The button Two players lets a friend type a secret word.',
  power: [['(letter (i) of (word))', 'one letter of the secret word'], ['<[used] contains (guess) ?>', 'was this letter played already?'], ['create clone of [myself]', 'keys and tiles from one sprite each']],
  art: { Key: { costumes: { ...Object.fromEntries([...ABC].map((c) => [c, keycap(c)])), board: pic(310, 122, (p) => [...ABC].forEach((c, i) => put(p, keycap(c), 19 + (i % 9) * 34, 21 + Math.floor(i / 9) * 40))) } }, Tile: { costumes: Object.fromEntries([['empty', tile('')], ...[...ABC].map((c) => [c, tile(c)])]) }, Rocket: { costumes: { still: rocket(''), 'burn-1': rocket('a'), 'burn-2': rocket('b') } }, Fuel: { costumes: { empty: cellPic(0), full: cellPic(1), stack: pic(34, 160, (p) => { for (let i = 0; i < 7; i++) put(p, cellPic(1), 17, 11 + i * 23) }) } }, Base: { costumes: { base } }, Buttons: { costumes: { next: button('Next word', C.mint, 130, 40, 20), two: button('Two players', C.pink, 130, 40, 20) } }, Strip: { costumes: { strip: pic(310, 34, (p) => card(p, 4, 3, 302, 24, 12)) } }, Ink: { costumes: letters('0123456789 ' + ABC + '!:') } },
  backdrops: ['Soft Night'],
  vars: { word: '', topic: '', state: 'wait', fuel: 7, guess: '', hits: 0, i: 0, open: 0, streak: 0, best: 0, note: '', pick: 0, clean: '' }, lists: { words: list.map((x) => x[0]), topics: list.map((x) => x[1]), used: [], pool: [], letters: [...ABC] },
  stage: { sounds: ['Collect', 'Oops', 'Win', 'Lose', 'Pop'], code: `
when green flag clicked
set [streak] to 0
delete all of [pool]
broadcast [new word]

when I receive [new word]
choose a word
begin the round

define choose a word :: fast
if <(length of [pool]) = 0> then
  set [i] to 1
  repeat (length of [words])
    add (i) to [pool]
    change [i] by 1
  end
end
set [i] to (pick random 1 to (length of [pool]))
set [pick] to (item (i) of [pool])
delete (i) of [pool]
set [word] to (item (pick) of [words])
set [topic] to (item (pick) of [topics])

define begin the round :: fast
delete all of [used]
set [fuel] to 7
set [state] to [guess]
set [note] to (join [TOPIC: ] (topic))
broadcast [new tiles]
broadcast [draw]

when [any] key pressed
if <(state) = [guess]> then
  look at the keyboard
end

define look at the keyboard :: fast
set [i] to 1
repeat 26
  if <key (item (i) of [letters]) pressed?> then
    set [guess] to (item (i) of [letters])
  end
  change [i] by 1
end
if <not <(guess) = []>> then
  try the letter
end

when I receive [key clicked]
try the letter

define try the letter :: fast
if <<(state) = [guess]> and <not <[used] contains (guess) ?>>> then
  add (guess) to [used]
  count hits and open places
  if <(hits) = 0> then
    change [fuel] by -1
    start sound [Oops]
  else
    start sound [Collect]
  end
  if <(open) = 0> then
    set [state] to [won]
    change [streak] by 1
    if <(streak) > (best)> then
      set [best] to (streak)
    end
    set [note] to [LIFT OFF!]
    start sound [Win]
    broadcast [launch]
  end
  if <(fuel) = 0> then
    set [state] to [lost]
    set [streak] to 0
    set [note] to [NO FUEL LEFT]
    start sound [Lose]
  end
  broadcast [draw]
end
set [guess] to []

define count hits and open places :: fast
set [hits] to 0
set [open] to 0
set [i] to 1
repeat (length of (word))
  if <(letter (i) of (word)) = (guess)> then
    change [hits] by 1
  end
  if <not <[used] contains (letter (i) of (word)) ?>> then
    change [open] by 1
  end
  change [i] by 1
end

when I receive [two players]
set [state] to [wait]
ask [Player 1: type a secret word with 3 to 10 letters. Player 2 looks away!] and wait
make (answer) clean
if <<(length of (clean)) > 2> and <(length of (clean)) < 11>> then
  set [word] to (clean)
  set [topic] to [A FRIEND]
  begin the round
else
  broadcast [new word]
end

define make (text) clean :: fast
set [clean] to []
set [i] to 1
repeat (length of (text))
  set [pick] to (item # of (letter (i) of (text)) in [letters])
  if <(pick) > 0> then
    set [clean] to (join (clean) (item (pick) of [letters]))
  end
  change [i] by 1
end` },
  sprites: [
    { name: 'Base', from: 'Base', x: -166, y: -148 },
    { name: 'Rocket', from: 'Rocket', x: -166, y: -50, sounds: ['Space Flyby'], code: `
when I receive [new tiles]
go to x: -166 y: -50
switch costume to [still]
set [ghost] effect to 0
show

when I receive [launch]
start sound [Space Flyby]
repeat 14
  switch costume to [burn-1]
  change x by 2
  wait 0.04 seconds
  switch costume to [burn-2]
  change x by -2
  wait 0.04 seconds
end
repeat 30
  switch costume to (join [burn-] (pick random 1 to 2))
  change y by (((y position) + 66) / 4)
end
hide

when I receive [draw]
if <<(hits) = 0> and <(length of [used]) > 0>> then
  repeat 3
    change x by 4
    change x by -8
    wait 0.03 seconds
    change x by 4
  end
end` },
    { name: 'Fuel', from: 'Fuel', x: -100, y: -56, costume: 'stack', vars: { id: 0 }, code: `
when green flag clicked
hide
stack the cells

define stack the cells :: fast
set [id] to 0
repeat 7
  change [id] by 1
  go to x: -100 y: (((id) * 23) - 148)
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show

when I receive [draw]
if <(id) > (fuel)> then
  switch costume to [empty]
else
  switch costume to [full]
end` },
    { name: 'Tile', from: 'Tile', x: 76, y: 76, visible: false, vars: { id: 0 }, code: `
when I receive [new tiles]
if <(id) > 0> then
  delete this clone
end
hide
lay the tiles

define lay the tiles :: fast
switch costume to [empty]
repeat (length of (word))
  change [id] by 1
  go to x: ((76 + ((id) * 34)) - (((length of (word)) + 1) * 17)) y: 76
  create clone of [myself]
end
set [id] to 0

when I start as a clone
set size to 90 %
show

when I receive [draw]
if <(id) > 0> then
  if <<[used] contains (letter (id) of (word)) ?> or <(state) = [lost]>> then
    if <(costume name) = [empty]> then
      switch costume to (letter (id) of (word))
      repeat 5
        change y by 4
      end
      repeat 5
        change y by -4
      end
    end
  end
end` },
    { name: 'Key', from: 'Key', x: 76, y: -40, costume: 'board', vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
hide
lay the keys

define lay the keys :: fast
set [id] to 0
repeat 26
  change [id] by 1
  switch costume to (id)
  go to x: (((((id) - 1) mod 9) * 34) - 60) y: (0 - (([floor] of (((id) - 1) / 9)) * 40))
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show

when I receive [draw]
clear graphic effects
if <[used] contains (item (id) of [letters]) ?> then
  if <(word) contains (item (id) of [letters]) ?> then
    set [color] effect to 130
  else
    set [ghost] effect to 75
  end
end

when this sprite clicked
start sound [Pop]
set [guess] to (item (id) of [letters])
broadcast [key clicked]` },
    { name: 'Strip', from: 'Strip', x: 76, y: 130 },
    { name: 'Next', from: 'Buttons', x: 6, y: -146, costume: 'next', costumes: ['next'], code: `
when this sprite clicked
broadcast [new word]

when [space] key pressed
if <not <(state) = [guess]>> then
  broadcast [new word]
end` },
    { name: 'Two Players', from: 'Buttons', x: 148, y: -146, costume: 'two', costumes: ['two'], code: 'when this sprite clicked\nbroadcast [two players]' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write (note) at (76 - (((length of (note)) + 1) * 6)) 132 size 60
  write (join [STREAK ] (streak)) at 0 164 size 48
  write (join [BEST ] (best)) at 130 164 size 48
end` },
  ],
  steps: [
    { title: 'A secret word', do: 'The lists words and topics belong together. Draw from a pool of numbers, so no word comes twice before all 30 were used.', code: 'set [i] to (pick random 1 to (length of [pool]))\nset [pick] to (item (i) of [pool])\ndelete (i) of [pool]' },
    { title: 'Tiles', do: 'Lay one clone for each letter of the word. Work out the first place from the length, so the row is always in the middle.' },
    { title: 'Letters from the keyboard', do: 'When any key is pressed, go through the 26 letters and ask which one it is. Then the block try the letter takes over. The clicked keys use the same block.' },
    { title: 'Compare all places', do: 'Go through the word from the first to the last letter. Count hits. A word like BANANA has three hits for A, so never stop at the first one.', code: 'if <(letter (i) of (word)) = (guess)> then\n  change [hits] by 1\nend' },
    { title: 'Used letters', do: 'Add every guess to used. A letter that is in the list already must not count again. Tiles and keys only look into this list to know what to show.' },
    { title: 'Seven cells', do: 'No hit costs a fuel cell. With 0 cells the round is lost and all tiles open. The clones of Fuel compare their id with fuel.' },
    { title: 'Lift off', do: 'In the same loop count the places that are still open. When none is left, the round is won and the rocket starts.' },
    { title: 'Two players', do: 'Ask for a secret word. Keep only real letters and use the capital ones from the list letters. Too short or too long? Then take a word from the pool.' },
  ],
  hints: ['A letter opens only one tile? The loop must run through the whole word.', 'Wrong letters cost two cells? A held key fires again and again. Look into used first.', 'Tiles of the last word stay? All clones must delete themselves when new tiles is sent.', 'Small letters in the word? They compare fine, but a costume a does not exist.'],
  extra: ['Add a hint that opens one letter for two fuel cells.', 'Give points: long words and spare cells count more.', 'Add your own topic with six words.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Every word gets one tile for each letter', test: [['wait', 0.5], ready, ['is', 'l("words").includes(v("word")) && l("topics").includes(v("topic"))', 'Word and topic should come from the lists.'], ['is', 'clones("Tile") === String(v("word")).length', 'There should be as many tiles as letters.'], ['is', 'all("Tile").every((t) => t.costume === "empty")', 'At first all tiles should be empty.']] },
    { medal: 'bronze', step: 4, text: 'One letter opens all its places', test: [['wait', 0.5], ready, ...secret('BANANA', 'FOOD'), ...press('a'), ['is', 'v("hits") == 3 && v("fuel") == 7', 'BANANA has three times A.'], ...press('n'), ['is', 'v("hits") == 2', 'And two times N.']] },
    { medal: 'silver', step: 6, text: 'A wrong letter costs one cell, but only once', test: [['wait', 0.5], ready, ...secret('KOALA'), ...press('zz'), ['key', 'z', 1], ['is', 'v("fuel") == 6 && l("used").length === 1', 'Z should cost one cell, also when it is pressed again.'], ['is', 'all("Fuel").filter((f) => f.costume === "full").length === 6', 'Six full cells should show.']] },
    { medal: 'silver', step: 5, text: 'The key pictures work like the keyboard', test: [['wait', 0.5], ready, ...secret('KOALA'), ['clickall', 'Key', '[10, 25]'], ['wait', 0.2], ['is', 'l("used").join("") === "KZ" && v("fuel") == 6', 'Clicks on K and Z should count as guesses.'], ['is', 'all("Key")[25].ghost > 30 && all("Key")[0].ghost < 5', 'The wrong key should fade.']] },
    { medal: 'gold', step: 7, text: 'The last letter starts the rocket', test: [['wait', 0.5], ready, guess, ['is', 'v("state") === "won" && v("streak") == 1', 'With all letters found, state should be won.'], ['until', 's("Rocket").y > 100', 6, 'The rocket should fly up.'], ['key', 'space', 0.1], ready, ['is', 'l("used").length === 0 && v("fuel") == 7 && s("Rocket").y < 0', 'Space should begin a new round.']] },
    { medal: 'gold', step: 6, text: 'Seven misses end the round', test: [['wait', 0.5], ready, ...secret('KOALA'), ...press('bcdefgh'), ['is', 'v("state") === "lost" && v("fuel") == 0 && v("streak") == 0', 'After seven wrong letters state should be lost.'], ...press('k'), ['is', 'l("used").length === 7', 'After the end no letter may count.']] },
    { medal: 'gold', step: 8, text: 'A friend can type a secret word', test: [['wait', 0.5], ready, ['click', 'Two Players'], ['until', 'asked() !== null', 3, 'The button should ask for a word.'], ['answer', 'Ice-cream 7!'], ready, ['is', 'v("word") === "ICECREAM"', 'Only letters should be left, as capitals.'], ...press('c'), ['is', 'v("hits") == 2', 'Then the round should work as always.']] },
  ],
  play: [['wait', 0.5], ready, ['click', 'Two Players'], ['wait', 0.3], ['answer', 'penguin'], ready, ...press('neaxsu'), ['wait', 0.3], ['shot'], guess, ['wait', 1.35], ['shot'], ['is', 'v("state") === "won"', 'won'], ['wait', 1], ['key', 'space', 0.1], ready, ...Array(8).fill(0).flatMap(() => [guess, ['wait', 2.4], ['key', 'space', 0.1], ready]), ['is', 'v("streak") == 9 && l("pool").length === 20', 'no word twice'], ['click', 'Two Players'], ['wait', 0.3], ['answer', 'river'], ready, ...press('zqxjkpt'), ['wait', 0.5], ['is', 'v("state") === "lost" && v("best") == 9', 'lost'], ['shot'], ['flag'], ['wait', 0.5], ready, ['is', 'v("streak") == 0 && v("fuel") == 7', 'plays again']],
}
