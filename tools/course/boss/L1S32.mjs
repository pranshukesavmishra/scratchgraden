import { C, pic, rnd } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const sea = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 62, 0, ['#FFE3A8', '#FFB88A']).circ(414, 52, 22, ['#FFF7D6', '#FFD36B']); for (const [x, y, k] of [[70, 20, 1], [150, 34, 0.7], [336, 18, 0.9]]) p.oval(x, y, 30 * k, 8 * k, 'rgba(255,255,255,0.7)').circ(x - 8 * k, y - 5 * k, 10 * k, 'rgba(255,255,255,0.7)').circ(x + 8 * k, y - 3 * k, 8 * k, 'rgba(255,255,255,0.7)')
  p.rect(0, 60, 480, 100, 0, ['#4FC8E8', '#2C93CF']).rect(0, 160, 480, 90, 0, ['#2C93CF', '#1C5DA6']).rect(0, 250, 480, 110, 0, ['#1C5DA6', '#0B2458'])
  for (const x of [60, 190, 300, 420]) p.path(`M${x} 60h26l-50 220h-50Z`, 'rgba(255,255,255,0.06)'); p.path('M0 62Q15 56 30 62T60 62T90 62T120 62T150 62T180 62T210 62T240 62T270 62T300 62T330 62T360 62T390 62T420 62T450 62T480 62', null, '#EAFBFF', 4)
  p.path('M0 292Q30 268 44 300T70 360H0Z', '#1A2F66').path('M480 270Q446 262 440 300T404 360H480Z', '#1A2F66').path('M0 344Q80 326 170 346T330 342T480 340V360H0Z', ['#C9A66B', '#7F6440'])
  const q = rnd(6); for (const x of [24, 96, 132, 346, 398, 452]) { const h = 26 + q() * 30, c = q() > 0.5 ? '#2FA66A' : '#E0699E'; p.path(`M${x} 350q-10 ${-h / 2} 0 ${-h}q10 ${h / 2} 0 ${h}M${x + 9} 350q12 ${-h / 3} 6 ${-h * 0.7}q8 ${h / 3} -2 ${h * 0.7}`, c) } for (let i = 0; i < 30; i++) p.circ(q() * 480, 80 + q() * 260, 1 + q() * 2.4, 'rgba(255,255,255,0.22)')
})
const diver = (k, hurt) => pic(84, 56, (p) => {
  p.path(k ? 'M22 32L4 22L8 34Z M22 36L3 42L10 48Z' : 'M22 30L3 30L8 40Z M22 36L6 50L14 52Z', C.orange, C.ink, 2.4); p.rect(26, 11, 28, 13, 6, ['#FFD94A', '#E8A21E'], C.ink, 2.6)
  p.rect(18, 22, 40, 20, 10, ['#8F7BFF', '#5B3FD0'], C.ink, 2.8).path(k ? 'M44 40L38 52' : 'M46 40L52 52', null, C.ink, 7).path(k ? 'M44 40L38 52' : 'M46 40L52 52', null, '#8F7BFF', 3.4)
  p.circ(62, 29, 15, ['#A99BFF', '#6F56E0'], C.ink, 2.8).rect(60, 20, 18, 16, 7, hurt ? '#FFB3BF' : ['#D9F6FF', '#7FD3F2'], C.ink, 2.6); hurt ? p.path('M66 25l6 6m0 -6l-6 6', null, C.ink, 2.4) : p.circ(70, 28, 2.6, C.ink); p.path('M50 14Q60 8 64 16', null, C.ink, 3)
})
const net = pic(480, 26, (p) => { p.line(0, 13, 480, 13, '#FFE27A', 4); for (let x = 12; x < 480; x += 48) p.circ(x, 13, 8, x % 96 === 12 ? C.red : '#FFFFFF', C.ink, 2.2); for (let x = 0; x < 480; x += 12) p.line(x, 14, x + 6, 25, 'rgba(255,226,122,0.5)', 1.5).line(x + 6, 25, x + 12, 14, 'rgba(255,226,122,0.5)', 1.5) })
const bar = (n) => pic(64, 14, (p) => { p.rect(1, 1, 62, 12, 6, '#0B1D44', '#FFFFFF', 1.8); if (n) p.rect(4, 4, 56 * n / 10, 6, 3, n > 5 ? C.mint : n > 2 ? C.gold : C.red) })
const shop = (name, text, price, c) => pic(128, 48, (p) => p.rect(2, 5, 124, 41, 14, C.ink).rect(2, 2, 124, 40, 14, c, C.ink, 2.6).text(name, 64, 19, 15, '#FFFFFF').text(price ? `${price} coins` : text, 64, 35, 12, '#FFF3C4'))
const cost = [6, 15, 30]
const Gem = (n, costume, worth, zone, y1, y2, x) => ({ name: `Gem ${n}`, from: 'Jewel', costume, x, y: (y1 + y2) / 2, size: 55 + zone * 12, sounds: ['Collect'], code: `
when green flag clicked
show
forever
  if <touching [Diver] ?> then
    if <(mode) = [play]> then
      change [bag] by ${worth}
      start sound [Collect]
      hide
      wait (pick random 2 to 4) seconds
      go to x: (pick random -200 to 200) y: (pick random ${y1} to ${y2})
      show
    end
  end
  turn right (([sin] of ((timer) * 200)) * 1.5) degrees
end` })
const Shop = (name, x, letter, level, title) => ({ name, from: name, costume: `${name} 1`, x, y: 78, visible: false, sounds: ['Coin', 'Pop'], code: `
when green flag clicked
forever
  switch costume to ((${level}) + 1)
  if <<(mode) = [play]> and <(at boat) = 1>> then
    show
  else
    hide
  end
end
${[['key', `when [${letter}] key pressed`], ['click', 'when this sprite clicked']].map(([, h]) => `
${h}
if <<(at boat) = 1> and <(${level}) < 3>> then
  if <(coins) < (((${level}) * ((${level}) * 3)) + (((${level}) * 6) + 6))> then
    start sound [Pop]
  else
    change [coins] by (0 - (((${level}) * ((${level}) * 3)) + (((${level}) * 6) + 6)))
    change [${level}] by 1
    start sound [Coin]
  end
end`).slice(0, 1).join('\n')}` })
const go = [['wait', 0.3], ['key', 'space', 0.1], ['until', 'v("mode") === "play"', 2, 'Space should start the game.']]
const bot = `(() => { const d = s('Diver'), sh = s('Shark'), lv = v('level'); if (v('mode') !== 'play') return []; const need = (y) => { let n = 0; for (let q = y; q < 100; q += v('pace')) n += 0.1 + (110 - q) * 0.0024; return n }; if (v('at boat') == 1 && v('coins') >= 6 && v('tank') < 2 && v('coins') >= [6, 15, 30][v('tank')]) return ['t']; if (v('at boat') == 1 && v('tank') >= 1 && v('fins') < 2 && v('coins') >= [6, 15, 30][v('fins')]) return ['f']
 const G = [1, 2, 3, 4, 5].map((n) => s('Gem ' + n)).filter((g, i) => g.visible && [1, 1, 2, 2, 3][i] <= lv).map((g) => ({ g, d: Math.hypot(g.x - d.x, g.y - d.y), w: [0, 1, 3, 8][g.y > 20 ? 1 : g.y > -75 ? 2 : 3] })).sort((a, b) => b.w / (b.d + 60) - a.w / (a.d + 60)), t = G[0]
 let to = { x: d.x * 0.6, y: 112 }; if (t && v('air') - 6 > need(t.g.y) + t.d / v('pace') * (0.1 + (110 - Math.min(d.y, t.g.y)) * 0.0024)) to = t.g; if (v('bag') > 14) to = { x: 0, y: 112 }; if (v('air') > 99 + 49 * v('tank') || v('at boat') != 1 || to.y < 100) {} 
 let dx = to.x - d.x, dy = to.y - d.y; if (to.y > 100) dx = -d.x; if (sh.visible && Math.hypot(sh.x - d.x, (sh.y - d.y) * 1.5) < 115) { dy = d.y >= sh.y ? 99 : -99; dx = (d.x - sh.x) }
 const k = []; if (dx > 4) k.push('right arrow'); if (dx < -4) k.push('left arrow'); if (dy > 4) k.push('up arrow'); if (dy < -4) k.push('down arrow'); return k })()`
