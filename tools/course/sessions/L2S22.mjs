export default {
  id: 'L2S22', title: 'Patterns with clones', concept: 'Rows, columns and a number for every clone',
  goals: ['I can fill a grid with a loop inside a loop.', 'I can give each clone its own number and use it in a sum.', 'I can turn a clone\'s place or number into a color or a delay.'],
  hook: 'In a cinema your ticket says row 4, seat 9. With two small numbers anybody can find one chair among hundreds. Could clones have tickets too?',
  explain: [
    "A grid needs two loops. The **outer loop** makes the rows. For each row, the **inner loop** makes every clone in it. 8 rows with 8 columns are 64 clones from very few blocks.",
    "The place comes from the row and the column: **x = start + column times gap**, and **y = top - row times gap**. Change the gap once and the whole pattern grows.",
    "Give every clone a number of its own in a variable for this sprite only. Set the variable first, then create the clone, and the clone keeps that number for its whole life.",
    "Numbers make patterns. **mod** repeats: (row + column) mod 2 is 0, 1, 0, 1, like a chessboard. A wait of number times 0.05 seconds makes a wave, since each clone starts a little later than the one before."
  ],
  why: 'Tiles, brick walls, puzzle boards, crowds and light shows are all grids where each piece knows its number.',
  blocks: ['repeat ()', 'create clone of ()', 'when I start as a clone', '() mod ()', '() * ()', 'go to x: () y: ()', 'set () to ()'],
  examples: [
    { title: 'Rows and columns', code: 'when green flag clicked\nset [row] to 0\nrepeat 3\n  set [col] to 0\n  repeat 5\n    go to x: ((-120) + ((col) * 60)) y: ((80) - ((row) * 60))\n    create clone of [myself]\n    change [col] by 1\n  end\n  change [row] by 1\nend', note: 'col starts again at 0 for every new row. 3 times 5 is 15 clones.' },
    { title: 'Stripes with mod', code: 'when I start as a clone\nif <((col) mod 2) = 0> then\n  switch costume to [ball-a]\nelse\n  switch costume to [ball-e]\nend\nshow', note: 'Even columns get one color and odd columns get the other.' },
    { title: 'A wave from a number', code: 'when I start as a clone\nshow\nwait ((id) * 0.1) seconds\nrepeat 10\n  change y by 5\nend', note: 'Clone 1 starts after 0.1 seconds and clone 20 after 2 seconds.' }
  ],
  vocab: ['Row: a line from left to right.', 'Column: a line from top to bottom.', 'Nested loop: a loop inside another loop.', 'Id: a number that belongs to one clone only.'],
  teach: ['Seat the class in rows. Call "row 1, seat 2" and let that child stand. Write the sum for the place on the board.', 'Build one row with one loop. Then wrap a second loop around it and ask what must go back to 0.', 'Write row + column in each square of a small grid on paper. Color the even squares and see the chessboard appear.', 'Give the children numbers from 1 to 10. Each claps after number times one second. That is the wave.', 'For the dominoes, let the class invent another rule for the order, such as the distance from a corner.'],
  watch: ['Only the first row is full, because col is not set back to 0 at the start of each row.', 'All clones have the same number, since id was made for all sprites. Make it for this sprite only.', 'Every key press runs many times. Clones hear keys and messages too, so put the key scripts on another sprite.'],
  ask: ['How many clones do 6 rows of 7 make? 42.', 'Which numbers can something mod 3 give? 0, 1 and 2.', 'Why set id before create clone? The clone copies the value it has at that moment.'],
  support: 'Use a grid of 2 rows and 3 columns with a big gap, and write row and col under each dot on paper.',
  stretch: 'Leave out every clone in the middle, so that only a frame is left. Find the rule with row and col.',
  homework: 'Draw a pattern with 6 rows and 6 columns that uses mod 3. Write the rule for each of the three colors.',
  easy: {
    title: 'Chessboard of Dots', story: 'Sixty-four dots line up by themselves. The rule with mod colors them, and a click flips a dot.', how: 'Watch the board grow. Click dots to flip them and draw your own picture.',
    backdrops: ['Light'], vars: { row: 0, col: 0, dots: 0 }, show: ['dots'],
    sprites: [
      { name: 'Dot', from: 'Ball', x: 0, y: 0, size: 70, sounds: ['Pop', 'Tada'], costumes: ['ball-a', 'ball-e'], give: 'when green flag clicked\nhide\nset [dots] to 0', code: `
when green flag clicked
set [row] to 0
repeat 8
  set [col] to 0
  repeat 8
    go to x: ((-133) + ((col) * 38)) y: ((133) - ((row) * 38))
    if <(((row) + (col)) mod 2) = 0> then
      switch costume to [ball-a]
    else
      switch costume to [ball-e]
    end
    create clone of [myself]
    change [dots] by 1
    change [col] by 1
  end
  change [row] by 1
end
start sound [Tada]

when I start as a clone
set size to 20 %
show
repeat 5
  change size by 10
end

when this sprite clicked
start sound [Pop]
next costume
repeat 4
  change size by 6
end
repeat 4
  change size by -6
end` }
    ],
    steps: [
      { title: 'Build one row', do: 'Hide the dot. Repeat 8 times: go to the place for col, create a clone and add 1 to col.' },
      { title: 'Add the rows', do: 'Put it in another repeat 8. Set col to 0 at the start of each row and change row at the end.', code: 'repeat 8\n  set [col] to 0\n  repeat 8\n    create clone of [myself]\n    change [col] by 1\n  end\n  change [row] by 1\nend' },
      { title: 'Color by mod', do: 'Before the clone is made, test (row + col) mod 2. Pick the costume.', code: 'if <(((row) + (col)) mod 2) = 0> then\n  switch costume to [ball-a]\nelse\n  switch costume to [ball-e]\nend' },
      { title: 'Pop in', do: 'Each clone starts small, shows and grows to its full size.' },
      { title: 'Flip a dot', do: 'A click switches to the next costume with a sound and a small bounce.' }
    ],
    play: [['wait', 1], ['is', 'v("dots") > 10 && v("dots") < 64', 'the board grows'], ['wait', 3], ['is', 'clones("Dot") === 64 && v("dots") === 64', '64 dots'], ['is', 'all("Dot").filter((d) => d.costume === "ball-a").length === 32', 'half and half'], ['is', 'all("Dot")[0].costume !== all("Dot")[1].costume && all("Dot")[0].costume !== all("Dot")[8].costume', 'neighbors differ'], ['click', 'Dot', 27], ['wait', 0.5], ['is', 'all("Dot")[27].costume !== all("Dot")[0].costume && Math.round(all("Dot")[27].size) === 70', 'click flips one dot'], ['shot'], ['flag'], ['wait', 4], ['is', 'clones("Dot") === 64', 'plays again with 64']]
  },
  tough: {
    title: 'Domino Wall', story: 'Sixty dominoes wait for one push. But two of them are loose, and the wave will stop there. Find and fix them before you start it.', how: 'Press 1 for the snake or 2 for the middle-out pattern. Click the two pale dominoes to fix them. Press space to push.',
    backdrops: ['Blue Sky 2 ', 'Party'], vars: { fallen: 0, front: 0, state: 'building', pattern: 1, row: 0, col: 0, 'gap A': 0, 'gap B': 0 }, show: ['fallen'],
    sprites: [
      { name: 'Bell', x: 0, y: -135, size: 85, sounds: ['Ship Bell', 'Bonk'], code: `
when green flag clicked
switch backdrop to [Blue Sky 2 ]
set [pattern] to 1
broadcast [build]
forever
  if <(state) = [building]> then
    say [Building the wall...]
  end
  if <(state) = [ready]> then
    say [Fix the pale ones, then press space.]
  end
  if <(state) = [falling]> then
    say []
  end
  if <(state) = [stuck]> then
    say (join (join [Stopped after ] (fallen)) [. Press 1 or 2 to rebuild.])
  end
  if <(state) = [done]> then
    say [All 60! Press 1 or 2 to rebuild.]
  end
end

when [1] key pressed
if <not <<(state) = [building]> or <(state) = [falling]>>> then
  set [pattern] to 1
  switch backdrop to [Blue Sky 2 ]
  broadcast [build]
end

when [2] key pressed
if <not <<(state) = [building]> or <(state) = [falling]>>> then
  set [pattern] to 2
  switch backdrop to [Blue Sky 2 ]
  broadcast [build]
end

when [space] key pressed
if <(state) = [ready]> then
  set [front] to 0
  set [state] to [falling]
  broadcast [push]
  repeat until <<(front) > 61> or <(state) = [stuck]>>
    change [front] by 1
    wait 0.05 seconds
  end
  wait 0.4 seconds
  if <(state) = [falling]> then
    set [state] to [done]
    switch backdrop to [Party]
    start sound [Ship Bell]
    repeat 4
      turn right 20 degrees
      wait 0.1 seconds
      turn left 20 degrees
      wait 0.1 seconds
    end
  else
    start sound [Bonk]
  end
end` },
      { name: 'Domino', from: 'Paddle', x: 0, y: 0, size: 55, dir: 0, visible: false, sounds: ['Wood Tap', 'Snap'], vars: { id: 0, turn: 0, loose: 'no' }, code: `
when green flag clicked
hide
set [id] to 0

when I receive [build]
if <(id) > 0> then
  delete this clone
end
set [state] to [building]
set [fallen] to 0
set [gap A] to (pick random 8 to 28)
set [gap B] to (pick random 32 to 55)
set [row] to 0
repeat 4
  set [col] to 0
  repeat 15
    set [id] to ((((row) * 15) + (col)) + 1)
    create clone of [myself]
    set [id] to 0
    change [col] by 1
  end
  change [row] by 1
end
wait 0.2 seconds
set [state] to [ready]

when I start as a clone
point in direction 0
if <((row) mod 2) = 0> then
  go to x: ((-196) + ((col) * 28)) y: ((140) - ((row) * 62))
else
  go to x: ((196) - ((col) * 28)) y: ((140) - ((row) * 62))
end
set [color] effect to (((row) * 45) + ((col) * 2))
if <(pattern) = 1> then
  set [turn] to (id)
else
  set [turn] to (round ((([abs] of (x position)) / 4) + (row)))
end
set [loose] to [no]
if <<(id) = (gap A)> or <(id) = (gap B)>> then
  set [loose] to [yes]
  set [ghost] effect to 70
end
show

when this sprite clicked
if <<(loose) = [yes]> and <(state) = [ready]>> then
  set [loose] to [no]
  set [ghost] effect to 0
  start sound [Snap]
end

when I receive [push]
if <(id) > 0> then
  wait until <<(front) > (turn)> or <(state) = [stuck]>>
  if <(state) = [falling]> then
    if <(loose) = [yes]> then
      set [state] to [stuck]
    else
      start sound [Wood Tap]
      change [fallen] by 1
      repeat 5
        if <<(pattern) = 1> and <((round ((y position) / 62)) mod 2) = 0>> then
          turn right 14 degrees
        else
          if <<(pattern) = 2> and <(x position) > -1>> then
            turn right 14 degrees
          else
            turn left 14 degrees
          end
        end
      end
    end
  end
end` }
    ],
    steps: [
      { title: 'Give out the ids', do: 'Fill 4 rows of 15. The id is row times 15 plus col plus 1. Set it, create the clone, then set it back to 0 on the original.', code: 'set [id] to ((((row) * 15) + (col)) + 1)\ncreate clone of [myself]\nset [id] to 0' },
      { title: 'Lay a snake', do: 'Even rows count x from the left and odd rows from the right. The end of a row sits next to the start of the next one.' },
      { title: 'Work out the turn', do: 'In pattern 1 the turn is the id. In pattern 2 it is the distance from the middle, from the abs of x.' },
      { title: 'Send the wave', do: 'The bell raises front by 1 every 0.05 seconds. Each domino waits until front is bigger than its turn.', code: 'wait until <<(front) > (turn)> or <(state) = [stuck]>>' },
      { title: 'Make two loose', do: 'Pick two ids by random. Those clones are pale, and a click in the ready state fixes them.' },
      { title: 'Stop or finish', do: 'If a loose domino\'s turn comes, the state is stuck and the others stop waiting. If all 60 fall, ring the bell.' },
      { title: 'Rebuild safely', do: 'When build arrives, clones delete themselves and only the original, with id 0, makes new ones. The keys belong on the bell.' }
    ],
    hints: ['If the wall doubles when you rebuild, the clones build as well. Check id > 0 at the top and delete.', 'If dominoes fall in the wrong order, let each one say its turn and look for the mistake.', 'Rows start at 0, not at 1. Then the first row and the first column add nothing to the place.'],
    play: [['set', 'gap A', 20], ['set', 'gap B', 40], ['wait', 3], ['is', 'v("state") === "ready" && clones("Domino") === 60', '60 dominoes stand'], ['is', 'new Set(all("Domino").map((d) => d.x + "," + d.y)).size === 60', 'each has its own place'], ['is', 'all("Domino").filter((d) => d.ghost === 70).length === 2', 'two are loose'], ['key', 'space', 0.1], ['wait', 2.5], ['is', 'v("state") === "stuck" && v("fallen") === 19', 'the wave stops at the gap'], ['key', '1', 0.1], ['set', 'gap A', 20], ['set', 'gap B', 40], ['wait', 3], ['is', 'clones("Domino") === 60 && v("fallen") === 0', 'rebuilds without doubles'], ['click', 'Domino', 19], ['click', 'Domino', 39], ['is', 'all("Domino").every((d) => d.ghost === 0)', 'clicks fix them'], ['key', 'space', 0.1], ['wait', 2.2], ['is', 'v("fallen") > 15 && v("fallen") < 45 && all("Domino")[0].dir !== 0 && all("Domino")[59].dir === 0', 'they fall in order'], ['shot'], ['wait', 5], ['is', 'v("fallen") === 60 && v("state") === "done" && backdrop() === "Party"', 'all fall'], ['key', '2', 0.1], ['set', 'gap A', 0], ['set', 'gap B', 0], ['wait', 3], ['key', 'space', 0.1], ['wait', 0.6], ['is', 'all("Domino")[7].dir !== 0 && all("Domino")[0].dir === 0', 'pattern 2 starts in the middle'], ['wait', 4.5], ['is', 'v("fallen") === 60', 'pattern 2 falls too'], ['flag'], ['wait', 3], ['is', 'clones("Domino") === 60 && v("fallen") === 0', 'plays again']]
  },
  questions: [
    { l: 1, q: 'What does the inner loop make in a grid?', a: ['The clones of one row', 'All the rows', 'The colors', 'Only the first clone'], why: 'For each round of the outer loop, the inner loop fills one row.' },
    { l: 1, q: 'What is 7 mod 2?', code: 'say ((7) mod 2)', prove: ['s("Cat").saying'], a: ['1', '3', '3.5', '0'], why: 'mod is what is left over: 7 is 3 times 2 with 1 left.' },
    { l: 1, q: 'How do you give each clone its own id?', a: ['A variable for this sprite only', 'A new costume for each clone', 'A variable for all sprites', 'A message with a number'], why: 'Then every clone carries its own copy.' },
    { l: 1, q: 'How many clones do 5 rows with 9 columns need?', a: ['45', '14', '59', '40'], why: '5 times 9 is 45.' },
    { l: 2, q: 'What is the x of column 4?', code: 'set [col] to 4\nset [place] to ((-100) + ((col) * 30))', prove: ['v("place")'], a: ['20', '-70', '120', '-96'], why: '4 times 30 is 120, and -100 plus 120 is 20.' },
    { l: 2, q: 'What is wrong with this grid?', code: 'set [row] to 0\nset [col] to 0\nrepeat 4\n  repeat 6\n    create clone of [myself]\n    change [col] by 1\n  end\n  change [row] by 1\nend', a: ['col never goes back to 0', 'row never changes', 'There are too few clones', 'The loops are swapped'], why: 'Row 2 starts at column 6, and so on. Set col to 0 before the inner loop.' },
    { l: 2, q: 'Which numbers can (id) mod 3 give?', a: ['0, 1 and 2', '1, 2 and 3', '0 and 1', '0, 1, 2 and 3'], why: 'What is left after dividing by 3 is always smaller than 3.' },
    { l: 2, q: 'When does clone 30 start to move?', code: 'when I start as a clone\nwait ((id) * 0.1) seconds\nchange y by 40', a: ['After 3 seconds', 'After 30 seconds', 'After 0.1 seconds', 'At once'], why: '30 times 0.1 is 3.' },
    { l: 2, q: 'How many dots are blue?', code: 'set [blue] to 0\nset [n] to 0\nrepeat 10\n  if <((n) mod 3) = 0> then\n    change [blue] by 1\n  end\n  change [n] by 1\nend', prove: ['v("blue")'], a: ['4', '3', '5', '10'], why: 'n goes from 0 to 9, and 0, 3, 6 and 9 leave nothing over.' },
    { l: 3, q: 'What is the id in row 3, column 2, when each row has 10 and both start at 0?', code: 'set [row] to 3\nset [col] to 2\nset [id] to ((((row) * 10) + (col)) + 1)', prove: ['v("id")'], a: ['33', '32', '23', '6'], why: 'Three full rows are 30, then column 2 plus 1 makes 33.' },
    { l: 3, q: 'Which rule colors only the frame of an 8 by 8 board? Rows and columns go from 0 to 7.', a: ['row or col is 0 or 7', 'row + col is 7', 'row and col are both 0', '(row + col) mod 7 = 0'], why: 'The first and last rows and columns make the frame.' },
    { l: 3, q: 'A key press should build 20 clones. On the second press there are far more. Why?', code: 'when [b] key pressed\nrepeat 20\n  create clone of [myself]\nend', a: ['The clones hear the key and build too', 'The key was pressed for too long', 'repeat 20 runs once more each time', 'The original was made two times'], why: 'Key hats start in every clone. Put the key on another sprite, or check the id.' },
    { l: 3, q: 'How many squares get a dot?', code: 'set [n] to 0\nset [row] to 0\nrepeat 4\n  set [col] to 0\n  repeat 4\n    if <(row) > (col)> then\n      change [n] by 1\n    end\n    change [col] by 1\n  end\n  change [row] by 1\nend', prove: ['v("n")'], a: ['6', '10', '8', '16'], why: 'Row 0 has none, row 1 has 1, row 2 has 2 and row 3 has 3.' },
    { l: 3, q: 'You want a wave that starts in the middle column and runs to both sides. What sets the wait?', a: ['The distance from the middle column', 'The id from 1 to the last', 'The row times the column', 'A random number for each one'], why: 'Clones at the same distance on both sides then start at the same moment.' }
  ]
}
