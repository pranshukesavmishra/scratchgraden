export default {
  id: 'L1S6', title: 'Costumes and characters', concept: 'Costumes, their names and their numbers',
  goals: ['I can change how a sprite looks with costumes.', 'I can choose between switch costume and next costume.', 'I can use the costume number to check which picture is showing.'],
  hook: 'Pull a happy face, a sad face and a surprised face. You are still one person with three looks. A sprite works the same way.',
  explain: [
    "A sprite can own many pictures. Each picture is a **costume**, and only one shows at a time. The sprite keeps its place, its code and its name when the picture changes.",
    "**next costume** goes to the one below in the list. After the last costume it starts again at the first. **switch costume to** jumps straight to the one you name.",
    "Costumes are numbered from the top, beginning with 1. The **costume number** block tells you which one is showing, so code can check it.",
    "**wait until** with an equals sign holds a script until something is true, for example until the costume number is 3."
  ],
  why: 'Faces, outfits, open and closed doors, and every step of a walk are costumes. One sprite with ten costumes is much easier to code than ten sprites.',
  blocks: ['switch costume to ()', 'next costume', 'costume number', 'costume name', 'wait until <>', '() = ()', 'when [] key pressed'],
  examples: [
    { title: 'Flip through the list', code: 'when [n] key pressed\nnext costume', note: 'Each press shows the next picture. After the last one comes the first.' },
    { title: 'Jump to one picture', code: 'when [2] key pressed\nswitch costume to [cat-b]', note: 'Press it five times and it is still cat-b. That makes switch perfect for a reset.' },
    { title: 'Wait for a picture', code: 'when green flag clicked\nswitch costume to [cat-a]\nwait until <(costume number) = 2>\nsay [That is the one!] for 2 seconds', note: 'The script sleeps until another script shows costume 2.' }
  ],
  vocab: ['Costume: one picture of a sprite.', 'Pose: the way a body is held, such as sitting or jumping.', 'Costume number: the place of a costume in the list, counted from 1.', 'Reporter: a round block that gives back a value.'],
  teach: ['Open the costumes tab and count the pictures together. Rename one of them so the child sees that names are free to choose.', 'Press a next costume key many times and count aloud. Stop when the first picture is back.', 'Tick the box next to costume number so it shows on the stage. Press next and watch the number.', 'Ask for a reset that always shows the first look. Try next costume and see it fail, then use switch costume.'],
  watch: ['next costume is used as a reset, so the sprite starts with a different look each time. Use switch costume to the first one.', 'The wrong number is used after a costume was moved in the list. Numbers follow the order in the tab.', 'The new costume jumps to the side. Its picture is not in the middle of the paint editor.'],
  ask: ['What happens after the last costume when you use next costume? It goes back to the first.', 'Which block would you use for a reset, and why? switch costume, because it always gives the same picture.', 'What stays the same when a costume changes? The place, the size, the code and the name.'],
  support: 'Use a sprite with only two costumes first, such as an open and a closed mouth.',
  stretch: 'Draw your own fifth face in the paint editor and add it to the match game as a new target.',
  homework: 'Draw one character with three moods on paper. Number them, and write a line the character would say in each mood.',
  easy: {
    title: 'Dress-up Closet', story: 'Nano has a party tonight and nothing to wear. Four hats, four pairs of glasses and four moods are waiting in the closet.', how: 'Press h for hats, g for glasses and f for the face. Press 1 for the party look.',
    backdrops: ['Bedroom 1'],
    sprites: [
      { name: 'Nano', x: 0, y: -55, size: 150, code: `
when green flag clicked
switch costume to [nano-a]
say [Press h, g and f!] for 2 seconds

when [f] key pressed
next costume

when [1] key pressed
switch costume to [nano-b]
say [Party time!] for 2 seconds` },
      { name: 'Glasses', x: -8, y: -62, size: 120, code: `
when green flag clicked
switch costume to [glasses-a]

when [g] key pressed
next costume
start sound [pop]

when [1] key pressed
switch costume to [glasses-b]` },
      { name: 'Hat', from: 'Hat1', x: 0, y: 32, size: 135, code: `
when green flag clicked
switch costume to [hat-a]

when [h] key pressed
next costume
start sound [pop]

when [1] key pressed
switch costume to [hat-d]` }
    ],
    steps: [
      { title: 'Count the hats', do: 'Open the costumes tab of the hat. Read the names and the numbers from the top.' },
      { title: 'A key for hats', do: 'When h is pressed, show the next hat and play a pop.', code: 'when [h] key pressed\nnext costume' },
      { title: 'Glasses and faces', do: 'Do the same on the glasses with g, and on Nano with f. Each sprite needs its own script.' },
      { title: 'The first look', do: 'On all three sprites, let the green flag switch to the first costume.' },
      { title: 'The party look', do: 'Choose your favorite hat, glasses and face. Let key 1 switch all three sprites to exactly that look.', code: 'when [1] key pressed\nswitch costume to [hat-d]' }
    ],
    play: [['is', 's("Hat").costume === "hat-a" && s("Glasses").costume === "glasses-a"', 'first look'], ['key', 'h'], ['is', 's("Hat").costume === "hat-b" && s("Glasses").costume === "glasses-a"', 'h changes only the hat'], ['key', 'h'], ['key', 'h'], ['key', 'h'], ['is', 's("Hat").costume === "hat-a"', 'wraps to the first hat'], ['key', 'g'], ['is', 's("Glasses").costume === "glasses-b"', 'g changes the glasses'], ['key', 'g'], ['key', 'f'], ['key', '1'], ['is', 's("Hat").costume === "hat-d" && s("Glasses").costume === "glasses-b" && s("Nano").costume === "nano-b"', 'party look from any look'], ['shot'], ['flag'], ['is', 's("Hat").costume === "hat-a" && s("Nano").costume === "nano-a"', 'resets']]
  },
  tough: {
    title: 'Face Match', story: 'Three face cards hang on the wall. Under each one stands a friend with the wrong face. Click a friend until it copies its card, and the card comes to life.', how: 'Click the three friends in the bottom row. Match all three cards to get the cake.',
    backdrops: ['Stripes'],
    sprites: [
      { name: 'Pico Card', from: 'Pico', x: -155, y: 90, size: 90, sounds: ['Tada'], code: `
when green flag clicked
switch costume to [pico-c]
wait 0.5 seconds
wait until <([costume #] of [Pico]) = (costume number)>
start sound [Tada]
move 10 steps
wait 0.2 seconds
move -20 steps
wait 0.2 seconds
move 10 steps
say [That is my face!] for 2 seconds` },
      { name: 'Tera Card', from: 'Tera', x: 0, y: 90, size: 90, sounds: ['Tada'], code: `
when green flag clicked
switch costume to [tera-a]
wait 0.5 seconds
wait until <([costume #] of [Tera]) = (costume number)>
start sound [Tada]
move 10 steps
wait 0.2 seconds
move -20 steps
wait 0.2 seconds
move 10 steps
say [We look the same!] for 2 seconds` },
      { name: 'Nano Card', from: 'Nano', x: 155, y: 90, size: 90, sounds: ['Tada'], code: `
when green flag clicked
switch costume to [nano-d]
wait 0.5 seconds
wait until <([costume #] of [Nano]) = (costume number)>
start sound [Tada]
move 10 steps
wait 0.2 seconds
move -20 steps
wait 0.2 seconds
move 10 steps
say [Grr! Perfect.] for 2 seconds` },
      { name: 'Pico', x: -155, y: -80, size: 90, code: `
when green flag clicked
show
switch costume to [pico-a]
wait until <(costume number) = 3>
wait 0.3 seconds
hide

when this sprite clicked
next costume
start sound [pop]` },
      { name: 'Tera', x: 0, y: -80, size: 90, code: `
when green flag clicked
show
switch costume to [tera-b]
wait until <(costume number) = 1>
wait 0.3 seconds
hide

when this sprite clicked
next costume
start sound [pop]` },
      { name: 'Nano', x: 155, y: -80, size: 90, code: `
when green flag clicked
show
switch costume to [nano-a]
wait until <(costume number) = 4>
wait 0.3 seconds
hide

when this sprite clicked
next costume
start sound [pop]` },
      { name: 'Cake', x: 0, y: -85, size: 120, visible: false, sounds: ['Cheer'], code: `
when green flag clicked
hide
wait 0.5 seconds
wait until <([costume #] of [Pico]) = 3>
wait until <([costume #] of [Tera]) = 1>
wait until <([costume #] of [Nano]) = 4>
wait 1 seconds
show
start sound [Cheer]
say [All three match!] for 3 seconds` }
    ],
    steps: [
      { title: 'Set the cards', do: 'Give each card a fixed face with switch costume. Write down its costume number.' },
      { title: 'Clickable friends', do: 'Each friend shows its next costume when it is clicked, and starts with a face that does not match.' },
      { title: 'Lock a friend that matches', do: 'If a player keeps clicking, the right face is lost again. Let the friend wait until its number is right, then hide. A hidden sprite cannot be clicked.', code: 'wait until <(costume number) = 3>\nwait 0.3 seconds\nhide' },
      { title: 'Wake up the card', do: 'The card compares its own number with the number of its friend. Choose costume # in the of block.', code: 'wait until <([costume #] of [Pico]) = (costume number)>' },
      { title: 'Celebrate', do: 'When a card wakes up it plays a sound, wiggles and says something that fits its face.' },
      { title: 'Cake for the winner', do: 'The hidden cake waits for all three friends, one after the other, then shows itself.' },
      { title: 'Play it twice', do: 'After the flag, all friends must be back and no card may cheer. A short wait on the cards gives the friends time to reset.' }
    ],
    hints: ['The faces are in the same order on the card and on the friend, so equal numbers mean equal faces.', 'A card cheers right after the flag? It read the old costume of its friend. Let it wait half a second first.', 'Three wait until blocks in a row work in any click order, because a match never goes away.'],
    play: [['wait', 0.6], ['is', 's("Pico").costume === "pico-a" && !s("Cake").visible && played().length === 0', 'nothing matches at the start'], ['click', 'Pico'], ['wait', 0.5], ['is', 's("Pico").visible && s("Pico Card").saying === ""', 'one click is not enough'], ['click', 'Pico'], ['wait', 1], ['is', '!s("Pico").visible && s("Pico Card").saying === "That is my face!"', 'the first card wakes up'], ['click', 'Nano'], ['click', 'Nano'], ['click', 'Nano'], ['wait', 0.9], ['is', '!s("Nano").visible && s("Nano Card").saying !== "" && !s("Cake").visible', 'the third card wakes up, no cake yet'], ['click', 'Tera'], ['click', 'Tera'], ['is', 's("Tera").visible', 'needs one more'], ['shot'], ['click', 'Tera'], ['wait', 1.6], ['is', 's("Cake").visible && !s("Tera").visible', 'cake after all three'], ['wait', 3], ['flag'], ['wait', 1], ['is', 's("Pico").visible && s("Tera").visible && s("Nano").visible && !s("Cake").visible && s("Pico Card").saying === ""', 'second game starts clean']]
  },
  questions: [
    { l: 1, q: 'What is a costume in Scratch?', a: ['One picture of a sprite', 'A new sprite', 'A color for the stage', 'A kind of hat block'], why: 'A sprite can have many pictures, and each one is a costume.' },
    { l: 1, q: 'A sprite shows its last costume. What does next costume show?', a: ['The first costume', 'Nothing at all', 'The last one again', 'A random costume'], why: 'The list starts again from the top.' },
    { l: 1, q: 'Which number does the top costume in the list have?', a: ['1', '0', '10', 'It has no number'], why: 'Scratch counts costumes from 1.' },
    { l: 1, q: 'Which block always shows the same picture, however often it runs?', a: ['switch costume to', 'next costume', 'costume number', 'wait until'], why: 'switch names one picture. next depends on the picture you had before.' },
    { l: 2, q: 'The cat has 2 costumes, cat-a and cat-b. Which one shows at the end?', code: 'when green flag clicked\nswitch costume to [cat-a]\nnext costume\nnext costume\nnext costume', prove: ["s('Cat').costume"], a: ['cat-b', 'cat-a', 'cat-c', 'No costume'], why: 'a, then b, a, b. Three changes end on cat-b.' },
    { l: 2, q: 'What does the sprite say?', code: 'when green flag clicked\nswitch costume to [cat-b]\nsay (costume number)', prove: ["s('Cat').saying"], a: ['2', '1', 'cat-b', 'costume number'], why: 'cat-b is second in the list, and the number block gives 2.' },
    { l: 2, q: 'A traffic lamp has red, orange, green in that order. It shows orange. Which costume comes after two next costume blocks?', a: ['Red', 'Orange', 'Green', 'The lamp is off'], why: 'Orange, then green, then back to the first one, red.' },
    { l: 2, q: 'What happens when the sprite changes its costume?', code: 'when green flag clicked\ngo to x: 50 y: 20\nswitch costume to [cat-b]', a: ['It stays at x 50, y 20', 'It jumps to the middle', 'It loses its code', 'A second sprite appears'], why: 'Only the picture changes. The place stays.' },
    { l: 2, q: 'When does this sprite speak?', code: 'when green flag clicked\nwait until <(costume number) = 4>\nsay [Ready!] for 2 seconds', a: ['When costume 4 is showing', '4 seconds after the click', 'After 4 clicks on the sprite', 'As soon as the flag is clicked'], why: 'The script sleeps until the yes or no question is true.' },
    { l: 3, q: 'A door has the costumes closed and open. Which reset keeps the door closed at the start of every game?', a: ['switch costume to closed', 'next costume', 'next costume, two times', 'say closed for 1 second'], why: 'next costume depends on the last game. switch always gives closed.' },
    { l: 3, q: 'A friend shows costume 2 of 5. The card shows costume 1. How many clicks on next costume are needed?', a: ['4', '1', '3', '5'], why: '2 to 3, 4, 5 and then 1: four changes.' },
    { l: 3, q: 'Costume 3 is dragged to the top of the list. Which check still finds the same picture?', a: ['costume name = its name', 'costume number = 3', 'costume number = 0', 'next costume = 3'], why: 'The number follows the order in the list, but the name moves with the picture.' },
    { l: 3, q: 'How many times does the sprite say Snap if the key c is pressed 6 times? It has 2 costumes.', code: 'when green flag clicked\nswitch costume to [cat-a]\nwait until <(costume number) = 2>\nsay [Snap] for 1 seconds\n\nwhen [c] key pressed\nnext costume', a: ['1 time', '3 times', '6 times', '0 times'], why: 'There is no loop. The script waits once, speaks once and is finished.' },
    { l: 3, q: 'A robot should smile, wait, then look sad. You only ever see the sad face. What is the best fix?', code: 'when green flag clicked\nswitch costume to [smile]\nswitch costume to [sad]', a: ['Put a wait between the two blocks', 'Use next costume for both blocks', 'Add a third costume to the robot', 'Swap the order of the two blocks'], why: 'Both changes happen in the same moment. A wait lets us see the smile.' }
  ]
}
