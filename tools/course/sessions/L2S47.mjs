export default {
  id: 'L2S47', title: 'Capstone: core mechanic', concept: 'One strong mechanic, tested alone and tuned with variables',
  goals: ['I can name the one action that my game is about.', 'I can test this action alone, with no enemies and no score.', 'I can put every important number into a variable and tune it.'],
  hook: 'Take away the levels, the music and the enemies of your favorite game. Only the hero and one move are left. If that is still fun for a minute, you have found the secret of the game.',
  explain: [
    "The **core mechanic** is the action a player repeats all the time: swing, flip, stack, slide. One good mechanic is worth more than ten weak ones.",
    "Test it in an empty room first, a **toy box**. No enemies, no points, no win. Ask one question: do I want to do it again? If not, change it now, while the project is still small.",
    "Put the feel into **tuning variables**: rope length, pull, speed, gap. Then you change one number on the stage and try again. You do not have to search for a 7 in twenty scripts.",
    "Only then add danger. Every danger should make the player use the mechanic. In a flip game, spikes on the floor say \"flip now\", and spikes on the ceiling say \"flip back\"."
  ],
  why: 'Studios build many tiny toys with gray boxes before they start a real game. They throw most of them away and keep the one nobody can stop playing.',
  blocks: ['set () to ()', '() * ()', 'point in direction ()', 'create clone of ()', 'touching ()?', 'wait until <>', '<> and <>'],
  examples: [
    { title: 'A swing from one sum', code: 'when green flag clicked\nset [t] to 0\nset [rope] to 120\nforever\n  change [t] by 4\n  set [angle] to (([sin] of (t)) * 50)\n  go to x: ((rope) * ([sin] of (angle))) y: ((100) - ((rope) * ([cos] of (angle))))\nend', note: 'sin makes the angle go smoothly from -50 to 50 and back.' },
    { title: 'Turn gravity around', code: 'if <<key [space] pressed?> and <(standing) = 1>> then\n  set [way] to ((way) * -1)\nend\nchange [speed y] by ((way) * (pull))', note: 'way is -1 for down and 1 for up. Two short lines are the whole mechanic.' },
    { title: 'Tune while it runs', code: 'when [up arrow] key pressed\nif <(pull) < 2> then\n  change [pull] by 0.1\nend', note: 'Show pull on the stage and write down the value that feels best.' }
  ],
  vocab: ['Core mechanic: the action the whole game is built around.', 'Toy box: an empty test room for one mechanic.', 'Tuning variable: a number that you change to improve the feel.', 'Prototype: a quick first version made for learning, not for show.'],
  teach: ['Name three well known playground games and find the one action in each: run, hide, balance.', 'Let the class play the swing for one minute with no goal at all. Watch who invents a goal without being asked.', 'Give every pair another value for the rope. Compare and vote for the best feel.', 'Add one spike to the flip room. Ask what it makes the player do. Then place one that does not need a flip and discuss.'],
  watch: ['Enemies, shop and music come before the mechanic feels good. Take them out and go back to the empty room.', 'The same number is typed in five blocks. Replace all of them by one variable.', 'Flipping works in the air, and players float in the middle for ever. Allow it only from a surface.'],
  ask: ['Which action does your player repeat most? That is the core mechanic.', 'Why test without enemies? So you feel the move itself and nothing hides its problems.', 'What should every danger do? Make the player use the mechanic.'],
  support: 'Give a flip room with fixed numbers. The child replaces them one by one with variables and tunes them.',
  stretch: 'Combine two of your variables: let the pull grow slowly with the speed, so late flips feel sharper.',
  homework: 'Write down one action for your own game and three numbers that change how it feels.',
  easy: {
    title: 'Grapple Swing', story: 'Nano hangs from a balloon in the desert. There is nothing to win. Swing, let go, fly, and find the rope length that feels best.', how: 'Space lets go. Space again grabs the rope. Up and down arrows change the rope.',
    backdrops: ['Desert'], vars: { rope: 150, t: 0, angle: 0, holding: 1, far: 0, best: 0 }, show: ['rope', 'far', 'best'],
    sprites: [
      { name: 'Balloon', from: 'Balloon1', x: 0, y: 130, size: 70, code: `
when green flag clicked
go to x: 0 y: 130` },
      { name: 'Nano', from: 'Nano', x: 0, y: -40, size: 45, rot: 'left-right', sounds: ['Whiz', 'Pop'], vars: { 'speed x': 0, 'speed y': 0, 'old x': 0, 'old y': 0 }, code: `
when green flag clicked
set [rope] to 150
set [best] to 0
set [far] to 0
set [t] to 0
set [holding] to 1
set pen color to [#7a4a22]
set pen size to 4
forever
  if <(holding) = 1> then
    swing
  end
  if <(holding) = 0> then
    fly
  end
end

define swing
set [old x] to (x position)
set [old y] to (y position)
change [t] by ((50) / ([sqrt] of (rope)))
set [angle] to (([sin] of (t)) * 55)
draw rope
set [speed x] to ((x position) - (old x))
set [speed y] to ((y position) - (old y))

define draw rope :: fast
erase all
pen up
go to x: 0 y: 100
pen down
go to x: ((rope) * ([sin] of (angle))) y: ((100) - ((rope) * ([cos] of (angle))))
pen up

define fly
change [speed y] by -0.6
change x by (speed x)
change y by (speed y)
if <(y position) < -130> then
  set y to -130
  set [holding] to 2
  set [far] to (round ([abs] of (x position)))
  start sound [Pop]
  if <(far) > (best)> then
    set [best] to (far)
  end
end

when [space] key pressed
if <(holding) = 1> then
  set [holding] to 0
  erase all
  start sound [Whiz]
else
  if <(holding) = 2> then
    set [t] to 0
    set [angle] to 0
    draw rope
    set [holding] to 1
  end
end

when [up arrow] key pressed
if <(rope) > 90> then
  change [rope] by -10
end

when [down arrow] key pressed
if <(rope) < 190> then
  change [rope] by 10
end` }
    ],
    steps: [
      { title: 'Make the angle swing', do: 'Raise t all the time. The angle is sin of t times 55, so it swings softly to both sides.', code: 'set [angle] to (([sin] of (t)) * 55)' },
      { title: 'Hang on the rope', do: 'Place Nano with sin and cos of the angle, a rope length away from the balloon. Draw the rope with the pen.' },
      { title: 'Know your speed', do: 'Speed is the new place minus the old place. Save it on every pass.' },
      { title: 'Let go', do: 'Space sets holding to 0. Now Nano flies with the last speed, and gravity pulls.' },
      { title: 'Tune it', do: 'Up and down arrows change the rope. Write down which length feels best and which one flies farthest.' }
    ],
    play: [['is', 'v("holding") === 1 && v("best") === 0', 'hangs on the rope'], ['wait', 0.55], ['shot'], ['is', 'Math.abs(Math.hypot(s("Nano").x, s("Nano").y - 100) - 150) < 1', 'the rope keeps its length'], ['wait', 2], ['is', 'Math.abs(s("Nano").x) < 130 && s("Nano").y < 60', 'swings between two sides'], ['key', 'down arrow'], ['is', 'v("rope") === 160', 'the rope can be tuned'], ['key', 'space'], ['wait', 0.1], ['is', 'v("holding") === 0', 'lets go'], ['wait', 2.5], ['is', 'v("holding") === 2 && s("Nano").y === -130 && v("far") >= 0', 'lands'], ['key', 'space'], ['wait', 0.2], ['is', 'v("holding") === 1 && s("Nano").y < -30', 'grabs the rope again'], ['flag'], ['is', 'v("rope") === 150 && v("holding") === 1 && v("best") === 0', 'resets']]
  },
  tough: {
    title: 'Gravity Flip Runner', story: 'A robot races through a neon tunnel full of pointy hats. It cannot jump. It can only turn gravity around and run on the ceiling.', how: 'Space flips gravity while the robot is standing. Reach 1000. Crystals in the middle are worth 25. After the end press space to run again.',
    backdrops: ['Neon Tunnel'], vars: { speed: 6, pull: 1.1, gap: 1.4, way: -1, distance: 0, lives: 3, best: 0, state: 'run' }, show: ['distance', 'lives', 'best'],
    stage: { code: `
when green flag clicked
broadcast [start]

when I receive [start]
set [state] to [run]
set [speed] to 6
set [pull] to 1.1
set [gap] to 1.4
set [distance] to 0
set [lives] to 3
repeat until <not <(state) = [run]>>
  wait 0.1 seconds
  change [distance] by ((round ((speed) * 3)) / 10)
  set [speed] to ((6) + ((distance) / 250))
  set [gap] to ((1.4) - ((distance) / 2200))
  if <(distance) > 999> then
    set [distance] to 1000
    set [state] to [won]
  end
  if <(lives) < 1> then
    set [state] to [lost]
  end
end
if <(distance) > (best)> then
  set [best] to (round (distance))
end
broadcast [end run]` },
    sprites: [
      { name: 'Floor', from: 'Line', x: 0, y: -150, size: 100, code: `
when green flag clicked
go to x: 0 y: -150
set [color] effect to 100` },
      { name: 'Ceiling', from: 'Line', x: 0, y: 150, size: 100, code: `
when green flag clicked
go to x: 0 y: 150
set [color] effect to 160` },
      { name: 'Hat', from: 'Wizard Hat', x: 120, y: -116, size: 45, visible: false, vars: { side: -1 }, code: `
when green flag clicked
hide

when I receive [start]
hide
wait 0.8 seconds
repeat until <not <(state) = [run]>>
  set [side] to (((pick random 0 to 1) * 2) - 1)
  create clone of [myself]
  if <<(distance) > 300> and <(pick random 1 to 3) = 1>> then
    wait 0.12 seconds
    create clone of [myself]
  end
  wait (gap) seconds
end

when I start as a clone
go to x: 230 y: ((side) * 116)
point in direction ((side) * -90)
show
repeat until <<(x position) < -220> or <not <(state) = [run]>>>
  change x by ((0) - (speed))
end
delete this clone` },
      { name: 'Crystal', from: 'Crystal', x: 200, y: 0, size: 110, visible: false, sounds: ['Collect'], code: `
when I receive [start]
hide
wait 2 seconds
repeat until <not <(state) = [run]>>
  go to x: 230 y: (pick random -40 to 40)
  show
  repeat until <<(x position) < -220> or <not <(state) = [run]>>>
    change x by ((0) - (speed))
    if <touching [Robot] ?> then
      start sound [Collect]
      change [distance] by 25
      set x to -230
    end
  end
  hide
  wait (pick random 1.0 to 2.5) seconds
end
hide` },
      { name: 'Robot', from: 'Retro Robot', x: -130, y: -113, size: 35, costumes: ['Retro Robot a', 'Retro Robot b'], sounds: ['Teleport', 'Oops', 'Win', 'Lose'], vars: { 'speed y': 0, standing: 1 }, code: `
when I receive [start]
say []
clear graphic effects
set [way] to -1
set [speed y] to 0
set [standing] to 1
point in direction 90
go to x: -130 y: -113
repeat until <not <(state) = [run]>>
  fall
  spin
end

define fall
change [speed y] by ((way) * (pull))
change y by (speed y)
set [standing] to 0
if <((y position) * (way)) > 112> then
  set y to ((way) * 113)
  set [speed y] to 0
  set [standing] to 1
end

define spin
if <not <(direction) = ((way) * -90)>> then
  turn right 30 degrees
end

when I receive [start]
wait until <not <key [space] pressed?>>
repeat until <not <(state) = [run]>>
  if <<key [space] pressed?> and <(standing) = 1>> then
    set [way] to ((way) * -1)
    set [standing] to 0
    start sound [Teleport]
    wait until <not <key [space] pressed?>>
  end
  wait 0 seconds
end

when I receive [start]
repeat until <not <(state) = [run]>>
  if <touching [Hat] ?> then
    change [lives] by -1
    start sound [Oops]
    repeat 6
      set [ghost] effect to 70
      wait 0.1 seconds
      set [ghost] effect to 0
      wait 0.1 seconds
    end
  end
  wait 0 seconds
end

when I receive [end run]
clear graphic effects
if <(state) = [won]> then
  start sound [Win]
  say [Out of the tunnel! Space runs again.]
else
  start sound [Lose]
  say (join (join [You reached ] (round (distance))) [. Space runs again.])
end
wait 0.5 seconds
wait until <not <key [space] pressed?>>
wait until <key [space] pressed?>
broadcast [start]` }
    ],
    steps: [
      { title: 'Test the flip alone', do: 'Build only the robot. Gravity is way times pull. Space turns way around, but only when the robot stands.', code: 'set [way] to ((way) * -1)' },
      { title: 'Two floors', do: 'Stop at 113 when way is 1 and at -113 when way is -1. One test can do both if you multiply y by way.', code: 'if <((y position) * (way)) > 112> then\n  set y to ((way) * 113)\nend' },
      { title: 'Spin into it', do: 'Turn the robot by 30 degrees each pass until its feet point to the new floor.' },
      { title: 'Tune before you go on', do: 'Play the empty room for a minute. Change pull until the flip feels quick but not nervous.' },
      { title: 'Send the hats', do: 'Clones pick a side, stand on it and move left by speed. Some hats come in pairs later.' },
      { title: 'Make it harder by numbers', do: 'The stage raises speed and shrinks gap from the distance. No other script needs to change.' },
      { title: 'Reward the flip', do: 'Crystals fly in the middle, so you can only take them while flipping.' },
      { title: 'End and run again', do: 'Three hits lose, 1000 wins. Keep the best distance and start again with space.' }
    ],
    hints: ['If one press flips many times, wait until space is let go after a flip.', 'The robot lies on its side? Its turns must add up to 180. Six turns of 30 do.', 'If hats stay on the stage after the end, the loop of the clones does not look at state.'],
    play: [['is', 'v("state") === "run" && v("lives") === 3 && s("Robot").y === -113', 'runs on the floor'], ['key', 'space', 0.07], ['wait', 0.15], ['is', 'v("way") === 1 && s("Robot").y > -113', 'gravity is turned around'], ['key', 'space', 0.07], ['is', 'v("way") === 1', 'no second flip in the air'], ['wait', 1], ['is', 's("Robot").y === 113 && s("Robot").dir === -90', 'stands on the ceiling with its feet up'], ['key', 'space', 0.07], ['wait', 1.2], ['is', 's("Robot").y === -113 && s("Robot").dir === 90', 'and back again'], ['wait', 0.6], ['is', 'clones("Hat") >= 1 && all("Hat").every((h) => Math.abs(h.y) === 116)', 'hats stand on both sides'], ['set', 'lives', 3], ['set', 'distance', 500], ['wait', 0.2], ['is', 'v("speed") > 7.9 && v("gap") < 1.2', 'faster and closer with the distance'], ['set', 'lives', 0], ['wait', 0.3], ['is', 'v("state") === "lost" && v("best") >= 500 && s("Robot").saying.startsWith("You reached")', 'loses and keeps the best'], ['wait', 0.5], ['is', 'clones("Hat") === 0', 'the tunnel is empty'], ['wait', 0.4], ['key', 'space'], ['wait', 0.2], ['is', 'v("state") === "run" && v("lives") === 3 && v("distance") < 20 && v("best") >= 500', 'space starts a clean run'], ['wait', 1.6], ['key', 'space', 0.07], ['wait', 0.2], ['shot'], ['set', 'distance', 998.5], ['wait', 0.4], ['is', 'v("state") === "won" && v("best") === 1000 && s("Robot").saying.startsWith("Out of the tunnel")', 'wins at 1000'], ['wait', 1], ['flag'], ['wait', 0.2], ['is', 'v("state") === "run" && v("lives") === 3 && s("Robot").y === -113', 'the flag starts again']]
  },
  questions: [
    { l: 1, q: 'What is the core mechanic of a game?', a: ['The action you repeat all the time', 'The last enemy of the game', 'The picture on the cover', 'The list of all levels'], why: 'Everything else is built around that one action.' },
    { l: 1, q: 'What is in a toy box test room?', a: ['Only the mechanic', 'All the enemies', 'The shop and the levels', 'The credits'], why: 'With nothing else around you can feel whether the move is fun.' },
    { l: 1, q: 'What is a prototype?', a: ['A quick version made to learn from', 'The final game with all its art', 'A sprite with many costumes', 'The best score so far'], why: 'It answers a question fast. It does not have to look good.' },
    { l: 1, q: 'Why put numbers like speed and pull into variables?', a: ['You can tune them in one place', 'The game needs fewer sprites', 'Numbers in blocks do not work', 'The score gets higher'], why: 'One change on one block changes the feel everywhere.' },
    { l: 2, q: 'way is -1. The flip runs three times. What is way now?', code: 'set [way] to -1\nrepeat 3\n  set [way] to ((way) * -1)\nend', prove: ['v("way")'], a: ['1', '-1', '-3', '3'], why: 'It goes 1, -1, 1.' },
    { l: 2, q: 'Gravity points up. What is speed y after 4 passes?', code: 'set [way] to 1\nset [pull] to 1.5\nset [speed y] to 0\nrepeat 4\n  change [speed y] by ((way) * (pull))\nend', prove: ['v("speed y")'], a: ['6', '-6', '4', '1.5'], why: 'Four times 1.5 is 6. With way 1 the speed is positive, so the sprite falls up.' },
    { l: 2, q: 'The robot is at y 113 and way is 1. Is it standing?', code: 'if <((y position) * (way)) > 112> then\n  set [standing] to 1\nend', a: ['Yes, 113 is more than 112', 'No, it is on the ceiling', 'No, way must be -1', 'Yes, but only at y 0'], why: 'On the floor the test uses -113 times -1, which is also 113. So one test fits both.' },
    { l: 2, q: 'A swing uses angle = sin of t times 50. How far does it swing?', a: ['From -50 to 50 degrees', 'From 0 to 50 degrees', 'From 0 to 360 degrees', 'From -1 to 1 degree'], why: 'sin goes from -1 to 1, and each end is multiplied by 50.' },
    { l: 2, q: 'Which danger fits a game about flipping gravity best?', a: ['Spikes on the floor, then on the ceiling', 'A quiz question between two runs', 'A wall you can walk through', 'A long wait before the next flip'], why: 'Changing sides forces the player to use the mechanic.' },
    { l: 3, q: 'The flip works, but players hang in the middle by pressing space all the time. What is the best fix?', code: 'when [space] key pressed\nset [way] to ((way) * -1)', a: ['Allow a flip only while standing', 'Make the tunnel twice as high', 'Take away a life for each flip', 'Use another key for the flip'], why: 'A flip then becomes a decision, because you must land before the next one.' },
    { l: 3, q: 'How many turns of 30 degrees until the robot is upside down?', code: 'set [turns] to 0\npoint in direction 90\nrepeat until <(direction) = -90>\n  turn right 30 degrees\n  change [turns] by 1\nend', prove: ['v("turns")'], a: ['6', '3', '12', '4'], why: 'From 90 to -90 is half a circle, 180 degrees, and 180 / 30 is 6.' },
    { l: 3, q: 'What is the gap at distance 700?', code: 'set [distance] to 700\nset [gap] to ((1.4) - ((distance) / 1000))\nset [gap] to ((round ((gap) * 10)) / 10)', prove: ['v("gap")'], a: ['0.7', '1.4', '2.1', '0.07'], why: '700 / 1000 is 0.7, and 1.4 minus 0.7 is 0.7.' },
    { l: 3, q: 'You tested for a week, but the swing is still boring without enemies. What is the wisest step?', a: ['Change the mechanic now, while it is small', 'Add twenty enemies to hide the problem', 'Draw better costumes for the hero', 'Add a story with a long first scene'], why: 'A weak core stays weak under decoration. Changing it is cheap at this stage.' },
    { l: 3, q: 'Nano lets go of the rope. Which speed makes the flight look right?', a: ['The change in place on the last pass', 'Always 10 to the right side', 'The length of the rope', 'A random number for each flight'], why: 'New place minus old place is exactly how fast Nano was moving when it let go.' }
  ]
}