export default {
  id: 'L1S32', title: 'Deep Diver', idea: 'Risk and reward: the deep pays more, but it also costs more air. What is in the bag is not yours before you are back.',
  story: 'Your boat floats over three layers of sea. The gems in the deep are worth most. How long do you dare to stay? One gem too many, and everything in your bag is gone.', how: 'Arrow keys dive. Come back to the boat to breathe and to save your bag. At the boat: T buys a bigger tank, F buys faster fins.',
  power: [],
  art: { Diver: { costumes: { 'dive-1': diver(0), 'dive-2': diver(1), hurt: diver(0, 1) } }, Net: { costumes: { net } }, Air: { costumes: Object.fromEntries([...Array(11)].map((_, n) => [`air ${n * 10}`, bar(n)])) }, Tank: { costumes: Object.fromEntries([0, 1, 2, 3].map((n) => [`Tank ${n + 1}`, shop('T  Bigger tank', 'Biggest!', cost[n], ['#FFB74D', '#E07B1E'])])) }, Fins: { costumes: Object.fromEntries([0, 1, 2, 3].map((n) => [`Fins ${n + 1}`, shop('F  Faster fins', 'Fastest!', cost[n], ['#7ED9A0', '#2B9C6A'])])) }, Sign: { costumes: Object.fromEntries([['ready', 'Deep Diver', 'Space: jump in'], ['won', 'Treasure of the deep!', 'Space: dive again'], ['lost', 'No hearts left', 'Space: try again'], ['deeper', 'The net sinks!', 'Deeper water is open']].map(([n, a, b]) => [n, card(290, 84, (p) => p.text(a, 145, 39, 26, n === 'lost' ? '#FF9AA8' : '#FFFFFF').text(b, 145, 64, 15, '#FFE27A'))])) } },
  scenes: { 'Warm Sea': sea }, backdrops: ['Warm Sea'],
  vars: { mode: 'ready', bag: 0, coins: 0, total: 0, target: 10, level: 1, air: 100, tank: 0, fins: 0, pace: 3, hearts: 3, 'at boat': 1, deepest: 20 },
  show: [{ name: 'bag', x: 6, y: 5 }, { name: 'coins', x: 6, y: 31 }, { name: 'total', x: 388, y: 5 }, { name: 'target', x: 388, y: 31 }],
  stage: { sounds: ['Win', 'Lose', 'Magic Spell'], code: `
when green flag clicked
set [mode] to [ready]
set [level] to 1
set [bag] to 0
forever
  if <(mode) = [play]> then
    if <(total) < (target)> then
      if <(hearts) < 1> then
        set [mode] to [lost]
        start sound [Lose]
      end
    else
      if <(level) = 3> then
        set [mode] to [won]
        start sound [Win]
      else
        change [level] by 1
        set [target] to (((level) * 40) - 45)
        start sound [Magic Spell]
        set [mode] to [deeper]
        wait 1.4 seconds
        set [mode] to [play]
      end
    end
  end
end

when [space] key pressed
if <not <<(mode) = [play]> or <(mode) = [deeper]>>> then
  set [level] to 1
  set [target] to 10
  set [total] to 0
  set [coins] to 0
  set [bag] to 0
  set [tank] to 0
  set [fins] to 0
  set [air] to 100
  set [hearts] to 3
  set [mode] to [start]
  wait 0.1 seconds
  set [mode] to [play]
end` },
  sprites: [
    { name: 'Boat', from: 'Boat', x: 0, y: 126, code: `
when green flag clicked
forever
  set y to (126 + (([sin] of ((timer) * 90)) * 3))
end` },
    { name: 'Clown Fish', from: 'Fish', costume: 'fish-a', x: 120, y: 40, size: 32, rot: 'left-right', code: `
when green flag clicked
set rotation style [left-right]
forever
  move 1.2 steps
  if on edge, bounce
end` },
    { name: 'Net', from: 'Net', x: 0, y: 2, code: `
when green flag clicked
set y to 2
forever
  if <(level) = 1> then
    set [deepest] to 20
  else
    if <(level) = 2> then
      set [deepest] to -70
    else
      set [deepest] to -160
    end
  end
  change y by ((((deepest) - 18) - (y position)) / 12)
end` },
    Gem(1, 'blue', 1, 0, 24, 66, -130), Gem(2, 'blue', 1, 0, 24, 66, 70), Gem(3, 'pink', 3, 1, -66, -20, -60), Gem(4, 'pink', 3, 1, -66, -20, 160), Gem(5, 'gold', 8, 2, -156, -110, 20),
    { name: 'Shark', from: 'Shark', costumes: ['shark-a', 'shark-b'], x: -160, y: -120, size: 38, rot: 'left-right', sounds: ['Chomp'], code: `
when green flag clicked
set rotation style [left-right]
point in direction 90
go to x: -160 y: -120
forever
  switch costume to [shark-a]
  move (1.5 + ((level) * 0.6)) steps
  if on edge, bounce
  if <<(level) > 1> and <(distance to [Diver]) < 170>> then
    if <([y position] of [Diver]) > (y position)> then
      change y by 0.7
    else
      change y by -0.7
    end
  end
  if <(y position) > -45> then
    set y to -45
  end
  if <<touching [Diver] ?> and <(mode) = [play]>> then
    switch costume to [shark-b]
    start sound [Chomp]
    set [air] to 0
    wait 1 seconds
  end
end` },
    { name: 'Diver', from: 'Diver', costume: 'dive-1', x: 0, y: 96, size: 78, rot: 'left-right', sounds: ['Collect', 'Lose', 'Glug'], code: `
when green flag clicked
set rotation style [left-right]
point in direction 90
go to x: 0 y: 96
forever
  if <(mode) = [start]> then
    go to x: 0 y: 96
  end
  if <(mode) = [play]> then
    set [pace] to (3 + ((fins) * 0.8))
    if <key [right arrow] pressed?> then
      point in direction 90
      change x by (pace)
    end
    if <key [left arrow] pressed?> then
      point in direction -90
      change x by (0 - (pace))
    end
    if <<key [up arrow] pressed?> and <(y position) < 96>> then
      change y by (pace)
    end
    if <<key [down arrow] pressed?> and <(y position) > (deepest)>> then
      change y by (0 - (pace))
    end
    if <<(y position) > 80> and <(distance to [Boat]) < 75>> then
      set [at boat] to 1
      set [air] to (100 + ((tank) * 50))
      if <(bag) > 0> then
        change [total] by (bag)
        change [coins] by (bag)
        set [bag] to 0
        start sound [Collect]
      end
    else
      set [at boat] to 0
      change [air] by (0 - (0.1 + ((110 - (y position)) * 0.0024)))
    end
    if <(air) < 0.1> then
      set [bag] to 0
      change [hearts] by -1
      switch costume to [hurt]
      start sound [Lose]
      repeat until <(y position) > 95>
        change y by 6
      end
      set x to 0
      set [air] to 100
      switch costume to [dive-1]
    end
  end
end

when green flag clicked
forever
  wait 0.2 seconds
  if <not <(costume number) = 3>> then
    if <(costume number) = 1> then
      switch costume to [dive-2]
    else
      switch costume to [dive-1]
    end
  end
end` },
    { name: 'Air', from: 'Air', costume: 'air 100', x: 0, y: 124, code: `
when green flag clicked
forever
  go to [Diver]
  change y by 27
  switch costume to (([ceiling] of (((air) / (100 + ((tank) * 50))) * 10)) + 1)
end` },
    ...[1, 2, 3].map((n) => ({ name: `Heart ${n}`, from: 'Life', costumes: ['full', 'empty'], x: -44 + n * 22, y: 167, size: 62, code: `
when green flag clicked
forever
  if <(hearts) > ${n - 1}> then
    switch costume to [full]
  else
    switch costume to [empty]
  end
end` })),
    Shop('Tank', -150, 't', 'tank'), Shop('Fins', 150, 'f', 'fins'),
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: 10, code: `
when green flag clicked
forever
  if <<(mode) = [play]> or <(mode) = [start]>> then
    hide
  else
    switch costume to (mode)
    go to [front] layer
    show
  end
end` },
  ],
  steps: [
    { title: 'Swim', do: 'Four arrow keys change x and y by pace. Up stops at the water, down stops at deepest. Later deepest will change.' },
    { title: 'Air', do: 'In every tick some air goes away: 0.1, and more the deeper you are. Test it: how long can you stay at the net, how long at the ground?', code: 'change [air] by (0 - (0.1 + ((110 - (y position)) * 0.0024)))' },
    { title: 'Bag and boat', do: 'A gem goes into the bag. Only at the boat the bag is added to total and coins, and then it is empty. There you also get new air.' },
    { title: 'No air', do: 'Air is 0: the bag is lost, one heart is gone, and Diver floats up. That is the risk. Without it nobody would think about the way back.' },
    { title: 'Three layers', do: 'Blue gems at the top give 1, pink ones 3, the golden one at the ground 8. A gem that was taken comes back at a new place in its layer.' },
    { title: 'Targets', do: 'Is total at the target? Level 2, new target, and the net sinks. Then level 3. The last target wins the game.', code: 'set [target] to (((level) * 40) - 45)' },
    { title: 'The shop', do: 'Total never shrinks, coins do. A tank costs 6, then 15, then 30. Buy only if coins are enough. Pay first, then the tank grows.' },
    { title: 'The shark', do: 'It swims from edge to edge. If you are close, it slowly comes to your height. A bite takes all your air.' },
    { title: 'Fair or not?', do: 'Play it five times. Is the deep worth it? Change the worth of the gems or the cost of the air until you really have to think.' },
  ],
  hints: ['Points count at once? A gem may only change bag, never total.', 'You buy for nothing? Compare coins with the price before you pay.', 'The bag is counted again and again? Set it to 0 right after you added it.', 'The net jumps? Let it go only one part of 12 of its way in each tick.', 'Turn back when half of your air is gone. The way up costs air too.'],
  extra: ['Add a treasure chest on the ground that opens only with a key from layer 1.', 'Let the shark sleep and wake up when you come with a full bag.', 'Save the best time for reaching all three targets.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The deep takes air faster', test: [...go, ['put', 'Diver', -190, 60], ['wait', 0.1], ['bot', '(window.a = v("air"), [])', 0.05], ['wait', 1], ['bot', '(window.b = window.a - v("air"), [])', 0.05], ['put', 'Shark', 200, -60], ['put', 'Diver', -190, -160], ['bot', '(window.a = v("air"), [])', 0.05], ['wait', 1], ['is', 'window.b > 1 && window.a - v("air") > window.b * 1.7', 'Deep down the air should go away much faster than near the top.']] },
    { medal: 'silver', step: 3, text: 'Gems count only back at the boat', test: [...go, ['put', 'Diver', 200, 50], ['put', 'Gem 1', 200, 50], ['wait', 0.3], ['is', 'v("bag") >= 1 && v("total") == 0', 'A gem should go into the bag, not to the total.'], ['put', 'Diver', 0, 94], ['wait', 0.3], ['is', 'v("bag") == 0 && v("total") >= 1 && v("coins") >= 1 && v("air") > 98', 'At the boat the bag becomes points, and the tank is full again.']] },
    { medal: 'silver', step: 4, text: 'No air: the bag and a heart are lost', test: [...go, ['put', 'Diver', -200, 40], ['set', 'bag', 5], ['set', 'air', 0.5], ['until', 'v("hearts") == 2', 2, 'Without air a heart should go.'], ['until', 's("Diver").y > 90', 4, 'Diver should float up.'], ['wait', 0.2], ['is', 'v("bag") == 0 && v("total") == 0 && v("air") > 50', 'The bag is lost, and there is new air.']] },
    { medal: 'silver', step: 6, text: 'Targets let the net sink, the last one wins', test: [...go, ['put', 'Diver', -200, 30], ['key', 'down arrow', 1], ['is', 's("Diver").y > 0', 'At first the net should stop Diver.'], ['set', 'total', 10], ['until', 'v("level") == 2 && v("mode") === "play"', 4, 'With 10 points level 2 should come.'], ['wait', 1], ['is', 's("Net").y < -60 && v("target") > 10', 'The net should sink, and the target should grow.'], ['set', 'total', 300], ['until', 'v("mode") === "won"', 6, 'After the third target you should win.']] },
    { medal: 'gold', step: 7, text: 'The shop takes coins and makes the tank bigger', test: [...go, ['set', 'coins', 5], ['key', 't', 0.1], ['wait', 0.2], ['is', 'v("tank") == 0 && v("coins") == 5', '5 coins are not enough.'], ['set', 'coins', 22], ['key', 't', 0.1], ['wait', 0.2], ['is', 'v("tank") == 1 && v("coins") == 16 && v("air") > 140', 'The first tank costs 6 and holds 150.'], ['key', 't', 0.1], ['wait', 0.2], ['is', 'v("tank") == 2 && v("coins") == 1', 'The second one costs 15.'], ['put', 'Diver', -200, 40], ['set', 'coins', 50], ['wait', 0.1], ['key', 'f', 0.1], ['wait', 0.1], ['is', 'v("coins") == 50 && v("fins") == 0', 'Far from the boat the shop is closed.']] },
    { medal: 'gold', step: 8, text: 'The shark bites', test: [...go, ['set', 'level', 3], ['set', 'target', 999], ['wait', 0.5], ['set', 'bag', 4], ['put', 'Diver', 100, -120], ['put', 'Shark', 70, -120], ['until', 'v("hearts") == 2', 3, 'A bite should cost a heart.'], ['is', 'v("bag") == 0', 'And the bag.']] },
    { medal: 'gold', step: 9, text: 'The whole game can be won', test: [...go, ['bot', bot, 150, 'v("mode") === "won" || v("mode") === "lost"'], ['is', 'v("level") >= 2', 'The test robot should reach deeper water.']] },
  ],
  play: [...go, ['bot', bot, 60, 'v("level") == 2 && v("bag") > 2'], ['shot'], ['bot', bot, 100, 'v("level") == 3 && s("Diver").y < -80'], ['shot'], ['bot', bot, 150, 'v("mode") === "won" || v("mode") === "lost"'], ['is', 'v("mode") === "won"', 'the robot wins'], ['wait', 0.2], ['shot'], ['key', 'space', 0.1], ['wait', 0.4], ['is', 'v("mode") === "play" && v("total") == 0 && v("level") == 1', 'plays again']],
}
