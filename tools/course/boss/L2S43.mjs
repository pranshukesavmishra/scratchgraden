import { C, lite, dark, pic } from '../../art/draw.mjs'
import { button, card, words, lettersArt, brood, put } from './kit5.mjs'
import { things } from '../../art/things.mjs'
const W = words([['Score 0 of 20', -228, 160, 78], ['Beat 0 of 40', -92, 160, 78], ['Click a button', 136, 159, 66, 'mid'], ['0', 66, 0, 72, 'mid'], ['0', 128, 0, 72, 'mid'], ['0', 190, 0, 72, 'mid'], ['Random', 66, -34, 58, 'mid'], ['Simple', 128, -34, 58, 'mid'], ['Clever', 190, -34, 58, 'mid']])
const lab = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#35256B', '#1C1240']); p.rect(10, 36, 222, 300, 16, ['#7CCBFF', '#DDF4FF'], '#A493FF', 3); for (let i = 1; i < 5; i++) p.line(16 + i * 42, 40, 16 + i * 42, 332, 'rgba(255,255,255,0.6)', 2); p.path('M12 312Q60 296 121 310T230 304V322Q230 334 218 334H24Q12 334 12 322Z', ['#7BCB9A', '#3E9A58']); p.rect(246, 36, 224, 190, 16, 'rgba(255,255,255,0.08)', '#A493FF', 3); for (const [k, t] of [[0, '0'], [0.5, '50'], [1, '100']]) p.line(280, 200 - 112 * k, 460, 200 - 112 * k, k === 0.5 ? '#FFC83D' : 'rgba(255,255,255,0.35)', 2).text(t, 264, 204 - 112 * k, 14, '#CFC2FF') })
const NAMES = [['You', C.pink], ['Random', C.sky], ['Simple', C.sky], ['Clever', C.sky], ['100 games', C.orange], ['Tune', C.mint]]
const FIELD = `l('field').length === 25`, wait0 = ['wait', 0.5]
// the best sum the clever robot can still reach, tried out with all ways
const BEST = `(() => { const f = l('field').map(Number), w = { 0: 0, 1: 1, 2: 3, 3: -2 }, go = (r, c) => { if (r > 4) return 0; let b = -99; for (const m of [-1, 0, 1]) if (c + m >= 0 && c + m < 5) b = Math.max(b, w[f[r * 5 + c + m]] + go(r + 1, c + m)); return b }; return go(0, v('lane') - 1) })()`
export default {
  id: 'L2S43', title: 'Robot Tester', idea: 'A computer can play its own game a hundred times in a second. Count the wins, and halving finds the goal that is just hard enough.',
  story: 'Fruit falls in five lanes, and you catch it with a basket. But how many points should you need to win? Do not guess. Let three robots play hundreds of games, look at the bars, and let the program tune itself.', how: 'Click You and move with the left and right arrow, one lane for each beat. Orange 1 point, star 3, soot takes 2 away. The other buttons let robots play, test and tune.',
  art: { Letter: lettersArt(), Falling: { costumes: { orange: pic(40, 40, (p) => put(p, things['Slice Fruit'].costumes.orange, 20, 20, 0.6)), star: pic(40, 40, (p) => put(p, things.Medal.costumes.gold, 20, 20, 0.98)), soot: pic(40, 40, (p) => put(p, things['Slice Fruit'].costumes.soot, 20, 20, 0.6)) } }, Basket: { costumes: { basket: pic(80, 50, (p) => put(p, things.Aim.costumes.basket, 40, 25, 0.62)) } }, Button: { costumes: Object.fromEntries(NAMES.map(([n, c]) => [n, button(n, c, 104, 38, n.length > 7 ? 18 : 21)])) }, Bar: { costumes: Object.fromEntries(Array.from({ length: 21 }, (_, i) => ['b' + i, pic(40, 120, (p) => p.rect(2, 118 - i * 5.6 - 1, 36, i * 5.6 + 1, i ? 6 : 1, [lite(C.sky, 0.3), C.violet], C.ink, i ? 2 : 1), 20, 118)])) } },
  scenes: { 'Test Lab': lab }, backdrops: ['Test Lab'],
  vars: { state: 'menu', player: 4, lane: 3, points: 0, beat: 0, beats: 40, goal: 20, move: 0, part: 0, i: 0, row: 0, 'best sum': 0, sum: 0, kind: 0, games: 0, low: 0, high: 80, wanted: 0, trust: 0 },
  lists: { field: Array(25).fill(0), worth: [1, 3, -2], ahead: [], fresh: [], wins: [0, 0, 0], results: [], 'tuning log': [], ...W.lists },
  stage: { sounds: ['Win', 'Lose', 'Pop'], code: `
when green flag clicked
set [state] to [menu]
new game
tell the numbers

define new game :: fast
set [lane] to 3
set [points] to 0
set [beat] to 0
set [part] to 0
delete all of [field]
repeat 25
  add 0 to [field]
end

define new row on top :: fast
set [kind] to (pick random 1 to 10)
set [kind] to ((1 + <(kind) > 5>) + <(kind) > 7>)
set [i] to (pick random 1 to 5)
repeat 5
  change [i] by -1
  add ((kind) * <(i) = 0>) to [field]
end

define one beat :: fast
think
change [lane] by (move)
if <(lane) < 1> then
  set [lane] to 1
end
if <(lane) > 5> then
  set [lane] to 5
end
set [kind] to (item (lane) of [field])
change [points] by (item (kind) of [worth])
repeat 5
  delete 1 of [field]
end
new row on top
change [beat] by 1

define think :: fast
if <(player) = 1> then
  set [move] to (wanted)
  if <(wanted) = 0> then
    set [move] to (<key [right arrow] pressed?> - <key [left arrow] pressed?>)
  end
  set [wanted] to 0
end
if <(player) = 2> then
  set [move] to (pick random -1 to 1)
end
if <(player) = 3> then
  go for the lowest fruit
end
if <(player) = 4> then
  look all ways ahead
end

define go for the lowest fruit :: fast
set [move] to 0
set [i] to 1
repeat until <<(i) > 25> or <<(item (i) of [field]) = 1> or <(item (i) of [field]) = 2>>>
  change [i] by 1
end
if <(i) < 26> then
  set [i] to ((((i) - 1) mod 5) + 1)
  set [move] to (<(i) > (lane)> - <(i) < (lane)>)
end

define look all ways ahead :: fast
delete all of [ahead]
repeat 5
  add 0 to [ahead]
end
set [row] to 4
repeat 5
  delete all of [fresh]
  set [i] to 1
  repeat 5
    best of three around (i)
    set [kind] to (item (((row) * 5) + (i)) of [field])
    add ((best sum) + (item (kind) of [worth])) to [fresh]
    change [i] by 1
  end
  delete all of [ahead]
  set [i] to 1
  repeat 5
    add (item (i) of [fresh]) to [ahead]
    change [i] by 1
  end
  change [row] by -1
end
best of three around (lane)

define best of three around (place) :: fast
set [best sum] to (item (place) of [ahead])
set [move] to 0
if <<(place) > 1> and <(item ((place) - 1) of [ahead]) > (best sum)>> then
  set [best sum] to (item ((place) - 1) of [ahead])
  set [move] to -1
end
if <<(place) < 5> and <(item ((place) + 1) of [ahead]) > (best sum)>> then
  set [best sum] to (item ((place) + 1) of [ahead])
  set [move] to 1
end

define a whole game in one go :: fast
new game
repeat (beats)
  one beat
end
change [games] by 1
add (points) to [results]

when I receive [watch]
stop [other scripts in sprite]
new game
set [state] to [live]
repeat (beats)
  repeat 15
    change [part] by 0.0666
  end
  set [part] to 0
  one beat
  if <(item (kind) of [worth]) > 0> then
    start sound [Pop]
  end
  tell the numbers
end
set [state] to [menu]
if <(points) > ((goal) - 1)> then
  start sound [Win]
  replace item 3 of [say] with [Won!]
else
  start sound [Lose]
  replace item 3 of [say] with [Not enough points]
end

when I receive [test]
stop [other scripts in sprite]
set [state] to [test]
set [player] to 2
repeat 3
  let the robot play 100 games
  change [player] by 1
end
set [player] to 4
set [state] to [menu]
find the average
replace item 3 of [say] with (join [Clever: about ] (join (sum) [ points]))

define let the robot play 100 games
delete all of [results]
set [games] to 0
replace item ((player) - 1) of [wins] with 0
repeat 50
  replace item 3 of [say] with (join (join [Robot ] ((player) - 1)) (join [, game ] ((games) + 2)))
  two games
  replace item ((player) + 2) of [say] with (item ((player) - 1) of [wins])
end

define find the average :: fast
set [sum] to 0
set [i] to 1
repeat (length of [results])
  change [sum] by (item (i) of [results])
  change [i] by 1
end
set [sum] to (round ((sum) / (length of [results])))

define two games :: fast
repeat 2
  a whole game in one go
  if <(points) > ((goal) - 1)> then
    replace item ((player) - 1) of [wins] with ((item ((player) - 1) of [wins]) + 1)
  end
end

when I receive [tune]
stop [other scripts in sprite]
set [state] to [tune]
set [player] to 4
set [low] to 0
set [high] to 80
delete all of [tuning log]
repeat until <((high) - (low)) < 2>
  set [goal] to ([floor] of (((low) + (high)) / 2))
  let the robot play 100 games
  add (join (join [goal ] (goal)) (join [: ] (join (item 3 of [wins]) [ wins]))) to [tuning log]
  if <(item 3 of [wins]) > 50> then
    set [low] to (goal)
  else
    set [high] to (goal)
  end
  tell the numbers
end
set [goal] to (low)
start sound [Win]
set [state] to [menu]
replace item 3 of [say] with (join [Fair goal found: ] (goal))
tell the numbers

define tell the numbers :: fast
replace item 1 of [say] with (join (join [Score ] (points)) (join [ of ] (goal)))
replace item 2 of [say] with (join (join [Beat ] (beat)) (join [ of ] (beats)))

when [left arrow] key pressed
set [wanted] to -1

when [right arrow] key pressed
set [wanted] to 1

when [up arrow] key pressed
if <<(state) = [menu]> and <(goal) < 80>> then
  change [goal] by 1
  tell the numbers
end

when [down arrow] key pressed
if <<(state) = [menu]> and <(goal) > 1>> then
  change [goal] by -1
  tell the numbers
end` },
  sprites: [
    { name: 'Falling', from: 'Falling', visible: false, vars: { id: 0, look: 0 }, code: `
${brood(25)}

when I start as a clone
forever
  set [look] to (item (id) of [field])
  if <<(look) = 0> or <(state) = [test]>> then
    hide
  else
    switch costume to (look)
    go to x: ((((((id) - 1) mod 5) * 42) - 203) + 0) y: (((-126) + (([floor] of (((id) - 1) / 5)) * 50)) + ((1 - (part)) * 50))
    show
  end
end` },
    { name: 'Basket', from: 'Basket', x: -119, y: -132, size: 95, code: `
when green flag clicked
go to x: -119 y: -132
forever
  change x by (((((lane) * 42) - 245) - (x position)) / 3)
end` },
    { name: 'Bar', from: 'Bar', x: 66, y: -20, costume: 'b8', vars: { id: 1, high: 0 }, code: `
when green flag clicked
set [id] to 1
make three bars

define make three bars :: fast
repeat 2
  change [id] by 1
  create clone of [myself]
end
set [id] to 1

when green flag clicked
forever
  grow
end

when I start as a clone
forever
  grow
end

define grow :: fast
change [high] by (((item (id) of [wins]) - (high)) / 4)
switch costume to (join [b] (round ((high) / 5)))
go to x: (((id) * 62) + 4) y: -20
set [color] effect to ((id) * 30)
replace item ((id) + 3) of [say y] with (((high) * 1.12) - 8)` },
    { name: 'Button', from: 'Button', x: 55, y: -88, size: 66, vars: { id: 1 }, sounds: ['Pop'], code: `
when green flag clicked
set [id] to 1
make the buttons

define make the buttons :: fast
repeat 5
  change [id] by 1
  switch costume to (id)
  go to x: ((55) + ((((id) - 1) mod 3) * 71)) y: (-88 - (([floor] of (((id) - 1) / 3)) * 32))
  create clone of [myself]
end
set [id] to 1
switch costume to [You]
go to x: 55 y: -88

when green flag clicked
forever
  dim while a test runs
end

when I start as a clone
forever
  dim while a test runs
end

define dim while a test runs :: fast
set [ghost] effect to (55 * <not <<(state) = [menu]> or <(state) = [live]>>>)

when this sprite clicked
if <<(state) = [menu]> or <(state) = [live]>> then
  start sound [Pop]
  if <(id) < 5> then
    set [player] to (id)
    replace item 3 of [say] with (costume name)
    broadcast [watch]
  end
  if <(id) = 5> then
    broadcast [test]
  end
  if <(id) = 6> then
    broadcast [tune]
  end
end` },
    W.sprite,
  ],
  steps: [
    { title: 'The field is a list', do: 'field has 25 items: five rows of five lanes, the lowest row first. 0 is empty, 1 an orange, 2 a star, 3 soot. For one beat delete the first five items and add a new row at the end. Everything falls by itself.' },
    { title: 'One beat', do: 'Put a beat into one fast block: think, move the lane by one at most, take the points for what is caught, let all fall. No waiting and no pictures in it! Then the same block works for you and for the robots.' },
    { title: 'Watch it', do: 'watch plays 40 beats slowly. part runs from 0 to 1 between two beats, so the clones slide down smoothly. Falling clone number n shows item n of field.' },
    { title: 'Two easy robots', do: 'Robot 1 moves by luck. Robot 2 looks for the first good fruit from below and steps towards it. It never thinks about soot or stars.' },
    { title: 'The clever robot', do: 'Work from the top row down. For each place: the points there plus the best of the three places above it. At the end the five numbers tell how much each lane can still bring. That tries 243 ways in one go.', code: 'add ((best sum) + (item (kind) of [worth])) to [fresh]' },
    { title: 'Fast mode', do: 'A whole game is 40 beats in one go without a picture. Play two games for each picture on the screen, then nothing freezes and you see the bars grow.' },
    { title: '300 games', do: 'Each robot plays 100 games. Count a win when points reach the goal. The list results keeps all points of the last robot, wins feeds the bars. Now you know more than after a week of guessing.' },
    { title: 'Tune by halving', do: 'The fair goal lies between low and high. Try the middle: more than 50 wins means it is too easy, so low moves up. Else high comes down. After 7 rounds of 100 games the goal is found.', code: 'if <(item 3 of [wins]) > 50> then\n  set [low] to (goal)\nelse\n  set [high] to (goal)\nend' },
    { title: 'Now you', do: 'Play against the goal that the clever robot reaches in half of its games. Change it with the up and down arrow and look at the bars again.' },
  ],
  hints: ['The clever robot walks into soot? Print ahead and check one column on paper. The top row has nothing above it, so its best sum is 0.', 'Robots are not faster than you? There is a wait or a move of a sprite inside the fast game.', 'Two tests give 48 and 53 wins? That is luck and quite normal. How much does it swing with 1000 games?', 'Points at the edge are missing? In lane 1 there is no lane to the left. Ask before you look.', 'The tuning runs for ever? high minus low must become smaller every time.'],
  extra: ['Give results a chart of its own: how often did each number of points come up?', 'Build a fourth robot that only sees two rows. How much worse is it?', 'Tune something else: how many beats does the simple robot need to win half?'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The field has five rows that fall by one row each beat', test: [wait0, ['click', 'Button', 0], ['wait', 1.5], ['is', `${FIELD} && l('field').some((x) => x > 0)`, 'field needs 25 items, and fruit should come in.'], ['until', '(window.b = v("beat"), window.f = l("field").map(Number), window.b > 6)', 9, 'Beats should be counted.'], ['until', 'v("beat") === window.b + 1', 3, 'The next beat did not come.'], ['is', 'l("field").slice(0, 20).every((x, i) => Number(x) === window.f[i + 5])', 'After a beat each item should be one row lower.']] },
    { medal: 'bronze', step: 3, text: 'You steer the basket, one lane for each beat', test: [wait0, ['click', 'Button', 3], ['is', 'true', 'x'], ['flag'], wait0, ['click', 'Button'], ['bot', '["right arrow"]', 2.5], ['is', 'v("lane") === 5 && Math.abs(s("Basket").x + 35) < 12', 'With the right arrow the basket should reach lane 5.'], ['bot', '["left arrow"]', 3.5], ['is', 'v("lane") === 1 && Math.abs(s("Basket").x + 203) < 12', 'With the left arrow it should reach lane 1.']] },
    { medal: 'silver', step: 5, text: 'The clever robot finds the best way', test: [wait0, ['click', 'Button', 2], ['is', '(window.bad = 0, window.seen = -1, window.n = 0, true)', 'x'], ['bot', `(() => { if (v('beat') !== window.seen && v('beat') > 5) { if (window.want !== undefined && window.seen === v('beat') - 1) { window.n++; const f = window.f, w = { 0: 0, 1: 1, 2: 3, 3: -2 }, got = w[f[v('lane') - 1]]; const rest = (r, c) => { if (r > 4) return 0; let b = -99; for (const m of [-1, 0, 1]) if (c + m >= 0 && c + m < 5) b = Math.max(b, w[f[r * 5 + c + m]] + rest(r + 1, c + m)); return b }; if (got + rest(1, v('lane') - 1) !== window.want) window.bad++ } window.seen = v('beat'); window.f = l('field').map(Number); window.want = ${BEST} } return [] })()`, 13], ['is', 'window.n > 10 && window.bad === 0', 'In a beat the clever robot took a way that brings fewer points than possible.']] },
    { medal: 'silver', step: 7, text: 'Three robots play 100 games each, and the bars show it', test: [wait0, ['set', 'goal', 20], ['click', 'Button', 3], ['until', 'v("state") === "menu"', 30, 'The 300 games should be finished in a few seconds.'], ['is', 'l("results").length === 100 && v("games") === 100', 'Each robot needs exactly 100 games.'], ['is', 'Number(l("wins")[2]) > Number(l("wins")[1]) && Number(l("wins")[1]) > Number(l("wins")[0]) + 5', 'The clever robot should win most, the random robot least.'], ['wait', 1], ['is', 's("Bar").number < all("Bar")[1].number', 'The bars should show the wins.']] },
    { medal: 'gold', step: 8, text: 'Tuning finds the goal where the clever robot wins about half', test: [wait0, ['set', 'goal', 5], ['click', 'Button', 4], ['until', 'v("state") === "menu"', 55, 'The tuning should come to an end.'], ['is', 'v("high") - v("low") < 2 && l("tuning log").length > 4', 'Low and high should meet in the middle.'], ['is', 'v("goal") > 10 && v("goal") < 70', 'The goal should lie where the clever robot can win and lose.']] },
    { medal: 'gold', step: 8, text: 'A tuned goal is fair: 30 to 70 wins out of 100', test: [wait0, ['click', 'Button', 4], ['until', 'v("state") === "menu"', 55, 'The tuning should come to an end.'], ['click', 'Button', 3], ['until', 'v("state") === "menu"', 30, 'The test after the tuning should end.'], ['is', 'Number(l("wins")[2]) >= 30 && Number(l("wins")[2]) <= 70', 'With the tuned goal the clever robot should win about half of its games.']] },
  ],
  play: [wait0, ['click', 'Button', 2], ['wait', 9], ['shot'], ['until', 'v("state") === "menu"', 20, 'the game ends'], ['click', 'Button', 3], ['wait', 1.2], ['shot'], ['until', 'v("state") === "menu"', 30, 'test ends'], ['wait', 1], ['shot'], ['click', 'Button', 4], ['until', 'v("state") === "menu"', 60, 'tuned'], ['wait', 0.5], ['shot'], ['is', 'v("goal") > 10', 'a fair goal'], ['click', 'Button'], ['bot', '["left arrow"]', 3], ['flag'], wait0, ['is', 'v("state") === "menu" && v("beat") === 0 && clones("Falling") === 25', 'plays again cleanly']],
}
void dark; void card
