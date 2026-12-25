import { C, pic, star } from '../../art/draw.mjs'
import { S, ALL, letters, button, card, put, write, wipe, born } from './kit.mjs'
const I = C.ink
const box = pic(290, 344, (p) => { p.rect(6, 10, 278, 330, 22, 'rgba(10,4,30,0.45)').rect(4, 4, 278, 328, 22, ['#FF7FB4', '#C8297F'], I, 4).rect(16, 18, 180, 226, 12, ['#1B2B6B', '#101A46'], I, 3); for (const y of [122, 232]) p.rect(20, y, 172, 7, 2, '#B7C4E6'); p.path('M28 26L70 26L28 90Z', 'rgba(255,255,255,0.10)').rect(206, 18, 66, 58, 10, ['#123B46', '#0B2730'], I, 2.6).rect(226, 150, 26, 8, 4, I).rect(212, 140, 54, 28, 8, undefined, '#FFFFFF', 2).rect(24, 256, 164, 56, 12, ['#3A1240', '#1E0A24'], I, 3).rect(210, 256, 56, 56, 12, ['#3A1240', '#1E0A24'], I, 3).rect(30, 262, 152, 6, 3, 'rgba(255,255,255,0.2)') })
const goods = [
  (p) => p.rect(14, 8, 24, 40, 6, ['#8FE0FF', '#2F9BE8'], I, 2.4).rect(18, 3, 16, 7, 2, '#FFFFFF', I, 2).rect(14, 22, 24, 12, 0, '#FFFFFF'), (p) => p.path('M10 12L42 12L38 48H14Z', ['#FFE27A', '#F5A81C'], I, 2.4).circ(26, 30, 9, C.red), (p) => p.rect(8, 16, 36, 26, 6, ['#B97A45', '#7C4B28'], I, 2.4).path('M20 16v26M32 16v26M8 29h36', null, '#5E3A1E', 2),
  (p) => p.circ(26, 30, 17, ['#FF8A7A', C.red], I, 2.4).path('M26 14Q28 6 36 6', null, '#2F9E58', 4), (p) => p.path('M26 4L46 20L38 46H14L6 20Z', ['#C9F2D8', C.mint], I, 2.4).text('M', 26, 34, 20, '#FFFFFF'), (p) => p.poly(star(26, 28, 21), ['#FFF6CF', C.gold], I, 2.4)]
