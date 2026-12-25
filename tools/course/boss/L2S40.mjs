import { C, lite, pic } from '../../art/draw.mjs'
import { button, card, words, lettersArt, wide } from './kit5.mjs'
import { things } from '../../art/things.mjs'
// Three own tunes. One letter is an eighth note, - is a pause. The chart follows the tune: low notes left, high notes right, long notes are held.
const TUNES = [['Morning Walk', 100, 'c-e-g-e-f-a-g---e-g-f-e-d-------c-e-g-e-f-a-g---f-e-d-e-c-------'], ['Bubble Bus', 130, 'c-c-g-g-a-a-g---f-f-e-e-d-dec---g-gfe-efd-------c-ceg-ega---gfedc-------'], ['Comet Run', 150, 'e-gga-gge-gga---d-ffg-ffd-ffg---e-gga-ggh-aag---fgfed-efedc-c---ggaah-h-aagge-e-ffeed-dec-------']]
const LANE = { c: 1, d: 1, e: 2, f: 3, g: 3, a: 4, h: 2 }, chartOf = (t) => [...t].map((c, i) => (c === '-' ? '-' : t.slice(i + 1, i + 4) === '---' ? 'ABCD'[LANE[c] - 1] : String(LANE[c]))).join('')
const W = words([['Rhythm Star', 0, 120, 150, 'mid'], ['', -228, 160, 78], ['', -228, 132, 78], ['', 0, 44, 110, 'mid'], ['Keys: left, down, up, right arrow. Hold long notes!', 0, -166, 62, 'mid'], ['', 122, 100, 74]])
const B = things.Beat.costumes, KEYS = ['left arrow', 'down arrow', 'up arrow', 'right arrow'], SONGS = [['1 Morning Walk', C.mint], ['2 Bubble Bus', C.sky], ['3 Comet Run', C.pink], ['4 My own', C.orange], ['Record my own', C.violet]]
const PLAY = (late = 0, skip = 0) => `(() => { const now = v('now'), k = []; l('chart time').forEach((t, i) => { const d = Number(l('chart long')[i]), a = Number(t) + ${late}, lane = l('chart lane')[i] - 1; if (${skip} && i % ${skip || 1} === 0) return; if (now >= a - 0.02 && now < a + (d ? d + 0.06 : 0.09)) k.push(['left arrow', 'down arrow', 'up arrow', 'right arrow'][lane]) }); return k })()`
const song = (i) => [['wait', 0.5], i ? ['click', 'Song', i - 1] : ['click', 'Song'], ['until', 'v("state") === "play"', 2, 'A click on a song should start it.']]
export default {
  id: 'L2S40', title: 'Rhythm Star', idea: 'The timer is the only boss. Every arrow knows its second, and your key is compared with it to a hundredth of a second.',
  story: 'Arrows rise to the beat, and you press the right key when they reach the top. The better your timing, the more points. When you know all three songs, tap a chart of your own!', how: 'Click a song. Press the arrow keys when the arrows cover the rings. Hold long notes until they end. Record lets you tap your own chart to the beat.',
  art: { Letter: lettersArt(), Arrow: { costumes: Object.fromEntries(['left', 'down', 'up', 'right'].flatMap((n, i) => [[n, wide(B[n], 1, 30)], [n + '-hold', pic(106, 106, (p) => { p.defs += B[n].defs; p.circ(53, 53, 29, 'rgba(255,255,255,0.35)', '#FFFFFF', 3); p.raw(`<g transform="translate(30 30)">${B[n].body}</g>`); void i })]])) }, Song: { costumes: Object.fromEntries(SONGS.map(([n, c]) => [n, button(n, c, 190, 38, 19)])) }, Card: { costumes: { panel: card(250, 256) } } },
  backdrops: ['Dance Lanes'],
  vars: { state: 'menu', song: 1, now: -2, 'step time': 0.3, points: 0, combo: 0, 'longest combo': 0, energy: 14, hits: 0, 'next note': 1, 'next sound': 1, grade: '', percent: 0, i: 0, n: 0, lane: 0, one: '', gap: 0, word: '', ends: 0 },
  lists: { tunes: TUNES.map((t) => t[2]), charts: TUNES.map((t) => chartOf(t[2])), tempos: [...TUNES.map((t) => t[1]), 100], names: [...TUNES.map((t) => t[0]), 'My own'], 'chart time': [], 'chart lane': [], 'chart long': [], 'note state': [], 'was down': [0, 0, 0, 0], keys: KEYS, 'my time': [], 'my lane': [], best: [0, 0, 0, 0], pitches: [60, 62, 64, 65, 67, 69, 72], 'long signs': ['A', 'B', 'C', 'D'], tones: ['c', 'd', 'e', 'f', 'g', 'a', 'h'], ...W.lists },
  stage: { sounds: ['Win', 'Lose', 'Pop'], code: `
when green flag clicked
set [state] to [menu]

when I receive [start]
read the chart
reset the numbers
set [state] to [play]
reset timer
repeat until <not <(state) = [play]>>
  set [now] to ((timer) - 2)
  read four keys
  look for missed notes
  show the numbers
  if <(now) > (ends)> then
    end the song
  end
  if <(energy) < 1> then
    end the song
  end
end

define reset the numbers :: fast
set [points] to 0
set [combo] to 0
set [longest combo] to 0
set [energy] to 14
set [hits] to 0
set [next note] to 1
set [next sound] to 1
set [now] to -2
replace item 1 of [say] with []
replace item 4 of [say] with []

define read the chart :: fast
delete all of [chart time]
delete all of [chart lane]
delete all of [chart long]
delete all of [note state]
set [step time] to (30 / (item (song) of [tempos]))
set [ends] to 14
if <(song) = 4> then
  set [i] to 1
  repeat (length of [my time])
    add note (item (i) of [my time]) (item (i) of [my lane]) 0
    change [i] by 1
  end
else
  set [word] to (item (song) of [charts])
  set [ends] to ((length of (word)) * (step time))
  set [i] to 1
  repeat (length of (word))
    set [one] to (letter (i) of (word))
    if <[1234] contains (one) ?> then
      add note (((i) - 1) * (step time)) (one) 0
    end
    set [n] to (item # of (one) in [long signs])
    if <(n) > 0> then
      add note (((i) - 1) * (step time)) (n) ((step time) * 3)
    end
    change [i] by 1
  end
end

define add note (when) (where) (long) :: fast
add (when) to [chart time]
add (where) to [chart lane]
add (long) to [chart long]
add 0 to [note state]

define read four keys :: fast
set [lane] to 1
repeat 4
  if <key (item (lane) of [keys]) pressed?> then
    if <(item (lane) of [was down]) = 0> then
      replace item (lane) of [was down] with 1
      press (lane)
    end
  else
    if <(item (lane) of [was down]) = 1> then
      replace item (lane) of [was down] with 0
      let go (lane)
    end
  end
  change [lane] by 1
end

define press (which) :: fast
set [n] to 0
set [i] to 1
repeat until <<(i) > (length of [chart time])> or <<(n) > 0> or <(item (i) of [chart time]) > ((now) + 0.16)>>>
  if <<(item (i) of [note state]) = 0> and <(item (i) of [chart lane]) = (which)>> then
    set [n] to (i)
  end
  change [i] by 1
end
if <(n) > 0> then
  set [gap] to ([abs] of ((item (n) of [chart time]) - (now)))
  replace item (n) of [note state] with (1 + (2 * <(item (n) of [chart long]) > 0>))
  if <(gap) < 0.06> then
    count [Perfect!] 100 1
  else
    if <(gap) < 0.11> then
      count [Good] 70 0
    else
      count [Almost] 30 0
    end
  end
end

define let go (which) :: fast
set [i] to 1
repeat (length of [chart time])
  if <<(item (i) of [note state]) = 3> and <(item (i) of [chart lane]) = (which)>> then
    if <(now) < (((item (i) of [chart time]) + (item (i) of [chart long])) - 0.12)> then
      replace item (i) of [note state] with 2
      miss [Too short]
    else
      replace item (i) of [note state] with 1
    end
  end
  change [i] by 1
end

define count (text) (value) (power) :: fast
change [hits] by 1
change [combo] by 1
change [points] by (value)
change [energy] by (power)
if <(energy) > 20> then
  set [energy] to 20
end
if <(combo) > (longest combo)> then
  set [longest combo] to (combo)
end
replace item 4 of [say] with (text)

define miss (text) :: fast
set [combo] to 0
change [energy] by -2
replace item 4 of [say] with (text)

define look for missed notes :: fast
set [i] to 1
repeat until <<(i) > (length of [chart time])> or <(item (i) of [chart time]) > (now)>>
  if <<(item (i) of [note state]) = 0> and <((item (i) of [chart time]) + 0.16) < (now)>> then
    replace item (i) of [note state] with 2
    miss [Miss]
  end
  change [i] by 1
end

define show the numbers :: fast
replace item 2 of [say] with (join [Points ] (points))
replace item 3 of [say] with (join [Combo ] (combo))

define end the song :: fast
set [state] to [menu]
set [percent] to 0
if <(length of [chart time]) > 0> then
  set [percent] to (round ((points) / (length of [chart time])))
end
set [grade] to (letter (([floor] of ((percent) / 10)) + 1) of [DDDDDDCBASS])
replace item 1 of [say] with (join [Grade ] (grade))
replace item 4 of [say] with []
if <(energy) < 1> then
  replace item 1 of [say] with [No energy left]
  start sound [Lose]
else
  start sound [Win]
  if <(points) > (item (song) of [best])> then
    replace item (song) of [best] with (points)
  end
end
replace item 6 of [say] with (join [Best: ] (item (song) of [best]))

when I receive [start]
wait until <(state) = [play]>
repeat until <<not <(state) = [play]>> or <(song) = 4>>
  if <(now) > (((next sound) - 1) * (step time))> then
    set [n] to 0
    play the tone (letter (next sound) of (item (song) of [tunes]))
    change [next sound] by 1
  end
end

define play the tone (sign)
if <not <(sign) = [-]>> then
  broadcast [tone]
end

when I receive [record]
reset the numbers
delete all of [my time]
delete all of [my lane]
replace item 4 of [say] with [Tap to the beat!]
set [state] to [record]
reset timer
set [step time] to 0.3
repeat until <(now) > 12>
  set [now] to ((timer) - 2)
  write down the taps
end
set [state] to [menu]
replace item 4 of [say] with (join (length of [my time]) [ notes saved as song 4])

define write down the taps :: fast
set [lane] to 1
repeat 4
  if <<key (item (lane) of [keys]) pressed?> and <(item (lane) of [was down]) = 0>> then
    if <(now) > -0.1> then
      add ((round ((now) / (step time))) * (step time)) to [my time]
      add (lane) to [my lane]
      start sound [Pop]
    end
  end
  replace item (lane) of [was down] with (<key (item (lane) of [keys]) pressed?> + 0)
  change [lane] by 1
end` },
  sprites: [
    { name: 'Ring', from: 'Beat', costumes: ['target', 'flash'], x: -82, y: 108, visible: false, vars: { id: 1 }, code: `
when green flag clicked
hang four rings

define hang four rings :: fast
set [id] to 1
repeat 3
  change [id] by 1
  go to x: (((id) * 55) - 137) y: 108
  create clone of [myself]
end
set [id] to 1
go to x: -82 y: 108

when green flag clicked
forever
  shine
end

when I start as a clone
forever
  shine
end

define shine :: fast
if <(state) = [menu]> then
  hide
else
  show
end
if <(item (id) of [was down]) = 1> then
  switch costume to [flash]
  set size to 112 %
else
  switch costume to [target]
  set size to 100 %
end` },
    { name: 'Band', from: 'Pixel', costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt', 'pixel-run1'], x: -176, y: -96, size: 110, code: `
when green flag clicked
set instrument to 11
switch costume to [pixel-idle]

when I receive [tone]
play note (item (item # of (letter (next sound) of (item (song) of [tunes])) in [tones]) of [pitches]) for 0.25 beats

when green flag clicked
forever
  if <not <(state) = [menu]>> then
    set y to (-96 + (10 * ([abs] of ([sin] of (((now) / (step time)) * 90)))))
    if <(combo) = 0> then
      switch costume to [pixel-hurt]
    else
      switch costume to (2 + (2 * <(combo) < 8>))
    end
  else
    switch costume to [pixel-idle]
    set y to -96
  end
end` },
    { name: 'Arrow', from: 'Arrow', visible: false, vars: { me: 0 }, code: `
when green flag clicked
hide

when I receive [start]
hide
wait until <(state) = [play]>
repeat until <not <(state) = [play]>>
  send the next arrows
end

define send the next arrows :: fast
repeat until <<(next note) > (length of [chart time])> or <(item (next note) of [chart time]) > ((now) + 1.7)>>
  set [me] to (next note)
  switch costume to ((((item (me) of [chart lane]) - 1) * 2) + (1 + <(item (me) of [chart long]) > 0>))
  create clone of [myself]
  change [next note] by 1
end

when I start as a clone
draw behind the arrow
repeat until <<(item (me) of [note state]) = 1> or <<not <(state) = [play]>> or <(now) > (((item (me) of [chart time]) + (item (me) of [chart long])) + 0.3)>>>
  fly
end
repeat 5
  change size by 10
  change [ghost] effect by 20
end
delete this clone

define draw behind the arrow :: fast
set [ghost] effect to 0

define fly :: fast
if <(item (me) of [note state]) = 3> then
  go to x: (((item (me) of [chart lane]) * 55) - 137) y: 108
  set size to (100 + (12 * ([sin] of ((now) * 900)))) %
else
  go to x: (((item (me) of [chart lane]) * 55) - 137) y: (108 - (((item (me) of [chart time]) - (now)) * 170))
end
if <(item (me) of [note state]) = 2> then
  set [ghost] effect to 65
end
show` },
    { name: 'Tail', from: 'Spark', costumes: ['dot'], visible: false, vars: { k: 0, up: 0, down: 0 }, code: `
when green flag clicked
hide
erase all
forever
  if <(state) = [play]> then
    draw the long notes
  else
    erase all
  end
end

define draw the long notes :: fast
erase all
set pen color to [#FFFFFF]
set pen size to 16
set [k] to 1
repeat (length of [chart time])
  if <<(item (k) of [chart long]) > 0> and <<(item (k) of [note state]) = 0> or <(item (k) of [note state]) = 3>>> then
    set [up] to (108 - (((item (k) of [chart time]) - (now)) * 170))
    set [down] to ((up) - ((item (k) of [chart long]) * 170))
    if <(up) > 108> then
      set [up] to 108
    end
    if <<(up) > -180> and <(down) < 108>> then
      go to x: (((item (k) of [chart lane]) * 55) - 137) y: (up)
      pen down
      set y to (down)
      pen up
    end
  end
  change [k] by 1
end` },
    { name: 'Energy', from: 'Meter', x: 178, y: 160, costume: 'm14', code: `
when green flag clicked
forever
  switch costume to (join [m] (((energy) + ([abs] of (energy))) / 2))
end` },
    { name: 'Card', from: 'Card', x: 0, y: -36, code: `
when green flag clicked
forever
  if <(state) = [menu]> then
    show
  else
    hide
  end
end` },
    { name: 'Song', from: 'Song', x: 0, y: 52, vars: { id: 1 }, code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 4
  change [id] by 1
  switch costume to (id)
  go to x: 0 y: (96 - ((id) * 44))
  create clone of [myself]
end
set [id] to 1
switch costume to (item 1 of [first song])
go to x: 0 y: 52

when green flag clicked
forever
  come and go
end

when I start as a clone
forever
  come and go
end

define come and go :: fast
if <(state) = [menu]> then
  show
else
  hide
end

when this sprite clicked
if <(state) = [menu]> then
  if <(id) = 5> then
    broadcast [record]
  else
    if <<(id) < 4> or <(length of [my time]) > 0>> then
      set [song] to (id)
      broadcast [start]
    end
  end
end`, lists: { 'first song': ['1 Morning Walk'] } },
    W.sprite,
  ],
  steps: [
    { title: 'A chart is a text', do: 'charts holds one text for each song. Letter number 9 is step number 9. 1 to 4 are the lanes, A to D are long notes, a minus is nothing. Turn it into three lists: chart time, chart lane, chart long.', code: 'set [step time] to (30 / (item (song) of [tempos]))' },
    { title: 'now', do: 'Reset the timer once, then now is the timer minus 2. The song starts 2 seconds later. Never count frames and never use wait to know where the music is.' },
    { title: 'Arrows that are never late', do: 'Make a clone 1.7 seconds before its time. In every frame work out the place from the time that is left: 170 steps for each second. Even if the computer is slow for a moment, the arrow is right again.', code: 'go to x: 0 y: (108 - (((item (me) of [chart time]) - (now)) * 170))' },
    { title: 'A key is pressed once', do: 'was down remembers for each lane if the key was down in the last frame. Only when it changes from 0 to 1, press is called. Holding a key must not hit the next notes too.' },
    { title: 'How good was it?', do: 'press finds the first waiting note in this lane. The gap between its time and now decides: under 0.06 perfect, under 0.11 good, under 0.16 almost. note state keeps what happened to every note.' },
    { title: 'Miss', do: 'A note that is more than 0.16 seconds old and still waits is missed. The combo goes back to 0 and energy loses 2. No energy left ends the song.' },
    { title: 'Long notes', do: 'A long note gets state 3 while you hold it. Let go too early and it is broken. Draw the white tail with the pen, as long as the time that is left.' },
    { title: 'Points and grade', do: 'Divide the points by the number of notes. That is 0 to 100. Take one letter out of the text DDDDDDCBASS and you have the grade without a single if.', code: 'letter (([floor] of ((percent) / 10)) + 1) of [DDDDDDCBASS]' },
    { title: 'Tap your own chart', do: 'Record for 12 seconds. Move every tap to the closest step with round, so that it sounds clean. Song 4 is made of these two lists.' },
  ],
  hints: ['Arrows and music drift apart? Somewhere a wait counts the time. Everything must ask now.', 'One key press hits three notes? You forgot was down.', 'Everything is a miss? Say now minus the time of the first note while you press.', 'If you play always a bit late, that can be your computer. Add a small number to now for your own machine.', 'A press far away from any note should do nothing. Do not punish it twice.'],
  extra: ['Write a fourth tune with your favorite notes and make its chart.', 'Add a hard mode in which the arrows are twice as fast, but the music is not.', 'Show the average gap at the end. Are you more often early or late?'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The text of song 1 becomes notes with times and lanes', test: [...song(0), ['is', `l('chart time').length === [...l('charts')[0]].filter((c) => c !== '-').length && l('chart lane').every((n) => n >= 1 && n <= 4)`, 'There should be one note for each sign that is not a minus.'], ['is', `Math.abs(l('chart time')[1] - 0.6) < 0.01 && l('chart long').some((d) => d > 0.5)`, 'At tempo 100 the second note comes after 0.6 seconds, and long notes need a length.']] },
    { medal: 'bronze', step: 3, text: 'Every arrow is at its ring exactly at its time', test: [...song(0), ['is', '(window.bad = 0, window.n = 0, true)', 'x'], ['bot', `(() => { for (const a of all('Arrow')) { const t = Number(l('chart time')[a.v('me') - 1]); if (a.visible && Math.abs(t - v('now')) < 0.02) { window.n++; if (Math.abs(a.y - 108) > 14) window.bad++ } } return [] })()`, 8], ['is', 'window.n > 3 && window.bad === 0', 'An arrow should be on the ring when now is its time.']] },
    { medal: 'silver', step: 5, text: 'Exact presses are perfect, late ones are not', test: [...song(0), ['bot', PLAY(0), 8], ['is', `v('hits') >= 7 && v('points') === v('hits') * 100`, 'A press right on time should be perfect and give 100.'], ['is', '(window.p = v("points"), window.h = v("hits"), true)', 'x'], ['bot', PLAY(0.09), 5], ['is', `v('hits') > window.h && v('points') - window.p < (v('hits') - window.h) * 95`, 'A press 0.09 seconds late should give less.']] },
    { medal: 'silver', step: 6, text: 'Misses break the combo and take energy', test: [...song(0), ['bot', PLAY(0), 5], ['is', 'v("combo") > 3 && (window.e = v("energy"), true)', 'Hits should build a combo.'], ['wait', 2], ['is', 'v("combo") === 0 && v("energy") < window.e', 'Without a key the notes should be missed.'], ['until', 'v("state") === "menu"', 14, 'Without energy the song should end.']] },
    { medal: 'gold', step: 7, text: 'Long notes must be held to the end', test: [...song(0), ['bot', PLAY(0), 30, `l('note state').some((x) => x == 3)`], ['is', `(window.k = l('note state').findIndex((x) => x == 3)) >= 0`, 'A long note should be in state 3 while it is held.'], ['bot', PLAY(0), 2, `l('note state')[window.k] == 1`], ['is', `l('note state')[window.k] == 1`, 'A note that was held to the end is done.'], ['bot', PLAY(0), 12, `l('note state').some((x, i) => i > window.k && x == 3)`], ['wait', 0.2], ['is', `l('note state').some((x, i) => i > window.k && x == 2)`, 'A long note that you let go too early should be broken.']] },
    { medal: 'gold', step: 8, text: 'A perfect song gives an S, and the best points stay', test: [...song(0), ['bot', PLAY(0), 30, 'v("state") === "menu"'], ['is', 'v("grade") === "S" && v("percent") > 94', 'All notes perfect should be an S.'], ['is', 'l("best")[0] == v("points") && v("points") > 0', 'The best points of song 1 should be saved.']] },
    { medal: 'gold', step: 9, text: 'You can tap a chart and play it as song 4', test: [['wait', 0.5], ['click', 'Song', 3], ['wait', 3], ...[1, 2, 3, 4].flatMap((k) => [['key', KEYS[k - 1], 0.08], ['wait', 0.5]]), ['until', 'v("state") === "menu"', 14, 'The recording should end after 12 seconds.'], ['is', `l('my lane').join('') === '1234' && l('my time').every((t) => Math.abs(t / 0.3 - Math.round(t / 0.3)) < 0.01)`, 'Four taps should be saved, each on a clean step.'], ['wait', 0.3], ['click', 'Song', 2], ['wait', 1], ['is', 'v("state") === "play" && l("chart time").length === 4', 'Song 4 should play your four notes.']] },
  ],
  play: [...song(1), ['bot', PLAY(0), 9, `v('combo') > 8 && l('note state').some((x) => x == 3)`], ['wait', 0.03], ['shot'], ['bot', PLAY(0.03, 9), 40, 'v("state") === "menu"'], ['wait', 0.5], ['is', '"SAB".includes(v("grade"))', 'the robot plays song 2'], ['shot'], ...song(2), ['bot', PLAY(0), 6], ['shot'], ['until', 'v("state") === "menu"', 20, 'no energy'], ['wait', 0.3], ['shot'], ['flag'], ['wait', 0.5], ['is', 'v("state") === "menu" && clones("Arrow") === 0 && l("best")[1] > 0', 'plays again cleanly']],
}
void lite
