export default {
  id: 'L1S7', title: 'Your first loop', concept: 'Repeat a set number of times',
  goals: ['I can replace copied blocks with a repeat.', 'I can tell which blocks belong inside the loop and which outside.', 'I can put one repeat inside another and count the result.'],
  hook: 'Clap your hands eight times. I only told you once. You did not need eight orders, and neither does Scratch.',
  explain: [
    "**repeat 10** runs the blocks inside its mouth ten times, then goes on with the block below. The blocks inside are the **loop body**.",
    "Loops replace copies. Four times the same three blocks become one **repeat 4** with three blocks inside. To change something, you change it once.",
    "Put things that happen **every time** inside the loop. Put things that happen **once**, such as a reset or a goodbye, outside.",
    "A repeat can sit inside another repeat. The inner loop runs completely each time the outer loop goes around: **repeat 3** around **repeat 4** makes 3 times 4 = 12 runs of the inner body."
  ],
  why: 'Music, dancing, knitting and machines are full of repeats. Loops let you write a long show with a handful of blocks.',
  blocks: ['repeat ()', 'move () steps', 'turn () degrees', 'next costume', 'wait () seconds', 'wait until <>'],
  examples: [
    { title: 'Copies become a loop', code: 'when green flag clicked\nrepeat 4\n  move 20 steps\n  wait 0.2 seconds\nend', note: 'Two blocks run 4 times each. Without the loop you would need 8 blocks.' },
    { title: 'Inside or outside', code: 'when green flag clicked\nrepeat 3\n  start sound [Pop]\n  wait 0.5 seconds\nend\nsay [Done!] for 1 seconds', note: 'Three pops, but Done only once.' },
    { title: 'A loop in a loop', code: 'when green flag clicked\nrepeat 2\n  repeat 5\n    move 10 steps\n    wait 0.1 seconds\n  end\n  start sound [Meow]\nend', note: '10 moves in total, and a meow after every 5.' }
  ],
  vocab: ['Loop: blocks that run again and again.', 'Loop body: the blocks inside the mouth of the loop.', 'Nested loop: a loop inside another loop.', 'Pattern: something that comes back in the same way.'],
  teach: ['Clap a pattern: clap, clap, stamp, and do it three times. Ask the child to write it with a repeat.', 'Show a script with twelve copied blocks. Let the child circle the part that comes back, then rebuild it with one repeat.', 'Move one block from inside to outside the loop and compare. Do it with a sound, because the ear counts well.', 'Act out nested loops: the outer person counts rounds, the inner person claps four times in every round.'],
  watch: ['The goodbye line comes back in every round, because it sits inside the loop. Drag it below.', 'The whole loop is over in a blink. Without a wait inside, we cannot follow the steps.', 'In a nested loop the counts are added in place of multiplied. Count the claps of one round, then of all rounds.'],
  ask: ['When does Scratch leave a repeat 10? After the tenth run of the body.', 'repeat 3 with repeat 6 inside: how often does the inside run? 18 times.', 'Where does a reset go? Above the loop, because it happens once.'],
  support: 'Use repeat 2 first. The child can point to every block as it runs and count both rounds aloud.',
  stretch: 'Make a flower whose number of petals you can change in one place. What must the turn be for 5, 8 and 9 petals?',
  homework: 'Find three repeats in your home, such as stairs or tiles. Write each one as repeat, a number and an action.',
  easy: {
    title: 'Star Flower', story: 'A star lives in the middle of a flower. It flies out along every ray, comes home, turns a little and flies again until the whole flower is drawn in the air.', how: 'Click the green flag and count the petals.',
    backdrops: ['Rays'],
    sprites: [
      { name: 'Star', x: 0, y: 0, size: 130, sounds: ['Pluck', 'Win'], code: `
when green flag clicked
go to x: 0 y: 0
point in direction 90
repeat 12
  move 120 steps
  start sound [Pluck]
  wait 0.15 seconds
  move -120 steps
  turn right 30 degrees
  wait 0.05 seconds
end
start sound [Win]
say [12 petals!] for 2 seconds` },
      { name: 'Heart', x: 0, y: 0, size: 45, code: `
when green flag clicked
switch costume to [heart red]
repeat 12
  next costume
  wait 0.2 seconds
end` }
    ],
    steps: [
      { title: 'One petal', do: 'Send the star out 120 steps, wait a moment, and bring it back with a minus number.', code: 'move 120 steps\nwait 0.15 seconds\nmove -120 steps' },
      { title: 'Turn for the next one', do: 'A full turn is 360 degrees. Share it between 12 petals to find the turn.' },
      { title: 'Wrap it in a loop', do: 'Put the petal and the turn in a repeat 12. The reset stays above the loop.' },
      { title: 'Say it once', do: 'After the loop, play a sound and say how many petals there are. If it speaks 12 times, the block is inside.' },
      { title: 'A beating heart', do: 'Give the heart its own repeat that flips its two costumes while the star flies.' }
    ],
    play: [['is', 's("Star").y === 0', 'starts on the first petal'], ['wait', 0.6], ['is', 's("Star").dir !== 90', 'turns between petals'], ['wait', 0.2], ['shot'], ['wait', 4.5], ['is', 'Math.abs(s("Star").x) < 0.1 && Math.abs(s("Star").y) < 0.1 && Math.round(s("Star").dir) === 90', 'one full round'], ['is', 'played().filter((n) => n === "Pluck").length === 12', 'twelve petals'], ['is', 'played().filter((n) => n === "Win").length === 1', 'the end comes once']]
  },
  tough: {
    title: 'Drummer Parade', story: 'Three drummers march down Main Street. Giga takes long steps, Pico takes middle steps and Jaime takes tiny ones. After every 8 steps comes a drum beat. They need different numbers of rounds, and yet they stop in one straight line.', how: 'Click the green flag. Listen for the beats and watch the finish.',
    backdrops: ['Colorful City'],
    sprites: [
      { name: 'Giga', from: 'Giga Walking', x: -200, y: -52, size: 60, sounds: ['Low Tom', 'Tada'], code: `
when green flag clicked
go to x: -200 y: -52
switch costume to [Giga walk1]
repeat 4
  repeat 8
    next costume
    move 10 steps
    wait 0.1 seconds
  end
  start sound [Low Tom]
end
say [4 rounds!] for 1 seconds
wait until <([x position] of [Jaime]) > 119>
start sound [Tada]
say [Boom!] for 2 seconds` },
      { name: 'Pico', from: 'Pico Walking', x: -200, y: -72, size: 60, sounds: ['High Tom'], code: `
when green flag clicked
go to x: -200 y: -72
switch costume to [Pico walk1]
repeat 5
  repeat 8
    next costume
    move 8 steps
    wait 0.1 seconds
  end
  start sound [High Tom]
end
say [5 rounds!] for 1 seconds
wait until <([x position] of [Jaime]) > 119>
say [Ratta!] for 2 seconds` },
      { name: 'Jaime', x: -200, y: -100, size: 60, costumes: ['jaime walking-a', 'jaime walking-b', 'jaime walking-c', 'jaime walking-d', 'jaime walking-e'], sounds: ['Snare Drum'], code: `
when green flag clicked
go to x: -200 y: -100
switch costume to [jaime walking-a]
repeat 8
  repeat 8
    next costume
    move 5 steps
    wait 0.1 seconds
  end
  start sound [Snare Drum]
end
say [Tching!] for 2 seconds` }
    ],
    steps: [
      { title: 'Line them up', do: 'All three start at x -200, one above the other. Choose y numbers so nobody hides behind a friend.' },
      { title: 'Eight steps', do: 'Build the inner loop for Giga: next costume, move 10, short wait, 8 times.', code: 'repeat 8\n  next costume\n  move 10 steps\n  wait 0.1 seconds\nend' },
      { title: 'Then a drum beat', do: 'Put that loop inside a second repeat and add a drum sound after the inner loop. One beat comes after every 8 steps.' },
      { title: 'Do the math', do: 'The finish is at x 120, which is 320 steps away. Giga walks 8 times 10 steps in one round. How many rounds does Giga need?' },
      { title: 'Pico and Jaime', do: 'Pico moves 8 steps at a time and Jaime 5. Work out the rounds for each one so both also walk 320 steps.' },
      { title: 'Wait for the last one', do: 'Giga and Pico arrive early. Let them wait until the x position of Jaime is more than 119.', code: 'wait until <([x position] of [Jaime]) > 119>' },
      { title: 'One big finish', do: 'When all three stand in line, they shout together. Check that each shout comes only once.' }
    ],
    hints: ['Steps in one round = 8 times the move number. Divide 320 by that to get the rounds.', 'If the drum plays at every step, the sound is inside the inner loop.', 'Somebody stops too early or too late? Multiply outer, inner and move. It must give 320.'],
    play: [['is', 's("Giga").x < -150 && s("Jaime").x < -150', 'start on the left'], ['wait', 2.4], ['is', 's("Giga").x > s("Pico").x && s("Pico").x > s("Jaime").x', 'long steps are ahead'], ['wait', 1.4], ['shot'], ['wait', 3.6], ['is', 's("Giga").x === 120 && s("Pico").x <= 120 && s("Jaime").x < 120', 'Giga arrives and waits'], ['wait', 5], ['is', 's("Giga").x === 120 && s("Pico").x === 120 && s("Jaime").x === 120', 'end in one line'], ['is', '["Low Tom", "High Tom", "Snare Drum"].map((n) => played().filter((x) => x === n).length).join() === "4,5,8"', 'one beat for each round'], ['wait', 3], ['is', 'played().filter((n) => n === "Tada").length === 1', 'one finish'], ['flag'], ['is', 's("Giga").x < -150 && s("Pico").x < -150 && s("Jaime").x < -150', 'a new parade starts on the left']]
  },
  questions: [
    { l: 1, q: 'What does repeat 10 do?', a: ['Runs the blocks inside 10 times', 'Waits for 10 seconds', 'Moves the sprite 10 steps', 'Makes 10 new sprites'], why: 'The number is how many times the body runs.' },
    { l: 1, q: 'What are the blocks inside the mouth of a loop called?', a: ['The loop body', 'The hat block', 'The stage', 'The costume list'], why: 'The body is the part that comes back.' },
    { l: 1, q: 'What happens after the last round of a repeat?', a: ['The block below the loop runs', 'The loop starts again', 'The project closes', 'The sprite goes to x 0'], why: 'A repeat has an end, so the script goes on.' },
    { l: 1, q: 'What is a nested loop?', a: ['A loop inside a loop', 'A loop with no blocks', 'A loop that never ends', 'Two loops side by side'], why: 'Nested means one sits inside the other.' },
    { l: 2, q: 'The sprite starts at x 0. Where does it end?', code: 'when green flag clicked\nrepeat 6\n  move 15 steps\nend', prove: ["Math.round(s('Cat').x)"], a: ['90', '15', '21', '60'], why: '6 times 15 = 90.' },
    { l: 2, q: 'How many sounds do you hear?', code: 'when green flag clicked\nstart sound [Meow]\nrepeat 3\n  start sound [Meow]\n  wait 1 seconds\nend\nstart sound [Meow]', prove: ['played().length'], a: ['5', '3', '9', '4'], why: 'One before, three inside and one after: 1 + 3 + 1 = 5.' },
    { l: 2, q: 'Which loop does the same as these blocks?', code: 'move 10 steps\nturn right 60 degrees\nmove 10 steps\nturn right 60 degrees\nmove 10 steps\nturn right 60 degrees', a: ['repeat 3 with one move and one turn', 'repeat 6 with one move and one turn', 'repeat 3 with only the move', 'repeat 2 with three moves'], why: 'The pair move and turn comes three times.' },
    { l: 2, q: 'The bell should ring 5 times, then the owl says Midnight once. Where does the say block go?', a: ['Below the repeat', 'Inside the repeat, first', 'Inside the repeat, last', 'Into the number box'], why: 'Things that happen once stay outside the loop.' },
    { l: 2, q: 'About how long does this loop take?', code: 'when green flag clicked\nrepeat 4\n  next costume\n  wait 2 seconds\nend', a: ['8 seconds', '2 seconds', '4 seconds', '6 seconds'], why: 'Each of the 4 rounds waits 2 seconds: 4 times 2 = 8.' },
    { l: 3, q: 'How far does the sprite walk?', code: 'when green flag clicked\nrepeat 3\n  repeat 5\n    move 4 steps\n  end\n  move 10 steps\nend', prove: ["Math.round(s('Cat').x) + ' steps'"], a: ['90 steps', '60 steps', '70 steps', '42 steps'], why: 'One outer round is 5 times 4 + 10 = 30. Three rounds make 90.' },
    { l: 3, q: 'You want a flower with 9 petals that closes exactly. Which turn goes in the loop?', code: 'repeat 9\n  move 60 steps\n  move -60 steps\n  turn right 45 degrees\nend', a: ['40 degrees', '45 degrees', '9 degrees', '90 degrees'], why: '360 / 9 = 40. With 45 the last petal would land on the first.' },
    { l: 3, q: 'What is at the end of this script?', code: 'when green flag clicked\nrepeat 4\n  go to x: 0 y: 0\n  move 25 steps\nend\nsay (x position)', prove: ["s('Cat').saying"], a: ['25', '100', '0', '4'], why: 'The reset is inside the loop, so every round starts again at 0.' },
    { l: 3, q: 'An ant must walk 200 steps. It walks 4 steps, 10 times, then rests. How many rounds with a rest does it need?', a: ['5', '20', '50', '10'], why: 'One round is 4 times 10 = 40 steps, and 200 / 40 = 5.' },
    { l: 3, q: 'A drum should sound once after every 4 steps. What is wrong here?', code: 'repeat 3\n  repeat 4\n    move 10 steps\n    start sound [Low Tom]\n    wait 0.2 seconds\n  end\nend', a: ['The sound must go below the inner loop', 'The sound must go above both loops', 'The inner number must be 3', 'The outer number must be 4'], why: 'Inside the inner loop it plays 12 times. Below it, but in the outer loop, it plays 3 times.' }
  ]
}
