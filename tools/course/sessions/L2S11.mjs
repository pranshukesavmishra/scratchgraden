const W = [['wait', 0.1], ['wait', 0.4]] // time to check the letters of an answer
export default {
  id: 'L2S11', title: 'Checking answers', concept: 'Comparing typed text, close answers and try again loops',
  goals: ['I can check a typed answer with equals and with contains.', 'I can keep asking until the answer is right.', 'I can give a useful hint by looking at single letters.'],
  hook: 'Type a password with one extra space and the computer says no. You can see it is almost right. Can a computer see almost?',
  explain: [
    "**answer = [owl]** compares the whole text. Scratch does not care about capital letters, so OWL and owl match. It does care about spaces and spelling, so \"an owl\" and \"owl \" are both wrong.",
    "**contains** asks a softer question: is this text somewhere inside the answer? \"I think it is an owl\" contains owl. Be careful, because \"bowl\" and \"growl\" contain owl too.",
    "To let players try again, put **ask** inside **repeat until**. The loop ends only when the answer is right. Without the loop, a wrong answer just runs past the check and the game goes on.",
    "**letter 1 of (word)** and **length of (word)** look inside a word. With them you can say which letters match, not only right or wrong. That is how a hint is made."
  ],
  why: 'Search boxes, log in pages and spelling games all have to decide whether typed text is close enough.',
  blocks: ['ask () and wait', 'answer', '() = ()', '() contains ()?', 'repeat until <>', 'letter () of ()', 'length of ()'],
  examples: [
    { title: 'Ask until it is right', code: 'when green flag clicked\nask [What do bees make?] and wait\nrepeat until <(answer) = [honey]>\n  ask [Not yet. What do bees make?] and wait\nend\nsay [Sweet!] for 2 seconds', note: 'A right first answer skips the loop completely.' },
    { title: 'Accept a full sentence', code: 'when green flag clicked\nask [Which planet has big rings?] and wait\nif <(answer) contains [saturn] ?> then\n  say [Yes, Saturn!] for 2 seconds\nelse\n  say [Think of rings.] for 2 seconds\nend', note: '"It is Saturn" counts as right too.' },
    { title: 'Compare first letters', code: 'when green flag clicked\nset [word] to [window]\nask [Spell the glass thing in a wall.] and wait\nif <(letter 1 of (answer)) = (letter 1 of (word))> then\n  say [Good first letter.] for 2 seconds\nend', note: 'One letter of the answer is checked against one letter of the word.' }
  ],
  vocab: ['Text: letters, spaces and signs that Scratch keeps in order.', 'Contains: true when one text is found anywhere inside another.', 'Hint: a clue that helps without giving the answer away.', 'Length: how many characters a text has, spaces included.'],
  teach: ['Click an equals block with a typed word on each side. Try capitals, a space at the end and one wrong letter. Record true or false on the board.', 'Swap equals for contains and test the same words. Ask the class to find a word that fools contains.', 'Build ask, then an if. Type a wrong answer and see the game carry on. Replace it with repeat until.', 'Put letter 1 of answer in a say block. Then compare it with letter 1 of the secret word.', 'Agree on a rule for hints: the first one is small, the next one is bigger.'],
  watch: ['The ask block is outside the loop, so the same wrong answer is checked for ever and the game freezes. Ask again inside the loop.', 'The secret word is typed with a space after it, so nothing ever matches. Click at the end of the word and delete the space.', 'contains is the wrong way round. The long text goes in the first gap and the word you look for goes in the second.'],
  ask: ['When is contains better than equals? When the player may type a whole sentence.', 'Why must ask be inside the loop? The loop needs a new answer to check each time.', 'What does letter 1 of tiger give? The letter t.'],
  support: 'Give one working ask and repeat until pair. Let the child change the riddle, the answer and the message for a wrong try.',
  stretch: 'Accept two spellings of the same word, such as gray and its British spelling, by joining two checks with or.',
  homework: 'Write three riddles about things in your kitchen. For each one, list two answers that should count and one close answer that should not.',
  easy: {
    title: 'Riddle Door', story: 'The gatekeeper opens the castle only for riddle solvers. Two right answers and you are inside.', how: 'Type your answer and press Enter. Wrong answers get another try.',
    backdrops: ['Castle 1', 'Castle 3'], vars: { tries: 0 }, show: ['tries'],
    sprites: [
      { name: 'Gatekeeper', from: 'Wizard Girl', x: -140, y: -80, size: 75, sounds: ['Boing', 'Door Closing'], give: 'when green flag clicked\nswitch backdrop to [Castle 1]', code: `
when green flag clicked
set [tries] to 1
ask [I have keys but no locks. You play me. What am I?] and wait
repeat until <<(answer) contains [piano] ?> or <(answer) contains [keyboard] ?>>
  start sound [Boing]
  change [tries] by 1
  ask [No. I make music. What am I?] and wait
end
say [Right! One more.] for 1 seconds
ask [I get wetter as I dry you. What am I?] and wait
repeat until <(answer) contains [towel] ?>
  start sound [Boing]
  change [tries] by 1
  ask [No. Look in the bathroom. What am I?] and wait
end
start sound [Door Closing]
switch backdrop to [Castle 3]
say (join [Welcome in! Tries: ] (tries)) for 3 seconds` },
      { name: 'Unicorn', from: 'Unicorn 2', x: 130, y: -70, size: 85, visible: false, code: `
when green flag clicked
hide

when backdrop switches to [Castle 3]
show
start sound [magic spell]
say [You solved it!] for 3 seconds` }
    ],
    steps: [
      { title: 'Ask the first riddle', do: 'On the gatekeeper, set tries to 1 and ask the riddle about keys.' },
      { title: 'Keep asking', do: 'Add a repeat until loop. Inside, play a sound, add one try and ask again with a hint.', code: 'repeat until <(answer) contains [piano] ?>\n  change [tries] by 1\n  ask [No. I make music. What am I?] and wait\nend' },
      { title: 'Allow two answers', do: 'A keyboard is right as well. Join two contains checks with or.', code: 'repeat until <<(answer) contains [piano] ?> or <(answer) contains [keyboard] ?>>\nend' },
      { title: 'Add the towel riddle', do: 'Build the second riddle the same way, with its own hint.' },
      { title: 'Open the door', do: 'Switch the backdrop and say how many tries it took. The unicorn shows when the backdrop switches.' }
    ],
    play: [['is', 'v("tries") === 1 && s("Gatekeeper").saying.includes("keys")', 'asks the first riddle'], ['answer', 'a door'], ...W, ['is', 'v("tries") === 2 && s("Gatekeeper").saying.includes("music")', 'wrong gives a hint'], ['answer', 'A Piano'], ...W, ['wait', 1], ['is', 's("Gatekeeper").saying.includes("wetter")', 'moves on'], ['answer', 'soap'], ...W, ['is', 'v("tries") === 3', 'counts tries'], ['answer', 'it is a towel'], ...W, ['wait', 0.3], ['shot'], ['is', 'backdrop() === "Castle 3" && s("Unicorn").visible', 'door opens'], ['flag'], ['is', 'backdrop() === "Castle 1" && !s("Unicorn").visible && v("tries") === 1', 'resets']]
  },
  tough: {
    title: 'Spelling Coach', story: 'Coach Toucan shows a picture and gives a clue. You spell the word. Each wrong try tells you how many letters are in the right place.', how: 'Type the word and press Enter. 3 stars for the first try, 2 for the second, 1 for the third.',
    backdrops: ['Room 1', 'Party'], vars: { round: 0, word: '', clue: '', hint: '', tries: 0, stars: 0, i: 0, match: 0, done: 'no' }, show: ['stars', 'tries'],
    sprites: [
      { name: 'Coach', from: 'Toucan', x: -130, y: -75, size: 100, sounds: ['Collect', 'Bonk', 'Win'], code: `
when green flag clicked
switch backdrop to [Room 1]
set [stars] to 0
set [tries] to 0
set [round] to 0
switch costume to [toucan-a]
say [Five words to spell. Ready?] for 2 seconds
repeat 5
  change [round] by 1
  if <(round) = 1> then
    set [word] to [guitar]
    set [clue] to [It has six strings.]
  end
  if <(round) = 2> then
    set [word] to [penguin]
    set [clue] to [A bird that swims.]
  end
  if <(round) = 3> then
    set [word] to [rocket]
    set [clue] to [It flies to space.]
  end
  if <(round) = 4> then
    set [word] to [rainbow]
    set [clue] to [Sun and rain make it.]
  end
  if <(round) = 5> then
    set [word] to [elephant]
    set [clue] to [It has a long trunk.]
  end
  set [tries] to 0
  set [hint] to [ Spell it.]
  set [done] to [no]
  repeat until <(done) = [yes]>
    ask (join (clue) (hint)) and wait
    change [tries] by 1
    if <(answer) = (word)> then
      set [done] to [yes]
      start sound [Collect]
      change [stars] by ((4) - (tries))
      say [Perfect spelling!] for 1 seconds
    else
      start sound [Bonk]
      set [match] to 0
      set [i] to 1
      repeat (length of (word))
        if <(letter (i) of (answer)) = (letter (i) of (word))> then
          change [match] by 1
        end
        change [i] by 1
      end
      say (join (match) [ letters are in the right place.]) for 2 seconds
      if <(tries) = 1> then
        set [hint] to (join [ It starts with ] (letter 1 of (word)))
      end
      if <(tries) = 2> then
        set [hint] to (join (join [ It has ] (length of (word))) [ letters.])
      end
      if <(tries) = 3> then
        say (join [It is spelled ] (word)) for 2 seconds
        set [done] to [yes]
      end
    end
  end
end
set [round] to 6
switch backdrop to [Party]
switch costume to [toucan-b]
start sound [Win]
say (join (join [You earned ] (stars)) [ of 15 stars!])` },
      { name: 'Guitar', x: 150, y: -50, size: 100, visible: false, code: `
when green flag clicked
forever
  if <(round) = 1> then
    show
  else
    hide
  end
end` },
      { name: 'Penguin', from: 'Penguin 2', x: 160, y: -70, size: 95, visible: false, code: `
when green flag clicked
forever
  if <(round) = 2> then
    show
  else
    hide
  end
end` },
      { name: 'Rocket', from: 'Rocketship', x: 160, y: -40, size: 75, visible: false, code: `
when green flag clicked
forever
  if <(round) = 3> then
    show
  else
    hide
  end
end` },
      { name: 'Rainbow', x: 150, y: 30, size: 110, visible: false, code: `
when green flag clicked
forever
  if <(round) = 4> then
    show
  else
    hide
  end
end` },
      { name: 'Elephant', x: 140, y: -80, size: 90, visible: false, code: `
when green flag clicked
forever
  if <(round) = 5> then
    show
  else
    hide
  end
end` }
    ],
    steps: [
      { title: 'Plan the words', do: 'Make variables for round, word, clue, hint, tries, stars and done. Inside repeat 5, change round and use if blocks to pick the word and its clue.' },
      { title: 'Show the picture', do: 'Each picture sprite shows only in its own round. Build one script and drag it onto the others, then change the number.', code: 'forever\n  if <(round) = 1> then\n    show\n  else\n    hide\n  end\nend' },
      { title: 'Ask until done', do: 'Set done to no, then repeat until done = yes. Ask with the clue and the hint joined together.' },
      { title: 'Give stars', do: 'A right answer earns 4 minus tries, so the first try is worth 3.', code: 'change [stars] by ((4) - (tries))' },
      { title: 'Count matching letters', do: 'For a wrong answer, walk along the word with i and compare one letter at a time.', code: 'if <(letter (i) of (answer)) = (letter (i) of (word))> then\n  change [match] by 1\nend' },
      { title: 'Grow the hints', do: 'After try 1 show the first letter. After try 2 show the length. After try 3 tell the word and set done to yes.' },
      { title: 'Finish the lesson', do: 'After the last word, set round to 6 so that no picture shows, then say the stars.' }
    ],
    hints: ['A picture that never hides? Its if block needs an else with hide inside.', 'Set match to 0 and i to 1 before the counting loop, or the last word is still being counted.', 'The third wrong try must also set done to yes. If it does not, the loop asks for ever.'],
    play: [['wait', 2.2], ['is', 'v("round") === 1 && s("Guitar").visible && !s("Penguin").visible', 'first word with its picture'], ['answer', 'GUITAR'], ...W, ['is', 'v("stars") === 3', 'first try gives 3 and capitals are fine'], ['wait', 1.2], ['is', 's("Penguin").visible && !s("Guitar").visible', 'next picture'], ['answer', 'pengwin'], ...W, ['is', 'v("match") === 6 && v("stars") === 3', 'six letters match'], ['wait', 2.1], ['is', 's("Coach").saying.includes("starts with p")', 'first hint'], ['shot'], ['answer', 'penguin'], ...W, ['is', 'v("stars") === 5', 'second try gives 2'], ['wait', 1.2], ['answer', 'x'], ...W, ['wait', 2.1], ['answer', 'y'], ...W, ['wait', 2.1], ['is', 's("Coach").saying.includes("6 letters")', 'second hint'], ['answer', 'z'], ...W, ['wait', 4.4], ['is', 'v("round") === 4 && v("stars") === 5', 'three wrong tries move on'], ['answer', 'rainbow'], ...W, ['wait', 1.2], ['answer', 'elephant'], ...W, ['wait', 1.3], ['is', 'backdrop() === "Party" && s("Coach").saying.includes("11 of 15") && !s("Elephant").visible', 'ends with the stars'], ['flag'], ['is', 'v("stars") === 0 && backdrop() === "Room 1"', 'plays again']]
  },
  questions: [
    { l: 1, q: 'Which block is true when a word is found anywhere inside a longer text?', a: ['contains', 'equals', 'length of', 'letter 1 of'], why: 'contains looks through the whole text for the smaller one.' },
    { l: 1, q: 'What does letter 2 of [crab] give?', code: 'say (letter 2 of [crab])', prove: ['s("Cat").saying'], a: ['r', 'c', 'cr', '2'], why: 'Letters are counted from 1, so the second letter is r.' },
    { l: 1, q: 'Where does Scratch keep the text the player typed?', a: ['In the answer block', 'In the timer block', 'In the ask block', 'In the costume name'], why: 'answer always holds the last thing that was typed.' },
    { l: 1, q: 'What does length of [ice cream] count?', a: ['Every character, with the space', 'Only the letters', 'Only the words', 'Only the capital letters'], why: 'A space is a character too, so the length is 9.' },
    { l: 2, q: 'The secret word is lamp and the check is answer = [lamp]. Which player is marked wrong?', a: ['Ana, who types a lamp', 'Ben, who types LAMP', 'Cara, who types Lamp', 'Dev, who types lamp'], why: 'Capitals do not matter to equals, but an extra word does.' },
    { l: 2, q: 'What is in result at the end?', code: 'set [result] to [no]\nif <[MOON] = [moon]> then\n  set [result] to [yes]\nend', prove: ['v("result")'], a: ['yes', 'no', 'MOON', '0'], why: 'Equals ignores capital letters, so the two words match.' },
    { l: 2, q: 'The player types "a cat" and then "cat". How many times is the question asked?', code: 'ask [Which pet says meow?] and wait\nrepeat until <(answer) = [cat]>\n  ask [Which pet says meow?] and wait\nend', a: ['2', '1', '3', 'It never stops'], why: '"a cat" is not equal to cat, so the loop asks once more.' },
    { l: 2, q: 'Which typed word wrongly passes this check?', code: 'if <(answer) contains [ant] ?> then\n  say [Yes, an ant!]\nend', a: ['plant', 'spider', 'beetle', 'nat'], why: 'The letters a, n, t sit together inside plant.' },
    { l: 2, q: 'What does the sprite say?', code: 'set [word] to [table]\nsay (length of (word))', prove: ['s("Cat").saying'], a: ['5', '4', 'table', '1'], why: 'table has five letters.' },
    { l: 3, q: 'What is match at the end?', code: 'set [word] to [stone]\nset [guess] to [store]\nset [match] to 0\nset [i] to 1\nrepeat 5\n  if <(letter (i) of (word)) = (letter (i) of (guess))> then\n    change [match] by 1\n  end\n  change [i] by 1\nend', prove: ['v("match")'], a: ['4', '5', '3', '1'], why: 'Only letter 4 is different: n and r.' },
    { l: 3, q: 'The player types a wrong answer and the project freezes on it. Why?', code: 'ask [What is 6 times 7?] and wait\nrepeat until <(answer) = 42>\n  start sound [Pop]\nend', a: ['Nothing inside the loop asks again', 'equals cannot compare numbers', 'The sound stops the answer block', 'repeat until runs only one time'], why: 'The answer never changes in the loop, so the check stays false for ever.' },
    { l: 3, q: 'What is the last letter of any word called word?', a: ['letter (length of word) of word', 'letter 0 of word', 'length of word', 'letter 10 of word'], why: 'The last letter has the same number as the length.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [word] to [planet]\nset [out] to []\nset [i] to 6\nrepeat 6\n  set [out] to (join (out) (letter (i) of (word)))\n  change [i] by -1\nend\nsay (out)', prove: ['s("Cat").saying'], a: ['tenalp', 'planet', 'tttttt', 'telanp'], why: 'i counts down from 6, so the letters are joined from last to first.' },
    { l: 3, q: 'Your quiz should accept "goldfish" and "a goldfish", but not an empty answer. Which check is best?', a: ['answer contains goldfish', 'answer = goldfish', 'length of answer > 0', 'not answer = goldfish'], why: 'contains finds the word in both answers, and an empty answer does not contain it.' }
  ]
}
