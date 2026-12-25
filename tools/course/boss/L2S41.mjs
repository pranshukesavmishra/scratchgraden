import { C, lite, dark, pic } from '../../art/draw.mjs'
import { button, words, lettersArt } from './kit5.mjs'
import { cast } from '../../art/cast.mjs'
const W = words([['Pattern A', -228, 160, 80], ['Tempo 110', -110, 160, 80], ['Swing 0 %', 12, 160, 80], ['Piano', 120, 160, 80], ['Click the pads, then press space', 0, -167, 62, 'mid']])
const COLORS = ['#FF6AC6', '#FF7A8A', '#FF8A3D', '#FFC83D', '#A6E05A', '#34D399', '#38BDF8', '#8B9CFF', '#C9B8F5', '#C9B8F5', '#C9B8F5', '#C9B8F5']
const NOTE = ["C'", 'A', 'G', 'E', 'D', 'C', 'A,', 'G,', 'hat', 'clap', 'tom', 'kick']
const studio = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#2C1B66', '#150D34']); p.circ(90, 330, 170, ['rgba(255,106,198,0.25)', 'rgba(255,106,198,0)', 'glow']).circ(430, 40, 170, ['rgba(56,189,248,0.25)', 'rgba(56,189,248,0)', 'glow']); p.rect(88, 38, 374, 254, 14, 'rgba(10,5,35,0.55)', '#8B72FF', 3); for (let i = 0; i < 4; i++) p.rect(98 + i * 88 + 1, 44, 86, 242, 8, i % 2 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.08)') })
const BTN = [['A', C.sky], ['B', C.sky], ['C', C.sky], ['D', C.sky], ['Play', C.mint], ['Song', C.orange], ['Robot', C.pink], ['Clear', C.red], ['Save', C.violet], ['Load', C.violet]]
const X = (c) => -133 + (c - 1) * 22, Y = (r) => 126 - (r - 1) * 20.4, tapPad = (c, r) => [['tap', X(c), Y(r)], ['wait', 0.1]]
const pad = (p, r, c) => `l('pads')[${(p - 1) * 192 + (r - 1) * 16 + c - 1}]`
const btn = (n) => ['click', 'Button', n - 2]
export default {
  id: 'L2S41', title: 'Step Studio', idea: 'Music is a table: 16 columns of time, 12 rows of sound. A play head walks over it, and one sum finds every pad of every pattern.',
  story: 'This is your own music studio. Switch pads on and hear them at once. Build four patterns, join them to a song, and let a robot write a tune when you have no idea.', how: 'Click pads and buttons. Space plays and stops. Up and down change the tempo, left and right the swing. I changes the instrument. Click a round lamp to mute its row.',
  art: { Letter: lettersArt(), Lamp: { costumes: Object.fromEntries(NOTE.map((n, i) => ['row-' + (i + 1), pic(52, 26, (p) => p.rect(2, 2, 48, 20, 10, [lite(COLORS[i], 0.35), COLORS[i]], C.ink, 2.4).text(n, 26, 17, n.length > 2 ? 14 : 17, C.ink))])) }, Head: { costumes: { head: pic(24, 250, (p) => p.rect(1, 1, 22, 248, 7, 'rgba(255,255,255,0.22)', '#FFFFFF', 2)) } }, Button: { costumes: Object.fromEntries(BTN.map(([n, c]) => [n, button(n, c, n.length < 2 ? 44 : 78, 34, 19)])) } },
  scenes: { Studio: studio }, backdrops: ['Studio'],
  vars: { playing: 0, pattern: 1, step: 0, tempo: 110, swing: 0, instrument: 1, 'song mode': 0, 'song place': 1, 'next time': 0, i: 0, row: 0, tone: 0, value: 0, sum: 0, code: '', typed: '', good: 0 },
  lists: { pads: Array(768).fill(0), mute: Array(12).fill(0), song: ['A', 'A', 'B', 'A'], notes: [72, 69, 67, 64, 62, 60, 57, 55], drums: [6, 8, 14, 2], instruments: ['Piano', 'Guitar', 'Flute', 'Music box', 'Synth'], numbers: [1, 4, 12, 17, 20], colors: COLORS, letters: ['A', 'B', 'C', 'D'], alphabet: [...'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'], heard: [], ...W.lists },
  stage: { sounds: ['Collect', 'Oops', 'Pop'], code: `
when green flag clicked
set [playing] to 0
set [step] to 0
set [song mode] to 0
set [pattern] to 1
tell what is on

define tell what is on :: fast
if <(song mode) = 1> then
  replace item 1 of [say] with (join [Song: ] (join (song place) (join [ ] (item (pattern) of [letters]))))
else
  replace item 1 of [say] with (join [Pattern ] (item (pattern) of [letters]))
end
replace item 2 of [say] with (join [Tempo ] (tempo))
replace item 3 of [say] with (join (join [Swing ] (swing)) [ %])
replace item 4 of [say] with (item (instrument) of [instruments])

when [space] key pressed
start or stop

when I receive [play]
start or stop

define start or stop :: fast
set [playing] to (1 - (playing))
set [step] to 0
if <(playing) = 1> then
  set [song place] to 1
  find the pattern of the song
  reset timer
  set [next time] to 0
  broadcast [run]
end

define find the pattern of the song :: fast
if <(song mode) = 1> then
  set [pattern] to (item # of (item (song place) of [song]) in [letters])
  tell what is on
  broadcast [draw]
end

when I receive [run]
repeat until <(playing) = 0>
  if <<(timer) > (next time)> or <(timer) = (next time)>> then
    one step
    broadcast [step]
  end
  wait 0 seconds
end

define one step :: fast
change [step] by 1
if <(step) > 16> then
  set [step] to 1
  if <(song mode) = 1> then
    set [song place] to (((song place) mod (length of [song])) + 1)
    find the pattern of the song
  end
end
if <((step) mod 2) = 1> then
  change [next time] by ((15 / (tempo)) * (1 + ((swing) / 100)))
else
  change [next time] by ((15 / (tempo)) * (1 - ((swing) / 100)))
end

when [up arrow] key pressed
if <(tempo) < 180> then
  change [tempo] by 5
end
tell what is on

when [down arrow] key pressed
if <(tempo) > 60> then
  change [tempo] by -5
end
tell what is on

when [right arrow] key pressed
if <(swing) < 60> then
  change [swing] by 10
end
tell what is on

when [left arrow] key pressed
if <(swing) > 0> then
  change [swing] by -10
end
tell what is on

when [i] key pressed
set [instrument] to (((instrument) mod (length of [instruments])) + 1)
tell what is on

when I receive [robot]
clear the pattern
write a tune
broadcast [draw]
start sound [Collect]

when I receive [clear]
clear the pattern
broadcast [draw]

define clear the pattern :: fast
set [i] to 1
repeat 192
  replace item ((((pattern) - 1) * 192) + (i)) of [pads] with 0
  change [i] by 1
end

define switch on row (line) column (place) :: fast
replace item (((((pattern) - 1) * 192) + (((line) - 1) * 16)) + (place)) of [pads] with 1

define write a tune :: fast
set [tone] to 6
set [i] to 1
repeat 16
  if <((i) mod 4) = 1> then
    switch on row 12 column (i)
  end
  if <((i) mod 8) = 5> then
    switch on row 10 column (i)
  end
  if <((i) mod 2) = 1> then
    switch on row 9 column (i)
  end
  if <<((i) mod 4) = 1> or <(pick random 1 to 5) > 2>> then
    if <(i) > 12> then
      set [tone] to ((tone) + (<(tone) < 6> - <(tone) > 6>))
    else
      change [tone] by (pick random -2 to 2)
    end
    if <(tone) < 1> then
      set [tone] to 2
    end
    if <(tone) > 8> then
      set [tone] to 7
    end
    if <(i) = 16> then
      set [tone] to 6
    end
    switch on row (tone) column (i)
  end
  change [i] by 1
end

when I receive [song]
set [song mode] to (1 - (song mode))
set [song place] to 1
if <(song mode) = 1> then
  ask [Which patterns? For example AABA] and wait
  read the song (answer)
end
tell what is on

define read the song (word) :: fast
delete all of [song]
set [i] to 1
repeat (length of (word))
  if <[letters] contains (letter (i) of (word)) ?> then
    add (letter (i) of (word)) to [song]
  end
  change [i] by 1
end
if <(length of [song]) = 0> then
  add [A] to [song]
end

when I receive [save]
make the code
replace item 5 of [say] with (code)

define make the code :: fast
set [code] to []
set [sum] to 5
set [i] to 0
repeat 39
  set [value] to 0
  repeat 5
    set [value] to ((value) * 2)
    if <(i) < 192> then
      change [value] by (item (((((pattern) - 1) * 192) + (i)) + 1) of [pads])
    end
    change [i] by 1
  end
  set [code] to (join (code) (item ((value) + 1) of [alphabet]))
  change [sum] by ((value) * (length of (code)))
end
set [code] to (join (code) (item (((sum) mod 31) + 1) of [alphabet]))

when I receive [load]
ask [Type the 40 letters, or leave it empty for the last code] and wait
set [typed] to (answer)
if <(length of (typed)) = 0> then
  set [typed] to (code)
end
check the letters
if <(good) = 1> then
  use the letters
  broadcast [draw]
  start sound [Collect]
  replace item 5 of [say] with [Loaded!]
else
  start sound [Oops]
  replace item 5 of [say] with [This code is not right]
end

define check the letters :: fast
set [sum] to 5
set [i] to 1
repeat 39
  change [sum] by (((item # of (letter (i) of (typed)) in [alphabet]) - 1) * (i))
  change [i] by 1
end
set [good] to (<(length of (typed)) = 40> * <(letter 40 of (typed)) = (item (((sum) mod 31) + 1) of [alphabet])>)

define use the letters :: fast
clear the pattern
set [i] to 1
repeat 39
  set [value] to ((item # of (letter (i) of (typed)) in [alphabet]) - 1)
  set [row] to 0
  repeat 5
    if <(((i) * 5) - (row)) < 193> then
      replace item ((((pattern) - 1) * 192) + (((i) * 5) - (row))) of [pads] with ((value) mod 2)
    end
    set [value] to ([floor] of ((value) / 2))
    change [row] by 1
  end
  change [i] by 1
end` },
  sprites: [
    { name: 'Pads', from: 'Spark', costumes: ['dot'], visible: false, vars: { n: 0, column: 0, line: 0 }, sounds: ['Pop'], code: `
when green flag clicked
hide
draw all pads

when I receive [draw]
draw all pads

define draw all pads :: fast
erase all
pen up
set [n] to 1
repeat 192
  draw pad (n)
  change [n] by 1
end

define draw pad (number) :: fast
set [column] to (((number) - 1) mod 16)
set [line] to ([floor] of (((number) - 1) / 16))
if <(item ((((pattern) - 1) * 192) + (number)) of [pads]) = 1> then
  set pen color to (item ((line) + 1) of [colors])
  set pen size to 16
else
  set pen color to [#3B2F74]
  set pen size to 13
end
go to x: (-133 + ((column) * 22)) y: (126 - ((line) * 20.4))
pen down
pen up

when green flag clicked
forever
  wait until <mouse down?>
  find the pad under the mouse
  wait until <not <mouse down?>>
end

define find the pad under the mouse :: fast
set [column] to (round (((mouse x) + 133) / 22))
set [line] to (round ((126 - (mouse y)) / 20.4))
if <<<(column) > -1> and <(column) < 16>> and <<(line) > -1> and <(line) < 12>>> then
  flip the pad
end

define flip the pad :: fast
set [n] to ((((line) * 16) + (column)) + 1)
replace item ((((pattern) - 1) * 192) + (n)) of [pads] with (1 - (item ((((pattern) - 1) * 192) + (n)) of [pads]))
draw pad (n)
start sound [Pop]` },
    { name: 'Head', from: 'Head', x: -133, y: 14, visible: false, code: `
when green flag clicked
hide

when I receive [step]
go to x: (-133 + (((step) - 1) * 22)) y: 14
show

when I receive [play]
wait 0.1 seconds
if <(playing) = 0> then
  hide
end

when [space] key pressed
wait 0.1 seconds
if <(playing) = 0> then
  hide
end` },
    { name: 'Lamp', from: 'Lamp', x: -182, y: 126, size: 88, vars: { id: 1 }, code: `
when green flag clicked
make the lamps

define make the lamps :: fast
set [id] to 1
repeat 11
  change [id] by 1
  switch costume to (id)
  go to x: -182 y: (126 - (((id) - 1) * 20.4))
  create clone of [myself]
end
set [id] to 1
switch costume to [row-1]
go to x: -182 y: 126

when I receive [step]
if <<(item (((((pattern) - 1) * 192) + (((id) - 1) * 16)) + (step)) of [pads]) = 1> and <(item (id) of [mute]) = 0>> then
  add (id) to [heard]
  if <(length of [heard]) > 64> then
    delete 1 of [heard]
  end
  set size to 112 %
  set [brightness] effect to 25
  if <(id) < 9> then
    set instrument to (item (instrument) of [numbers])
    play note (item (id) of [notes]) for 0.25 beats
  else
    play drum (item ((id) - 8) of [drums]) for 0.25 beats
  end
  set size to 88 %
  set [brightness] effect to 0
end

when this sprite clicked
replace item (id) of [mute] with (1 - (item (id) of [mute]))
set [ghost] effect to ((item (id) of [mute]) * 65)` },
    { name: 'Dancer', from: 'Pixel', costumes: ['pixel-idle', 'pixel-cheer', 'pixel-run1', 'pixel-run3', 'pixel-jump'], x: -219, y: -70, size: 50, rot: 'left-right', vars: { up: 0 }, code: `
when I receive [step]
if <((step) mod 4) = 1> then
  switch costume to (pick random 2 to 5)
  point in direction (90 - (180 * <((step) mod 8) = 1>))
  set [up] to 9
end
repeat 3
  set y to (-70 + (up))
  change [up] by -3
end` },
    { name: 'Button', from: 'Button', x: -218, y: -138, size: 68, vars: { id: 1 }, code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 9
  change [id] by 1
  switch costume to (id)
  go to x: (item (id) of [button x]) y: -138
  create clone of [myself]
end
set [id] to 1
switch costume to [A]
go to x: (item 1 of [button x]) y: -138
set [brightness] effect to 20

when I receive [draw]
set [brightness] effect to (<(id) = (pattern)> * 20)

when this sprite clicked
if <(id) < 5> then
  set [pattern] to (id)
  set [song mode] to 0
  replace item 1 of [say] with (join [Pattern ] (item (id) of [letters]))
  broadcast [draw]
end
if <(id) = 5> then
  broadcast [play]
end
if <(id) = 6> then
  broadcast [song]
end
if <(id) = 7> then
  broadcast [robot]
end
if <(id) = 8> then
  broadcast [clear]
end
if <(id) = 9> then
  broadcast [save]
end
if <(id) = 10> then
  broadcast [load]
end`, lists: { 'button x': [-218, -186, -154, -122, -79, -25, 29, 83, 137, 191] } },
    W.sprite,
  ],
  steps: [
    { title: 'One list, four patterns', do: 'pads has 768 items: 4 patterns of 12 rows of 16 columns. The number of a pad is pattern minus 1 times 192, plus row minus 1 times 16, plus column. Use this sum everywhere.', code: 'item (((((pattern) - 1) * 192) + (((row) - 1) * 16)) + (step)) of [pads]' },
    { title: 'Draw and click', do: 'Draw 192 pads with the pen, bright when on. On a click turn mouse x and mouse y back into column and row with round. Flip 0 and 1 and draw only that pad again.' },
    { title: 'The play head', do: 'Never count time with wait, small delays add up. Reset the timer once. next time says when the next step is due. Then add the length of a step: 15 divided by the tempo.', code: 'change [next time] by (15 / (tempo))' },
    { title: 'Twelve lamps make the sound', do: 'Each row has a clone. On step it looks at its own pad. If it is on, the lamp jumps and plays its note or drum. Twelve clones can play at the same time, one script could not.' },
    { title: 'Swing', do: 'Swing makes every first step longer and every second step shorter by the same part. The pair stays as long as before, but it starts to dance.' },
    { title: 'Patterns and songs', do: 'A B C D choose the pattern. Song asks for an order such as AABA and takes only the letters it knows. After 16 steps go on to the next letter.' },
    { title: 'A robot that writes music', do: 'Rules: kick on 1 5 9 13, clap on 5 and 13, small jumps in the tune, and the last note is the home note C. Luck inside good rules sounds like music.' },
    { title: 'Save as letters', do: 'Five pads make a number from 0 to 31, and that is a letter. 192 pads need 39 letters. One more letter is the check. Load refuses every code with a mistake.' },
    { title: 'Mute and shine', do: 'A click on a lamp mutes its row. Pixel dances on every fourth step. Now build a song with four different patterns.' },
  ],
  hints: ['A click lights the wrong pad? Say column and line. The left top pad must be 0 and 0.', 'The beat stumbles? Look for wait blocks in the loop. Only next time may say when a step comes.', 'Pattern B changes when you edit A? The sum forgets the 192.', 'The robot tune sounds strange? The rows hold only five different notes. All of them fit together, but the last one must be C.', 'A loaded pattern is mirrored in groups of five? The first pad must be worth 16, not 1.'],
  extra: ['Add a row for a bass that plays an own instrument.', 'Let the robot write a second pattern that answers the first one.', 'Show the song as four large letters and mark the one that plays.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'A click switches exactly one pad on and off', test: [['wait', 0.5], ...tapPad(3, 4), ['is', `${pad(1, 4, 3)} == 1 && l('pads').filter((x) => x == 1).length === 1`, 'A click on column 3, row 4 should switch on this pad only.'], ['is', `pen(${X(3)}, ${Math.round(Y(4))}) !== pen(${X(5)}, ${Math.round(Y(4))})`, 'The pad should get its color.'], ...tapPad(3, 4), ['is', `l('pads').every((x) => x == 0)`, 'A second click should switch it off.']] },
    { medal: 'bronze', step: 4, text: 'Space plays the pads that are on', test: [['wait', 0.5], ...tapPad(1, 3), ...tapPad(9, 12), ['key', 'space', 0.1], ['wait', 4.6], ['is', 'v("step") > 0 && l("heard").length >= 3', 'The play head should run and the lamps should play.'], ['is', 'l("heard").every((r) => r == 3 || r == 12) && l("heard")[0] == 3 && l("heard")[1] == 12', 'Only rows 3 and 12 are on, one after the other.'], ['key', 'space', 0.1], ['wait', 0.3], ['is', '(window.n = v("step"), true)', 'x'], ['wait', 1], ['is', 'v("step") === window.n && v("playing") === 0', 'Space should stop it.']] },
    { medal: 'silver', step: 3, text: 'The beat keeps the exact tempo', test: [['wait', 0.5], ['set', 'tempo', 120], ['key', 'space', 0.1], ['is', '(window.c = 0, window.o = v("step"), true)', 'x'], ['bot', '(v("step") !== window.o && (window.c++, window.o = v("step")), [])', 8], ['is', 'Math.abs(window.c - 64) < 3', 'At tempo 120 there should be 8 steps in each second.']] },
    { medal: 'silver', step: 7, text: 'The robot writes by the rules', test: [['wait', 0.5], btn(7), ['wait', 0.3], ['is', `[1, 5, 9, 13].every((c) => l('pads')[176 + c - 1] == 1)`, 'The kick should be on 1, 5, 9 and 13.'], ['is', `(() => { const t = []; for (let c = 0; c < 16; c++) for (let r = 0; r < 8; r++) if (l('pads')[r * 16 + c] == 1) t.push(r); return t.length > 4 && t.every((x, i) => !i || Math.abs(x - t[i - 1]) < 4) })()`, 'The tune should have at least 5 notes and no big jumps.']] },
    { medal: 'silver', step: 6, text: 'Four patterns stay apart, and a song joins them', test: [['wait', 0.5], ...tapPad(1, 1), btn(2), ['wait', 0.2], ...tapPad(1, 2), ['is', `${pad(1, 1, 1)} == 1 && ${pad(2, 2, 1)} == 1 && ${pad(1, 2, 1)} == 0`, 'Pattern B must not change pattern A.'], btn(6), ['wait', 0.2], ['answer', 'AxB'], ['wait', 0.3], ['is', 'l("song").join("") === "AB"', 'The song should take only the letters A to D.'], ['set', 'tempo', 180], ['key', 'space', 0.1], ['wait', 5], ['is', 'l("heard").slice(0, 4).join(",") === "1,2,1,2"', 'The song AB should play A, then B, then A again.']] },
    { medal: 'gold', step: 8, text: 'A code of letters brings the pattern back', test: [['wait', 0.5], ...tapPad(2, 1), ...tapPad(16, 12), ...tapPad(7, 5), btn(9), ['wait', 0.2], ['is', 'String(v("code")).length === 40', 'Save should make a code of 40 letters.'], btn(8), ['wait', 0.2], ['is', `l('pads').every((x) => x == 0)`, 'Clear should empty the pattern.'], btn(10), ['wait', 0.2], ['answer', ''], ['wait', 0.3], ['is', `${pad(1, 1, 2)} == 1 && ${pad(1, 12, 16)} == 1 && ${pad(1, 5, 7)} == 1 && l('pads').filter((x) => x == 1).length === 3`, 'Load should bring back exactly these three pads.'], btn(8), ['wait', 0.2], btn(10), ['wait', 0.2], ['answer', 'A'.repeat(39) + 'Z'], ['wait', 0.3], ['is', `v('good') === 0 && l('pads').every((x) => x == 0)`, 'A wrong code must not change the pads.']] },
    { medal: 'gold', step: 9, text: 'A muted row stays silent, the others go on', test: [['wait', 0.5], ...tapPad(1, 1), ...tapPad(3, 6), ['click', 'Lamp'], ['wait', 0.2], ['key', 'space', 0.1], ['wait', 3], ['is', 'l("heard").length > 0 && l("heard").every((r) => r == 6)', 'Row 1 is muted, so only row 6 should be heard.']] },
  ],
  play: [['wait', 0.5], btn(7), ['wait', 0.2], ['key', 'space', 0.1], ['wait', 1.6], ['shot'], ['is', 'l("heard").length > 5', 'plays'], btn(2), ['wait', 0.2], ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap((r) => tapPad(r * 2 - 1, r)), ['wait', 0.6], ['shot'], ['key', 'space', 0.1], btn(9), ['wait', 0.3], ['shot'], ['key', 'right arrow', 0.1], ['key', 'i', 0.1], ['is', 'v("swing") === 10 && v("instrument") === 2', 'keys'], ['flag'], ['wait', 0.5], ['is', 'v("playing") === 0 && clones("Lamp") === 11 && clones("Button") === 9', 'plays again cleanly']],
}
void cast; void dark
