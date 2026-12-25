import { C, lite, pic } from '../../art/draw.mjs'
import { card, button, put } from './kit6.mjs'
import { cast } from '../../art/cast.mjs'
const X = [-86, 0, 86], pos = (n) => ({ x: X[(n - 1) % 3], y: [76, -10, -96][Math.floor((n - 1) / 3)] }), LINES = ['123', '456', '789', '147', '258', '369', '159', '357']
const room = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#35256B', '#1C1240']); p.circ(70, 60, 140, ['rgba(56,189,248,0.25)', 'rgba(56,189,248,0)', 'glow']).circ(420, 320, 160, ['rgba(255,106,198,0.25)', 'rgba(255,106,198,0)', 'glow']); p.rect(106, 56, 268, 268, 24, 'rgba(10,5,35,0.55)', '#8B72FF', 3); p.rect(10, 118, 88, 150, 16, 'rgba(56,189,248,0.16)', C.sky, 2.5).rect(382, 118, 88, 150, 16, 'rgba(255,106,198,0.16)', C.pink, 2.5) })
const sq = (n) => ({ name: `Square ${n}`, from: 'Mark', costumes: ['empty', 'x', 'o'], ...pos(n), sounds: ['Pop', 'Tap Snare'], code: `
when this sprite clicked
if <<(state) = [play]> and <(item ${n} of [board]) = 0>> then
  if <<(turn) = [x]> or <(players) = 2>> then
    set [pick] to ${n}
  end
end

when green flag clicked
forever
  switch costume to ((item ${n} of [board]) + 1)
  if <<(state) = [over]> and <(item (win line) of [lines]) contains [${n}] ?>> then
    set size to 108 %
    change [color] effect by 12
    set [brightness] effect to 30
  else
    set size to 100 %
    clear graphic effects
  end
end` })
const BOARD = `l('board').map(Number)`, click = (n) => [['click', `Square ${n}`], ['wait', 0.45]], two = ['key', '2', 0.1], SUM = `${JSON.stringify(LINES)}.map((k) => [...k].reduce((a, c) => a + ${BOARD}[c - 1], 0))`
const wait = ['until', '(v("turn") === "x" && v("state") === "play") || v("state") === "over"', 5, 'The robot should answer within some seconds.']
export default {
  id: 'L1S41', title: 'Three in a Row', idea: 'X counts 1 and O counts 5. Then one small sum tells everything about a line: 3 is won by X, 15 by O, and 10 means that O can win right now.',
  story: 'Nine squares, two players, best of five. Your robot rival knows four rules and never sleeps. On Easy it dreams, on Medium it wakes up, on Hard you can only hope for a draw.', how: 'Click a square. Keys 1 and 2: one or two players. E, M and H choose Easy, Medium or Hard. Space starts the next round.',
  power: [['(item 5 of [board])', 'one line of a list: here what is in square 5'], ['replace item 5 of [board] with (1)', 'writes something new into this line'], ['<(word) contains [5] ?>', 'yes, if the text has this sign in it']],
  art: { Banner: { costumes: { x: card(300, 62, (p) => p.text('Pixel wins the round!', 150, 39, 24, '#9BE4FF')), o: card(300, 62, (p) => p.text('Golem wins the round!', 150, 39, 24, '#FFB3E2')), draw: card(300, 62, (p) => p.text('A draw!', 150, 39, 26, '#FFE27A')), 'x all': card(340, 62, (p) => p.text('Pixel wins the match!', 170, 40, 27, '#9BE4FF')), 'o all': card(340, 62, (p) => p.text('Golem wins the match!', 170, 40, 27, '#FFB3E2')) } }, Level: { costumes: { easy: button('Easy', C.mint, 84, 34, 19), medium: button('Medium', C.orange, 84, 34, 17), hard: button('Hard', C.red, 84, 34, 19), two: button('2 players', C.sky, 84, 34, 15) } }, 'Small Golem': { costumes: { calm: pic(90, 76, (p) => put(p, cast.Golem.costumes['golem-calm'], 45, 44, 0.48)), angry: pic(90, 76, (p) => put(p, cast.Golem.costumes['golem-angry'], 45, 44, 0.48)), hurt: pic(90, 76, (p) => put(p, cast.Golem.costumes['golem-hurt'], 45, 44, 0.48)) } } },
  scenes: { 'Game Room': room }, backdrops: ['Game Room'],
  vars: { state: 'play', turn: 'x', pick: 0, moves: 0, players: 1, level: 3, 'x wins': 0, 'o wins': 0, rounds: 0, 'win line': 0, want: 0, k: 0, n: 0, last: '' },
  lists: { board: Array(9).fill(0), sums: Array(8).fill(0), lines: LINES },
  show: [{ name: 'x wins', x: 12, y: 58 }, { name: 'o wins', x: 388, y: 58 }],
  stage: { sounds: ['Win', 'Lose', 'Magic Spell'], code: `
when green flag clicked
set [x wins] to 0
set [o wins] to 0
set [rounds] to 0
set [state] to [new]
forever
  if <(state) = [new]> then
    set [k] to 1
    repeat 9
      replace item (k) of [board] with 0
      change [k] by 1
    end
    set [moves] to 0
    set [win line] to 0
    set [pick] to 0
    set [last] to []
    if <((rounds) mod 2) = 0> then
      set [turn] to [x]
    else
      set [turn] to [o]
    end
    set [state] to [play]
  end
  if <<(state) = [play]> and <(pick) > 0>> then
    if <(turn) = [x]> then
      replace item (pick) of [board] with 1
    else
      replace item (pick) of [board] with 5
    end
    start sound [Magic Spell]
    set [state] to [check]
    set [pick] to 0
    change [moves] by 1
    replace item 1 of [sums] with (((item 1 of [board]) + (item 2 of [board])) + (item 3 of [board]))
    replace item 2 of [sums] with (((item 4 of [board]) + (item 5 of [board])) + (item 6 of [board]))
    replace item 3 of [sums] with (((item 7 of [board]) + (item 8 of [board])) + (item 9 of [board]))
    replace item 4 of [sums] with (((item 1 of [board]) + (item 4 of [board])) + (item 7 of [board]))
    replace item 5 of [sums] with (((item 2 of [board]) + (item 5 of [board])) + (item 8 of [board]))
    replace item 6 of [sums] with (((item 3 of [board]) + (item 6 of [board])) + (item 9 of [board]))
    replace item 7 of [sums] with (((item 1 of [board]) + (item 5 of [board])) + (item 9 of [board]))
    replace item 8 of [sums] with (((item 3 of [board]) + (item 5 of [board])) + (item 7 of [board]))
    set [k] to 1
    repeat 8
      if <(item (k) of [sums]) = 3> then
        set [win line] to (k)
        set [last] to [x]
      end
      if <(item (k) of [sums]) = 15> then
        set [win line] to (k)
        set [last] to [o]
      end
      change [k] by 1
    end
    if <<(win line) = 0> and <(moves) = 9>> then
      set [last] to [draw]
    end
    if <(turn) = [x]> then
      set [turn] to [o]
    else
      set [turn] to [x]
    end
    if <(last) = []> then
      set [state] to [play]
    else
      set [state] to [over]
      change [rounds] by 1
      if <(last) = [x]> then
        change [x wins] by 1
        start sound [Win]
      end
      if <(last) = [o]> then
        change [o wins] by 1
        start sound [Lose]
      end
    end
  end
end

when [space] key pressed
if <(state) = [over]> then
  if <<(x wins) = 3> or <(o wins) = 3>> then
    set [x wins] to 0
    set [o wins] to 0
    set [rounds] to 0
  end
  set [state] to [new]
end

when [1] key pressed
set [players] to 1

when [2] key pressed
set [players] to 2

when [e] key pressed
set [level] to 1
set [players] to 1

when [m] key pressed
set [level] to 2
set [players] to 1

when [h] key pressed
set [level] to 3
set [players] to 1` },
  sprites: [
    ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(sq),
    { name: 'Pixel', from: 'Pixel', costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], x: -186, y: -12, code: `
when green flag clicked
forever
  if <<(last) = [x]> and <(state) = [over]>> then
    switch costume to [pixel-cheer]
  else
    if <<(last) = [o]> and <(state) = [over]>> then
      switch costume to [pixel-hurt]
    else
      switch costume to [pixel-idle]
    end
  end
  if <<(turn) = [x]> and <(state) = [play]>> then
    set size to 108 %
    set y to -6
    wait 0.3 seconds
    set y to -12
    wait 0.3 seconds
  else
    set size to 92 %
    set y to -12
  end
end` },
    { name: 'Golem', from: 'Small Golem', x: 186, y: -14, sounds: ['Boing'], code: `
when green flag clicked
forever
  if <<(last) = [x]> and <(state) = [over]>> then
    switch costume to [hurt]
  else
    if <(turn) = [o]> then
      switch costume to [angry]
    else
      switch costume to [calm]
    end
  end
end

when green flag clicked
forever
  if <<<(state) = [play]> and <(turn) = [o]>> and <<(players) = 1> and <(pick) = 0>>> then
    think [Hm...] for 0.7 seconds
    set [n] to 0
    set [want] to 10
    if <(level) > 1> then
      repeat 2
        set [k] to 1
        repeat until <(k) > 8>
          if <<(n) = 0> and <(item (k) of [sums]) = (want)>> then
            set [n] to (letter 1 of (item (k) of [lines]))
            if <not <(item (n) of [board]) = 0>> then
              set [n] to (letter 2 of (item (k) of [lines]))
            end
            if <not <(item (n) of [board]) = 0>> then
              set [n] to (letter 3 of (item (k) of [lines]))
            end
          end
          change [k] by 1
        end
        set [want] to 2
      end
    end
    if <<(level) = 3> and <(n) = 0>> then
      if <(item 5 of [board]) = 0> then
        set [n] to 5
      else
        if <<<(moves) = 3> and <(item 5 of [board]) = 5>> and <<(item 7 of [sums]) = 7> or <(item 8 of [sums]) = 7>>> then
          set [n] to 2
        end
        if <<(n) = 0> and <<(item 1 of [board]) = 0> and <<(item 2 of [board]) = 1> or <(item 4 of [board]) = 1>>>> then
          set [n] to 1
        end
        if <<(n) = 0> and <<(item 9 of [board]) = 0> and <<(item 6 of [board]) = 1> or <(item 8 of [board]) = 1>>>> then
          set [n] to 9
        end
        if <<(n) = 0> and <(item 3 of [board]) = 0>> then
          set [n] to 3
        end
        if <<(n) = 0> and <(item 7 of [board]) = 0>> then
          set [n] to 7
        end
        if <<(n) = 0> and <(item 1 of [board]) = 0>> then
          set [n] to 1
        end
        if <<(n) = 0> and <(item 9 of [board]) = 0>> then
          set [n] to 9
        end
      end
    end
    if <(n) = 0> then
      set [n] to (pick random 1 to 9)
      repeat until <(item (n) of [board]) = 0>
        set [n] to (pick random 1 to 9)
      end
    end
    set [pick] to (n)
    start sound [Boing]
    wait until <not <(turn) = [o]>>
  end
end` },
    { name: 'Level Sign', from: 'Level', costume: 'hard', x: 0, y: 156, sounds: ['Pop'], code: `
when green flag clicked
forever
  if <(players) = 2> then
    switch costume to [two]
  else
    switch costume to (level)
  end
end

when this sprite clicked
start sound [Pop]
if <(players) = 2> then
  set [players] to 1
  set [level] to 1
else
  if <(level) = 3> then
    set [players] to 2
  else
    change [level] by 1
  end
end` },
    { name: 'Banner', from: 'Banner', x: 0, y: -159, size: 72, visible: false, code: `
when green flag clicked
hide
forever
  if <(state) = [over]> then
    switch costume to (last)
    if <(x wins) = 3> then
      switch costume to [x all]
    end
    if <(o wins) = 3> then
      switch costume to [o all]
    end
    show
  else
    hide
  end
end` },
  ],
  steps: [
    { title: 'Nine numbers', do: 'The list board has nine lines, one for each square. 0 is empty, 1 is an X, 5 is an O. The costume is that number plus 1. There is no costume 6, so Scratch counts on from the start and lands on 3, the O.', code: 'switch costume to ((item 1 of [board]) + 1)' },
    { title: 'A click is only a wish', do: 'A click writes the number of the square into pick. It does so only if the square is empty and it is your turn. The Stage does the rest: write 1 or 5, change the turn.' },
    { title: 'Eight sums', do: 'After every move add up the three numbers of each line: three rows, three columns, two diagonals. Write them into the list sums.', code: 'replace item 1 of [sums] with (((item 1 of [board]) + (item 2 of [board])) + (item 3 of [board]))' },
    { title: 'Who has won?', do: 'A sum of 3 can only be three X. A sum of 15 can only be three O. Nine moves and no such sum is a draw. Remember which line it was.' },
    { title: 'Light it up', do: 'The list lines knows the squares of each line, such as 159. A square that is part of the winning line shines and grows.' },
    { title: 'A robot that can win', do: 'It is the turn of O. Look for a sum of 10: two O and one empty square. Take the empty one. This rule comes first.' },
    { title: 'A robot that blocks', do: 'No 10? Look for a sum of 2. That is where X would win next. The same search again with another number, so use a repeat 2 and change want.' },
    { title: 'Center and corners', do: 'Nothing to win and nothing to block: take the center, then a corner. If X sits in two opposite corners, take a side instead. That trick is worth a lot.' },
    { title: 'Three levels', do: 'Easy only plays by luck. Medium wins and blocks. Hard uses all rules. Play ten rounds against each one.' },
    { title: 'Best of five', do: 'Count the rounds of both. The other side starts the next round. Three wins end the match, then space starts a new one.' },
  ],
  hints: ['Two marks appear at once? pick must go back to 0 right after it was used.', 'The robot plays in a full square? Ask all three squares of the line which one is 0.', 'It blocks instead of winning? The search for 10 must be finished before the search for 2 begins.', 'A line is won but nothing happens? Show the list sums and count by hand.', 'The robot waits for ever? Look what turn and pick are.'],
  extra: ['Let the loser of a round choose the picture of the next mark.', 'Add a hint key that shows your best square with the same rules.', 'Take one rule away from Hard. Find out how it can be beaten now.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Two players put X and O in turn, never in a full square', test: [['wait', 0.4], two, ...click(5), ['is', `${BOARD}[4] === 1 && s('Square 5').costume === 'x'`, 'The first click should put an X.'], ...click(5), ...click(1), ['is', `${BOARD}[4] === 1 && ${BOARD}[0] === 5 && s('Square 1').costume === 'o'`, 'A full square must stay as it is, then O is next.']] },
    { medal: 'silver', step: 4, text: 'All 8 lines are found', test: [['wait', 0.4], two, ...LINES.flatMap((k, i) => { const x = [...k].map(Number), o = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !x.includes(n)); const order = [x[0], o[0], x[1], o[1], x[2]]; return [...order.flatMap((n) => click(n)), ['is', `v("state") === "over" && ${SUM}[${i}] >= 3 && Number(v("win line")) === ${i + 1}`, `The line ${k} should win the round.`], ['set', 'x wins', 0], ['set', 'o wins', 0], ['key', 'space', 0.1], ['wait', 0.6]].filter(Boolean) })] },
    { medal: 'silver', step: 4, text: 'A full board without a line is a draw', test: [['wait', 0.4], two, ...[1, 2, 3, 5, 4, 6, 8, 7, 9].flatMap(click), ['is', 'v("state") === "over" && v("last") === "draw" && v("x wins") === 0 && v("o wins") === 0', 'Nine marks without a line should be a draw for nobody.']] },
    { medal: 'silver', step: 6, text: 'The robot wins when it can', test: [['wait', 0.4], two, ...[4, 1, 7, 2, 9].flatMap(click), ['key', 'm', 0.1], wait, ['is', `${BOARD}[2] === 5 && v('last') === 'o'`, 'O has 1 and 2, so the robot should take 3 and win.']] },
    { medal: 'gold', step: 7, text: 'The robot blocks you', test: [['wait', 0.4], two, ...[1, 9, 2].flatMap(click), ['key', 'm', 0.1], wait, ['is', `${BOARD}[2] === 5`, 'X has 1 and 2, so the robot must take 3.'], two, ...click(4), ['key', 'm', 0.1], wait, ['is', `${BOARD}[6] === 5 || v('last') === 'o'`, 'Now X has 1 and 4: the robot must take 7, or win.']] },
    { medal: 'gold', step: 9, text: 'Hard never loses to a random player', test: [['wait', 0.4], ['key', 'h', 0.1], ['bot', `(() => { if (v('state') === 'over') { return Math.floor(time() * 6) % 2 ? ['space'] : [] } if (v('state') === 'play' && v('turn') === 'x' && v('pick') === 0 && Math.floor(time() * 10) % 4 === 0) { const f = ${BOARD}.map((q, i) => (q ? 0 : i + 1)).filter(Boolean), n = f[Math.floor(time() * 977) % f.length], q = n && s('Square ' + n); if (q) return { mouse: [q.x, q.y, true] } } return { mouse: [230, 170, false] } })()`, 55, 'v("o wins") === 3 || v("x wins") > 0'], ['is', 'v("x wins") === 0 && v("rounds") > 2', 'On Hard random clicks must never win against the robot.']] },
    { medal: 'gold', step: 10, text: 'Three rounds win the match, then it starts new', test: [['wait', 0.4], two, ['set', 'x wins', 2], ...[1, 4, 2, 5, 3].flatMap(click), ['wait', 0.2], ['is', 'v("x wins") === 3 && s("Banner").visible && s("Banner").costume === "x all"', 'The third win should win the match.'], ['key', 'space', 0.1], ['wait', 0.6], ['is', `v('x wins') === 0 && ${BOARD}.every((q) => q === 0) && v('state') === 'play'`, 'Space should start a new match with an empty board.']] },
  ],
  play: [['wait', 0.5], ...click(1), wait, ...click(9), wait, ['wait', 0.2], ['shot'], two, ['set', 'state', 'new'], ['wait', 0.6], ...[1, 4, 5, 7, 9].flatMap(click), ['wait', 0.4], ['is', 'v("win line") === 7', 'diagonal'], ['shot'], ['set', 'o wins', 2], ['key', 'space', 0.1], ['wait', 0.6], ['key', 'h', 0.1], ['key', 'e', 0.1], ...[1].flatMap(click), ['flag'], ['wait', 0.4], ['is', `${BOARD}.every((q) => q === 0) && v('x wins') === 0`, 'plays again cleanly']],
}
void lite
