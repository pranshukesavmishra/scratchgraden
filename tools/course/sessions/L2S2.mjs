const jar = (n, x) => ({ name: 'Bin ' + n, from: 'Bowl', x, y: -135, size: 160, code: `
when green flag clicked
forever
  if ${n === 1 ? '<(misses) < 3> then\n    say (join [below ] (low))' : n === 2 ? '<(misses) < 3> then\n    say (join (low) (join [ to ] (high)))' : '<(misses) < 3> then\n    say (join [above ] (high))'}
  else
    say []
  end
end` })
export default {
  id: 'L2S2', title: 'Comparing values', concept: 'Less than, equal, greater than, and the edges of a range',
  goals: ['I can decide what must happen exactly on the edge of a range.', 'I can sort a number into ranges with nested if else.', 'I can explain how Scratch compares words and numbers.'],
  hook: 'A sign says "Free for children under 6". Your friend has her sixth birthday today. Does she pay? Computers meet this question a thousand times a day, and somebody had to decide.',
  explain: [
    "The three compare blocks answer yes or no: **<**, **=** and **>**. The interesting place is the **edge**. For x < 50, the number 50 itself says no. If 50 should count too, compare with the next whole number, x < 51, or turn the question around: **not** x > 50.",
    "To sort into ranges, ask one question after another with **if else**. After the first no, you already know something. If a number is not below 20, the else part only has to ask whether it is above 80. What is left must be in the middle.",
    "Scratch compares numbers as numbers and words as words. So 9 < 10 is yes, and [Ant] < [Bee] is yes because A comes before B. Capital letters do not matter: [YES] = [yes] is true. If one side is not a number, both sides are compared like words."
  ],
  why: 'Grades, ticket prices, levels and medals all depend on one tiny decision: what happens exactly at the edge.',
  blocks: ['() < ()', '() = ()', '() > ()', 'if <> then else', 'not <>', 'pick random () to ()'],
  examples: [
    { title: 'Three ranges', code: 'if <(temperature) < 5> then\n  say [Winter coat]\nelse\n  if <(temperature) > 24> then\n    say [T-shirt]\n  else\n    say [Sweater]\n  end\nend', note: 'Exactly 5 and exactly 24 both mean a sweater.' },
    { title: 'At least 8', code: 'if <not <(age) < 8>> then\n  say [You may dive]\nend', note: 'Not below 8 means 8 or more. This also works for 8.5, while age > 7 would let 7.5 in.' },
    { title: 'Words have an order', code: 'set [first] to [Mango]\nset [second] to [Kiwi]\nif <(first) < (second)> then\n  say (first)\nelse\n  say (second)\nend', note: 'It says Kiwi, because K comes before M in the alphabet.' }
  ],
  vocab: ['Compare: check which of two values is bigger, or if they are equal.', 'Range: all values from one limit to another.', 'Edge case: a value exactly on the limit.', 'Condition: a question with a yes or no answer.'],
  teach: ['Children stand on a number line on the floor. Call "less than 5" and look at the child on the 5. Should that child step forward?', 'Build x < 50 and click it with 49, 50 and 51. Write the three answers in a table.', 'Sort ages into three ticket prices with nested if else. Test only the edges, not the easy numbers.', 'Compare words: guess the answer for [cat] = [CAT] and [10] < [9], then click.'],
  watch: ['Both limits are tested in separate ifs, so an edge value gets two answers. Use else so that only one part runs.', 'The edge is forgotten: with < 20 and > 20, nothing happens for 20.', 'The child tests with 1 and 100 only. Bugs live at 19, 20 and 21.'],
  ask: ['Is 50 < 50 true? No, they are equal.', 'Which numbers should you test for a limit of 20? 19, 20 and 21.', 'What does not (score > 9) mean? 9 or less.'],
  support: 'Draw a number line and color the ranges. The child marks each edge with a dot in the color it belongs to, before building.',
  stretch: 'Let the player set both limits with sliders, and swap them if the lower one is bigger than the upper one.',
  homework: 'Find three rules with a limit at home or on signs. For each one, write down what happens exactly at the limit.',
  easy: {
    title: 'Height Check', story: 'The roller coaster takes riders from 120 to 195 centimeters, and the limits are allowed. You stand at the gate and decide.', how: 'Click the check mark to let a visitor ride or the cross to say no. Ten visitors come.',
    backdrops: ['Boardwalk'], vars: { height: 150, allowed: 1, choice: 0, right: 0, visitors: 0 }, show: ['height', 'right', 'visitors'],
    sprites: [
      { name: 'Visitor', from: 'Characters 1', x: -60, y: -40, size: 70, sounds: ['Collect', 'Oops'], code: `
when green flag clicked
set [right] to 0
set [visitors] to 0
say []
repeat 10
  next costume
  set [height] to (pick random 105 to 210)
  if <(pick random 1 to 4) = 1> then
    set [height] to 120
  end
  set size to ((height) / 2.4) %
  go to x: -200 y: -50
  glide 0.4 secs to x: -40 y: -50
  if <(height) < 120> then
    set [allowed] to 0
  else
    if <(height) > 195> then
      set [allowed] to 0
    else
      set [allowed] to 1
    end
  end
  set [choice] to -1
  wait until <(choice) > -1>
  change [visitors] by 1
  if <(choice) = (allowed)> then
    change [right] by 1
    start sound [Collect]
    say [Correct!] for 0.8 seconds
  else
    start sound [Oops]
    say (join [No! I am ] (height)) for 1.2 seconds
  end
end
set [choice] to 9
say (join [Right answers out of 10: ] (right))` },
      { name: 'Yes', from: 'Button4', x: 100, y: -20, size: 110, code: `
when this sprite clicked
if <(choice) = -1> then
  set [choice] to 1
end` },
      { name: 'No', from: 'Button5', x: 190, y: -20, size: 95, code: `
when this sprite clicked
if <(choice) = -1> then
  set [choice] to 0
end` }
    ],
    steps: [
      { title: 'A visitor arrives', do: 'Pick a random height and set the size from it, so tall visitors look tall. One visitor in four is exactly 120.' },
      { title: 'The rule', do: 'Store in allowed if this height may ride. Below 120 is no, above 195 is no, and everything else is yes, limits included.', code: 'if <(height) < 120> then\n  set [allowed] to 0\nelse\nend' },
      { title: 'Two buttons', do: 'The check mark sets choice to 1 and the cross sets it to 0, but only while choice is -1, which means "waiting".' },
      { title: 'Compare', do: 'Wait for a choice. If choice equals allowed, the answer was right.', code: 'wait until <(choice) > -1>' },
      { title: 'Ten visitors', do: 'Repeat for ten visitors and say the result. Test the edges 119, 120, 195 and 196.' }
    ],
    play: [['wait', 0.6], ['is', 'v("choice") === -1 && v("visitors") === 0', 'the first visitor waits'], ['shot'], ['is', 'v("allowed") === (v("height") >= 120 && v("height") <= 195 ? 1 : 0)', 'the rule is right'], ['set', 'allowed', 1], ['click', 'Yes'], ['wait', 0.1], ['is', 'v("right") === 1 && v("visitors") === 1', 'a right answer counts once'], ['wait', 1.6], ['set', 'allowed', 0], ['click', 'Yes'], ['wait', 0.1], ['is', 'v("right") === 1 && v("visitors") === 2', 'a wrong answer does not count'], ...Array.from({ length: 8 }, () => [['wait', 1.8], ['is', 'v("allowed") === (v("height") >= 120 && v("height") <= 195 ? 1 : 0)', 'edges are right'], ['click', 'No']]).flat(), ['wait', 1.8], ['is', 'v("visitors") === 10 && s("Visitor").saying.includes("out of 10")', 'ends after ten'], ['flag'], ['is', 'v("right") === 0 && v("visitors") === 0', 'resets']]
  },
  tough: {
    title: 'Sorting Hat', story: 'A magic hat holds secret numbers. Steer it over the bowl with the right range before it lands. The ranges change every five hats.', how: 'Left and right arrows steer the hat. Land in the bowl whose range fits the number, limits included in the middle bowl. Three misses end the show.',
    backdrops: ['Theater 2'], vars: { number: 0, low: 30, high: 70, answer: 0, bin: 0, score: 0, streak: 0, best: 0, misses: 0, drop: -2, hats: 0 }, show: ['score', 'streak', 'misses', 'best'],
    sprites: [
      jar(1, -175), jar(2, -40), jar(3, 95),
      { name: 'Hat', from: 'Wizard Hat', x: -40, y: 130, size: 65, rot: "don't rotate", sounds: ['Magic Spell', 'Oops', 'Tada', 'Lose'], code: `
when green flag clicked
set [score] to 0
set [streak] to 0
set [misses] to 0
set [hats] to 0
set [drop] to -2
set [low] to 30
set [high] to 70
show
repeat until <(misses) = 3>
  if <((hats) mod 5) = 0> then
    set [low] to (pick random 15 to 40)
    set [high] to ((low) + (pick random 15 to 40))
  end
  change [hats] by 1
  set [number] to (pick random 1 to 99)
  if <(pick random 1 to 5) = 1> then
    set [number] to (low)
  end
  if <(pick random 1 to 5) = 1> then
    set [number] to (high)
  end
  go to x: -40 y: 130
  say (number)
  repeat until <(y position) < -85>
    change y by (drop)
    if <key [right arrow] pressed?> then
      change x by 6
    end
    if <key [left arrow] pressed?> then
      change x by -6
    end
  end
  if <(number) < (low)> then
    set [answer] to 1
  else
    if <(number) > (high)> then
      set [answer] to 3
    else
      set [answer] to 2
    end
  end
  if <(x position) < -107> then
    set [bin] to 1
  else
    if <(x position) > 27> then
      set [bin] to 3
    else
      set [bin] to 2
    end
  end
  if <(bin) = (answer)> then
    change [streak] by 1
    change [score] by (streak)
    if <(streak) > (best)> then
      set [best] to (streak)
    end
    if <(drop) > -7> then
      change [drop] by -0.2
    end
    start sound [Magic Spell]
  else
    set [streak] to 0
    change [misses] by 1
    start sound [Oops]
    say (join (number) [ was in the wrong bowl]) for 1.5 seconds
  end
end
go to x: 0 y: 20
start sound [Lose]
say (join [Show over. Score: ] (score))` }
    ],
    steps: [
      { title: 'Ranges', do: 'Pick low at random, and make high a random amount bigger. The three bowls say their own range.', code: 'set [high] to ((low) + (pick random 15 to 40))' },
      { title: 'A number falls', do: 'The hat picks a number, says it and falls by drop. Arrow keys steer it. Sometimes choose exactly low or exactly high, to be mean.' },
      { title: 'The right answer', do: 'Compare the number with low and high and store 1, 2 or 3 in answer. The limits belong to the middle.' },
      { title: 'Where did it land', do: 'Do the same with the x position and store it in bin.', code: 'if <(x position) < -107> then\n  set [bin] to 1\nend' },
      { title: 'Streaks', do: 'If bin equals answer, streak grows and the points are as many as the streak. A miss sets streak back to 0.' },
      { title: 'Harder and harder', do: 'Each success makes the fall a bit faster, down to -7. After every five hats, new ranges appear.' },
      { title: 'The end', do: 'Three misses end the show. Keep the best streak for the next game.' }
    ],
    hints: ['Test one hat at a time: put a fixed number such as 30 in number and look at answer.', 'hats mod 5 is 0 for 0, 5, 10 and so on. That is the moment for new ranges.', 'If a hat on the edge of a range counts as wrong, look at < and > again. The middle is everything that is neither.'],
    play: [['is', 'v("misses") === 0 && v("hats") === 1 && v("high") > v("low")', 'starts'], ['key', 'right arrow', 0.3], ['is', 's("Hat").x > 0', 'steers'], ['wait', 1], ['shot'], ['put', 'Hat', -40, 60], ['set', 'number', 5], ['set', 'low', 30], ['set', 'high', 70], ['put', 'Hat', -175, -84], ['wait', 0.05], ['is', 'v("score") === 1 && v("streak") === 1', 'low number in the low bowl'], ['set', 'low', 30], ['set', 'number', 30], ['put', 'Hat', -40, -84], ['wait', 0.05], ['is', 'v("score") === 3 && v("streak") === 2', 'the lower limit is in the middle, and a streak pays more'], ['set', 'high', 70], ['set', 'number', 70], ['put', 'Hat', -40, -84], ['wait', 0.05], ['is', 'v("streak") === 3 && v("best") === 3', 'the upper limit too'], ['set', 'high', 70], ['set', 'number', 71], ['put', 'Hat', -40, -84], ['wait', 0.05], ['is', 'v("misses") === 1 && v("streak") === 0 && v("score") === 6', 'one above is not in the middle'], ['set', 'misses', 2], ['wait', 1.7], ['set', 'number', 99], ['put', 'Hat', -175, -84], ['wait', 2], ['is', 'v("misses") === 3 && s("Hat").saying.includes("Show over")', 'three misses end it'], ['flag'], ['is', 'v("score") === 0 && v("misses") === 0 && v("best") === 3 && v("drop") === -2', 'resets but keeps the best']]
  },
  questions: [
    { l: 1, q: 'Which comparison is true?', a: ['7 < 9', '9 < 7', '7 = 9', '7 > 9'], why: '7 is less than 9.' },
    { l: 1, q: 'What does the = block tell you?', a: ['If two values are the same', 'What the sum of two values is', 'Which of two values is bigger', 'How to change a variable'], why: 'It is a question with a yes or no answer. It changes nothing.' },
    { l: 1, q: 'What is an edge case?', a: ['A value exactly on the limit', 'A sprite at the stage border', 'A number that is negative', 'A test that is never used'], why: 'For the limit 20, the edge case is the number 20 itself.' },
    { l: 1, q: 'How does Scratch compare the words [Dog] and [dog] with the = block?', a: ['They are equal', 'They are different', 'Dog is bigger', 'It cannot compare words'], why: 'Capital letters make no difference for the compare blocks.' },
    { l: 2, q: 'What is group?', code: 'set [age] to 12\nif <(age) < 12> then\n  set [group] to [child]\nelse\n  if <(age) > 17> then\n    set [group] to [adult]\n  else\n    set [group] to [teen]\n  end\nend', prove: ['v("group")'], a: ['teen', 'child', 'adult', '12'], why: '12 is not less than 12 and not more than 17, so the middle part runs.' },
    { l: 2, q: 'A pass needs 15 points or more. Points are whole numbers. Which test is right?', a: ['points > 14', 'points > 15', 'points = 15', 'points < 15'], why: 'points > 15 would send away somebody with exactly 15.' },
    { l: 2, q: 'What is first at the end?', code: 'set [first] to [Peach]\nif <[Banana] < (first)> then\n  set [first] to [Banana]\nend\nif <[Cherry] < (first)> then\n  set [first] to [Cherry]\nend', prove: ['v("first")'], a: ['Banana', 'Cherry', 'Peach', 'PeachBanana'], why: 'Words are compared by the alphabet, and Banana comes first.' },
    { l: 2, q: 'For which number does this say nothing at all?', code: 'if <(n) < 40> then\n  say [low]\nend\nif <(n) > 40> then\n  say [high]\nend', a: ['40', '39', '41', '0'], why: '40 is neither less nor more than 40. An else would catch it.' },
    { l: 2, q: 'What does count show?', code: 'set [n] to 1\nset [count] to 0\nrepeat 10\n  if <not <(n) > 4>> then\n    change [count] by 1\n  end\n  change [n] by 1\nend', prove: ['v("count")'], a: ['4', '3', '5', '6'], why: 'Not more than 4 means 1, 2, 3 and 4.' },
    { l: 3, q: 'A score of 95 gets the bronze medal. Why?', code: 'if <(score) > 50> then\n  set [medal] to [bronze]\nelse\n  if <(score) > 90> then\n    set [medal] to [gold]\n  end\nend', a: ['The first test is already true for 95', '95 is not bigger than the limit 90', 'The else part runs before the if part', 'A medal can only be set one time'], why: 'The gold test sits in the else part, so it is never reached. Test the highest limit first.' },
    { l: 3, q: 'What is biggest at the end?', code: 'set [biggest] to 0\nset [n] to 6\nrepeat 5\n  if <(n) > (biggest)> then\n    set [biggest] to (n)\n  end\n  set [n] to (((n) * 3) mod 10)\nend', prove: ['v("biggest")'], a: ['8', '6', '9', '4'], why: 'n goes 6, 8, 4, 2, 6. The biggest one is 8.' },
    { l: 3, q: 'Which three numbers test the rule "from 10 up" best?', a: ['9, 10 and 11', '1, 50 and 100', '10, 20 and 30', '0, 5 and 100'], why: 'Mistakes with limits show only at the limit and right beside it.' },
    { l: 3, q: 'Speeds can be decimals. Which test means "at least 5" for every speed?', a: ['not (speed < 5)', 'speed > 4', 'speed > 5', 'speed = 5'], why: 'speed > 4 is also true for 4.5, and speed > 5 is false for 5.' },
    { l: 3, q: 'What is result? Look at the quote: one side is a word.', code: 'set [box] to [ten]\nif <(box) > 9> then\n  set [result] to [bigger]\nelse\n  set [result] to [not bigger]\nend', prove: ['v("result")'], a: ['bigger', 'not bigger', '10', 'ten'], why: 'With a word on one side, both are compared like words, and letters come after digits.' }
  ]
}
