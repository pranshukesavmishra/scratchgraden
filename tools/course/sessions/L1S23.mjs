export default {
  id: 'L1S23', title: 'If ... then', concept: 'Code that runs only when a condition is true',
  goals: ['I can say what a condition is and tell if it is true or false.', 'I can put blocks inside if so that they run only sometimes.', 'I can put if inside a loop so that the question is asked again and again.'],
  hook: 'If it is raining, take an umbrella. Your brain checks the weather first and only then decides. Today your sprites learn to check before they act.',
  explain: [
    "**if then** has a pointed gap for a **condition**. A condition is a question that is true or false, such as **mouse down?** or **x position > 200**. If it is true, the blocks inside run. If it is false, Scratch skips them and goes on below.",
    "The question is asked at the moment the script reaches it. A script that has only one if checks once and is done. Put the if inside **forever**, and the sprite keeps checking for as long as the project runs.",
    "The sign **>** means greater than and **<** means less than. **x position > 200** is true at 201 but false at 200. On the stage, x tells you how far right a sprite is and y tells you how high it is, so conditions can draw invisible lines.",
    "You can put several ifs in one loop, one under the other. Each one is checked on its own. If two of them set the same thing, the lower one wins, because it runs last."
  ],
  why: 'Without if, a sprite does the same thing every time. With if, it can react: turn at a wall, wake up at a click or change when it goes too deep.',
  blocks: ['if <> then', 'forever', '() > ()', '() < ()', 'mouse down?', 'x position', 'y position'],
  examples: [
    { title: 'Grow while you press', code: 'when green flag clicked\nforever\n  set size to 50 %\n  if <mouse down?> then\n    set size to 90 %\n  end\nend', note: 'The first set is the normal look. The if only changes it when the mouse button is down.' },
    { title: 'An invisible wall', code: 'when green flag clicked\nset x to -200\nforever\n  change x by 4\n  if <(x position) > 150> then\n    set x to -200\n  end\nend', note: 'Past x 150 the sprite jumps back to the left side.' },
    { title: 'Cold at the top', code: 'when green flag clicked\nforever\n  say []\n  if <(y position) > 100> then\n    say [Brr, it is cold up here.]\n  end\nend', note: 'Drag the sprite up and down to test the line at y 100.' }
  ],
  vocab: ['Condition: a question with a true or false answer.', 'If then: a block that runs what is inside it only when the condition is true.', 'Greater than (>): the left number is bigger than the right one.', 'Less than (<): the left number is smaller than the right one.'],
  teach: ['Play a standing game: if you wear socks, touch your nose. Children who do not wear socks do nothing. That is the skipped part.', 'Click the lone condition x position > 0 on the stage while you drag the sprite left and right. Read true and false aloud.', 'Build an if without forever and drag the sprite past the line. Ask why nothing happens, then wrap it in forever.', 'Put two ifs in one loop that both set the color. Let the child guess which one wins and then swap them.'],
  watch: ['The if stands under the flag without a loop, so it is checked only once, at the start.', 'The signs < and > get mixed up. The wide open side faces the bigger number.', 'The color changes and never changes back, because nothing sets it to normal again. Put the normal look first in the loop.'],
  ask: ['What happens to the blocks inside if when the condition is false? They are skipped.', 'Is x position > 100 true when x is exactly 100? No, 100 is not greater than 100.', 'Why put if in a forever loop? So it is checked again and again.'],
  support: 'Tape a line across the stage area on the screen and call it the turn line. The child only fills in the number in x position > ().',
  stretch: 'Give the fish a sleepy corner: only if it is deep and also far to the left does it think Zzz. Put one if inside another.',
  homework: 'Write three if sentences about your day, such as: if my bag is open, I close it. Circle the condition in each one.',
  easy: {
    title: 'Magic Door', story: 'A unicorn lives behind the magic door. The door is only see-through while you hold down the mouse button.', how: 'Hold the mouse button down to open the door. Let go to close it.',
    backdrops: ['Theater'],
    sprites: [
      { name: 'Unicorn', from: 'Unicorn 2', x: 0, y: -15, size: 100, code: `
when green flag clicked
forever
  if <mouse down?> then
    turn left 10 degrees
    wait 0.2 seconds
    turn right 10 degrees
    wait 0.2 seconds
  end
end` },
      { name: 'Door', from: 'Button3', x: -3, y: -12, size: 285, costume: 'button3-b', give: 'when green flag clicked\nset [ghost] effect to 0', code: `
when green flag clicked
forever
  set [ghost] effect to 0
  if <mouse down?> then
    set [ghost] effect to 90
  end
end` },
      { name: 'Wizard Girl', x: -175, y: -100, size: 80, code: `
when green flag clicked
forever
  set y to -100
  if <mouse down?> then
    set y to -85
  end
end` }
    ],
    steps: [
      { title: 'Close the door', do: 'On the door, build a forever loop that sets the ghost effect to 0. This is the normal look.' },
      { title: 'Ask the question', do: 'Under it, still in the loop, add an if with mouse down? as the condition. Inside, set the ghost effect to 90.', code: 'if <mouse down?> then\n  set [ghost] effect to 90\nend' },
      { title: 'Test both ways', do: 'Hold the button, then let go. The door must close by itself. If it stays open, look for the block that sets 0.' },
      { title: 'Wake the unicorn', do: 'Let the unicorn rock left and right only while the button is down.' },
      { title: 'Lift the wizard', do: 'The wizard girl floats 15 higher while the magic works. Use the same pattern: normal place first, then the if.' }
    ],
    play: [['is', 's("Door").ghost === 0', 'closed at first'], ['mouse', 0, 0, true], ['wait', 0.35], ['shot'], ['is', 's("Door").ghost === 90 && s("Wizard Girl").y === -85', 'opens while the button is down'], ['release'], ['wait', 0.2], ['is', 's("Door").ghost === 0 && s("Wizard Girl").y === -100', 'closes again'], ['mouse', 50, 50, true], ['wait', 0.2], ['is', 's("Door").ghost === 90', 'opens a second time']]
  },
  tough: {
    title: 'Smart Fish', story: 'Finn the fish swims by itself and looks for a hidden present. It turns at the walls, glows in deep water and gets slow and sleepy near the top. You only steer it up and down, and its thoughts tell you when you are warm.', how: 'Up and down arrows steer. Hold the mouse button to puff up the pufferfish. Find the hidden present to win.',
    backdrops: ['Underwater 1', 'Underwater 2'],
    sprites: [
      { name: 'Jelly', from: 'Jellyfish', x: 60, y: -60, size: 40, code: `
when green flag clicked
go to x: 60 y: -60
forever
  change y by 1
  if <(y position) > 130> then
    next costume
    set y to -130
  end
end` },
      { name: 'Puffer', from: 'Pufferfish', x: -90, y: 60, size: 35, rot: 'left-right', code: `
when green flag clicked
go to x: -90 y: 60
point in direction 90
forever
  move 1 steps
  set size to 35 %
  if <mouse down?> then
    set size to 75 %
  end
  if <(x position) > 0> then
    point in direction -90
  end
  if <(x position) < -170> then
    point in direction 90
  end
end` },
      { name: 'Present', from: 'Gift', x: 185, y: -140, size: 70, visible: false, sounds: ['Tada'], code: `
when green flag clicked
hide

when backdrop switches to [Underwater 2]
go to x: 185 y: -140
show
start sound [Tada]
say [You found me!]` },
      { name: 'Finn', from: 'Fish', x: -190, y: 40, size: 55, costume: 'fish-b', rot: 'left-right', sounds: ['Bite'], code: `
when green flag clicked
switch backdrop to [Underwater 1]
go to x: -190 y: 40
point in direction 90
forever
  move 4 steps
  if <(x position) > 200> then
    point in direction -90
  end
  if <(x position) < -200> then
    point in direction 90
  end
  set [color] effect to 0
  if <(y position) < -60> then
    set [color] effect to 120
  end
  if <(y position) > 90> then
    wait 0.15 seconds
  end
  if <(y position) > 140> then
    set y to 140
  end
  if <(y position) < -140> then
    set y to -140
  end
end

when green flag clicked
forever
  think [Cold...]
  if <(y position) < -60> then
    think [Warm!]
    if <(x position) > 60> then
      think [Hot! Go deeper!]
    end
  end
  if <(y position) > 90> then
    think [So sleepy...]
  end
  if <(y position) < -120> then
    if <(x position) > 160> then
      think []
      switch backdrop to [Underwater 2]
      stop [this script]
    end
  end
  wait 0.1 seconds
end

when [up arrow] key pressed
change y by 20

when [down arrow] key pressed
change y by -20` }
    ],
    steps: [
      { title: 'Swim and turn', do: 'Finn moves 4 steps in a forever loop. Two ifs check x and turn the fish at 200 and at -200.', code: 'if <(x position) > 200> then\n  point in direction -90\nend' },
      { title: 'Steer', do: 'The up and down arrow keys change y by 20. Two more ifs keep the fish between y 140 and y -140.' },
      { title: 'Glow in the deep', do: 'In the loop, set the color effect to 0 first. Then change it only when y is less than -60.' },
      { title: 'Slow down near the top', do: 'Above y 90, add a short wait inside the if. The wait slows the whole loop, so the fish moves less often.' },
      { title: 'Think out loud', do: 'In a second script, let Finn think Cold, Warm or Hot. Put one if inside another to ask about y and then x.' },
      { title: 'Find the present', do: 'When Finn is below y -120 and past x 160, switch the backdrop. The present shows itself when that backdrop appears.', code: 'if <(y position) < -120> then\n  if <(x position) > 160> then\n    switch backdrop to [Underwater 2]\n  end\nend' },
      { title: 'Fill the sea', do: 'Give the jellyfish an if that sends it back down, and let the pufferfish grow while the mouse button is held.' }
    ],
    hints: ['Fish stuck at the wall and shaking? Point in a fixed direction, 90 or -90. Turning 180 can flip it back and forth.', 'If the glow never stops, check that color effect 0 comes above the if and inside the loop.', 'Two ifs, one inside the other, mean that both answers must be yes.'],
    play: [['is', 's("Finn").x < -150 && backdrop() === "Underwater 1" && !s("Present").visible', 'starts on the left, present hidden'], ['wait', 5], ['is', 's("Finn").dir === -90 && s("Finn").x < 200', 'turned at the right wall'], ['wait', 5], ['is', 'Math.abs(s("Finn").x) < 210', 'stays in the sea'], ['put', 'Finn', 0, 130], ['wait', 1], ['is', 'Math.abs(s("Finn").x) < 60 && s("Finn").saying === "So sleepy..."', 'slow near the top'], ['put', 'Finn', 100, -80], ['wait', 0.2], ['mouse', 0, 100, true], ['wait', 0.2], ['is', 's("Finn").saying.startsWith("Hot")', 'clue works'], ['is', 's("Puffer").size > 70', 'puffer grows'], ['shot'], ['release'], ['wait', 0.2], ['is', 's("Puffer").size < 40', 'puffer shrinks'], ['put', 'Finn', -100, 40], ['down', 'down arrow'], ['wait', 0.1], ['up', 'down arrow'], ['is', 's("Finn").y === 20', 'steers down'], ['put', 'Finn', 198, -139], ['wait', 0.4], ['is', 'backdrop() === "Underwater 2" && s("Present").visible', 'finds the present'], ['flag'], ['is', 'backdrop() === "Underwater 1" && !s("Present").visible && s("Finn").x < -150', 'plays again']]
  },
  questions: [
    { l: 1, q: 'What does Scratch do with the blocks inside if when the condition is false?', a: ['It skips them', 'It runs them slowly', 'It runs them once', 'It deletes them'], why: 'False means skip, and the script goes on below the if.' },
    { l: 1, q: 'Which of these is a condition?', a: ['mouse down?', 'move 10 steps', 'next costume', 'wait 1 seconds'], why: 'It is a question with a true or false answer.' },
    { l: 1, q: 'What does the sign > mean?', a: ['Is greater than', 'Is less than', 'Is the same as', 'Points to the right'], why: '8 > 5 is true, because 8 is greater than 5.' },
    { l: 1, q: 'Which loop makes a sprite check its condition for the whole game?', a: ['forever', 'repeat 10', 'repeat 2', 'wait 1 seconds'], why: 'forever has no end, so the checking never stops.' },
    { l: 2, q: 'What is x at the end?', code: 'when green flag clicked\nset x to 50\nif <(x position) > 50> then\n  set x to 0\nend\nchange x by 10', prove: ['s("Cat").x'], a: ['60', '10', '50', '0'], why: '50 is not greater than 50, so the inside is skipped. Then 50 plus 10 is 60.' },
    { l: 2, q: 'What is y at the end?', code: 'when green flag clicked\nset y to -80\nif <(y position) < 0> then\n  change y by 100\nend\nif <(y position) < 0> then\n  change y by 100\nend', prove: ['s("Cat").y'], a: ['20', '120', '-80', '100'], why: 'The first if makes y 20. Now y is not below 0, so the second if is skipped.' },
    { l: 2, q: 'You click the flag and hold the mouse button one second later. What happens?', code: 'when green flag clicked\nif <mouse down?> then\n  say [Hello]\nend', a: ['Nothing, the check is already over', 'The cat says Hello at once', 'The cat says Hello when you let go', 'The cat says Hello again and again'], why: 'Without a loop, the question is asked only once, right after the flag.' },
    { l: 2, q: 'When does the sprite look red?', code: 'forever\n  switch costume to [blue]\n  if <(y position) > 0> then\n    switch costume to [red]\n  end\nend', a: ['While it is in the top half', 'While it is in the bottom half', 'All the time', 'Only once, at the start'], why: 'y above 0 is the top half of the stage.' },
    { l: 2, q: 'Which condition is true when a sprite is near the left side of the stage?', a: ['x position < -200', 'x position > 200', 'y position < -200', 'x position > -200'], why: 'Left means a small x, and -210 is less than -200.' },
    { l: 3, q: 'What is x at the end?', code: 'when green flag clicked\nset x to 0\nrepeat 10\n  change x by 20\n  if <(x position) > 70> then\n    set x to 0\n  end\nend', prove: ['s("Cat").x'], a: ['40', '200', '0', '60'], why: 'x goes 20, 40, 60, then 80 becomes 0. That takes 4 rounds. After 8 rounds it is 0 again, and two more make 40.' },
    { l: 3, q: 'The sprite should be big only in the deep part. It stays big for ever. What is missing?', code: 'forever\n  if <(y position) < -50> then\n    set size to 150 %\n  end\nend', a: ['A block that sets the size back to normal', 'A second forever loop around the first', 'A wait at the end of the script', 'A bigger number in set size'], why: 'Nothing ever makes it small again. Set size to 100 at the top of the loop.' },
    { l: 3, q: 'What color effect does a sprite have at y 120?', code: 'forever\n  set [color] effect to 0\n  if <(y position) > 0> then\n    set [color] effect to 50\n  end\n  if <(y position) > 100> then\n    set [color] effect to 100\n  end\nend', a: ['100', '50', '150', '0'], why: 'Both conditions are true. The second one runs last and sets 100.' },
    { l: 3, q: 'For which place does the sprite say Found?', code: 'if <(x position) > 100> then\n  if <(y position) < 0> then\n    say [Found]\n  end\nend', a: ['x 150, y -40', 'x 150, y 40', 'x 50, y -40', 'x 100, y -10'], why: 'x must be greater than 100 and y less than 0. x 100 is not greater than 100.' },
    { l: 3, q: 'How many times does the size change?', code: 'when green flag clicked\nset size to 100 %\nset x to 0\nrepeat 6\n  change x by 30\n  if <(x position) > 100> then\n    change size by 10\n  end\nend', prove: ['Math.round((s("Cat").size - 100) / 10)'], a: ['3', '6', '4', '1'], why: 'x is 30, 60, 90, 120, 150 and 180. Three of these are greater than 100.' }
  ]
}
