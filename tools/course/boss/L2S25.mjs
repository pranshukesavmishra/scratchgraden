import { C, lite, dark, pic, star } from '../../art/draw.mjs'
import { ALL, letters, put } from './kit.mjs'
const WORDS = 'ABOUT ACORN ALARM ALBUM ALIEN ANGEL ANGRY APPLE APRON ARENA BACON BADGE BEACH BERRY BIRTH BLACK BLOCK BOARD BREAD BRICK BRUSH BUNNY CABIN CANDY CHAIR CHALK CHEST CLOCK CLOUD CLOWN COACH COMET CORAL CRANE CROWN DAISY DANCE DONUT DREAM DRESS DRINK DRIVE EAGLE EARLY EARTH ELBOW EMPTY FAIRY FEAST FENCE FIELD FLAME FLOOR FLUTE FRESH FROST FRUIT GHOST GIANT GLASS GLOVE GRAPE GRASS GREEN HAPPY HEART HELLO HONEY HORSE HOTEL HOUSE IGLOO JELLY JUICE KAYAK KOALA LAUGH LEMON LIGHT LLAMA LUNCH MAGIC MANGO MAPLE MARCH MEDAL MONEY MOUSE MOVIE MUSIC NIGHT NINJA NOISE NURSE OCEAN OLIVE ONION OTTER PANDA PAPER PARTY PEARL PHONE PIANO PIZZA PLANE PLANT PUPPY QUEEN QUIET RADIO RAVEN RIVER ROBOT ROCKY SALAD SHARK SHEEP SKATE SMILE SNAKE SPACE SPOON STORM SUGAR SWEET TABLE TEETH TIGER TOAST TOWER TRAIN TREAT TRUCK UNCLE VIDEO VISIT VOICE WAGON WATCH WATER WHALE WHEEL WITCH WORLD WRITE YOUNG ZEBRA'.split(' ').sort().slice(0, 150)
const room = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#2A3F78', '#4A2A6E']).circ(300, 40, 190, ['rgba(255,214,120,0.26)', 'rgba(255,214,120,0)', 'glow'])
  for (let i = 0; i < 9; i++) p.rect(i * 60 - 20, 0, 24, 360, 0, 'rgba(255,255,255,0.025)')
  p.rect(14, 4, 214, 244, 14, 'rgba(14,10,42,0.55)', 'rgba(255,255,255,0.18)', 2).rect(240, 4, 228, 244, 14, ['#FFF3D6', '#F3D9A4'], '#7A4A1E', 3).circ(354, 6, 6, '#FB4D5E', C.ink, 2).text('WORD DETECTIVE', 354, 34, 20, '#5A2A05').rect(256, 44, 196, 2, 1, '#C79A5B').rect(6, 254, 468, 104, 12, 'rgba(14,10,42,0.55)')
})
const tile = (c, s = 36) => pic(s, s, (p) => p.rect(1, 2.5, s - 2, s - 3.5, s * 0.17, dark(c, 0.45)).rect(1, 1, s - 2, s - 4, s * 0.17, [lite(c, 0.25), c], dark(c, 0.55), 1.6))
const key = (t, c) => pic(74, 29, (p) => p.rect(1, 2.5, 72, 25.5, 6, dark(c, 0.5)).rect(1, 1, 72, 24, 6, [lite(c, 0.3), c], C.ink, 1.6).text(t, 37, 19, 14, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }))
const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'], spot = (c) => { const r = ROWS.findIndex((q) => q.includes(c)); return [ROWS[r].indexOf(c) * 32 - 16 * ROWS[r].length + 16, -92 - r * 32] }
const preview = pic(480, 360, (p) => {
  const L = letters(ALL), col = { 1: '#39407A', 2: '#7C8499', 3: '#E9A91B', 4: '#27AE60' }
  for (let i = 0; i < 30; i++) { const c = 'CLOUDGLOVECLUES'[i], x = 41 + (i % 5) * 40, y = 28 + Math.floor(i / 5) * 39; put(p, tile(col['442322422344444'[i] ?? 1]), x, y); if (c) put(p, L[c], x, y - 1, 0.8) }
  for (const c of ROWS.join('')) { const [x, y] = spot(c); put(p, tile('#8D97D8', 29), x + 240, 180 - y); put(p, L[c], x + 240, 179 - y, 0.58) }
})
const word = (w) => [...[...w].map((c) => ['tap', ...spot(c)]), ['wait', 0.1], ['tap', 197, -92], ['wait', 1.4]], secret = (w) => ['set', 'secret', w]
const go = [['wait', 0.5], ['is', 'v("mode") === "play" && String(v("secret")).length === 5', 'After the flag mode should be play and secret should hold a word.']]
const row = (n) => `l('marks').slice(${(n - 1) * 5}, ${n * 5}).join('')`
export default {
  id: 'L2S25', title: 'Word Detective', idea: 'Every clue is counted once. That is how two equal letters get the right colors.',
  story: 'A word is missing from the big book. You have six tries. Green means right place, yellow means wrong place, gray means not in the word.', how: 'Type with the keys on your keyboard or click the letters. Space checks, left arrow takes a letter back. HINT helps once, but then your streak does not grow.',
  power: [['(item # of (typed) in [rest])', 'finds a clue and lets you use it up'], ['<(guess) < (item (mid) of [words])>', 'words can be compared like numbers'], ['<key (letter (i) of [ABCDE]) pressed?>', '26 keys in one loop']],
  scenes: { 'Detective Room': room }, backdrops: ['Detective Room'],
  art: { Board: { costumes: { preview, empty: tile('#39407A'), gray: tile('#7C8499'), yellow: tile('#E9A91B'), green: tile('#27AE60'), 'key-empty': tile('#8D97D8', 29), 'key-gray': tile('#4A5068', 29), 'key-yellow': tile('#E9A91B', 29), 'key-green': tile('#27AE60', 29), CHECK: key('CHECK', '#34D399'), BACK: key('BACK', '#FF8A3D'), HINT: key('HINT', '#FF6AC6'), ...letters(ALL), ...Object.fromEntries(Object.entries(letters(ALL, '#5A2A05')).map(([k, q]) => ['ink ' + k, q])) } }, Spark: { costumes: { spark: pic(26, 26, (p) => p.poly(star(13, 13, 11.5), [lite(C.gold, 0.6), C.gold], '#8A5A00', 1.5)) } } },
  vars: { mode: 'play', secret: '', guess: '', typed: '', 'try': 1, streak: 0, looks: 0, message: '', news: '' },
  lists: { words: WORDS, letters: Array(30).fill(''), marks: Array(30).fill(1), 'key marks': Array(26).fill(1), chart: [0, 0, 0, 0, 0, 0], rows: ROWS, tools: ['CHECK', 'BACK', 'HINT'] },
  stage: { code: `
when stage clicked
if <(mouse y) < -76> then
  if <(mouse x) > 156> then
    set [typed] to (item ([ceiling] of ((-76 - (mouse y)) / 32)) of [tools])
  else
    set [typed] to (item ([ceiling] of ((-76 - (mouse y)) / 32)) of [rows])
    set [typed] to (letter ([ceiling] of (((mouse x) + ((length of (typed)) * 16)) / 32)) of (typed))
  end
  broadcast [typed]
end

when [space] key pressed
set [typed] to [CHECK]
broadcast [typed]

when [left arrow] key pressed
set [typed] to [BACK]
broadcast [typed]` },
  sprites: [
    { name: 'Board', from: 'Board', costume: 'preview', vars: { i: 0, low: 0, high: 0, mid: 0, base: 0, n: 0, 'hint used': 0 }, lists: { ABC: [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], 'key x': [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => spot(c)[0]), 'key y': [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => spot(c)[1]), rest: [], colors: ['empty', 'gray', 'yellow', 'green'] }, sounds: ['Pop', 'Win', 'Lose', 'Oops', 'Collect', 'Zip'], give: `
define type (text) at (left) (up) size (big) ink (ink) :: fast
set size to (big) %
set [n] to 0
repeat (length of (text))
  change [n] by 1
  go to x: ((left) + (((n) * (big)) * 0.2)) y: (up)
  switch costume to (join (ink) (letter (n) of (text)))
  stamp
end`, code: `
when green flag clicked
hide
set [streak] to 0
delete all of [chart]
repeat 6
  add 0 to [chart]
end
new word

define new word :: fast
set [mode] to [play]
set [secret] to (item (pick random 1 to (length of [words])) of [words])
set [try] to 1
set [guess] to []
set [hint used] to 0
set [message] to [FIND THE WORD]
set [news] to [6 TRIES LEFT]
delete all of [letters]
delete all of [marks]
repeat 30
  add [ ] to [letters]
  add 1 to [marks]
end
delete all of [key marks]
repeat 26
  add 1 to [key marks]
end
draw it all

when [any] key pressed
set [i] to 0
repeat 26
  change [i] by 1
  if <key (letter (i) of [ABCDEFGHIJKLMNOPQRSTUVWXYZ]) pressed?> then
    set [typed] to (letter (i) of [ABCDEFGHIJKLMNOPQRSTUVWXYZ])
    broadcast [typed]
  end
end

when I receive [typed]
if <(mode) = [over]> then
  if <(typed) = [CHECK]> then
    start sound [Zip]
    new word
  end
else
  if <(mode) = [play]> then
    use the key
  end
end

define use the key
if <(typed) = [CHECK]> then
  if <(length of (guess)) = 5> then
    look up (guess)
    if <(mid) = 0> then
      start sound [Oops]
      set [message] to [NOT IN MY BOOK]
      draw it all
    else
      judge
    end
  end
else
  if <(typed) = [BACK]> then
    take one back
  else
    if <(typed) = [HINT]> then
      give a hint
    else
      if <<(length of (typed)) = 1> and <(length of (guess)) < 5>> then
        start sound [Pop]
        set [guess] to (join (guess) (typed))
        replace item ((((try) - 1) * 5) + (length of (guess))) of [letters] with (typed)
      end
    end
  end
  draw it all
end

define take one back :: fast
if <(length of (guess)) > 0> then
  replace item ((((try) - 1) * 5) + (length of (guess))) of [letters] with [ ]
  set [i] to 0
  set [mid] to (guess)
  set [guess] to []
  repeat ((length of (mid)) - 1)
    change [i] by 1
    set [guess] to (join (guess) (letter (i) of (mid)))
  end
end

define look up (word) :: fast
set [low] to 1
set [high] to (length of [words])
set [looks] to 0
repeat until <(low) > (high)>
  change [looks] by 1
  set [mid] to ([floor] of (((low) + (high)) / 2))
  if <(item (mid) of [words]) = (word)> then
    stop [this script]
  end
  if <(word) < (item (mid) of [words])> then
    set [high] to ((mid) - 1)
  else
    set [low] to ((mid) + 1)
  end
end
set [mid] to 0

define judge
set [mode] to [wait]
set [news] to (join [FOUND IN ] (join (looks) [ LOOKS]))
set [base] to (((try) - 1) * 5)
find the greens
find the yellows
show the colors
if <(guess) = (secret)> then
  start sound [Win]
  broadcast [sparks]
  set [message] to [CASE CLOSED!]
  if <(hint used) = 0> then
    change [streak] by 1
  end
  replace item (try) of [chart] with ((item (try) of [chart]) + 1)
  set [news] to [SPACE: NEXT WORD]
  set [mode] to [over]
else
  change [try] by 1
  set [guess] to []
  set [mode] to [play]
  set [message] to (join (7 - (try)) [ TRIES LEFT])
  if <(try) = 7> then
    start sound [Lose]
    set [streak] to 0
    set [message] to (join [IT WAS ] (secret))
    set [news] to [SPACE: NEXT WORD]
    set [mode] to [over]
  end
end
draw it all

define find the greens :: fast
delete all of [rest]
set [i] to 0
repeat 5
  change [i] by 1
  if <(letter (i) of (guess)) = (letter (i) of (secret))> then
    replace item ((base) + (i)) of [marks] with 4
  else
    replace item ((base) + (i)) of [marks] with 2
    add (letter (i) of (secret)) to [rest]
  end
end

define find the yellows :: fast
set [i] to 0
repeat 5
  change [i] by 1
  if <(item ((base) + (i)) of [marks]) = 2> then
    if <[rest] contains (letter (i) of (guess)) ?> then
      replace item ((base) + (i)) of [marks] with 3
      delete (item # of (letter (i) of (guess)) in [rest]) of [rest]
    end
  end
end

define show the colors
set [low] to 0
repeat 5
  change [low] by 1
  color key (letter (low) of (guess)) (item ((base) + (low)) of [marks])
  set [high] to ((base) + (low))
  draw it all
  start sound [Collect]
  wait 0.15 seconds
end
set [high] to 30

define color key (letter) (mark) :: fast
set [mid] to (item # of (letter) in [ABC])
if <(mark) > (item (mid) of [key marks])> then
  replace item (mid) of [key marks] with (mark)
end

define give a hint :: fast
if <(hint used) = 0> then
  set [hint used] to 1
  set [i] to (pick random 1 to 5)
  set [message] to (join [LETTER ] (join (i) (join [ IS ] (letter (i) of (secret)))))
else
  set [message] to [ONLY ONE HINT]
end

define draw it all :: fast
erase all
set [i] to 0
repeat 30
  change [i] by 1
  go to x: (((((i) - 1) mod 5) * 40) - 199) y: (152 - (([floor] of (((i) - 1) / 5)) * 39))
  set size to 100 %
  if <<(mode) = [wait]> and <(i) > (high)>> then
    switch costume to [empty]
  else
    switch costume to (item (item (i) of [marks]) of [colors])
  end
  stamp
  type (item (i) of [letters]) at ((x position) - 16) ((y position) + 1) size 80 ink []
end
draw the keys
draw the notes

define draw the keys :: fast
set [i] to 0
repeat 26
  change [i] by 1
  go to x: (item (i) of [key x]) y: (item (i) of [key y])
  set size to 100 %
  switch costume to (join [key-] (item (item (i) of [key marks]) of [colors]))
  stamp
  type (item (i) of [ABC]) at ((x position) - 11) ((y position) + 1) size 58 ink []
end
set size to 100 %
go to x: 197 y: -92
repeat 3
  switch costume to (item (([abs] of ((y position) + 60)) / 32) of [tools])
  stamp
  change y by -32
end

define draw the notes :: fast
type (message) at 16 116 size 62 ink [ink ]
type (news) at 16 94 size 46 ink [ink ]
type (join [STREAK ] (streak)) at 16 66 size 56 ink [ink ]
set [i] to 0
repeat 6
  change [i] by 1
  type (i) at 16 (58 - ((i) * 19)) size 46 ink [ink ]
  bar 42 (58 - ((i) * 19)) ((item (i) of [chart]) * 14)
  type (item (i) of [chart]) at ((x position) + 4) (58 - ((i) * 19)) size 46 ink [ink ]
end

define bar (x) (y) (long) :: fast
go to x: (x) y: (y)
set pen color to [#27AE60]
set pen size to 12
if <(long) > 140> then
  bar (x) (y) 140
else
  pen down
  change x by (long)
  pen up
end` },
    { name: 'Spark', from: 'Spark', visible: false, vars: { copy: 0, 'move y': 0, 'move x': 0 }, give: `
when I receive [sparks]
if <(copy) = 0> then
  throw sparks
end

define throw sparks :: fast
set [copy] to 1
repeat 24
  go to x: (pick random -200 to -40) y: (pick random -20 to 100)
  set [move x] to (pick random -4.0 to 4.0)
  set [move y] to (pick random 2.0 to 9.0)
  create clone of [myself]
end
set [copy] to 0

when I start as a clone
show
repeat 34
  change x by (move x)
  change y by (move y)
  change [move y] by -0.6
  turn right 15 degrees
end
delete this clone` },
  ],
  steps: [
    { title: 'Type a word', do: 'A key or a click sets typed and sends the message typed. The board joins it to guess and writes it into the list letters.' },
    { title: 'Look it up fast', do: 'The 150 words are sorted. Look in the middle. Is your word before it? Then forget the upper half. So 8 looks are always enough.', code: 'set [mid] to ([floor] of (((low) + (high)) / 2))\nif <(word) < (item (mid) of [words])> then\n  set [high] to ((mid) - 1)\nelse\n  set [low] to ((mid) + 1)\nend' },
    { title: 'First the greens', do: 'Compare letter by letter. The same: mark 4, green. Not the same: mark 2, gray, and the letter of the secret word goes into the list rest.' },
    { title: 'Then the yellows', do: 'Is a gray letter in rest? Make it yellow and delete this letter from rest. So each letter of the secret word gives only one clue.', code: 'delete (item # of (letter (i) of (guess)) in [rest]) of [rest]' },
    { title: 'Color the keys', do: 'A key only gets better: gray, yellow, green. Change it only if the new mark is higher than the old one.' },
    { title: 'Win or lose', do: 'Same word: count the try in the chart, the streak goes up. After try 6 show the secret word, the streak is 0.' },
    { title: 'Hint and chart', do: 'One hint in each game shows a letter and its place. The chart draws a green bar for every number of tries.' },
  ],
  hints: ['Secret APPLE, guess PUPPY: only two of the three P may get a color.', 'Looking up by halving works only if the list is sorted from A to Z.', 'Do the greens for all 5 letters before you start with the yellows.', 'Good first words have many different letters, like CRANE.'],
  extra: ['Add 50 words of your own. Keep the list sorted!', 'Hard mode: a green letter must be used again in the next try.', 'Let the computer guess your word and see how many tries it needs.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Letters can be typed and taken back', test: [...go, ['tap', ...spot('C')], ['tap', ...spot('A')], ['key', 't', 0.05], ['wait', 0.1], ['is', 'v("guess") === "CAT" && l("letters")[2] === "T"', 'Clicks and keys should write CAT into guess and letters.'], ['key', 'left arrow', 0.05], ['wait', 0.1], ['is', 'v("guess") === "CA" && String(l("letters")[2]).trim() === ""', 'Back should take the last letter away.']] },
    { medal: 'silver', step: 2, text: 'A word is found with 8 looks or less', test: [...go, secret('PIZZA'), ...word('WORLD').slice(0, 5), ['key', 'space', 0.05], ['wait', 1.4], ['is', 'v("looks") > 1 && v("looks") <= 8', 'looks should count the halving, 8 at most.'], ['is', 'v("try") == 2', 'WORLD is in the book, so it is try 2 now.'], ...word('QQQQQ'), ['is', 'v("try") == 2 && v("guess") === "QQQQQ"', 'A word that is not in the book should not cost a try.']] },
    { medal: 'silver', step: 3, text: 'Right letters in the right place are green', test: [...go, secret('CROWN'), ...word('CLOWN'), ['is', `${row(1)} === '42444'`, 'CLOWN for CROWN should give green, gray, green, green, green.'], ['is', 'l("key marks")[2] == 4 && l("key marks")[11] == 2', 'The keys C and L should be green and gray.']] },
    { medal: 'gold', step: 4, text: 'Repeated letters get the right colors', test: [...go, secret('APPLE'), ...word('PUPPY'), ['is', `${row(1)} === '32422'`, 'PUPPY for APPLE: only the first P yellow and the third green.'], ...word('LLAMA'), ['is', `${row(2)} === '32322'`, 'LLAMA for APPLE: one L yellow, one A yellow, the rest gray.']] },
    { medal: 'silver', step: 6, text: 'A win counts in the chart and in the streak', test: [...go, secret('TIGER'), ...word('OTTER'), ...word('TIGER'), ['is', 'v("mode") === "over" && l("chart")[1] == 1 && v("streak") == 1', 'A win on try 2 should count in item 2 of chart, streak 1.'], ['key', 'space', 0.05], ['wait', 0.2], ['is', 'v("mode") === "play" && v("try") == 1 && l("marks").every((q) => q == 1)', 'Space should start a new word with an empty board.']] },
    { medal: 'gold', step: 6, text: 'Six wrong tries end the case', test: [...go, secret('ZEBRA'), ...['CLOUD', 'MUSIC', 'HOTEL', 'NIGHT', 'JUICE', 'FLUTE'].flatMap(word), ['is', 'v("mode") === "over" && v("streak") == 0 && /ZEBRA/.test(v("message"))', 'After 6 wrong tries the secret word should be shown.']] },
  ],
  play: [...go, secret('GRAPE'), ...word('EARLY'), ...word('BREAD'), ...word('GRASS'), ['tap', ...spot('G')], ['tap', ...spot('R')], ['tap', ...spot('A')], ['wait', 0.2], ['shot'], ['tap', ...spot('P')], ['tap', ...spot('E')], ['key', 'space', 0.05], ['wait', 1.2], ['is', 'v("streak") == 1 && l("chart")[3] == 1', 'won'], ['shot'], ['key', 'space', 0.05], ['wait', 0.3], ['tap', 197, -156], ['wait', 0.2], ['is', '/LETTER/.test(v("message"))', 'hint'], secret('QUEEN'), ...['CLOUD', 'MUSIC', 'HOTEL', 'GREEN', 'SWEET', 'SHEEP'].flatMap(word), ['is', 'v("mode") === "over" && v("streak") == 0', 'lost'], ['shot'], ['flag'], ['wait', 0.4], ['is', 'v("mode") === "play" && l("chart")[3] == 0', 'flag'], ['shot']],
}
