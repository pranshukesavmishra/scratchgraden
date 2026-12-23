export default {
  id: 'L2S12', title: 'Scoring a quiz', concept: 'Points, streaks, percent and grades',
  goals: ['I can give different points for different results.', 'I can count a streak and reset it after a mistake.', 'I can turn a score into a percent and a grade.'],
  hook: 'Two friends both say "I got 8." One had 10 questions and the other had 40. Who did better? A score needs something to compare it with.',
  explain: [
    "A quiz can keep more than one number. **score** counts points, **right** counts correct answers, and **streak** counts how many were right in a row.",
    "A streak needs two lines of code. A right answer does **change streak by 1**. A wrong answer does **set streak to 0**. If you forget the second line, it is only another score.",
    "A percent says how many out of 100. Divide right by the number of questions, then multiply by 100. The **round** block tidies long decimals, so 2 out of 3 shows as 67.",
    "Grades use ranges. Test the highest one first and put the next test in **else**. Then only one grade can win. Four separate if blocks may run more than once and overwrite each other."
  ],
  why: 'Games, sports tables and school tests turn raw points into something people can compare at a glance.',
  blocks: ['change () by ()', 'set () to ()', 'round ()', '() / ()', 'if <> then else', '() > ()', 'join () ()'],
  examples: [
    { title: 'Streak bonus', code: 'when I receive [right]\nchange [streak] by 1\nchange [score] by ((10) * (streak))\n\nwhen I receive [wrong]\nset [streak] to 0', note: 'Three in a row earn 10, 20 and 30 points. This shows how two results are handled in two scripts.' },
    { title: 'Work out a percent', code: 'when green flag clicked\nset [right] to 5\nset [asked] to 8\nset [percent] to (round (((right) / (asked)) * 100))\nsay (join (percent) [ percent])', note: '5 divided by 8 is 0.625, which becomes 63 after rounding.' },
    { title: 'One grade only', code: 'when green flag clicked\nset [percent] to 72\nif <(percent) > 89> then\n  say [Grade A]\nelse\n  if <(percent) > 69> then\n    say [Grade B]\n  else\n    say [Grade C]\n  end\nend', note: 'The second test is reached only when the first one is false.' }
  ],
  vocab: ['Streak: how many times in a row something went right.', 'Percent: how many out of every 100.', 'Grade: a name for a range of scores.', 'Safe point: a place you cannot drop below.'],
  teach: ['Play a two-minute spoken quiz. Keep score and streak on the board and let the class see when they differ.', 'Click round of 2 divided by 3 times 100. Ask why the parts must be nested in this order.', 'Show grades with four separate if blocks and a percent of 95. The last true one wins. Then nest them with else.', 'Draw a six-rung ladder with a safe rung at 3. Move a coin up and down while the class says the rule.'],
  watch: ['The percent is always 0 or 100, because round is around the division only. Round goes around the whole sum.', 'The total is typed as 5 but the quiz has 6 questions. Count the asked questions with a variable.', 'The streak keeps its value from the last game. Set it to 0 under the green flag.'],
  ask: ['What is the difference between score and streak? A streak goes back to 0 after a mistake.', 'Why divide by the number of questions? So that long and short quizzes can be compared.', 'Why test the biggest grade first? A high percent also passes the lower tests.'],
  support: 'Fill in a table together: question, right or wrong, score, streak. Then match each column to one block.',
  stretch: 'Add a double or nothing question: the player types yes to risk the whole score before the last question.',
  homework: 'Look up the score of three sports games. Write each winner\'s points as a percent of all points in that game.',
  easy: {
    title: 'Five-question Score', story: 'Professor Fox has five quick questions about nature. Longer streaks earn more points.', how: 'Type y for yes or n for no, then press Enter.',
    backdrops: ['Woods And Bench'], vars: { right: 0, streak: 0, score: 0 }, show: ['score', 'streak'],
    sprites: [
      { name: 'Fox', x: -110, y: -85, size: 110, costume: 'fox-b', sounds: ['Collect', 'Bonk'], give: 'when green flag clicked\nset [right] to 0\nset [streak] to 0\nset [score] to 0', code: `
when green flag clicked
switch costume to [fox-b]
wait 0.1 seconds
ask [Is a whale a mammal? y or n] and wait
if <(answer) = [y]> then
  change [right] by 1
  change [streak] by 1
  change [score] by ((10) * (streak))
else
  set [streak] to 0
end
ask [Does a spider have six legs? y or n] and wait
if <(answer) = [n]> then
  change [right] by 1
  change [streak] by 1
  change [score] by ((10) * (streak))
else
  set [streak] to 0
end
ask [Can a tree make its own food? y or n] and wait
if <(answer) = [y]> then
  change [right] by 1
  change [streak] by 1
  change [score] by ((10) * (streak))
else
  set [streak] to 0
end
ask [Is a mushroom a plant? y or n] and wait
if <(answer) = [n]> then
  change [right] by 1
  change [streak] by 1
  change [score] by ((10) * (streak))
else
  set [streak] to 0
end
ask [Do bats sleep upside down? y or n] and wait
if <(answer) = [y]> then
  change [right] by 1
  change [streak] by 1
  change [score] by ((10) * (streak))
else
  set [streak] to 0
end
switch costume to [fox-c]
say (join (round (((right) / 5) * 100)) [ percent right]) for 2 seconds
if <(right) > 3> then
  say [Gold grade!]
else
  say [Bronze grade. Try again!]
end` },
      { name: 'Medal', from: 'Star', x: 180, y: 100, size: 130, code: `
when green flag clicked
forever
  set size to ((100) + ((streak) * 40)) %
end` }
    ],
    steps: [
      { title: 'Ask the first question', do: 'Ask about the whale. Use if else to check for y.' },
      { title: 'Score a streak', do: 'A right answer adds 1 to right and to streak, then adds 10 times the streak. A wrong one sets the streak to 0.', code: 'change [streak] by 1\nchange [score] by ((10) * (streak))' },
      { title: 'Add four more', do: 'Duplicate the ask and the if else. Change the question and the right letter each time.' },
      { title: 'Show the percent', do: 'Divide right by 5, multiply by 100 and round it. Then give a grade.', code: 'say (join (round (((right) / 5) * 100)) [ percent right]) for 2 seconds' },
      { title: 'Grow the star', do: 'Set the star size from the streak, so that a good run looks big.' }
    ],
    play: [['is', 'v("score") === 0 && v("streak") === 0', 'starts at zero'], ['answer', 'y'], ['answer', 'n'], ['is', 'v("score") === 30 && v("streak") === 2', 'streak pays 10 then 20'], ['is', 's("Medal").size > 170', 'star grows'], ['shot'], ['answer', 'n'], ['is', 'v("streak") === 0 && v("score") === 30', 'a mistake ends the streak'], ['answer', 'n'], ['answer', 'y'], ['is', 'v("right") === 4 && s("Fox").saying.includes("80 percent")', 'percent is right'], ['wait', 2.2], ['is', 's("Fox").saying.includes("Gold")', 'grade'], ['flag'], ['is', 'v("score") === 0 && v("right") === 0', 'resets']]
  },
  tough: {
    title: 'Quiz Ladder', story: 'Help the monkey climb six rungs. Every rung doubles the coins. A wrong answer drops the monkey, but never below the golden safe rung once it has been reached.', how: 'Type a, b or c. Type stop to walk away with your coins.',
    backdrops: ['Blue Sky', 'Party'], vars: { question: '', correct: '', number: 0, rung: 0, right: 0, streak: 0, best: 0, coins: 0, percent: 0, safe: 0, over: 'no' }, show: ['coins', 'streak'],
    sprites: [
      { name: 'Host', from: 'Elf', x: -170, y: -50, size: 60, sounds: ['Tada', 'Oops', 'Win'], code: `
when green flag clicked
switch backdrop to [Blue Sky]
set [number] to 0
set [rung] to 0
set [safe] to 0
set [right] to 0
set [streak] to 0
set [best] to 0
set [coins] to 0
set [percent] to 0
set [over] to [no]
say [Climb to the top!] for 1 seconds
repeat until <(over) = [yes]>
  change [number] by 1
  if <(number) = 1> then
    set [question] to [Which is a fruit? a carrot, b tomato, c potato]
    set [correct] to [b]
  end
  if <(number) = 2> then
    set [question] to [How many sides has a hexagon? a 5, b 8, c 6]
    set [correct] to [c]
  end
  if <(number) = 3> then
    set [question] to [Which is the largest ocean? a Pacific, b Arctic, c Indian]
    set [correct] to [a]
  end
  if <(number) = 4> then
    set [question] to [What gas do plants take in? a oxygen, b helium, c carbon dioxide]
    set [correct] to [c]
  end
  if <(number) = 5> then
    set [question] to [How many minutes are in 3 hours? a 90, b 180, c 300]
    set [correct] to [b]
  end
  if <(number) = 6> then
    set [question] to [Which planet is nearest the Sun? a Mercury, b Venus, c Mars]
    set [correct] to [a]
  end
  ask (question) and wait
  if <(answer) = [stop]> then
    change [number] by -1
    set [over] to [yes]
  else
    if <(answer) = (correct)> then
      start sound [Tada]
      change [right] by 1
      change [rung] by 1
      change [streak] by 1
      if <(streak) > (best)> then
        set [best] to (streak)
      end
      if <(rung) = 3> then
        set [safe] to 3
      end
    else
      start sound [Oops]
      set [streak] to 0
      set [rung] to (safe)
    end
    set [coins] to 0
    if <(rung) > 0> then
      set [coins] to 50
      repeat (rung)
        set [coins] to ((coins) * 2)
      end
    end
    if <(number) = 6> then
      set [over] to [yes]
    end
  end
end
if <(number) > 0> then
  set [percent] to (round (((right) / (number)) * 100))
end
switch backdrop to [Party]
start sound [Win]
say (join (percent) [ percent right]) for 2 seconds
say (join [Best streak: ] (best)) for 2 seconds
say (join (join [You keep ] (coins)) [ coins.])` },
      { name: 'Rung 1', from: 'Paddle', x: 90, y: -95, size: 130 },
      { name: 'Rung 2', from: 'Paddle', x: 90, y: -55, size: 130 },
      { name: 'Safe Rung', from: 'Paddle', x: 90, y: -15, size: 150, code: `
when green flag clicked
set [color] effect to -45
forever
  if <(safe) = 3> then
    set [brightness] effect to 30
  else
    set [brightness] effect to 0
  end
end` },
      { name: 'Rung 4', from: 'Paddle', x: 90, y: 25, size: 130 },
      { name: 'Rung 5', from: 'Paddle', x: 90, y: 65, size: 130 },
      { name: 'Rung 6', from: 'Paddle', x: 90, y: 105, size: 130 },
      { name: 'Monkey', x: 90, y: -110, size: 38, costume: 'monkey-b', sounds: ['Zip'], vars: { goal: 0 }, code: `
when green flag clicked
switch costume to [monkey-b]
go to x: 90 y: -110
forever
  set [goal] to ((-110) + ((rung) * 41))
  if <(round (y position)) < (goal)> then
    change y by 3
  end
  if <(round (y position)) > ((goal) + 2)> then
    change y by -3
  end
end` },
      { name: 'Medal', from: 'Star', x: -40, y: 0, size: 200, visible: false, code: `
when green flag clicked
hide
clear graphic effects

when backdrop switches to [Party]
if <(percent) > 89> then
  show
else
  if <(percent) > 59> then
    set [color] effect to 90
    show
  else
    say []
  end
end
repeat 36
  turn right 10 degrees
end` }
    ],
    steps: [
      { title: 'Load a question', do: 'Repeat until over = yes. Change number by 1 and use if blocks to set question and correct.' },
      { title: 'Climb or drop', do: 'A right answer adds one rung. A wrong one sets rung to safe, which is 0 until rung 3 is reached.', code: 'set [rung] to (safe)' },
      { title: 'Double the coins', do: 'Start at 50 and double it once for each rung. Rung 1 is 100 and rung 6 is 3200.', code: 'set [coins] to 50\nrepeat (rung)\n  set [coins] to ((coins) * 2)\nend' },
      { title: 'Track the best streak', do: 'After each right answer, copy streak into best if it is bigger.' },
      { title: 'Move the monkey', do: 'Give the monkey its own goal height, worked out from rung. It climbs or slides until it is there.', code: 'set [goal] to ((-110) + ((rung) * 41))' },
      { title: 'Let players stop', do: 'If the answer is stop, take 1 off number, because that question was not answered, and set over to yes.' },
      { title: 'Percent and medal', do: 'Divide right by number, not by 6. The medal checks 90 first, then 60.' }
    ],
    hints: ['Coins should be worked out again from the rung after every answer. Then a drop fixes them too.', 'If the safe rung does not hold, look for set rung to 0. It must be set rung to safe.', 'Stopping before question 1 makes number 0. Dividing by 0 gives a strange percent, so test number > 0 first.'],
    play: [['is', 'v("rung") === 0 && v("coins") === 0', 'starts on the ground'], ['wait', 1.2], ['answer', 'b'], ['is', 'v("rung") === 1 && v("coins") === 100', 'first rung is 100'], ['wait', 1], ['answer', 'a'], ['is', 'v("rung") === 0 && v("coins") === 0 && v("streak") === 0', 'drops to the ground'], ['flag'], ['wait', 1.2], ['answer', 'b'], ['answer', 'c'], ['answer', 'A'], ['wait', 2], ['is', 'v("rung") === 3 && v("coins") === 400 && s("Monkey").y > 5', 'monkey reaches the safe rung'], ['answer', 'c'], ['is', 'v("coins") === 800', 'doubles'], ['wait', 1], ['shot'], ['answer', 'a'], ['is', 'v("rung") === 3 && v("coins") === 400', 'drops only to the safe rung'], ['answer', 'a'], ['wait', 0.2], ['is', 'v("percent") === 83 && v("best") === 4 && backdrop() === "Party"', 'five of six is 83 percent'], ['is', 's("Medal").visible', 'medal'], ['wait', 4.2], ['is', 's("Host").saying.includes("800")', 'keeps the coins'], ['flag'], ['wait', 1.2], ['answer', 'b'], ['answer', 'stop'], ['wait', 0.2], ['is', 'v("percent") === 100 && v("coins") === 100', 'stopping keeps the coins']]
  },
  questions: [
    { l: 1, q: 'What should happen to the streak after a wrong answer?', a: ['It is set to 0', 'It grows by 1', 'It stays the same', 'It is doubled'], why: 'A streak counts only right answers in a row, so a mistake starts it again.' },
    { l: 1, q: 'What does 50 percent mean?', a: ['Half of the total', 'Exactly 50 points', '50 questions', 'Five out of 50'], why: 'Percent means out of 100, and 50 is half of 100.' },
    { l: 1, q: 'Which block turns 66.67 into 67?', a: ['round', 'mod', 'join', 'pick random'], why: 'round goes to the nearest whole number.' },
    { l: 1, q: 'What is a safe point in a quiz game?', a: ['A level you cannot drop below', 'The first question', 'A question with no wrong answer', 'The end of the game'], why: 'After reaching it, a wrong answer sends you back only that far.' },
    { l: 2, q: 'What percent is shown?', code: 'set [right] to 3\nset [asked] to 4\nset [percent] to (round (((right) / (asked)) * 100))', prove: ['v("percent")'], a: ['75', '34', '3', '1'], why: '3 divided by 4 is 0.75, and 0.75 times 100 is 75.' },
    { l: 2, q: 'The answers are right, right, wrong, right. What is the streak at the end?', a: ['1', '3', '2', '0'], why: 'The wrong answer sets it to 0, and the last right answer makes it 1.' },
    { l: 2, q: 'What is the score after this code?', code: 'set [score] to 0\nset [streak] to 0\nrepeat 3\n  change [streak] by 1\n  change [score] by ((5) * (streak))\nend', prove: ['v("score")'], a: ['30', '15', '45', '5'], why: 'The points are 5, 10 and 15, which add up to 30.' },
    { l: 2, q: 'What does the sprite say when percent is 95?', code: 'if <(percent) > 89> then\n  say [Gold]\nelse\n  say [Silver]\nend', proof: 'set [percent] to 95\nif <(percent) > 89> then\n  say [Gold]\nelse\n  say [Silver]\nend', prove: ['s("Cat").saying'], a: ['Gold', 'Silver', 'Gold and then Silver', 'Nothing'], why: 'With if else, exactly one part runs.' },
    { l: 2, q: 'Sam has 9 right out of 12. Kim has 8 right out of 10. Who has the higher percent?', a: ['Kim, with 80 percent', 'Sam, with 90 percent', 'Sam, with 75 percent', 'They have the same'], why: '9 out of 12 is 75 percent, and 8 out of 10 is 80 percent.' },
    { l: 3, q: 'percent is 95. Which grade is shown at the end?', code: 'if <(percent) > 89> then\n  set [grade] to [A]\nend\nif <(percent) > 69> then\n  set [grade] to [B]\nend\nif <(percent) > 49> then\n  set [grade] to [C]\nend', proof: 'set [percent] to 95\nif <(percent) > 89> then\n  set [grade] to [A]\nend\nif <(percent) > 69> then\n  set [grade] to [B]\nend\nif <(percent) > 49> then\n  set [grade] to [C]\nend', prove: ['v("grade")'], a: ['C', 'A', 'B', 'ABC'], why: '95 passes all three tests, and the last one overwrites the others.' },
    { l: 3, q: 'What is wrong with this percent?', code: 'set [percent] to ((round ((right) / 10)) * 100)', a: ['It rounds too early, so it can only be 0 or 100', 'It should multiply by 10 first and then add 100', 'It works, but only when right is an odd number', 'round cannot be used with a division block'], why: 'A number like 0.7 rounds to 1 before it is multiplied.' },
    { l: 3, q: 'How many coins are shown?', code: 'set [rung] to 4\nset [coins] to 50\nrepeat (rung)\n  set [coins] to ((coins) * 2)\nend', prove: ['v("coins")'], a: ['800', '400', '200', '208'], why: '50 is doubled four times: 100, 200, 400, 800.' },
    { l: 3, q: 'A player should earn 3 points on try 1, 2 on try 2 and 1 on try 3. Which sum works?', a: ['4 - tries', '3 - tries', 'tries + 2', 'tries * 3'], why: '4 minus 1, 2 and 3 gives 3, 2 and 1.' },
    { l: 3, q: 'You want the longest streak of the game. Which design works?', a: ['Copy streak into best when streak > best', 'Set best to streak after every answer', 'Add streak to best after every answer', 'Set best to 0 after a wrong answer'], why: 'Copying only when it is bigger keeps the highest value, even after the streak ends.' }
  ]
}
