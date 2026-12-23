export default {
  id: 'L1S13', title: 'An interactive scene', concept: 'Many clickable things in one scene',
  goals: ['I can plan a scene where every object has its own reaction.', 'I can hide a surprise that appears later.', 'I can make one click open the way to the next.'],
  hook: 'Imagine a room where everything you touch does something. What would you touch first? A good scene makes people curious.',
  explain: [
    "An interactive scene has no winner and no rush. The fun is to explore. Every object is a sprite with its own click script, and every reaction should be a little different.",
    "Good scenes give **clues**: a wiggle, a glow or a strange place tells the player to click here.",
    "To hide a surprise, start with **hide** and use **wait until** to watch another sprite. The **of** block can read the costume number or the place of any sprite.",
    "That builds a **chain**: the box waits for the key, the potion waits for the box. Use **switch costume**, not next costume, so an extra click cannot undo a step."
  ],
  why: 'Digital picture books, museum screens and escape rooms are interactive scenes. The planning is the same: object, clue, reaction, next step.',
  blocks: ['when this sprite clicked', 'show', 'hide', 'wait until <>', '[x position] of ()', 'switch costume to ()', 'go to [front] layer'],
  examples: [
    { title: 'An object with a clue', code: 'when green flag clicked\nforever\n  turn right 5 degrees\n  wait 0.1 seconds\n  turn left 5 degrees\n  wait 2 seconds\nend', note: 'A tiny wiggle about every two seconds says: look at me.' },
    { title: 'Wait for another sprite', code: 'when green flag clicked\nhide\nwait 0.5 seconds\nwait until <([costume #] of [Drawer]) = 2>\nshow', note: 'The surprise shows itself as soon as the drawer has costume 2.' },
    { title: 'A click that is safe to repeat', code: 'when this sprite clicked\nswitch costume to [open]\nstart sound [Magic Spell]', note: 'Open stays open, even after ten clicks.' }
  ],
  vocab: ['Interactive: it reacts to what you do.', 'Clue: a hint that shows where to look.', 'Chain: steps where each one opens the next.', 'State: how something is right now, such as open or closed.'],
  teach: ['Let the child explore a finished scene without help. Write down what was clicked first and why.', 'Plan on paper: draw the room, circle four objects, and write one reaction next to each.', 'Build two reactions. Compare: are they different enough? Mix sound, movement, words and costume.', 'Build a chain of two with the of block. Read it aloud: the key waits until the bat is gone.'],
  watch: ['A surprise shows up right after the flag, because it saw the old costume of the last run. Let it wait half a second first.', 'An object is under another one and cannot be clicked. Send it to the front layer.', 'A step comes undone after a second click. next costume went back to the first. Use switch costume.'],
  ask: ['What makes a player click something? A clue, such as a movement or a strange place.', 'How does one sprite know what another one did? It reads its costume number or its place with the of block.', 'Why plan the chain on paper first? You see at once if a step can never be reached.'],
  support: 'Build only independent objects at first. Make one chain of two steps at the end, together.',
  stretch: 'Add a secret object that only appears after the player has made two other things happen, in any order.',
  homework: 'Choose a room at home. Draw it and invent a funny reaction for five things in it.',
  easy: {
    title: 'Living Room', story: 'Nobody is home, or so it seems. Four things in this room have been waiting for a visitor.', how: 'Click the radio, the fish, the cat and the guitar.',
    backdrops: ['Room 2'],
    sprites: [
      { name: 'Radio', x: -170, y: -75, size: 65, sounds: ['Dance Space'], code: `
when green flag clicked
switch costume to [Radio-a]

when this sprite clicked
switch costume to [Radio-b]
start sound [Dance Space]
wait 4 seconds
switch costume to [Radio-a]` },
      { name: 'Fish', from: 'Fishbowl', x: 0, y: -42, size: 70, sounds: ['Splash'], code: `
when this sprite clicked
start sound [Splash]
switch costume to [Fishbowl-b]
say [Where did it go?] for 1 seconds
switch costume to [Fishbowl-a]
say [Blub!] for 1 seconds` },
      { name: 'Cat', from: 'Cat 2', x: -80, y: -140, size: 75, rot: 'left-right', sounds: ['Snoring'], code: `
when green flag clicked
go to x: -80 y: -140

when this sprite clicked
start sound [meow2]
say [I was asleep!] for 1 seconds
glide 1 secs to x: 40 y: -140
start sound [Snoring]
think [Zzz] for 2 seconds
glide 1 secs to x: -80 y: -140` },
      { name: 'Guitar', x: 195, y: -70, size: 85, code: `
when green flag clicked
point in direction 90

when this sprite clicked
start sound [C2 guitar]
repeat 4
  turn right 8 degrees
  wait 0.1 seconds
  turn left 8 degrees
  wait 0.1 seconds
end
start sound [B Guitar]` }
    ],
    steps: [
      { title: 'The radio', do: 'On a click, show the costume with notes and play music. When the music is over, turn it off again.' },
      { title: 'The fish that vanishes', do: 'Switch to the empty bowl for a second, then bring the fish back.' },
      { title: 'The grumpy cat', do: 'Wake the cat up with a click. It complains, moves to a better place, sleeps and comes back.' },
      { title: 'The guitar', do: 'Play a note and let the guitar shake in a repeat. Turn right and left by the same number.', code: 'repeat 4\n  turn right 8 degrees\n  wait 0.1 seconds\n  turn left 8 degrees\n  wait 0.1 seconds\nend' },
      { title: 'Different is better', do: 'Click all four. If two reactions feel the same, change one of them.' }
    ],
    play: [['click', 'Radio'], ['is', 's("Radio").costume === "Radio-b"', 'the radio plays'], ['click', 'Fish'], ['is', 's("Fish").costume === "Fishbowl-b" && s("Radio").costume === "Radio-b"', 'both react together'], ['click', 'Cat'], ['wait', 0.3], ['shot'], ['wait', 0.9], ['is', 's("Fish").costume === "Fishbowl-a" && s("Fish").saying === "Blub!"', 'the fish is back'], ['click', 'Guitar'], ['wait', 1.8], ['is', 'Math.round(s("Guitar").dir) === 90 && played().includes("B Guitar")', 'the guitar stands straight again'], ['wait', 4], ['is', 's("Cat").x === -80 && s("Radio").costume === "Radio-a"', 'the room is quiet again']]
  },
  tough: {
    title: 'Haunted House', story: 'The old house seems empty. A bat hangs from the ceiling, and it is hiding something. Follow the clues, one after the other, and find out who has been waiting for you.', how: 'Click things. Six steps lead to the surprise, and each one opens the next.',
    backdrops: ['Witch House'],
    sprites: [
      { name: 'Key', x: 20, y: 105, size: 55, visible: false, sounds: ['Coin'], code: `
when green flag clicked
hide
go to x: 20 y: 105
wait 0.5 seconds
wait until <([x position] of [Bat]) > 150>
show

when this sprite clicked
start sound [Coin]
glide 1 secs to x: -150 y: -90
hide` },
      { name: 'Bat', x: 20, y: 115, size: 60, rot: 'left-right', costume: 'bat-d', sounds: ['Squeaks'], code: `
when green flag clicked
go to x: 20 y: 115
switch costume to [bat-d]

when this sprite clicked
start sound [Squeaks]
switch costume to [bat-a]
say [Hey! I was hanging out here.] for 1.5 seconds
glide 1 secs to x: 190 y: 135` },
      { name: 'Box', from: 'Gift', x: -150, y: -125, size: 85, sounds: ['Door Closing', 'Magic Spell'], code: `
when green flag clicked
switch costume to [gift-a]

when this sprite clicked
start sound [Door Closing]
wait until <([y position] of [Key]) = -90>
start sound [Magic Spell]
switch costume to [gift-b]` },
      { name: 'Potion', x: -60, y: 40, size: 110, visible: false, sounds: ['Glug'], code: `
when green flag clicked
hide
switch costume to [potion-a]
go to x: -150 y: -90
wait 0.5 seconds
wait until <([costume #] of [Box]) = 2>
show
glide 1 secs to x: -60 y: 40

when this sprite clicked
start sound [Glug]
switch costume to [potion-c]` },
      { name: 'Skeleton', x: 60, y: -60, size: 70, visible: false, costumes: ['skeleton-a', 'skeleton-b', 'skeleton-d', 'skeleton-e'], sounds: ['Dance Funky'], code: `
when green flag clicked
hide
switch costume to [skeleton-a]
wait 0.5 seconds
wait until <([costume #] of [Potion]) = 3>
wait 1 seconds
show
start sound [rattle]
say [Oh, it is you! Wake up the ghost with a dance.] for 3 seconds

when this sprite clicked
start sound [Dance Funky]
repeat 6
  switch costume to [skeleton-b]
  wait 0.25 seconds
  switch costume to [skeleton-d]
  wait 0.25 seconds
end
switch costume to [skeleton-e]` },
      { name: 'Ghost', x: 165, y: -20, size: 65, visible: false, sounds: ['Alien Creak2', 'Triumph'], code: `
when green flag clicked
hide
switch costume to [ghost-a]
go to x: 165 y: -60
wait 0.5 seconds
wait until <([costume #] of [Skeleton]) = 4>
show
start sound [Alien Creak2]
glide 1 secs to x: 165 y: 20
say [Boo... are you ready?] for 2 seconds

when this sprite clicked
switch costume to [ghost-c]
start sound [Triumph]
say [Happy birthday!] for 3 seconds` },
      { name: 'Cake', x: -45, y: -120, size: 80, visible: false, code: `
when green flag clicked
hide
wait 0.5 seconds
wait until <([costume #] of [Ghost]) = 3>
show
say [Make a wish.] for 3 seconds` }
    ],
    steps: [
      { title: 'Draw the chain', do: 'Write it down: bat, key, box, potion, skeleton, ghost, cake. Next to each arrow, write what the next sprite has to wait for.' },
      { title: 'The bat', do: 'It wakes up, complains and flies to the right corner. Its new place is the sign for the key.' },
      { title: 'The key', do: 'It is hidden until the x position of the bat is more than 150. On a click it glides to the box.', code: 'wait until <([x position] of [Bat]) > 150>\nshow' },
      { title: 'The box', do: 'A click on the box makes a noise, then waits until the key has arrived. Without the key it stays closed.' },
      { title: 'The potion', do: 'It waits for the open box, floats to the table, and turns purple on a click. Use switch costume so a second click cannot turn it back.' },
      { title: 'The skeleton and the ghost', do: 'The skeleton waits for the purple potion and the ghost for the last pose of the dance. Let both speak like nice hosts.' },
      { title: 'The surprise', do: 'The cake waits for the happy ghost. Now test it wrong on purpose: click things too early, twice and in a funny order.' }
    ],
    hints: ['Each hidden sprite needs only one question: what does the step before me look like when it is done?', 'If the chain runs by itself after a second flag click, the sprites saw the old costumes. Reset first, wait half a second, then watch.', 'The key is ready for the box when its y position is -90, and only then.'],
    play: [['wait', 0.6], ['is', '["Key","Potion","Skeleton","Ghost","Cake"].every((n) => !s(n).visible) && s("Bat").visible', 'only the bat and the box can be seen'], ['click', 'Box'], ['wait', 1], ['is', 's("Box").costume === "gift-a"', 'the box needs the key'], ['click', 'Bat'], ['wait', 2.7], ['is', 's("Key").visible && s("Bat").x === 190', 'the bat gives the key free'], ['click', 'Key'], ['wait', 1.2], ['is', '!s("Key").visible && s("Box").costume === "gift-b"', 'the key opens the box'], ['wait', 1.2], ['is', 's("Potion").visible && s("Potion").y === 40 && !s("Skeleton").visible', 'the potion is on the table'], ['click', 'Potion'], ['click', 'Potion'], ['wait', 1.2], ['is', 's("Potion").costume === "potion-c" && s("Skeleton").visible && !s("Ghost").visible', 'two clicks do no harm'], ['wait', 3], ['click', 'Skeleton'], ['wait', 4.5], ['is', 's("Ghost").visible && !s("Cake").visible', 'the dance wakes the ghost'], ['wait', 2.5], ['click', 'Ghost'], ['wait', 0.4], ['shot'], ['is', 's("Cake").visible && s("Ghost").saying === "Happy birthday!"', 'the surprise'], ['flag'], ['wait', 1.5], ['is', '["Key","Potion","Skeleton","Ghost","Cake"].every((n) => !s(n).visible) && s("Box").costume === "gift-a"', 'the house is quiet again']]
  },
  questions: [
    { l: 1, q: 'What does interactive mean?', a: ['It reacts to what you do', 'It has many colors', 'It plays by itself', 'It is a long story'], why: 'You act, and the scene answers.' },
    { l: 1, q: 'What is a clue in a scene?', a: ['A hint that shows where to look', 'A sprite that is always hidden', 'The last block of a script', 'A sound that never stops'], why: 'A clue makes the player curious about the right thing.' },
    { l: 1, q: 'Where does the click script of a clock belong?', a: ['On the clock sprite', 'On the stage', 'On the first sprite', 'On every sprite'], why: 'Each object owns its own reaction.' },
    { l: 1, q: 'What can the of block read?', a: ['The place or costume of another sprite', 'The words in another person\'s project', 'The number of clicks on the stage', 'The name of the player'], why: 'For example, x position of Boat or costume # of Boat.' },
    { l: 2, q: 'When does the mouse appear?', code: '// on the Mouse\nwhen green flag clicked\nhide\nwait until <([costume #] of [Door]) = 2>\nshow', a: ['When the door shows costume 2', 'When the mouse shows costume 2', '2 seconds after the flag', 'After 2 clicks on the mouse'], why: 'The script reads the costume number of the door.' },
    { l: 2, q: 'The chest has the costumes closed and open. A player clicks it twice. What do you see?', code: 'when this sprite clicked\nswitch costume to [open]', a: ['An open chest', 'A closed chest', 'No chest', 'Two chests'], why: 'switch gives the same picture every time.' },
    { l: 2, q: 'A window has the costumes dark and bright. It is dark and gets two clicks. What do you see?', code: 'when this sprite clicked\nnext costume', a: ['A dark window', 'A bright window', 'No window', 'Two windows'], why: 'The first click makes it bright and the second goes back to dark.' },
    { l: 2, q: 'A lamp and a plant both make the same pop. What would make the scene better?', code: '// the same script is on both\nwhen this sprite clicked\nstart sound [Pop]', a: ['A different reaction for each one', 'The same pop, but louder', 'A third thing that pops', 'No reaction for the plant'], why: 'Exploring is fun when every object has its own surprise.' },
    { l: 2, q: 'The curtain slides from x 0 to x 180 when it is clicked. Which test lets the window know that it is open?', a: ['x position of Curtain > 170', 'x position of Window > 170', 'y position of Curtain > 170', 'x position of Curtain < 0'], why: 'The window must read the curtain, and the curtain moves along x.' },
    { l: 3, q: 'The chain is: lamp, book, map. The map shows up as soon as the flag is clicked for the second time. Why?', a: ['It saw the old costume of the book', 'The lamp was clicked too slowly', 'The map has the wrong costume', 'The book is in the back layer'], why: 'All scripts start together. The map looked before the book was reset, so it needs a short wait first.' },
    { l: 3, q: 'What can the player do here before the rope is down?', code: '// on the Ladder\nwhen this sprite clicked\nwait until <([y position] of [Rope]) < 0>\nstart sound [Tada]\nglide 1 secs to x: 0 y: 100', a: ['Click, but the ladder waits', 'Click and the ladder moves', 'Nothing, clicks are blocked', 'Click and the rope comes down'], why: 'The click starts the script, and the script then waits for the rope.' },
    { l: 3, q: 'Step 3 of a chain can never be reached. How do you find the reason fastest?', a: ['Check what step 3 waits for and if step 2 does it', 'Make every sprite in the scene a little bigger', 'Add a longer wait to the start of all scripts', 'Build the whole chain again from the beginning'], why: 'A chain breaks between two neighbors. Compare the waiting question with what really happens.' },
    { l: 3, q: 'A cloud covers the sun. Clicks on the sun do nothing. What is the reason?', a: ['The cloud is on top and gets the clicks', 'The sun has too many costumes', 'Clicks do not work in the sky', 'The sun needs a green flag'], why: 'Only the sprite on top notices the click. Move the cloud or change the layers.' },
    { l: 3, q: 'What does the sprite say 3 seconds after the click on the flag?', code: 'when green flag clicked\nswitch costume to [cat-a]\nwait until <(costume number) = 2>\nsay [Found]\n\nwhen green flag clicked\nsay [Searching]\nwait 2 seconds\nswitch costume to [cat-b]', prove: ["s('Cat').saying", 3], a: ['Found', 'Searching', 'cat-b', 'Nothing'], why: 'At second 2 the costume becomes number 2, and the waiting script goes on.' }
  ]
}
