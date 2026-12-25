import { C, lite, pic, rnd, star } from '../../art/draw.mjs'
import { button, card, words, lettersArt, brood, wide } from './kit5.mjs'
import { cast } from '../../art/cast.mjs'
// Every bug is written once: {{good code||broken code}}. The finished game takes the left side, the starting project the right side.
const pick = (s, k) => s.replace(/\{\{([\s\S]*?)\|\|([\s\S]*?)\}\}/g, (_, a, b) => (k ? b : a)), both = (s) => ({ code: pick(s, 0), start: pick(s, 1) })
const W = words([['Wave 1', -228, 163, 76], ['0 of 6', -120, 163, 76], ['Time 40', 0, 163, 76], ['Score 0', 110, 163, 76], ['Space starts, T runs the self test', 0, -168, 66, 'mid'], ['', 0, 20, 84, 'mid'], ['', 0, -8, 84, 'mid']])
const firefly = (on) => pic(60, 60, (p) => { p.circ(30, 30, on ? 26 : 18, ['rgba(255,236,130,0.75)', 'rgba(255,220,90,0)', 'glow']).oval(24, 24, 7, 3.6, 'rgba(255,255,255,0.75)').oval(36, 24, 7, 3.6, 'rgba(255,255,255,0.75)').oval(30, 30, 5, 7, ['#FFF6B8', '#FFC83D'], '#7A4300', 1.8).circ(30, 24, 3, '#5B3A1E') })
const lantern = pic(90, 120, (p) => { p.circ(45, 70, 44, ['rgba(255,220,110,0.6)', 'rgba(255,200,80,0)', 'glow']).path('M30 24Q45 2 60 24', null, C.ink, 5).rect(24, 24, 42, 12, 5, ['#B9A6F5', '#7F5DF9'], C.ink, 2.8).path('M28 36H62L68 96Q45 108 22 96Z', ['rgba(255,250,215,0.9)', 'rgba(255,205,90,0.8)'], C.ink, 3).rect(20, 96, 50, 12, 5, ['#8E74F2', '#5B35D6'], C.ink, 2.8).path('M36 44L33 86', null, 'rgba(255,255,255,0.8)', 4) })
const garden = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#241A5E', '#6B4FA8']); const r = rnd(5); for (let i = 0; i < 60; i++) p.circ(r() * 480, r() * 220, 0.6 + r() * 1.2, 'rgba(255,255,255,0.8)'); p.circ(396, 74, 27, ['#FFFBE6', '#F2DE9A', 'r']).path('M0 230Q60 180 130 214T270 200T400 206T480 190V360H0Z', '#3F3A8A').path('M0 270Q80 236 170 262T330 250T480 262V360H0Z', '#2F5F6B').path('M0 312Q120 288 240 306T480 300V360H0Z', '#245046'); for (let i = 0; i < 13; i++) { const x = 14 + i * 38, y = 322 + (i % 3) * 9; p.path(`M${x} ${y + 20}V${y}`, null, '#3FA56B', 3).poly(star(x, y, 8, 0.55, 6), ['#FF9AD6', '#FFE27A', '#B9A6F5'][i % 3]) } })
const starts = (n = 1) => Array.from({ length: n }, () => [['key', 'space', 0.1], ['until', 'v("state") === "play"', 3, 'Space should start a game.']]).flat()
export default {
  id: 'L2S44', title: 'The Great Repair', idea: 'Deep bugs hide where scripts meet: who runs twice, who owns a number, who comes first, and what is left over from the last game.',
  story: 'The game Firefly Garden is finished, but it is sick. Ten bugs live in it, and most of them only show in the second game or when a number is special. Find them one by one. You do not need to write much, but you must think a lot.', how: 'Space starts. Arrow keys fly. Catch fireflies, at most five, and carry them to the lantern before the time is over. The drones scare them away. T runs the self test.',
  art: { Letter: lettersArt(), Firefly: { costumes: { dim: firefly(0), bright: firefly(1) } }, Lantern: { costumes: { lantern } }, Card: { costumes: { result: card(360, 150, (p) => p.text('The garden shines!', 180, 44, 30, '#FFE27A').text('Space: play again', 180, 132, 16, '#CFC2FF')) } }, Bird: { costumes: { 'bird-1': wide(cast.Chip.costumes['chip-a'], 0.9, 4), 'bird-2': wide(cast.Chip.costumes['chip-b'], 0.9, 4) } } },
  scenes: { 'Firefly Garden': garden }, backdrops: ['Firefly Garden'],
  vars: { state: 'wait', wave: 1, 'wave goal': 6, home: 0, net: 0, time: 40, score: 0, best: 0, 'best text': '', lives: 3, speed: 2, flies: 8, total: 0, 'per scare': 0, scares: 0, i: 0, passed: 0, saved: 0, 'spark x': 0, 'spark y': 0 },
  lists: { waves: [], 'route x': [-200, -60, 60, 200, 0], 'route y': [90, 20, 110, 30, -40], report: [0, 0, 0, 0, 0], ...W.lists },
  stage: { sounds: ['Win', 'Lose'], ...both(`
when [space] key pressed
if <not <(state) = [play]>> then
  set [state] to [play]
  broadcast [start]
end

when I receive [start]
{{stop [other scripts in sprite]
||}}{{delete all of [waves]
||}}set [score] to 0
set [wave] to 1
set [lives] to 3
set [scares] to 0
get the wave ready
broadcast [new wave]
{{repeat until <not <(state) = [play]>>||forever}}
  change [time] by -0.0333
  if <<(home) > ((wave goal) - 1)> and <(state) = [play]>> then
    add (home) to [waves]
    if <(wave) = 3> then
      finish the game
    else
      change [wave] by 1
{{      get the wave ready
      broadcast [new wave]||      broadcast [new wave] and wait
      get the wave ready}}
    end
  end
  if <<<(time) < 0> or <(lives) < 1>> and <(state) = [play]>> then
    add (home) to [waves]
    finish the game
  end
end

define get the wave ready :: fast
set [home] to 0
set [net] to 0
set [time] to 40
set [wave goal] to (3 + ((wave) * 3))
set [flies] to (5 + ((wave) * 3))

define finish the game :: fast
set [state] to [over]
add up the waves
share (total) by (scares)
keep the best
start sound [Win]

define add up the waves :: fast
set [total] to 0
set [i] to 1
repeat {{(length of [waves])||((length of [waves]) - 1)}}
  change [total] by (item (i) of [waves])
  change [i] by 1
end

define share (good) by (all) :: fast
{{if <(all) = 0> then
  set [per scare] to (good)
else
  set [per scare] to (round ((good) / (all)))
end||set [per scare] to (round ((good) / (all)))}}

define keep the best :: fast
if <(score) > (best)> then
  set [best] to {{(score)||(join (score) [ points])}}
end

when [t] key pressed
if <not <(state) = [play]>> then
  test everything
end

define test everything :: fast
set [passed] to 0
delete all of [waves]
add 6 to [waves]
add 9 to [waves]
add 4 to [waves]
add up the waves
write down 1 <(total) = 19>
share 6 by 0
write down 2 <(per scare) = 6>
share 8 by 2
write down 3 <(per scare) = 4>
set [saved] to (best)
set [best] to 0
set [score] to 90
keep the best
set [score] to 100
keep the best
write down 4 <(best) = 100>
set [score] to 20
keep the best
write down 5 <(best) = 100>
set [best] to (saved)
set [score] to 0
delete all of [waves]
replace item 5 of [say] with (join [Self test: ] (join (passed) [ of 5 parts work]))

define write down (place) <right> :: fast
if <right> then
  replace item (place) of [report] with 1
  change [passed] by 1
else
  replace item (place) of [report] with 0
end`) },
  sprites: [
    { name: 'Lantern', from: 'Lantern', x: 0, y: -92, sounds: ['Collect', 'Magic Spell'], ...both(`
when I receive [start]
repeat until <not <(state) = [play]>>
  if <<touching [Bird] ?> and <(net) > 0>> then
    bring the net home
  end
  set size to (100 + (3 * ([sin] of ((timer) * 200)))) %
end

define bring the net home :: fast
{{change [home] by (net)
if <((home) + 0) > ((wave goal) - 1)> then
  start sound [Magic Spell]
  change [score] by 50
end||if <((home) + 0) > ((wave goal) - 1)> then
  start sound [Magic Spell]
  change [score] by 50
end
change [home] by (net)}}
change [score] by ((net) * ((net) * 5))
set [spark x] to (x position)
set [spark y] to 0
broadcast [sparkle]
start sound [Collect]
set [net] to 0`) },
    { name: 'Firefly', from: 'Firefly', visible: false, vars: { pace: 0, id: 0, age: 0 }, sounds: ['Pop'], ...both(`
when green flag clicked
hide
set [id] to 0

when I receive [new wave]
if <(id) > 0> then
  delete this clone
end
make the flies

define make the flies :: fast
set [id] to 1
repeat (flies)
  create clone of [myself]
  change [id] by 1
end
set [id] to 0

when I start as a clone
go to x: (pick random -210 to 210) y: (pick random -30 to 130)
{{set [pace] to (pick random 1.0 to 3.5)||set [speed] to (pick random 1.0 to 3.5)}}
set size to (pick random 80 to 110) %
point in direction (pick random 1 to 360)
show
repeat until <not <(state) = [play]>>
  turn right (pick random -14 to 14) degrees
  move {{(pace)||(speed)}} steps
  if on edge, bounce
  if <(y position) < -40> then
    set y to -40
  end
  change [age] by 1
  switch costume to (1 + <((age) mod 24) < 12>)
  if <<touching [Bird] ?> and <(net) < 5>> then
    change [net] by 1
    start sound [Pop]
    hide
    wait until <<(net) = 0> or <not <(state) = [play]>>>
    wait 1.5 seconds
    go to x: (pick random -210 to 210) y: (pick random -30 to 130)
    show
  end
end
delete this clone`) },
    { name: 'Drone', from: 'Drone', x: -200, y: 90, size: 80, costume: 'drone-a', vars: { stop: 1, flap: 0 }, ...both(`
when I receive [start]
go to x: (item 1 of [route x]) y: (item 1 of [route y])
set [stop] to 1
repeat until <not <(state) = [play]>>
  change [stop] by 1
  if <(stop) > (length of [route x])> then
    set [stop] to 1
  end
  repeat until <(([abs] of ((x position) - (item (stop) of [route x]))) + ([abs] of ((y position) - (item (stop) of [route y])))) < 8>
    change x by (((item (stop) of [route x]) - (x position)) / (30 - ((wave) * 4)))
    change y by (((item (stop) of [route y]) - (y position)) / (30 - ((wave) * 4)))
    change [flap] by 1
    switch costume to (1 + <((flap) mod 6) > 2>)
    if <not <(state) = [play]>> then
      stop [this script]
    end
  end
end`) },
    { name: 'Spark', from: 'Spark', costumes: ['star', 'dot'], visible: false, vars: { copy: 0, sx: 0, sy: 0 }, ...both(`
when green flag clicked
hide
set [copy] to 0

when I receive [sparkle]
if <(copy) = 0> then
  throw ten sparks
end

define throw ten sparks :: fast
set [copy] to 1
repeat 10
  go to x: (spark x) y: (spark y)
  set [sx] to (pick random -6.0 to 6.0)
  set [sy] to (pick random 2.0 to 9.0)
  switch costume to (pick random 1 to 2)
  create clone of [myself]
end
set [copy] to 0

when I start as a clone
show
repeat 16
  change x by (sx)
  change y by (sy)
  change [sy] by -0.7
  change [ghost] effect by 6
end
{{delete this clone||hide}}`) },
    { name: 'Bird', from: 'Bird', x: -60, y: 10, rot: 'left-right', vars: { fast: 7, hurt: 0, flap: 0 }, sounds: ['Boing'], ...both(`
when I receive [start]
{{set [fast] to 7
set [hurt] to 0
clear graphic effects
||}}go to x: 0 y: 40
repeat until <not <(state) = [play]>>
  fly
  if <<touching [Drone] ?> and <(hurt) = 0>> then
    get scared
  end
  if <(hurt) > 0> then
    change [hurt] by -1
    if <(hurt) = 0> then
      set [fast] to 7
      set [ghost] effect to 0
    end
  end
end

define fly :: fast
change x by ((fast) * (<key [right arrow] pressed?> - <key [left arrow] pressed?>))
change y by ((fast) * (<key [up arrow] pressed?> - <key [down arrow] pressed?>))
if <key [right arrow] pressed?> then
  point in direction 90
end
if <key [left arrow] pressed?> then
  point in direction -90
end
change [flap] by 1
switch costume to (1 + <((flap) mod 8) < 4>)

define get scared :: fast
change [lives] by -1
change [scares] by 1
set [net] to 0
set [hurt] to 60
set [fast] to 3
set [ghost] effect to 50
start sound [Boing]`) },
    { name: 'Net', from: 'Firefly', costumes: ['bright'], x: -214, y: 134, size: 60, visible: false, vars: { id: 0 }, give: `
${brood(5)}

when I start as a clone
go to x: ((-236) + ((id) * 22)) y: 138
forever
  if <(id) > (net)> then
    set [ghost] effect to 80
  else
    set [ghost] effect to 0
  end
  if <(state) = [play]> then
    show
  else
    hide
  end
end` },
    { name: 'Heart', from: 'Life', costumes: ['full', 'empty'], visible: false, size: 70, vars: { id: 0 }, give: `
${brood(3)}

when I start as a clone
go to x: ((144) + ((id) * 24)) y: 138
show
forever
  switch costume to (1 + <(id) > (lives)>)
end` },
    { name: 'Card', from: 'Card', x: 0, y: 10, visible: false, give: `
when green flag clicked
set [state] to [wait]
hide
forever
  if <(state) = [over]> then
    show
    replace item 6 of [say] with (join [Fireflies home: ] (join (total) (join [   score: ] (score))))
    replace item 7 of [say] with (join [Fireflies for each scare: ] (join (per scare) (join [   best: ] (best))))
  else
    hide
    replace item 6 of [say] with []
    replace item 7 of [say] with []
  end
  replace item 1 of [say] with (join [Wave ] (wave))
  replace item 2 of [say] with (join (home) (join [ of ] (wave goal)))
  replace item 3 of [say] with (join [Time ] ([ceiling] of (time)))
  replace item 4 of [say] with (join [Score ] (score))
end` },
    { name: 'Check Lamp', from: 'Bit', visible: false, size: 50, vars: { id: 0 }, give: `
${brood(5)}

when I start as a clone
go to x: ((-86) + ((id) * 28)) y: -146
forever
  switch costume to ((item (id) of [report]) + 1)
  if <(state) = [play]> then
    hide
  else
    show
  end
end` },
    W.sprite,
  ],
  steps: [
    { title: 'Play it and take notes', do: 'Play three games in a row. Write down everything that is strange: what did you do, what did you see, what should have happened? Press T. Which of the five lamps stay dark?' },
    { title: 'The sum is too small', do: 'Lamp 1: 6 and 9 and 4 are 19, but the test gets less. Follow i in add up the waves with your finger. How many rounds does a list of three items need?' },
    { title: 'The perfect game', do: 'Lamp 2: the result shows how many fireflies came home for each scare. Whoever is never scared gets a very strange number. Dividing by 0 needs a special case before it happens.' },
    { title: 'Is 90 more than 100?', do: 'Lamp 4: the best score is kept with the word points behind it. Now Scratch compares letter by letter, and 9 comes after 1. Keep the number alone and add words only when you show it.' },
    { title: 'The second game', do: 'Time runs twice as fast in game two, and three times in game three. A forever loop from the last game is still alive. Also look at who empties the list waves, and who makes the bird quick again.' },
    { title: 'All flies fly the same', do: 'Every firefly should have its own speed, but the last one changes it for all. Which variable belongs to the clone alone? It is there already.' },
    { title: 'One wave too late', do: 'Wave 2 should bring 11 fireflies, but there are only 8. The message goes out first, and the new numbers come after it. Turn the order around.' },
    { title: 'The missing 50 points', do: 'Whoever fills the lantern gets 50 extra points. Look at bring the net home: it asks before it counts.' },
    { title: 'Slower and slower', do: 'After ten nets the game gets slow. Use a block that shows how many clones there are, or count them in a variable. Which clones hide, but never leave?' },
    { title: 'Test it like a stranger', do: 'Play three games again with your notes in your hand. All lamps should shine. Then break one thing on purpose and see if your test finds it.' },
  ],
  hints: ['Change one thing, then test. If you change three things, you never know which one helped.', 'A bug that only shows in the second game is almost always something that was not reset or not stopped.', 'Put a say block with a variable into a clone. If all clones say the same number, they share it.', 'When two things must happen in the right order, never trust luck. Read the script from top to bottom and ask at every line: is this number new already?', 'All numbers right, but > is wrong? One of them is a text.'],
  extra: ['Write a sixth self test for the lantern: net 2, goal 6, home 4 must give 50 extra points.', 'Hide a bug of your own in the game and let a friend find it.', 'Add a fourth wave. Which numbers in the code did you have to change?'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The sum counts every wave, also in the second game', test: [['wait', 0.4], ...starts(), ['set', 'home', 6], ['wait', 0.3], ['set', 'home', 4], ['set', 'time', 0.1], ['until', 'v("state") === "over"', 3, 'No time should end the game.'], ['is', 'v("total") === 10', '6 and 4 fireflies should make 10.'], ['wait', 0.3], ...starts(), ['set', 'home', 5], ['set', 'time', 0.1], ['until', 'v("state") === "over"', 3, 'The second game should end too.'], ['is', 'v("total") === 5', 'The waves of the last game may not be counted again.']] },
    { medal: 'bronze', step: 3, text: 'A game without a scare shows a real number', test: [['wait', 0.4], ...starts(), ['set', 'home', 6], ['wait', 0.3], ['set', 'home', 4], ['set', 'time', 0.05], ['until', 'v("state") === "over"', 3, 'No time should end the game.'], ['is', 'v("scares") === 0 && v("per scare") === v("total") && isFinite(v("per scare"))', 'Without a scare the number should simply be all fireflies.']] },
    { medal: 'silver', step: 4, text: '100 points beat 90 points', test: [['wait', 0.4], ...starts(), ['set', 'score', 90], ['set', 'time', 0.1], ['until', 'v("state") === "over"', 3, 'No time should end the game.'], ['is', 'v("best") === 90', 'The best score should be the number 90.'], ['wait', 0.3], ...starts(), ['set', 'score', 100], ['set', 'time', 0.1], ['until', 'v("state") === "over"', 3, 'No time should end the game.'], ['is', 'v("best") === 100', '100 is more than 90, so it should be the new best.']] },
    { medal: 'gold', step: 5, text: 'The third game runs like the first: same clock, same bird', test: [['wait', 0.4], ...starts(), ['set', 'fast', 3, 'Bird'], ['set', 'time', 0.1], ['until', 'v("state") === "over"', 3, 'x'], ['wait', 0.3], ...starts(), ['set', 'time', 0.1], ['until', 'v("state") === "over"', 3, 'x'], ['wait', 0.3], ...starts(), ['wait', 0.2], ['is', 'v("fast", "Bird") === 7', 'A new game should start with a quick bird.'], ['is', '(window.a = v("time"), true)', 'x'], ['wait', 2], ['is', 'Math.abs(window.a - v("time") - 2) < 0.4', 'In 2 seconds the clock should lose 2 seconds, also in the third game.']] },
    { medal: 'silver', step: 6, text: 'Every firefly has its own speed', test: [['wait', 0.4], ...starts(), ['wait', 0.3], ['is', '(window.a = all("Firefly").map((f) => [f.x, f.y]), true)', 'x'], ['wait', 0.04], ['is', '(() => { const d = all("Firefly").map((f, i) => Math.round(Math.hypot(f.x - window.a[i][0], f.y - window.a[i][1]) * 10)); return d.length === 8 && new Set(d).size > 4 })()', 'Eight fireflies should fly with different speeds.']] },
    { medal: 'silver', step: 7, text: 'A new wave gets its new number of fireflies', test: [['wait', 0.4], ...starts(), ['set', 'home', 6], ['until', 'v("wave") === 2', 3, 'Six fireflies at home should start wave 2.'], ['wait', 0.4], ['is', 'clones("Firefly") === 11', 'Wave 2 should have 11 fireflies.'], ['is', 'v("home") === 0 && v("wave goal") === 9', 'Wave 2 should start at 0 of 9.']] },
    { medal: 'gold', step: 8, text: 'The net that fills the lantern gives 50 extra points', test: [['wait', 0.4], ...starts(), ['put', 'Bird', 200, -120], ['set', 'home', 4], ['set', 'score', 0], ['set', 'net', 2], ['put', 'Bird', 0, -92], ['until', 'v("score") > 0', 2, 'The lantern should take the net.'], ['is', 'v("score") === 70', 'Two fireflies are 20 points, and the goal gives 50 more.']] },
    { medal: 'gold', step: 9, text: 'No spark stays in the air', test: [['wait', 0.4], ...starts(), ...Array.from({ length: 5 }, () => [['put', 'Bird', 0, -92], ['set', 'home', 0], ['set', 'net', 1], ['wait', 0.3]]).flat(), ['is', 'clones("Spark") > 0', 'Sparks should fly when the net comes home.'], ['put', 'Bird', 0, 150], ['wait', 1.2], ['is', 'clones("Spark") === 0', 'One second later all sparks should be deleted.']] },
  ],
  play: [['wait', 0.5], ['key', 't', 0.1], ['wait', 0.2], ['is', 'v("passed") === 5', 'the self test passes'], ['shot'], ...starts(), ['is', `Boolean(window.play = (v, s, all) => { const b = s('Bird'), d = s('Drone'), t = v('net') > 2 ? [0, -80] : (() => { const f = all('Firefly').filter((q) => q.visible).map((q) => [q.x, q.y, Math.hypot(q.x - b.x, q.y - b.y)]).sort((p, q) => p[2] - q[2])[0]; return f ?? [0, 0] })(); let [x, y] = [t[0] - b.x, t[1] - b.y]; const e = Math.hypot(b.x - d.x, b.y - d.y); if (e < 95) { x = b.x - d.x + 0.01; y = b.y - d.y || 1; if (b.y < -90) y = 0 } const k = []; if (x > 5) k.push('right arrow'); if (x < -5) k.push('left arrow'); if (y > 5) k.push('up arrow'); if (y < -5) k.push('down arrow'); return k })`, 'robot'], ['bot', 'window.play(v, s, all)', 60, 'v("wave") === 2 && v("net") > 1'], ['shot'], ['bot', 'window.play(v, s, all)', 80, 'v("state") === "over"'], ['wait', 0.5], ['is', 'v("state") === "over" && v("wave") === 3 && v("total") >= 27', 'the robot wins all three waves'], ['shot'], ...starts(), ['bot', '["right arrow"]', 1], ['is', 'clones("Firefly") === 8 && v("lives") === 3', 'a clean second game'], ['set', 'lives', 0], ['until', 'v("state") === "over"', 2, 'no lives end the game'], ['flag'], ['wait', 0.4], ['is', 'v("state") === "wait"', 'plays again cleanly']],
}
void lite