const VAL = [5, 10, 20, 50, 100], coin = (v) => pic(48, 48, (p) => { const c = v < 20 ? ['#F0B48A', '#B8703C'] : v < 100 ? ['#FFFFFF', '#AEB8D0'] : ['#FFF0A0', '#F5A81C']; p.circ(24, 26, 20, 'rgba(10,4,30,0.4)').circ(24, 24, 20, c, I, 2.6).circ(24, 24, 15.5, undefined, 'rgba(255,255,255,0.7)', 1.8).text(String(v), 24, 30.5, v > 9 ? (v > 99 ? 16 : 19) : 22, I) })
const pay = (...l) => l.flatMap((k) => [['key', String(k), 0.05], ['wait', 0.25]]), idle = ['until', 'v("state") === "idle"', 8, 'The machine should be ready again: state is idle.']
const coins = (a) => a.map((x, i) => ['is', `(l("box")[${i}] = ${x}, true)`, 'The list box holds the coins of the machine.'])
export default {
  id: 'L2S16', title: 'Smart Vending', idea: 'A machine with states: the same coin means something else in every state. And a search for the change with the fewest coins.',
  story: 'Program the snack machine of the space station. It must never lose money, never cheat anybody, and it has to know what to do when it runs out of small coins.', how: 'A to F choose a snack, 1 to 5 put in coins, X gives the money back. S is for service, the code is 2580. Or click everything.',
  power: [['define find change for (amount)', 'tries all coins of the machine'], ['replace item (k) of [stock] with …', 'one snack less'], ['ask [Service code?] and wait', 'only the right code opens the door']],
  art: { Machine: { costumes: { box } }, Snack: { costumes: Object.fromEntries(goods.map((f, i) => ['s' + (i + 1), pic(52, 52, f)]).concat([['all', pic(164, 162, (p) => goods.forEach((f, i) => p.group(`translate(${(i % 3) * 56} ${Math.floor(i / 3) * 110})`, () => f(p))))]])) }, Coin: { costumes: Object.fromEntries(VAL.map((v, i) => ['k' + (i + 1), coin(v)]).concat([['all', pic(230, 48, (p) => VAL.forEach((v, i) => put(p, coin(v), 24 + i * 45.2, 24)))]])) }, Card: { costumes: { screen: pic(200, 150, (p) => card(p, 4, 3, 192, 138, 18)) } }, Buttons: { costumes: { back: button('Money back', C.orange, 128, 34, 17), service: button('Service', C.slate, 128, 34, 17) } }, Ink: { costumes: letters(ALL + 'abcdefghijklmnopqrstuvwxyz') } },
  backdrops: ['Puzzle Board Light'],
  vars: { state: 'idle', pick: 0, paid: 0, note: '', 'second line': '', due: 0, i: 0, k: 0, k2: 0, coins: '', sales: 0, income: 0, lost: 0, wear: 0, tries: 0, 'coin now': 0, moment: 0 },
  lists: { names: ['WATER', 'CHIPS', 'CHOCO', 'APPLE', 'MINTS', 'STAR'], price: [35, 45, 60, 75, 90, 120], stock: [4, 4, 4, 4, 4, 4], sold: [0, 0, 0, 0, 0, 0], value: VAL, box: [4, 4, 4, 3, 1], 'box before': [], way: [], out: [], letters: ['A', 'B', 'C', 'D', 'E', 'F'] },
  stage: { sounds: ['Coin', 'Oops', 'Win', 'Clang', 'Pop', 'Computer Beep'], give: `
when [x] key pressed
broadcast [money back]

when [s] key pressed
broadcast [service]

define tell (one) (two) :: fast
set [note] to (one)
set [second line] to (two)
broadcast [draw]`, code: `
when [any] key pressed
look at the keys

define look at the keys :: fast
set [k] to 1
repeat 6
  if <key (item (k) of [letters]) pressed?> then
    choose (k)
  end
  if <<(k) < 6> and <key (k) pressed?>> then
    put in coin (k)
  end
  change [k] by 1
end

when I receive [snack clicked]
choose (pick)

when I receive [coin clicked]
put in coin (coin now)

when green flag clicked
open the shop
tell [HELLO!] [CHOOSE A SNACK]

define open the shop :: fast
set [state] to [idle]
set [paid] to 0
set [sales] to 0
set [income] to 0
set [lost] to 0
set [wear] to 0
set [tries] to 0
delete all of [out]
fill it up

define fill it up :: fast
set [i] to 1
repeat 6
  replace item (i) of [stock] with 4
  replace item (i) of [sold] with 0
  change [i] by 1
end
replace item 1 of [box] with 4
replace item 2 of [box] with 4
replace item 3 of [box] with 4
replace item 4 of [box] with 3
replace item 5 of [box] with 1

define choose (which) :: fast
if <<(state) = [idle]> or <<(state) = [choose]> and <(paid) = 0>>> then
  set [pick] to (which)
  if <(item (pick) of [stock]) = 0> then
    set [state] to [idle]
    change [lost] by 1
    start sound [Oops]
    tell (join (item (pick) of [names]) [ IS]) [SOLD OUT]
  else
    set [state] to [choose]
    start sound [Computer Beep]
    tell (item (pick) of [names]) (join [PRICE ] (item (pick) of [price]))
  end
end

define put in coin (kind) :: fast
if <(state) = [choose]> then
  change [paid] by (item (kind) of [value])
  replace item (kind) of [box] with ((item (kind) of [box]) + 1)
  start sound [Coin]
  tell (join [PAID ] (paid)) (join [PRICE ] (item (pick) of [price]))
  if <not <(paid) < (item (pick) of [price])>> then
    set [state] to [pay]
    broadcast [paid enough]
  end
end

when I receive [paid enough]
wait 0.4 seconds
find change for ((paid) - (item (pick) of [price]))
if <(coins) = [no]> then
  change [lost] by 1
  start sound [Oops]
  tell [NO CHANGE!] [HERE IS YOUR MONEY]
  wait 1 seconds
  give back (paid)
else
  sell it
end

define sell it
set [state] to [deliver]
tell [HERE IT COMES] []
replace item (pick) of [stock] with ((item (pick) of [stock]) - 1)
change [wear] by 1
if <(wear) = 9> then
  set [state] to [broken]
  start sound [Clang]
  tell [IT IS STUCK!] [CALL SERVICE: S]
  wait until <not <(state) = [broken]>>
end
broadcast [drop]
wait 1 seconds
replace item (pick) of [sold] with ((item (pick) of [sold]) + 1)
change [sales] by 1
change [income] by (item (pick) of [price])
give back ((paid) - (item (pick) of [price]))

define give back (amount)
set [state] to [change]
find change for (amount)
take the coins out
if <(amount) > 0> then
  tell (join [CHANGE ] (amount)) (join (length of [out]) [ COINS])
else
  tell [THANK YOU!] []
end
broadcast [coins out]
wait 1.2 seconds
set [paid] to 0
set [state] to [idle]
tell [HELLO!] [CHOOSE A SNACK]

define find change for (amount) :: fast
delete all of [way]
repeat (((amount) / 5) + 1)
  add [no] to [way]
end
replace item 1 of [way] with []
set [i] to 5
repeat 5
  repeat (item (i) of [box])
    set [k2] to ((amount) / 5)
    repeat until <(k2) < ((item (i) of [value]) / 5)>
      try coin (i) at (k2) from ((k2) - ((item (i) of [value]) / 5))
      change [k2] by -1
    end
  end
  change [i] by -1
end
set [coins] to (item (length of [way]) of [way])

define try coin (kind) at (sum) from (rest) :: fast
if <not <(item ((rest) + 1) of [way]) = [no]>> then
  if <<(item ((sum) + 1) of [way]) = [no]> or <((length of (item ((rest) + 1) of [way])) + 1) < (length of (item ((sum) + 1) of [way]))>> then
    replace item ((sum) + 1) of [way] with (join (item ((rest) + 1) of [way]) (kind))
  end
end

define take the coins out :: fast
delete all of [out]
set [i] to 1
repeat (length of (coins))
  add (letter (i) of (coins)) to [out]
  replace item (letter (i) of (coins)) of [box] with ((item (letter (i) of (coins)) of [box]) - 1)
  change [i] by 1
end

when I receive [money back]
if <(state) = [choose]> then
  give back (paid)
end

when I receive [service]
if <<(state) = [idle]> or <(state) = [broken]>> then
  ask [Service code?] and wait
  if <(answer) = 2580> then
    set [tries] to 0
    report the day
  else
    change [tries] by 1
    start sound [Oops]
    if <(tries) = 3> then
      set [moment] to (state)
      set [state] to [locked]
      tell [LOCKED!] [WAIT 10 SECONDS]
      wait 10 seconds
      set [tries] to 0
      set [state] to (moment)
    end
    tell [WRONG CODE] []
  end
end

define report the day
start sound [Win]
tell (join (join [SOLD ] (sales)) (join [ LOST ] (lost))) (join [INCOME ] (income))
wait 2.5 seconds
set [i] to 1
set [k] to 1
repeat 5
  change [i] by 1
  if <(item (i) of [sold]) > (item (k) of [sold])> then
    set [k] to (i)
  end
end
tell [MOST LOVED:] (item (k) of [names])
wait 2 seconds
set [wear] to 0
fill it up
if <(state) = [broken]> then
  set [state] to [deliver]
end
tell [ALL REPAIRED] [AND FILLED UP]` },
  sprites: [
    { name: 'Machine', from: 'Machine', x: -92, y: 0 }, { name: 'Card', from: 'Card', x: 136, y: 94 },
    { name: 'Snack', from: 'Snack', x: -132, y: 33, costume: 'all', rot: "don't rotate", vars: { id: 0 }, sounds: ['Pop', 'Zoop'], code: `
when green flag clicked
hide
set [id] to 0
repeat 6
  change [id] by 1
  switch costume to (id)
  go home
  create clone of [myself]
end
set [id] to 0

define go home :: fast
go to x: (((((id) - 1) mod 3) * 56) - 188) y: (88 - (([floor] of (((id) - 1) / 3)) * 110))

when I start as a clone
show
forever
  if <<(state) = [choose]> and <(pick) = (id)>> then
    set size to (108 + (([sin] of ((timer) * 400)) * 6)) %
  else
    set size to 100 %
  end
  if <(item (id) of [stock]) = 0> then
    set [ghost] effect to 75
  else
    set [ghost] effect to 0
  end
end

when this sprite clicked
set [pick] to (id)
broadcast [snack clicked]

when I receive [drop]
if <(pick) = (id)> then
  start sound [Zoop]
  glide 0.5 secs to x: (x position) y: -112
  wait 0.9 seconds
  go home
end` },
    { name: 'Coin', from: 'Coin', x: 142, y: -30, size: 82, costume: 'all', vars: { id: 0, copy: 0 }, code: `
when green flag clicked
hide
set [id] to 0
repeat 5
  change [id] by 1
  switch costume to (id)
  go to x: ((((id) - 1) * 37) + 67) y: -30
  create clone of [myself]
end
set [id] to 0

when I start as a clone
show
if <(id) = 0> then
  glide 0.4 secs to x: ((x position) + (pick random -14 to 14)) y: -112
  wait 1 seconds
  delete this clone
end

when this sprite clicked
if <(id) > 0> then
  set [coin now] to (id)
  broadcast [coin clicked]
end

when I receive [coins out]
if <<(id) = 0> and <(copy) = 0>> then
  set [copy] to 1
  repeat until <(length of [out]) = 0>
    switch costume to (item 1 of [out])
    delete 1 of [out]
    go to x: 14 y: -40
    create clone of [myself]
    wait 0.1 seconds
  end
  set [copy] to 0
end` },
    { name: 'Back', from: 'Buttons', x: 142, y: -110, costumes: ['back'], code: 'when this sprite clicked\nbroadcast [money back]' }, { name: 'Service', from: 'Buttons', x: 142, y: -148, costumes: ['service'], code: 'when this sprite clicked\nbroadcast [service]' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write everything
end

define write everything :: fast
write (note) at 46 128 size 60
write (second line) at 46 98 size 48
write (join [STATE: ] (state)) at 46 52 size 48
set [i] to 1
repeat 6
  write (join (join (item (i) of [letters]) [ ]) (item (i) of [price])) at (((((i) - 1) mod 3) * 56) - 216) (54 - (([floor] of (((i) - 1) / 3)) * 110)) size 40
  change [i] by 1
end
write (paid) at -28 134 size 62
set [brightness] effect to -80
write [1   2   3   4   5] at 58 -2 size 46
write (join [COINS INSIDE ] (join (item 1 of [box]) (join [ ] (join (item 2 of [box]) (join [ ] (join (item 3 of [box]) (join [ ] (join (item 4 of [box]) (join [ ] (item 5 of [box])))))))))) at 54 -64 size 37
set [brightness] effect to 0` },
  ],
  steps: [
    { title: 'Draw the states', do: 'On paper, draw a circle for idle, choose, pay, deliver, change, broken and locked. Arrows show what leads from one to the next. Your variable state is always one of them.' },
    { title: 'Choose', do: 'A snack may be chosen in idle, or changed in choose while no money is in. If its stock is 0, count a lost customer and stay idle.' },
    { title: 'Coins', do: 'Only in the state choose does the machine take coins. Add the value to paid, and count the coin in the list box. At the price, state becomes pay.', code: 'change [paid] by (item (kind) of [value])\nreplace item (kind) of [box] with ((item (kind) of [box]) + 1)' },
    { title: 'All ways to pay back', do: 'The list way has one item for 0, 5, 10 and so on. Each item is the shortest text of coins for this sum. For every coin in the box, see if it makes a longer or a new sum better.' },
    { title: 'Large to small', do: 'Go through the sums from large to small. Otherwise one single coin would be used twice.', code: 'repeat until <(k2) < ((item (i) of [value]) / 5)>\n  change [k2] by -1\nend' },
    { title: 'Check before you sell', do: 'Look for the change first. If there is no way, give all the money back and sell nothing. A machine must never keep what is not its own.' },
    { title: 'Deliver and pay back', do: 'The snack drops, stock goes down, sold goes up. Then the coins of the best way leave the box one by one.' },
    { title: 'Stuck!', do: 'Every ninth sale the machine breaks. It stays in the state broken until the service has been there. Then the waiting customer still gets the snack.' },
    { title: 'Service', do: 'Ask for the code. Three wrong tries lock it for ten seconds. The right code shows the report of the day, repairs, and fills everything up.' },
  ],
  hints: ['The machine takes money while a snack falls? Ask for the state in every block that reacts to people.', 'Change is right but not the fewest coins? Compare the lengths of the two texts.', 'A coin is given out that is not there? Repeat only as often as the box has this coin.', 'Money grows by itself? Coins of the change must leave the list box.'],
  extra: ['Let the price of a snack rise when only one is left.', 'Add a seventh snack. Which lists must grow?', 'Print a list of all sales with their time.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'Choose, pay exactly, and the snack comes', test: [['wait', 0.3], ['key', 'a', 0.05], ['wait', 0.2], ['is', 'v("state") === "choose" && v("pick") == 1', 'A should choose the water.'], ...pay(3, 2), ['is', 'v("paid") == 30', '20 and 10 make 30.'], ...pay(1), idle, ['is', 'l("stock")[0] == 3 && v("income") == 35 && v("paid") == 0', 'One water should be sold for 35.']] },
    { medal: 'bronze', step: 2, text: 'Without a choice no coin is taken', test: [['wait', 0.3], ...pay(4, 5), ['is', 'v("paid") == 0 && l("box")[3] == 3', 'In idle the machine must not take coins.'], ['key', 'c', 0.05], ['wait', 0.2], ['key', 'f', 0.05], ['wait', 0.2], ['is', 'v("pick") == 6', 'Before paying you may change your mind.'], ...pay(4), ['key', 'a', 0.05], ['wait', 0.2], ['is', 'v("pick") == 6', 'After the first coin the choice must stay.']] },
    { medal: 'silver', step: 7, text: 'The change uses the fewest coins', test: [['wait', 0.3], ['key', 'a', 0.05], ['wait', 0.2], ...pay(5), ['until', 'v("state") === "change"', 5, 'The machine should give change.'], ['is', 'String(v("coins")).length === 3', '65 back is 50 + 10 + 5: three coins.'], idle, ['is', 'l("box").map(Number).join() === "3,3,4,2,2"', 'These coins should have left the box.']] },
    { medal: 'silver', step: 4, text: 'It finds a way even when the large coin is a trap', test: [['wait', 0.3], ...coins([0, 0, 3, 1, 0]), ['key', 'b', 0.05], ['wait', 0.2], ['is', '(l("price")[1] = 40, true)', 'Chips should be chosen.'], ...pay(5), ['until', 'v("state") === "change"', 5, 'There is a way to give 60 back.'], ['is', 'String(v("coins")) === "333"', '60 is 20 + 20 + 20. With the 50 it does not work.']] },
    { medal: 'gold', step: 6, text: 'No change possible: the money comes back', test: [['wait', 0.3], ...coins([0, 0, 0, 0, 0]), ['key', 'a', 0.05], ['wait', 0.2], ...pay(5), ['wait', 0.6], idle, ['is', 'l("stock")[0] == 4 && v("income") == 0 && l("box").every((x) => x == 0) && v("lost") == 1', 'Nothing sold, all money back, one lost customer.']] },
    { medal: 'gold', step: 8, text: 'A broken machine waits for the service', test: [['wait', 0.3], ['set', 'wear', 8], ['key', 'a', 0.05], ['wait', 0.2], ...pay(3, 2, 1), ['until', 'v("state") === "broken"', 4, 'With the ninth sale the snack should get stuck.'], ['key', 'b', 0.05], ['wait', 0.3], ['is', 'v("state") === "broken" && v("sales") == 0', 'Nobody can buy now.'], ['key', 's', 0.05], ['wait', 0.2], ['answer', '2580'], idle, ['is', 'v("income") == 35 && v("wear") == 0', 'After the repair the customer gets the snack.']] },
    { medal: 'gold', step: 9, text: 'Three wrong codes lock the service', test: [['wait', 0.3], ...['1', '2', '3'].flatMap((c) => [['key', 's', 0.05], ['wait', 0.2], ['answer', c], ['wait', 0.3]]), ['is', 'v("state") === "locked"', 'After three wrong codes state should be locked.'], ['wait', 10], idle, ['key', 's', 0.05], ['wait', 0.2], ['answer', '2580'], ['until', 'v("note").includes("SOLD")', 2, 'The right code should show the report.']] },
  ],
  play: [['wait', 0.3], ['key', 'e', 0.05], ['wait', 0.2], ...pay(4), ['wait', 0.3], ['shot'], ...pay(4), ['until', 'v("state") === "change"', 5, 'change'], ['wait', 0.5], ['shot'], idle, ...['b', 'c', 'd'].flatMap((k) => [['key', k, 0.05], ['wait', 0.2], ...pay(4), ...pay(4), idle]), ['is', 'v("sales") > 2', 'sells'], ...['a', 'a', 'a', 'a'].flatMap((k) => [['key', k, 0.05], ['wait', 0.2], ...pay(3, 2, 1), idle]), ['key', 'a', 0.05], ['wait', 0.3], ['is', 'v("second line") === "SOLD OUT"', 'sold out'], ['shot'], ['key', 's', 0.05], ['wait', 0.2], ['answer', '2580'], ['wait', 1], ['shot'], ['wait', 4], ['is', 'l("stock")[0] == 4', 'filled up'], ['flag'], ['wait', 0.4], ['is', 'v("sales") == 0 && v("state") === "idle" && l("box")[4] == 1', 'plays again']],
}
