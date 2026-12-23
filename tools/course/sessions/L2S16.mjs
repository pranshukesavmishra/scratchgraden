export default {
  id: 'L2S16', title: 'Game states', concept: 'One state variable that decides which rules are on',
  goals: ['I can name the states of a game and store the current one in a variable.', 'I can make scripts check the state before they act.', 'I can draw the arrows that lead from one state to the next.'],
  hook: 'Pour milk into a sleeping cat\'s bowl and nothing happens. Do it at breakfast and the cat runs. The same action gives another result. What changed?',
  explain: [
    "A **state** is the situation something is in right now, such as asleep or awake. It is in one state at a time. One variable called **state** is enough to remember which.",
    "Every script asks the state first. **If state = [asleep]** the click does one thing, and if it is awake the click does something else. The same event can have many meanings.",
    "A rule that changes the state is called a transition. \"When energy is 0, go from awake to asleep\" is one arrow in a drawing. Draw the arrows before you write the code.",
    "Two yes or no variables, such as sleeping and playing, can both say yes at once, and then the game is confused. With one state variable that cannot happen."
  ],
  why: 'Menus, traffic lights, doors, pets and boss fights are all built from states and the arrows between them.',
  blocks: ['set () to ()', 'if <> then else', '() = ()', 'forever', 'repeat until <>', 'when this sprite clicked'],
  examples: [
    { title: 'One click, two meanings', code: 'when this sprite clicked\nif <(state) = [closed]> then\n  set [state] to [open]\nelse\n  set [state] to [closed]\nend', note: 'A door button. What the click does depends on the state.' },
    { title: 'Act only in one state', code: 'when green flag clicked\nforever\n  if <(state) = [racing]> then\n    move 4 steps\n  end\nend', note: 'The car stands still in the states ready, crashed and finished.' },
    { title: 'A number makes the arrow', code: 'when green flag clicked\nset [state] to [cold]\nset [heat] to 0\nrepeat until <(state) = [boiling]>\n  wait 1 seconds\n  change [heat] by 25\n  if <(heat) = 100> then\n    set [state] to [boiling]\n  end\nend', note: 'After four seconds the kettle goes from cold to boiling.' }
  ],
  vocab: ['State: the situation something is in right now.', 'Transition: a change from one state to another.', 'Rule: when this is true, go to that state.', 'State diagram: boxes for states, arrows for the changes.'],
  teach: ['Play a game of red light, green light. Name the two states and say which moves are allowed in each.', 'Draw a pet with the boxes asleep and awake. Ask for an arrow in each direction and what causes it.', 'Build the click with if else on the state. Test it in both states before going on.', 'Add a numbers rule: energy falls while awake and rises while asleep. Watch the state flip by itself.', 'For the tough build, give each group one state. They write what is allowed in it and which arrows leave it.'],
  watch: ['The state is spelled two ways, such as sleep and asleep. The check is never true. Write the exact words on the board.', 'Two if blocks in a row undo each other: the first sets asleep and the second sees asleep and sets awake. Use if else.', 'The state is not set under the green flag, so the game starts in the state where it last stopped.'],
  ask: ['Why use one state variable and not four yes or no variables? Only one state can be on at a time, so nothing clashes.', 'What is an arrow in the drawing? A rule that moves the pet from one state to another.', 'Where must each script look first? At the state.'],
  support: 'Use a sheet with two boxes, asleep and awake. The child writes the arrows, and then builds one if block for each arrow.',
  stretch: 'Add a new state called playing, with one arrow in and one arrow out.',
  homework: 'Draw the states of a washing machine or an elevator. Put at least four boxes and an arrow for each change.',
  easy: {
    title: 'Sleepy Fox', story: 'A fox naps in the woods. Wake it, tickle it, and watch it fall asleep when its energy is gone.', how: 'Click the fox to wake it. Press t to tickle it.',
    backdrops: ['Woods And Bench'], vars: { state: 'asleep', energy: 5 }, show: ['state', 'energy'],
    sprites: [
      { name: 'Fox', x: 10, y: -110, size: 130, costume: 'fox-c', sounds: ['Laugh1', 'Snoring'], give: 'when green flag clicked\nset [state] to [asleep]\nset [energy] to 5', code: `
when this sprite clicked
if <(state) = [asleep]> then
  set [state] to [awake]
  say [Oh! Hello.]
else
  say [I am already up.]
end

when [t] key pressed
if <(state) = [awake]> then
  start sound [Laugh1]
  say [Hee hee!]
  change [energy] by -1
else
  say [Zzz... not now...]
end

when green flag clicked
wait 0.1 seconds
forever
  if <(state) = [asleep]> then
    switch costume to [fox-c]
    wait 1 seconds
    change [energy] by 1
  else
    switch costume to [fox-b]
    wait 1 seconds
    change [energy] by -1
    if <(energy) < 1> then
      set [energy] to 0
      set [state] to [asleep]
      start sound [Snoring]
      say [Zzz]
    end
  end
end` },
      { name: 'Butterfly', from: 'Butterfly 1', x: -120, y: 20, size: 45, rot: 'left-right', code: `
when green flag clicked
go to x: -120 y: 20
point in direction 90
forever
  if <(state) = [awake]> then
    move 4 steps
    if on edge, bounce
  end
  next costume
  wait 0.1 seconds
end` }
    ],
    steps: [
      { title: 'Click to wake', do: 'When the fox is clicked, check the state. Asleep changes to awake. Awake gives another answer.', code: 'if <(state) = [asleep]> then\n  set [state] to [awake]\nelse\n  say [I am already up.]\nend' },
      { title: 'Tickle with t', do: 'A tickle makes an awake fox laugh and costs 1 energy. An asleep fox only mumbles.' },
      { title: 'Show the state', do: 'In a forever loop, pick the costume that fits the state.' },
      { title: 'Let energy decide', do: 'Asleep adds 1 energy each second. Awake takes 1. At 0 the state changes to asleep.', code: 'if <(energy) < 1> then\n  set [state] to [asleep]\nend' },
      { title: 'Add a butterfly', do: 'It flies only while the fox is awake. It reads the same state variable.' }
    ],
    play: [['is', 'v("state") === "asleep" && s("Fox").costume === "fox-c"', 'starts asleep'], ['key', 't', 0.1], ['is', 's("Fox").saying.includes("not now")', 'no tickling a sleeping fox'], ['wait', 1.2], ['is', 'v("energy") >= 6', 'sleep gives energy'], ['click', 'Fox'], ['is', 'v("state") === "awake"', 'click wakes'], ['wait', 1.2], ['key', 't', 0.1], ['shot'], ['is', 's("Fox").costume === "fox-b" && s("Fox").saying.includes("Hee")', 'awake fox laughs'], ['set', 'energy', 1], ['wait', 1.5], ['is', 'v("state") === "asleep"', 'no energy means sleep'], ['flag'], ['is', 'v("state") === "asleep" && v("energy") === 5', 'resets']]
  },
  tough: {
    title: 'Quill the Hedgehog', story: 'Quill is happy, hungry, asleep or ill, and each state has its own rules. Look after Quill until you have 30 hearts.', how: 'Click the berry to feed, the ball to play, the sun to start a nap and the potion to heal. Buttons that will not help are faded.',
    backdrops: ['Room 2', 'Party'], vars: { state: 'happy', food: 8, energy: 8, hearts: 0, 'ill time': 0 }, show: ['state', 'food', 'energy', 'hearts'],
    sprites: [
      { name: 'Quill', from: 'Hedgehog', x: 20, y: -65, size: 120, costume: 'hedgehog-d', sounds: ['Win', 'Lose', 'Snoring', 'Sneeze1'], code: `
when green flag clicked
switch backdrop to [Room 2]
set [state] to [happy]
set [food] to 8
set [energy] to 8
set [hearts] to 0
set [ill time] to 0
say []
repeat until <<(state) = [won]> or <(state) = [vet]>>
  wait 1 seconds
  if <(state) = [happy]> then
    change [hearts] by 1
    change [food] by -1
    change [energy] by -1
    if <(food) < 4> then
      set [state] to [hungry]
    else
      if <(energy) < 1> then
        set [state] to [asleep]
      end
    end
  else
    if <(state) = [hungry]> then
      change [food] by -1
      if <(food) < 1> then
        set [ill time] to 0
        set [state] to [ill]
      end
    else
      if <(state) = [asleep]> then
        change [energy] by 2
        if <(energy) > 8> then
          set [state] to [happy]
        end
      else
        change [ill time] by 1
        if <(ill time) > 9> then
          set [state] to [vet]
        end
      end
    end
  end
  if <(hearts) > 29> then
    set [state] to [won]
  end
end
if <(state) = [won]> then
  switch backdrop to [Party]
  start sound [Win]
  say [Best friends for ever!]
else
  start sound [Lose]
  say [Off to the vet. Try again!]
end

when green flag clicked
wait 0.1 seconds
forever
  if <(state) = [happy]> then
    clear graphic effects
    switch costume to [hedgehog-d]
    say []
  end
  if <(state) = [hungry]> then
    clear graphic effects
    switch costume to [hedgehog-a]
    say [My tummy rumbles.]
  end
  if <(state) = [asleep]> then
    clear graphic effects
    switch costume to [hedgehog-e]
    think [Zzz]
  end
  if <(state) = [ill]> then
    set [color] effect to 60
    set [brightness] effect to 20
    switch costume to [hedgehog-c]
    say [Achoo!]
  end
  wait 0.1 seconds
end` },
      { name: 'Berry', from: 'Strawberry', x: -190, y: -45, size: 60, sounds: ['Chomp', 'Bonk'], code: `
when this sprite clicked
if <<(state) = [happy]> or <(state) = [hungry]>> then
  start sound [Chomp]
  change [food] by 3
  if <(food) > 12> then
    set [ill time] to 0
    set [state] to [ill]
  else
    if <(food) > 3> then
      set [state] to [happy]
    end
  end
else
  start sound [Bonk]
end

when green flag clicked
forever
  if <<(state) = [happy]> or <(state) = [hungry]>> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 70
  end
end` },
      { name: 'Toy', from: 'Beachball', x: -190, y: -135, size: 75, sounds: ['Boing', 'Bonk'], code: `
when this sprite clicked
if <(state) = [happy]> then
  start sound [Boing]
  change [hearts] by 2
  change [energy] by -3
  repeat 12
    turn right 30 degrees
  end
else
  start sound [Bonk]
end

when green flag clicked
point in direction 90
forever
  if <(state) = [happy]> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 70
  end
end` },
      { name: 'Sun', x: 190, y: 120, size: 70, sounds: ['Snoring', 'Bonk'], code: `
when this sprite clicked
if <(state) = [happy]> then
  set [state] to [asleep]
  start sound [Snoring]
else
  start sound [Bonk]
end

when green flag clicked
forever
  if <(state) = [happy]> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 70
  end
end` },
      { name: 'Medicine', from: 'Potion', x: 195, y: -110, size: 130, costume: 'potion-b', sounds: ['Magic Spell', 'Bonk'], code: `
when this sprite clicked
if <(state) = [ill]> then
  set [food] to 6
  set [state] to [happy]
else
  start sound [Bonk]
end

when green flag clicked
forever
  if <(state) = [ill]> then
    set [ghost] effect to 0
  else
    set [ghost] effect to 70
  end
end` }
    ],
    steps: [
      { title: 'Draw the states', do: 'On paper, draw four boxes: happy, hungry, asleep and ill. Add the arrows: food under 4, food 0, energy 0, energy full, medicine.' },
      { title: 'Tick once a second', do: 'Repeat until the game is won or lost. Each second, look at the state and do only that state\'s rules.' },
      { title: 'Use else for the chain', do: 'Put each state test in the else of the last one. Then only one rule can run in a tick.', code: 'if <(state) = [happy]> then\n  change [hearts] by 1\nelse\n  if <(state) = [hungry]> then\n    change [food] by -1\n  end\nend' },
      { title: 'Show each state', do: 'A second script picks a costume and a line for each state, so the player always knows.' },
      { title: 'Build the berry', do: 'Feeding works only when Quill is happy or hungry. More than 12 food makes Quill ill.' },
      { title: 'Build the other buttons', do: 'Playing gives 2 hearts but costs 3 energy. The sun starts a nap. Medicine helps only when Quill is ill.' },
      { title: 'Fade what will not help', do: 'Each button watches the state and turns ghostly when a click would do nothing.' }
    ],
    hints: ['Quill skips a state? Two if blocks ran in the same second. Join them with else.', 'If Quill never wakes up, check that energy grows in the asleep rule and not in the happy one.', 'Set ill time back to 0 each time Quill becomes ill, or the second illness ends too soon.'],
    play: [['is', 'v("state") === "happy" && v("food") === 8 && v("hearts") === 0', 'healthy start'], ['wait', 1], ['is', 'v("hearts") === 1 && v("food") === 7', 'happy rules each second'], ['shot'], ['click', 'Sun'], ['is', 'v("state") === "asleep"', 'nap'], ['wait', 0.3], ['is', 's("Quill").costume === "hedgehog-e" && s("Berry").ghost === 70', 'looks asleep, berry fades'], ['set', 'food', 7], ['click', 'Berry'], ['is', 'v("food") === 7', 'no food while asleep'], ['wait', 2], ['is', 'v("state") === "happy"', 'wakes when full of energy'], ['set', 'food', 4], ['wait', 1], ['is', 'v("state") === "hungry"', 'low food means hungry'], ['click', 'Berry'], ['is', 'v("state") === "happy" && v("food") >= 5', 'food helps'], ['set', 'food', 11], ['click', 'Berry'], ['is', 'v("state") === "ill"', 'too much food'], ['click', 'Toy'], ['is', 'v("state") === "ill"', 'no play while ill'], ['click', 'Medicine'], ['is', 'v("state") === "happy" && v("food") === 6', 'medicine heals'], ['set', 'hearts', 28], ['click', 'Toy'], ['wait', 1.1], ['is', 'v("state") === "won" && backdrop() === "Party"', 'thirty hearts win'], ['flag'], ['is', 'v("state") === "happy" && v("hearts") === 0 && backdrop() === "Room 2"', 'resets'], ['set', 'state', 'ill'], ['wait', 10.5], ['is', 'v("state") === "vet" && s("Quill").saying.includes("vet")', 'ill too long loses']]
  },
  questions: [
    { l: 1, q: 'What is a state in a game?', a: ['The situation it is in right now', 'The place of a sprite', 'The number of scripts', 'The name of the player'], why: 'Asleep, racing and paused are states. The game is in one of them at a time.' },
    { l: 1, q: 'How many variables do you need to remember which of five states is on?', a: ['1', '5', '2', '10'], why: 'One variable holds the name of the current state.' },
    { l: 1, q: 'What does an arrow in a state diagram show?', a: ['A change from one state to another', 'The direction a sprite moves', 'The order of the costumes', 'Which key to press first'], why: 'Arrows are transitions, with the rule written next to them.' },
    { l: 1, q: 'Where should the first state be set?', a: ['Under the green flag', 'Inside the last script', 'In a costume name', 'It sets itself'], why: 'Then every game starts in the same state.' },
    { l: 2, q: 'The state is parked. What does the car do?', code: 'forever\n  if <(state) = [driving]> then\n    move 5 steps\n  end\nend', a: ['It stays still', 'It drives slowly', 'It moves once', 'It drives backward'], why: 'The test is false in the state parked, so move is skipped.' },
    { l: 2, q: 'The lamp starts in the state off and is clicked three times. What is the state?', code: 'when this sprite clicked\nif <(state) = [off]> then\n  set [state] to [on]\nelse\n  set [state] to [off]\nend', a: ['on', 'off', 'onoffon', 'Nothing is set'], why: 'off, on, off, on: three clicks end at on.' },
    { l: 2, q: 'What is state at the end?', code: 'set [state] to [ice]\nset [heat] to 0\nrepeat 5\n  change [heat] by 1\n  if <(heat) = 3> then\n    set [state] to [water]\n  end\nend', prove: ['v("state")'], a: ['water', 'ice', '3', '5'], why: 'At heat 3 the state changes, and nothing changes it back.' },
    { l: 2, q: 'A game has the variables playing and paused. Both say yes. What went wrong?', a: ['Two variables describe one thing', 'Variables cannot hold words', 'The game needs more sprites', 'paused is spelled wrong'], why: 'With a single state variable, playing and paused can never be on together.' },
    { l: 2, q: 'A bird may sing only when it is awake and it is day. Where does the check go?', a: ['Around the sing blocks, before they run', 'After the song has ended', 'On the backdrop only', 'In the costume list'], why: 'A script asks the state first and then decides whether to act.' },
    { l: 3, q: 'What is state after this code?', code: 'set [state] to [red]\nif <(state) = [red]> then\n  set [state] to [green]\nend\nif <(state) = [green]> then\n  set [state] to [yellow]\nend', prove: ['v("state")'], a: ['yellow', 'green', 'red', 'redgreen'], why: 'The first if sets green, and the second one sees green at once. Else would stop that.' },
    { l: 3, q: 'How do you make sure that only one state rule runs in each tick?', a: ['Nest the tests with if else', 'Use a new variable per rule', 'Put a wait between the ifs', 'Run each rule in a repeat 2'], why: 'With else, the next test is skipped after one rule has run.' },
    { l: 3, q: 'How many times does this light change from green to red in the loop?', code: 'set [state] to [green]\nset [n] to 0\nrepeat 7\n  if <(state) = [green]> then\n    set [state] to [red]\n    change [n] by 1\n  else\n    set [state] to [green]\n  end\nend', prove: ['v("n")'], a: ['4', '7', '3', '1'], why: 'It turns red on rounds 1, 3, 5 and 7.' },
    { l: 3, q: 'A robot has the states idle, walk and charge. It never leaves charge. What is missing?', a: ['An arrow out of charge', 'A costume for idle', 'A second state variable', 'A faster walk'], why: 'A state without a rule that ends it is a trap.' },
    { l: 3, q: 'What is wrong with this check?', code: 'when green flag clicked\nset [state] to [sleeping]\n\nwhen [space] key pressed\nif <(state) = [asleep]> then\n  set [state] to [awake]\nend', a: ['The words sleeping and asleep differ', 'Keys cannot change a variable', 'The state must be a number', 'if needs an else here'], why: 'The state holds sleeping, so the test for asleep is never true.' }
  ]
}
