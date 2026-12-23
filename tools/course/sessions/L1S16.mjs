export default {
  id: 'L1S16', title: 'Smooth gliding', concept: 'Glide, seconds and speed',
  goals: ['I can glide a sprite to any point in a chosen time.', 'I can explain how distance and seconds make a glide fast or slow.', 'I can make a journey that repeats without a jump.'],
  hook: 'Move your finger from one side of the table to the other in one second. Now take five seconds for the same way. The way did not change. What did?',
  explain: [
    "**go to** jumps to a point at once. **glide** travels there in a straight line and takes the number of seconds you choose.",
    "The seconds decide the speed. The same distance in fewer seconds is faster. To keep one speed, a way that is twice as long needs twice the seconds.",
    "A glide **holds its script**. Nothing below it runs until the sprite has arrived. Other scripts and other sprites go on.",
    "In a **forever** loop, the last glide must end where the first one begins. Then the journey goes round and round with no jump."
  ],
  why: 'Elevators, sliding doors, clouds and menu cards all glide. A glide tells our eyes where a thing came from and where it went.',
  blocks: ['glide () secs to x: () y: ()', 'go to x: () y: ()', 'forever', 'wait () seconds', 'point in direction ()', 'glide () secs to [random position]'],
  examples: [
    { title: 'Jump or glide', code: 'when green flag clicked\ngo to x: -200 y: 0\nwait 1 seconds\nglide 2 secs to x: 200 y: 0', note: 'The first move is a jump. The second takes 2 seconds and you can follow it.' },
    { title: 'Same speed, two ways', code: 'when green flag clicked\ngo to x: 0 y: 0\nglide 1 secs to x: 80 y: 0\nglide 2 secs to x: -80 y: 0', note: 'The way back is 160 steps, twice as long, so it gets twice the time.' },
    { title: 'A swing for ever', code: 'when green flag clicked\ngo to x: -60 y: 0\nforever\n  glide 1 secs to x: 60 y: 0\n  glide 1 secs to x: -60 y: 0\nend', note: 'The second glide brings it back to the start of the first.' }
  ],
  vocab: ['Glide: to move smoothly to a point.', 'Speed: how far something goes in one second.', 'Round trip: a journey that ends where it began.', 'Distance: how long the way is.'],
  teach: ['Slide a toy along a ruler: 20 centimeters in 2 seconds, then in 4 seconds. Talk about the speed.', 'Build one glide and change only the seconds: 0.5, 2, 6. Let the child name something that moves like that.', 'Add a sound below a glide. Ask when it will play, then listen.', 'Build a loop with two glides that does not close. Find the jump and fix it.'],
  watch: ['The sprite crawls on one leg and races on the next. The seconds are the same but the distances are not.', 'There is a jump in the loop. The last glide does not end at the first point.', 'A costume loop below a glide seems slow. The glide holds the script, so give the costumes their own script.'],
  ask: ['What does the number in the glide block mean? How many seconds the trip takes.', 'How do you make a glide faster without changing the points? Use fewer seconds.', 'When does the block below a glide run? When the sprite has arrived.'],
  support: 'Mark two points with small sprites. The child glides between them and changes only the seconds.',
  stretch: 'Let a leaf fall from the top to the ground in five glides that swing from side to side and get slower.',
  homework: 'Time an elevator, a sliding door or a drawer. How many seconds does it take, and how far does it go?',
  easy: {
    title: 'Submarine Trip', story: 'The submarine is parked just above the picture. A diver slips out, visits four places on the sea floor and must be back at the hatch before the air runs low.', how: 'Click the green flag and follow the diver.',
    backdrops: ['Underwater 2'],
    sprites: [
      { name: 'Octopus', x: 55, y: 35, size: 55, code: `
when green flag clicked
forever
  next costume
  wait 0.6 seconds
end` },
      { name: 'Pearl', from: 'Crystal', x: 185, y: -120, size: 150, sounds: ['Coin'], code: `
when green flag clicked
show
wait 7.5 seconds
hide` },
      { name: 'Diver', from: 'Diver2', x: -170, y: 135, size: 75, rot: 'left-right', sounds: ['Splash', 'Coin'], code: `
when green flag clicked
go to x: -170 y: 135
point in direction 90
start sound [Splash]
glide 3 secs to x: -120 y: -110
say [Hello, sand.] for 1 seconds
glide 2 secs to x: -65 y: 0
glide 1.5 secs to x: 150 y: -110
start sound [Coin]
say [A crystal!] for 1 seconds
point in direction -90
glide 4 secs to x: -170 y: 135
say [Back in time.] for 2 seconds` }
    ],
    steps: [
      { title: 'At the hatch', do: 'Start at the top left, looking right, with a splash.' },
      { title: 'Down to the sand', do: 'Glide to the sea floor in 3 seconds. Try 1 and 6 seconds too, and choose what looks like water.', code: 'glide 3 secs to x: -120 y: -110' },
      { title: 'Visit the octopus', do: 'Glide to a point next to it, not on top of it.' },
      { title: 'Pick up the crystal', do: 'Glide on to the crystal. On the crystal, add up the seconds of the trip so it hides when the diver takes it.' },
      { title: 'Go home', do: 'Turn around and glide back to the first point. This is the longest way, so it needs the most seconds.' }
    ],
    play: [['wait', 1.3], ['is', 's("Diver").y < 90 && s("Diver").y > -90', 'glides, no jump'], ['wait', 2], ['is', 's("Diver").x === -120 && s("Diver").y === -110', 'point 1 after 3 seconds'], ['wait', 2.6], ['shot'], ['wait', 0.6], ['is', 's("Pearl").visible && s("Diver").x > -65', 'on the way to the crystal'], ['wait', 1.8], ['is', 's("Diver").x === 150 && !s("Pearl").visible', 'takes the crystal'], ['wait', 5], ['is', 's("Diver").x === -170 && s("Diver").y === 135 && s("Diver").dir === -90', 'back at the hatch']]
  },
  tough: {
    title: 'Cable Cars', story: 'Two buckets hang above the snow and pass each other all day. Chick and Gobo each live on their own side of the valley. In the middle they swap buckets, so both get a ride and still come home.', how: 'Click the green flag and watch two full rounds. No rider may ever float without a bucket.',
    backdrops: ['Slopes'],
    sprites: [
      { name: 'Top Cable', from: 'Line', x: 0, y: 124, size: 100 },
      { name: 'Low Cable', from: 'Line', x: 0, y: -6, size: 100 },
      { name: 'Chick', x: -180, y: 100, size: 75, sounds: ['Chirp'], code: `
when green flag clicked
go to x: -180 y: 100
forever
  glide 3 secs to x: 0 y: 100
  glide 1 secs to x: 0 y: -30
  glide 3 secs to x: -180 y: -30
  wait 1 seconds
  glide 3 secs to x: 0 y: -30
  glide 1 secs to x: 0 y: 100
  glide 3 secs to x: -180 y: 100
  wait 1 seconds
end` },
      { name: 'Gobo', x: 180, y: -30, size: 55, code: `
when green flag clicked
go to x: 180 y: -30
forever
  glide 3 secs to x: 0 y: -30
  glide 1 secs to x: 0 y: 100
  glide 3 secs to x: 180 y: 100
  wait 1 seconds
  glide 3 secs to x: 0 y: 100
  glide 1 secs to x: 0 y: -30
  glide 3 secs to x: 180 y: -30
  wait 1 seconds
end` },
      { name: 'Top Bucket', from: 'Takeout', x: -180, y: 65, size: 90, costumes: ['takeout-a'], sounds: ['Small Cowbell'], code: `
when green flag clicked
go to x: -180 y: 65
forever
  glide 3 secs to x: 0 y: 65
  wait 1 seconds
  glide 3 secs to x: 180 y: 65
  wait 1 seconds
  glide 3 secs to x: 0 y: 65
  wait 1 seconds
  glide 3 secs to x: -180 y: 65
  wait 1 seconds
end` },
      { name: 'Low Bucket', from: 'Takeout', x: 180, y: -65, size: 90, costumes: ['takeout-a'], sounds: ['Small Cowbell'], code: `
when green flag clicked
go to x: 180 y: -65
forever
  glide 3 secs to x: 0 y: -65
  start sound [Small Cowbell]
  wait 1 seconds
  glide 3 secs to x: -180 y: -65
  wait 1 seconds
  glide 3 secs to x: 0 y: -65
  start sound [Small Cowbell]
  wait 1 seconds
  glide 3 secs to x: 180 y: -65
  wait 1 seconds
end` }
    ],
    steps: [
      { title: 'Plan one trip', do: 'Draw a time line: 3 seconds to the middle, 1 second stop, 3 seconds to the other side, 1 second stop. That is 8 seconds for one way.' },
      { title: 'The top bucket', do: 'Build the trip to the right and the trip back, all inside forever. It must end where it began.', code: 'glide 3 secs to x: 0 y: 65\nwait 1 seconds\nglide 3 secs to x: 180 y: 65\nwait 1 seconds' },
      { title: 'The low bucket', do: 'It starts on the other side and does everything the opposite way, with the same seconds. Ring a bell at each stop in the middle.' },
      { title: 'A passenger', do: 'Chick rides in the top bucket. Give Chick the same glides, a little higher than the bucket so its head looks out.' },
      { title: 'The swap', do: 'While the buckets stop for 1 second, the riders glide for 1 second to the other bucket.' },
      { title: 'Think before you code', do: 'After the swap Chick sits in the low bucket. Which way does that one go now? So where does Chick get off?' },
      { title: 'The second passenger', do: 'Give Gobo the same plan from the right side. Watch 32 seconds and check that both are always in a bucket.' }
    ],
    hints: ['Every script needs the same seconds in the same order. Write them side by side: 3, 1, 3, 1, 3, 1, 3, 1.', 'A rider leaves the bucket on the way? The x or the seconds of that glide differ from the bucket.', 'Chick never reaches the right side. The bucket it swaps into is on its way to the left.'],
    play: [['is', 's("Chick").x < -150 && s("Gobo").x > 150', 'each rider starts at home'], ['wait', 1.3], ['is', 'Math.abs(s("Chick").x - s("Top Bucket").x) < 1 && Math.abs(s("Gobo").x - s("Low Bucket").x) < 1', 'riders stay in their buckets'], ['shot'], ['wait', 1.8], ['is', 's("Top Bucket").x === 0 && s("Low Bucket").x === 0', 'both buckets meet in the middle'], ['wait', 2.5], ['is', 'Math.abs(s("Chick").x - s("Low Bucket").x) < 1 && s("Chick").y === -30 && s("Chick").x < 0 && Math.abs(s("Gobo").x - s("Top Bucket").x) < 1 && s("Gobo").y === 100', 'they have swapped'], ['wait', 1.8], ['is', 's("Chick").x === -180 && s("Low Bucket").x === -180 && s("Top Bucket").x === 180', 'home on the other bucket'], ['wait', 24], ['is', 'Math.abs(s("Chick").x - s(s("Chick").y > 35 ? "Top Bucket" : "Low Bucket").x) < 8 && Math.abs(s("Gobo").x - s(s("Gobo").y > 35 ? "Top Bucket" : "Low Bucket").x) < 8', 'still together after two rounds'], ['flag'], ['is', 's("Chick").x < -150 && s("Top Bucket").x < -150 && s("Low Bucket").x > 150', 'starts again at home']]
  },
  questions: [
    { l: 1, q: 'What is the difference between go to and glide?', a: ['go to jumps, glide takes time', 'go to is slow, glide is fast', 'glide changes the costume', 'There is no difference'], why: 'glide travels to the point. go to is there at once.' },
    { l: 1, q: 'What does the 4 mean in glide 4 secs to x: 100 y: 0?', a: ['The trip takes 4 seconds', 'The sprite glides 4 steps', 'The glide runs 4 times', 'The sprite waits, then jumps'], why: 'The first number is the time in seconds.' },
    { l: 1, q: 'Which way does a sprite take when it glides?', a: ['A straight line', 'A half circle', 'Along the edge', 'A new way each time'], why: 'It goes straight from where it is to the point you name.' },
    { l: 1, q: 'When does the block under a glide run?', a: ['When the glide is over', 'When the glide begins', 'In the middle of the glide', 'It never runs'], why: 'The glide holds the script until the sprite arrives.' },
    { l: 2, q: 'Where is the sprite 1 second after the start?', code: 'when green flag clicked\ngo to x: 0 y: 0\nglide 2 secs to x: 100 y: 0', a: ['At about x 50', 'At x 100', 'At x 0', 'At about x 2'], why: 'After half of the time it has gone half of the way.' },
    { l: 2, q: 'Which glide is the fastest? All start at x 0, y 0.', a: ['glide 1 secs to x: 200 y: 0', 'glide 4 secs to x: 200 y: 0', 'glide 1 secs to x: 50 y: 0', 'glide 2 secs to x: 200 y: 0'], why: '200 steps in only one second is the most steps for each second.' },
    { l: 2, q: 'How long does this trip take?', code: 'when green flag clicked\ngo to x: 0 y: 0\nglide 1.5 secs to x: 0 y: 100\nwait 1 seconds\nglide 0.5 secs to x: 0 y: 0', a: ['3 seconds', '2 seconds', '1.5 seconds', '4 seconds'], why: '1.5 + 1 + 0.5 = 3. go to takes no time.' },
    { l: 2, q: 'What happens at the end of each round?', code: 'when green flag clicked\nforever\n  go to x: -100 y: 0\n  glide 2 secs to x: 100 y: 0\nend', a: ['It jumps back to the left', 'It glides back to the left', 'It stops on the right side', 'It turns and goes up'], why: 'go to is a jump. Add a glide back if you want a smooth return.' },
    { l: 2, q: 'What is the y of the sprite after 3 seconds?', code: 'when green flag clicked\ngo to x: 0 y: 80\nglide 2 secs to x: 0 y: -80\nwait 5 seconds\nglide 1 secs to x: 0 y: 0', prove: ["s('Cat').y", 3], a: ['-80', '80', '0', '-40'], why: 'The first glide ends at second 2. Then the sprite waits at -80.' },
    { l: 3, q: 'An ant glides 90 steps in 3 seconds. Which time keeps the same speed for 210 steps?', a: ['7 seconds', '3 seconds', '5 seconds', '21 seconds'], why: '90 / 3 = 30 steps each second, and 210 / 30 = 7.' },
    { l: 3, q: 'The glowworm should fly round a triangle for ever without a jump. Which glide is missing at the end?', code: 'when green flag clicked\ngo to x: 0 y: 100\nforever\n  glide 1 secs to x: 80 y: 0\n  glide 1 secs to x: -80 y: 0\nend', a: ['glide 1 secs to x: 0 y: 100', 'glide 1 secs to x: 80 y: 0', 'glide 1 secs to x: 0 y: 0', 'glide 0 secs to x: -80 y: 0'], why: 'Without it the third side of the triangle is never flown. The round must close at the top.' },
    { l: 3, q: 'A dragonfly glides and flaps its wings, but the wings stand still during the flight. Why?', code: 'when green flag clicked\nforever\n  glide 3 secs to x: 100 y: 0\n  next costume\n  glide 3 secs to x: -100 y: 0\nend', a: ['The glide holds up next costume', 'Gliding sprites have one costume', 'The glide needs more seconds', 'The forever loop is in the wrong sprite'], why: 'next costume runs only between two glides. Put the flapping into a second script.' },
    { l: 3, q: 'Two boats start together from opposite banks, 300 steps apart, and glide toward each other. Boat A needs 6 seconds and boat B also 6 seconds for the whole way. When do they meet?', a: ['After 3 seconds', 'After 6 seconds', 'After 2 seconds', 'They never meet'], why: 'Both are equally fast, so they meet in the middle after half of the time.' },
    { l: 3, q: 'What does the sprite say?', code: 'when green flag clicked\ngo to x: 0 y: 0\nglide 1 secs to x: 40 y: 0\nchange x by 10\nglide 1 secs to x: 40 y: 30\nsay ((x position) + (y position))', prove: ["s('Cat').saying"], a: ['70', '80', '40', '50'], why: 'The last glide goes to exactly 40, 30, so the extra 10 is gone: 40 + 30 = 70.' }
  ]
}
