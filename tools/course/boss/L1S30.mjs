import { C, dark, lite, pic, rnd } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const coin = (p, x, y, r, face) => { p.circ(x, y + r * 0.09, r, '#B86A00', C.ink, Math.max(1.6, r * 0.05)).circ(x, y, r, ['#FFE98A', '#FFB51F'], C.ink, Math.max(1.6, r * 0.05)).circ(x, y, r * 0.76, undefined, 'rgba(180,100,0,0.55)', r * 0.05); if (face) p.path(`M${x - r * 0.4} ${y - r * 0.02}L${x - r * 0.05} ${y - r * 0.42}V${y + r * 0.44}`, null, '#B86A00', r * 0.17).path(`M${x - r * 0.4} ${y + r * 0.44}H${x + r * 0.32}`, null, '#B86A00', r * 0.17); p.path(`M${x - r * 0.6} ${y - r * 0.3}Q${x - r * 0.42} ${y - r * 0.68} ${x - r * 0.05} ${y - r * 0.68}`, null, 'rgba(255,255,255,0.85)', r * 0.09) }
// the four machines, k = 0 or 1: two pictures of each
const draw = {
  hammer: (p, k) => { p.rect(8, 50, 48, 12, 4, ['#8C97BD', '#59638C'], C.ink, 2.6).rect(10, 6, 7, 46, 2, '#AEB8D8', C.ink, 2).rect(47, 6, 7, 46, 2, '#AEB8D8', C.ink, 2).rect(6, 2, 52, 12, 5, [C.sky, '#1C7FC0'], C.ink, 2.6).rect(27, 12, 10, 14 + k * 9, 0, '#DCE4F7', C.ink, 2).rect(18, 24 + k * 9, 28, 10, 3, [C.sky, '#1C7FC0'], C.ink, 2.4); coin(p, 32, 48, 6 - k) },
  drill: (p, k) => { p.rect(14, 4, 36, 24, 7, ['#FFB74D', '#E07B1E'], C.ink, 2.6).circ(32, 16, 6, '#FFF3C4', C.ink, 2).path('M20 28H44L32 58Z', ['#E6ECFA', '#8C99BD'], C.ink, 2.6).path(k ? 'M23 35L41 39M27 45L37 48' : 'M22 32L43 34M26 41L39 44M29 50L35 52', null, C.ink, 2.4).path('M4 62Q32 50 60 62Z', '#8A5A2B', C.ink, 2.2); coin(p, 50, 56 - k * 3, 5) },
  arm: (p, k) => { p.rect(6, 52, 30, 10, 4, ['#8C97BD', '#59638C'], C.ink, 2.6); const [x, y] = k ? [44, 12] : [34, 8]; for (const [c, w] of [[C.ink, 12], ['#34D399', 7]]) p.line(20, 50, 16, 24, c, w).line(16, 24, x, y, c, w); p.circ(16, 24, 6, '#FFFFFF', C.ink, 2.4).path(`M${x - 4} ${y + 2}l-3 12M${x + 6} ${y + 2}l5 12`, null, C.ink, 4); coin(p, x + 2, y + 22, 7) },
  mint: (p, k) => { p.path('M14 60V26Q14 4 32 4T50 26V60Z', ['#FF9BD2', '#C93A8C'], C.ink, 2.8).circ(32, 26, 10, ['#D9F6FF', '#5BB5DE'], C.ink, 2.4).rect(20, 44, 24, 16, 3, '#3A1240', C.ink, 2).path('M14 44L4 60H14ZM50 44L60 60H50Z', C.violet, C.ink, 2.2); coin(p, 32, 53 - k * 3, 6); p.circ(32, 1.5 + k, 3, k ? C.gold : C.red, C.ink, 1.6) },
}
const machine = (n) => ({ costumes: { [`${n}-1`]: pic(64, 64, (p) => draw[n](p, 0)), [`${n}-2`]: pic(64, 64, (p) => draw[n](p, 1)) } })
const row = (name, earn, c, icon) => pic(172, 54, (p) => { p.rect(2, 5, 168, 47, 13, C.ink).rect(2, 2, 168, 46, 13, [lite(c, 0.25), c], C.ink, 2.6).rect(8, 6, 156, 5, 2.5, 'rgba(255,255,255,0.35)'); p.group('translate(8 9) scale(0.52)', () => icon(p)); p.text(name, 74, 24, 13, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1.2 }).text(earn, 74, 40, 11, '#FFF6D0').rect(106, 13, 60, 26, 9, 'rgba(10,8,40,0.55)') })
const hand = (p) => p.path('M22 60Q8 46 6 34Q12 30 18 38V10Q22 4 27 10V28Q32 22 36 29Q41 25 45 32Q52 30 53 38Q54 54 44 60Z', '#FFE0C2', C.ink, 3)
const hall = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#4B3A8C', '#241A55']); for (let i = 0; i < 7; i++) p.rect(8 + i * 42, 60, 30, 44, 6, ['#7F6BE8', '#4B3FA0'], 'rgba(0,0,0,0.25)', 2).line(23 + i * 42, 60, 23 + i * 42, 104, 'rgba(0,0,0,0.25)', 2)
  p.path('M0 40H296M40 40V0M210 40V0', null, '#18103C', 9).path('M0 40H296M40 40V0M210 40V0', null, '#8C7BD8', 4); p.circ(134, 152, 96, ['rgba(255,214,74,0.42)', 'rgba(255,214,74,0)', 'glow'])
  p.rect(0, 258, 296, 102, 0, ['#3A2D72', '#1C1444']).rect(0, 308, 296, 26, 0, ['#59638C', '#333B60'], C.ink, 2.6); for (let i = 0; i < 12; i++) p.circ(14 + i * 25, 321, 8, ['#AEB8D8', '#59638C'], C.ink, 2)
  p.rect(292, 0, 188, 360, 0, ['#1B1248', '#0F0A2E']).rect(290, 0, 5, 360, 0, C.gold); const q = rnd(3); for (let i = 0; i < 24; i++) p.circ(q() * 290, q() * 250, 1 + q(), 'rgba(255,236,160,0.35)')
})
const M = [['hammer', 'Hammer', '+1 / s', C.sky, 15, 1], ['drill', 'Drill', '+5 / s', C.orange, 90, 5], ['arm', 'Robot arm', '+20 / s', '#24A97A', 400, 20], ['mint', 'Mint', '+80 / s', '#D6489B', 1800, 80]]
const Buy = (name, costume, count, price, first, i, up) => ({ name, from: 'Shop', costume, x: 148, y: 146 - i * 58, sounds: ['Coin', 'Pop'], code: `
when green flag clicked
forever
  if <(coins) < (${price})> then
    set [brightness] effect to -35
  else
    set [brightness] effect to 0
  end
end

when this sprite clicked
if <<(mode) = [play]> and <not <(coins) < (${price})>>> then
  change [coins] by (0 - (${price}))
  change [${count}] by 1
  set [${price}] to (round ((${price}) * ${up}))
  start sound [Coin]
else
  start sound [Pop]
end` })
const clear = [...M.map(([n, , , , cost]) => `set [${n}s] to 0\nset [${n} price] to ${cost}`), 'set [hand] to 1', 'set [hand price] to 20', 'set [coins] to 0', 'set [seconds] to 0']
const go = [['wait', 0.3], ['key', 'space', 0.1], ['until', 'v("mode") === "play"', 2, 'Space should open the factory.']]
const bot = `(() => { if (v('mode') !== 'play') return { mouse: [-230, -170, false] }; const f = Math.floor(time() * 30) % 6, c = v('coins'); if (window.buy) { const b = window.buy; window.buy = f % 2 ? b : null; return { mouse: [120, b[1], f % 2 === 1] } }
  const L = [['hammer', 1, 88], ['drill', 5, 30], ['arm', 20, -28], ['mint', 80, -86]].map(([n, e, y]) => ({ p: v(n + ' price'), e, y })).concat([{ p: v('hand price'), e: 5, y: 146 }]), rate = Number(v('per second')) + 5 * v('hand'); L.sort((a, b) => (a.p / a.e + a.p / rate) - (b.p / b.e + b.p / rate)); const t = L[0]
  if (c < 9000 && t.p <= c && f === 0 && 10000 - c > t.p * 1.2 && (10000 - c) / rate > (10000 - c + t.p) / (rate + t.e)) { window.buy = [0, t.y]; return { mouse: [120, t.y, false] } } return { mouse: [-106, 28, f < 3] } })()`
