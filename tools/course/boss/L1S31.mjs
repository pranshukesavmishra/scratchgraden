import { C, dark, lite, pic, rnd } from '../../art/draw.mjs'
import { card, put } from './kit6.mjs'
import { cast } from '../../art/cast.mjs'
import { things } from '../../art/things.mjs'
const col = (n) => { const r = Math.floor((n - 1) / 6), c = (n - 1) % 6; return r % 2 ? 5 - c : c }, sq = (n) => [-200 + 50 * col(n), -125 + 50 * Math.floor((n - 1) / 6)]
const UP = [[3, 15], [5, 19], [12, 25], [20, 32]], DOWN = [[14, 1], [28, 9], [31, 18], [35, 23]], px = (n) => { const [x, y] = sq(n); return [x + 240, 180 - y] }
const board = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#2A7F9E', '#123A66']); const q = rnd(2); for (let i = 0; i < 40; i++) p.circ(q() * 480, q() * 360, 2 + q() * 9, 'rgba(255,255,255,0.05)')
  p.rect(7, 22, 316, 316, 18, '#0B2447').rect(9, 20, 312, 312, 16, ['#FFF4D6', '#F2D9A0'], C.ink, 3)
  const F = ['#FFE08A', '#8EE0C4', '#FFB3D0', '#A9D3FF', '#D3C2FF']
  for (let n = 1; n < 37; n++) { const [x, y] = px(n); p.rect(x - 23.5, y - 23.5, 47, 47, 8, n === 36 ? '#FFD23F' : F[(n * 3 + Math.floor((n - 1) / 6)) % 5], 'rgba(60,40,90,0.35)', 1.5); }
  const [gx, gy] = px(36); p.line(gx - 7, gy + 16, gx - 7, gy - 12, C.ink, 4).path(`M${gx - 6} ${gy - 13}l20 6l-20 7Z`, C.red, C.ink, 2)
  for (const [a, b] of UP) { const [x1, y1] = px(a), [x2, y2] = px(b), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy * 9, ny = ux * 9; for (const [c, w] of [[C.ink, 8], ['#B9793A', 4.4]]) { for (const s of [-1, 1]) p.line(x1 + nx * s, y1 + ny * s, x2 + nx * s, y2 + ny * s, c, w); for (let t = 9; t < L - 4; t += 13) p.line(x1 + ux * t + nx, y1 + uy * t + ny, x1 + ux * t - nx, y1 + uy * t - ny, c, w - 1.4) } }
  DOWN.forEach(([a, b], i) => { const [x1, y1] = px(a), [x2, y2] = px(b), m = i % 2 ? 26 : -22, d = `M${x1} ${y1}C${x1 + m} ${y1 + (y2 - y1) * 0.35} ${x2 - m} ${y1 + (y2 - y1) * 0.65} ${x2} ${y2}`, c = [C.pink, C.sky, C.violet, C.mint][i]; p.path(d, null, C.ink, 19).path(d, null, c, 14).path(d, null, lite(c, 0.45), 5) })
  for (let n = 1; n < 37; n++) { const [x, y] = px(n); p.text(`${n}`, x - 14, y - 11, 11, '#2B1A4E', { stroke: '#FFFFFF', sw: 2.4 }) }
  p.rect(338, 20, 132, 316, 18, 'rgba(8,24,58,0.72)', '#7FD3F2', 2.5).rect(350, 112, 108, 84, 14, 'rgba(255,255,255,0.10)')
  put(p, cast['Pixel Map'].costumes['down-1'], 372, 238, 0.7); put(p, cast.Slime.costumes['slime-a'], 372, 290, 0.55)
})
const walkTo = (dx, how, k) => `${k}set [row] to ([floor] of (((place) - 1) / 6))
${k}set [column] to (((place) - 1) mod 6)
${k}if <((row) mod 2) = 1> then
${k}  set [column] to (5 - (column))
${k}end
${k}${how} x: (${-200 + dx} + ((column) * 50)) y: (-121 + ((row) * 50))`
const Pawn = (name, from, costumes, turn, dx, size) => ({ name, from, costumes, x: -200 + dx, y: -121, size, vars: { place: 1 }, sounds: ['Pop', 'Boing', 'Slide Whistle', 'Jump'], code: `
when green flag clicked
forever
  wait until <<(mode) = [new]> or <<(mode) = [walk]> and <(turn) = ${turn}>>>
  if <(mode) = [new]> then
    set [place] to 1
    glide 0.3 secs to x: ${-200 + dx} y: -121
    wait until <not <(mode) = [new]>>
  else
    go to [front] layer
    if <((place) + (rolled)) > 36> then
      start sound [Boing]
      repeat 4
        change x by 6
        wait 0.05 seconds
        change x by -6
        wait 0.05 seconds
      end
      set [mode] to [next]
    else
      repeat (rolled)
        change [place] by 1
        start sound [Pop]
        next costume
${walkTo(dx, 'glide 0.18 secs to', '        ')}
      end
      set [landed] to (place)
      set [mode] to [look]
      wait until <not <(mode) = [look]>>
      if <not <(landed) = (place)>> then
        if <(landed) > (place)> then
          start sound [Jump]
        else
          start sound [Slide Whistle]
        end
        set [place] to (landed)
${walkTo(dx, 'glide 0.7 secs to', '        ')}
      end
      if <(place) = 36> then
        set [mode] to [won]
      else
        set [mode] to [next]
      end
    end
  end
end` })
const go = (n = 2) => [['wait', 0.5], ['key', `${n}`, 0.1], ['wait', 0.6]], P = `v("place", "Pixel")`, S = `v("place", "Slime")`
const move = (from, n, who = 'Pixel') => [['until', 'v("mode") === "roll"', 6, 'The board should wait for a roll.'], ['set', 'turn', who === 'Pixel' ? 1 : 2], ['set', 'place', from, who], ['set', 'rolled', n], ['set', 'mode', 'walk'], ['until', 'v("mode") === "roll" || v("mode") === "won"', 8, 'The pawn should come to its square.']]
const on = (n, who = 'Pixel') => ['is', `v("place", "${who}") == ${n} && Math.hypot(s("${who}").x - ${sq(n)[0]}, s("${who}").y - (${sq(n)[1]})) < 16`, `The pawn should stand on square ${n}.`]
export default {
  id: 'L1S31', title: 'Slides and Ladders', idea: 'The pawn knows only one number, its square. From this number you can work out the row and the column, and from them x and y.',
  story: 'Climb the ladders, fear the slides. Pixel and Slime race to square 36, and only the exact number brings you home. Best of three!', how: 'Key 1: play against the robot Slime. Key 2: two players. Space or a click on the die rolls.',
  power: [],
  art: { Sign: { costumes: Object.fromEntries([['ready', '1 or 2 players?'], ['pixel', 'Pixel rolls'], ['slime', 'Slime rolls'], ['pixel won', 'Pixel is home!'], ['slime won', 'Slime is home!'], ['pixel cup', 'Pixel wins the cup!'], ['slime cup', 'Slime wins the cup!']].map(([n, t]) => [n, pic(124, 40, (p) => p.rect(2, 2, 120, 35, 14, n.includes('pixel') ? C.violet : n.includes('slime') ? '#2B9C6A' : C.orange, C.ink, 2.6).text(t, 62, 25, t.length > 15 ? 11 : 14, '#FFFFFF'))])) }, Point: { costumes: { off: pic(26, 26, (p) => p.circ(13, 13, 9, 'rgba(255,255,255,0.15)', 'rgba(255,255,255,0.5)', 2)), on: pic(26, 26, (p) => p.circ(13, 13, 9, ['#FFE98A', '#FFB51F'], C.ink, 2.4)) } } },
  scenes: { 'Ladder Board': board }, backdrops: ['Ladder Board'],
  vars: { mode: 'ready', players: 1, turn: 1, rolled: 1, landed: 1, row: 0, column: 0, 'pixel wins': 0, 'slime wins': 0 },
  stage: { sounds: ['Win', 'Tada'], code: `
when green flag clicked
set [mode] to [ready]
set [turn] to 1
set [pixel wins] to 0
set [slime wins] to 0
forever
  if <(mode) = [look]> then
${[...UP, ...DOWN].map(([a, b]) => `    if <(landed) = ${a}> then
      set [landed] to ${b}
    else`).join('\n').replace(/\n    else\n    if/g, '\n    end\n    if').replace(/\n    else$/, '\n    end')}
    set [mode] to [go]
  end
  if <(mode) = [next]> then
    set [turn] to (3 - (turn))
    set [mode] to [roll]
  end
  if <(mode) = [won]> then
    start sound [Win]
    if <(turn) = 1> then
      change [pixel wins] by 1
    else
      change [slime wins] by 1
    end
    wait 1.5 seconds
    if <<(pixel wins) = 2> or <(slime wins) = 2>> then
      start sound [Tada]
      set [mode] to [cup]
    else
      set [turn] to (3 - (turn))
      set [mode] to [new]
      wait 0.5 seconds
      set [mode] to [roll]
    end
  end
end
${[1, 2].map((n) => `
when [${n}] key pressed
if <<(mode) = [ready]> or <(mode) = [cup]>> then
  set [players] to ${n}
  set [turn] to 1
  set [pixel wins] to 0
  set [slime wins] to 0
  set [mode] to [new]
  wait 0.5 seconds
  set [mode] to [roll]
end`).join('\n')}` },
  sprites: [
    { name: 'Die', from: 'Die', costumes: [1, 2, 3, 4, 5, 6].map((n) => `die-${n}`), x: 164, y: 26, sounds: ['Shaker'], code: `
when green flag clicked
point in direction 90
forever
  wait until <(mode) = [roll]>
  if <<(turn) = 2> and <(players) = 1>> then
    wait 0.6 seconds
  else
    wait until <not <<key [space] pressed?> or <mouse down?>>>
    wait until <<key [space] pressed?> or <<mouse down?> and <touching [mouse-pointer] ?>>>
  end
  set [mode] to [shake]
  start sound [Shaker]
  repeat 10
    switch costume to (pick random 1 to 6)
    turn right 36 degrees
    wait 0.05 seconds
  end
  set [rolled] to (costume number)
  wait 0.2 seconds
  set [mode] to [walk]
end` },
    Pawn('Slime', 'Slime', ['slime-a', 'slime-b'], 2, 9, 46), Pawn('Pixel', 'Pixel Map', ['down-1', 'down-2'], 1, -9, 66),
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 164, y: 124, code: `
when green flag clicked
forever
  if <(mode) = [ready]> then
    switch costume to [ready]
  else
    if <(turn) = 1> then
      switch costume to [pixel]
    else
      switch costume to [slime]
    end
    if <<(mode) = [won]> or <(mode) = [cup]>> then
      switch costume to (join (costume name) (join [ ] (mode)))
    end
  end
end` },
    ...[['pixel wins', 'Pixel Point', -58], ['slime wins', 'Slime Point', -110]].flatMap(([v, name, y]) => [1, 2].map((n) => ({ name: `${name} ${n}`, from: 'Point', costumes: ['off', 'on'], x: 146 + n * 28, y, code: `
when green flag clicked
forever
  if <(${v}) > ${n - 1}> then
    switch costume to [on]
  else
    switch costume to [off]
  end
end` }))),
  ],
  steps: [
    { title: 'Row and column', do: 'Six squares are one row. Place minus 1, divided by 6 and rounded down, is the row. What is left over is the column.', code: 'set [row] to ([floor] of (((place) - 1) / 6))\nset [column] to (((place) - 1) mod 6)' },
    { title: 'The way turns', do: 'In row 1, 3 and 5 the numbers run from right to left. There the column is 5 minus column. Test squares 6, 7, 12 and 13.' },
    { title: 'From the number to the place', do: 'One square is 50 wide. Glide to x: -200 plus column times 50. Work out y from the row in the same way.' },
    { title: 'Roll', do: 'Shake: ten quick random costumes and turns. The last costume is the number. Then mode becomes walk.' },
    { title: 'Step by step', do: 'Repeat rolled: place plus 1, work out row and column, glide. Never jump straight to the end, players want to count along.' },
    { title: 'Ladders and slides', do: 'After the walk the Stage looks at landed. 3 becomes 15, 28 becomes 9. If landed is another number now, the pawn glides there.' },
    { title: 'Exact', do: 'Place plus rolled bigger than 36? Then the pawn only shakes its head and stays.' },
    { title: 'Turn after turn', do: '3 minus turn makes 1 into 2 and 2 into 1. With one player the die rolls by itself when it is the turn of Slime.' },
    { title: 'Best of three', do: 'Home? Count the win, light up a point, send both back to 1. The other one starts. Two wins take the cup.' },
  ],
  hints: ['The pawn is one square off? Take 1 away before you divide.', 'It runs the wrong way in every second row? mod 2 tells you if a row is odd.', 'It lands on 3 and stays there? Look for a ladder only after the last step.', 'Slime needs the same script, only the number of the turn and the x are a bit different.', 'The die rolls twice? Wait until space is up again.'],
  extra: ['A 6 gives you a second roll. But three in a row send you back to 1.', 'Who lands on the other one sends it back to the start of the row.', 'Draw your own board with 6 ladders and 6 slides.'],
  goals: [
    { medal: 'bronze', step: 4, text: 'Space rolls the die, and Pixel walks that far', test: [...go(), ['key', 'space', 0.1], ['until', 'v("mode") === "walk"', 3, 'Space should roll the die.'], ['is', 'v("rolled") >= 1 && v("rolled") <= 6 && s("Die").costume === "die-" + v("rolled")', 'The number should be the one on the die.'], ['until', 'v("mode") === "roll"', 6, 'Pixel should walk, then it is the turn of the other one.'], ['is', `${P} == ({ 3: 15, 5: 19 })[1 + Number(v("rolled"))] || ${P} == 1 + Number(v("rolled"))`, 'Pixel should be as many squares on as the die shows.']] },
    { medal: 'silver', step: 3, text: 'The way turns at the end of each row', test: [...go(), ...move(4, 4), on(8), ...move(11, 2), on(13), ...move(22, 4, 'Slime'), on(26, 'Slime')] },
    { medal: 'silver', step: 6, text: 'All four ladders go up', test: [...go(), ...UP.flatMap(([a, b]) => [...move(a - 1, 1), on(b)])] },
    { medal: 'silver', step: 6, text: 'All four slides go down', test: [...go(), ...DOWN.flatMap(([a, b]) => [...move(a - 1, 1, 'Slime'), on(b, 'Slime')])] },
    { medal: 'gold', step: 7, text: 'Only the exact number brings you home', test: [...go(), ...move(34, 5), ['is', `${P} == 34 && v("pixel wins") == 0`, 'A 5 is too much on square 34, the pawn has to stay.'], ...move(34, 2), ['is', `${P} == 36 && v("pixel wins") == 1`, 'With a 2 Pixel should come home from 34.']] },
    { medal: 'silver', step: 8, text: 'With one player Slime rolls by itself', test: [...go(1), ['key', 'space', 0.1], ['until', 'v("turn") == 2 && v("mode") === "roll"', 8, 'After Pixel it is the turn of Slime.'], ['until', `v("turn") == 1 && ${S} > 1`, 10, 'Slime should roll and walk without any key.'], ['wait', 1.5], ['is', 'v("turn") == 1 && v("mode") === "roll"', 'Then the game should wait for you.']] },
    { medal: 'gold', step: 9, text: 'Best of three: two wins take the cup', test: [...go(), ...move(33, 3), ['until', 'v("mode") === "roll"', 6, 'After a win a new round should come.'], ['is', `${P} == 1 && ${S} == 1 && v("pixel wins") == 1 && s("Pixel Point 1").costume === "on"`, 'Both start again on 1, and one point is lit.'], ...move(33, 3, 'Slime'), ['until', 'v("mode") === "roll"', 6, 'Round 3 should come.'], ...move(33, 3), ['until', 'v("mode") === "cup"', 4, 'With two wins the cup is won.'], ['key', '2', 0.1], ['wait', 0.8], ['is', `v("pixel wins") == 0 && ${P} == 1 && v("mode") === "roll"`, 'Key 2 should start a new match.']] },
    { medal: 'gold', step: 9, text: 'A whole match runs by itself', test: [...go(1), ['bot', '(v("mode") === "roll" && v("turn") == 1 && Math.floor(time() * 4) % 2 ? ["space"] : [])', 500, 'v("mode") === "cup"'], ['is', 'v("mode") === "cup" && Math.max(v("pixel wins"), v("slime wins")) == 2', 'With many rolls the match should come to its end.']] },
  ],
  play: [...go(), ...move(13, 5), ...move(26, 1, 'Slime'), ['until', 'v("mode") === "roll"', 3, 'roll'], ['set', 'pixel wins', 1], ['wait', 0.2], ['key', 'space', 0.1], ['wait', 0.2], ['shot'], ['until', 'v("mode") === "roll"', 9, 'roll'], ...move(33, 3), ['wait', 0.3], ['shot']],
}
void dark, things
