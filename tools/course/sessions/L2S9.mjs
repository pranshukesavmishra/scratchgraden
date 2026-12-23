const ask = (v, q) => `
set [${v}] to []
repeat until <([length] of (${v})) > 0>
  ask [${q}] and wait
  set [${v}] to (answer)
end`.replace(/\(\[length\] of \((\w+)\)\)/, '(length of ($1))')
export default {
  id: 'L2S9', title: 'Ask and answer', concept: 'Reading what the player types',
  goals: ['I can ask a question and use the answer in a sentence.', 'I can explain why the answer block changes with every question.', 'I can react to an empty answer and ask again.'],
  hook: 'So far your sprites only talk. Today they learn to listen. What would you ask a visitor from another planet, and what would it do with your answer?',
  explain: [
    "**ask and wait** shows a question and opens a box to type in. The script stops there until the player presses Enter or clicks the check mark. The text is then in the round **answer** block.",
    "There is only **one answer** for the whole project. The next question overwrites the last answer. So use it at once, or copy it into a variable before you ask again.",
    "**join** glues texts together, but it adds no spaces. Write the space yourself: join [Hello ] with answer. And be ready for surprises: somebody may press Enter without typing. Then the **length of** answer is 0, and you can ask again."
  ],
  why: 'Chat helpers, quizzes and password screens all begin with one question and a program that waits.',
  blocks: ['ask () and wait', 'answer', 'join () ()', 'length of ()', 'if <> then else', 'repeat until <>'],
  examples: [
    { title: 'Use it at once', code: 'when green flag clicked\nask [Which season do you like best?] and wait\nsay (join [Oh, I love ] (join (answer) [ too!])) for 3 seconds', note: 'Look at the spaces: one after "love" and one before "too".' },
    { title: 'Do not accept nothing', code: 'ask [What is your team called?] and wait\nrepeat until <(length of (answer)) > 0>\n  ask [Please type a name for the team.] and wait\nend\nsay (join [Go, ] (answer))', note: 'The loop runs only if the first answer was empty.' },
    { title: 'Two asks, one answer', code: 'ask [Type a number] and wait\nset [first] to (answer)\nask [Type another number] and wait\nsay ((first) + (answer))', note: 'The copy in first keeps the first number safe.' }
  ],
  vocab: ['Input: what the player gives to the program.', 'answer: the block that holds the last thing the player typed.', 'join: put two pieces of text together.', 'String: a piece of text in a program.'],
  teach: ['Play robot: a child is the program, asks a question and freezes until the class answers. Then the child must build a sentence with the answer.', 'Show answer on the stage and ask three questions. Watch the value change each time.', 'Build join without spaces and laugh about HelloMaya. Fix it together.', 'Press Enter without typing. What does the sprite say now? Add the check for length 0.'],
  watch: ['Two questions are asked before the first answer is used, so the first one is lost. Copy it or use it at once.', 'The words stick together. Put the space inside the text of join.', 'The child types quotation marks or brackets into the answer. Only the word itself is needed.'],
  ask: ['What does the script do while the box is open? It waits.', 'Where does the typed text go? Into the answer block.', 'What is the length of an empty answer? 0.'],
  support: 'Give a sentence with a gap on paper. The child writes the answer into the gap first, and then builds the same sentence with join.',
  stretch: 'Let the story machine tell the same words in a second, completely different story.',
  homework: 'Write five questions that an alien might ask about your home. For each one, write the sentence it would say with the answer.',
  easy: {
    title: 'Friendly Alien', story: 'Tera has landed and is very curious about people. It asks, listens, and always finds something nice to say.', how: 'Type your answers and press Enter.',
    backdrops: ['Space City 1'], vars: {},
    sprites: [
      { name: 'Tera', from: 'Tera', x: -60, y: -60, size: 110, costumes: ['tera-a', 'tera-b', 'tera-c', 'tera-d'], sounds: ['Boop Bing Bop', 'Space Noise', 'Tada'], code: `
when green flag clicked
go to x: -60 y: -60
clear graphic effects
switch costume to [tera-a]
start sound [Space Noise]
ask [Greetings! What is your name?] and wait
if <(length of (answer)) = 0> then
  say [A secret name? How exciting!] for 2 seconds
else
  switch costume to [tera-b]
  say (join [Hello, ] (join (answer) [! What a fine name.])) for 2 seconds
  say (join [It has ] (join (length of (answer)) [ letters. I counted!])) for 2 seconds
end
ask [How old are you?] and wait
if <(answer) > 0> then
  switch costume to [tera-c]
  say (join [Next year you will be ] (join ((answer) + 1) [. I am 312.])) for 3 seconds
else
  say [Hmm, that is not a number I know.] for 2 seconds
end
ask [What do humans like to eat?] and wait
if <<(answer) = [pizza]> or <(answer) = [chocolate]>> then
  start sound [Tada]
  switch costume to [tera-d]
  say [We have that in space too!] for 2 seconds
else
  start sound [Boop Bing Bop]
  say (join [I must try ] (join (answer) [. Is it crunchy?])) for 3 seconds
end
repeat 10
  change [color] effect by 20
  wait 0.05 seconds
end
say [Bye bye! Write to me.]` }
    ],
    steps: [
      { title: 'First question', do: 'Ask for the name and greet the visitor with join. Mind the spaces.', code: 'say (join [Hello, ] (join (answer) [!]))' },
      { title: 'No answer', do: 'If the length of the answer is 0, say something else.' },
      { title: 'Calculate with an answer', do: 'Ask for the age. If it is a number above 0, say how old the visitor will be next year.', code: 'say ((answer) + 1)' },
      { title: 'React to certain words', do: 'Ask for a food. For pizza or chocolate the alien has a special reply, for anything else a general one.' },
      { title: 'Bring it to life', do: 'Change the costume for each mood, add sounds, and say goodbye with a color effect.' }
    ],
    play: [['is', 'asked().includes("name")', 'asks'], ['shot'], ['answer', 'Leo'], ['is', 's("Tera").saying === "Hello, Leo! What a fine name."', 'greets by name'], ['wait', 2], ['is', 's("Tera").saying === "It has 3 letters. I counted!"', 'counts letters'], ['wait', 2.2], ['answer', '9'], ['is', 's("Tera").saying.includes("you will be 10")', 'adds one'], ['wait', 3.2], ['answer', 'Pizza'], ['is', 's("Tera").saying.includes("in space too")', 'knows pizza, big or small letters'], ['wait', 3], ['is', 's("Tera").saying.includes("Bye")', 'says goodbye'], ['flag'], ['answer', ''], ['is', 's("Tera").saying.includes("secret")', 'empty name'], ['wait', 2.2], ['answer', 'old'], ['is', 's("Tera").saying.includes("Next year") || s("Tera").saying.includes("not a number")', 'a reply for every age']]
  },
  tough: {
    title: 'Story Machine', story: 'The old wizard writes books, but he has run out of words. Lend him five, and he turns them into a story with moving pictures.', how: 'Answer five questions. Empty answers are not accepted, and the number must be from 1 to 9. Click the wizard to hear the story again.',
    backdrops: ['Room 1', 'Castle 2', 'Jungle', 'Party'], vars: { animal: '', food: '', noise: '', hops: '', friend: '', state: 'asking' },
    sprites: [
      { name: 'Hero', from: 'Rabbit', x: 60, y: -90, size: 55, rot: 'left-right', visible: false, costumes: ['rabbit-a', 'rabbit-b', 'rabbit-c'], sounds: ['Boing', 'Crunch'], code: `
when green flag clicked
hide

when backdrop switches to [Castle 2]
go to x: 150 y: -100
point in direction -90
show

when backdrop switches to [Jungle]
go to x: 180 y: -110
point in direction -90
wait 3 seconds
repeat (hops)
  start sound [Boing]
  change y by 40
  change x by -15
  wait 0.12 seconds
  change y by -40
  wait 0.12 seconds
end

when backdrop switches to [Party]
go to x: 90 y: -80
repeat 4
  next costume
  start sound [Crunch]
  wait 0.4 seconds
end

when backdrop switches to [Room 1]
hide` },
      { name: 'Wizard', from: 'Wizard', x: -150, y: -45, size: 60, costumes: ['wizard-a', 'wizard-b', 'wizard-c'], sounds: ['Magic Spell', 'Triumph'], code: `
when green flag clicked
set [state] to [asking]
switch backdrop to [Room 1]
switch costume to [wizard-a]${ask('animal', 'Give me an animal.')}${ask('food', 'Now something to eat.')}${ask('noise', 'A funny noise, please.')}
set [hops] to 0
repeat until <<(hops) > 0> and <(hops) < 10>>
  ask [A number from 1 to 9?] and wait
  set [hops] to (round (answer))
end${ask('friend', 'The name of a friend?')}
set [state] to [ready]
start sound [Magic Spell]
switch costume to [wizard-b]
say [Wonderful words! Click me and listen.]
forever
  wait until <(state) = [telling]>
  switch costume to [wizard-c]
  switch backdrop to [Castle 2]
  say (join [Once a very small ] (join (animal) [ lived near a castle.])) for 3 seconds
  say (join [Every night it dreamed of ] (join (food) [.])) for 3 seconds
  switch backdrop to [Jungle]
  say (join [One day it heard a loud ] (join (noise) [ from the jungle!])) for 3 seconds
  say (join [It took ] (join (hops) (join [ brave hops, shouting ] (join (noise) [!])))) for 4 seconds
  switch backdrop to [Party]
  say (join [It was only ] (join (friend) [, who had a surprise.])) for 3 seconds
  say (join (friend) (join [ and the ] (join (animal) (join [ ate ] (join (hops) (join [ plates of ] (join (food) [.]))))))) for 4 seconds
  start sound [Triumph]
  say [The end. Click me to hear it again.]
  switch costume to [wizard-b]
  set [state] to [ready]
end

when this sprite clicked
if <(state) = [ready]> then
  set [state] to [telling]
end` }
    ],
    steps: [
      { title: 'Five empty boxes', do: 'Make a variable for each word: animal, food, noise, hops and friend. Start each one as an empty text.' },
      { title: 'Ask until there is an answer', do: 'Repeat the question until the variable has at least one letter.', code: 'repeat until <(length of (animal)) > 0>\n  ask [Give me an animal.] and wait\n  set [animal] to (answer)\nend' },
      { title: 'A number in a range', do: 'For the hops, ask again until the number is above 0 and below 10. Round it, in case somebody types 2.5.' },
      { title: 'Tell the story', do: 'Build each sentence with join. Say it with enough time to read. Every word should be used at least once.' },
      { title: 'Moving pictures', do: 'Switch the backdrop for each chapter. The hero acts: it hops exactly as many times as the player said.' },
      { title: 'Again', do: 'Clicking a sprite again restarts its click script. So let the click only change the state, and let the main script wait for it and tell the story.' }
    ],
    hints: ['Long sentences are joins inside joins. Build them from the end: the last word first, and then put it into the next join.', 'If a word from an old game shows up, the variables were not emptied on the flag.', 'Give the wizard a state: asking, ready or telling. A click works only when it is ready.'],
    play: [['is', 'asked() === "Give me an animal."', 'asks'], ['answer', ''], ['is', 'asked() === "Give me an animal."', 'asks again after an empty answer'], ['answer', 'crocodile'], ['answer', 'noodles'], ['answer', 'plop'], ['answer', '25'], ['is', 'asked().includes("1 to 9")', '25 is not accepted'], ['answer', 'four'], ['is', 'asked().includes("1 to 9")', 'a word is not accepted'], ['answer', '4'], ['answer', 'Ada'], ['is', 'v("state") === "ready" && v("animal") === "crocodile" && v("friend") === "Ada" && v("hops") === 4', 'all five are saved'], ['click', 'Wizard'], ['is', 'backdrop() === "Castle 2" && s("Wizard").saying === "Once a very small crocodile lived near a castle." && s("Hero").visible', 'the story begins'], ['shot'], ['click', 'Wizard'], ['wait', 3], ['is', 's("Wizard").saying.includes("noodles")', 'a second click changes nothing'], ['wait', 6.5], ['is', 's("Wizard").saying === "It took 4 brave hops, shouting plop!"', 'chapter two'], ['wait', 3], ['is', 'Math.round(s("Hero").x) === 120 && Math.round(s("Hero").y) === -110', 'hops exactly 4 times'], ['wait', 4], ['is', 's("Wizard").saying === "Ada and the crocodile ate 4 plates of noodles."', 'last sentence'], ['wait', 4], ['is', 'v("state") === "ready"', 'ready again'], ['flag'], ['is', 'v("animal") === "" && v("state") === "asking" && backdrop() === "Room 1" && !s("Hero").visible', 'resets']]
  },
  questions: [
    { l: 1, q: 'What does the script do after ask and wait?', a: ['It waits until the player answers', 'It goes on after one second', 'It stops all the other scripts', 'It types an answer by itself'], why: 'The script goes on only when the player presses Enter or clicks the check mark.' },
    { l: 1, q: 'Where can you find what the player typed?', a: ['In the answer block', 'In the timer block', 'In the say block', 'In the size block'], why: 'answer holds the last thing that was typed.' },
    { l: 1, q: 'What does join [sun] [flower] give?', a: ['sunflower', 'sun flower', 'sun+flower', 'flowersun'], why: 'join puts the texts side by side without a space.' },
    { l: 1, q: 'What is the length of the text "hello"?', a: ['5', '1', '6', '0'], why: 'It counts the letters: h, e, l, l, o.' },
    { l: 2, q: 'The player types Tom and then red. What does the sprite say?', code: 'ask [Name?] and wait\nask [Color?] and wait\nsay (join [Hi ] (answer))', a: ['Hi red', 'Hi Tom', 'Hi Tomred', 'Hi answer'], why: 'The second answer has replaced the first.' },
    { l: 2, q: 'What does the sprite say?', code: 'set [pet] to [cat]\nsay (join (pet) (join [ and ] (join (pet) [fish])))', prove: ['s("Cat").saying'], a: ['cat and catfish', 'cat and cat fish', 'catandcatfish', 'pet and petfish'], why: 'Only the text " and " has spaces, so catfish is one word.' },
    { l: 2, q: 'The player types 7. What does the sprite say?', code: 'ask [Number?] and wait\nsay (join (answer) (answer))', a: ['77', '14', '7 7', '49'], why: 'join does not add numbers. It puts the texts side by side.' },
    { l: 2, q: 'The player presses Enter without typing. What does the sprite say?', code: 'ask [Your name?] and wait\nif <(length of (answer)) = 0> then\n  say [Who are you?]\nelse\n  say (answer)\nend', a: ['Who are you?', 'Your name?', 'answer', 'Nothing at all'], why: 'An empty answer has the length 0.' },
    { l: 2, q: 'What does the sprite say if word is "tiger"?', code: 'set [word] to [tiger]\nsay (join (letter 1 of (word)) (letter (length of (word)) of (word)))', prove: ['s("Cat").saying'], a: ['tr', 'ti', '15', 'rt'], why: 'It joins the first letter and the last one, which is letter 5.' },
    { l: 3, q: 'A program must greet the player by name after the third question. Now it says "Hi blue". What is the best fix?', a: ['Copy the name into a variable at once', 'Ask for the name again at the end', 'Use the join block two more times', 'Put a wait after the third question'], why: 'answer is overwritten by each question. A variable keeps the name.' },
    { l: 3, q: 'What is wrong with this loop?', code: 'ask [Yes or no?] and wait\nrepeat until <(answer) = [yes]>\n  say [Please think again.]\nend', a: ['It never asks again, so it never ends', 'It accepts yes only in capital letters', 'It ends as soon as the answer is no', 'It asks two questions at the same time'], why: 'Inside the loop there must be another ask, or the answer cannot change.' },
    { l: 3, q: 'What is code at the end?', code: 'set [word] to [robot]\nset [code] to []\nset [i] to (length of (word))\nrepeat (length of (word))\n  set [code] to (join (code) (letter (i) of (word)))\n  change [i] by -1\nend', prove: ['v("code")'], a: ['tobor', 'robot', 'rrrrr', 't'], why: 'The loop starts with the last letter and goes back to the first.' },
    { l: 3, q: 'The question "Shall we start?" should accept yes, YES and y. Which test is right?', a: ['(answer = yes) or (answer = y)', '(answer = yes) and (answer = y)', 'answer = yes or y', 'not (answer = no)'], why: 'Big letters do not matter for =, so two questions joined with or are enough.' },
    { l: 3, q: 'A player types "ten" when asked for an age. What does this say?', code: 'set [typed] to [ten]\nsay ((typed) + 1)', prove: ['s("Cat").saying'], a: ['1', '11', 'ten1', 'ten'], why: 'Scratch cannot calculate with a word, so it uses 0, and 0 + 1 is 1. Check answers before you calculate.' }
  ]
}
