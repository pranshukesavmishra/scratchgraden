const room = (name, v, x, y, rule1, rule2, say1, say2) => ({ name, from: 'Button3', x, y, size: 150, code: `
when green flag clicked
say []
forever
  if <(house) = 1> then
    if ${rule1} then
      set [${v}] to 1
    else
      set [${v}] to 0
    end
  else
    if ${rule2} then
      set [${v}] to 1
    else
      set [${v}] to 0
    end
  end
  if <(${v}) = 1> then
    switch costume to [button3-b]
    set [color] effect to 120
    set [brightness] effect to 20
  else
    switch costume to [button3-a]
    set [color] effect to 0
    set [brightness] effect to -55
  end
end

when this sprite clicked
if <(house) = 1> then
  say [${say1}] for 3 seconds
else
  say [${say2}] for 3 seconds
end` })
const sw = (name, v, y) => ({ name, from: 'Button2', x: 175, y, size: 60, sounds: ['Tap Snare'], code: `
when green flag clicked
forever
  if <(${v}) = 1> then
    switch costume to [button2-b]
    say [${v}: on]
  else
    switch costume to [button2-a]
    say [${v}: off]
  end
end

when this sprite clicked
start sound [Tap Snare]
change [moves] by 1
set [${v}] to ((1) - (${v}))` })
export default {
  id: 'L2S3', title: 'and, or, not', concept: 'Joining several yes or no questions into one',
  goals: ['I can choose between and, or and not for a rule in words.', 'I can test if a number is inside a range with and.', 'I can predict the answer of a combined test with a truth table.'],
  hook: '"You can have dessert if you finish your soup AND wash your hands." Now say it with OR. One tiny word, and suddenly the kitchen looks very different.',
  explain: [
    "**and** says yes only if both sides are yes. **or** says yes if at least one side is yes, and also if both are. **not** turns yes into no and no into yes. These three can be nested to build any rule you can say in words.",
    "For a **range**, use and: age > 5 and age < 13. A classic mistake is or: every number is more than 5 or less than 13, so the test is always true.",
    "People speak loosely. \"I do not like rain and wind\" may mean two things. In code, **not (rain and wind)** still allows one of them, while **(not rain) and (not wind)** allows neither. A small **truth table** with all the cases shows the difference."
  ],
  why: 'Every smart lamp, alarm and game rule is a small sentence made with and, or and not.',
  blocks: ['<> and <>', '<> or <>', 'not <>', 'if <> then else', 'key () pressed?', '() < ()'],
  examples: [
    { title: 'Inside a range', code: 'forever\n  if <<(x position) > -50> and <(x position) < 50>> then\n    say [I am in the middle]\n  else\n    say []\n  end\nend', note: 'Both limits must be passed at the same time.' },
    { title: 'Two ways to jump', code: 'if <<key [space] pressed?> or <key [up arrow] pressed?>> then\n  change y by 10\nend', note: 'Either key works, and pressing both does no harm.' },
    { title: 'Neither one', code: 'if <not <<(answer1) = [yes]> or <(answer2) = [yes]>>> then\n  say [Two times no]\nend', note: 'not around an or means: none of them.' }
  ],
  vocab: ['Logic: the rules for joining yes and no answers.', 'Truth table: a list of all cases with their answers.', 'Combined condition: several questions joined into one.'],
  teach: ['Stand-up game: "Stand if you have a pet AND a bike." Then the same with OR, then with NOT. Compare how many stand.', 'Fill in the truth table for and and or together, four rows each. Check each row by clicking blocks.', 'Build the range test with or by mistake. Try 3, 50 and -200. It always says yes. Ask why.', 'Turn a house rule from the class into blocks, then look for a case where it does something silly.'],
  watch: ['or is used for a range, so the test is always true. Read it with a number that should fail.', 'The gap is filled with a number, such as key = 1 or 2. Each side of or needs a complete question.', 'not covers only one part, but both were meant. Check what is inside its pointed gap.'],
  ask: ['When is A or B false? Only if both are false.', 'How do you test for 10 to 20 with the limits left out? More than 10 and less than 20.', 'What is not (not yes)? Yes.'],
  support: 'Give four rule cards in words and four finished conditions. The child matches them first and then builds one alone.',
  stretch: 'Build "exactly one of the two switches is on" in two different ways, and check both with a truth table.',
  homework: 'Write down two rules from your home or school that use and, or or not. Can you find a case where the rule is unclear?',
  easy: {
    title: 'Secret Lock', story: 'The castle door opens if two hidden buttons are held at the same time. But an owl guards the hall and wakes up now and then.', how: 'Hold A and L together to charge the lock. Let go of both when the owl wakes up, or the charge is lost.',
    backdrops: ['Castle 1', 'Castle 3'], vars: { power: 0, awake: 0 }, show: ['power'],
    sprites: [
      { name: 'Owl', from: 'Owl', x: 0, y: 95, size: 110, costumes: ['owl-a', 'owl-b', 'owl-c'], sounds: ['Owl'], code: `
when green flag clicked
set [awake] to 0
wait 0.1 seconds
repeat until <(power) > 99>
  switch costume to [owl-a]
  set [brightness] effect to -40
  say [Zzz]
  set [awake] to 0
  wait (pick random 1.5 to 3.5) seconds
  switch costume to [owl-c]
  set [brightness] effect to 0
  start sound [Owl]
  say [Hoo is there?]
  wait 0.6 seconds
  set [awake] to 1
  wait 1.2 seconds
end
say []
hide` },
      { name: 'Lock', from: 'Key', x: 0, y: -60, size: 130, sounds: ['Tada', 'Oops', 'Connect'], code: `
when green flag clicked
switch backdrop to [Castle 1]
clear graphic effects
set [power] to 0
show
repeat until <(power) > 99>
  if <<key [a] pressed?> or <key [l] pressed?>> then
    if <(awake) = 1> then
      if <(power) > 0> then
        start sound [Oops]
        set [power] to 0
      end
    end
  end
  if <<<key [a] pressed?> and <key [l] pressed?>> and <not <(awake) = 1>>> then
    change [power] by 1
    set [brightness] effect to ((power) / 2)
  else
    set [brightness] effect to 0
  end
end
start sound [Tada]
switch backdrop to [Castle 3]
say [The door is open!]` },
      { name: 'Left Button', from: 'Button1', x: -150, y: -110, size: 45, code: `
when green flag clicked
forever
  if <key [a] pressed?> then
    set [brightness] effect to 40
  else
    set [brightness] effect to -20
  end
end` },
      { name: 'Right Button', from: 'Button1', x: 150, y: -110, size: 45, code: `
when green flag clicked
forever
  if <key [l] pressed?> then
    set [brightness] effect to 40
  else
    set [brightness] effect to -20
  end
end` }
    ],
    steps: [
      { title: 'Two buttons', do: 'The left button glows while A is held, the right one while L is held.' },
      { title: 'Both at once', do: 'The lock gains power only if A and L are held and the owl is not awake.', code: 'if <<key [a] pressed?> and <key [l] pressed?>> then\n  change [power] by 1\nend' },
      { title: 'The owl', do: 'The owl sleeps for a random time, warns the player for 0.6 seconds, and then sets awake to 1 for a moment.' },
      { title: 'Caught', do: 'If A or L is held while awake is 1, the power goes back to 0.', code: 'if <<key [a] pressed?> or <key [l] pressed?>> then\nend' },
      { title: 'Open', do: 'At 100 power the loop ends, the door opens and the owl flies away.' }
    ],
    play: [['is', 'v("power") === 0 && v("awake") === 0', 'starts'], ['down', 'a'], ['wait', 0.4], ['is', 'v("power") === 0', 'one key is not enough'], ['down', 'l'], ['wait', 0.5], ['is', 'v("power") > 5', 'both keys charge the lock'], ['shot'], ['set', 'awake', 1], ['wait', 0.05], ['is', 'v("power") === 0', 'the owl resets it'], ['up', 'a'], ['up', 'l'], ['set', 'awake', 0], ['set', 'power', 40], ['set', 'awake', 1], ['is', 'v("power") === 40', 'hands off: nothing is lost'], ['set', 'awake', 0], ['set', 'power', 98], ['down', 'a'], ['down', 'l'], ['wait', 0.2], ['up', 'a'], ['up', 'l'], ['is', 'backdrop() === "Castle 3" && s("Lock").saying.includes("open")', 'opens'], ['flag'], ['is', 'v("power") === 0 && backdrop() === "Castle 1"', 'resets']]
  },
  tough: {
    title: 'Smart Lights', story: 'You program the lamps of a smart house. Every room has its own rule about night, switches and people. Light all four rooms at the same moment, first in house 1 and then in house 2.', how: 'Click a room to hear its rule. Click switches A and B, press N for day or night, and walk with the arrow keys. Use as few moves as you can.',
    backdrops: ['Blue Sky', 'Night City'], vars: { night: 0, A: 0, B: 0, hall: 0, kitchen: 0, bedroom: 0, attic: 0, house: 1, moves: 0 }, show: ['house', 'moves'],
    stage: { code: `
when [n] key pressed
if <(house) < 3> then
  set [night] to ((1) - (night))
  change [moves] by 1
end

when green flag clicked
set [night] to 0
forever
  if <(night) = 1> then
    switch backdrop to [Night City]
  else
    switch backdrop to [Blue Sky]
  end
end` },
    sprites: [
      room('Attic', 'attic', -150, 85, '<<(A) = 1> and <not <touching [Mia] ?>>>', '<not <<(A) = 1> or <touching [Mia] ?>>>', 'Attic: switch A, and nobody in here.', 'Attic: not switch A, and nobody in here.'),
      room('Bedroom', 'bedroom', 0, 85, '<<(night) = 1> and <not <(B) = 1>>>', '<<touching [Mia] ?> and <not <(night) = 1>>>', 'Bedroom: at night, but not with switch B.', 'Bedroom: somebody in here, but not at night.'),
      room('Hall', 'hall', -150, -40, '<<(night) = 1> and <(A) = 1>>', '<<<(A) = 1> or <(B) = 1>> and <not <<(A) = 1> and <(B) = 1>>>>', 'Hall: at night and with switch A.', 'Hall: switch A or B, but not both.'),
      room('Kitchen', 'kitchen', 0, -40, '<<touching [Mia] ?> or <(B) = 1>>', '<<(B) = 1> or <(night) = 1>>', 'Kitchen: somebody in here, or switch B.', 'Kitchen: switch B, or at night.'),
      sw('Switch A', 'A', 40), sw('Switch B', 'B', -50),
      { name: 'Mia', from: 'Avery Walking', x: 90, y: -130, size: 36, rot: 'left-right', costumes: ['avery walking-a', 'avery walking-b'], sounds: ['Tada', 'Win'], code: `
when green flag clicked
set [house] to 1
set [moves] to 0
set [A] to 0
set [B] to 0
go to x: 90 y: -130
go to [front] layer
say [Light all four rooms!] for 2 seconds

when green flag clicked
forever
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by 4
    next costume
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by -4
    next costume
  end
  if <key [up arrow] pressed?> then
    change y by 4
  end
  if <key [down arrow] pressed?> then
    change y by -4
  end
end

when green flag clicked
wait 0.2 seconds
repeat until <(house) = 3>
  wait until <<<(hall) = 1> and <(kitchen) = 1>> and <<(bedroom) = 1> and <(attic) = 1>>>
  start sound [Tada]
  say (join [House ] (join (house) [ is glowing!])) for 2 seconds
  set [A] to 0
  set [B] to 0
  set [night] to 0
  go to x: 90 y: -130
  change [house] by 1
end
start sound [Win]
say (join [Both houses! Moves: ] (moves))` }
    ],
    steps: [
      { title: 'Things that can change', do: 'Switches A and B hold 0 or 1. A click turns them over with 1 minus the old value. The N key does the same for night.', code: 'set [A] to ((1) - (A))' },
      { title: 'Mia', do: 'Mia walks with the arrow keys. A room knows that somebody is inside when it touches Mia.' },
      { title: 'House 1', do: 'Build one rule per room. Hall: night and A. Kitchen: Mia or B. Bedroom: night and not B. Attic: A and not Mia.' },
      { title: 'Show the light', do: 'Each room stores its answer as 1 or 0 and changes its costume. A click makes the room explain its rule.' },
      { title: 'All four at once', do: 'Join four questions with and. When all are yes, celebrate, reset the switches and open house 2.', code: 'wait until <<<(hall) = 1> and <(kitchen) = 1>> and <<(bedroom) = 1> and <(attic) = 1>>>' },
      { title: 'House 2', do: 'Give every room a second rule. The hall wants A or B, but not both. Can you make sure that there is a solution?' }
    ],
    hints: ['Build the rule for one room, click all cases, and only then go to the next room.', '"A or B but not both" is made of three parts: an or, a not around an and, and one more and to join them.', 'Mia should start outside all rooms, or the attic can never be lit at the start.'],
    play: [['is', 'v("house") === 1 && v("moves") === 0 && v("attic") === 0 && v("bedroom") === 0', 'dark at the start'], ['click', 'Switch A'], ['wait', 0.1], ['is', 'v("attic") === 1 && v("hall") === 0', 'attic: A and nobody inside'], ['put', 'Mia', -150, 60], ['wait', 0.1], ['is', 'v("attic") === 0', 'attic goes dark when Mia is in it'], ['put', 'Mia', 90, -130], ['key', 'n'], ['wait', 0.1], ['is', 'v("hall") === 1 && v("bedroom") === 1 && v("kitchen") === 0 && backdrop() === "Night City"', 'night rules'], ['wait', 2], ['shot'], ['click', 'Switch B'], ['wait', 0.1], ['is', 'v("kitchen") === 1 && v("bedroom") === 0', 'B lights the kitchen but not the bedroom'], ['click', 'Switch B'], ['put', 'Mia', 10, -60], ['wait', 0.2], ['is', 's("Mia").saying.includes("House 1")', 'house 1 is solved'], ['wait', 2.2], ['is', 'v("house") === 2 && v("A") === 0 && v("night") === 0', 'house 2'], ['click', 'Switch A'], ['click', 'Switch B'], ['wait', 0.1], ['is', 'v("hall") === 0 && v("attic") === 0', 'not both'], ['click', 'Switch A'], ['put', 'Mia', 10, 95], ['wait', 0.3], ['is', 's("Mia").saying.includes("House 2")', 'house 2 is solved'], ['wait', 2.3], ['is', 's("Mia").saying === "Both houses! Moves: 7"', 'counts moves'], ['flag'], ['is', 'v("house") === 1 && v("moves") === 0', 'resets']]
  },
  questions: [
    { l: 1, q: 'When is <A and B> true?', a: ['Only if both are true', 'If at least one is true', 'Only if both are false', 'If A comes before B'], why: 'and needs a yes on both sides.' },
    { l: 1, q: 'What does the not block do?', a: ['Turns yes into no and no into yes', 'Turns every answer into a no', 'Stops the script if the answer is no', 'Checks that two answers are equal'], why: 'not always gives the opposite answer.' },
    { l: 1, q: 'It is sunny and warm. Which sentence is false?', a: ['It is raining and warm', 'It is sunny or raining', 'It is warm and sunny', 'It is not raining'], why: 'One side of the and is wrong, so the whole sentence is wrong.' },
    { l: 1, q: 'In which case is <A or B> false?', a: ['Both are false', 'Both are true', 'Only A is true', 'Only B is true'], why: 'One yes is enough for or, so it takes two times no to get a no.' },
    { l: 2, q: 'What is hits?', code: 'set [n] to 1\nset [hits] to 0\nrepeat 10\n  if <<(n) > 3> and <(n) < 8>> then\n    change [hits] by 1\n  end\n  change [n] by 1\nend', prove: ['v("hits")'], a: ['4', '10', '6', '5'], why: '4, 5, 6 and 7 pass both tests.' },
    { l: 2, q: 'What is hits now, with or in place of and?', code: 'set [n] to 1\nset [hits] to 0\nrepeat 10\n  if <<(n) > 3> or <(n) < 8>> then\n    change [hits] by 1\n  end\n  change [n] by 1\nend', prove: ['v("hits")'], a: ['10', '4', '7', '0'], why: 'Every number is above 3 or below 8, so the test is always true.' },
    { l: 2, q: 'A museum is free for children under 7 and for people over 70. Which test fits?', a: ['(age < 7) or (age > 70)', '(age < 7) and (age > 70)', 'not (age < 7)', '(age > 7) or (age < 70)'], why: 'Nobody is under 7 and over 70 at the same time, so it must be or.' },
    { l: 2, q: 'The ball is at x 120. What does it say?', code: 'go to x: 120 y: 0\nif <not <<(x position) > 100> or <(y position) > 100>>> then\n  say [safe]\nelse\n  say [out]\nend', prove: ['s("Cat").saying'], a: ['out', 'safe', 'safe out', '120'], why: 'x is over 100, so the or is true and not makes it false. The else part runs.' },
    { l: 2, q: 'Which test means the same as "The door is not open and not locked"?', a: ['not (open or locked)', 'not (open and locked)', '(not open) or locked', 'open or (not locked)'], why: 'Neither one may be true. That is not around an or.' },
    { l: 3, q: 'This test is true for every color. Why?', code: 'if <<not <(color) = [red]>> or <not <(color) = [blue]>>> then\n  say [Wrong color]\nend', a: ['No color is red and blue at once', 'The variable color is still empty', 'not works only with one number', 'Words cannot be used with ='], why: 'Red is not blue, and blue is not red, so one side is always true. Here and is needed.' },
    { l: 3, q: 'What is lamp at the end?', code: 'set [a] to 1\nset [b] to 1\nset [lamp] to [off]\nif <<<(a) = 1> or <(b) = 1>> and <not <<(a) = 1> and <(b) = 1>>>> then\n  set [lamp] to [on]\nend', prove: ['v("lamp")'], a: ['off', 'on', '1', '2'], why: 'This rule means exactly one of the two. Both are 1, so the lamp stays off.' },
    { l: 3, q: 'A robot vacuum should run if nobody is home and it is not night, or if the start button is pressed. Which rule is right?', a: ['((not home) and (not night)) or button', '(not home) and ((not night) or button)', '(not (home and night)) or button', '((not home) or (not night)) and button'], why: 'The button works on its own, so it stands alone on one side of the or.' },
    { l: 3, q: 'A, B and C can each be true or false. In how many of the 8 cases is <<A and B> or C> true?', code: 'set [n] to 0\nset [yes] to 0\nrepeat 8\n  if <<<((n) mod 2) = 1> and <(([floor] of ((n) / 2)) mod 2) = 1>> or <(n) > 3>> then\n    change [yes] by 1\n  end\n  change [n] by 1\nend', prove: ['v("yes")'], a: ['5', '4', '3', '6'], why: 'C is true in 4 cases. If C is false, only A and B together add one more.' },
    { l: 3, q: 'The rule says: jump only on the ground and not while ducking. Which script is wrong?', a: ['if (ground or (not duck)) then jump', 'if (ground and (not duck)) then jump', 'if ground, then if (not duck), then jump', 'if not ((not ground) or duck) then jump'], why: 'With or, a player in the air who does not duck could jump. The other three all mean the same.' }
  ]
}
