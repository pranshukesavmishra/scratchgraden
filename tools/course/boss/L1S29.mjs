import { C, pic, rnd } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const canyon = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#FFB27A', '#FFE9B8']).circ(354, 104, 80, ['rgba(255,250,220,0.8)', 'rgba(255,250,220,0)', 'glow']).circ(354, 104, 30, '#FFF8DC')
  for (const [x, y, k] of [[90, 60, 1], [230, 38, 0.7], [430, 54, 0.8]]) p.oval(x, y, 40 * k, 9 * k, 'rgba(255,255,255,0.65)').circ(x - 10 * k, y - 6 * k, 13 * k, 'rgba(255,255,255,0.65)').circ(x + 12 * k, y - 4 * k, 10 * k, 'rgba(255,255,255,0.65)')
  p.path('M0 210H54L66 176H120L130 214H188L200 190H262L274 226H330L342 168H410L420 206H480V360H0Z', '#F0A070').path('M0 256H36L50 222H96L112 262H170L186 236H236L250 270H318L330 240H384L398 262H440L452 232H480V360H0Z', '#D9744F'); const q = rnd(8)
  for (let i = 0; i < 26; i++) { const x = q() * 480, y = 268 + q() * 60; p.line(x, y, x + 14 + q() * 26, y, 'rgba(120,40,30,0.22)', 3) }
})
const rock = (up) => pic(170, 330, (p) => { const g = ['#E98A55', '#9C3F2C'], x = 55; p.rect(x, up ? -10 : 8, 60, 332, 8, g, C.ink, 3); const y0 = up ? 304 : 2; p.rect(x - 7, y0, 74, 24, 8, ['#FFB078', '#C25F3C'], C.ink, 3); for (let y = up ? 20 : 48; y < (up ? 292 : 330); y += 36) p.line(x + 5, y, x + 32, y + 3, 'rgba(90,25,20,0.4)', 4).line(x + 30, y + 17, x + 54, y + 15, 'rgba(90,25,20,0.4)', 4); p.rect(x + 7, up ? 0 : 34, 7, 288, 3, 'rgba(255,255,255,0.22)') })
const ground = pic(640, 40, (p) => { p.rect(80, 6, 482, 40, 0, ['#B5543A', '#6E2A22']).line(80, 7, 562, 7, '#FFB078', 5); const q = rnd(15); for (let i = 0; i < 26; i++) p.oval(88 + q() * 464, 16 + q() * 18, 3 + q() * 7, 2 + q() * 2, 'rgba(60,15,20,0.35)') })
const wind = (up) => pic(120, 90, (p) => { for (const [x, l] of [[22, 40], [60, 62], [98, 44]]) { const a = up ? 78 : 12, s = up ? -1 : 1; p.path(`M${x} ${a}v${s * l}m-9 ${-s * 10}l9 ${s * 12}l9 ${-s * 12}`, null, 'rgba(255,255,255,0.9)', 5) } })
const G = '(gap)'
const Top = (n, x0) => ({ name: `Top ${n}`, from: 'Rock', costume: 'top', x: x0, y: 235, code: `
when green flag clicked
forever
  go to x: ${x0} y: ${n === 1 ? 235 : 215}
  wait until <(mode) = [play]>${n === 2 ? '\n  wait until <<([x position] of [Top 1]) < -5> or <(mode) = [over]>>' : ''}
  repeat until <(mode) = [over]>
    change x by (0 - (pace))
    if <(x position) < -285> then
      change x by 580
      change [gap] by (pick random -80 to 80)
      if <(gap) > 80> then
        set [gap] to 80
      end
      if <(gap) < -60> then
        set [gap] to -60
      end
      set y to ((gap) + 225)
    end
  end
  wait until <(mode) = [ready]>
end` })
const Bottom = (n, x0) => ({ name: `Bottom ${n}`, from: 'Rock', costume: 'bottom', x: x0, y: -215 + (n - 1) * 10, code: `
when green flag clicked
forever
  go to [Top ${n}]
  change y by -450
end` })
const Ground = (n) => ({ name: `Ground ${n}`, from: 'Ground', x: (n - 1) * 480, y: -162, code: `
when green flag clicked
set x to ${(n - 1) * 480}
forever
  if <(mode) = [play]> then
    change x by (0 - (pace))
    if <(x position) < -480> then
      change x by 960
    end
  end
end` })
const go = [['wait', 0.4], ['key', 'space', 0.1], ['until', 'v("mode") === "play"', 2, 'Space should start the flight.']]
const next = `[1, 2].map((n) => s('Top ' + n)).filter((t) => t.x > -174).sort((a, b) => a.x - b.x)[0]`
const bot = `(() => { const c = s('Chip'), t = ${next}; if (v('mode') !== 'play') return []; const y = (t && t.x < 190 ? t.y - 225 : c.y > 60 ? 20 : c.y) - 18 - (v('wind') > 0 ? 14 : 0); window.up = !window.up && c.y + v('fall') * 3 < Math.max(-95, y); return window.up ? ['space'] : [] })()`
const calm = [['set', 'wind', 0]]
export default {
  id: 'L1S29', title: 'Canyon Flyer', idea: 'Random, but fair: every gap is a surprise, yet it is never farther from the last one than Chip can fly.',
  story: 'Chip the bird wants to cross the canyon. The rocks are close, the wind plays tricks, and it all gets faster. How far do you come?', how: 'Space or a click makes Chip flap. Fly through the gaps, take the coins. Space starts again at once.',
  power: [['set [score] to 0', 'a variable is a box with a number in it'], ['change [score] by 1', 'adds to the number in the box'], ['(score)', 'the number that is in the box now']],
  art: { Rock: { costumes: { top: rock(1), bottom: rock(0) } }, Ground: { costumes: { ground } }, Wind: { costumes: { up: wind(1), down: wind(0) } }, Sign: { costumes: Object.fromEntries([['ready', 'Canyon Flyer', 'Space: fly'], ['over', 'Bump!', 'Space: fly again']].map(([n, a, b]) => [n, card(270, n === 'over' ? 156 : 84, (p) => p.text(a, 135, n === 'over' ? 110 : 39, 28, '#FFFFFF').text(b, 135, n === 'over' ? 135 : 64, 15, '#FFE27A'), ['#8E3B4F', '#4A1B3A'], '#FFB078')])) } },
  scenes: { 'Red Canyon': canyon }, backdrops: ['Red Canyon'],
  vars: { mode: 'ready', score: 0, best: 0, fall: 0, pace: 3.5, gap: 10, wind: 0 },
  show: [{ name: 'score', x: 8, y: 8 }, { name: 'best', x: 398, y: 8 }],
  stage: { sounds: ['Lose', 'Low Whoosh'], code: `
when green flag clicked
set [best] to 0
set [score] to 0
set [wind] to 0
set [mode] to [ready]
forever
  wait until <(mode) = [play]>
  wait until <(mode) = [over]>
  start sound [Lose]
  if <(score) > (best)> then
    set [best] to (score)
  end
end

when [space] key pressed
if <(mode) = [over]> then
  set [mode] to [ready]
  wait 0.1 seconds
end
if <(mode) = [ready]> then
  set [score] to 0
  set [gap] to 20
  set [wind] to 0
  set [mode] to [play]
end

when green flag clicked
forever
  set [pace] to (3.5 + ((score) / 12))
  if <(pace) > 6> then
    set [pace] to 6
  end
end

when green flag clicked
forever
  wait (pick random 4 to 7) seconds
  if <(mode) = [play]> then
    start sound [Low Whoosh]
    if <(pick random 1 to 2) = 1> then
      set [wind] to 0.13
    else
      set [wind] to -0.13
    end
    wait 2 seconds
    set [wind] to 0
  end
end` },
  sprites: [
    Bottom(1, 200), Bottom(2, 285), Top(1, 200), Top(2, 285),
    { name: 'Coin', from: 'Gold Coin', costumes: ['coin-1', 'coin-2', 'coin-3', 'coin-4'], x: 60, y: 20, sounds: ['Coin'], code: `
when green flag clicked
forever
  if <(mode) = [ready]> then
    go to x: 60 y: 20
    show
  end
  if <(mode) = [play]> then
    change x by (0 - (pace))
    if <touching [Chip] ?> then
      hide
      change [score] by 1
      start sound [Coin]
    end
    if <(x position) < -245> then
      go to x: 245 y: ((gap) + (pick random -45 to 45))
      wait until <<([x position] of [Top 1]) < 150> and <([x position] of [Top 2]) < 150>>
      show
    end
  end
end

when green flag clicked
forever
  next costume
  wait 0.1 seconds
end` },
    Ground(1), Ground(2),
    { name: 'Wind', from: 'Wind', costume: 'up', x: -40, y: 0, visible: false, code: `
when green flag clicked
forever
  if <(wind) = 0> then
    hide
  else
    if <(wind) > 0> then
      switch costume to [up]
    else
      switch costume to [down]
    end
    set [ghost] effect to (pick random 20 to 60)
    show
  end
end` },
    { name: 'Chip', from: 'Chip', costumes: ['chip-a', 'chip-b'], x: -110, y: 10, size: 74, sounds: ['Low Whoosh', 'Pop', 'Bonk'], code: `
when green flag clicked
forever
  if <(mode) = [ready]> then
    go to x: -110 y: (10 + (([sin] of ((timer) * 200)) * 8))
    point in direction 90
    set [fall] to 0
  end
  if <(mode) = [play]> then
    change [fall] by ((wind) - 0.5)
    change y by (fall)
    point in direction (90 - ((fall) * 4))
    if <<touching [Top 1] ?> or <touching [Top 2] ?>> then
      set [mode] to [over]
    end
    if <<touching [Bottom 1] ?> or <touching [Bottom 2] ?>> then
      set [mode] to [over]
    end
    if <<touching [Ground 1] ?> or <touching [Ground 2] ?>> then
      set [mode] to [over]
    end
    if <(y position) > 165> then
      set y to 165
      set [fall] to 0
    end
  end
  if <<(mode) = [over]> and <(y position) > -140>> then
    change [fall] by -0.6
    change y by (fall)
    turn right 14 degrees
  end
end

when green flag clicked
forever
  wait until <<key [space] pressed?> or <mouse down?>>
  if <(mode) = [play]> then
    set [fall] to 6
    start sound [Pop]
    switch costume to [chip-b]
    wait 0.1 seconds
    switch costume to [chip-a]
  end
  wait until <not <<key [space] pressed?> or <mouse down?>>>
end

when green flag clicked
forever
  wait until <<([x position] of [Top 1]) < -115> or <([x position] of [Top 2]) < -115>>
  if <(mode) = [play]> then
    change [score] by 1
  end
  wait until <<([x position] of [Top 1]) > -115> and <([x position] of [Top 2]) > -115>>
end` },
    { name: 'Medal', from: 'Medal', costumes: ['empty', 'bronze', 'silver', 'gold'], x: 0, y: 54, size: 170, visible: false, code: `
when green flag clicked
forever
  if <(mode) = [over]> then
    switch costume to [empty]
    if <(score) > 4> then
      switch costume to [bronze]
    end
    if <(score) > 14> then
      switch costume to [silver]
    end
    if <(score) > 29> then
      switch costume to [gold]
    end
    go to [front] layer
    show
  else
    hide
  end
end` },
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: 12, code: `
when green flag clicked
forever
  if <(mode) = [play]> then
    hide
  else
    switch costume to (mode)
    go to [front] layer
    go [backward] (1) layers
    show
  end
end` },
  ],
  steps: [
    { title: 'Fall and flap', do: 'The variable fall is the speed up or down. In every tick it gets 0.5 smaller, and y changes by it. Space sets it to 6: up it goes, then slower, then down.', code: 'change [fall] by -0.5\nchange y by (fall)' },
    { title: 'The canyon moves', do: 'Chip stays at x -110. All the rest goes left by pace: rocks, ground and coin. That looks like flying.' },
    { title: 'Rocks in pairs', do: 'Top moves by itself. Bottom goes to Top in each tick and then 450 down. A rock is 330 tall, so 120 stay free.' },
    { title: 'Random, but fair', do: 'A rock leaves on the left and comes back on the right. Gap changes by random -80 to 80. Then the two limits: never above 80, never under -60.', code: 'change [gap] by (pick random -80 to 80)\nif <(gap) > 80> then\n  set [gap] to 80\nend' },
    { title: 'Bump', do: 'Rock or ground: mode becomes over. Everything stops, only Chip still falls and turns.' },
    { title: 'Points and coins', do: 'One point when a rock is behind Chip, only once for each rock. The coin waits near the next gap, sometimes a little too high or too low.' },
    { title: 'Faster', do: 'Pace is 3.5 plus score divided by 12. But not more than 6, or nobody could fly any more.' },
    { title: 'Wind', do: 'Every 4 to 7 seconds a wind blows for 2 seconds. It adds a bit to fall. Show arrows, so that it is a surprise but not a trick.' },
    { title: 'Medal and again', do: 'Keep the best score. 5 points give bronze, 15 silver, 30 gold. Space starts at once, because nobody likes to wait.' },
  ],
  hints: ['Chip flaps like mad while you hold space? Wait until the key is up again.', 'Many points for one rock? After a point wait until the rock has come back on the right.', 'The first gap must be easy. Set gap to 20 at the start.', 'Bottom shakes behind Top? Go to Top and change y in the same loop, with no wait.', 'You always fall on the ground? Chip needs about two flaps in a second.'],
  extra: ['Add a rock that moves up and down slowly.', 'After 20 points night falls: a darker canyon, brighter coins.', 'Let a feather give Chip one free bump.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Chip falls, and a flap lifts it', test: [...go, ['bot', '(window.y0 = s("Chip").y, [])', 0.05], ['wait', 0.4], ['is', 's("Chip").y < window.y0 - 8', 'Without a flap Chip should fall.'], ['bot', '(window.y0 = s("Chip").y, [])', 0.05], ['key', 'space', 0.1], ['wait', 0.2], ['is', 's("Chip").y > window.y0 + 10', 'A flap should lift Chip.'], ['wait', 0.7], ['is', 'v("fall") < 0', 'Then it should fall again.']] },
    { medal: 'bronze', step: 3, text: 'Rocks come in pairs with a gap that Chip fits in', test: [...go, ['bot', bot, 3], ['is', 'v("mode") === "play" && [1, 2].every((n) => { const t = s("Top " + n), b = s("Bottom " + n), g = t.y - b.y - 330; return Math.abs(t.x - b.x) < 9 && g > 85 && g < 160 })', 'Top and bottom should be one above the other, with a gap of about 120.']] },
    { medal: 'gold', step: 4, text: 'The gaps are random and always fair', test: [...go, ['bot', `(() => { window.g = window.g || []; for (const n of [1, 2]) { const t = s('Top ' + n), o = (window.o = window.o || {})[n]; if (o !== undefined && t.x > o + 100) window.g.push(t.y - 225); window.o[n] = t.x } if (v('wind') && Math.random() < 0) return []; return ${bot} })()`, 24, 'window.g && window.g.length > 6'], ['is', 'window.g.length > 6', 'The test robot should pass at least 7 gaps.'], ['is', 'new Set(window.g.map(Math.round)).size > 3 && window.g.every((q, i) => q < 100 && q > -80 && (!i || Math.abs(q - window.g[i - 1]) < 100))', 'Gaps should differ, but stay on the stage and near the last one.']] },
    { medal: 'silver', step: 5, text: 'Rock and ground end the flight', test: [...go, ['until', 'v("mode") === "over"', 4, 'On the ground the flight should end.'], ['wait', 0.6], ['key', 'space', 0.1], ['wait', 0.2], ['is', 'v("mode") === "play"', 'Space should start again.'], ['wait', 0.1], ['put', 'Top 1', -110, 200], ['until', 'v("mode") === "over"', 0.5, 'A rock should end it too.']] },
    { medal: 'silver', step: 6, text: 'One point for a rock, one for a coin', test: [...go, ['put', 'Chip', -110, 20], ['put', 'Coin', -105, 20], ['wait', 0.15], ['is', 'v("score") == 1 && !s("Coin").visible', 'A coin should give 1 point and vanish.'], ['put', 'Coin', -230, 0], ['put', 'Top 1', -30, 245], ['bot', bot, 8, `s("Top 1").x < -150 && s("Top 1").x > -240`], ['is', 'v("score") >= 2 && v("score") <= 3', 'A rock behind Chip should give exactly 1 point.']] },
    { medal: 'silver', step: 7, text: 'It gets faster, but not without end', test: [['wait', 0.3], ['is', 'v("pace") >= 3 && v("pace") <= 4.5', 'It should start slowly.'], ['set', 'score', 12], ['wait', 0.1], ['is', 'v("pace") > 4', 'With 12 points it should be faster.'], ['set', 'score', 300], ['wait', 0.1], ['is', 'v("pace") <= 7', 'With 300 points it should still be possible.']] },
    { medal: 'gold', step: 8, text: 'Wind comes and goes', test: [...go, ['bot', bot, 9, 'v("wind") != 0'], ['is', 'v("wind") != 0 && Math.abs(v("wind")) < 0.4', 'In the first seconds a light wind should come.'], ['wait', 0.1], ['is', 's("Wind").visible', 'You should see the wind.'], ['bot', bot, 3, 'v("wind") == 0'], ['is', 'v("wind") == 0 && v("mode") === "play"', 'After two seconds it should stop.']] },
    { medal: 'gold', step: 9, text: 'Best score, medal and a new start', test: [...go, ['set', 'score', 16], ['until', 'v("mode") === "over"', 5, 'Chip should fall to the ground.'], ['wait', 0.3], ['is', 'v("best") >= 16 && v("best") < 19 && s("Medal").visible && s("Medal").costume === "silver"', '16 points should be the best score and a silver medal.'], ['key', 'space', 0.1], ['wait', 0.2], ['is', 'v("mode") === "play" && v("score") == 0 && !s("Medal").visible', 'A new flight starts at 0.'], ['until', 'v("mode") === "over"', 5, 'falls'], ['wait', 0.2], ['is', 'v("best") >= 16', 'A bad flight must not change the best score.']] },
  ],
  play: [...go, ['bot', bot, 14, 'v("score") > 4 && s("Coin").visible && s("Coin").x > -60 && s("Coin").x < 160'], ['shot'], ['bot', bot, 90, 'v("score") > 30'], ['is', 'v("score") > 30', 'the robot gets gold'], ['until', 'v("mode") === "over"', 4, 'falls'], ['wait', 0.3], ['shot']],
}
void G, calm
