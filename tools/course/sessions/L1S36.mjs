export default {
  id: 'L1S36', title: 'Aim and shoot', concept: 'Aiming at the mouse, and a shot that flies until it hits or leaves',
  goals: ['I can aim a shot at the mouse-pointer.', 'I can make a shot fly until it hits something or leaves the stage.', 'I can allow only one shot at a time.'],
  hook: 'Throw a paper ball into the bin. First you look, then you throw. Once the ball is in the air you cannot change its path. A shot in Scratch works in the same order.',
  explain: [
    "A shot has three parts: **start, aim, fly**. Go to the thrower, point towards the mouse-pointer, then move in a loop. Aim **before** the loop. If the aim is inside the loop, the shot follows the mouse like a pet.",
    "A shot can end in two ways: it hits something, or it leaves. **repeat until touching edge** covers the second case, and an **if** inside the loop covers the first one.",
    "**One shot at a time** comes for free if the whole flight is in one script under a key hat. While that script is still running, pressing the key again does not start it a second time.",
    "When two sprites react to the same hit, let the shot stay for a tiny moment before it hides. If it hides too early, the target finds nothing to touch."
  ],
  why: 'Snowballs, basketballs, water hoses and magic sparks all use start, aim and fly. Learn it once and you can build many games.',
  blocks: ['point towards [mouse-pointer]', 'repeat until <>', 'touching ()?', 'move () steps', 'go to x: () y: ()', 'show', 'hide'],
  examples: [
    { title: 'Kick at the pointer', code: 'when [space] key pressed\ngo to [Player]\npoint towards [mouse-pointer]\nshow\nrepeat until <touching [edge] ?>\n  move 10 steps\nend\nhide', note: 'Start, aim, fly, gone.' },
    { title: 'The bucket notices the drop', code: 'when green flag clicked\nforever\n  wait until <touching [Drop] ?>\n  start sound [Water Drop]\n  change [score] by 1\n  wait until <not <touching [Drop] ?>>\nend', note: 'This is the target. It counts each hit once.' },
    { title: 'A thrower that looks', code: 'when green flag clicked\nset rotation style [all around]\nforever\n  point towards [mouse-pointer]\nend', note: 'Turning towards the mouse shows the player where the next shot will go.' }
  ],
  vocab: ['Aim: to choose the direction before the shot.', 'Projectile: something that flies after it was thrown or shot.', 'Cooldown: the time until you can shoot again.'],
  teach: ['Act it out with a paper ball: stand at the thrower, look at the target, throw. Write the three words start, aim, fly.', 'Move point towards into the loop and shoot. Let the child describe the new behavior and put the block back.', 'Remove the if for the hit and watch the shot fly straight through the target. Ask what is missing.', 'Press the key very fast and count the shots in the air. Explain that the script is busy until the flight is over.'],
  watch: ['The shot starts where the last one ended, because go to the thrower is missing.', 'point towards sits inside the loop, so the shot turns with the mouse.', 'The shot hides at the moment of the hit and the target misses it. Wait a tiny moment first.'],
  ask: ['In which order do start, aim and fly come? Start, then aim, then fly.', 'Why does repeat until need the edge? So a miss has an end as well.', 'Why can there be only one shot in the air? The script is still running, so the key does not start it again.'],
  support: 'Print the words start, aim, fly on three cards. The child sorts the blocks under the cards and then joins them.',
  stretch: 'Add a cooldown bar: a sprite that shrinks to nothing after each shot and grows back in one second. You can shoot only when it is full.',
  homework: 'Throw a rolled-up sock at a basket ten times from the same spot. Which mistakes did you make in the aim, and which in the power?',
  easy: {
    title: 'Snowball Throw', story: 'The snowman slides up and down and laughs at the penguin. Aim well and knock his hat with a snowball.', how: 'Aim with the mouse. Press space to throw.',
    backdrops: ['Winter'], vars: { hits: 0 }, show: ['hits'],
    sprites: [
      { name: 'Snowman', x: 170, y: 0, size: 75, sounds: ['Squish Pop'], give: 'when green flag clicked\ngo to x: 170 y: 0\nforever\n  glide 1.5 secs to x: 170 y: 70\n  glide 1.5 secs to x: 170 y: -80\nend', code: `
when green flag clicked
set [hits] to 0
forever
  wait until <touching [Snowball] ?>
  start sound [Squish Pop]
  change [hits] by 1
  turn right 20 degrees
  wait 0.2 seconds
  turn left 20 degrees
  wait until <not <touching [Snowball] ?>>
end` },
      { name: 'Penguin', from: 'Penguin 2', x: -180, y: -90, size: 70, costume: 'penguin2-c' },
      { name: 'Snowball', from: 'Baseball', x: -160, y: -80, size: 60, visible: false, sounds: ['Low Whoosh'], code: `
when green flag clicked
hide

when [space] key pressed
go to x: -150 y: -80
point towards [mouse-pointer]
show
start sound [Low Whoosh]
repeat until <touching [edge] ?>
  move 12 steps
  if <touching [Snowman] ?> then
    wait 0.1 seconds
    hide
    go to x: 240 y: 170
  end
end
hide` }
    ],
    steps: [
      { title: 'Start', do: 'When space is pressed, send the snowball to the penguin and show it.' },
      { title: 'Aim', do: 'Point towards the mouse-pointer once, before the ball flies.', code: 'go to x: -150 y: -80\npoint towards [mouse-pointer]\nshow' },
      { title: 'Fly', do: 'Repeat until touching edge: move 12 steps. After the loop, hide the ball.', code: 'repeat until <touching [edge] ?>\n  move 12 steps\nend\nhide' },
      { title: 'Hit', do: 'Inside the loop, check for the snowman. Wait a tiny moment, hide the ball and send it to the corner, so the loop ends.' },
      { title: 'Count', do: 'The snowman waits for the snowball, adds 1 to hits and wobbles. Then it waits until the ball is gone.' }
    ],
    play: [['is', 'v("hits") === 0 && !s("Snowball").visible', 'starts without a ball'], ['mouse', -150, 100], ['key', 'space'], ['wait', 0.2], ['is', 's("Snowball").visible && Math.abs(s("Snowball").x + 150) < 3 && s("Snowball").y > -60', 'flies to the mouse'], ['wait', 1.5], ['is', '!s("Snowball").visible && v("hits") === 0', 'a miss ends at the edge'], ['mouse', 170, 0], ['key', 'space'], ['wait', 0.35], ['shot'], ['wait', 2], ['is', '!s("Snowball").visible', 'the flight is over'], ['key', 'space'], ['wait', 0.1], ['put', 'Snowball', 120, 0], ['put', 'Snowman', 170, 0], ['set', 'hits', 0], ['wait', 0], ['wait', 1.5], ['is', 'v("hits") <= 1', 'a hit counts at most once']]
  },
  tough: {
    title: 'Castle Defense', story: 'Goblins and bats want to sneak through the magic fence and steal the birthday cake. The wizard girl sends them home with sparks. Each touch makes the fence weaker.', how: 'Aim with the mouse and press space to send a spark. Goblins give 2 points, fast bats 5. Reach 30 points before the fence is used up.',
    backdrops: ['Castle 2', 'Castle 1', 'Castle 3'], vars: { score: 0, fence: 5 }, show: ['score', 'fence'],
    sprites: [
      { name: 'Fence', from: 'Line', x: -140, y: 0, size: 72, dir: 0, code: `
when green flag clicked
show
forever
  set [color] effect to 150
  set [ghost] effect to (80 - ((fence) * 16))
end

when backdrop switches to [Castle 1]
hide

when backdrop switches to [Castle 3]
hide` },
      { name: 'Cake', from: 'Cake', x: -190, y: -148, size: 55 },
      ...[
        ['Goblin', 'Goblin', 45, 'y: -110', '1.0 to 2.5', 2.5, 2, 'Magic Spell', 'next costume'],
        ['Bat', 'Bat', 45, 'y: (pick random -20 to 130)', '2.0 to 5.0', 4.5, 5, 'Fairydust', 'next costume']
      ].map(([name, from, size, y, range, speed, value, snd]) => ({ name, from, x: 215, y: name === 'Bat' ? 80 : -110, size, rot: 'left-right', dir: name === 'Goblin' ? 90 : 90, sounds: [snd, 'Clang'], code: `
when green flag clicked
forever
  hide
  go to x: 225 ${y}
  wait (pick random ${range}) seconds
  show
  repeat until <(x position) < -125>
    change x by -${speed}
    if <touching [Spark] ?> then
      start sound [${snd}]
      change [score] by ${value}
      hide
      set x to -220
    end
  end
  if <touching [Fence] ?> then
    start sound [Clang]
    change [fence] by -1
  end
end

when green flag clicked
forever
  next costume
  wait 0.15 seconds
end

when backdrop switches to [Castle 1]
stop [other scripts in sprite]
hide

when backdrop switches to [Castle 3]
stop [other scripts in sprite]
hide` })),
      { name: 'Wizard', from: 'Wizard Girl', x: -195, y: -55, size: 70, sounds: ['Triumph', 'Lose'], code: `
when green flag clicked
switch backdrop to [Castle 2]
set [score] to 0
set [fence] to 5
say [Aim with the mouse!] for 2 seconds

when green flag clicked
wait 0.1 seconds
wait until <(score) > 29>
switch backdrop to [Castle 1]
start sound [Triumph]
say [The gate is safe. Cake for everyone!]

when green flag clicked
wait 0.1 seconds
wait until <(fence) < 1>
switch backdrop to [Castle 3]
start sound [Lose]
say [They got the cake! Click the flag.]` },
      { name: 'Spark', from: 'Star', x: -165, y: -40, size: 60, visible: false, sounds: ['Wand'], code: `
when green flag clicked
hide

when [space] key pressed
if <(backdrop name) = [Castle 2]> then
  go to x: -165 y: -40
  point towards [mouse-pointer]
  show
  start sound [Wand]
  repeat until <touching [edge] ?>
    move 12 steps
    if <touching [Goblin] ?> then
      wait 0.1 seconds
      hide
      go to x: 240 y: 170
    end
    if <touching [Bat] ?> then
      wait 0.1 seconds
      hide
      go to x: 240 y: 170
    end
  end
  hide
end` }
    ],
    steps: [
      { title: 'Send a spark', do: 'Start at the wizard, aim at the mouse once and fly until the edge. All of it goes under one key hat, so only one spark can fly.' },
      { title: 'March the goblin', do: 'It hides, waits a random time on the right, shows and walks left until its x is less than -125.' },
      { title: 'Notice the spark', do: 'Inside the walk, check for the spark. Add the points, hide and jump behind the fence, so the walking loop ends.', code: 'if <touching [Spark] ?> then\n  change [score] by 2\n  hide\n  set x to -220\nend' },
      { title: 'Damage the fence', do: 'After the walk, ask if the goblin touches the fence. A hidden goblin touches nothing, so only real visitors count.' },
      { title: 'Add the bat', do: 'Duplicate the goblin. The bat comes later, is faster, starts at a random height and gives 5 points.' },
      { title: 'Show the damage', do: 'The fence gets paler with each hit. Compute its ghost effect from the variable fence.', code: 'set [ghost] effect to (80 - ((fence) * 16))' },
      { title: 'Win and lose', do: 'The wizard waits for more than 29 points in one script and for less than 1 fence in another. Use two backdrops.' }
    ],
    hints: ['Spark flies through a goblin? The spark hides before the goblin has looked. Give it a wait of 0.1 before it hides.', 'If a goblin that was sent home still costs a fence point, check that it is hidden before it jumps.', 'Aim a little in front of a bat. It moves on while the spark is flying.'],
    play: [['is', 'v("score") === 0 && v("fence") === 5 && !s("Goblin").visible', 'starts fresh'], ['mouse', -165, 100], ['key', 'space'], ['wait', 0.2], ['is', 's("Spark").visible && Math.abs(s("Spark").x + 165) < 3', 'flies to the mouse'], ['wait', 2.5], ['is', '!s("Spark").visible', 'a miss ends'], ['is', 's("Goblin").visible', 'the goblin has come'], ['put', 'Goblin', 60, -110], ['put', 'Bat', 120, 90], ['mouse', 60, -110], ['key', 'space'], ['wait', 0.3], ['shot'], ['wait', 0.8], ['is', 'v("score") === 2 && !s("Spark").visible', 'one goblin, 2 points'], ['is', 'v("fence") === 5', 'a goblin sent home does no damage'], ['wait', 3.5], ['put', 'Bat', 215, 100], ['set', 'fence', 5], ['put', 'Goblin', -115, -110], ['wait', 0.5], ['is', 'v("fence") === 4', 'the fence loses one'], ['set', 'score', 30], ['wait', 0.2], ['is', 'backdrop() === "Castle 1" && !s("Goblin").visible && !s("Bat").visible', 'wins at 30'], ['key', 'space'], ['wait', 0.2], ['is', '!s("Spark").visible', 'no sparks after the end'], ['flag'], ['is', 'v("score") === 0 && v("fence") === 5 && backdrop() === "Castle 2" && s("Fence").visible', 'plays again'], ['wait', 0.3], ['set', 'fence', 0], ['wait', 0.2], ['is', 'backdrop() === "Castle 3" && s("Wizard").saying.startsWith("They got the cake")', 'loses without a fence']]
  },
  questions: [
    { l: 1, q: 'What does aiming do?', a: ['It chooses the direction', 'It chooses the speed', 'It chooses the sound', 'It chooses the score'], why: 'After aiming, the shot points to where it should fly.' },
    { l: 1, q: 'Which block aims a shot at the mouse?', a: ['point towards mouse-pointer', 'go to mouse-pointer', 'distance to mouse-pointer', 'touching mouse-pointer?'], why: 'It turns the sprite in the direction of the pointer.' },
    { l: 1, q: 'What is a projectile?', a: ['Something that flies after a throw', 'Something that throws a ball', 'A sprite that never moves', 'The place where a game starts'], why: 'Balls, arrows and sparks are projectiles.' },
    { l: 1, q: 'In which order does a good shot work?', a: ['Start, aim, fly', 'Fly, aim, start', 'Aim, fly, start', 'Fly, start, aim'], why: 'It has to be at the thrower first, then turn, then move.' },
    { l: 2, q: 'How does this ball fly?', code: 'when [space] key pressed\ngo to [Player]\nrepeat until <touching [edge] ?>\n  point towards [mouse-pointer]\n  move 8 steps\nend', a: ['It follows the mouse in the air', 'It flies straight to one spot', 'It stays at the player', 'It flies away from the mouse'], why: 'The aim is inside the loop, so it is renewed in every round.' },
    { l: 2, q: 'The sprite starts in the middle. Where is it after this?', code: 'when green flag clicked\ngo to x: 0 y: 0\npoint in direction 90\nrepeat 6\n  move 12 steps\n  if <(x position) > 40> then\n    go to x: -100 y: 0\n  end\nend\nset x to (round (x position))', prove: ['s("Cat").x'], a: ['-76', '72', '-100', '-28'], why: '12, 24, 36, then 48 is above 40, so it goes to -100. Two more moves make -76.' },
    { l: 2, q: 'The second shot starts at the right side of the stage. What is missing?', code: 'when [space] key pressed\nshow\npoint towards [mouse-pointer]\nrepeat until <touching [edge] ?>\n  move 10 steps\nend\nhide', a: ['go to the thrower at the start', 'a wait at the end of the script', 'a second show after the loop', 'point in direction 90 at the end'], why: 'The shot begins where the last one ended.' },
    { l: 2, q: 'You press space again while the ball is still flying. What happens?', code: 'when [space] key pressed\ngo to x: -200 y: 0\nglide 2 secs to x: 200 y: 0', a: ['Nothing, the script is still busy', 'A second ball appears', 'The ball jumps back to the start', 'The ball flies twice as fast'], why: 'A key hat does not start its script again while it is still running.' },
    { l: 2, q: 'Why does a missed shot need touching edge?', a: ['So that the flight comes to an end', 'So that the target gets a point', 'So that the ball flies faster', 'So that the aim becomes better'], why: 'Without it the loop would never stop after a miss, and you could not shoot again.' },
    { l: 3, q: 'Sometimes the spark vanishes but the ghost does not react. Why?', code: 'repeat until <touching [edge] ?>\n  move 10 steps\n  if <touching [Ghost] ?> then\n    hide\n    go to x: 240 y: 0\n  end\nend', a: ['The spark is gone before the ghost looks', 'The spark is too big for the ghost', 'The ghost must be a clone to react', 'The loop ends before the spark moves'], why: 'Keep the spark there for a tiny wait before it hides.' },
    { l: 3, q: 'A goblin hides after a hit and is moved behind the fence. Why does the fence lose no point?', code: 'repeat until <(x position) < -125>\n  change x by -2\n  if <touching [Spark] ?> then\n    hide\n    set x to -220\n  end\nend\nif <touching [Fence] ?> then\n  change [fence] by -1\nend', a: ['A hidden sprite touches nothing', 'The last if is never reached', 'The fence counts only bats', 'x -220 is not on the stage'], why: 'The last if runs, but the goblin is hidden, so its answer is false.' },
    { l: 3, q: 'A target crosses the stage at 4 steps per round, the ball at 12. You aim exactly at the target, far away. Where does the ball pass?', a: ['Behind the target', 'In front of the target', 'Always through its middle', 'It turns and follows it'], why: 'While the ball flies, the target moves on. You have to aim in front of it.' },
    { l: 3, q: 'How many times does the shot move?', code: 'when green flag clicked\nset [moves] to 0\nset x to 0\npoint in direction 90\nrepeat until <(x position) > 99>\n  move 25 steps\n  change [moves] by 1\n  if <(x position) > 60> then\n    set x to 200\n  end\nend', prove: ['v("moves")'], a: ['3', '4', '8', '5'], why: 'After the third move x is 75, so it is set to 200. That ends the loop.' },
    { l: 3, q: 'You want exactly 3 shots per game, one at a time. Which design is best?', a: ['A shots variable, checked at the start', 'Three copies of the ball sprite', 'A repeat 3 around the flight', 'A wait 3 after each shot'], why: 'If shots is above 0, take one away and fly. A repeat 3 would fire all three from one press.' }
  ]
}
