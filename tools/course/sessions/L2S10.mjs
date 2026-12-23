export default {
  id: 'L2S10', title: 'Remembering answers', concept: 'Keeping answers in variables and using them later',
  goals: ['I can copy each answer into its own variable before the next question.', 'I can use saved answers later, in another script.', 'I can let the player change one answer and update everything that depends on it.'],
  hook: 'A good waiter writes your order down. A bad one remembers only the last thing you said, and you get four desserts. Which waiter is your program?',
  explain: [
    "The answer block has room for one thing only. **Save each answer at once** in a variable with a clear name. The rule is: ask, set, ask, set. Then all of them are still there an hour later, even for other sprites.",
    "Saved answers can be **used again**: in sentences, in sums and in decisions. If you ask for days and price once, you can work out the cost as often as you like.",
    "Some values are **worked out from others**, such as the cost of a trip. If the player changes the number of days, the cost in the variable is old. It does not update by itself, because set runs once. So work it out again after every change."
  ],
  why: 'Every form, profile and shopping site saves what you typed and uses it on the next page.',
  blocks: ['ask () and wait', 'set () to ()', 'answer', 'join () ()', 'repeat until <>', 'if <> then else'],
  examples: [
    { title: 'Ask, set, ask, set', code: 'ask [First name of your hero?] and wait\nset [hero] to (answer)\nask [Special power?] and wait\nset [power] to (answer)\nsay (join (hero) (join [ can use ] (power)))', note: 'Both answers are safe when the sentence is built.' },
    { title: 'Use it in another script', code: 'when this sprite clicked\nsay (join [My owner is ] (owner)) for 2 seconds', note: 'The question was asked long ago, in a different script.' },
    { title: 'Old results', code: 'set [boxes] to 4\nset [price] to ((boxes) * 3)\nset [boxes] to 10\nsay (price)', note: 'It says 12. price was worked out before boxes changed.' }
  ],
  vocab: ['Store: put a value into a variable to use it later.', 'Overwrite: replace an old value by a new one.', 'Depends on: is worked out from another value.', 'Update: work a value out again after a change.'],
  teach: ['Play waiter: one child takes four orders without writing, another one with cards. Compare what arrives.', 'Ask three questions without saving and show only the last answer. Then add a set after each ask.', 'Use a saved answer in a different script, with a click on another sprite.', 'Change the number of guests after the total was worked out. Discuss why the total is wrong and where the sum must be repeated.'],
  watch: ['All the set blocks come after all the questions, so every variable gets the last answer. Set right after each ask.', 'The variables are called a, b and c. After ten minutes nobody knows which is which. Use clear names.', 'The player changes the days, but the cost stays. Work it out again after the change.'],
  ask: ['When do you copy the answer? Right after the question.', 'What happens to total if days changes? Nothing, until you work it out again.', 'Can another sprite use a saved answer? Yes, if the variable is for all sprites.'],
  support: 'Give a form on paper with labeled lines. Each line becomes one variable with the same name, so the child can follow line by line.',
  stretch: 'Let the travel agent remember the last trip and say if the new one is cheaper or more expensive.',
  homework: 'Design a form with five questions for a club. Mark which answers are needed for a sum and which are only text.',
  easy: {
    title: 'Pet Profile', story: 'The puppy show needs a profile of every dog. The helper asks four questions, and later the puppy itself tells everything about its life.', how: 'Answer the questions. Then click the puppy again and again. Each click tells you something else.',
    backdrops: ['Bedroom 1'], vars: { name: '', age: 0, toy: '', trick: '', step: 0 }, show: [],
    sprites: [
      { name: 'Puppy', from: 'Puppy', x: 60, y: -110, size: 90, costumes: ['puppy sit', 'puppy side', 'puppy back'], sounds: ['dog2', 'Bark'], code: `
when green flag clicked
set [step] to 0
switch costume to [puppy sit]
say []

when this sprite clicked
if <(step) = 0> then
  start sound [Bark]
else
  if <(step) = 1> then
    say (join [Woof! I am ] (join (name) [.])) for 2 seconds
  end
  if <(step) = 2> then
    say (join [I am ] (join (age) (join [ now. In 5 years I will be ] ((age) + 5)))) for 3 seconds
  end
  if <(step) = 3> then
    say (join [Do not touch my ] (join (toy) [!])) for 2 seconds
  end
  if <(step) = 4> then
    say (join [Watch me: ] (trick)) for 1 seconds
    repeat 6
      next costume
      wait 0.15 seconds
    end
    switch costume to [puppy sit]
  end
  change [step] by 1
  if <(step) > 4> then
    set [step] to 1
  end
end` },
      { name: 'Helper', from: 'Abby', x: -150, y: -30, size: 90, costumes: ['abby-a', 'abby-b', 'abby-c'], sounds: ['Tada'], code: `
when green flag clicked
set [name] to []
set [age] to 0
switch costume to [abby-a]
ask [What is the puppy called?] and wait
set [name] to (answer)
ask (join [How old is ] (join (name) [?])) and wait
set [age] to (answer)
ask (join [What is the favorite toy of ] (join (name) [?])) and wait
set [toy] to (answer)
ask [Which trick can it do?] and wait
set [trick] to (answer)
start sound [Tada]
switch costume to [abby-b]
set [step] to 1
say (join [Thank you! Now click ] (join (name) [.]))` }
    ],
    steps: [
      { title: 'Ask and save', do: 'The helper asks for the name and saves it at once.', code: 'ask [What is the puppy called?] and wait\nset [name] to (answer)' },
      { title: 'Use it already', do: 'The next questions use the saved name: "How old is Milo?"' },
      { title: 'Two more', do: 'Save the toy and the trick in their own variables.' },
      { title: 'The puppy speaks', do: 'A variable step decides what the puppy says at each click: name, age, toy or trick.', code: 'if <(step) = 1> then\n  say (name) for 2 seconds\nend' },
      { title: 'Round and round', do: 'After each click add 1 to step. After 4 it starts again with 1. While step is 0, the puppy only barks.' }
    ],
    play: [['is', 'asked().includes("called") && v("step") === 0', 'asks'], ['click', 'Puppy'], ['is', 's("Puppy").saying === ""', 'only barks before the profile is ready'], ['answer', 'Milo'], ['is', 'asked() === "How old is Milo?"', 'uses the name in the next question'], ['answer', '3'], ['answer', 'red sock'], ['answer', 'roll over'], ['is', 'v("name") === "Milo" && v("age") === 3 && v("toy") === "red sock" && v("trick") === "roll over"', 'all four are saved'], ['click', 'Puppy'], ['is', 's("Puppy").saying === "Woof! I am Milo."', 'first fact'], ['shot'], ['wait', 2.2], ['click', 'Puppy'], ['is', 's("Puppy").saying.endsWith("In 5 years I will be 8")', 'calculates'], ['wait', 3.2], ['click', 'Puppy'], ['is', 's("Puppy").saying.includes("red sock")', 'third fact'], ['wait', 2.2], ['click', 'Puppy'], ['wait', 2.4], ['is', 'v("step") === 1', 'starts again'], ['flag'], ['is', 'v("name") === "" && v("step") === 0', 'resets']]
  },
  tough: {
    title: 'Travel Agent', story: 'Dani plans dream trips. Tell Dani your budget, the number of days and the weather you like. Dani finds a trip, works out the cost, and changes the plan as often as you want.', how: 'Answer the questions. Then type budget, days or weather to change one answer, or ok to book.',
    backdrops: ['Room 2', 'Beach Malibu', 'Woods And Bench', 'Slopes', 'Arctic'], vars: { budget: 0, days: 0, weather: '', place: '', price: 0, cost: 0, wish: '', nights: 0 }, show: ['budget', 'days', 'cost'],
    sprites: [
      { name: 'Suitcase', from: 'Gift', x: 170, y: -120, size: 80, costumes: ['gift-a'], sounds: ['Zip'], code: `
when green flag clicked
go to x: 170 y: -120
wait 0.1 seconds
wait until <(wish) = [ok]>
start sound [Zip]
repeat 12
  change y by 4
  wait 0.05 seconds
  change y by -4
  wait 0.05 seconds
end` },
      { name: 'Dani', from: 'Dani', x: -140, y: -50, size: 75, costumes: ['Dani-a', 'Dani-b', 'Dani-c'], sounds: ['Tada', 'Coin'], code: `
when green flag clicked
switch backdrop to [Room 2]
switch costume to [Dani-a]
set [wish] to [all]
set [budget] to 0
set [days] to 0
set [weather] to []
set [cost] to 0
say [Welcome! Let us plan a trip.] for 2 seconds
repeat until <(wish) = [ok]>
  if <<(wish) = [budget]> or <(wish) = [all]>> then
    set [budget] to 0
    repeat until <(budget) > 0>
      ask [How many dollars can you spend?] and wait
      set [budget] to (round (answer))
    end
  end
  if <<(wish) = [days]> or <(wish) = [all]>> then
    set [days] to 0
    repeat until <<(days) > 0> and <(days) < 31>>
      ask [How many days, from 1 to 30?] and wait
      set [days] to (round (answer))
    end
  end
  if <<(wish) = [weather]> or <(wish) = [all]>> then
    set [weather] to []
    repeat until <<(weather) = [warm]> or <(weather) = [cold]>>
      ask [Do you like it warm or cold?] and wait
      set [weather] to (answer)
    end
  end
  if <(weather) = [warm]> then
    set [place] to [Beach hotel]
    set [price] to 90
    if <((price) * (days)) > (budget)> then
      set [place] to [Park camp]
      set [price] to 35
    end
  else
    set [place] to [Ski hotel]
    set [price] to 120
    if <((price) * (days)) > (budget)> then
      set [place] to [Ice cabin]
      set [price] to 50
    end
  end
  set [cost] to ((price) * (days))
  if <(place) = [Beach hotel]> then
    switch backdrop to [Beach Malibu]
  end
  if <(place) = [Park camp]> then
    switch backdrop to [Woods And Bench]
  end
  if <(place) = [Ski hotel]> then
    switch backdrop to [Slopes]
  end
  if <(place) = [Ice cabin]> then
    switch backdrop to [Arctic]
  end
  switch costume to [Dani-b]
  start sound [Coin]
  if <(cost) > (budget)> then
    set [nights] to ([floor] of ((budget) / (price)))
    say (join (place) (join [ costs $] (join (cost) (join [. You can pay for ] (join (nights) [ days.]))))) for 3 seconds
    ask [Type budget, days or weather to change it.] and wait
  else
    say (join (place) (join [, ] (join (days) (join [ days, $] (join (cost) (join [. You keep $] ((budget) - (cost)))))))) for 3 seconds
    ask [Type ok to book, or budget, days or weather to change it.] and wait
  end
  set [wish] to (answer)
  if <<(cost) > (budget)> and <(wish) = [ok]>> then
    say [First we need a plan that you can pay for.] for 2 seconds
    set [wish] to [none]
  end
end
start sound [Tada]
switch costume to [Dani-c]
say (join [Booked! Pack for ] (join (days) (join [ ] (join (weather) [ days.]))))` }
    ],
    steps: [
      { title: 'Save three answers', do: 'Ask for budget, days and weather, and save each one right away. Ask again if an answer makes no sense.', code: 'repeat until <(budget) > 0>\n  ask [How many dollars can you spend?] and wait\n  set [budget] to (round (answer))\nend' },
      { title: 'Find a trip', do: 'Warm means the beach for 90 dollars a day. If that is too much for the budget, take the camp for 35. Do the same for cold, with 120 and 50.' },
      { title: 'The plan', do: 'Work out the cost and repeat the whole plan: place, days, cost and the money that is left.' },
      { title: 'Change one answer', do: 'Ask for a wish. Put each question into an if, so that only the one the player named is asked again.', code: 'if <<(wish) = [days]> or <(wish) = [all]>> then\nend' },
      { title: 'Work it out again', do: 'Put everything into a loop that ends with ok. The trip and the cost are found again in every round.' },
      { title: 'Too expensive', do: 'If even the cheaper trip costs too much, say for how many days the money is enough, and do not accept ok.' }
    ],
    hints: ['Start with wish = all. Then the first round asks all questions, and later rounds ask only one.', 'place, price and cost all depend on the answers. Set them inside the loop, below the questions.', 'For the days the player can pay, use floor: 170 dollars at 50 a day are 3 days, not 3.4.'],
    play: [['wait', 2.3], ['is', 'asked().includes("dollars")', 'asks for the budget'], ['answer', 'lots'], ['is', 'asked().includes("dollars")', 'a word is no budget'], ['answer', '500'], ['answer', '5'], ['answer', 'hot'], ['is', 'asked().includes("warm or cold")', 'asks again'], ['answer', 'warm'], ['is', 'v("cost") === 450 && s("Dani").saying === "Beach hotel, 5 days, $450. You keep $50" && backdrop() === "Beach Malibu"', 'plan one'], ['shot'], ['wait', 3.2], ['answer', 'days'], ['is', 'asked().includes("How many days")', 'asks only for the days'], ['answer', '6'], ['is', 'v("budget") === 500 && v("cost") === 210 && v("place") === "Park camp"', 'the plan is worked out again'], ['wait', 3.2], ['answer', 'weather'], ['answer', 'Cold'], ['is', 'v("cost") === 300 && backdrop() === "Arctic"', 'cold is accepted in big letters too'], ['wait', 3.2], ['answer', 'budget'], ['answer', '170'], ['is', 's("Dani").saying.includes("pay for 3 days")', 'too expensive'], ['wait', 3.2], ['answer', 'ok'], ['is', 's("Dani").saying.includes("First we need")', 'cannot book it'], ['wait', 5.6], ['answer', 'days'], ['answer', '1'], ['wait', 3.2], ['answer', 'ok'], ['is', 's("Dani").saying === "Booked! Pack for 1 Cold days." && v("cost") === 120', 'booked'], ['flag'], ['is', 'v("budget") === 0 && v("cost") === 0 && v("wish") === "all" && backdrop() === "Room 2"', 'resets']]
  },
  questions: [
    { l: 1, q: 'When should you save an answer in a variable?', a: ['Right after the question', 'After the last question', 'Before the question', 'At the end of the game'], why: 'The next question overwrites the answer.' },
    { l: 1, q: 'How many answers can the answer block hold at once?', a: ['One', 'Two', 'Ten', 'As many as you ask'], why: 'It only keeps the last thing that was typed.' },
    { l: 1, q: 'What does overwrite mean?', a: ['Replace an old value by a new one', 'Write a value above the sprite', 'Add a new value to an old one', 'Save a value in two variables'], why: 'After overwriting, the old value is gone.' },
    { l: 1, q: 'Which is the best name for the variable that holds the number of guests?', a: ['guests', 'x2', 'answer', 'thing'], why: 'A clear name tells everybody what is inside.' },
    { l: 2, q: 'The player types Mia, then 8, then blue. What is in name?', code: 'ask [Name?] and wait\nask [Age?] and wait\nask [Color?] and wait\nset [name] to (answer)', a: ['blue', 'Mia', '8', 'Mia8blue'], why: 'Nothing was saved in between, so only the last answer is left.' },
    { l: 2, q: 'What is total at the end?', code: 'set [tickets] to 2\nset [total] to ((tickets) * 7)\nset [tickets] to 5', prove: ['v("total")'], a: ['14', '35', '7', '5'], why: 'total was worked out while tickets was 2. It does not change by itself.' },
    { l: 2, q: 'What does the sprite say?', code: 'set [a] to [red]\nset [b] to [blue]\nset [a] to (b)\nset [b] to (a)\nsay (join (a) (b))', prove: ['s("Cat").saying'], a: ['blueblue', 'bluered', 'redblue', 'redred'], why: 'The first swap step overwrites red, and then it is lost. A third variable is needed.' },
    { l: 2, q: 'Another sprite should use the saved name. What must be true?', a: ['The variable is for all sprites', 'Both sprites ask the question', 'The sprites touch each other', 'The answer block is on the stage'], why: 'A variable "for this sprite only" cannot be picked in the variable blocks of other sprites.' },
    { l: 2, q: 'The player types 4 and then 6. What does the sprite say?', code: 'ask [Width?] and wait\nset [width] to (answer)\nask [Height?] and wait\nsay ((width) * (answer))', a: ['24', '36', '16', '10'], why: 'width keeps the 4, and answer holds the 6.' },
    { l: 3, q: 'A party planner shows the old price after the number of guests is changed. What is the best fix?', a: ['Work out the price again after each change', 'Ask for the price at the very beginning', 'Show the price in a much bigger font', 'Stop players from changing the guests'], why: 'The price depends on the guests, so it has to be updated with them.' },
    { l: 3, q: 'What are the values after this script?', code: 'set [a] to 3\nset [b] to 9\nset [help] to (a)\nset [a] to (b)\nset [b] to (help)\nset [result] to (join (a) (join [ ] (b)))', prove: ['v("result")'], a: ['9 3', '3 9', '9 9', '3 3'], why: 'help keeps the old value of a, so the swap works.' },
    { l: 3, q: 'A form asks 6 questions. The player wants to change only number 4. Which design is best?', a: ['Each question stands in its own if', 'All of the questions are asked again', 'The form is closed and opened again', 'The answer block is changed by hand'], why: 'The program can then repeat one question and leave the other answers alone.' },
    { l: 3, q: 'What is steps at the end?', code: 'set [days] to 1\nset [steps] to 0\nset [goal] to 100\nrepeat until <(steps) > (goal)>\n  change [steps] by ((days) * 20)\n  change [days] by 1\nend', prove: ['v("steps")'], a: ['120', '100', '60', '200'], why: 'It adds 20, 40 and 60. The sum 120 is the first one above 100.' },
    { l: 3, q: 'Every guest is called "vanilla" in the greeting. Which script has this bug?', a: ['Ask name, ask ice cream, set name', 'Ask name, set name, ask ice cream', 'Ask ice cream, ask name, set name', 'Ask name, set name, say name'], why: 'The ice cream answer replaced the name before it was saved.' }
  ]
}
