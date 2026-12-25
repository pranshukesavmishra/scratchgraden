import { C, lite, dark, pic } from '../../art/draw.mjs'
import { button, words, lettersArt } from './kit5.mjs'
// Tunes as text: a sign for the key and a number for the length in eighths. c 1 d 2 e f 3 g 4 a 5 b 6 are the keys from C to the next C.
const TUNES = ['c2d2e2c2c2d2e2c2e2f2g4e2f2g4g1a1g1f1e2c2g1a1g1f1e2c2c2g2c4c2g2c4', 'c2c2g2g2a2a2g4f2f2e2e2d2d2c4g2g2f2f2e2e2d4g2g2f2f2e2e2d4c2c2g2g2a2a2g4f2f2e2e2d2d2c4', 'e1g1a2g2e2d1e1g2e4c1d1e2g2a2g1e1d2c4a1b162b2a2g1a1b2g4e1g1a2g1e1d2c2d2c4']
const KEYS = ['a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j', 'k'], BLACK = [2, 4, 7, 9, 11], isB = (n) => BLACK.includes(((n - 1) % 12) + 1)
const XS = []; let wx = 0; for (let n = 1; n <= 24; n++) XS.push(isB(n) ? wx * 30 - 210 : -195 + wx++ * 30)
const W = words([['Piano Roll', -228, 160, 84], ['Speed 100 %', -92, 160, 76], ['Key C', 36, 160, 76], ['', 108, 160, 76], ['', 0, 60, 100, 'mid']])
const B = [['Listen', C.mint], ['Learn', C.sky], ['Play', C.pink], ['Record', C.red], ['Tune', C.orange]]
const room = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#1D1350', '#3A2A7E']); for (let n = 1; n <= 24; n++) if (!isB(n)) p.rect(XS[n - 1] + 226, 36, 28, 218, 4, n % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.09)'); p.rect(20, 252, 440, 5, 2, C.gold); p.rect(12, 257, 456, 100, 8, '#120B33'); for (const b of [false, true]) for (let n = 1; n <= 24; n++) if (isB(n) === b) b ? p.rect(XS[n - 1] + 231.5, 259, 17, 57, 4, ['#4A4070', '#1B1338'], C.ink, 2.4) : p.rect(XS[n - 1] + 226.5, 259, 27, 91, 5, ['#FFFFFF', '#DCD4F2'], C.ink, 2.4) })
const press = (n, s = 0.12) => ['key', KEYS[n - 1], s]
const PLAYER = `(() => { const now = v('now'), k = []; l('note time').forEach((t, i) => { if (now >= Number(t) - 0.03 && now < Number(t) + 0.12 && l('note done')[i] != 1) k.push('awsedftgyhujk'.split('').length ? ['a','w','s','e','d','f','t','g','y','h','u','j','k'][l('note key')[i] - 1] : 'a') }); return k })()`
const begin = (i) => [['wait', 0.5], i ? ['click', 'Button', i - 1] : ['click', 'Button'], ['wait', 0.2]]
export default {
  id: 'L2S39', title: 'Piano Roll', idea: 'A tune is a text with two letters for each note. The same three lists make it fall, play, wait for you, and even remember what you played yourself.',
  story: 'Colored bars fall onto a piano with 24 keys. When a bar touches the gold line, its key must sound. Listen first, then learn, then play. In the end record a tune of your own!', how: 'The keys A S D F G H J K play the white keys, W E T Y U the black ones. You can click the piano too. Up and down change the speed, left and right the pitch.',
  art: { Letter: lettersArt(), 'Piano Key': { costumes: { white: pic(30, 94, (p) => p.rect(1.5, 0, 27, 91, 5, ['#FFFFFF', '#DCD4F2'], C.ink, 2.4), 15, 0), 'white-down': pic(30, 94, (p) => p.rect(1.5, 0, 27, 91, 5, ['#FFE9A8', '#FFC83D'], C.ink, 2.4), 15, 0), black: pic(20, 60, (p) => p.rect(1.5, 0, 17, 57, 4, ['#4A4070', '#1B1338'], C.ink, 2.4), 10, 0), 'black-down': pic(20, 60, (p) => p.rect(1.5, 0, 17, 57, 4, ['#FF9AD6', '#E23FA4'], C.ink, 2.4), 10, 0) } }, Button: { costumes: Object.fromEntries(B.map(([n, c]) => [n, button(n, c, 84, 34, 19)])) } },
  scenes: { 'Piano Room': room }, backdrops: ['Piano Room'],
  vars: { mode: 'menu', tune: 1, now: 0, before: 0, speed: 100, shift: 0, hits: 0, wrong: 0, i: 0, n: 0, word: '', 'at time': 0, ends: 0, waiting: 0, 'black keys': '-2-4-7-9-11-14-16-19-21-23-' },
  lists: { tunes: TUNES, names: ['Brother Jacob', 'Twinkle', 'Little Rocket', 'My tune'], signs: ['c', '1', 'd', '2', 'e', 'f', '3', 'g', '4', 'a', '5', 'b', '6'], 'key names': KEYS, 'key x': XS, 'note time': [], 'note key': [], 'note long': [], 'note done': [], 'song key': Array(24).fill(0), fresh: [], 'my time': [], 'my key': [], 'my long': [], letters: ['C', 'C sharp', 'D', 'D sharp', 'E', 'F', 'F sharp', 'G', 'G sharp', 'A', 'A sharp', 'B'], ...W.lists },
  stage: { sounds: ['Win', 'Pop'], code: `
when green flag clicked
set [mode] to [menu]
set [speed] to 100
set [shift] to 0
delete all of [fresh]
read the tune
show the numbers
forever
  if <not <(mode) = [menu]>> then
    one frame
  end
  check the fresh keys
end

define read the tune :: fast
delete all of [note time]
delete all of [note key]
delete all of [note long]
delete all of [note done]
set [at time] to 0
if <(tune) = 4> then
  set [i] to 1
  repeat (length of [my time])
    new note at (item (i) of [my time]) key (item (i) of [my key]) long (item (i) of [my long])
    change [i] by 1
  end
else
  set [word] to (item (tune) of [tunes])
  set [i] to 1
  repeat ((length of (word)) / 2)
    set [n] to (item # of (letter (i) of (word)) in [signs])
    if <(n) > 0> then
      new note at (at time) key ((n) + (shift)) long ((letter ((i) + 1) of (word)) * 0.25)
    end
    change [at time] by ((letter ((i) + 1) of (word)) * 0.25)
    change [i] by 2
  end
end

define new note at (when) key (which) long (long) :: fast
add (when) to [note time]
add (which) to [note key]
add (long) to [note long]
add 0 to [note done]
set [ends] to ((when) + (long))

define one frame :: fast
if <(mode) = [record]> then
  set [now] to (timer)
else
  if <(waiting) = 0> then
    change [now] by (((timer) - (before)) * ((speed) / 100))
  end
  set [before] to (timer)
  look at the notes
  if <(now) > ((ends) + 1)> then
    end the tune
  end
end

define look at the notes :: fast
set [waiting] to 0
set [i] to 1
repeat (length of [note time])
  if <<(item (i) of [note time]) < (now)> and <(item (i) of [note done]) = 0>> then
    if <(mode) = [listen]> then
      replace item (i) of [note done] with 1
      replace item (item (i) of [note key]) of [song key] with (item (i) of [note long])
    end
    if <(mode) = [learn]> then
      set [waiting] to 1
    end
    if <<(mode) = [play]> and <((item (i) of [note time]) + 0.3) < (now)>> then
      replace item (i) of [note done] with 2
    end
  end
  change [i] by 1
end

define check the fresh keys :: fast
repeat (length of [fresh])
  if <<(mode) = [learn]> or <(mode) = [play]>> then
    compare (item 1 of [fresh])
  end
  delete 1 of [fresh]
end

define compare (pressed) :: fast
set [n] to 0
set [i] to 1
repeat until <<(n) > 0> or <<(i) > (length of [note time])> or <(item (i) of [note time]) > ((now) + 0.3)>>>
  if <<(item (i) of [note done]) = 0> and <(item (i) of [note key]) = (pressed)>> then
    set [n] to (i)
  end
  change [i] by 1
end
if <(n) > 0> then
  replace item (n) of [note done] with 1
  change [hits] by 1
else
  change [wrong] by 1
end
show the numbers

define end the tune :: fast
if <not <(mode) = [listen]>> then
  start sound [Win]
  replace item 5 of [say] with (join (join (hits) [ of ]) (join (length of [note time]) (join [ notes, wrong keys: ] (wrong))))
end
set [mode] to [menu]

define show the numbers :: fast
replace item 1 of [say] with (item (tune) of [names])
replace item 2 of [say] with (join (join [Speed ] (speed)) [ %])
replace item 3 of [say] with (join [Key ] (item ((shift) + 1) of [letters]))
replace item 4 of [say] with (join (join [Hits ] (hits)) (join [ of ] (length of [note time])))

when I receive [start]
read the tune
set [hits] to 0
set [wrong] to 0
set [waiting] to 0
set [now] to -2
delete all of [fresh]
reset timer
set [before] to 0
replace item 5 of [say] with []
if <(mode) = [record]> then
  delete all of [my time]
  delete all of [my key]
  delete all of [my long]
  delete all of [note time]
  replace item 5 of [say] with [Play! Click Record again to stop]
end
show the numbers

when I receive [stop recording]
set [mode] to [menu]
if <(length of [my time]) > 0> then
  set [tune] to 4
  replace item 5 of [say] with (join (length of [my time]) [ notes saved. Click Listen!])
end
read the tune
show the numbers

when I receive [next tune]
set [tune] to (((tune) mod (3 + <(length of [my time]) > 0>)) + 1)
set [mode] to [menu]
replace item 5 of [say] with []
read the tune
show the numbers

when [up arrow] key pressed
if <(speed) < 150> then
  change [speed] by 10
end
show the numbers

when [down arrow] key pressed
if <(speed) > 50> then
  change [speed] by -10
end
show the numbers

when [right arrow] key pressed
if <<(shift) < 11> and <(mode) = [menu]>> then
  change [shift] by 1
  read the tune
  show the numbers
end

when [left arrow] key pressed
if <<(shift) > 0> and <(mode) = [menu]>> then
  change [shift] by -1
  read the tune
  show the numbers
end` },
  sprites: [
    { name: 'Roll', from: 'Spark', costumes: ['dot'], visible: false, vars: { k: 0, low: 0, high: 0, black: 0 }, code: `
when green flag clicked
hide
pen up
forever
  draw the bars
end

define draw the bars :: fast
erase all
if <not <(mode) = [record]>> then
  set [k] to 1
  repeat (length of [note time])
    set [low] to (-70 + (((item (k) of [note time]) - (now)) * 90))
    set [high] to ((low) + (((item (k) of [note long]) * 90) - 18))
    if <<(low) < 92> and <(high) > -66>> then
      draw one bar
    end
    change [k] by 1
  end
end

define draw one bar :: fast
set [black] to <(black keys) contains (join [-] (join (item (k) of [note key]) [-])) ?>
if <(item (k) of [note done]) = 1> then
  set pen color to [#5BE09A]
else
  if <(item (k) of [note done]) = 2> then
    set pen color to [#6B6490]
  else
    if <(black) = [true]> then
      set pen color to [#FF6AC6]
    else
      set pen color to [#38BDF8]
    end
  end
end
set pen size to (22 - (8 * <(black) = [true]>))
if <(low) < -62> then
  set [low] to -62
end
if <(high) > 92> then
  set [high] to 92
end
go to x: (item (item (k) of [note key]) of [key x]) y: (low)
pen down
set y to (high)
pen up` },
    { name: 'Piano Key', from: 'Piano Key', x: -195, y: -79, vars: { id: 0, was: 0, down: 0, left: 0, ground: 'white', 'my line': 0 }, code: `
when green flag clicked
build the piano

define build the piano :: fast
hide
set [ground] to [white]
set [id] to 0
repeat 24
  change [id] by 1
  if <not <(black keys) contains (join [-] (join (id) [-])) ?>> then
    put one key
  end
end
set [ground] to [black]
set [id] to 0
repeat 24
  change [id] by 1
  if <(black keys) contains (join [-] (join (id) [-])) ?> then
    put one key
  end
end
set [id] to 0

define put one key :: fast
switch costume to (ground)
go to x: (item (id) of [key x]) y: -79
create clone of [myself]

when I start as a clone
set instrument to 1
set tempo to 120
show
forever
  feel
  if <<(down) = 1> and <(was) = 0>> then
    set [was] to 1
    switch costume to (join (ground) [-down])
    play note ((id) + 59) for 0.3 beats
  end
  if <<(down) = 0> and <(was) = 1>> then
    set [was] to 0
    switch costume to (ground)
    let go
  end
  if <(left) > 0> then
    switch costume to (join (ground) [-down])
    play note ((id) + 59) for ((left) * 1.6) beats
    set [left] to 0
    switch costume to (ground)
  end
end

define feel :: fast
set [down] to 0
if <(id) < 14> then
  if <key (item (id) of [key names]) pressed?> then
    set [down] to 1
  end
end
if <<mouse down?> and <touching [mouse-pointer] ?>> then
  if <<(ground) = [black]> or <((mouse y) + 0) < -137>> then
    set [down] to 1
  end
end
if <<(down) = 1> and <(was) = 0>> then
  add (id) to [fresh]
  if <(mode) = [record]> then
    add (timer) to [my time]
    add (id) to [my key]
    add 0.2 to [my long]
    set [my line] to (length of [my time])
  end
end
set [left] to (item (id) of [song key])
replace item (id) of [song key] with 0

define let go :: fast
if <<(mode) = [record]> and <(my line) > 0>> then
  replace item (my line) of [my long] with ((timer) - (item (my line) of [my time]))
end
set [my line] to 0` },
    { name: 'Button', from: 'Button', x: -160, y: 122, vars: { id: 1 }, sounds: ['Pop'], code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 4
  change [id] by 1
  switch costume to (id)
  go to x: (((id) * 80) - 240) y: 122
  create clone of [myself]
end
set [id] to 1
switch costume to [Listen]
go to x: -160 y: 122

when this sprite clicked
start sound [Pop]
if <(id) = 5> then
  broadcast [next tune]
else
  if <<(id) = 4> and <(mode) = [record]>> then
    broadcast [stop recording]
  else
    set [mode] to (item (id) of [modes])
    broadcast [start]
  end
end`, lists: { modes: ['listen', 'learn', 'play', 'record'] } },
    W.sprite,
  ],
  steps: [
    { title: 'Read the text', do: 'Two letters are one note: the first is the key, the second the length in eighths. Walk through the text in steps of two. Write time, key and length into three lists. A sum of all lengths so far is the time.', code: 'set [n] to (item # of (letter (i) of (word)) in [signs])' },
    { title: 'Twenty-four keys', do: 'Make the white keys first and the black ones after them, so that black lies on top. key x says where each key is. Number 1 is note 60, so every key plays its number plus 59.' },
    { title: 'Press and let go', do: 'Each key remembers with was if it was down before. Only a new press plays the note and writes its number into the list fresh. The mouse works like the keyboard.' },
    { title: 'The bars fall', do: 'Draw every note as a thick pen line. Its lower end is 90 steps above the gold line for each second that is left. Draw all bars new in each frame.', code: 'set [low] to (-70 + (((item (k) of [note time]) - (now)) * 90))' },
    { title: 'A clock with a speed', do: 'now grows by the time since the last frame times the speed. So you can change the speed in the middle of the tune and nothing jumps.', code: 'change [now] by (((timer) - (before)) * ((speed) / 100))' },
    { title: 'Listen', do: 'When now passes the time of a note, write its length into song key. The key with that number sees it, lights up and plays.' },
    { title: 'Learn', do: 'If a note is due and not done, set waiting to 1. Then now stands still until you press the right key. Take all the time you need.' },
    { title: 'Play', do: 'Now the tune does not wait. A press within 0.3 seconds of a note with the same key is a hit and turns the bar green. Everything else is a wrong key.' },
    { title: 'Your own tune', do: 'Record writes the time of each press into my time, and how long you held it into my long. It becomes tune 4 and can fall, wait and count like all others.' },
    { title: 'Higher and lower', do: 'shift moves all keys of the tune to the right. Because it is added in one place only, bars, sound and hits fit together at once.' },
  ],
  hints: ['A note sounds again and again while you hold it? was must be set before the note plays.', 'The bars are right, but the sound is one key off? Say the number of the key and the number in note key.', 'Learn mode stops for ever? Look if the shift moved a note above key 13, then you must click it.', 'The clock jumps after a pause? before must be set in every frame, also while the tune waits.', 'Bars flicker? erase and draw belong into one block without screen refresh.'],
  extra: ['Write down a song you know. Whistle it, find the keys, then type the text.', 'Add a second voice: two texts that play at the same time.', 'Color the bars by key instead of by black and white.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The text of a tune becomes notes with time, key and length', test: [['wait', 0.6], ['is', `l('note time').length === 32 && l('note time')[4] == 2`, 'Brother Jacob has 32 notes, and note 5 starts after 2 seconds.'], ['is', `l('note key').slice(0, 4).join(',') === '1,3,5,1' && l('note long')[10] == 1`, 'The first keys are 1, 3, 5, 1.']] },
    { medal: 'bronze', step: 3, text: 'A press plays a key once, the mouse works too', test: [['wait', 0.6], press(1, 0.5), ['is', `all('Piano Key').length === 24`, 'The piano needs 24 keys.'], ['down', 's'], ['wait', 0.1], ['is', `/down/.test(all('Piano Key').find((k) => k.v('id') === 3).costume)`, 'The key S should press the second white key.'], ['up', 's'], ['wait', 0.4], ['mouse', 195, -160, true], ['wait', 0.1], ['is', `/down/.test(all('Piano Key').find((k) => k.v('id') === 24).costume)`, 'A click should press the last white key.'], ['mouse', 195, 100, false], ['wait', 0.4], ['is', `all('Piano Key').every((k) => !/down/.test(k.costume))`, 'After letting go all keys should be up.']] },
    { medal: 'silver', step: 6, text: 'Listen plays every note at its time', test: [...begin(0), ['is', '(window.seen = [], window.o = {}, true)', 'x'], ['bot', `(() => { for (const k of all('Piano Key')) { const d = /down/.test(k.costume); if (d && !window.o[k.v('id')]) window.seen.push(k.v('id')); window.o[k.v('id')] = d } return [] })()`, 9], ['is', `window.seen.slice(0, 8).join(',') === '1,3,5,1,1,3,5,1'`, 'The keys should light up in the order of the tune.'], ['is', `l('note done').filter((d) => d == 1).length >= 11`, 'Notes that were played should be marked as done.']] },
    { medal: 'silver', step: 7, text: 'Learn waits for the right key', test: [...begin(1), ['wait', 4], ['is', 'v("now") > -0.2 && v("now") < 0.2 && v("waiting") === 1', 'The tune should stop at the first note.'], press(8), ['wait', 0.3], ['is', 'v("now") < 0.2 && v("wrong") === 1', 'A wrong key must not go on.'], press(1), ['until', 'v("now") > 0.4', 3, 'The right key should let the tune go on.'], ['is', 'v("hits") === 1', 'The right key should count as a hit.']] },
    { medal: 'gold', step: 8, text: 'Play counts keys that are pressed in time', test: [...begin(2), ['bot', PLAYER, 9], ['is', 'v("hits") >= 10 && v("wrong") === 0', 'Keys pressed at the right time should be hits.'], ['wait', 3], ['is', `l('note done').some((d) => d == 2)`, 'Notes without a key should be marked as missed.']] },
    { medal: 'gold', step: 9, text: 'You record a tune and hear it again', test: [...begin(3), ['wait', 0.5], press(1, 0.4), ['wait', 0.3], press(5, 0.2), ['wait', 0.3], press(8, 0.8), ['wait', 0.2], ['click', 'Button', 2], ['wait', 0.3], ['is', `l('my key').join(',') === '1,5,8' && v('tune') === 4`, 'The three keys should be saved as tune 4.'], ['is', `Number(l('my long')[2]) > Number(l('my long')[1]) + 0.3`, 'It should remember how long you held each key.'], ['click', 'Button'], ['until', `l('note done').every((d) => d == 1)`, 8, 'Listen should play all three notes.'], ['is', `l('note key').join(',') === '1,5,8'`, 'Tune 4 should be made of your keys.']] },
    { medal: 'gold', step: 10, text: 'Speed and pitch can be changed', test: [['wait', 0.6], ['key', 'right arrow', 0.1], ['key', 'right arrow', 0.1], ['wait', 0.2], ['is', `v('shift') === 2 && l('note key')[0] == 3`, 'Two steps higher the first key should be 3.'], ['key', 'down arrow', 0.1], ['key', 'down arrow', 0.1], ['is', 'v("speed") === 80', 'Down should make the tune slower.'], ['click', 'Button'], ['wait', 0.2], ['is', '(window.a = v("now"), true)', 'x'], ['wait', 2], ['is', 'Math.abs(v("now") - window.a - 1.6) < 0.15', 'At 80 % the clock should gain 1.6 seconds in 2 seconds.']] },
  ],
  play: [...begin(2), ['bot', PLAYER, 14, `v('hits') > 12`], ['wait', 0.05], ['shot'], ['is', 'v("hits") > 12', 'the robot plays'], ['click', 'Button', 3], ['click', 'Button', 3], ['click', 'Button'], ['wait', 7], ['shot'], ['click', 'Button', 0], ['wait', 3], ['shot'], ['click', 'Button', 2], ['wait', 0.5], press(5), ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.5], ['is', 'v("mode") === "menu" && clones("Piano Key") === 24', 'plays again cleanly']],
}
void lite; void dark
