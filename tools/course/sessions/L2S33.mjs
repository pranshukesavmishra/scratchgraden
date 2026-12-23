export default {
  id: 'L2S33', title: 'Platform collision', concept: 'Landing on top of a platform and passing through from below',
  goals: ['I can stop a fall on top of a platform sprite.', 'I can let a jump pass up through a platform but not back down.', 'I can bring a player back to a safe place after a fall.'],
  hook: 'In a platform game you jump up through a ledge as if it were air, then you land on it as if it were stone. How can the same ledge be both?',
  explain: [
    "The ground was one number. A **platform** is a sprite, so the test is **touching**. But touching alone cannot tell if you hit the top, the side or the bottom.",
    "Look at the direction of travel. If **speed y** is above 0 the player is rising, so ignore the platform. Only a player who is **falling** may land. That gives a **one-way platform**.",
    "There is one more trap. A jump may run out of speed while the player is still inside the platform. So check before you move: was the player already touching? Land only if the player was clear before the move and is touching after it.",
    "After a landing the feet are a little inside the platform. Lift the player by 1 until it is not touching. Put that small loop in a block that runs **without screen refresh**, so nobody sees the lift."
  ],
  why: 'Every ledge, floating log and moving lift in a platform game uses this test. Once it works for one platform it works for a hundred.',
  blocks: ['touching ()?', '<> and <>', 'repeat until <>', 'change y by ()', 'define ()', 'create clone of ()', 'not <>'],
  examples: [
    { title: 'Land only when falling', code: 'if <<touching [Ledge] ?> and <(speed y) < 0>> then\n  set [speed y] to 0\nend', note: 'A rising player fails the second test and floats through.' },
    { title: 'Lift the feet out', code: 'define lift out :: fast\nrepeat until <not <touching [Ledge] ?>>\n  change y by 1\nend', note: 'Running without screen refresh makes the lift happen in one blink.' },
    { title: 'Look before you move', code: 'if <touching [Ledge] ?> then\n  set [inside] to 1\nelse\n  set [inside] to 0\nend\nchange y by (speed y)', note: 'If inside is 1, the player came from below and must keep falling.' }
  ],
  vocab: ['Platform: a sprite the player can stand on.', 'One-way platform: solid from above, open from below.', 'Respawn: to come back at a safe place after a fall.', 'Overlap: when two sprites share some of the same space.'],
  teach: ['Slide a book past a table edge from below and then from above. Ask which way should be blocked and how a computer could know.', 'Build landing with touching only. Jump from below and watch the player snap to the top. Then add the speed test.', 'Show the lift out loop with screen refresh on, then without. The class should see the player crawl up and then not.', 'Walk off the edge of a platform. Ask why the player falls although no code says fall.'],
  watch: ['The lift out block is not set to run without screen refresh, so the player rises slowly after each landing.', 'Standing is tested with speed y = 0. That is also true at the top of a jump, so the player can jump in the air. Use a standing variable.', 'The player touches a decoration or the wrong sprite. Read the name inside the touching block.'],
  ask: ['How do we know a player came from above? The speed is negative and it was clear before the move.', 'Why does the player fall off the edge without extra code? Gravity runs on every pass and nothing stops it there.', 'What should a safe place be? The last platform the player stood on.'],
  support: 'Use one ledge and set y to a fixed landing height. Add the lift out loop later.',
  stretch: 'Make one of the platforms drop away one second after the player lands on it.',
  homework: 'Draw a level of six platforms on squared paper and mark every jump that is too far to reach.',
  easy: {
    title: 'One Platform', story: 'A fish is waiting on the ice ledge. The penguin can jump up through the ledge and land on top of it.', how: 'Left and right arrows walk. Space jumps.',
    backdrops: ['Arctic'], vars: { 'speed y': 0, standing: 0, fish: 0 }, show: ['fish'],
    sprites: [
      { name: 'Ledge', from: 'Paddle', x: 90, y: -40, size: 190, code: `
when green flag clicked
go to x: 90 y: -40
set [color] effect to 45
set [brightness] effect to 20` },
      { name: 'Fish', from: 'Fish', x: 90, y: -8, size: 45, sounds: ['Collect'], code: `
when green flag clicked
set [fish] to 0
go to x: 90 y: -8
show
wait until <<touching [Penguin] ?> and <(standing) = 1>>
start sound [Collect]
change [fish] by 1
hide` },
      { name: 'Penguin', from: 'Penguin 2', x: -120, y: -120, size: 50, rot: 'left-right', sounds: ['Jump'], code: `
when green flag clicked
go to x: -120 y: -120
set [speed y] to 0
forever
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by 4
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by -4
  end
  change [speed y] by -1
  change y by (speed y)
  set [standing] to 0
  if <(y position) < -120> then
    set y to -120
    set [standing] to 1
  end
  if <<(speed y) < 0> and <touching [Ledge] ?>> then
    if <(y position) > -20> then
      set y to 4
      set [standing] to 1
    end
  end
  if <(standing) = 1> then
    set [speed y] to 0
    if <key [space] pressed?> then
      set [speed y] to 17
      start sound [Jump]
    end
  end
end` }
    ],
    steps: [
      { title: 'Walk and fall', do: 'Give the penguin left and right keys and gravity. Then stop the fall at y -120.' },
      { title: 'Remember standing', do: 'On every pass set standing to 0. Any landing sets it to 1.' },
      { title: 'Land on the ledge', do: 'If the penguin is falling and touches the ledge, check that its middle is above the ledge. Then place it on top.', code: 'if <<(speed y) < 0> and <touching [Ledge] ?>> then\n  if <(y position) > -20> then\n    set y to 4\n    set [standing] to 1\n  end\nend' },
      { title: 'Jump from solid ground', do: 'If standing is 1, stop the speed. If space is also down, set speed y to 17.' },
      { title: 'Win the fish', do: 'The fish waits until the penguin touches it and is standing.' }
    ],
    play: [['is', 's("Penguin").y === -120 && v("fish") === 0', 'starts on the ice'], ['put', 'Penguin', 90, -120], ['key', 'space', 0.07], ['wait', 0.2], ['is', 's("Penguin").y > -60 && v("speed y") > 0', 'rises through the ledge'], ['wait', 1.3], ['is', 's("Penguin").y === 4 && v("standing") === 1', 'lands on top'], ['is', 'v("fish") === 1 && !s("Fish").visible', 'gets the fish'], ['shot'], ['key', 'left arrow', 1], ['wait', 1], ['is', 's("Penguin").y === -120', 'walks off the edge and falls'], ['flag'], ['is', 'v("fish") === 0 && s("Fish").visible', 'resets']]
  },
  tough: {
    title: 'Sky Steps', story: 'A llama wants the flag on the highest step. Each step lights up when she lands on it, and the flag only counts when all five are lit.', how: 'Left and right arrows walk. Space jumps. A fall takes you back to the last step.',
    backdrops: ['Slopes', 'Rays'], vars: { lit: 0, falls: 0, standing: 0 }, show: ['lit', 'falls'],
    sprites: [
      { name: 'Step', from: 'Paddle', x: 90, y: -100, size: 120, vars: { n: 0, on: 0 }, sounds: ['Xylo4', 'Bell Cymbal'], code: `
when green flag clicked
set [lit] to 0
set [n] to 0
hide
repeat 5
  change [n] by 1
  create clone of [myself]
end

when I start as a clone
set [on] to 0
go to x: (((n) mod 2) * 180) y: (((n) * 50) - 150)
change x by -90
set [ghost] effect to 45
show
forever
  if <<(on) = 0> and <(standing) = 1>> then
    if <<(distance to [Llama]) < 62> and <([y position] of [Llama]) > (y position)>> then
      set [on] to 1
      change [lit] by 1
      clear graphic effects
      set [color] effect to ((n) * 25)
      start sound [Bell Cymbal]
    end
  end
end` },
      { name: 'Flag', from: 'Green Flag', x: 125, y: 130, size: 80, sounds: ['Win'], code: `
when green flag clicked
switch backdrop to [Slopes]
go to x: 125 y: 130
forever
  wait until <touching [Llama] ?>
  if <(lit) = 5> then
    broadcast [win]
    stop [this script]
  else
    say [Light every step first] for 1 seconds
  end
end` },
      { name: 'Llama', from: 'Llama', x: 90, y: -60, size: 32, rot: 'left-right', sounds: ['Jump', 'Win', 'Snort'], vars: { 'speed y': 0, inside: 0, 'safe x': 90, 'safe y': -55 }, code: `
when green flag clicked
go to x: 90 y: -55
set [safe x] to 90
set [safe y] to -55
set [speed y] to 0
set [falls] to 0
show
forever
  walk
  fall
  if <<(standing) = 1> and <key [space] pressed?>> then
    set [speed y] to 14
    start sound [Jump]
  end
  if <(y position) < -160> then
    change [falls] by 1
    start sound [Snort]
    set [speed y] to 0
    go to x: (safe x) y: (safe y)
  end
end

define walk
if <key [right arrow] pressed?> then
  point in direction 90
  change x by 5
end
if <key [left arrow] pressed?> then
  point in direction -90
  change x by -5
end

define fall
if <touching [Step] ?> then
  set [inside] to 1
else
  set [inside] to 0
end
change [speed y] by -1
change y by (speed y)
set [standing] to 0
if <<(speed y) < 0> and <<touching [Step] ?> and <(inside) = 0>>> then
  lift out
  set [speed y] to 0
  set [standing] to 1
  set [safe x] to (x position)
  set [safe y] to ((y position) + 5)
end

define lift out :: fast
repeat until <not <touching [Step] ?>>
  change y by 1
end

when I receive [win]
stop [other scripts in sprite]
switch backdrop to [Rays]
start sound [Win]
say (join [Top of the sky! Falls: ] (falls)) for 3 seconds
stop [all]` }
    ],
    steps: [
      { title: 'Make five steps', do: 'One Step sprite makes 5 clones. Each uses its number n to sit left or right and 50 higher than the one before.', code: 'go to x: (((n) mod 2) * 180) y: (((n) * 50) - 150)' },
      { title: 'Walk', do: 'Make a block called walk for the left and right arrows.' },
      { title: 'Fall and land', do: 'Make a block called fall. Check if the llama is already inside a step, move her, and land only if she is falling, touching now and was not inside before.' },
      { title: 'Hide the lift', do: 'Make lift out run without screen refresh. It raises the llama by 1 until she is clear.' },
      { title: 'Jump and come back', do: 'Jump only when standing is 1. Save each landing as the safe place, and go back there after a fall.' },
      { title: 'Light the steps', do: 'A clone that is still dark lights up when the llama stands close above it, and adds 1 to lit.' },
      { title: 'Guard the flag', do: 'The flag sends win only when lit is 5. If not, it tells the player why.' }
    ],
    hints: ['The llama shakes on a step? The lift out loop must end as soon as she is not touching, and speed y must go back to 0.', 'If a step lights twice, it needs its own variable that remembers it is on.', 'If she snaps to the top while rising, the test for a negative speed is missing.'],
    play: [['wait', 0.8], ['is', 'clones("Step") === 5', 'five steps'], ['is', 'v("standing") === 1 && v("lit") === 1', 'stands on the first step and lights it'], ['key', 'space', 0.07], ['wait', 1.4], ['is', 'v("standing") === 1 && Math.abs(s("Llama").y + 62) < 8', 'jumps and lands on the same step'], ['put', 'Llama', -90, -50], ['key', 'space', 0.03], ['wait', 0.03], ['put', 'Llama', -90, 40], ['wait', 1], ['is', 'v("lit") === 2 && s("Llama").y > -20', 'lands on step 2'], ['key', 'left arrow', 0.6], ['wait', 1.4], ['is', 'v("falls") >= 1 && s("Llama").y > -80', 'a fall costs one and returns to a step'], ['put', 'Llama', 105, 145], ['wait', 0.5], ['is', 'backdrop() === "Slopes" && v("lit") === 3', 'flag refuses until all are lit'], ['put', 'Llama', 80, 40], ['wait', 0.8], ['put', 'Llama', -80, 95], ['wait', 0.8], ['is', 'v("lit") === 5', 'all five lit'], ['shot'], ['put', 'Llama', 105, 145], ['wait', 1.2], ['is', 'backdrop() === "Rays" && s("Llama").saying.startsWith("Top of the sky")', 'wins'], ['flag'], ['wait', 0.5], ['is', 'v("lit") <= 1 && v("falls") === 0 && clones("Step") === 5 && backdrop() === "Slopes"', 'plays again cleanly']]
  },
  questions: [
    { l: 1, q: 'What does one-way mean for a platform?', a: ['Solid from above, open from below', 'It only moves to the right', 'Only one player can stand on it', 'It can be used only once'], why: 'You can jump up through it and still land on it.' },
    { l: 1, q: 'When may a player land on a platform?', a: ['While falling', 'While rising', 'Only at y 0', 'Only when space is down'], why: 'A rising player should pass through, so the speed must be negative.' },
    { l: 1, q: 'What does respawn mean?', a: ['Come back at a safe place', 'Jump twice as high', 'Make a clone of a platform', 'Change the backdrop'], why: 'After a fall the player starts again from the last safe spot.' },
    { l: 1, q: 'Why put lift out in a block without screen refresh?', a: ['So the player is never seen creeping up', 'So the sound plays louder', 'So the platform can move', 'So gravity is turned off'], why: 'All the small steps happen before the next picture is drawn.' },
    { l: 2, q: 'The player jumps up into the ledge from below. What happens?', code: 'if <<touching [Ledge] ?> and <(speed y) < 0>> then\n  set [speed y] to 0\nend', a: ['It goes on rising through it', 'It stops under the ledge', 'It snaps to the top', 'It falls at once'], why: 'While rising, speed y is above 0, so the and test is false.' },
    { l: 2, q: 'The player walks off the edge of a platform. Why does it fall?', a: ['Gravity runs and nothing stops it', 'The platform sends a message', 'The arrow key changes y', 'The player is deleted'], why: 'The fall is always running. A platform only stops it while the player touches it.' },
    { l: 2, q: 'Five clones run this with n from 1 to 5. What is the y of clone 4?', code: 'set y to (((n) * 50) - 150)', proof: 'set [n] to 4\nset y to (((n) * 50) - 150)', prove: ['s("Cat").y'], a: ['50', '200', '-100', '4'], why: '4 times 50 is 200, and 200 minus 150 is 50.' },
    { l: 2, q: 'On which side is clone 3?', code: 'set x to ((((n) mod 2) * 180) - 90)', proof: 'set [n] to 3\nset x to ((((n) mod 2) * 180) - 90)\nif <(x position) = 90> then\n  set [side] to [Right, at x 90]\nend', prove: ['v("side")'], a: ['Right, at x 90', 'Left, at x -90', 'In the middle, at x 0', 'Far left, at x -180'], why: '3 mod 2 is 1, so x is 180 minus 90. Even numbers give 0 and go left.' },
    { l: 2, q: 'speed y is 0 at the top of a jump. What is wrong with this jump test?', code: 'if <<key [space] pressed?> and <(speed y) = 0>> then\n  set [speed y] to 15\nend', a: ['It can jump again in the air', 'It can never jump at all', 'It jumps only while falling', 'It needs the up arrow'], why: 'At the peak the speed can be 0 too, so a standing variable is safer.' },
    { l: 3, q: 'A jump runs out while the player is inside the ledge, and it pops to the top. Which test stops that?', a: ['Was it clear before this move?', 'Is the ledge green?', 'Is the player hidden?', 'Is gravity more than 1?'], why: 'If it was already inside, it came from below and must keep falling.' },
    { l: 3, q: 'How many times does the loop body run if the feet are 6 inside the platform?', code: 'repeat until <not <touching [Ledge] ?>>\n  change y by 1\nend', a: ['About 6', 'Exactly 1', 'For ever', 'Zero'], why: 'Each pass lifts the player by 1, and it stops as soon as the sprites part.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [speed y] to -4\nset [inside] to 1\nif <<(speed y) < 0> and <(inside) = 0>> then\n  say [land]\nelse\n  say [keep falling]\nend', prove: ['s("Cat").saying'], a: ['keep falling', 'land', '-4', 'nothing'], why: 'It is falling, but it was already inside, so the whole and test is false.' },
    { l: 3, q: 'A step should light only once, but the count keeps growing. Which fix is best?', code: 'forever\n  if <touching [Llama] ?> then\n    change [lit] by 1\n  end\nend', a: ['Each clone remembers if it is on', 'One shared variable says if it is on', 'The loop waits one second each time', 'The llama jumps faster'], why: 'Every clone needs its own memory. A shared one would block all the other steps.' },
    { l: 3, q: 'Players hate being sent to the bottom after each fall. What is the kindest rule that still keeps a challenge?', a: ['Return to the last step landed on', 'Remove gravity after three falls', 'Return to the bottom, but faster', 'Let the player stand on air'], why: 'The player loses a little progress, not all of it, and jumps still matter.' }
  ]
}
