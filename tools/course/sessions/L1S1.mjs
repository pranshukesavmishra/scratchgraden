export default {
  id: 'L1S1', title: 'Welcome to Scratch', concept: 'Stage, sprites, scripts and the green flag',
  goals: ['I can name the stage, a sprite and a script.', 'I can start a script with the green flag.', 'I can predict what a script does by reading it from top to bottom.'],
  hook: 'Give me orders to make a sandwich, one short order at a time. I will do exactly what you say, even if it is silly. A computer listens the same way.',
  explain: [
    "The **stage** is the place where everything happens. The characters on it are called **sprites**. Each sprite has its own code area, so click a sprite first, then build for that sprite.",
    "A stack of joined blocks is a **script**. It begins with a hat block such as **when green flag clicked**. Blocks that are not joined to a hat do nothing when the flag is clicked.",
    "Scratch runs a script from **top to bottom**, one block at a time. Some blocks take time: **say for 2 seconds** holds the script for 2 seconds before the next block runs.",
    "Many sprites can have a green flag script. One click starts all of them together, so a **wait** block decides who goes first."
  ],
  why: 'Every game, cartoon and quiz you will ever make in Scratch is built from these four things: a stage, sprites, scripts and something that starts them.',
  blocks: ['when green flag clicked', 'say () for () seconds', 'move () steps', 'next costume', 'wait () seconds', 'start sound ()', 'when this sprite clicked'],
  examples: [
    { title: 'My first script', code: 'when green flag clicked\nsay [I am awake!] for 2 seconds\nmove 50 steps', note: 'The move happens after the 2 seconds are over.' },
    { title: 'A tiny wiggle', code: 'when green flag clicked\nmove 20 steps\nwait 0.5 seconds\nmove -20 steps', note: 'A minus number walks backward, so the sprite ends where it began.' },
    { title: 'Click me', code: 'when this sprite clicked\nnext costume\nstart sound [Meow]', note: 'This script waits for a click on the sprite, not for the flag.' }
  ],
  vocab: ['Stage: the area where the project is shown.', 'Sprite: a character or object that can have code.', 'Script: a stack of joined blocks that starts with a hat block.', 'Hat block: the block with a curved top that starts a script.'],
  teach: ['Tour the screen: stage, sprite list, block palette, code area. Let the child point to each one and name it.', 'Drag out a move block and click it on its own. Then join it under the green flag and click the flag. Talk about the difference.', 'Build say, move, say. Before you press the flag, ask the child to tell you what will happen first, second and third.', 'Add a second sprite with its own flag script. Press the flag once and see both start together.'],
  watch: ['Blocks sit near each other but are not joined. Drag the top block: only the joined blocks follow it.', 'The code is built on the wrong sprite. Look at the small picture in the corner of the code area to see whose code it is.', 'The sprite walks farther away every time. Nothing brings it back, so add a move with a minus number.'],
  ask: ['What is the difference between a sprite and the stage? A sprite is a character, the stage is the place it stands on.', 'Which block runs first in a script? The one right under the hat block.', 'If three sprites have a green flag script, how many clicks do you need? One, because they all hear the same flag.'],
  support: 'Start with a script of only two blocks. Add one block at a time and press the flag after each one.',
  stretch: 'Give your sprite two different scripts: one for the green flag and one for a click. Make them feel like two moods.',
  homework: 'Make a sprite introduce your family: one line for each person, with a different costume for each line.',
  easy: {
    title: 'Dance Stage', story: 'The lights are on and the crowd is quiet. One click of the green flag starts the whole dance.', how: 'Click the green flag and watch. Every dance ends where it began.',
    backdrops: ['Spotlight'],
    sprites: [{ name: 'Dancer', from: 'Cassy Dance', x: -40, y: 0, size: 78, rot: "don't rotate", sounds: ['Dance Funky', 'Cheer'], code: `
when green flag clicked
say [Music, please!] for 2 seconds
start sound [Dance Funky]
next costume
move 40 steps
wait 0.5 seconds
next costume
move 40 steps
wait 0.5 seconds
next costume
move -40 steps
wait 0.5 seconds
next costume
move -40 steps
wait 0.5 seconds
start sound [Cheer]
say [Thank you!] for 2 seconds` }],
    steps: [
      { title: 'Start with the flag', do: 'Drag out the green flag hat block and let the dancer say a short line for 2 seconds.', code: 'when green flag clicked\nsay [Music, please!] for 2 seconds' },
      { title: 'Make one dance step', do: 'A dance step is three blocks: a new costume, a move and a short wait so our eyes can see it.', code: 'next costume\nmove 40 steps\nwait 0.5 seconds' },
      { title: 'Dance to the right', do: 'Add the same dance step once more. Press the flag and count the steps.' },
      { title: 'Dance back', do: 'Add two dance steps with a minus number so the dancer comes home.', code: 'move -40 steps' },
      { title: 'Music and thanks', do: 'Start a dance sound before the first step, then finish with a cheer and a thank you.' }
    ],
    play: [['is', 's("Dancer").saying === "Music, please!"', 'speaks first'], ['wait', 2.1], ['is', 's("Dancer").x === 0', 'first step to the right'], ['wait', 0.5], ['is', 's("Dancer").x === 40 && s("Dancer").costume === "cassy-c"', 'second step'], ['shot'], ['wait', 1.6], ['is', 's("Dancer").x === -40 && s("Dancer").saying === "Thank you!"', 'comes home'], ['wait', 2.5], ['flag'], ['wait', 4.2], ['is', 's("Dancer").x === -40 && s("Dancer").costume === "cassy-a"', 'same end after a second show']]
  },
  tough: {
    title: 'Talent Show', story: 'Three acts share one stage. Nobody may start before the act in front of them is done, and at the end all three say good night together. A present waits on the floor for a curious clicker.', how: 'Click the green flag to run the 21 second show. Click the present at any time.',
    backdrops: ['Theater'],
    sprites: [
      { name: 'Ballerina', x: -120, y: -38, size: 100, rot: "don't rotate", sounds: ['Dance Sitar'], code: `
when green flag clicked
switch costume to [ballerina-a]
say [Watch my toes!] for 2 seconds
start sound [Dance Sitar]
next costume
wait 1 seconds
next costume
wait 1 seconds
next costume
wait 1 seconds
next costume
say [Thank you!] for 1 seconds
wait 13 seconds
say [Good night!] for 2 seconds` },
      { name: 'Singer', from: 'Singer1', x: -8, y: -34, size: 100, rot: "don't rotate", sounds: ['Singer2'], code: `
when green flag clicked
wait 6 seconds
say [My song is about soup.] for 2 seconds
start sound [Singer2]
move 15 steps
wait 1 seconds
move -30 steps
wait 1 seconds
move 15 steps
say [Mmm, soup!] for 2 seconds
wait 7 seconds
say [Good night!] for 2 seconds` },
      { name: 'Dino', from: 'Dinosaur5', x: 120, y: -20, size: 88, rot: "don't rotate", code: `
when green flag clicked
switch costume to [Dinosaur5-a]
wait 12 seconds
say [My turn to boogie!] for 2 seconds
start sound [dance funky]
next costume
wait 1 seconds
next costume
wait 1 seconds
next costume
wait 1 seconds
next costume
say [Phew!] for 2 seconds
say [Good night!] for 2 seconds` },
      { name: 'Present', from: 'Gift', x: 0, y: -145, size: 70, sounds: ['Tada'], code: `
when this sprite clicked
start sound [Tada]
next costume
say [Boo! Just kidding.] for 1 seconds
next costume` }
    ],
    steps: [
      { title: 'Plan the clock', do: 'Write a time table on paper: ballerina 0 to 6, singer 6 to 12, dino 12 to 19, everyone 19 to 21. The whole show depends on it.' },
      { title: 'First act', do: 'The ballerina talks for 2 seconds, dances for 3 seconds with a new costume each second, and says thanks for 1 second. That is 6 in total.', code: 'next costume\nwait 1 seconds' },
      { title: 'Second act', do: 'The singer waits for the first act to end, then sings. Use moves that add up to zero so the singer finishes on the same spot.' },
      { title: 'Third act', do: 'Add up the first two acts to find how long the dino must wait. Then give the dino a longer dance.' },
      { title: 'The good night', do: 'All three must speak at second 19. For each act, take 19 and subtract the second when it finished. That is the last wait.' },
      { title: 'The secret present', do: 'Give the present a script that starts with a click on it. It must work at any time in the show.' }
    ],
    hints: ['Add up every wait and every say in a script. The sum is the second when the next block runs.', 'Two acts talk at once? One of the waits is too short. Check the sum for the act that started early.', 'The present needs a different hat block, not the green flag.'],
    play: [['wait', 0.8], ['is', 's("Ballerina").saying !== "" && s("Singer").saying === "" && s("Dino").saying === ""', 'only the first act speaks'], ['wait', 6], ['is', 's("Singer").saying !== "" && s("Ballerina").saying === "" && s("Dino").saying === ""', 'only the second act speaks'], ['shot'], ['click', 'Present'], ['is', 's("Present").costume === "gift-b" && s("Present").saying !== ""', 'the present works in the middle of the show'], ['wait', 5.9], ['is', 's("Dino").saying !== "" && s("Singer").saying === "" && s("Present").costume === "gift-a"', 'only the third act speaks'], ['wait', 7], ['is', '["Ballerina","Singer","Dino"].every((n) => s(n).saying === "Good night!")', 'all say good night together'], ['wait', 3], ['is', 's("Singer").x === -8 && !running()', 'the show ends and the singer is home'], ['flag'], ['is', 's("Ballerina").saying === "Watch my toes!" && s("Dino").costume === "Dinosaur5-a"', 'plays again']]
  },
  questions: [
    { l: 1, q: 'What do we call a character on the stage that can have code?', a: ['A sprite', 'A script', 'A palette', 'A backdrop'], why: 'Every character or object you can give code to is a sprite.' },
    { l: 1, q: 'Which block starts a script when you click the flag?', a: ['when green flag clicked', 'wait 1 seconds', 'next costume', 'move 10 steps'], why: 'It is a hat block. The blocks joined under it run when the flag is clicked.' },
    { l: 1, q: 'In which order does Scratch run the blocks in a script?', a: ['From top to bottom', 'From bottom to top', 'Longest block first', 'All in one go, in any order'], why: 'Each block runs, then the one below it.' },
    { l: 1, q: 'You want the dog to bark, not the cat. What do you do first?', a: ['Click the dog in the sprite list', 'Click the stage', 'Press the green flag', 'Delete the cat'], why: 'Each sprite has its own code area, so pick the sprite before you build.' },
    { l: 2, q: 'The sprite starts at the middle, x 0. At which x does it end?', code: 'when green flag clicked\nmove 50 steps\nmove -20 steps\nmove 10 steps', prove: ["Math.round(s('Cat').x)"], a: ['40', '80', '50', '10'], why: '50 forward, 20 back, 10 forward: 50 - 20 + 10 = 40.' },
    { l: 2, q: 'When does the sprite move?', code: 'when green flag clicked\nsay [Hello] for 3 seconds\nmove 100 steps', a: ['3 seconds after the click', 'As soon as the flag is clicked', '100 seconds after the click', 'Never, because it is talking'], why: 'say for 3 seconds holds the script. The move runs when it is over.' },
    { l: 2, q: 'A cat and a frog both have this script. What happens on one click?', code: 'when green flag clicked\nstart sound [Pop]\nmove 30 steps', a: ['Both move at the same time', 'Only the cat moves', 'The frog moves when the cat is done', 'You must click once for each'], why: 'One flag click is heard by every script that begins with the flag.' },
    { l: 2, q: 'This stack is in the code area. You click the green flag. What happens?', code: '// no hat block on top\nmove 10 steps\nnext costume', a: ['Nothing happens', 'The sprite moves once', 'The sprite moves for ever', 'Only the costume changes'], why: 'Without a hat block, the flag has nothing to start.' },
    { l: 2, q: 'How long does the whole script take?', code: 'when green flag clicked\nsay [One] for 2 seconds\nwait 1 seconds\nsay [Two] for 2 seconds', a: ['5 seconds', '4 seconds', '2 seconds', '1 second'], why: 'The blocks run one after the other: 2 + 1 + 2 = 5.' },
    { l: 3, q: 'Every time the flag is clicked, the sprite ends 30 steps farther right. Which block fixes that?', code: 'when green flag clicked\nmove 50 steps\nwait 1 seconds\nmove -20 steps', a: ['Change the last move to -50', 'Change the wait to 0 seconds', 'Add one more move 50 steps', 'Remove the green flag'], why: 'The moves must add up to 0 for the sprite to come home: 50 - 50 = 0.' },
    { l: 3, q: 'Act 1 lasts 4 seconds and act 2 lasts 3 seconds. How long must act 3 wait to start right after act 2?', a: ['7 seconds', '3 seconds', '4 seconds', '12 seconds'], why: 'All acts start counting at the same click, so add both: 4 + 3 = 7.' },
    { l: 3, q: 'The sprite has 4 costumes and wears the first one. Which costume does it wear at the end?', code: 'when green flag clicked\nnext costume\nnext costume\nnext costume\nnext costume\nnext costume', a: ['The second one', 'The first one', 'The fourth one', 'The fifth one'], why: 'Four changes bring it back to the first costume. The fifth change shows the second.' },
    { l: 3, q: 'You see only the last costume and no dance. What is missing?', code: 'when green flag clicked\nnext costume\nmove 10 steps\nnext costume\nmove 10 steps', a: ['A wait after each step', 'A second green flag', 'A larger move number', 'A sound before the dance'], why: 'The blocks run so fast that we see only the end. A short wait lets us see each step.' },
    { l: 3, q: 'Sprite A runs this. When must sprite B start talking to answer right after it?', code: 'when green flag clicked\nwait 2 seconds\nsay [Any questions?] for 3 seconds', a: ['After waiting 5 seconds', 'After waiting 3 seconds', 'After waiting 2 seconds', 'After waiting 6 seconds'], why: 'A waits 2 and talks 3, so it is done at second 5.' }
  ]
}
