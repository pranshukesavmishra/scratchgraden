export default {
  id: 'L2S27', title: 'Make your own blocks', concept: 'Define a block once, use it by name',
  goals: ['I can define my own block and give it a clear name.', 'I can call my block from several scripts.', 'I can explain what runs first when a block is called.'],
  hook: 'When your coach says "do a star jump", you do five small moves at once. One name stands for all of them. What if you could teach Scratch a new word?',
  explain: [
    "In **My Blocks** you make a new block with a name you choose. Under **define** you write what it does. After that the new block can be used like any other.",
    "Using it is a **call**. The script jumps to the definition, runs it to its end, and then goes on with the block below the call. So calls run one after another, never at the same time.",
    "Write it once, use it often. If the dance step needs a fix, you fix the definition, and every call is fixed too. Copies would have to be changed one by one.",
    "A block belongs to one sprite, and other sprites do not see it. Choose a name that says what it does, such as **draw roof**. Inside one block you may call another of your blocks."
  ],
  why: 'Big projects stay readable because the main script is a short list of names, not a hundred small steps.',
  blocks: ['define ()', 'custom block', 'when green flag clicked', 'when [] key pressed', 'repeat ()'],
  examples: [
    { title: 'Teach a new word', code: 'when green flag clicked\nwiggle\nwait 1 seconds\nwiggle\n\ndefine wiggle\nrepeat 4\n  turn right 10 degrees\n  wait 0.05 seconds\n  turn left 10 degrees\n  wait 0.05 seconds\nend', note: 'One definition, two calls.' },
    { title: 'A block inside a block', code: 'when green flag clicked\nmorning\n\ndefine morning\nstretch\nsay [Good morning!] for 1 seconds\n\ndefine stretch\nchange size by 20\nwait 0.5 seconds\nchange size by -20', note: 'morning calls stretch, waits until it has finished and then speaks.' },
    { title: 'Reads like a story', code: 'when green flag clicked\nopen gate\nwalk in\nclose gate\n\ndefine open gate\nstart sound [Pop]\n\ndefine walk in\nglide 1 secs to x: 0 y: 0\n\ndefine close gate\nstart sound [Pop]', note: 'The main script tells the plan. The definitions hold the details.' }
  ],
  vocab: ['Define: to write what a new block does.', 'Call: to use the block in a script.', 'Definition: the script under the define hat.', 'Procedure: another word for a block you made.'],
  teach: ['Teach the class a move called "robot hello" with four steps. Then just call its name, three times.', 'Make a block with the button in My Blocks. Name it together and fill the definition.', 'Call it from two different key scripts. Change the definition once and test both keys.', 'Trace a call with a finger: jump to the definition, come back to the next block.', 'Let pairs swap projects. Can they tell what a block does from its name alone?'],
  watch: ['The definition is there, but nothing happens. It never runs by itself, so a script must call it.', 'The new block is missing in another sprite. Blocks belong to one sprite. Copy the definition by dragging it onto that sprite.', 'The block has a forever loop inside, so the script never comes back from the call. Use a repeat with an end.'],
  ask: ['What is the difference between define and call? Define explains the block, and call runs it.', 'What happens after a call is finished? The script goes on with the next block.', 'Why is a good name important? So that the main script can be read like a plan.'],
  support: 'Start with a script the child has already built. Move its blocks under a define hat and put the call in the old place.',
  stretch: 'Build a third block that only calls your first two blocks in a new order.',
  homework: 'Choose something you do each day, such as packing your bag. Give it a name and write its steps as a definition. Then find a step that could be a block of its own.',
  easy: {
    title: 'Dance Moves', story: 'Dex the dinosaur learns three moves. Each move is a block with a name, and a whole dance is only a few words long.', how: 'Press 1, 2 or 3 for a move. Press space for the whole dance.',
    backdrops: ['Spotlight'], vars: { moves: 0 }, show: ['moves'],
    sprites: [
      { name: 'Dex', from: 'Dinosaur5', x: 0, y: -65, size: 105, sounds: ['Dance Funky', 'Boing'], give: 'when green flag clicked\nset [moves] to 0\ngo to x: 0 y: -65\npoint in direction 90\nswitch costume to [Dinosaur5-a]', code: `
when [1] key pressed
spin around

when [2] key pressed
side slide

when [3] key pressed
big hop

when [space] key pressed
start sound [Dance Funky]
side slide
spin around
side slide
big hop
big hop
say [Ta-da!] for 1 seconds

define spin around
repeat 12
  turn right 30 degrees
  next costume
  wait 0.05 seconds
end
change [moves] by 1

define side slide
repeat 8
  change x by 10
  next costume
  wait 0.05 seconds
end
repeat 8
  change x by -10
  next costume
  wait 0.05 seconds
end
change [moves] by 1

define big hop
start sound [Boing]
repeat 6
  change y by 12
end
repeat 6
  change y by -12
end
change [moves] by 1` }
    ],
    steps: [
      { title: 'Define spin around', do: 'Make a block called spin around. Turn 12 times by 30 degrees, change the costume and wait a little.', code: 'define spin around\nrepeat 12\n  turn right 30 degrees\n  next costume\n  wait 0.05 seconds\nend' },
      { title: 'Define two more', do: 'side slide goes right and comes back. big hop goes up and comes down. Every move ends where it began.' },
      { title: 'Call them by keys', do: 'Let the keys 1, 2 and 3 call one block each.' },
      { title: 'Write a dance', do: 'Under the space key, play music and call the blocks in any order. Use some of them twice.' },
      { title: 'Change it once', do: 'Make big hop higher in its definition. All hops of the dance are higher now.' }
    ],
    play: [['key', '1', 0.1], ['wait', 1.5], ['is', 'v("moves") === 1 && s("Dex").dir === 90', 'a full spin ends straight'], ['key', '2', 0.1], ['wait', 0.4], ['is', 's("Dex").x > 20', 'slides out'], ['wait', 1.5], ['is', 's("Dex").x === 0 && v("moves") === 2', 'and back'], ['key', '3', 0.1], ['wait', 0.7], ['is', 's("Dex").y === -65 && v("moves") === 3', 'hop lands'], ['key', 'space', 0.1], ['wait', 0.5], ['shot'], ['wait', 6.5], ['is', 'v("moves") === 8 && s("Dex").x === 0 && s("Dex").y === -65', 'five calls in a row'], ['flag'], ['is', 'v("moves") === 0', 'resets']]
  },
  tough: {
    title: 'Bakery Bot', story: 'Bot can bake five kinds of layers, and each one is a block. Customers want their cake in a certain order, from the bottom up. Get four cakes right.', how: 'Keys 1 to 5 add vanilla, berry, mint, sky and candles. The order is read from the bottom up. Three wrong cakes close the shop.',
    backdrops: ['Room 2', 'Party'], vars: { wish: '', made: '', layers: 0, tint: 0, happy: 0, wrong: 0, state: 'wait', wanted: '', i: 0 }, show: ['happy', 'wrong'],
    sprites: [
      { name: 'Bot', from: 'Retro Robot', costume: 'Retro Robot b', x: -170, y: -65, size: 80, sounds: ['Machine', 'Magic Spell'], code: `
when green flag clicked
go to x: -170 y: -65

when [1] key pressed
if <(state) = [bake]> then
  vanilla layer
end

when [2] key pressed
if <(state) = [bake]> then
  berry layer
end

when [3] key pressed
if <(state) = [bake]> then
  mint layer
end

when [4] key pressed
if <(state) = [bake]> then
  sky layer
end

when [5] key pressed
if <(state) = [bake]> then
  candles on top
end

define vanilla layer
set [tint] to 0
set [made] to (join (made) [1])
press the dough

define berry layer
set [tint] to 170
set [made] to (join (made) [2])
press the dough

define mint layer
set [tint] to 60
set [made] to (join (made) [3])
press the dough

define sky layer
set [tint] to 90
set [made] to (join (made) [4])
press the dough

define candles on top
start sound [Magic Spell]
set [made] to (join (made) [5])
broadcast [light candles]
bow

define press the dough
start sound [Machine]
change [layers] by 1
broadcast [new layer]
bow

define bow
turn right 15 degrees
wait 0.1 seconds
turn left 15 degrees` },
      { name: 'Layer', from: 'Button2', costume: 'button2-b', x: -45, y: -200, size: 72, visible: false, vars: { copy: 'no' }, code: `
when green flag clicked
hide
set [copy] to [no]

when I receive [new layer]
if <(copy) = [no]> then
  set [copy] to [yes]
  create clone of [myself]
  set [copy] to [no]
end

when I start as a clone
set [color] effect to (tint)
go to x: -45 y: 150
go to [front] layer
show
glide 0.2 secs to x: -45 y: ((-126) + ((layers) * 24))

when I receive [clear table]
delete this clone` },
      { name: 'Candles', from: 'Cake', x: -45, y: 0, size: 60, visible: false, code: `
when green flag clicked
hide

when I receive [light candles]
go to x: -45 y: ((-90) + ((layers) * 24))
go to [front] layer
show

when I receive [clear table]
hide` },
      { name: 'Customer', from: 'Monkey', x: 180, y: -70, size: 75, sounds: ['Tada', 'Bonk', 'Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Room 2]
set [happy] to 0
set [wrong] to 0
wait 0.1 seconds
repeat until <<(happy) = 4> or <(wrong) = 3>>
  clear the table
  think of a cake
  tell the wish
  set [state] to [bake]
  wait until <(length of (made)) = (length of (wish))>
  set [state] to [check]
  wait 0.6 seconds
  judge the cake
end
set [state] to [closed]
if <(happy) = 4> then
  switch backdrop to [Party]
  start sound [Win]
  say [Best bakery in town!]
else
  start sound [Lose]
  say [The shop is closed today.]
end

define clear the table
set [state] to [wait]
set [made] to []
set [layers] to 0
broadcast [clear table]
switch costume to [monkey-b]

define think of a cake
set [wish] to []
repeat (pick random 2 to 4)
  set [wish] to (join (wish) (pick random 1 to 4))
end
if <(pick random 1 to 2) = 1> then
  set [wish] to (join (wish) [5])
end

define tell the wish
set [wanted] to [From the bottom: ]
set [i] to 1
repeat (length of (wish))
  name one layer
  change [i] by 1
end
say (wanted)

define name one layer
if <(letter (i) of (wish)) = 1> then
  set [wanted] to (join (wanted) [1 vanilla, ])
end
if <(letter (i) of (wish)) = 2> then
  set [wanted] to (join (wanted) [2 berry, ])
end
if <(letter (i) of (wish)) = 3> then
  set [wanted] to (join (wanted) [3 mint, ])
end
if <(letter (i) of (wish)) = 4> then
  set [wanted] to (join (wanted) [4 sky, ])
end
if <(letter (i) of (wish)) = 5> then
  set [wanted] to (join (wanted) [5 candles, ])
end

define judge the cake
if <(made) = (wish)> then
  start sound [Tada]
  change [happy] by 1
  switch costume to [monkey-a]
  say [Yummy! Just right.] for 1.5 seconds
else
  start sound [Bonk]
  change [wrong] by 1
  switch costume to [monkey-c]
  say [That is not my cake.] for 1.5 seconds
end` }
    ],
    steps: [
      { title: 'Define one layer', do: 'On the bot, define vanilla layer: set the tint, join 1 to made, then press the dough.', code: 'define vanilla layer\nset [tint] to 0\nset [made] to (join (made) [1])\npress the dough\n\ndefine press the dough\nchange [layers] by 1\nbroadcast [new layer]' },
      { title: 'Share the hard part', do: 'All layers press the dough in the same way, so that is one block. The four layer blocks only choose tint and number.' },
      { title: 'Add the other blocks', do: 'Define berry, mint and sky layers with other tints, and candles on top. The keys 1 to 5 call them while state is bake.' },
      { title: 'Drop a layer', do: 'When new layer is received, the hidden layer makes a clone of itself. The variable copy keeps clones from making more clones.' },
      { title: 'Plan the customer', do: 'Write the main script as a list of names first: clear the table, think of a cake, tell the wish, judge the cake. Then define each one.' },
      { title: 'Think of a cake', do: 'Join 2 to 4 random numbers into wish. In half of the cases, add 5 for the candles at the end.' },
      { title: 'Judge it', do: 'When made is as long as wish, compare the two. Count happy and wrong, and end the day at 4 or 3.' }
    ],
    hints: ['A definition does nothing alone. If a key has no effect, check that the call is under the key hat.', 'The layers land by the variable layers. Set it back to 0 in clear the table, or the next cake floats.', 'Read your main script aloud. If it does not sound like a plan, change the names of your blocks.'],
    play: [['wait', 0.5], ['is', 'v("state") === "bake" && String(v("wish")).length >= 2 && s("Customer").saying.includes("From the bottom")', 'a customer orders'], ['set', 'wish', '1325'], ['key', '1', 0.1], ['wait', 0.4], ['key', '3', 0.1], ['wait', 0.4], ['key', '2', 0.1], ['wait', 0.4], ['is', 'clones("Layer") === 3 && String(v("made")) === "132"', 'three blocks, three layers'], ['is', 'all("Layer")[2].y > all("Layer")[1].y && all("Layer")[1].y > all("Layer")[0].y', 'stacked from the bottom up'], ['key', '5', 0.1], ['wait', 0.2], ['is', 's("Candles").visible && clones("Layer") === 3', 'candles go on top'], ['shot'], ['wait', 0.7], ['is', 'v("happy") === 1', 'right order makes a happy customer'], ['wait', 1.6], ['is', 'v("state") === "bake" && clones("Layer") === 0 && !s("Candles").visible', 'table is clear'], ['set', 'wish', '12'], ['key', '2', 0.1], ['wait', 0.4], ['key', '1', 0.1], ['wait', 1], ['is', 'v("happy") === 1 && v("wrong") === 1', 'the wrong order counts as wrong'], ['wait', 1.6], ['set', 'happy', 3], ['set', 'wish', '44'], ['key', '4', 0.1], ['wait', 0.4], ['key', '4', 0.1], ['wait', 2.6], ['is', 'v("state") === "closed" && backdrop() === "Party"', 'four happy customers win'], ['flag'], ['wait', 0.4], ['is', 'v("happy") === 0 && v("wrong") === 0 && clones("Layer") === 0 && backdrop() === "Room 2"', 'plays again'], ['set', 'wrong', 2], ['set', 'wish', '11'], ['key', '2', 0.1], ['wait', 0.4], ['key', '2', 0.1], ['wait', 2.6], ['is', 'v("state") === "closed" && s("Customer").saying.includes("closed")', 'three wrong cakes lose']]
  },
  questions: [
    { l: 1, q: 'What do you write under the define hat?', a: ['What the new block does', 'The name of the sprite', 'The score of the player', 'Only comments'], why: 'The definition holds the steps of the block.' },
    { l: 1, q: 'What is it called when a script uses your block?', a: ['A call', 'A clone', 'A costume', 'A copy'], why: 'The script calls the block by its name.' },
    { l: 1, q: 'Which name is best for a block that draws a window?', a: ['draw window', 'block1', 'my block', 'w'], why: 'A good name says what the block does.' },
    { l: 1, q: 'Which sprites can use a block you made on the Cat?', a: ['Only the Cat', 'All sprites', 'All sprites and the Stage', 'Only hidden sprites'], why: 'A custom block belongs to the sprite it was made in.' },
    { l: 2, q: 'What is n at the end?', code: 'when green flag clicked\nset [n] to 0\ngrow\ngrow\ngrow\n\ndefine grow\nchange [n] by 4', prove: ['v("n")'], a: ['12', '4', '3', '0'], why: 'Three calls each add 4.' },
    { l: 2, q: 'What does the project do when the flag is clicked?', code: 'when green flag clicked\nhide\n\ndefine greet\nshow\nsay [Hello!]', a: ['It only hides the sprite', 'It shows the sprite and says Hello!', 'It says Hello! while hidden', 'It shows an error'], why: 'greet is defined, but nothing calls it.' },
    { l: 2, q: 'What is word at the end?', code: 'when green flag clicked\nset [word] to []\nend piece\nset [word] to (join (word) [A])\nend piece\n\ndefine end piece\nset [word] to (join (word) [Z])', prove: ['v("word")'], a: ['ZAZ', 'AZZ', 'ZZA', 'AZ'], why: 'The first call adds Z, then A comes, and the second call adds Z again.' },
    { l: 2, q: 'A dance uses the block clap 20 times. The clap is too slow. How many places must you change?', a: ['1', '20', '21', '0'], why: 'You change the definition, and all the calls follow.' },
    { l: 2, q: 'When does the sprite say "Ready"?', code: 'when green flag clicked\nwarm up\nsay [Ready]\n\ndefine warm up\nrepeat 3\n  wait 1 seconds\nend', a: ['After 3 seconds', 'At once', 'After 1 second', 'Never'], why: 'The script waits for warm up to finish before it goes on.' },
    { l: 3, q: 'What is n at the end?', code: 'when green flag clicked\nset [n] to 1\nbig\n\ndefine big\nsmall\nsmall\nchange [n] by 1\n\ndefine small\nset [n] to ((n) * 3)', prove: ['v("n")'], a: ['10', '4', '9', '12'], why: 'small runs twice: 1, 3, 9. Then big adds 1.' },
    { l: 3, q: 'Why does "Bye" never appear?', code: 'when green flag clicked\nfool around\nsay [Bye]\n\ndefine fool around\nforever\n  turn right 5 degrees\nend', a: ['The block never comes to an end', 'say cannot follow your own block', 'The block is defined too late', 'turn hides the speech bubble'], why: 'forever does not stop, so the script never gets back to say.' },
    { l: 3, q: 'How often is the drum counted?', code: 'when green flag clicked\nset [hits] to 0\nrepeat 2\n  verse\nend\nbeat\n\ndefine verse\nbeat\nbeat\nbeat\n\ndefine beat\nchange [hits] by 1', prove: ['v("hits")'], a: ['7', '6', '4', '3'], why: 'verse has 3 beats and is called twice, and one more beat follows.' },
    { l: 3, q: 'Four blocks share the same five steps at their end. What is the best design?', a: ['Put the five steps in a block that all four call', 'Copy the five steps into each block', 'Make four sprites with one block each', 'Put the five steps in a forever loop'], why: 'The shared part is then written once and fixed once.' },
    { l: 3, q: 'step out should end where it began. What is x after the code?', code: 'when green flag clicked\nset x to 0\nstep out\nstep out\n\ndefine step out\nchange x by 30\nwait 0.1 seconds\nchange x by -20', prove: ['s("Cat").x'], a: ['20', '0', '60', '10'], why: 'Each call leaves 10 behind, because 30 and -20 do not cancel out.' }
  ]
}
