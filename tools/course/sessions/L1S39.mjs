export default {
  id: 'L1S39', title: 'Finding bugs', concept: 'Four common bugs, and how to test and trace',
  goals: ['I can name four kinds of bugs: order, missing reset, missing loop and wrong value.', 'I can trace a script line by line and find the place where it goes wrong.', 'I can test a project in a way that makes bugs show up.'],
  hook: 'A recipe says: bake the cake, then crack the eggs. Every step is fine, but the cake is not. Something in the plan is wrong. Such a mistake in code is called a bug.',
  explain: [
    "Most bugs belong to one of four families. **Order**: the right blocks in the wrong place. **Missing reset**: the project starts with leftovers. **Missing loop**: something is checked only once. **Wrong value**: a number, a sign or a name is off.",
    "A bug is found by **testing** and not by looking at the code for a long time. Play twice in a row, press keys in the wrong moment, stay in one place and go to every edge. Good testers try to break things.",
    "To **trace** means to be the computer. Go through the script line by line, write down every value and compare it with what you wanted. The first line where they differ is the place to look.",
    "Fix **one thing at a time** and test again. If you change five blocks at once, you will never know which one helped, and you may have added a new bug."
  ],
  why: 'Every coder makes bugs, also the best ones. The difference is that good coders have a plan for finding them.',
  blocks: ['go to x: () y: ()', 'set () to ()', 'forever', 'if <> then', 'wait until <>', 'go to [front] layer', 'clear graphic effects'],
  examples: [
    { title: 'Order: hello comes too late', code: 'when green flag clicked\nhide\nsay [Hello!] for 2 seconds\nshow', note: 'The sprite speaks while it is hidden, so nobody sees it. show has to come first.' },
    { title: 'Missing reset: it keeps growing', code: 'when green flag clicked\nrepeat 10\n  change size by 5\nend', note: 'Each start adds 50 more. Put set size to 100 at the top.' },
    { title: 'Wrong value: it does not come home', code: 'when [space] key pressed\nrepeat 10\n  change x by 8\nend\nrepeat 9\n  change x by -8\nend', note: '10 steps out and 9 back leave a gap of 8 on each press.' }
  ],
  vocab: ['Bug: a mistake in a program.', 'Test: to try a program on purpose to find mistakes.', 'Trace: to follow the code line by line and write down the values.', 'Fix: a change that removes a bug.'],
  teach: ['Build a short script with one bug before class. Let the child describe what should happen and what does happen, before anyone looks at the blocks.', 'Give the four bug families a sign each. For every bug found today, put a mark under the right sign.', 'Trace the jump with a finger. Write y on paper after each block and compare the start with the end.', 'Swap seats: the child tests your game and tries to break it. Praise every bug that is found.'],
  watch: ['Children change many blocks at once. Ask which single change they want to test first.', 'The project is tested only once. Many reset bugs show up only at the second start.', 'A bug is fixed in one sprite, but the copy in another sprite still has it.'],
  ask: ['Which bugs show up only when you play twice? Missing resets.', 'What does it mean to trace? To follow the script line by line and note the values.', 'Why fix only one thing at a time? So you know which change helped.'],
  support: 'Give the child a check list with four questions: right order? reset? loop? right numbers? They go through it from top to bottom.',
  stretch: 'Hide one new bug in your finished game and write a clue for it. Let a friend find it.',
  homework: 'Write the steps for brushing your teeth and hide one bug in them. Ask someone at home to find it and to say which family it belongs to.',
  easy: {
    title: 'Fix the Frog', story: 'Freddy the frog had three bugs. He jumped from the wrong place, he did not land where he started, and his splash came too early. Build him again without them.', how: 'Press space to jump. Freddy must always land on the ground and never leave the stage.',
    backdrops: ['Woods And Bench'],
    sprites: [
      { name: 'Freddy', from: 'Frog 2', x: -180, y: -100, size: 70, costume: 'Frog 2-a', rot: 'left-right', sounds: ['Croak', 'Squish Pop'], give: 'when this sprite clicked\nstart sound [Croak]', code: `
when green flag clicked
go to x: -180 y: -100
switch costume to [Frog 2-a]
clear graphic effects
say [Press space!] for 1 seconds

when [space] key pressed
switch costume to [Frog 2-c]
repeat 8
  change x by 5
  change y by 12
end
repeat 8
  change x by 5
  change y by -12
end
switch costume to [Frog 2-a]
start sound [Squish Pop]
if <(x position) > 180> then
  go to x: -180 y: -100
end` }
    ],
    steps: [
      { title: 'Bug 1: missing reset', do: 'The old Freddy started where he had stopped. Under the flag, set his place, his costume and his effects.', code: 'go to x: -180 y: -100\nswitch costume to [Frog 2-a]\nclear graphic effects' },
      { title: 'Bug 2: wrong value', do: 'The old Freddy went up 8 times 12 and down 8 times 10, so he ended in the air. Use the same numbers for up and down.', code: 'repeat 8\n  change x by 5\n  change y by 12\nend' },
      { title: 'Bug 3: wrong order', do: 'The splash must come after the landing. Put the sound below the second loop.' },
      { title: 'Watch the edge', do: 'After the jump, check if x is greater than 180. If so, Freddy goes back to the start.' },
      { title: 'Test like a pro', do: 'Jump 12 times and write down y after each landing. Click the flag in the middle of a jump. Is y -100 again?' }
    ],
    play: [['is', 's("Freddy").x === -180 && s("Freddy").y === -100', 'starts at home'], ['wait', 1], ['key', 'space', 0.1], ['wait', 0.1], ['shot'], ['is', 's("Freddy").y > -60 && !played().includes("Squish Pop")', 'no splash in the air'], ['wait', 0.8], ['is', 's("Freddy").x === -100 && s("Freddy").y === -100 && played().includes("Squish Pop")', 'lands on the same height'], ['key', 'space'], ['wait', 0.8], ['key', 'space'], ['wait', 0.8], ['key', 'space'], ['wait', 0.8], ['is', 's("Freddy").x === 140 && s("Freddy").y === -100', 'still exact after four jumps'], ['key', 'space'], ['wait', 0.8], ['is', 's("Freddy").x === -180', 'goes home at the edge']]
  },
  tough: {
    title: 'Broken Arcade', story: 'The old arcade game Hippo Snack was full of bugs, and nobody wanted to play it. You are the repair team. Build it again so that none of the listed bugs can come back.', how: 'Hold up and down to fly. Eat 10 donuts and avoid the bats. You have 3 hearts.',
    backdrops: ['Savanna', 'Party', 'Stars'], vars: { snacks: 0, hearts: 3, speed: 4 }, show: ['snacks', 'hearts'],
    sprites: [
      { name: 'Tree', from: 'Tree1', x: 110, y: -70, size: 100, code: `
when green flag clicked
go to [back] layer
show

when backdrop switches to [Party]
hide

when backdrop switches to [Stars]
hide` },
      { name: 'Hippo', from: 'Hippo1', x: -150, y: 0, size: 60, sounds: ['Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Savanna]
set [snacks] to 0
set [hearts] to 3
set [speed] to 4
clear graphic effects
set size to 60 %
go to x: -150 y: 0
say []
show
forever
  if <key [up arrow] pressed?> then
    change y by 6
  end
  if <key [down arrow] pressed?> then
    change y by -6
  end
  if <(y position) > 140> then
    set y to 140
  end
  if <(y position) < -130> then
    set y to -130
  end
end

when green flag clicked
forever
  next costume
  wait 0.15 seconds
end

when green flag clicked
wait 0.1 seconds
wait until <(snacks) = 10>
stop [other scripts in sprite]
switch backdrop to [Party]
start sound [Win]
go to x: 0 y: -40
set size to 110 %
say [Ten donuts and not one bug!]

when green flag clicked
wait 0.1 seconds
wait until <(hearts) = 0>
stop [other scripts in sprite]
switch backdrop to [Stars]
start sound [Lose]
say [No hearts left. Click the flag.]` },
      { name: 'Donut', x: 220, y: 60, size: 45, sounds: ['Chomp'], code: `
when green flag clicked
show
forever
  go to x: 225 y: (pick random -120 to 130)
  repeat until <(x position) < -215>
    change x by (0 - (speed))
    if <touching [Hippo] ?> then
      start sound [Chomp]
      change [snacks] by 1
      change [speed] by 0.4
      set x to -220
    end
  end
end

when backdrop switches to [Party]
stop [other scripts in sprite]
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
hide` },
      { name: 'Bat', x: 225, y: -60, size: 55, sounds: ['Bonk'], code: `
when green flag clicked
hide
wait 2 seconds
forever
  go to x: 225 y: (pick random -120 to 130)
  show
  repeat until <(x position) < -210>
    change x by (-1 - (speed))
    if <touching [Hippo] ?> then
      start sound [Bonk]
      change [hearts] by -1
      hide
      wait 1 seconds
      set x to -215
    end
  end
  hide
  wait (pick random 0.5 to 2.0) seconds
end

when green flag clicked
forever
  next costume
  wait 0.1 seconds
end

when backdrop switches to [Party]
stop [other scripts in sprite]
hide

when backdrop switches to [Stars]
stop [other scripts in sprite]
hide` },
      { name: 'Cloud', x: 0, y: 130, size: 90, code: `
when green flag clicked
go to x: 0 y: 130
go to [front] layer
set [ghost] effect to 20
show
forever
  change x by -1
  if <(x position) < -200> then
    set x to 200
  end
end

when backdrop switches to [Party]
hide

when backdrop switches to [Stars]
hide` }
    ],
    steps: [
      { title: 'Bug: leftovers from the last game', do: 'The old game started with old points and full speed. Reset snacks, hearts, speed, place, size, effects and backdrop at the flag.' },
      { title: 'Bug: the hippo flies away', do: 'Move with up and down and add two ifs that hold y between -130 and 140.', code: 'if <(y position) > 140> then\n  set y to 140\nend' },
      { title: 'Bug: one donut gives 20 points', do: 'The donut counts itself and leaves at once by setting x to -220. This also ends its loop.', code: 'if <touching [Hippo] ?> then\n  change [snacks] by 1\n  set x to -220\nend' },
      { title: 'Bug: one bat takes all hearts', do: 'After a hit the bat hides and waits. A hidden bat cannot touch anyone.' },
      { title: 'Bug: sprites behind the scenery', do: 'Send the tree to the back layer and the cloud to the front layer, so the hippo flies between them.' },
      { title: 'Bug: both endings at once', do: 'Win and lose each wait for their own number. The first one stops the other scripts of the hippo.' },
      { title: 'Try to break it', do: 'Play twice in a row, stay at the top edge, sit still in front of a bat and click the flag in the middle of a game. Write down what you find.' }
    ],
    hints: ['Test the second game as well as the first. Reset bugs hide there.', 'If a donut counts more than once, it still touches the hippo. Move it away in the same if.', 'You do not have to wait for 10 donuts to test the end. Set snacks to 9 by hand.'],
    play: [['is', 'v("snacks") === 0 && v("hearts") === 3 && v("speed") === 4', 'clean start'], ['is', 's("Tree").layer < s("Hippo").layer && s("Cloud").layer > s("Hippo").layer', 'layers are right'], ['key', 'up arrow', 2], ['is', 's("Hippo").y === 140', 'stops at the top'], ['key', 'down arrow', 3], ['is', 's("Hippo").y === -130', 'stops at the bottom'], ['put', 'Hippo', -150, 40], ['put', 'Bat', 60, 110], ['put', 'Donut', 0, 30], ['shot'], ['put', 'Bat', 200, -120], ['set', 'snacks', 0], ['put', 'Donut', -140, 40], ['wait', 0.3], ['is', 'v("snacks") === 1', 'one donut, one point'], ['wait', 4], ['put', 'Hippo', -150, 140], ['set', 'hearts', 3], ['wait', 3], ['put', 'Bat', -130, 130], ['wait', 0.8], ['is', 'v("hearts") >= 2', 'one bat, one heart at most'], ['set', 'snacks', 10], ['wait', 0.2], ['is', 'backdrop() === "Party" && !s("Bat").visible && !s("Donut").visible', 'wins with ten'], ['flag'], ['is', 'v("snacks") === 0 && v("speed") === 4 && Math.round(s("Hippo").size) === 60 && backdrop() === "Savanna"', 'second game is as clean as the first'], ['wait', 0.3], ['set', 'hearts', 0], ['wait', 0.2], ['is', 'backdrop() === "Stars" && s("Hippo").saying.startsWith("No hearts")', 'loses without hearts'], ['set', 'snacks', 10], ['wait', 0.3], ['is', 'backdrop() === "Stars"', 'only one ending']]
  },
  questions: [
    { l: 1, q: 'What is a bug?', a: ['A mistake in a program', 'A very small sprite', 'A block for insects', 'A finished project'], why: 'Something in the code does not do what you wanted.' },
    { l: 1, q: 'What does tracing mean?', a: ['Following the code line by line', 'Drawing around a sprite', 'Copying code from a friend', 'Deleting the whole script'], why: 'You play the computer and note what each line does.' },
    { l: 1, q: 'When does a missing reset show up?', a: ['When you start the project again', 'When you add a new sprite', 'When you turn the sound off', 'When you rename a costume'], why: 'The second game begins with leftovers of the first one.' },
    { l: 1, q: 'How many things should you change before you test again?', a: ['One', 'Five', 'As many as you can', 'None'], why: 'Then you know exactly which change helped.' },
    { l: 2, q: 'Which kind of bug is this? The dog should bark when it meets the cat.', code: 'when green flag clicked\nif <touching [Cat] ?> then\n  start sound [Bark]\nend', a: ['Missing loop', 'Missing reset', 'Wrong value', 'Wrong costume'], why: 'The question is asked only once, at the start.' },
    { l: 2, q: 'Which kind of bug is this? The balloon should grow from small to big at each start.', code: 'when green flag clicked\nrepeat 20\n  change size by 5\n  wait 0.05 seconds\nend', a: ['Missing reset', 'Missing loop', 'Wrong order', 'Wrong sound'], why: 'At the second start it is already big. set size is missing at the top.' },
    { l: 2, q: 'Freddy presses space three times. How far is he from his first height?', code: 'when [space] key pressed\nrepeat 5\n  change y by 10\nend\nrepeat 5\n  change y by -8\nend', prove: ['s("Cat").y + " steps too high"', 0.5, [['space', 0.6], ['space', 0.6], ['space', 0.6]]], a: ['30 steps too high', '10 steps too high', '0 steps too high', '2 steps too high'], why: 'Each jump goes up 50 and down 40, so 10 are left. Three jumps make 30.' },
    { l: 2, q: 'The score should be shown at the end, but it says 0. What is wrong?', code: 'when green flag clicked\nset [score] to 0\nsay (join [Result: ] (score))\nrepeat 10\n  change [score] by 1\nend', a: ['The say block is in the wrong place', 'The score is never set to 0', 'The loop has the wrong number', 'join cannot show a number'], why: 'The result is said before the counting begins. This is an order bug.' },
    { l: 2, q: 'Which test finds a hippo that can leave the stage?', a: ['Hold the up arrow for five seconds', 'Click the flag two times quickly', 'Catch a single donut and stop', 'Look at the costumes of the hippo'], why: 'Go to the limits on purpose. That is where such bugs live.' },
    { l: 3, q: 'It should count to 5 and say 5. What does it really say?', code: 'when green flag clicked\nset [n] to 1\nrepeat 5\n  change [n] by 1\nend\nsay (n)', prove: ['s("Cat").saying'], a: ['6', '5', '1', '4'], why: 'It starts at 1 and adds 1 five times. Start at 0 to get 5.' },
    { l: 3, q: 'At every start the cat is a bit more see-through. Which line fixes it for sure?', code: 'when green flag clicked\nrepeat 5\n  change [ghost] effect by 10\nend', a: ['clear graphic effects at the top', 'change ghost effect by -10 at the end', 'show at the top of the script', 'a wait of 1 second at the end'], why: 'A clean start does not depend on what happened before. Taking away 10 would leave 40.' },
    { l: 3, q: 'What is x at the end, and what was planned? The sprite should walk out and come home to 0.', code: 'when green flag clicked\nset x to 0\nrepeat 4\n  change x by 25\nend\nrepeat 5\n  change x by -20\n  change x by 5\nend', prove: ['s("Cat").x'], a: ['25', '0', '-25', '100'], why: 'Out it goes 100. Each round back is only 15, so 75 are taken away and 25 are left.' },
    { l: 3, q: 'A hit should cost one heart, but it costs all. You add a wait of 1 second after the change. Is the bug gone?', code: 'forever\n  if <touching [Bat] ?> then\n    change [hearts] by -1\n    wait 1 seconds\n  end\nend', a: ['Only if the touch ends within a second', 'Yes, a wait always fixes such a bug', 'No, now it costs two hearts each time', 'No, the hearts will never change again'], why: 'If the bat still touches after one second, the next heart is lost. wait until not touching is safer.' },
    { l: 3, q: 'The game works alone, but fails when a friend plays. What should you do first?', a: ['Watch what the friend does and repeat it', 'Rebuild the whole project from scratch', 'Tell the friend to play it your way', 'Change all the numbers a little bit'], why: 'A bug that you can repeat is half solved. Then you can trace it.' }
  ]
}
