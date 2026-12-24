import { C, lite, dark, pic } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
import { backdrops, more } from '../../art/scenes.mjs'
/* ---- pictures: nine foods, drawn once and used everywhere ---- */
const I = C.ink
const put = (p, q, x, y, k) => { p.defs += q.defs; p.group(`translate(${x} ${y}) scale(${k})`, () => p.raw(q.body)) }
const glass = (p, c) => p.path('M11 9H29L26.500 36H13.500Z', ['#FFFFFF', '#D9E6FF'], I, 2.4).path('M12.700 16H27.300L25.200 33.500H14.800Z', [lite(c, 0.25), c])
const FOOD = {
  egg: (p) => p.path('M5 22Q4 9 17 9Q24 3 31 11Q39 16 35 25Q34 35 22 33Q8 37 5 22Z', ['#FFFFFF', '#E9E4F8'], I, 2.4).circ(20, 20, 7.500, ['#FFE27A', C.gold, 'r'], '#D98E10', 1.6),
  pancakes: (p) => { for (const y of [28, 22, 16]) p.oval(20, y, 16, 6.500, ['#F6C27A', '#C97F35'], I, 2.2); p.path('M8 15q5 4 8 2q3 5 7 1q5 3 9-3q-12-6-24 0Z', '#8A4A1E').rect(16, 9, 8, 6, 1.500, '#FFF1A8', I, 1.8) },
  soup: (p) => p.path('M13 8q-3-3 0-6M20 8q-3-3 0-6M27 8q-3-3 0-6', null, '#FFFFFF', 2.4).path('M4 17H36Q35 34 20 34Q5 34 4 17Z', [lite(C.sky, 0.3), C.sky], I, 2.4).oval(20, 17, 16, 5, ['#FF9A5E', '#E0522F'], I, 2.2).circ(15, 16.500, 1.800, '#FFE27A').circ(24, 17.500, 1.800, '#5BD07B'),
  bread: (p) => p.path('M7 15Q3 6 13 6H28Q37 6 33 15V32Q33 35 30 35H10Q7 35 7 32Z', ['#D9924A', '#A8622A'], I, 2.4).path('M11 15Q9 10 14 10H27Q31 10 29 15V31H11Z', '#FFE3B0').circ(17, 18, 1.500, '#E0B473').circ(23, 25, 1.500, '#E0B473'),
  salad: (p) => p.circ(12, 14, 7, ['#7BE08F', '#2F9E58'], I, 2).circ(27, 13, 7, ['#7BE08F', '#2F9E58'], I, 2).circ(20, 11, 7, ['#A5F0A8', '#45B85E'], I, 2).circ(15, 16, 3.500, C.red, I, 1.6).path('M4 18H36Q35 35 20 35Q5 35 4 18Z', [lite(C.pink, 0.35), C.pink], I, 2.4),
  berry: (p) => p.path('M20 37Q3 26 7 14Q12 7 20 11Q28 7 33 14Q37 26 20 37Z', ['#FF8095', '#E0304A'], I, 2.4).path('M20 12L10 9L16 6L20 2L24 6L30 9Z', ['#6BDC84', '#2F9E58'], I, 1.8).path('M14 19v3M20 22v3M26 19v3M17 28v3M23 28v3', null, '#FFE3A0', 2),
  milk: (p) => glass(p, '#F1EEFF'), juice: (p) => { p.path('M24 14L30 2', null, C.pink, 3.500); glass(p, C.orange) },
  cocoa: (p) => p.path('M28 14q9-1 8 8q-1 7-10 6', null, I, 6).path('M28 14q9-1 8 8q-1 7-10 6', null, '#FFFFFF', 2.4).path('M6 11H30L28 33Q27 36 23 36H13Q9 36 8 33Z', ['#FFFFFF', '#D8CCFF'], I, 2.4).oval(18, 12, 11, 3.500, '#7C4A2A', I, 2),
}
const NAMES = Object.keys(FOOD), DISH = NAMES.slice(0, 3), SIDE = NAMES.slice(3, 6), DRINK = NAMES.slice(6)
const food = (p, n, x, y, k = 1) => p.group(`translate(${x - 20 * k} ${y - 20 * k}) scale(${k})`, () => FOOD[n](p))
const plain = (n) => pic(40, 40, (p) => FOOD[n](p)), none = pic(40, 40, () => {})
const box = (n, c) => pic(48, 48, (p) => { p.rect(2, 4, 44, 42, 11, dark(c, 0.5)).rect(2, 2, 44, 41, 11, [lite(c, 0.55), lite(c, 0.15)], I, 2.4); food(p, n, 24, 22, 0.92) })
const pan = (inside) => pic(66, 78, (p) => { p.rect(2, 4, 62, 72, 12, 'rgba(10,4,30,0.4)').rect(2, 2, 62, 70, 12, ['#6B6494', '#3B3560'], I, 2.6).circ(33, 34, 27, '#2A2350').circ(33, 34, 27, undefined, inside ? 'rgba(255,138,61,0.95)' : 'rgba(255,255,255,0.18)', 3).path('M33 52V70', null, I, 11).path('M33 54V69', null, '#8A5A34', 6).circ(33, 34, 21, ['#4B4470', '#1F1840'], I, 2.6); inside?.(p) })
const pans = (n) => ({ costumes: { empty: pan(), cooking: pan((p) => { p.raw('<g opacity="0.55">'); food(p, n, 33, 34, 0.7); p.raw('</g>') }), ready: pan((p) => { p.circ(33, 34, 21, ['rgba(255,240,170,0.9)', 'rgba(255,200,60,0)', 'glow']); food(p, n, 33, 33, 0.95); p.circ(54, 13, 9, [lite(C.mint, 0.3), C.mint], I, 2).path('M50 13l3 3l5-6', null, '#FFFFFF', 2.6) }), burnt: pan((p) => p.circ(33, 35, 14, '#120C24').path('M24 22q-6-6 0-12M34 20q-6-7 0-14M43 22q-6-6 0-12', null, '#9A93B8', 4).path('M27 32l4 4M31 32l-4 4M36 32l4 4M40 32l-4 4', null, '#FF8FA0', 2.2)) } })
const bubble = (d, s, k) => pic(116, 56, (p) => { p.path('M50 42L58 55L66 42Z', '#FFFFFF', I, 2.6).rect(2, 2, 112, 42, 16, ['#FFFFFF', '#EFE9FF'], I, 2.6); p.path('M50 43h16L58 53Z', '#EFE9FF'); [d, s, k].forEach((n, i) => food(p, n, 24 + i * 34, 23, 0.74)) }, 58, 28)
const guest = (q, k, dy = 0) => pic(92, 84, (p) => put(p, q, 46 - q.w * k / 2, 84 - q.h * k + dy, k))
const text = (s, c, size, w) => pic(w, size + 14, (p) => p.text(s, w / 2, size * 0.76 + 7, size, [lite(c, 0.55), c], { stroke: I, sw: 3.5 }))
const card = (title, c, l1, l2, more) => pic(360, 170, (p) => { p.rect(2, 6, 356, 162, 24, 'rgba(10,4,30,0.5)').rect(2, 2, 356, 160, 24, ['#3A2C72', '#241A4E'], '#9C86FF', 3).text(title, 180, 48, 38, [lite(c, 0.55), c], { stroke: I, sw: 4 }); if (l1) p.text(l1, 180, 128, 18, '#FFFFFF'); if (l2) p.text(l2, 180, 150, 18, '#CFC2FF'); more?.(p) })
const step3 = (p) => { p.group('translate(42 60) scale(0.62)', () => { p.rect(0, 0, 62, 70, 12, ['#6B6494', '#3B3560'], I, 2.6).circ(31, 32, 21, ['#4B4470', '#1F1840'], I, 2.6); food(p, 'egg', 31, 32, 0.9) }); for (const x of [102, 218]) p.path(`M${x} 82h22m-8-8l9 8l-9 8`, null, C.gold, 5); p.oval(172, 90, 36, 13, ['#FFFFFF', '#CFC2FF'], I, 2.6); food(p, 'bread', 156, 78, 0.6); food(p, 'egg', 173, 82, 0.62); food(p, 'milk', 190, 77, 0.62); put(p, more['River Friends'].costumes.fox, 256, 58, 0.8) }
const kitchen = pic(480, 360, (p) => { put(p, backdrops['Chef Kitchen'][1], 0, 0, 1); p.rect(0, 248, 480, 112, 0, ['#6A57C4', '#3F2F8E']); for (const [x, w] of [[4, 214], [224, 110], [340, 136]]) p.rect(x, 256, w, 100, 14, 'rgba(20,8,50,0.32)', 'rgba(255,255,255,0.16)', 2) })
const art = {
  Guest: { costumes: { fox: guest(more['River Friends'].costumes.fox, 1.35), slime: guest(cast.Slime.costumes['slime-a'], 1.3), hen: guest(more['River Friends'].costumes.hen, 1.35), chip: guest(cast.Chip.costumes['chip-b'], 1.35), critter: guest(cast.Critter.costumes['tank-1'], 1.8), golem: guest(cast.Golem.costumes['golem-calm'], 0.56) } },
  Order: { costumes: Object.fromEntries(DISH.flatMap((d) => SIDE.flatMap((s) => DRINK.map((k) => [`${d} ${s} ${k}`, bubble(d, s, k)])))) },
  ...Object.fromEntries(DISH.map((n) => ['Pan ' + n, pans(n)])),
  ...Object.fromEntries([...SIDE, ...DRINK].map((n, i) => ['Box ' + n, { costumes: { box: box(n, i < 3 ? C.gold : C.sky) } }])),
  Plate: { costumes: { plate: pic(104, 76, (p) => p.oval(52, 44, 49, 29, 'rgba(10,4,30,0.45)').oval(52, 39, 49, 29, ['#FFFFFF', '#D5CCF5'], I, 2.8).oval(52, 38, 37, 20, ['#F3EFFF', '#FFFFFF'], '#CFC2FF', 2)) } },
  Dish: { costumes: { none, ...Object.fromEntries(DISH.map((n) => [n, plain(n)])) } }, Side: { costumes: { none, ...Object.fromEntries(SIDE.map((n) => [n, plain(n)])) } }, Drink: { costumes: { none, ...Object.fromEntries(DRINK.map((n) => [n, plain(n)])) } },
  Bar: { costumes: { bar: pic(480, 46, (p) => { p.rect(0, 0, 480, 44, 0, ['#3A2C72', '#241A4E']).rect(0, 41, 480, 4, 0, C.pink); for (const [x, w] of [[6, 100], [112, 100], [218, 164], [388, 86]]) p.rect(x, 6, w, 30, 13, 'rgba(255,255,255,0.10)'); p.oval(23, 21, 10, 10, ['#FFE27A', '#F5A81C'], '#9A5B00', 2.2); p.line(125, 11, 125, 32, '#FFFFFF', 3).path('M127 12L143 17L127 22Z', C.pink, I, 1.8); p.circ(235, 21, 10, '#FFFFFF', I, 2.2).path('M235 21V15M235 21H239.500', null, I, 2.4); p.text('Day', 415, 28, 20, '#FFFFFF') }) } },
  Card: { costumes: { title: card('Kitchen Rush', C.gold, 'Cook, fill the plate, click the guest.', 'Wrong food costs coins. Pans can burn!', step3), done: card('Target reached!', C.mint, 'Tomorrow more guests are in a hurry.', null, (p) => put(p, more['River Friends'].costumes.hen, 152, 54, 1)), lost: card('Not enough coins', C.sky, 'Try this day again. You can do it!', null, (p) => put(p, cast.Slime.costumes['slime-flat'], 148, 52, 1)), won: card('Master chef!', C.pink, 'Three days, and every guest is full.', null) } },
  Smile: { costumes: { happy: pic(40, 38, (p) => p.path('M20 34C4 24 3 10 12 7Q18 6 20 12Q22 6 28 7C37 10 36 24 20 34Z', [lite(C.red, 0.3), C.red], I, 2.6)), wrong: pic(40, 38, (p) => p.circ(20, 19, 15, ['#FF9AA8', C.red], I, 2.6).path('M14 13l12 12M26 13l-12 12', null, '#FFFFFF', 4.500)) } },
}
/* ---- code that comes in several copies ---- */
const OPEN = '<(state) = [open]>', loop = (body) => `when green flag clicked\nforever\n${body}\nend`, only = (test) => loop(`  if ${test} then\n    show\n  else\n    hide\n  end`)
const pop = 'set size to 114 %\nwait 0.08 seconds\nset size to 100 %'
const stove = (n, i, speed) => ({ name: ['Egg Pan', 'Pancake Pan', 'Soup Pan'][i], from: 'Pan ' + n, x: -199 + 68 * i, y: -117, vars: { heat: 0, 'cook speed': speed }, sounds: ['Shaker', 'Bell Cymbal', 'Rip', 'Tap Snare'], code: `
when this sprite clicked
if ${OPEN} then
  if <(heat) = 0> then
    set [heat] to 1
    start sound [Shaker]
  else
    if <(heat) > 199> then
      set [heat] to 0
      change [coins] by -2
      start sound [Rip]
    else
      if <<(heat) > 99> and <(dish) = 0>> then
        set [heat] to 0
        set [dish] to ${i + 1}
        start sound [Tap Snare]
      end
    end
  end
end

when green flag clicked
set [heat] to 0
forever
  if ${OPEN} then
    if <<(heat) > 0> and <(heat) < 100>> then
      change [heat] by (cook speed)
      if <(heat) > 99> then
        set [heat] to 100
        start sound [Bell Cymbal]
      end
    else
      if <<(heat) > 99> and <(heat) < 200>> then
        change [heat] by 1.4
        if <(heat) > 199> then
          start sound [Rip]
        end
      end
    end
  else
    set [heat] to 0
  end
  wait 0.1 seconds
end

when green flag clicked
forever
  if <(heat) = 0> then
    switch costume to [empty]
  else
    if <(heat) < 100> then
      switch costume to [cooking]
    else
      if <(heat) < 200> then
        switch costume to [ready]
      else
        switch costume to [burnt]
      end
    end
  end
end` })
const heatBar = (n, i) => ({ name: 'Heat ' + (i + 1), from: 'Meter', costume: 'm0', x: -199 + 68 * i, y: -165, size: 54, visible: false, code: `
when green flag clicked
forever
  if <<([heat] of [${n}]) > 0> and <([heat] of [${n}]) < 200>> then
    if <([heat] of [${n}]) < 100> then
      switch costume to ((round (([heat] of [${n}]) / 5)) + 1)
    else
      switch costume to ((round ((200 - ([heat] of [${n}])) / 5)) + 1)
    end
    show
  else
    hide
  end
end` })
const shelf = (n, i) => ({ name: n[0].toUpperCase() + n.slice(1), from: 'Box ' + n, x: 126 + 45 * (i % 3), y: i < 3 ? -104 : -154, size: 90, sounds: ['Pop'], code: `
when this sprite clicked
if <${OPEN} and <(${i < 3 ? 'side' : 'drink'}) = 0>> then
  set [${i < 3 ? 'side' : 'drink'}] to ${(i % 3) + 1}
  start sound [Pop]
  set size to 104 %
  wait 0.08 seconds
  set size to 90 %
end` })
const X = [-150, 0, 150]
const person = (k) => ({ name: 'Guest ' + k, from: 'Guest', x: X[k - 1], y: 1, costume: ['fox', 'slime', 'hen'][k - 1], rot: "don't rotate", vars: { patience: 0, order: 1, 'want dish': 1, 'want side': 1, 'want drink': 1, mood: 'waiting' }, sounds: ['Coin', 'Doorbell', 'Buzz Whir', 'Low Boing'], code: `
when green flag clicked
forever
  set [patience] to 0
  hide
  wait until ${OPEN}
  wait (pick random ${[0.5, 2, 5][k - 1]} to ${[2, 5, 9][k - 1]}) seconds
  if ${OPEN} then
    switch costume to (pick random 1 to 6)
    set [want dish] to (pick random 1 to 3)
    set [want side] to (pick random 1 to 3)
    set [want drink] to (pick random 1 to 3)
    set [order] to (((((want dish) * 9) + ((want side) * 3)) + (want drink)) - 12)
    set [mood] to [waiting]
    set [ghost] effect to 100
    show
    repeat 10
      change [ghost] effect by -10
    end
    set [patience] to 100
    repeat until <<(patience) < 1> or <<(mood) = [happy]> or <not ${OPEN}>>>
      change [patience] by (0 - (hurry))
      wait 0.1 seconds
    end
    if <(patience) < 1> then
      change [coins] by -5
      start sound [Low Boing]
    end
    set [patience] to 0
    repeat 10
      change [ghost] effect by 10
    end
  end
end

when this sprite clicked
if <${OPEN} and <(patience) > 0>> then
  if <<(dish) = (want dish)> and <<(side) = (want side)> and <(drink) = (want drink)>>> then
    change [coins] by (10 + (round ((patience) / 10)))
    set [mood] to [happy]
    start sound [Coin]
  else
    if <(((dish) + (side)) + (drink)) > 0> then
      change [coins] by -3
      change [patience] by -15
      start sound [Buzz Whir]
      set [mood] to [wrong]
    end
  end
  set [dish] to 0
  set [side] to 0
  set [drink] to 0
end` })
const order = (k) => ({ name: 'Order ' + k, from: 'Order', x: X[k - 1], y: 76, visible: false, give: `
when green flag clicked
forever
  switch costume to ([order] of [Guest ${k}])
  if <([patience] of [Guest ${k}]) > 0> then
    show
  else
    hide
  end
end` })
const smile = (k) => ({ name: 'Smile ' + k, from: 'Smile', x: X[k - 1], y: 60, visible: false, code: `
when green flag clicked
forever
  hide
  wait until <not <([mood] of [Guest ${k}]) = [waiting]>>
  go to x: ${X[k - 1] + 44} y: 34
  switch costume to ([mood] of [Guest ${k}])
  show
  repeat 14
    change y by 4
  end
  hide
  wait until <([mood] of [Guest ${k}]) = [waiting]>
end` })
const calm = (k) => ({ name: 'Patience ' + k, from: 'Meter', costume: 'm20', x: X[k - 1], y: -56, size: 88, visible: false, code: `
when green flag clicked
forever
  if <([patience] of [Guest ${k}]) > 0> then
    switch costume to ((round (([patience] of [Guest ${k}]) / 5)) + 1)
    show
  else
    hide
  end
end` })
const digit = (name, value, n, x) => ({ name: `${name} ${n}`, from: 'Glyph', costumes: [...'0123456789'], x, y: 158, size: 60, give: `
when green flag clicked
forever
  if <(letter ${n} of (${value})) = []> then
    hide
  else
    switch costume to (letter ${n} of (${value}))
    show
  end
end` })
const onPlate = (name, x, y) => ({ name, from: name, costume: 'none', x, y, size: 105, give: `when green flag clicked\nforever\n  switch costume to ((${name.toLowerCase()}) + 1)\nend` })
/* ---- a test robot: one click about every half second, the most hurried guest first ---- */
const PLAY = `(() => { window.n = (window.n ?? 0) + 1; if (window.n % 14) return { keys: [], mouse: [0, 170, false] }
  const hit = (n) => ({ keys: [], mouse: [s(n).x, s(n).y, true] }), pans = ['Egg Pan', 'Pancake Pan', 'Soup Pan'], heat = (i) => s(pans[i]).v('heat')
  const g = [1, 2, 3].map((k) => ({ n: 'Guest ' + k, p: s('Guest ' + k).v('patience'), d: s('Guest ' + k).v('want dish'), s: s('Guest ' + k).v('want side'), k: s('Guest ' + k).v('want drink') })).filter((x) => x.p > 0).sort((a, b) => a.p - b.p)
  for (let i = 0; i < 3; i++) if (heat(i) >= 200) return hit(pans[i])
  const fits = g.filter((x) => (!v('dish') || v('dish') === x.d) && (!v('side') || v('side') === x.s) && (!v('drink') || v('drink') === x.k))
  if (v('dish') && v('side') && v('drink')) return hit((fits[0] ?? g[0] ?? { n: 'Plate' }).n)
  for (const x of g) if (heat(x.d - 1) === 0 && v('dish') !== x.d) return hit(pans[x.d - 1])
  if (!fits.length) return g.length ? hit('Plate') : { keys: [], mouse: [0, 170, false] }
  const a = fits.find((x) => v('dish') || heat(x.d - 1) >= 100); if (!a) return { keys: [], mouse: [0, 170, false] }
  if (!v('dish')) return hit(pans[a.d - 1]); if (!v('side')) return hit(['Bread', 'Salad', 'Berry'][a.s - 1]); return hit(['Milk', 'Juice', 'Cocoa'][a.k - 1]) })()`
