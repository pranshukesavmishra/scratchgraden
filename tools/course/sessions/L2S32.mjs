export default {
  id: 'L2S32', title: 'Jump physics', concept: 'Tuning a jump so it feels right',
  goals: ['I can make a jump higher when the key is held for longer.', 'I can use friction so a runner speeds up and slows down smoothly.', 'I can forgive a jump key that is pressed a moment too early.'],
  hook: 'Two games have the same hero and the same jump key. In one the hero feels light and quick. In the other it feels like a brick. The pictures are the same. The numbers are not.',
  explain: [
    "**Hold to go higher.** While the sprite is rising and the key is still down, use a gentle gravity. If the key is let go, or the sprite is falling, use a stronger one. A tap gives a hop and a hold gives a leap.",
    "**Fall faster than you rise.** Most platform games pull harder on the way down. The jump then feels sharp, and the player gets control back sooner.",
    "**Friction** makes speed fade in place of stopping dead. Multiply the speed by a number just under 1, such as 0.95, on every pass. An arrow key adds a little speed, friction takes a little away, and the two meet at a top speed.",
    "**Forgive early presses.** Players often press jump just before they land. Save the press in a small countdown variable. If the sprite lands while the countdown is above 0, it still jumps."
  ],
  why: 'Players notice bad controls in seconds, even if they cannot say what is wrong. Game makers spend days on these few numbers.',
  blocks: ['set () to ()', 'change () by ()', '() * ()', 'if <> then else', '<> and <>', 'key () pressed?', 'switch costume to ()'],
  examples: [
    { title: 'Hold for a higher jump', code: 'if <<key [space] pressed?> and <(speed y) > 0>> then\n  change [speed y] by -1\nelse\n  change [speed y] by -2\nend', note: 'Rising with the key held costs 1 each pass. Everything else costs 2.' },
    { title: 'Friction', code: 'set [speed x] to 10\nrepeat 20\n  change x by (speed x)\n  set [speed x] to ((speed x) * (0.8))\nend', note: 'The steps get smaller each time, so the sprite slides to rest.' },
    { title: 'Remember an early press', code: 'if <key [space] pressed?> then\n  set [early] to 6\nelse\n  change [early] by -1\nend', note: 'For a few passes after the press, early is still above 0.' }
  ],
  vocab: ['Friction: a pull that takes away part of the speed on every pass.', 'Top speed: where the push and the friction balance.', 'Jump buffer: remembering a press for a short time.', 'Tuning: changing numbers and testing until it feels right.'],
  teach: ['Play a jump with equal gravity both ways, then one that falls twice as hard. Ask the class which feels better and why.', 'Let a child tap space, then hold it. Read the height from the top variable. Find the block that makes the difference.', 'Work out friction on the board: 10, 8, 6.4, 5.1. Ask if it ever reaches exactly 0.', 'Turn the early press variable off and on. Count how many jumps are missed in ten hurdles.'],
  watch: ['The key is tested only on the pass when the jump starts, so holding does nothing. The gravity choice must be made on every pass.', 'Friction of 1.05 makes the sprite speed up for ever. The number must be below 1.', 'Friction is placed inside the arrow key test, so the runner never slows when the key is up.'],
  ask: ['Why does a hold jump go higher? The gentle gravity lasts for longer.', 'What does multiplying by 0.9 do on every pass? It keeps nine tenths of the speed and loses one tenth.', 'Why save an early press? People press a moment too soon and the game should still feel fair.'],
  support: 'Start with fixed numbers and only one gravity. Add the hold rule after the plain jump works.',
  stretch: 'Give the runner a short time after leaving a ledge when a jump is still allowed.',
  homework: 'Pick a game you like. Write down how long a tap jump and a hold jump last, and which way is faster, up or down.',
  easy: {
    title: 'Tuned Jump', story: 'The rabbit is a jump tester. The red line marks how high the last jump went, so you can compare your numbers.', how: 'Hold or tap space to jump. Up and down arrows change the power.',
    backdrops: ['Farm'], vars: { power: 12, 'speed y': 0, top: -100 }, show: ['power', 'top'],
    sprites: [
      { name: 'Line', from: 'Line', x: 0, y: -100, size: 45, code: `
when green flag clicked
forever
  set y to (top)
end` },
      { name: 'Rabbit', from: 'Rabbit', x: 0, y: -100, size: 55, sounds: ['Boing', 'Pop'], code: `
when green flag clicked
go to x: 0 y: -100
set [power] to 12
set [top] to -100
set [speed y] to 0
forever
  if <<key [space] pressed?> and <(y position) = -100>> then
    set [speed y] to (power)
    set [top] to -100
    start sound [Boing]
  end
  change y by (speed y)
  if <<key [space] pressed?> and <(speed y) > 0>> then
    change [speed y] by -1
  else
    change [speed y] by -2
  end
  if <(y position) < -100> then
    set y to -100
    set [speed y] to 0
  end
  if <(y position) > (top)> then
    set [top] to (y position)
  end
end

when [up arrow] key pressed
if <(power) < 18> then
  change [power] by 1
  start sound [Pop]
end

when [down arrow] key pressed
if <(power) > 6> then
  change [power] by -1
  start sound [Pop]
end` }
    ],
    steps: [
      { title: 'Start with a plain jump', do: 'Move the rabbit by speed y and stop it at y -100. Space gives it a speed of power.' },
      { title: 'Choose the pull', do: 'On every pass, take 1 if the key is held and the rabbit is rising. Take 2 in every other case.', code: 'if <<key [space] pressed?> and <(speed y) > 0>> then\n  change [speed y] by -1\nelse\n  change [speed y] by -2\nend' },
      { title: 'Record the top', do: 'Reset top when a jump starts. While it flies, keep the biggest y position in top.' },
      { title: 'Show it', do: 'The line sprite sets its y to top for ever.' },
      { title: 'Tune with keys', do: 'Up and down arrows change power by 1, but never above 18 or below 6.' }
    ],
    play: [['is', 'v("power") === 12 && s("Rabbit").y === -100', 'starts ready'], ['key', 'space', 0.07], ['wait', 1.2], ['is', '(window.tap = v("top")) > -80', 'a tap hops'], ['down', 'space'], ['wait', 0.45], ['shot'], ['up', 'space'], ['wait', 1.2], ['is', 'v("top") > window.tap + 12', 'a hold goes higher'], ['is', 's("Line").y === v("top")', 'the line marks the top'], ['key', 'up arrow'], ['is', 'v("power") === 13', 'up arrow adds power'], ['set', 'power', 18], ['key', 'up arrow'], ['is', 'v("power") === 18', 'power has a limit'], ['flag'], ['is', 'v("power") === 12', 'resets']]
  },
  tough: {
    title: 'Hurdle Dash', story: 'Avery runs across town. Leap over the trampolines and slide under the toucans. Keep your speed, because every bump makes you start building it again.', how: 'Hold the right arrow to run. Hold space to jump. Hold the down arrow to slide. Reach 600 as fast as you can.',
    backdrops: ['Colorful City'], vars: { speed: 0, distance: 0, bumps: 0, seconds: 0, sliding: 0 }, show: ['distance', 'bumps', 'seconds'],
    stage: { code: `
when green flag clicked
set [speed] to 0
set [distance] to 0
set [bumps] to 0
set [seconds] to 0
reset timer
broadcast [next]
repeat until <(distance) > 599>
  if <key [right arrow] pressed?> then
    change [speed] by 0.35
  end
  set [speed] to ((speed) * (0.96))
  change [distance] by ((speed) / 10)
  set [seconds] to (round (timer))
end
set [speed] to 0
broadcast [finish]` },
    sprites: [
      { name: 'Tree', from: 'Tree1', x: 150, y: -20, size: 45, code: `
when green flag clicked
set x to 200
forever
  change x by ((speed) / -2)
  if <(x position) < -230> then
    set x to 235
  end
end` },
      { name: 'Hurdle', from: 'Trampoline', x: 40, y: -130, size: 32, sounds: ['Bonk'], vars: { kind: 0 }, code: `
when I receive [next]
hide
wait (pick random 0.2 to 0.8) seconds
if <(pick random 1 to 2) = 1> then
  go to x: 235 y: -130
  show
  repeat until <(x position) < -225>
    change x by ((0) - (speed))
    if <touching [Avery] ?> then
      start sound [Bonk]
      change [bumps] by 1
      set [speed] to 1
      set x to -235
    end
  end
  broadcast [next]
else
  broadcast [bird]
end

when I receive [finish]
stop [other scripts in sprite]
hide` },
      { name: 'Toucan', from: 'Toucan', x: 180, y: -78, size: 60, visible: false, dir: -90, rot: 'left-right', costumes: ['toucan-b', 'toucan-c'], sounds: ['Squawk'], code: `
when green flag clicked
hide

when I receive [bird]
go to x: 235 y: -78
show
repeat until <(x position) < -225>
  change x by ((0) - (speed))
  switch costume to ((([floor] of ((timer) * 5)) mod 2) + 1)
  if <touching [Avery] ?> then
    start sound [Squawk]
    change [bumps] by 1
    set [speed] to 1
    set x to -235
  end
end
hide
broadcast [next]

when I receive [finish]
stop [other scripts in sprite]
hide` },
      { name: 'Avery', from: 'Avery Walking', x: -120, y: -100, size: 42, rot: 'all around', vars: { 'speed y': 0, early: 0 }, sounds: ['Jump', 'Win'], code: `
when green flag clicked
go to x: -120 y: -100
point in direction 90
set [speed y] to 0
set [early] to 0
forever
  if <key [space] pressed?> then
    set [early] to 5
  else
    change [early] by -1
  end
  if <(y position) = -100> then
    if <key [down arrow] pressed?> then
      set [sliding] to 1
      point in direction 0
      set y to -121
    else
      if <(early) > 0> then
        set [speed y] to 14
        start sound [Jump]
      end
    end
  end
  if <<(sliding) = 1> and <not <key [down arrow] pressed?>>> then
    set [sliding] to 0
    point in direction 90
    set y to -100
  end
  if <(sliding) = 0> then
    fly
  end
end

define fly
change y by (speed y)
if <<key [space] pressed?> and <(speed y) > 0>> then
  change [speed y] by -1
else
  change [speed y] by -1.8
end
if <(y position) < -100> then
  set y to -100
  set [speed y] to 0
end
if <(y position) = -100> then
  switch costume to ((([floor] of ((distance) / 2)) mod 4) + 1)
end

when I receive [finish]
stop [other scripts in sprite]
set [sliding] to 0
point in direction 90
set y to -100
start sound [Win]
if <((seconds) + ((bumps) * 2)) < 36> then
  say (join [Gold run! Seconds: ] (seconds)) for 3 seconds
else
  say (join [Finished! Seconds: ] (seconds)) for 3 seconds
end
stop [all]` }
    ],
    steps: [
      { title: 'Give the world a speed', do: 'The stage holds speed. The right arrow adds a little, friction takes some away, and the distance grows by the speed.', code: 'set [speed] to ((speed) * (0.96))\nchange [distance] by ((speed) / 10)' },
      { title: 'Move the world, not Avery', do: 'Avery stays at x -120. The tree slides left at half the speed, so it looks far away.' },
      { title: 'Build the jump', do: 'Make a block called fly. It moves Avery by speed y, picks a gentle or a strong gravity, and lands at y -100.' },
      { title: 'Forgive early presses', do: 'Set early to 5 while space is down and let it fall by 1 after that. Jump on the ground whenever early is above 0.' },
      { title: 'Slide', do: 'While the down arrow is held on the ground, turn Avery to direction 0 and lower the body. Stand up when the key is let go.' },
      { title: 'Send the obstacles', do: 'On next, toss a coin for a trampoline or a toucan. It moves left by speed, and a touch costs nearly all the speed.' },
      { title: 'Finish and judge', do: 'At distance 600 send finish. Give gold when seconds plus 2 for each bump is under 36.' }
    ],
    hints: ['Avery floats after a slide? Set y back to -100 when the slide ends.', 'If a bump counts many times, the obstacle is still touching Avery. Move it to the far left at once.', 'If the runner stops the moment you let go of the arrow, friction is too strong. Try numbers between 0.9 and 0.98.'],
    play: [['is', 'v("speed") === 0 && v("distance") === 0', 'starts still'], ['down', 'right arrow'], ['wait', 0.8], ['is', 'v("speed") > 3 && s("Tree").x < 200', 'the arrow builds speed and the world moves'], ['up', 'right arrow'], ['is', '(window.sp = v("speed")) > 3', 'speed is kept'], ['wait', 0.5], ['is', 'v("speed") < window.sp && v("speed") > 1', 'friction slows it gently'], ['key', 'space', 0.3], ['is', 's("Avery").y > -40', 'jumps'], ['wait', 1.2], ['is', 's("Avery").y === -100', 'lands'], ['down', 'down arrow'], ['wait', 0.2], ['is', 'v("sliding") === 1 && s("Avery").y === -121 && s("Avery").dir === 0', 'slides'], ['up', 'down arrow'], ['wait', 0.1], ['is', 'v("sliding") === 0 && s("Avery").y === -100', 'stands up'], ['down', 'right arrow'], ['wait', 20], ['is', 'v("bumps") > 2 && v("distance") < 599', 'running without care costs bumps'], ['flag'], ['wait', 1.4], ['key', 'space', 0.25], ['shot'], ['set', 'distance', 599.9], ['wait', 0.3], ['is', 's("Avery").saying.startsWith("Gold run")', 'a fast run wins gold'], ['wait', 3.5], ['flag'], ['is', 'v("distance") < 1 && v("bumps") === 0', 'plays again cleanly']]
  },
  questions: [
    { l: 1, q: 'What does friction do to a moving sprite?', a: ['It takes away part of the speed', 'It makes the sprite jump', 'It turns the sprite around', 'It adds speed on every pass'], why: 'Friction makes a sprite slow down little by little.' },
    { l: 1, q: 'Which line is friction?', a: ['set speed to speed * 0.9', 'set speed to 0', 'change speed by 2', 'set speed to speed * 2'], why: 'Multiplying by a number under 1 keeps most of the speed and loses a little.' },
    { l: 1, q: 'Why do many games pull harder when the hero falls?', a: ['The jump feels quick and sharp', 'The hero can never land', 'The jump goes twice as high', 'The computer needs less work'], why: 'A slow fall feels floaty and leaves the player waiting.' },
    { l: 1, q: 'What does a jump buffer remember?', a: ['A key pressed a moment ago', 'The highest score so far', 'The name of the player', 'The color of the ground'], why: 'It keeps an early press alive until the sprite lands.' },
    { l: 2, q: 'What is the speed after this?', code: 'set [speed] to 80\nrepeat 3\n  set [speed] to ((speed) * (0.5))\nend', prove: ['v("speed")'], a: ['10', '40', '0', '78.5'], why: 'Half of 80 is 40, then 20, then 10.' },
    { l: 2, q: 'The sprite is rising with speed y 6 and space is not pressed. What is speed y next?', code: 'if <<key [space] pressed?> and <(speed y) > 0>> then\n  change [speed y] by -1\nelse\n  change [speed y] by -2\nend', proof: 'set [speed y] to 6\nif <<key [space] pressed?> and <(speed y) > 0>> then\n  change [speed y] by -1\nelse\n  change [speed y] by -2\nend', prove: ['v("speed y")'], a: ['4', '5', '6', '3'], why: 'The key is up, so the and test is false and the else part takes 2.' },
    { l: 2, q: 'The player lets go of the arrow key. What does the runner do?', code: 'forever\n  if <key [right arrow] pressed?> then\n    change [speed] by 1\n  end\n  set [speed] to ((speed) * (0.9))\n  change x by (speed)\nend', a: ['Slides on and slows down', 'Stops at once', 'Keeps the same speed for ever', 'Runs backward'], why: 'Friction is outside the if, so it works on every pass and the speed fades.' },
    { l: 2, q: 'early is 5 when the key is let go. The sprite lands 3 passes later. Does it jump?', code: 'change [early] by -1\nif <(early) > 0> then\n  set [speed y] to 14\nend', a: ['Yes, early is still above 0', 'No, the key is not down', 'No, early is already 0', 'Yes, but only half as high'], why: 'After 3 passes early is 2, and 2 is above 0.' },
    { l: 2, q: 'Push adds 1 each pass, then friction keeps 0.9. The speed is exactly 9. What happens next?', code: 'change [speed] by 1\nset [speed] to ((speed) * (0.9))', proof: 'set [speed] to 9\nchange [speed] by 1\nset [speed] to ((speed) * (0.9))\nif <(speed) = 9> then\n  set [speed] to [It stays at 9]\nend', prove: ['v("speed")'], a: ['It stays at 9', 'It grows to 10', 'It drops to 8', 'It drops to 0'], why: '9 plus 1 is 10, and 10 times 0.9 is 9 again. That is the top speed.' },
    { l: 3, q: 'Every jump has the same height, however long space is held. Why?', code: 'if <key [space] pressed?> then\n  set [speed y] to 14\nend\nchange [speed y] by -1', a: ['Gravity never looks at the key', 'The speed 14 is too small', 'The space key cannot be held', 'Gravity is not a variable'], why: 'To change the height, gravity must depend on whether the key is still down.' },
    { l: 3, q: 'The runner gets faster for ever, even with no key pressed. Which number is the bug?', code: 'set [speed] to ((speed) * (1.05))\nchange x by (speed)', a: ['1.05 should be under 1', '1.05 should be 2', 'speed should start at 100', 'x should change by 1.05'], why: 'Multiplying by more than 1 makes the speed grow on every pass.' },
    { l: 3, q: 'How many passes until the speed is below 2?', code: 'set [speed] to 16\nset [passes] to 0\nrepeat until <(speed) < 2>\n  set [speed] to ((speed) / 2)\n  change [passes] by 1\nend', prove: ['v("passes")'], a: ['4', '3', '8', '14'], why: '16, 8, 4, 2, 1. At 2 the test is false, so a fourth pass is needed.' },
    { l: 3, q: 'You want a tap to hop and a hold to leap. Which design works?', a: ['Weak gravity while rising and held', 'Strong gravity while rising and held', 'A new jump on every pass while held', 'A longer wait before every jump'], why: 'The weak pull lets the hold keep its up speed for longer.' },
    { l: 3, q: 'A bump should slow the runner but not feel unfair. What is the best rule?', a: ['Cut the speed and clear the obstacle', 'Cut the speed on every pass while touching', 'End the whole race after one bump', 'Do nothing but play a sound'], why: 'Clearing the obstacle makes one bump count once, and the lost speed is a fair price.' }
  ]
}
