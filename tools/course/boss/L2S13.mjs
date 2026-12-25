import { C, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { S, letters, button, card, write, wipe, born } from './kit.mjs'
const P = things['Picture Card'].costumes, FACES = ['sun', 'moon', 'star', 'heart', 'bolt', 'leaf', 'drop', 'snow', 'gem', 'note', 'fish', 'cup']
const front = (f) => pic(56, 76, (p) => { p.rect(2, 2, 52, 72, 9, ['#FFFFFF', '#EDE8FF'], C.ink, 2.5); f(p) }), narrow = (w) => pic(56, 76, (p) => p.rect(28 - w / 2, 2, w, 72, Math.min(8, w / 3), ['#8B6BFF', '#5B35D6'], '#FFFFFF', 2.4))
const fish = front((p) => p.path('M40 38L51 29V47Z', C.pink).oval(26, 38, 17, 11, ['#FF9AD8', C.pink]).circ(17, 35, 2.6, C.ink)), cup = front((p) => p.path('M14 28H38V44Q38 54 26 54Q14 54 14 44Z', ['#7CF5D8', '#22B391']).path('M38 32Q48 32 46 40Q44 46 37 45', null, '#22B391', 4).path('M20 23q3-4 0-8M30 23q3-4 0-8', null, '#B9A6E8', 2.6))
const side = pic(108, 200, (p) => card(p, 5, 4, 98, 184, 18)), glow = pic(108, 34, (p) => p.rect(2, 2, 104, 30, 10, 'rgba(255,200,61,0.35)', '#FFC83D', 2.4))
const go = [['until', 'v("state") === "pick" && clones("Card") > 0', 7, 'After the shuffle state should be pick.'], ['wait', 0.1]]
const D = 'l("deck").map(String)', OP = 'l("open").map(Number)'
const pairJs = `(() => { const d = ${D}, o = ${OP}; for (let i = 0; i < d.length; i++) if (!o[i]) { const j = d.indexOf(d[i], i + 1); if (j > 0 && !o[j]) return [i, j] } return [] })()`
const missJs = `(() => { const d = ${D}, o = ${OP}, i = o.indexOf(0), j = d.findIndex((x, k) => k > i && !o[k] && x !== d[i]); return [i, j] })()`
const turn = (js) => [['is', `(window.two = ${js}).length === 2`, 'Two shut cards should be left.'], ['clickall', 'Card', '[window.two[0]]'], ['wait', 0.5], ['clickall', 'Card', '[window.two[1]]'], ['wait', 0.5]]
export default {
  id: 'L2S13', title: 'Memory Match', idea: 'A fair shuffle by swapping, and a robot whose memory is a list with holes in it.',
  story: 'Twelve pictures hide twice among 24 cards. Play alone, against a friend, or against the robot. It remembers almost every card. Almost!', how: 'Click two cards. Keys: 1 plays alone, 2 with a friend, 3 against the robot. S changes between 16 and 24 cards.',
  power: [['replace item (i) of [deck] with …', 'puts a card to another place'], ['(item (i) of [known])', 'what the robot remembers'], ['create clone of [myself]', 'one clone for each card']],
  art: { Cards: { costumes: { ...Object.fromEntries(FACES.slice(0, 10).map((n) => [n, P[n]])), fish, cup, back: P.back, half: narrow(34), edge: narrow(8), row: pic(376, 326, (p) => { for (let i = 0; i < 24; i++) { p.defs += i ? '' : P.back.defs; p.group(`translate(${2 + (i % 6) * 62} ${2 + Math.floor(i / 6) * 82})`, () => p.raw(P.back.body)) } }) } }, Side: { costumes: { side, glow } }, Buttons: { costumes: { alone: button('Alone', C.mint, 104, 36, 19), friend: button('2 friends', C.pink, 104, 36, 19), robot: button('Robot', C.violet, 104, 36, 19) } }, Ink: { costumes: letters('0123456789 ABCDEFGHIKLMNOPRSTUVWY!:/') } },
  backdrops: ['Puzzle Board'],
  vars: { state: 'wait', cards: 16, players: 1, turn: 1, first: 0, second: 0, chosen: 0, 'points one': 0, 'points two': 0, moves: 0, 'best small': 0, 'best big': 0, i: 0, j: 0, other: '', left: 0, note: '', memory: 75, target: 0 },
  lists: { faces: FACES, deck: [], open: [], known: [], names: ['YOU', 'ROBOT', 'PLAYER 1', 'PLAYER 2'] },
  stage: { sounds: ['Collect', 'Win', 'Pop', 'Oops', 'Shaker'], give: `
when [1] key pressed
set [players] to 1
broadcast [new game]

when [2] key pressed
set [players] to 2
broadcast [new game]

when [3] key pressed
set [players] to 3
broadcast [new game]

when [s] key pressed
set [cards] to (40 - (cards))
broadcast [new game]`, code: `
when green flag clicked
set [players] to 1
set [cards] to 16
broadcast [new game]

when I receive [new game]
set [state] to [wait]
set [points one] to 0
set [points two] to 0
set [moves] to 0
set [turn] to 1
set [first] to 0
set [chosen] to 0
lay out pairs
shuffle
start sound [Shaker]
broadcast [deal]
broadcast [draw]
wait 1 seconds
repeat until <(left) = 0>
  play one turn
end
finish

define lay out pairs :: fast
delete all of [deck]
delete all of [open]
delete all of [known]
set [left] to ((cards) / 2)
set [i] to 1
repeat (left)
  repeat 2
    add (item (i) of [faces]) to [deck]
    add 0 to [open]
    add 0 to [known]
  end
  change [i] by 1
end

define shuffle :: fast
set [i] to (cards)
repeat ((cards) - 1)
  set [j] to (pick random 1 to (i))
  set [other] to (item (i) of [deck])
  replace item (i) of [deck] with (item (j) of [deck])
  replace item (j) of [deck] with (other)
  change [i] by -1
end

define play one turn
choose a card
set [first] to (chosen)
turn over (first)
choose a card
set [second] to (chosen)
turn over (second)
change [moves] by 1
set [state] to [look]
wait 0.6 seconds
if <(item (first) of [deck]) = (item (second) of [deck])> then
  change [left] by -1
  start sound [Collect]
  if <(turn) = 1> then
    change [points one] by 1
  else
    change [points two] by 1
  end
  broadcast [pair found]
else
  start sound [Oops]
  replace item (first) of [open] with 0
  replace item (second) of [open] with 0
  broadcast [turn cards]
  if <(players) > 1> then
    set [turn] to (3 - (turn))
  end
end
broadcast [draw]
wait 0.35 seconds
set [first] to 0

define choose a card
set [chosen] to 0
if <<(players) = 3> and <(turn) = 2>> then
  set [state] to [robot]
  wait 0.6 seconds
  let the robot think
else
  set [state] to [pick]
  wait until <(chosen) > 0>
end

define turn over (place)
replace item (place) of [open] with 1
if <(pick random 1 to 100) < ((memory) + 1)> then
  replace item (place) of [known] with (item (place) of [deck])
end
start sound [Pop]
broadcast [turn cards]

define let the robot think :: fast
if <(first) > 0> then
  look for the partner of (first)
else
  set [i] to 1
  repeat (cards)
    if <<(chosen) = 0> and <<(item (i) of [open]) = 0> and <not <(item (i) of [known]) = 0>>>> then
      look for the partner of (i)
      if <(chosen) > 0> then
        set [chosen] to (i)
      end
    end
    change [i] by 1
  end
end
if <(chosen) = 0> then
  guess a card
end

define look for the partner of (place) :: fast
set [chosen] to 0
set [j] to 1
repeat (cards)
  if <<not <(j) = (place)>> and <<(item (j) of [open]) = 0> and <(item (j) of [known]) = (item (place) of [deck])>>> then
    set [chosen] to (j)
  end
  change [j] by 1
end

define guess a card :: fast
set [chosen] to (pick random 1 to (cards))
repeat until <(item (chosen) of [open]) = 0>
  set [chosen] to (pick random 1 to (cards))
end

define finish
set [state] to [done]
start sound [Win]
if <(players) = 1> then
  if <(cards) = 16> then
    if <<(best small) = 0> or <(moves) < (best small)>> then
      set [best small] to (moves)
    end
  else
    if <<(best big) = 0> or <(moves) < (best big)>> then
      set [best big] to (moves)
    end
  end
end
broadcast [draw]` },
  sprites: [
    { name: 'Side', from: 'Side', x: -186, y: 72, costume: 'side' },
    { name: 'Turn Light', from: 'Side', x: -186, y: 134, costume: 'glow', visible: false, code: `
when I receive [draw]
if <(players) = 1> then
  hide
else
  show
  glide 0.25 secs to x: -186 y: (196 - ((turn) * 62))
end` },
    { name: 'Card', from: 'Cards', x: 54, y: 0, costume: 'row', vars: { id: 0, columns: 4 }, code: `
when I receive [deal]
if <(id) > 0> then
  delete this clone
end
hide
deal the cards

define deal the cards :: fast
switch costume to [back]
set [columns] to ((cards) / 4)
repeat (cards)
  change [id] by 1
  go to x: ((54 + ((((id) - 1) mod (columns)) * 62)) - (((columns) - 1) * 31)) y: (123 - (([floor] of (((id) - 1) / (columns))) * 82))
  create clone of [myself]
end
set [id] to 0

when I start as a clone
set size to 20 %
show
wait ((id) * 0.02) seconds
repeat 5
  change size by 15
end

when this sprite clicked
if <<(state) = [pick]> and <<(item (id) of [open]) = 0> and <(chosen) = 0>>> then
  set [chosen] to (id)
end

when I receive [turn cards]
if <(id) > 0> then
  if <<(item (id) of [open]) = 1> and <(costume name) = [back]>> then
    flip to (item (id) of [deck])
  end
  if <<(item (id) of [open]) = 0> and <not <(costume name) = [back]>>> then
    flip to [back]
  end
end

define flip to (picture)
switch costume to [half]
wait 0.04 seconds
switch costume to [edge]
wait 0.04 seconds
switch costume to [half]
wait 0.04 seconds
switch costume to (picture)

when I receive [pair found]
if <<(id) = (first)> or <(id) = (second)>> then
  repeat 2
    repeat 4
      change size by 4
    end
    repeat 4
      change size by -4
    end
  end
  set [ghost] effect to 35
end` },
    { name: 'Alone', from: 'Buttons', x: -186, y: -54, costume: 'alone', costumes: ['alone'], code: 'when this sprite clicked\nset [players] to 1\nbroadcast [new game]' },
    { name: 'Friend', from: 'Buttons', x: -186, y: -92, costume: 'friend', costumes: ['friend'], code: 'when this sprite clicked\nset [players] to 2\nbroadcast [new game]' },
    { name: 'Robot', from: 'Buttons', x: -186, y: -130, costume: 'robot', costumes: ['robot'], code: 'when this sprite clicked\nset [players] to 3\nbroadcast [new game]' },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0 }, give: S(write, wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  write the side
end

define write the side :: fast
if <(players) = 1> then
  write [MOVES] at -230 144 size 54
  write (moves) at -230 118 size 80
  write [BEST] at -230 72 size 54
  if <(cards) = 16> then
    write (best small) at -230 46 size 80
  else
    write (best big) at -230 46 size 80
  end
else
  if <(players) = 3> then
    write [YOU] at -230 140 size 48
    write [ROBOT] at -230 78 size 48
  else
    write [ONE] at -230 140 size 48
    write [TWO] at -230 78 size 48
  end
  write (points one) at -182 138 size 80
  write (points two) at -182 76 size 80
end
if <(state) = [done]> then
  if <(players) = 1> then
    write [DONE!] at -226 8 size 62
  else
    if <(points one) = (points two)> then
      write [DRAW!] at -226 8 size 62
    end
    if <(points one) > (points two)> then
      write [TOP WINS] at -232 8 size 48
    end
    if <(points two) > (points one)> then
      write [LOW WINS] at -232 8 size 48
    end
  end
end` },
  ],
  steps: [
    { title: 'Pairs in a deck', do: 'Put each picture name twice into the list deck. The list open has a 0 for every card that lies face down.' },
    { title: 'A fair shuffle', do: 'Go from the last card to the second. Swap each one with a random card at its place or before it. Every order is then equally likely.', code: 'set [j] to (pick random 1 to (i))\nset [other] to (item (i) of [deck])\nreplace item (i) of [deck] with (item (j) of [deck])\nreplace item (j) of [deck] with (other)' },
    { title: 'Deal', do: 'Make one clone for each card. Column is (id - 1) mod columns, row is the floor of (id - 1) / columns. The card must not know more than its id.' },
    { title: 'Turn around', do: 'A flip shows four costumes: half, edge, half, picture. A card flips only if open and its costume do not fit together.' },
    { title: 'One turn', do: 'Choose, turn over, choose, turn over, wait a moment, compare. A pair stays open and you go on. Otherwise both go back to 0.', code: 'if <(item (first) of [deck]) = (item (second) of [deck])> then\n  change [left] by -1\nend' },
    { title: 'Moves and players', do: 'Alone you count moves and keep the best number for 16 and for 24 cards. With two players the turn changes after every miss: 3 minus turn.' },
    { title: 'What the robot knows', do: 'Whenever any card is turned over, the robot writes it into known, but only with a chance of 75 out of 100. Those holes make it human.' },
    { title: 'The robot plays', do: 'First it looks for a card whose partner it knows. If there is none, it guesses. For the second card it checks known again, then guesses.' },
  ],
  hints: ['A third card opens? Clicks may count only while state is pick.', 'You can click the same card twice? Ask whether open is still 0.', 'The robot is too clever? It must read known, never deck, for cards that are face down.', 'The robot guesses a card that is gone? Repeat the random number until open is 0.'],
  extra: ['Let keys change memory, so the robot gets smarter or sillier.', 'Add a peek button that shows all cards for one second, once per game.', 'Draw your own twelve pictures.'],
  goals: [
    { medal: 'bronze', step: 3, text: '16 cards make 8 pairs in random order', test: [...go, ['is', `clones("Card") === 16 && l("deck").length === 16`, 'There should be 16 cards.'], ['is', `new Set(${D}).size === 8 && ${D}.every((x) => ${D}.filter((y) => y === x).length === 2)`, 'Every picture should be there exactly twice.'], ['is', `${D}.filter((x, i, a) => i % 2 && a[i - 1] === x).length < 6`, 'The deck should be shuffled.']] },
    { medal: 'bronze', step: 4, text: 'A click turns a card and shows its picture', test: [...go, ['clickall', 'Card', '[4]'], ['wait', 0.5], ['is', `${OP}[4] === 1 && all("Card")[4].costume === ${D}[4]`, 'The card should show the picture from the deck.'], ['clickall', 'Card', '[4]'], ['wait', 0.4], ['is', `v("moves") == 0 && ${OP}.filter((x) => x).length === 1`, 'The same card must not count as the second one.']] },
    { medal: 'silver', step: 5, text: 'A pair stays open, other cards turn back', test: [...go, ...turn(pairJs), ['wait', 0.8], ['is', `${OP}.filter((x) => x).length === 2 && v("points one") == 1`, 'A pair should stay open and give a point.'], ...go, ...turn(missJs), ['wait', 1.2], ['is', `${OP}.filter((x) => x).length === 2 && v("moves") == 2`, 'Two different cards should turn back.'], ['is', 'all("Card").filter((c) => c.costume === "back").length === 14', 'And show their backs again.']] },
    { medal: 'silver', step: 6, text: 'With two players a miss changes the turn', test: [['wait', 0.3], ['key', '2', 0.1], ['wait', 0.4], ...go, ...turn(missJs), ['wait', 1.1], ['is', 'v("turn") == 2', 'After a miss the other one plays.'], ...go, ...turn(pairJs), ['wait', 0.9], ['is', 'v("points two") == 1 && v("turn") == 2', 'A pair gives a point, and the same player goes on.']] },
    { medal: 'gold', step: 6, text: 'All pairs found: the best number of moves is kept', test: [...go, ...Array(8).fill(0).flatMap(() => [...turn(pairJs), ['wait', 1.1]]), ['is', 'v("state") === "done" && v("best small") == 8', 'Eight moves are the best possible.'], ['key', 's', 0.1], ['wait', 0.4], ...go, ['is', 'clones("Card") === 24 && v("best big") == 0 && v("moves") == 0', 'S should deal 24 cards with their own best number.']] },
    { medal: 'gold', step: 8, text: 'The robot uses what it knows', test: [['wait', 0.3], ['key', '3', 0.1], ['wait', 0.4], ...go, ['is', `(l("known").splice(0, 16, ...${D}), true)`, 'The list known should have 16 items.'], ...turn(missJs), ['until', 'v("points two") == 8', 40, 'A robot that knows every card should find all pairs.'], ['until', 'v("state") === "done"', 5, 'Then the game should be over.']] },
    { medal: 'gold', step: 7, text: 'The robot forgets some cards', test: [['wait', 0.3], ['key', '3', 0.1], ['wait', 0.4], ...go, ['set', 'memory', 0], ...turn(missJs), ['is', 'l("known").every((x) => x == 0)', 'With memory 0 nothing may be written into known.'], ['until', 'v("turn") == 1 && v("state") === "pick"', 60, 'The robot should still play its turn.'], ['set', 'memory', 100], ...turn(missJs), ['is', 'l("known").filter((x) => x != 0).length > 1', 'With memory 100 it should know both cards.']] },
  ],
  play: [['wait', 0.3], ['key', 's', 0.1], ['wait', 0.2], ['key', '3', 0.1], ['wait', 0.4], ...go, ...turn(pairJs), ['wait', 1.1], ...turn(pairJs), ['wait', 1.1], ...turn(missJs), ['wait', 2.4], ['shot'], ...Array(12).fill(0).flatMap(() => [['until', 'v("state") === "done" || v("state") === "pick" && v("first") == 0', 90, 'the robot plays'], ['clickall', 'Card', `v("state") === "done" ? [] : [${pairJs}[0]]`], ['wait', 0.5], ['clickall', 'Card', `v("state") === "done" ? [] : [${D}.findIndex((x, i) => ${OP}[i] === 0 && x === ${D}[v("first") - 1])]`], ['wait', 1.5]]), ['is', 'v("state") === "done" && Number(v("points one")) + Number(v("points two")) === 12', 'a whole game against the robot'], ['shot'], ['key', '1', 0.1], ['wait', 0.4], ...go, ...turn(pairJs), ['wait', 0.2], ['shot'], ['flag'], ['wait', 0.4], ...go, ['is', 'v("moves") == 0 && clones("Card") === 16 && v("players") == 1', 'plays again']],
}
