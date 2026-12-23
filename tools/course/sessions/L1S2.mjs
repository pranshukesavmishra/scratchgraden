export default {
  id: 'L1S2', title: 'Steps in order', concept: 'Sequence: the order of blocks changes the result',
  goals: ['I can put steps in an order that works.', 'I can explain why the same blocks in another order give another result.', 'I can start a script with a reset so it works every time.'],
  hook: 'Put on your shoes, then your socks. What went wrong? You did both steps, but the order was wrong. Code has socks and shoes too.',
  explain: [
    "A **sequence** is a list of steps in a fixed order. Scratch never fixes the order for you. It does what the blocks say, even when the plan makes no sense.",
    "The same blocks can give a different result in a different order. **Move, then turn** ends in one place. **Turn, then move** ends in another.",
    "A good script begins with a **reset**: blocks that put everything back at the start. **go to x: y:** is perfect for this. Drag your sprite to its home, and the block in the palette already shows the right numbers.",
    "When several sprites work on one job, their waits put the jobs in order. The first job waits 0 seconds, the next job waits until the first is done."
  ],
  why: 'Recipes, building kits and robots in factories all fail when one step is in the wrong place. Finding the wrong step is a big part of coding.',
  blocks: ['go to x: () y: ()', 'move () steps', 'turn () degrees', 'glide () secs to x: () y: ()', 'wait () seconds', 'go to [front] layer', 'say () for () seconds'],
  examples: [
    { title: 'Reset first', code: 'when green flag clicked\ngo to x: -100 y: 0\nsay [Go!] for 1 seconds\nmove 200 steps', note: 'Click the flag ten times: it ends in the same place ten times.' },
    { title: 'Reset last', code: 'when green flag clicked\nmove 200 steps\ngo to x: -100 y: 0', note: 'Same blocks, other order. The jump home hides the move, so nothing seems to happen.' },
    { title: 'Glide in order', code: 'when green flag clicked\ngo to x: 0 y: 120\nglide 1 secs to x: 0 y: 0\nstart sound [Pop]', note: 'The sound plays when the glide is over, because it comes after it.' }
  ],
  vocab: ['Sequence: steps that run in a fixed order.', 'Reset: blocks at the start that put everything back.', 'Layer: which sprite is in front when two overlap.'],
  teach: ['Write 5 steps for brushing teeth on cards, mix them, and let the child sort them. Swap two cards and act out the mess.', 'Build move 100 then turn 90, and run it. Swap the two blocks and run it again from the same place. Compare the end points.', 'Run a script without a reset three times. Ask where the sprite will be after the fourth click. Then add go to x y on top.', 'Glide two sprites to the same place. Add go to front layer to one of them and ask which one will be on top.'],
  watch: ['The reset is at the end, so the sprite jumps home as soon as it arrives. Drag it to the top.', 'Two blocks were swapped. Read the script aloud like a story and stop at the line that sounds wrong.', 'All sprites move at once, because the waits are missing or equal. Give each sprite its own start time.'],
  ask: ['Why does order matter if every block still runs? Because each block starts from where the one before it ended.', 'Where does a reset belong? At the top, right under the hat block.', 'Two sprites glide to one spot. How do you choose which is on top? Send that one to the front layer.'],
  support: 'Give the child the right blocks in a mixed pile. The only job is to put them in order.',
  stretch: 'Find two blocks that give the same result in both orders, and two that do not. Explain why.',
  homework: 'Write the steps to make your favorite snack. Ask someone at home to follow them exactly, then fix the list.',
  easy: {
    title: 'Robot Delivery', story: 'A parcel waits on the moon. The low road is blocked by a rock, so the robot must drive, climb and drive again, in that order.', how: 'Click the green flag and check that the robot stops next to the parcel.',
    backdrops: ['Moon'],
    sprites: [
      { name: 'Robot', x: -180, y: -100, size: 45, rot: "don't rotate", code: `
when green flag clicked
go to x: -180 y: -100
point in direction 90
say [Parcel, here I come.] for 1 seconds
move 100 steps
wait 1 seconds
turn left 90 degrees
move 110 steps
wait 1 seconds
turn right 90 degrees
move 180 steps
start sound [computer beep]
say [Found it!] for 2 seconds` },
      { name: 'Big Rock', from: 'Rocks', x: 40, y: -120, size: 100 },
      { name: 'Parcel', from: 'Gift', x: 170, y: -5, size: 75, sounds: ['Tada'], code: `
when green flag clicked
switch costume to [gift-a]
wait 4 seconds
start sound [Tada]
switch costume to [gift-b]` }
    ],
    steps: [
      { title: 'Reset the robot', do: 'Put the robot at the bottom left. Use go to x y and point in direction 90 at the top of the script.', code: 'go to x: -180 y: -100\npoint in direction 90' },
      { title: 'Drive on the low road', do: 'Say one line, then move 100 steps and wait 1 second. The robot stops before the rock.' },
      { title: 'Climb', do: 'First turn left, then move. Try it the other way round once and see what goes wrong.', code: 'turn left 90 degrees\nmove 110 steps' },
      { title: 'Drive to the parcel', do: 'Turn back to the right and move 180 steps. Finish with a beep and a happy line.' },
      { title: 'Open the parcel', do: 'On the parcel, wait until the robot has arrived, then change its costume. Add up the seconds in the robot script.' }
    ],
    play: [['is', 's("Robot").x === -180 && s("Robot").y === -100', 'starts at home'], ['wait', 1.2], ['is', 's("Robot").x === -80 && s("Robot").y === -100', 'stops before the rock'], ['wait', 1], ['is', 'Math.round(s("Robot").y) === 10 && s("Parcel").costume === "gift-a"', 'climbs second'], ['wait', 1], ['shot'], ['is', 'Math.round(s("Robot").x) === 100 && Math.round(s("Robot").y) === 10', 'reaches the parcel'], ['wait', 1.2], ['is', 's("Parcel").costume === "gift-b"', 'parcel opens after the robot arrives'], ['flag'], ['is', 's("Robot").x === -180 && s("Parcel").costume === "gift-a"', 'resets']]
  },
  tough: {
    title: 'Pizza Chef', story: 'The chef bakes a fruit pizza. Cream goes on the dough first, then strawberry, orange and banana. If the cream comes last, it covers everything.', how: 'Click the green flag. The chef calls and each topping flies in on its call. Click the flag again to clear the table.',
    backdrops: ['Light'],
    sprites: [
      { name: 'Chef', from: 'Wanda', x: -190, y: -95, size: 95, sounds: ['Tada'], code: `
when green flag clicked
say [Cream first!] for 2 seconds
say [Now the strawberry.] for 2 seconds
say [Orange, please.] for 2 seconds
say [Banana goes last.] for 2 seconds
start sound [Tada]
say [Fruit pizza is ready!] for 3 seconds` },
      { name: 'Cream', from: 'Sun', x: -185, y: 110, size: 105, sounds: ['Squish Pop'], code: `
when green flag clicked
go to x: -185 y: 110
set size to 105 %
wait 0.5 seconds
go to [front] layer
glide 1 secs to x: -8 y: 4
set size to 220 %
start sound [Squish Pop]` },
      { name: 'Strawberry', x: 195, y: 115, size: 75, sounds: ['Pop'], code: `
when green flag clicked
go to x: 195 y: 115
wait 2.5 seconds
go to [front] layer
glide 1 secs to x: -45 y: 35
start sound [Pop]` },
      { name: 'Orange', from: 'Orange2', x: 195, y: 0, size: 85, sounds: ['Pop'], code: `
when green flag clicked
go to x: 195 y: 0
wait 4.5 seconds
go to [front] layer
glide 1 secs to x: 40 y: 30
start sound [Pop]` },
      { name: 'Banana', from: 'Bananas', x: 195, y: -115, size: 90, sounds: ['Pop'], code: `
when green flag clicked
go to x: 195 y: -115
wait 6.5 seconds
go to [front] layer
glide 1 secs to x: 0 y: -45
start sound [Pop]` }
    ],
    steps: [
      { title: 'Write the recipe', do: 'The chef speaks four orders, 2 seconds each, then calls the pizza ready. These lines are the clock for the whole kitchen.' },
      { title: 'Choose the homes', do: 'Give every topping a go to x y block at the top of its script. Drag each topping back to its corner first to get the numbers.' },
      { title: 'Cream on the dough', do: 'The cream waits half a second, glides to the middle, then grows so it covers the dough.', code: 'glide 1 secs to x: -8 y: 4\nset size to 220 %' },
      { title: 'Reset the size too', do: 'Click the flag twice. The cream starts big the second time. Put its size back to 105 in the reset.' },
      { title: 'Strawberry, orange, banana', do: 'Each topping waits for its call, then glides to its own place on the pizza. Work out each wait from the chef lines.' },
      { title: 'Top layer', do: 'Send each topping to the front just before it glides, so the newest one lies on top.', code: 'go to [front] layer' },
      { title: 'Test the order', do: 'Click the flag five times, also in the middle of a run. The pizza must come out the same every time.' }
    ],
    hints: ['The strawberry order is spoken at second 2, so a wait of 2.5 seconds feels natural.', 'If the cream hides the fruit, look at which sprite went to the front layer last.', 'A reset has to undo everything the script changes. Which two things does the cream change?'],
    play: [['is', 's("Cream").x === -185 && s("Banana").y === -115', 'all toppings start at home'], ['wait', 1.7], ['is', 's("Cream").x === -8 && Math.round(s("Cream").size) === 220 && s("Strawberry").x === 195', 'cream lands first'], ['wait', 2], ['is', 's("Strawberry").x === -45 && s("Orange").x === 195', 'strawberry second'], ['wait', 2], ['is', 's("Orange").x === 40 && s("Banana").x === 195', 'orange third'], ['wait', 2.2], ['is', 's("Banana").layer > s("Orange").layer && s("Orange").layer > s("Strawberry").layer && s("Strawberry").layer > s("Cream").layer', 'layers follow the recipe'], ['wait', 0.4], ['shot'], ['flag'], ['is', 'Math.round(s("Cream").size) === 105 && s("Cream").x === -185 && s("Orange").x === 195', 'reset clears the table'], ['wait', 3], ['flag'], ['is', 's("Cream").x === -185 && Math.round(s("Cream").size) === 105', 'reset works in the middle of a run']]
  },
  questions: [
    { l: 1, q: 'What is a sequence?', a: ['Steps in a fixed order', 'A sprite with many costumes', 'A block that repeats', 'A mistake in the code'], why: 'Sequence means the order of the steps.' },
    { l: 1, q: 'Where should a reset be in a script?', a: ['Right under the hat block', 'At the very bottom', 'In a different sprite', 'Between two say blocks'], why: 'The sprite must be back at the start before anything else happens.' },
    { l: 1, q: 'Which block jumps to an exact place, wherever the sprite is now?', a: ['go to x: y:', 'move 10 steps', 'turn right 15 degrees', 'say Hello'], why: 'go to names the place. move only counts from where the sprite stands.' },
    { l: 1, q: 'Which block puts a sprite on top of all the others?', a: ['go to front layer', 'show', 'move 100 steps', 'next costume'], why: 'The front layer is drawn last, so it covers the other sprites.' },
    { l: 2, q: 'At which x does the sprite end?', code: 'when green flag clicked\nmove 80 steps\ngo to x: 10 y: 0\nmove 30 steps', prove: ["Math.round(s('Cat').x)"], a: ['40', '120', '110', '10'], why: 'go to x: 10 forgets the first move. Then 10 + 30 = 40.' },
    { l: 2, q: 'What does the sprite say last?', code: 'when green flag clicked\nsay [Two]\nwait 1 seconds\nsay [Three]\nwait 1 seconds\nsay [One]', prove: ["s('Cat').saying"], a: ['One', 'Two', 'Three', 'Nothing'], why: 'The code does not care about counting. The last say in the stack is One.' },
    { l: 2, q: 'You click the flag twice. How are the two runs different?', code: 'when green flag clicked\ngo to x: 0 y: 0\nmove 60 steps', a: ['They are the same', 'The second ends 60 steps farther', 'The second does nothing', 'The second goes backward'], why: 'The reset brings the sprite to 0 each time, so it always ends at 60.' },
    { l: 2, q: 'When does the sound start?', code: 'when green flag clicked\nglide 2 secs to x: 100 y: 0\nstart sound [Pop]', a: ['When the glide is finished', 'When the glide begins', 'Halfway through the glide', 'It never starts'], why: 'The glide holds the script for 2 seconds. Only then does the next block run.' },
    { l: 2, q: 'A cookie glides onto a plate but ends up behind it. What do you add before the glide?', a: ['go to front layer', 'a longer glide time', 'a second plate', 'a turn block'], why: 'Moving does not change the layer. The front layer block does.' },
    { l: 3, q: 'The sprite points right. Where does it end?', code: 'when green flag clicked\ngo to x: 0 y: 0\npoint in direction 90\nturn left 90 degrees\nmove 50 steps', prove: ["'x ' + Math.round(s('Cat').x) + ', y ' + Math.round(s('Cat').y)"], a: ['x 0, y 50', 'x 50, y 0', 'x 0, y -50', 'x 50, y 50'], why: 'It turns first, so it faces up. Then the 50 steps go up.' },
    { l: 3, q: 'Nothing seems to move when the flag is clicked. Why?', code: 'when green flag clicked\nglide 0 secs to x: 100 y: 0\ngo to x: -100 y: 0', a: ['The last block jumps home at once', 'The glide has the wrong x number', 'A glide never works after a flag', 'The sprite is in the back layer'], why: 'The trip takes no time and the reset at the end undoes it. The reset belongs on top.' },
    { l: 3, q: 'Which change makes the sprite wear the hat before it speaks?', code: 'when green flag clicked\nsay [Do you like my hat?] for 2 seconds\nswitch costume to [hat on]', a: ['Move the costume block above say', 'Make the say block 1 second long', 'Add a second say block at the end', 'Put a wait between the two blocks'], why: 'The order is wrong. No amount of waiting changes which block comes first.' },
    { l: 3, q: 'Bread, butter and jam each glide for 1 second, one after the other, with no breaks. How long does the jam wait at the start?', a: ['2 seconds', '1 second', '3 seconds', '0 seconds'], why: 'Bread flies from 0 to 1, butter from 1 to 2, so jam starts at 2.' },
    { l: 3, q: 'A script sets the size to 200 at the end. What must the reset at the top do?', a: ['Set the size back to the first size', 'Set the size to 200 a second time', 'Wait until the sprite is small again', 'Nothing, because the flag resets sizes'], why: 'The green flag does not undo changes. The reset has to put back everything the script changes.' }
  ]
}