export default {
  id: 'L1S30', title: 'Coin Factory', idea: 'Numbers that feed each other: coins buy machines, machines make coins, and every machine you buy makes the next one dearer.',
  story: 'One big coin and one finger, that is how it begins. Ten thousand coins later you own a factory that works while you sleep. How many seconds do you need?', how: 'Click the big coin. Click a button on the right to buy. Dull means too dear. Reach 10,000 coins. Space starts.',
  power: [['(join (apple) (banana))', 'puts two texts together']],
  art: { ...Object.fromEntries(M.map(([n, t]) => [t, machine(n)])), 'Big Coin': { costumes: { coin: pic(150, 156, (p) => coin(p, 75, 75, 70, 1)) } }, Plus: { costumes: { plus: pic(40, 40, (p) => { coin(p, 20, 20, 14) }) } }, Shop: { costumes: { hand: row('Finger', '+1 / click', C.violet, hand), ...Object.fromEntries(M.map(([n, t, e, c]) => [n, row(t.replace('Robot arm', 'Arm'), e, c, (p) => draw[n](p, 0))])) } }, Count: { costumes: Object.fromEntries([...Array(41)].map((_, n) => [`x${n}`, pic(46, 24, (p) => p.rect(2, 2, 42, 20, 10, n ? C.gold : 'rgba(255,255,255,0.2)', C.ink, 2).text(`x ${n}`, 23, 16.5, 12.5, n ? C.ink : '#CFC2FF'))])) },
    Sign: { costumes: Object.fromEntries([['ready', 'Coin Factory', 'Space: open the gates', '#FFFFFF'], ['gold', 'Gold rank!', '10,000 coins in no time', '#FFD94A'], ['silver', 'Silver rank!', 'Can you do it faster?', '#DDE6F7'], ['bronze', 'Bronze rank!', 'Buy machines earlier', '#FFB37A']].map(([n, a, b, c]) => [n, card(270, 84, (p) => p.text(a, 135, 39, 27, c).text(b, 135, 64, 15, '#FFE27A'))])) } },
  scenes: { 'Coin Hall': hall }, backdrops: ['Coin Hall'],
  vars: { mode: 'ready', coins: 0, money: '0', 'per second': 0, seconds: 0, hand: 1, 'hand price': 20, ...Object.fromEntries(M.flatMap(([n, , , , cost]) => [[`${n}s`, 0], [`${n} price`, cost]])) },
  show: [{ name: 'money', x: 96, y: 8, mode: 'large' }, { name: 'per second', x: 304, y: 300 }, { name: 'seconds', x: 304, y: 328 }, ...['hand', ...M.map((m) => m[0])].map((n, i) => ({ name: `${n} price`, x: 408, y: 21 + i * 58, mode: 'large' }))],
  stage: { sounds: ['Win', 'Collect'], code: `
when green flag clicked
set [mode] to [ready]
${clear.join('\n')}

when [space] key pressed
if <not <(mode) = [play]>> then
${clear.map((s) => '  ' + s.replace('\n', '\n  ')).join('\n')}
  set [mode] to [play]
end

when green flag clicked
forever
  set [per second] to ((((hammers) + ((drills) * 5)) + ((arms) * 20)) + ((mints) * 80))
  if <(coins) < 1000> then
    set [money] to (coins)
  else
    set [money] to (join (([floor] of ((coins) / 10)) / 100) [ k])
  end
  if <<(mode) = [play]> and <(coins) > 9999>> then
    if <(seconds) < 100> then
      set [mode] to [gold]
    else
      if <(seconds) < 170> then
        set [mode] to [silver]
      else
        set [mode] to [bronze]
      end
    end
    start sound [Win]
  end
end

when green flag clicked
forever
  wait until <(mode) = [play]>
  wait 1 seconds
  if <(mode) = [play]> then
    change [seconds] by 1
    change [coins] by (per second)
  end
end` },
  sprites: [
    { name: 'Big Coin', from: 'Big Coin', x: -106, y: 28, sounds: ['Collect'], code: `
when green flag clicked
set size to 100 %

when this sprite clicked
if <(mode) = [play]> then
  change [coins] by (hand)
  start sound [Collect]
  set size to 90 %
  wait 0.05 seconds
  set size to 105 %
  wait 0.05 seconds
  set size to 100 %
end` },
    { name: 'Plus', from: 'Plus', x: -106, y: 60, visible: false, code: `
when green flag clicked
hide
forever
  wait until <<mouse down?> and <<touching [Big Coin] ?> or <(distance to [Big Coin]) > 0>>>
  if <<(mode) = [play]> and <(mouse x) < 40>> then
    go to [mouse-pointer]
    clear graphic effects
    show
    repeat 7
      change y by 9
      change [ghost] effect by 13
    end
    hide
  end
end` },
    ...M.map(([n, t], i) => ({ name: t, from: t, x: -206 + i * 67, y: -98, size: 90, code: `
when green flag clicked
forever
  if <(${n}s) > 0> then
    set [ghost] effect to 0
    set [brightness] effect to 0
    next costume
    wait (0.6 / (${n}s)) seconds
  else
    set [ghost] effect to 65
    set [brightness] effect to -40
  end
end` })),
    ...M.map(([n, t], i) => ({ name: `${t} Count`, from: 'Count', x: -206 + i * 67, y: -164, code: `
when green flag clicked
forever
  switch costume to ((${n}s) + 1)
end` })),
    Buy('Buy Finger', 'hand', 'hand', 'hand price', 20, 0, 1.6),
    ...M.map(([n, t, , , cost], i) => Buy(`Buy ${t}`, n, `${n}s`, `${n} price`, cost, i + 1, 1.15)),
    { name: 'Sign', from: 'Sign', costume: 'ready', x: -98, y: 40, code: `
when green flag clicked
forever
  if <(mode) = [play]> then
    hide
  else
    switch costume to (mode)
    go to [front] layer
    show
  end
end` },
  ],
  steps: [
    { title: 'The first coin', do: 'A click on the big coin changes coins by hand. Let it shrink and grow for a moment, then it feels heavy and good.' },
    { title: 'The first machine', do: 'The button Hammer: are there enough coins? Pay the price, then hammers plus 1. Not enough: only a dull pop.', code: 'if <not <(coins) < (hammer price)>> then\n  change [coins] by (0 - (hammer price))\n  change [hammers] by 1\nend' },
    { title: 'Money while you wait', do: 'Per second is made of all machines: hammers, plus drills times 5, plus arms times 20, plus mints times 80. Add it to coins once in every second.' },
    { title: 'Prices go up', do: 'After each buy the price grows by 15 percent. Times 1.15 does exactly that. Round it, nobody pays with half a coin.', code: 'set [hammer price] to (round ((hammer price) * 1.15))' },
    { title: 'Four machines and a finger', do: 'Copy the button and change its names and numbers. The finger adds 1 to hand, and its price grows faster, times 1.6.' },
    { title: 'Dull buttons', do: 'Each button looks at coins all the time. Too dear: brightness -35. Now you see what you can buy without reading a number.' },
    { title: 'Short numbers', do: 'From 1000 on write 1.25 k and not 1250. Divide by 10, round down, divide by 100 and join a k. Money is only for show, coins stays exact.' },
    { title: '10,000', do: 'Count the seconds. With 10,000 coins the game ends with a rank: gold under 100 seconds, silver under 170, else bronze.' },
  ],
  hints: ['Coins go below 0? Compare before you pay.', 'A machine is free? You used the price after it had grown.', 'After a new start the prices are still high? Set back all prices, not only coins.', 'If you wonder what to buy: price divided by coins per second tells how long it takes to pay off.', 'Do not calculate with money. It is a text as soon as it has a k.'],
  extra: ['Add a golden coin that flies by now and then and gives 10 seconds of income.', 'Add a fifth machine. Which price and which income are fair?', 'Let a night shift double everything for 15 seconds.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Every click on the big coin counts', test: [...go, ['click', 'Big Coin'], ['wait', 0.3], ['click', 'Big Coin'], ['wait', 0.3], ['is', 'v("coins") == 2', 'Two clicks should be two coins.'], ['set', 'hand', 4], ['click', 'Big Coin'], ['wait', 0.2], ['is', 'v("coins") == 6', 'With hand 4 a click should give 4.']] },
    { medal: 'bronze', step: 2, text: 'A machine costs coins, and you cannot buy without', test: [...go, ['set', 'coins', 10], ['click', 'Buy Hammer'], ['wait', 0.2], ['is', 'v("hammers") == 0 && v("coins") == 10', '10 coins are not enough for a press.'], ['set', 'coins', 20], ['click', 'Buy Hammer'], ['wait', 0.2], ['is', 'v("hammers") == 1 && v("coins") >= 5 && v("coins") < 7', 'A hammer should cost 15 coins.']] },
    { medal: 'silver', step: 3, text: 'All machines earn in every second', test: [...go, ['set', 'hammers', 2], ['set', 'drills', 1], ['set', 'arms', 3], ['set', 'mints', 1], ['wait', 0.2], ['is', 'v("per second") == 147', '2 hammers, 1 drill, 3 arms and 1 mint earn 147 per second.'], ['set', 'coins', 0], ['wait', 3], ['is', 'v("coins") >= 294 && v("coins") <= 441', 'In three seconds there should be about 441 coins.']] },
    { medal: 'silver', step: 4, text: 'Each buy makes the next one 15 percent dearer', test: [...go, ['set', 'coins', 900], ['click', 'Buy Drill'], ['wait', 0.2], ['is', 'v("drill price") == 104 || v("drill price") == 103', 'After the first drill the price should be 104.'], ['click', 'Buy Drill'], ['wait', 0.2], ['is', 'v("drills") == 2 && v("drill price") > 117 && v("drill price") < 122', 'And then 120.']] },
    { medal: 'silver', step: 6, text: 'Buttons show what is too dear', test: [...go, ['set', 'coins', 100], ['wait', 0.2], ['is', 's("Buy Drill").bright > s("Buy Robot arm").bright + 10 && s("Buy Hammer").bright > s("Buy Mint").bright + 10', 'With 100 coins hammer and drill are bright, arm and mint are dull.'], ['set', 'coins', 3000], ['wait', 0.2], ['is', 's("Buy Mint").bright > -5', 'With 3000 coins the mint should be bright.']] },
    { medal: 'gold', step: 7, text: 'Big numbers get short', test: [...go, ['set', 'coins', 640], ['wait', 0.1], ['is', 'String(v("money")) === "640"', 'Below 1000 the full number should show.'], ['set', 'coins', 2580], ['wait', 0.1], ['is', '/^2\\.58? ?k$/i.test(String(v("money")))', '2580 should be written as 2.58 k.']] },
    { medal: 'gold', step: 8, text: '10,000 coins end the game with a rank for the time', test: [['set', 'mode', 'ready'], ['wait', 0.2], ...[[40, 'gold'], [120, 'silver'], [300, 'bronze']].flatMap(([t, m]) => [['key', 'space', 0.1], ['wait', 0.2], ['is', 'v("mode") === "play" && v("coins") < 10', 'Space should start a fresh game.'], ['set', 'seconds', t], ['set', 'coins', 10000], ['until', `v("mode") === "${m}"`, 2, `With ${t} seconds the rank should be ${m}.`], ['wait', 0.2], ['is', 's("Sign").visible', 'The sign should show the rank.']])] },
  ],
  play: [...go, ['bot', bot, 200, 'v("arms") > 1'], ['wait', 0.2], ['shot'], ['bot', bot, 300, 'v("mode") !== "play"'], ['is', 'v("mode") === "gold" || v("mode") === "silver"', 'a fast player gets a good rank'], ['wait', 0.2], ['shot'], ['key', 'space', 0.1], ['wait', 0.3], ['is', 'v("mints") == 0 && v("hammer price") == 15 && v("coins") < 5', 'fresh start']],
}