const GO = [['wait', 0.4], ['click', 'Go'], ['until', 'v("state") === "open"', 3, 'The Go button should open the kitchen.'], ['wait', 0.2]]

export default {
  id: 'L1S44', title: 'Kitchen Rush', idea: 'Many countdowns run at the same time, and each sprite keeps its own.',
  story: 'Your little kitchen opens for three days. Guests wait at the counter, pans are on the stove, and the day is short. Bring the right meal in time and earn big tips.', how: 'Everything works with the mouse. Click a pan to cook, click it again when it is ready. Click a box for a side dish and a drink. Click the guest to serve. Click the plate to empty it.',
  power: [['<<> and <>>', 'true only when both sides are true'], ['<<> or <>>', 'true when at least one side is true'], ['(letter 1 of (coins))', 'takes one sign out of a number or a word']],
  art, scenes: { 'Rush Kitchen': kitchen }, backdrops: ['Rush Kitchen'],
  vars: { state: 'title', day: 1, clock: 60, coins: 0, target: 70, savings: 0, dish: 0, side: 0, drink: 0, hurry: 0.4 },
  stage: { sounds: ['Win', 'Lose', 'Tada'], give: `
when green flag clicked
set [state] to [title]
set [day] to 1
set [coins] to 0
set [savings] to 0
set [clock] to 60
set [target] to 70
set [dish] to 0
set [side] to 0
set [drink] to 0`, code: `
when green flag clicked
forever
  wait until ${OPEN}
  set [coins] to 0
  set [clock] to 60
  set [target] to (40 + ((day) * 30))
  set [hurry] to (0.25 + ((day) * 0.12))
  repeat until <(clock) < 1>
    wait 1 seconds
    change [clock] by -1
  end
  if <(coins) < (target)> then
    set [state] to [lost]
    start sound [Lose]
  else
    change [savings] by (coins)
    if <(day) = 3> then
      set [state] to [won]
      start sound [Tada]
    else
      set [state] to [done]
      start sound [Win]
    end
  end
end

when green flag clicked
forever
  if <(coins) < 0> then
    set [coins] to 0
  end
end` },
  sprites: [
    person(1), person(2), person(3), order(1), order(2), order(3), calm(1), calm(2), calm(3), smile(1), smile(2), smile(3),
    stove('egg', 0, 4), stove('pancakes', 1, 2.5), stove('soup', 2, 1.7), heatBar('Egg Pan', 0), heatBar('Pancake Pan', 1), heatBar('Soup Pan', 2),
    ...[...SIDE, ...DRINK].map(shelf),
    { name: 'Plate', from: 'Plate', x: 39, y: -128, sounds: ['Low Whoosh'], code: `
when this sprite clicked
if <(((dish) + (side)) + (drink)) > 0> then
  set [dish] to 0
  set [side] to 0
  set [drink] to 0
  start sound [Low Whoosh]
end` },
    onPlate('Side', 15, -114), onPlate('Drink', 63, -112), onPlate('Dish', 39, -124),
    { name: 'Bar', from: 'Bar', x: 0, y: 157 },
    ...[1, 2, 3].map((n) => digit('Coins', 'coins', n, -209 + 14 * n)), ...[1, 2, 3].map((n) => digit('Target', 'target', n, -101 + 14 * n)), digit('Day', 'day', 1, 208),
    { name: 'Clock Bar', from: 'Meter', costume: 'm20', x: 77, y: 160, size: 112, give: 'when green flag clicked\nforever\n  switch costume to ((round ((clock) / 3)) + 1)\nend' },
    { name: 'Shade', from: 'Shade', costumes: ['shade'], x: 0, y: -46, give: only(`<not ${OPEN}>`) },
    { name: 'Card', from: 'Card', x: 0, y: 26, give: `
when green flag clicked
forever
  if ${OPEN} then
    hide
  else
    switch costume to (state)
    show
  end
end` },
    { name: 'Medal', from: 'Medal', x: 0, y: 21, size: 140, visible: false, code: `
when green flag clicked
forever
  if <(state) = [won]> then
    switch costume to [bronze]
    if <(savings) > 380> then
      switch costume to [silver]
    end
    if <(savings) > 460> then
      switch costume to [gold]
    end
    show
  else
    hide
  end
end` },
    { name: 'Go', from: 'Tag', costumes: ['start', 'next', 'restart'], x: 0, y: -88, size: 120, give: `
when green flag clicked
forever
  if ${OPEN} then
    hide
  else
    switch costume to [restart]
    if <(state) = [title]> then
      switch costume to [start]
    end
    if <(state) = [done]> then
      switch costume to [next]
    end
    show
  end
end

when this sprite clicked
if <(state) = [done]> then
  change [day] by 1
end
if <(state) = [won]> then
  set [day] to 1
  set [savings] to 0
end
set [dish] to 0
set [side] to 0
set [drink] to 0
set [state] to [open]` },
  ],
  steps: [
    { title: 'Fill the plate', do: 'Three numbers say what is on the plate: dish, side and drink. 0 means empty. Each box puts its number on the plate, but only when that place is still 0. Start with Bread and Milk.', code: 'if <(side) = 0> then\n  set [side] to 1\nend' },
    { title: 'Empty the plate', do: 'A wrong click must not ruin the day. When the plate is clicked, set all three numbers back to 0.' },
    { title: 'A pan with its own clock', do: 'Every pan has its own variable heat. 0 is empty, up to 100 it cooks, up to 200 it is ready, from 200 it is burnt. Let heat grow every 0.1 seconds.', code: 'if <<(heat) > 0> and <(heat) < 100>> then\n  change [heat] by (cook speed)\nend' },
    { title: 'Click the pan', do: 'One click, four cases: start an empty pan, wait while it cooks, take the ready food when dish is 0, clean a burnt pan for 2 coins. Then show heat with costumes and with the small bar.' },
    { title: 'Copy the pan', do: 'Copy the scripts to the other two pans. Only the number of the dish changes. Cook speed is 4, 2.5 and 1.7, so the soup needs planning.' },
    { title: 'Guests with wishes', do: 'After a random wait a guest fades in and picks three random numbers from 1 to 3. The bubble has 27 pictures. This sum finds the right one.', code: 'set [order] to (((((want dish) * 9) + ((want side) * 3)) + (want drink)) - 12)' },
    { title: 'Patience', do: 'Each guest counts patience down from 100 by hurry every 0.1 seconds. At 0 the guest leaves and you lose 5 coins. The bar on the counter shows it.' },
    { title: 'Serve', do: 'When a guest is clicked, compare all three wishes with the plate. Right: 10 coins and a tip of patience divided by 10. Wrong: minus 3 coins and less patience. Empty the plate.', code: 'change [coins] by (10 + (round ((patience) / 10)))' },
    { title: 'One clock for the day', do: 'On the stage count 60 seconds. Then compare coins with target and set state to done, lost or won. Every day has a higher target and more hurry.', code: 'set [target] to (40 + ((day) * 30))' },
    { title: 'Medal', do: 'Add the coins of each day to savings. After day 3 the medal shows how good the three days were.' },
  ],
  hints: ['Does the pan cook although the kitchen is closed? Every countdown should first ask if state is open.', 'Is a pan ready and burnt in the same moment? Look at the order of your tests: first below 100, then below 200, then the rest.', 'Do all guests want the same? The variables patience, order and want must be made for this sprite only.', 'Too hard? Start the soup before anybody asks for it. Good cooks plan ahead.', 'To test day 3, set day to 3 by hand and click the button.'],
  extra: ['Add a fourth pan and a fourth dish. Which numbers must change in the sum for the bubble?', 'Sell something between the days: a faster stove or music that keeps guests calm.', 'Let a famous guest come once a day who pays three times as much but waits half as long.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Boxes fill the plate, and a click empties it', test: [...GO, ['click', 'Salad'], ['click', 'Juice'], ['wait', 0.2], ['is', 'v("side") === 2 && v("drink") === 2', 'Salad should set side to 2 and Juice should set drink to 2.'], ['click', 'Bread'], ['wait', 0.2], ['is', 'v("side") === 2', 'A full place on the plate should not change.'], ['click', 'Plate'], ['wait', 0.2], ['is', 'v("side") === 0 && v("drink") === 0', 'A click on the plate should empty it.']] },
    { medal: 'bronze', step: 4, text: 'The egg cooks, gets ready and can burn', test: [...GO, ['click', 'Egg Pan'], ['until', 'v("heat", "Egg Pan") > 20', 5, 'After a click, heat should grow.'], ['is', 'v("dish") === 0', 'Food that is not ready must stay in the pan.'], ['until', 'v("heat", "Egg Pan") >= 100', 12, 'The egg should get ready at heat 100.'], ['click', 'Egg Pan'], ['wait', 0.2], ['is', 'v("dish") === 1 && v("heat", "Egg Pan") === 0', 'A click on the ready egg should put it on the plate.'], ['click', 'Egg Pan'], ['until', 'v("heat", "Egg Pan") >= 200', 30, 'Food that stays too long should burn at heat 200.']] },
    { medal: 'silver', step: 5, text: 'Three pans run on their own clocks', test: [...GO, ['click', 'Egg Pan'], ['wait', 1], ['click', 'Soup Pan'], ['click', 'Pancake Pan'], ['wait', 1], ['is', 'new Set(["Egg Pan", "Pancake Pan", "Soup Pan"].map((n) => Math.round(v("heat", n)))).size === 3 && v("heat", "Soup Pan") > 0', 'Each pan should have its own heat and its own speed.']] },
    { medal: 'silver', step: 7, text: 'Guests order at random and lose patience', test: [...GO, ['until', 's("Guest 1").visible && v("patience", "Guest 1") > 0', 12, 'Guest 1 should come in and get patience.'], ['is', '[1, 2, 3].includes(v("want dish", "Guest 1")) && [1, 2, 3].includes(v("want side", "Guest 1")) && [1, 2, 3].includes(v("want drink", "Guest 1"))', 'The three wishes should be numbers from 1 to 3.'], ['is', 'v("order", "Guest 1") === v("want dish", "Guest 1") * 9 + v("want side", "Guest 1") * 3 + v("want drink", "Guest 1") - 12', 'The bubble does not show the right meal.'], ['is', '(window.p = v("patience", "Guest 1")) > 0', 'Patience is gone too fast.'], ['wait', 2], ['is', 'v("patience", "Guest 1") < window.p', 'Patience should go down.']] },
    { medal: 'silver', step: 8, text: 'The right meal earns 10 coins and a tip', test: [...GO, ['until', 'v("patience", "Guest 1") > 0', 12, 'Guest 1 should come in.'], ['is', '(window.w = ["want dish", "want side", "want drink"].map((n) => v(n, "Guest 1"))).length === 3', 'Wishes are missing.'], ['set', 'dish', 1], ['set', 'side', 1], ['set', 'drink', 1], ['set', 'want dish', 1, 'Guest 1'], ['set', 'want side', 1, 'Guest 1'], ['set', 'want drink', 1, 'Guest 1'], ['click', 'Guest 1'], ['wait', 0.3], ['is', 'v("coins") > 10 && v("dish") === 0', 'The right meal should pay 10 coins and a tip, and the plate should be empty.']] },
    { medal: 'gold', step: 8, text: 'A wrong plate costs coins', test: [...GO, ['until', 'v("patience", "Guest 1") > 0', 12, 'Guest 1 should come in.'], ['set', 'coins', 30], ['set', 'dish', 2], ['set', 'side', 1], ['set', 'drink', 1], ['set', 'want dish', 1, 'Guest 1'], ['click', 'Guest 1'], ['wait', 0.3], ['is', 'v("coins") < 30 && v("coins") > 20', 'A wrong plate should cost a few coins.'], ['is', 'v("dish") === 0', 'The wrong plate should be empty now.']] },
    { medal: 'gold', step: 9, text: 'The day ends by the clock, and day 2 has a higher target', test: [...GO, ['is', '(window.t = v("target")) > 0', 'The target is missing.'], ['set', 'clock', 2], ['set', 'coins', 400], ['until', 'v("state") === "done"', 5, 'With enough coins, state should be done when the clock is empty.'], ['wait', 0.2], ['click', 'Go'], ['wait', 0.4], ['is', 'v("day") === 2 && v("target") > window.t', 'Day 2 should have a higher target.'], ['set', 'clock', 2], ['set', 'coins', 0], ['until', 'v("state") === "lost"', 5, 'With too few coins, state should be lost.']] },
    { medal: 'gold', step: 10, text: 'Three good days win a medal', test: [...GO, ...[1, 2].flatMap(() => [['set', 'clock', 2], ['set', 'coins', 400], ['until', 'v("state") === "done"', 5, 'With enough coins the day should be done.'], ['wait', 0.2], ['click', 'Go'], ['wait', 0.4]]), ['set', 'clock', 2], ['set', 'coins', 400], ['until', 'v("state") === "won"', 5, 'After day 3, state should be won.'], ['wait', 0.2], ['is', 's("Medal").visible && s("Medal").costume !== "empty"', 'The medal should show after day 3.']] },
  ],
  play: [
    ['wait', 0.5], ...GO, ['bot', PLAY, 40, 'time() > 19 && v("dish") > 0 && v("side") > 0 && s("Guest 1").v("patience") > 0 && s("Guest 2").v("patience") > 0 && s("Guest 3").v("patience") > 0'], ['shot'], ['bot', PLAY, 70, 'v("state") !== "open"'], ['is', 'v("state") === "done"', 'a careful cook wins day 1'], ['wait', 0.2], ['shot'],
    ['click', 'Go'], ['wait', 0.3], ['is', 'v("day") === 2 && v("coins") === 0', 'day 2'], ['bot', PLAY, 70, 'v("state") !== "open"'], ['is', 'v("state") === "done"', 'day 2 can be won'], ['wait', 0.2], ['click', 'Go'], ['wait', 0.3], ['bot', PLAY, 70, 'v("state") !== "open"'], ['is', 'v("state") === "won"', 'day 3 can be won'], ['wait', 0.3], ['shot'],
    ['click', 'Go'], ['wait', 0.3], ['is', 'v("day") === 1 && v("savings") === 0', 'starts over'], ['click', 'Egg Pan'], ['click', 'Soup Pan'], ['click', 'Pancake Pan'], ['until', 'v("heat", "Egg Pan") >= 200', 20, 'burns'], ['shot'], ['until', 'v("state") === "lost"', 70, 'doing nothing loses'], ['wait', 0.2], ['shot'],
    ['flag'], ['wait', 0.4], ['is', 'v("state") === "title" && v("day") === 1 && v("dish") === 0 && !s("Guest 1").visible', 'starts again cleanly'], ['shot'],
  ],
}
