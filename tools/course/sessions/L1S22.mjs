export default {
  id: 'L1S22', title: 'Timing and waits', concept: 'Waits that make a rhythm, and seconds that add up',
  goals: ['I can put a wait inside a loop to make a steady rhythm.', 'I can use decimals such as 0.5 and 0.1 to go faster than one second.', 'I can add up waits to know when something will happen.'],
  hook: 'Clap once every second. Now clap twice every second. You did not clap harder, you only made the gap smaller. A wait block is that gap.',
  explain: [
    "**wait** holds one script still while all the other scripts carry on. Inside a loop it is the gap between two beats: a big wait makes a slow beat, a small wait makes a fast one.",
    "Waits can be **decimals**. Half a second is 0.5 and a tenth of a second is 0.1. To find how long a loop takes, multiply: 10 rounds with a wait of 0.5 take about 5 seconds.",
    "**glide** also uses up time, but it moves while the clock runs. So glide 2 seconds and then wait 3 seconds means five seconds go by. **start sound** and **change** use almost no time at all.",
    "A wait can end a tiny bit late, because Scratch checks it when it redraws the screen. A hundred small waits may drift, and one long wait does not. When two sprites must agree, give each one its own long wait."
  ],
  why: 'Traffic lights, music, cartoons and rocket launches all run on exact gaps. Get the gap right and the scene feels real.',
  blocks: ['wait () seconds', 'repeat ()', 'forever', 'glide () secs to x: () y: ()', 'start sound ()', 'stop [other scripts in sprite]'],
  examples: [
    { title: 'A steady clock', code: 'when green flag clicked\nforever\n  start sound [Wood Tap]\n  turn right 6 degrees\n  wait 1 seconds\nend', note: 'One tick and one small turn each second, like the hand of a clock.' },
    { title: 'Same time, two speeds', code: 'when green flag clicked\nrepeat 4\n  next costume\n  wait 0.5 seconds\nend\nrepeat 20\n  next costume\n  wait 0.1 seconds\nend', note: 'Both loops last about 2 seconds, but the second one looks much faster.' },
    { title: 'Short, short, long', code: 'when green flag clicked\nforever\n  start sound [Pop]\n  wait 0.25 seconds\n  start sound [Pop]\n  wait 0.25 seconds\n  start sound [Pop]\n  wait 0.5 seconds\nend', note: 'The three waits add up to 1 second, so the pattern comes back once a second.' }
  ],
  vocab: ['Rhythm: a pattern of beats and gaps that repeats.', 'Decimal: a number with a point, such as 0.5, for parts of a whole.', 'Drift: small delays that add up until two scripts no longer match.'],
  teach: ['Clap a beat and let the child choose the wait: 1, 0.5 or 0.25. Check it by running the script while you clap.', 'Draw a time line from 0 to 10 seconds on paper. Mark when each traffic lamp is on before anyone touches the blocks.', 'Take the wait out of a blinking loop. Ask why the blinking disappears, then put it back.', 'Run glide 2 seconds next to wait 2 seconds on two sprites. Talk about which one uses time and also moves.'],
  watch: ['The wait is under the loop instead of inside it, so the loop finishes in a flash. Check that the mouth of the loop holds the wait.', 'Children think a bigger wait is faster. Ask them to clap the gap.', 'Two sprites start together and slip apart. Add up the seconds of each script and compare the totals.'],
  ask: ['How long is repeat 6 with a wait of 0.5? About 3 seconds.', 'What happens to other scripts during a wait? They keep running.', 'How do you make a blink twice as fast? Cut the wait in half.'],
  support: 'Hand out a time line with the red and green parts already drawn. The child only reads off the numbers and types them into the waits.',
  stretch: 'Add a walking person who may only cross while the bus has a red light. Work out the waits on paper first.',
  homework: 'Time a real traffic light, or the kettle at home, with a clock. Then build a sprite that uses the same number of seconds.',
  easy: {
    title: 'Traffic Light', story: 'The bus driver trusts your traffic light. Red lasts 4 seconds, green lasts 5 and yellow lasts 2, over and over.', how: 'Click the green flag and watch. The bus may only drive on green.',
    backdrops: ['Colorful City'],
    sprites: [
      { name: 'Box', from: 'Button3', x: 160, y: 60, size: 230, dir: 0, costume: 'button3-a' },
      { name: 'Red', from: 'Stop', x: 160, y: 122, size: 105, give: 'when green flag clicked\nset [ghost] effect to 80', code: `
when green flag clicked
forever
  set [ghost] effect to 0
  wait 4 seconds
  set [ghost] effect to 80
  wait 7 seconds
end` },
      { name: 'Yellow', from: 'Ball', x: 160, y: 60, size: 115, costume: 'ball-a', code: `
when green flag clicked
forever
  set [ghost] effect to 80
  wait 9 seconds
  set [ghost] effect to 0
  wait 2 seconds
end` },
      { name: 'Green', from: 'Ball', x: 160, y: -2, size: 115, costume: 'ball-d', code: `
when green flag clicked
forever
  set [ghost] effect to 80
  wait 4 seconds
  set [ghost] effect to 0
  wait 5 seconds
  set [ghost] effect to 80
  wait 2 seconds
end` },
      { name: 'Bus', from: 'City Bus', x: -140, y: -115, size: 70, code: `
when green flag clicked
forever
  go to x: -140 y: -115
  show
  wait 4 seconds
  start sound [car vroom]
  glide 4 secs to x: 230 y: -115
  hide
  wait 3 seconds
end` }
    ],
    steps: [
      { title: 'Add up the round', do: 'Red 4, green 5 and yellow 2 make 11 seconds. Every script on this stage must also add up to 11.' },
      { title: 'Light the red lamp', do: 'Ghost effect 0 is on and 80 is off. Red is on for 4 seconds and off for the other 7.', code: 'forever\n  set [ghost] effect to 0\n  wait 4 seconds\n  set [ghost] effect to 80\n  wait 7 seconds\nend' },
      { title: 'Light the green lamp', do: 'Green is off for 4 seconds, on for 5, then off for 2.' },
      { title: 'Light the yellow lamp', do: 'Yellow sleeps through red and green, which is 9 seconds, and shines for 2.' },
      { title: 'Drive on green', do: 'The bus waits 4 seconds, glides for 4 and hides for 3. Check that this also makes 11.' }
    ],
    play: [['wait', 1], ['shot'], ['is', 's("Red").ghost === 0 && s("Green").ghost === 80 && s("Yellow").ghost === 80', 'red first'], ['is', 's("Bus").x === -140', 'bus waits on red'], ['wait', 4.5], ['is', 's("Green").ghost === 0 && s("Red").ghost === 80', 'then green'], ['is', 's("Bus").x > -100', 'bus drives on green'], ['wait', 4.2], ['is', 's("Yellow").ghost === 0 && s("Green").ghost === 80 && !s("Bus").visible', 'then yellow, bus gone'], ['wait', 2.5], ['is', 's("Red").ghost === 0 && s("Yellow").ghost === 80 && s("Bus").x === -140 && s("Bus").visible', 'the round starts again']]
  },
  tough: {
    title: 'Launch Countdown', story: 'You are mission control. Count from 10 to 0, light the last five lamps one each second, shake the engine harder and harder, and lift off exactly at zero.', how: 'Press space to start the countdown. Press A to abort. Click the flag to bring the rocket back.',
    backdrops: ['Space', 'Stars'],
    sprites: [
      { name: 'Smoke', from: 'Cloud', x: 60, y: -145, size: 90, visible: false, code: `
when green flag clicked
hide
set [ghost] effect to 100
set size to 60 %

when [space] key pressed
wait 7 seconds
show
repeat 30
  change [ghost] effect by -2
  change size by 3
  wait 0.1 seconds
end

when backdrop switches to [Stars]
hide

when [a] key pressed
stop [other scripts in sprite]
hide` },
      { name: 'Rocket', from: 'Rocketship', x: 60, y: -50, size: 85, costume: 'rocketship-e', sounds: ['Space Noise', 'Low Whoosh', 'Machine'], code: `
when green flag clicked
switch backdrop to [Space]
switch costume to [rocketship-e]
go to x: 60 y: -50
set size to 85 %

when [space] key pressed
wait 4 seconds
repeat 5
  change x by 2
  wait 0.2 seconds
  change x by -2
  wait 0.2 seconds
end
repeat 10
  change x by 4
  wait 0.1 seconds
  change x by -4
  wait 0.1 seconds
end
forever
  change x by 6
  wait 0.05 seconds
  change x by -6
  wait 0.05 seconds
end

when [space] key pressed
wait 7 seconds
start sound [Machine]
wait 3 seconds
stop [other scripts in sprite]
switch costume to [rocketship-a]
start sound [Low Whoosh]
glide 2 secs to x: 60 y: 250
switch backdrop to [Stars]
set size to 40 %
go to x: -200 y: -120
glide 4 secs to x: 150 y: 90

when [a] key pressed
stop [other scripts in sprite]
go to x: 60 y: -50` },
      { name: 'Captain', from: 'Kiran', x: -165, y: -85, size: 65, sounds: ['Computer Beep', 'Triumph', 'Lose'], code: `
when green flag clicked
switch costume to [kiran-a]
say [Press space to launch.]

when [space] key pressed
switch costume to [kiran-b]
say [10] for 1 seconds
say [9] for 1 seconds
say [8] for 1 seconds
say [7] for 1 seconds
say [6] for 1 seconds
start sound [Computer Beep]
say [5] for 1 seconds
start sound [Computer Beep]
say [4] for 1 seconds
start sound [Computer Beep]
say [3] for 1 seconds
start sound [Computer Beep]
say [2] for 1 seconds
start sound [Computer Beep]
say [1] for 1 seconds
say [Lift off!]

when backdrop switches to [Stars]
switch costume to [kiran-d]
start sound [Triumph]
say [We are in space!]

when [a] key pressed
stop [other scripts in sprite]
switch costume to [kiran-c]
start sound [Lose]
say [Launch stopped. Click the flag.]` },
      ...[5, 6, 7, 8, 9].map((t, i) => ({ name: 'Lamp ' + (i + 1), from: 'Ball', x: -90 + i * 30, y: 150, size: 55, costume: 'ball-d', code: `
when green flag clicked
switch costume to [ball-d]
set [ghost] effect to 75

when [space] key pressed
set [ghost] effect to 75
wait ${t} seconds
switch costume to [ball-a]
set [ghost] effect to 0

when [a] key pressed
stop [other scripts in sprite]
set [ghost] effect to 75` }))
    ],
    steps: [
      { title: 'Count down', do: 'On the captain, say each number from 10 to 1 for 1 second. Then say Lift off!', code: 'say [10] for 1 seconds\nsay [9] for 1 seconds' },
      { title: 'Lift off at zero', do: 'On the rocket, one script waits until second 10 and then glides up for 2 seconds. Long waits keep it exact.' },
      { title: 'Shake faster and faster', do: 'In a second rocket script, start at second 4. Use smaller waits and bigger moves in each new loop.', code: 'repeat 5\n  change x by 2\n  wait 0.2 seconds\n  change x by -2\n  wait 0.2 seconds\nend' },
      { title: 'Stop the shake', do: 'The lift-off script must stop the other scripts of the rocket before it glides, or the rocket shakes all the way to space.' },
      { title: 'Light the lamps', do: 'Give each lamp its own wait: 5, 6, 7, 8 and 9 seconds. Build one lamp, then copy its code to the others and change the number.' },
      { title: 'Add smoke and stars', do: 'The smoke grows from second 7. After the glide, switch the backdrop and fly the rocket across the stars.' },
      { title: 'Build the abort key', do: 'The A key must stop the countdown on every sprite that has one.' }
    ],
    hints: ['Draw a line from 0 to 12 seconds and write every event on it. Each wait is the distance from second 0.', 'stop other scripts in sprite only works on its own sprite, so abort needs a script on each one.', 'If the lift-off is late, do not put it after the shaking loops. All those small waits run a little long.'],
    play: [['is', 's("Rocket").y === -50 && backdrop() === "Space"', 'starts on the ground'], ['key', 'space'], ['wait', 4.7], ['is', 's("Captain").saying === "6"', 'counts one number each second'], ['is', 's("Lamp 1").ghost === 75', 'lamps off before 5'], ['wait', 3.5], ['shot'], ['is', 's("Lamp 3").ghost === 0 && s("Lamp 5").ghost === 75', 'lamps light one by one'], ['is', 's("Smoke").visible && s("Rocket").y === -50', 'smoke before lift off'], ['wait', 2.9], ['is', 's("Rocket").y > 0 && s("Rocket").x === 60', 'lifts off straight'], ['is', 's("Captain").saying === "Lift off!"', 'captain agrees'], ['wait', 2.5], ['is', 'backdrop() === "Stars" && !s("Smoke").visible', 'reaches space'], ['flag'], ['is', 's("Rocket").y === -50 && s("Lamp 3").ghost === 75', 'resets'], ['key', 'space'], ['wait', 6], ['key', 'a'], ['wait', 6], ['is', 's("Rocket").y === -50 && backdrop() === "Space" && s("Captain").saying.startsWith("Launch stopped")', 'abort works']]
  },
  questions: [
    { l: 1, q: 'What does wait 1 seconds do to the script it is in?', a: ['It pauses it for one second', 'It stops the whole project', 'It makes it run faster', 'It repeats it once'], why: 'Only that script holds still. After one second it carries on.' },
    { l: 1, q: 'Which number means half a second?', a: ['0.5', '5', '0.2', '50'], why: '0.5 is one half.' },
    { l: 1, q: 'While one sprite waits, what do the other sprites do?', a: ['They keep running', 'They wait too', 'They disappear', 'They start over'], why: 'A wait holds one script only.' },
    { l: 1, q: 'Which block moves a sprite and uses up time as well?', a: ['glide 2 secs to x: 0 y: 0', 'go to x: 0 y: 0', 'set x to 0', 'wait 2 seconds'], why: 'glide spreads the move over the seconds you give it.' },
    { l: 2, q: 'What is x 2.5 seconds after the flag?', code: 'when green flag clicked\nset x to 0\nrepeat 5\n  wait 1 seconds\n  change x by 10\nend', prove: ['s("Cat").x', 2.5], a: ['20', '25', '50', '30'], why: 'It has finished two whole waits, so it moved twice.' },
    { l: 2, q: 'About how long does this take?', code: 'repeat 8\n  next costume\n  wait 0.25 seconds\nend', a: ['2 seconds', '8 seconds', '0.25 seconds', '32 seconds'], why: '8 times 0.25 is 2.' },
    { l: 2, q: 'The light is on for 3 seconds and off for 1. How many times does it turn on in 12 seconds?', a: ['3 times', '4 times', '12 times', '1 time'], why: 'One round takes 4 seconds, and 12 divided by 4 is 3.' },
    { l: 2, q: 'You want to blink twice as fast. What should the wait become?', code: 'forever\n  next costume\n  wait 0.4 seconds\nend', a: ['0.2 seconds', '0.8 seconds', '4 seconds', '0.6 seconds'], why: 'Half the gap gives twice as many blinks.' },
    { l: 2, q: 'Why does the cat not seem to blink here?', code: 'repeat 10\n  hide\n  show\nend\nwait 1 seconds', a: ['The wait is outside the loop', 'The repeat number is too small', 'hide only works once', 'show must come first'], why: 'With no gap inside the loop, hide is undone at once.' },
    { l: 3, q: 'Where is the sprite 5 seconds after the flag?', code: 'when green flag clicked\ngo to x: 0 y: 0\nglide 2 secs to x: 100 y: 0\nwait 2 seconds\nglide 2 secs to x: 0 y: 0', prove: ['Math.abs(s("Cat").x - 50) < 8 ? "Near x 50" : "x " + s("Cat").x', 4.95], a: ['Near x 50', 'Near x 100', 'Near x 0', 'Near x 75'], why: '2 seconds out and 2 seconds of waiting make 4. At second 5 it is halfway back.' },
    { l: 3, q: 'Script A runs repeat 100 with a wait of 0.1. Script B has one wait of 10. Which ends first?', a: ['B, because small waits run a little long', 'A, because small waits run faster', 'A, because loops skip some waits', 'B, because repeat 100 takes 100 seconds'], why: 'Each small wait can end a bit late, and a hundred of them add up.' },
    { l: 3, q: 'What is x after this script ends?', code: 'when green flag clicked\nset x to 0\nrepeat 3\n  change x by 10\n  repeat 2\n    wait 0.5 seconds\n    change x by 5\n  end\nend', prove: ['s("Cat").x', 5], a: ['60', '45', '30', '15'], why: 'Each big round adds 10 and then 5 twice, which is 20. Three rounds make 60.' },
    { l: 3, q: 'The band plays Pop at seconds 0, 2, 4 and 6. The dancer must jump exactly between the pops. Which start is right?', a: ['wait 1, then jump every 2 seconds', 'wait 2, then jump every 2 seconds', 'jump at once, then every 1 second', 'wait 0.5, then jump every 2 seconds'], why: 'The middle of 0 and 2 is 1, and the middles of the next gaps come 2 seconds apart.' },
    { l: 3, q: 'A rocket still shakes while it flies. The shake is a forever loop in its own script. What should lift-off do first?', a: ['Stop other scripts in sprite', 'Wait 10 more seconds', 'Stop all', 'Repeat the shake once more'], why: 'This ends the shaking loop and leaves the lift-off script running. stop all would end the launch too.' }
  ]
}
