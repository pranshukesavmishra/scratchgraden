export default {
  id: 'L1S9', title: 'Forever loops', concept: 'Loops with no end, and several at once',
  goals: ['I can use forever for things that never stop.', 'I can run two loops at the same time in one sprite.', 'I can explain why nothing can come after a forever loop.'],
  hook: 'When does a clock stop ticking? When does a waterfall end? Some things in a scene just go on. They need a loop with no number.',
  explain: [
    "**forever** repeats its body until the project stops. It has no bump at the bottom, because no block can ever run after it.",
    "Everything that must happen **before** the loop, such as a reset, goes above it.",
    "One script can only be in one place at a time. If a fish should swim and also wiggle at its own speed, give it **two scripts**, each with its own forever. Both run side by side.",
    "The red stop button ends every loop. A key can do the same with **stop all**."
  ],
  why: 'Background life makes a scene feel real: waves, clouds, blinking lights, a dog that wags its tail. All of it is forever loops.',
  blocks: ['forever', 'if on edge, bounce', 'next costume', 'move () steps', 'turn right () degrees', 'stop [all]', 'when [] key pressed'],
  examples: [
    { title: 'A windmill', code: 'when green flag clicked\nforever\n  turn right 5 degrees\nend', note: 'It turns until you press the red button.' },
    { title: 'Two loops, two rhythms', code: 'when green flag clicked\nforever\n  move 3 steps\n  if on edge, bounce\nend\n\nwhen green flag clicked\nforever\n  next costume\n  wait 0.4 seconds\nend', note: 'The walk stays smooth, even though the costume loop waits.' },
    { title: 'Stop everything', code: 'when [space] key pressed\nstop [all]', note: 'It stops every script of every sprite.' }
  ],
  vocab: ['Forever loop: a loop that never ends by itself.', 'Parallel: running at the same time.', 'Screensaver: a moving picture that runs until you touch a key.'],
  teach: ['Sort daily things into two boxes: repeat with a number, or forever. Brushing teeth, breathing, stairs, a river.', 'Build a windmill. Ask the child to join a say block under forever. It does not fit. Ask why.', 'Put move and a slow costume change in one loop. The fish jerks. Split it into two scripts and compare.', 'Press the flag, then the red button. Then build the same stop with a key.'],
  watch: ['The reset is inside forever, so the sprite is stuck at the start. Move it above the loop.', 'One loop has a long wait and slows everything down. Use a second script for the slow job.', 'A sprite leaves the stage. Add if on edge, bounce inside the loop.'],
  ask: ['Why does forever have a flat bottom? No block after it would ever run.', 'How can a fish do two things with different speeds? Two scripts with one loop each.', 'What stops a forever loop? The red button or a stop block.'],
  support: 'Let the child build one forever loop per sprite first. Add second loops only when all sprites move.',
  stretch: 'Add a shooting star that crosses the sky, disappears for five seconds and comes again, all in one forever loop.',
  homework: 'Look out of a window for one minute. List three things that repeat forever and guess the wait for each one.',
  easy: {
    title: 'Aquarium', story: 'The tank is full of water but nothing moves. Wake up the fish, and let them swim for as long as anyone watches.', how: 'Click the green flag. Click the red button to stop.',
    backdrops: ['Underwater 1'],
    sprites: [
      { name: 'Clownfish', from: 'Fish', x: -100, y: 60, size: 60, rot: 'left-right', code: `
when green flag clicked
go to x: -100 y: 60
forever
  move 4 steps
  if on edge, bounce
end` },
      { name: 'Blue Fish', from: 'Fish', x: 120, y: 0, size: 45, dir: -90, rot: 'left-right', costume: 'fish-b', code: `
when green flag clicked
go to x: 120 y: 0
forever
  move 2 steps
  if on edge, bounce
end` },
      { name: 'Pufferfish', x: 0, y: -60, size: 60, rot: 'left-right', code: `
when green flag clicked
go to x: 0 y: -60
forever
  move 1 steps
  if on edge, bounce
end

when green flag clicked
forever
  next costume
  wait 1 seconds
end` }
    ],
    steps: [
      { title: 'One fish swims', do: 'Put a small move inside forever. Watch what happens at the glass.', code: 'forever\n  move 4 steps\n  if on edge, bounce\nend' },
      { title: 'Turn at the glass', do: 'Add if on edge, bounce inside the loop, so the fish swims back.' },
      { title: 'A slower friend', do: 'Give the blue fish the same loop with a smaller move. Two sprites with the same number look like twins.' },
      { title: 'A pufferfish that breathes', do: 'The pufferfish swims and changes its costume once a second. Use two scripts, or the wait will make it jerk.' },
      { title: 'A tidy start', do: 'Above each loop, send the fish to its first place.' }
    ],
    play: [['is', 's("Clownfish").x > -100', 'swims at once'], ['shot'], ['wait', 1], ['is', 's("Pufferfish").costume !== "pufferfish-a"', 'the pufferfish breathes'], ['wait', 3], ['is', 's("Clownfish").dir === -90 || s("Clownfish").x < 150', 'turns at the glass'], ['wait', 60], ['is', 'running() && ["Clownfish","Blue Fish","Pufferfish"].every((n) => Math.abs(s(n).x) < 235)', 'still swimming inside after a minute']]
  },
  tough: {
    title: 'Night Sky Screensaver', story: 'A tired computer dreams of space. Five things move at five different speeds, day and night, until somebody taps the space bar and says good night.', how: 'Click the green flag to start. Press space to end the dream.',
    backdrops: ['Stars'],
    sprites: [
      { name: 'Earth', x: -145, y: -85, size: 120, code: `
when green flag clicked
go to x: -145 y: -85
point in direction 90
forever
  turn right 1 degrees
  wait 0.05 seconds
end` },
      { name: 'Saturn', from: 'Planet2', x: 100, y: 105, size: 100, code: `
when green flag clicked
go to x: 100 y: 105
forever
  glide 3 secs to x: 100 y: 70
  glide 3 secs to x: 100 y: 105
end` },
      { name: 'Rocket', from: 'Rocketship', x: 185, y: -160, size: 40, costumes: ['rocketship-a', 'rocketship-c'], code: `
when green flag clicked
forever
  go to x: 185 y: -160
  glide 4 secs to x: 185 y: 165
  wait 1 seconds
end

when green flag clicked
forever
  next costume
  wait 0.15 seconds
end` },
      { name: 'Star', x: -150, y: 110, size: 90, sounds: ['Snoring'], code: `
when green flag clicked
go to x: -150 y: 110
forever
  turn right 6 degrees
end

when [space] key pressed
start sound [Snoring]
say [Good night, sky.] for 1.5 seconds
stop [all]` },
      { name: 'Space Dog', from: 'Dot', x: -50, y: 20, size: 60, code: `
when green flag clicked
go to x: -50 y: 20
point in direction 150
say [Press space to end the dream.] for 3 seconds

when green flag clicked
forever
  move 2 steps
  if on edge, bounce
end

when green flag clicked
forever
  next costume
  wait 0.5 seconds
end` }
    ],
    steps: [
      { title: 'Choose five speeds', do: 'Make a list: what moves, how, and how fast. Slow things look far away and fast things look near.' },
      { title: 'Two spinners', do: 'The Earth and the star both turn forever. Give the Earth a tiny turn and a wait, and the star a bigger turn without a wait.' },
      { title: 'A floating planet', do: 'Glide the planet down and up again inside forever.' },
      { title: 'The rocket', do: 'It starts at the bottom, glides to the top, waits and starts again. Here the go to block belongs inside the loop.', code: 'forever\n  go to x: 185 y: -160\n  glide 4 secs to x: 185 y: 165\n  wait 1 seconds\nend' },
      { title: 'A second loop for the flame', do: 'The glide keeps the first script busy, so the flame costumes need their own forever.' },
      { title: 'A space dog', do: 'The dog drifts, bounces and wags. It also tells the user which key to press.' },
      { title: 'Good night', do: 'When space is pressed, one sprite plays a sound, says good night and then stops everything. Think about the order: what runs after stop all?' }
    ],
    hints: ['If the rocket never takes off again, look at where the go to block is.', 'If the flame flickers only once in 5 seconds, it is in the same loop as the glide.', 'stop all also ends the script it is in, so it must be the last block.'],
    play: [['is', 's("Star").dir !== 90 && s("Rocket").y > -161', 'the sky wakes up'], ['wait', 2], ['is', 's("Rocket").y > -60 && s("Rocket").y < 60 && s("Space Dog").saying !== ""', 'the rocket climbs'], ['shot'], ['wait', 2.4], ['is', 's("Rocket").y === 165', 'the rocket waits at the top'], ['wait', 1.2], ['is', 's("Rocket").y < -60', 'the rocket starts again'], ['wait', 30], ['is', 'running() && Math.abs(s("Space Dog").x) < 235', 'still alive after half a minute'], ['key', 'space'], ['is', 's("Star").saying === "Good night, sky." && running()', 'says good night first'], ['wait', 2], ['is', '!running()', 'space stops everything'], ['flag'], ['is', 'running() && s("Earth").x === -145', 'the dream starts again']]
  },
  questions: [
    { l: 1, q: 'How many times does a forever loop run its blocks?', a: ['Until the project is stopped', 'Exactly 100 times', '10 times', 'Once for each costume'], why: 'It has no number, so only a stop ends it.' },
    { l: 1, q: 'Why can you not join a block under forever?', a: ['It would never run', 'It would run too fast', 'It would run twice', 'There is no space on the screen'], why: 'The loop never ends, so the script never gets past it.' },
    { l: 1, q: 'Which button stops all forever loops?', a: ['The red stop button', 'The green flag', 'The full screen button', 'The costume tab'], why: 'The red button stops every script.' },
    { l: 1, q: 'Which of these should be a forever loop?', a: ['A lighthouse lamp that turns', 'Five claps at a show', 'A ball thrown one time', 'A door that opens once'], why: 'The lamp goes on and on. The others have an end.' },
    { l: 2, q: 'The goose should start at x 0 and walk right. What happens?', code: 'when green flag clicked\nforever\n  go to x: 0 y: 0\n  move 5 steps\n  wait 0.1 seconds\nend', prove: ["s('Cat').x <= 5 ? 'It stays near x 0' : 'It walks'"], a: ['It stays near x 0', 'It walks to the right edge', 'It walks to the left edge', 'It turns around at the edge'], why: 'The reset is in the loop, so every round begins at x 0 again.' },
    { l: 2, q: 'When does the sprite say Finished?', code: 'when green flag clicked\nforever\n  turn right 10 degrees\nend\n\nwhen [f] key pressed\nsay [Finished] for 2 seconds', a: ['When the f key is pressed', 'After the loop has ended', 'After 36 turns', 'Never'], why: 'It is a separate script, so it does not have to wait for the loop.' },
    { l: 2, q: 'A flag waves and a bell rings every 5 seconds. Where do you put the two jobs?', a: ['In two scripts, each with forever', 'In one forever with wait 5', 'In a repeat 5', 'One below the other after forever'], why: 'In one loop, the wait for the bell would freeze the flag.' },
    { l: 2, q: 'Which script moves faster to the right?', code: '// Script A\nforever\n  move 2 steps\nend\n// Script B is the same, with a wait of 1 second inside', a: ['Script A', 'Script B', 'Both are equal', 'Neither moves'], why: 'A moves many times a second. B moves 2 steps, then rests for a second.' },
    { l: 2, q: 'What does the sprite do after the space key is pressed?', code: 'when green flag clicked\nforever\n  next costume\n  wait 0.2 seconds\nend\n\nwhen [space] key pressed\nstop [all]', a: ['It keeps the costume it has', 'It goes back to the first costume', 'It disappears from the stage', 'It changes faster than before'], why: 'stop all ends the scripts. It does not reset anything.' },
    { l: 3, q: 'This cloud should drift and be back at the left after 10 seconds, again and again. What is missing?', code: 'when green flag clicked\ngo to x: -200 y: 100\nforever\n  glide 10 secs to x: 200 y: 100\nend', a: ['go to x: -200 must also be in the loop', 'The glide must be 0 seconds long', 'The loop must be a repeat 10', 'A second glide must be above the loop'], why: 'After the first trip the cloud is already at 200. Each round must begin on the left.' },
    { l: 3, q: 'How many scripts of this sprite run at the same time?', code: 'when green flag clicked\nforever\n  move 1 steps\nend\n\nwhen green flag clicked\nforever\n  next costume\n  wait 1 seconds\nend\n\nwhen [x] key pressed\nstop [all]', a: ['2, and a third one when x is pressed', '1, because one sprite has one script', '3, right after the flag is clicked', '0, because the loops block each other'], why: 'Both flag scripts run side by side. The key script starts only on a key press.' },
    { l: 3, q: 'What does the sprite say 3 seconds after the click?', code: 'when green flag clicked\nforever\n  say [tick]\n  wait 1 seconds\n  say [tock]\n  wait 1 seconds\nend', prove: ["s('Cat').saying", 3.2], a: ['tock', 'tick', 'tick tock', 'Nothing'], why: 'tick at 0, tock at 1, tick at 2, tock at 3.' },
    { l: 3, q: 'The horn never sounds. Why?', code: 'when [space] key pressed\nstop [all]\nstart sound [Car Horn]', a: ['stop all ends this script too', 'A key cannot start a sound', 'The space key stops the sound', 'The sound needs a forever loop'], why: 'Nothing runs after stop all. Put the sound first.' },
    { l: 3, q: 'A fish swims forever and should also say Blub every 4 seconds without stopping. What is the best design?', a: ['A second forever with wait 4 and say', 'A wait 4 and say in the swim loop', 'A say block above the swim loop', 'A repeat 4 around the swim loop'], why: 'The second loop has its own rhythm and never holds up the swimming.' }
  ]
}
