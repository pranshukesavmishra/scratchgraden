export default {
  id: 'L1S30', title: 'Keeping score', concept: 'Variables: set, change, reset and show',
  goals: ['I can make a variable and explain what it remembers.', 'I can use set to start fresh and change to add.', 'I can compare a variable with a number to give a bonus.'],
  hook: 'Write a number on a sticky note, cross it out and write a new one. The note always shows the newest number. A variable is a sticky note inside your project.',
  explain: [
    "A **variable** is a box with a name that holds one value. You choose the name, such as score. Whenever a script needs the value, it looks into the box.",
    "**set score to 0** throws the old value away and writes 0. **change score by 1** takes the old value and adds 1. A minus number takes away. If you mix them up, your score is stuck at 1 or never goes back to 0.",
    "A variable keeps its value when the project stops. So a game must **reset** it: put set score to 0 under the green flag. If you leave out the reset on purpose, you get a best score that lives on.",
    "A variable is a round block, so it can be compared. **score > 9** becomes true as soon as the score is 10 or more. That is how a game notices a bonus."
  ],
  why: 'Points, coins, lives, steps and seconds are all variables. As soon as a game can remember numbers, it can have goals.',
  blocks: ['set () to ()', 'change () by ()', 'show variable ()', 'hide variable ()', '() > ()', 'if <> then', 'when this sprite clicked'],
  examples: [
    { title: 'Count the jumps', code: 'when green flag clicked\nset [jumps] to 0\n\nwhen [space] key pressed\nchange [jumps] by 1\nchange y by 50\nwait 0.2 seconds\nchange y by -50', note: 'The flag resets the box, and each jump adds one.' },
    { title: 'Tell the number', code: 'when [c] key pressed\nsay (join [Shells found: ] (shells))', note: 'join puts words in front of the value.' },
    { title: 'A best score', code: 'when [e] key pressed\nif <(score) > (best)> then\n  set [best] to (score)\nend', note: 'best is replaced only when the new score is higher.' }
  ],
  vocab: ['Variable: a named box that remembers one value.', 'Set: put a new value in and forget the old one.', 'Change: add to the value that is already there.', 'Reset: give a variable its starting value again.'],
  teach: ['Play the box game with a cup and counters. Call out set to 3, change by 2, change by minus 1, and let the child change what is in the cup.', 'Make a variable called score and keep it visible on the stage. Click lone set and change blocks and watch the number.', 'Leave out the reset and play twice. The second game starts with old points. Ask where the fix belongs.', 'Build the best score together. Ask why it must not be reset at the flag.'],
  watch: ['set score to 1 is used in place of change score by 1, so the score never gets past 1.', 'The reset is inside the forever loop, so the score jumps back to 0 all the time.', 'The box next to the variable is not ticked, so the child thinks that nothing is counted.'],
  ask: ['Score is 7. What is it after set to 2? It is 2.', 'Score is 7. What is it after change by 2? It is 9.', 'Why does a best score need no reset? It should last from game to game.'],
  support: 'Put two sentence cards next to the screen: set means write a new number, change means add to it. The child reads the card before choosing the block.',
  stretch: 'Add a combo variable: each berry picked within two seconds of the last one is worth one point more.',
  homework: 'Look for three numbers at home that change during the day, such as the time on a clock or the pages you have read. Give each one a good variable name.',
  easy: {
    title: 'Cookie Counter', story: 'The monkey baker counts every cookie you wrap. Click fast and see how many you can do.', how: 'Click the cookie. Press R to count from 0 again.',
    backdrops: ['Room 1'], vars: { cookies: 0 }, show: ['cookies'],
    sprites: [
      { name: 'Cookie', from: 'Fortune Cookie', x: 40, y: -30, size: 230, sounds: ['Crunch'], give: 'when this sprite clicked\nstart sound [Crunch]', code: `
when green flag clicked
set [cookies] to 0
set size to 230 %

when this sprite clicked
change [cookies] by 1
set size to 250 %
wait 0.1 seconds
set size to 230 %

when [r] key pressed
set [cookies] to 0` },
      { name: 'Baker', from: 'Monkey', x: -165, y: -80, size: 85, sounds: ['Tada'], code: `
when green flag clicked
say [Let us count!]
wait until <(cookies) > 9>
switch costume to [monkey-b]
start sound [Tada]
say [Ten cookies! Do not stop!]
wait until <(cookies) > 24>
say [25! You are a master wrapper!]` }
    ],
    steps: [
      { title: 'Make the box', do: 'In Variables, make a variable called cookies and leave its box ticked so that you can see it.' },
      { title: 'Start at zero', do: 'On the cookie, set cookies to 0 when the flag is clicked.', code: 'when green flag clicked\nset [cookies] to 0' },
      { title: 'Count a click', do: 'When the cookie is clicked, change cookies by 1. The crunch sound is already there.' },
      { title: 'Show the click', do: 'Make the cookie a bit bigger for 0.1 seconds, so each click can be seen.' },
      { title: 'Let the baker watch', do: 'The baker waits until cookies is greater than 9 and then cheers. Add a second goal for 25.', code: 'wait until <(cookies) > 9>' }
    ],
    play: [['is', 'v("cookies") === 0', 'starts at 0'], ['click', 'Cookie'], ['is', 'v("cookies") === 1', 'one click, one cookie'], ['wait', 0.2], ['click', 'Cookie'], ['wait', 0.3], ['is', 'v("cookies") === 2 && Math.round(s("Cookie").size) === 230', 'counts on'], ['set', 'cookies', 9], ['click', 'Cookie'], ['wait', 0.1], ['shot'], ['is', 's("Baker").saying.startsWith("Ten")', 'cheers at ten'], ['key', 'r'], ['is', 'v("cookies") === 0', 'R resets']]
  },
  tough: {
    title: 'Berry Farm', story: 'It is harvest time for 40 seconds. Red berries grow often, blue ones are rare and golden ones vanish almost at once. For every 10 points the basket adds a bonus.', how: 'Click berries: red 1, blue 2, gold 5. Each time you pass 10, 20, 30 and so on you get 3 bonus points.',
    backdrops: ['Farm', 'Hay Field'], vars: { score: 0, 'next bonus': 10, best: 0 }, show: ['score', 'next bonus', 'best'],
    stage: { code: `
when green flag clicked
switch backdrop to [Farm]
wait 40 seconds
switch backdrop to [Hay Field]` },
    sprites: [
      ...[
        ['Red Berry', 'strawberry-a', 'Strawberry', 0, 60, '0.5 to 1.5', 1.6, 1, 'Pop'],
        ['Blue Berry', 'ball-b', 'Ball', 0, 90, '2.0 to 4.0', 1.2, 2, 'Pop'],
        ['Golden Berry', 'strawberry-a', 'Strawberry', 35, 70, '5.0 to 9.0', 0.9, 5, 'Magic Spell']
      ].map(([name, costume, from, col, size, range, stay, value, snd], i) => ({ name, from, costume, x: [-60, 40, 140][i], y: [-90, -130, -70][i], size, sounds: [snd], code: `
when green flag clicked
set [color] effect to ${col}
forever
  hide
  wait (pick random ${range}) seconds
  go to x: (pick random -100 to 220) y: (pick random -150 to -20)
  set size to 10 %
  show
  repeat 5
    change size by ${(size - 10) / 5}
  end
  wait ${stay} seconds
end

when this sprite clicked
start sound [${snd}]
change [score] by ${value}
hide

when backdrop switches to [Hay Field]
stop [other scripts in sprite]
hide` })),
      { name: 'Basket', from: 'Bowl', x: -190, y: -140, size: 150, sounds: ['Coin', 'Tada'], code: `
when green flag clicked
set [score] to 0
set [next bonus] to 10
say []
forever
  if <not <(score) < (next bonus)>> then
    start sound [Coin]
    change [score] by 3
    change [next bonus] by 10
    say [Bonus! 3 more points] for 1 seconds
  end
end

when backdrop switches to [Hay Field]
stop [other scripts in sprite]
start sound [Tada]
say (join [Harvest over! Points: ] (score))
if <(score) > (best)> then
  set [best] to (score)
  say (join [New best harvest: ] (score))
end` }
    ],
    steps: [
      { title: 'Make three variables', do: 'You need score, next bonus and best. At the flag, set score to 0 and next bonus to 10. Leave best alone.' },
      { title: 'Grow the red berry', do: 'Loop: hide, wait a random time, go to a random place in the field, show, grow and wait a moment.', code: 'go to x: (pick random -100 to 220) y: (pick random -150 to -20)' },
      { title: 'Pick it', do: 'When the berry is clicked, play a sound, add its value to the score and hide it.' },
      { title: 'Plant two more', do: 'Duplicate the berry. Blue is worth 2 and waits longer. Gold is worth 5 and stays only a short time.' },
      { title: 'Give the bonus', do: 'The basket compares score and next bonus again and again. When the score has reached it, add 3 points and move the next bonus up by 10.', code: 'if <not <(score) < (next bonus)>> then\n  change [score] by 3\n  change [next bonus] by 10\nend' },
      { title: 'End the harvest', do: 'The stage waits 40 seconds and switches the backdrop. The berries stop and hide.' },
      { title: 'Keep the best score', do: 'At the end, replace best only if the new score is higher. Play twice to test it.' }
    ],
    hints: ['Why not test score = 10? A berry worth 5 can jump from 8 to 13 and miss it. Not less than catches both.', 'If the bonus comes again and again, next bonus is not moving up.', 'best must not be set to 0 at the green flag, or you lose the record.'],
    play: [['is', 'v("score") === 0 && v("next bonus") === 10', 'resets'], ['wait', 2.5], ['put', 'Red Berry', 30, -60], ['is', '["Red Berry", "Blue Berry", "Golden Berry"].every((n) => s(n).x >= -101 && s(n).y <= -19)', 'berries grow in the field'], ['set', 'score', 8], ['wait', 0.1], ['is', 'v("score") === 8', 'no bonus at 8'], ['set', 'score', 13], ['wait', 0.2], ['is', 'v("score") === 16 && v("next bonus") === 20', 'one bonus even when 10 is jumped over'], ['shot'], ['wait', 1.5], ['is', 'v("score") === 16 && s("Basket").saying === ""', 'the bonus comes once'], ['wait', 37], ['is', 'backdrop() === "Hay Field" && v("best") === 16', 'best is saved'], ['is', '!s("Red Berry").visible && !s("Golden Berry").visible', 'berries are gone'], ['flag'], ['is', 'v("score") === 0 && v("best") === 16 && backdrop() === "Farm"', 'score resets, best stays'], ['set', 'score', 5], ['wait', 41], ['is', 'v("best") === 16', 'a lower score does not replace the best']]
  },
  questions: [
    { l: 1, q: 'What is a variable?', a: ['A named box that remembers a value', 'A sprite that never moves', 'A sound that plays again', 'A backdrop with numbers'], why: 'You give it a name, and it keeps one value for you.' },
    { l: 1, q: 'Which block adds one point?', a: ['change score by 1', 'set score to 1', 'show variable score', 'change score by -1'], why: 'change adds to the old value. set would throw it away.' },
    { l: 1, q: 'Where does the reset of a score belong?', a: ['Under the green flag', 'Inside the forever loop', 'Under each click', 'At the very end only'], why: 'The score should be 0 once, at the start of each game.' },
    { l: 1, q: 'What happens to a variable when you press the red stop sign?', a: ['It keeps its value', 'It goes back to 0', 'It is deleted', 'It turns into text'], why: 'That is why a game has to reset it at the start.' },
    { l: 2, q: 'What is coins at the end?', code: 'when green flag clicked\nset [coins] to 4\nchange [coins] by 3\nset [coins] to 10\nchange [coins] by -2', prove: ['v("coins")'], a: ['8', '15', '5', '12'], why: 'set to 10 forgets the 7. Then 10 minus 2 is 8.' },
    { l: 2, q: 'You click the drum five times. What does hits show?', code: 'when this sprite clicked\nset [hits] to 1\nstart sound [Drum]', a: ['1', '5', '0', '6'], why: 'set writes 1 each time. It never adds.' },
    { l: 2, q: 'What is laps at the end?', code: 'when green flag clicked\nset [laps] to 2\nrepeat 4\n  change [laps] by 3\nend', prove: ['v("laps")'], a: ['14', '12', '5', '20'], why: '4 times 3 is 12, and the 2 from the start makes 14.' },
    { l: 2, q: 'The score is stuck at 0 during the game. What is wrong?', code: 'when green flag clicked\nforever\n  set [score] to 0\n  if <key [space] pressed?> then\n    change [score] by 1\n  end\nend', a: ['The reset is inside the loop', 'The key has the wrong name', 'The score needs a repeat', 'change must stand above set'], why: 'Every pass through the loop writes 0 again.' },
    { l: 2, q: 'best is 12 and the score is 9 when E is pressed. What is best after that?', code: 'when [e] key pressed\nif <(score) > (best)> then\n  set [best] to (score)\nend', a: ['12', '9', '21', '3'], why: '9 is not greater than 12, so nothing is replaced.' },
    { l: 3, q: 'What is b at the end?', code: 'when green flag clicked\nset [a] to 5\nset [b] to (a)\nchange [a] by 10\nchange [b] by 1', prove: ['v("b")'], a: ['6', '16', '15', '5'], why: 'b got a copy of 5. Changing a later does not change b.' },
    { l: 3, q: 'A bonus should come at 10 points, but sometimes it never comes. Why?', code: 'when this sprite clicked\nchange [score] by 4\nif <(score) = 10> then\n  change [score] by 5\nend', a: ['The score goes 8, 12 and skips 10', 'The if must stand above change', 'A bonus cannot be 5 points', 'The score is reset at each click'], why: 'In steps of 4 the score is never exactly 10. Ask if it is greater than 9 and give the bonus only once.' },
    { l: 3, q: 'What is x at the end?', code: 'when green flag clicked\nset [n] to 1\nset x to 0\nrepeat 4\n  change x by (n)\n  change [n] by 1\nend', prove: ['s("Cat").x'], a: ['10', '4', '16', '5'], why: 'n is 1, 2, 3 and 4. Together that makes 10.' },
    { l: 3, q: 'A bonus comes for every 10 points. The game remembers the next one in goal. What must happen after a bonus?', a: ['Change goal by 10', 'Set goal to 10', 'Set the score to 0', 'Change goal by -10'], why: 'After 10 comes 20, then 30. With set goal to 10, the bonus would come again at once.' },
    { l: 3, q: 'What is the total at the end?', code: 'when green flag clicked\nset [total] to 20\nrepeat 5\n  if <(total) > 12> then\n    change [total] by -3\n  end\nend', prove: ['v("total")'], a: ['11', '5', '12', '8'], why: '20, 17, 14, 11. Now 11 is not greater than 12, so it stays.' }
  ]
}
