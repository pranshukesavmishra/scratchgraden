export default {
  id: 'L2S42', title: 'Game feel and juice', concept: 'Small reactions that make an action feel strong',
  goals: ['I can use easing so that things start fast and end softly.', 'I can add shake, particles and sound to one hit.', 'I can compare a game with and without effects by using a switch.'],
  hook: 'Press an elevator button that lights up, clicks and moves. Now press one that does nothing. Both call the elevator. Which one do you press five times because you are not sure?',
  explain: [
    "**Juice** is feedback that does not change the rules. The score is the same, but the player sees, hears and feels that something happened.",
    "**Easing** moves a value part of the way to a target on every pass: change size by ((target - size) * 0.3). Far away the steps are big, close by they are tiny. The end looks soft and natural.",
    "**Screen shake** is a random push left and right that gets smaller on every pass. **Particles** are small clones that fly off with their own speed, fall and fade. A **trail** is a clone left behind that fades away.",
    "Good juice fits the event. A small click needs a small bounce. Save the shake, the slow motion and the shower of particles for the big moment. And keep a **switch**, because some players feel sick when the screen shakes."
  ],
  why: 'Two games with the same rules can feel dead or alive. Studios spend weeks on the last tenth of a second of a jump or a hit.',
  blocks: ['change size by ()', 'change () effect by ()', 'create clone of ()', 'pick random () to ()', 'change [pitch] effect by ()', 'size', '() * ()'],
  examples: [
    { title: 'Ease to a target', code: 'when green flag clicked\nset [target] to 100\nforever\n  change size by (((target) - (size)) * (0.3))\nend\n\nwhen this sprite clicked\nset size to 60 %', note: 'A click makes it small in one blink. The loop brings it back softly.' },
    { title: 'A shake that dies out', code: 'when this sprite clicked\nset [shake] to 12\nrepeat until <(shake) < 1>\n  set x to (pick random ((0) - (shake)) to (shake))\n  set [shake] to ((shake) * (0.8))\nend\nset x to 0', note: 'The last block puts the sprite back in its exact place.' },
    { title: 'One particle', code: 'when I start as a clone\nset [up] to (pick random 4 to 9)\nset [side] to (pick random -6 to 6)\nshow\nrepeat 25\n  change x by (side)\n  change y by (up)\n  change [up] by -0.6\n  change [ghost] effect by 4\nend\ndelete this clone', note: 'up and side belong to this sprite only, so each clone flies its own way.' }
  ],
  vocab: ['Juice: extra feedback that makes an action feel good.', 'Easing: slowing down smoothly near the end.', 'Particle: a tiny picture that lives for a short time.', 'Hit pause: a very short stop at the moment of impact.'],
  teach: ['Act it out: hit a table silently, then with a loud thump, a jump back and a shout. Same hit, other story.', 'Take one button and add one effect at a time: sound, size, color, particles. After each step ask if it is better or too much.', 'Write the easing steps for 0 to 100 with one half each time: 50, 75, 87.5. Ask where it slows down.', 'Turn the switch off and on. Let a child explain which parts are rules and which are juice.'],
  watch: ['After a shake the sprite is a few steps off its place. Set x back when the shake ends.', 'Particles never delete themselves and the game gets slow. Every particle needs a last block: delete this clone.', 'So many effects run at once that the player cannot see the game. Keep the biggest ones for rare moments.'],
  ask: ['Does juice change the score? No, only how the action feels.', 'Why do eased steps get smaller? Each step is a part of the distance that is left.', 'Why offer an off switch? Shaking and flashing can make people feel unwell.'],
  support: 'Start with only a sound and a size change. Add the particles when these two work.',
  stretch: 'Add a combo: hits within one second make the pitch and the shake a little bigger each time.',
  homework: 'Watch one game or app for five minutes and list ten reactions that are only for feeling.',
  easy: {
    title: 'Juicy Button', story: 'This button used to be boring. Now it squeezes, springs back, sings higher and makes Gobo hop.', how: 'Move the mouse over the button and click it.',
    backdrops: ['Rays'], vars: { clicks: 0, target: 150 }, show: ['clicks'],
    sprites: [
      { name: 'Button', from: 'Button1', x: -50, y: 0, size: 150, sounds: ['Pop'], code: `
when green flag clicked
set [clicks] to 0
clear graphic effects
clear sound effects
forever
  if <touching [mouse-pointer] ?> then
    set [target] to 175
  else
    set [target] to 150
  end
  change size by (((target) - (size)) * (0.25))
  change [brightness] effect by -4
  if <(size) > 149> then
    set [brightness] effect to 0
  end
end

when this sprite clicked
change [clicks] by 1
set size to 90 %
set [brightness] effect to 40
change [pitch] effect by 20
start sound [Pop]
broadcast [hop]
if <((clicks) mod 10) = 0> then
  set [pitch] effect to 0
  broadcast [party]
end` },
      { name: 'Gobo', from: 'Gobo', x: 150, y: -90, size: 90, sounds: ['Tada'], vars: { up: 0 }, code: `
when green flag clicked
go to x: 150 y: -90

when I receive [hop]
set y to -90
set [up] to 9
switch costume to [gobo-b]
repeat until <(y position) < -90>
  change y by (up)
  change [up] by -1.5
end
set y to -90
switch costume to [gobo-a]

when I receive [party]
start sound [Tada]
repeat 12
  change [color] effect by 25
  wait 0.05 seconds
end
clear graphic effects` }
    ],
    steps: [
      { title: 'Count the clicks', do: 'Set clicks to 0 on the flag and add 1 for each click. This is the whole rule. The rest is juice.' },
      { title: 'Squeeze and spring back', do: 'A click sets the size to 90. A forever loop eases the size back to target.', code: 'change size by (((target) - (size)) * (0.25))' },
      { title: 'React to the mouse', do: 'While the mouse-pointer touches the button, the target is 175. Else it is 150.' },
      { title: 'Give it a voice', do: 'Play a pop on each click and raise the pitch a little every time.' },
      { title: 'Make somebody care', do: 'Send hop so that Gobo jumps. Every tenth click sends party.' }
    ],
    play: [['is', 'v("clicks") === 0', 'starts at 0'], ['mouse', 200, 150], ['wait', 1], ['is', 'Math.abs(s("Button").size - 150) < 2', 'rests at 150'], ['mouse', -50, 0], ['wait', 1], ['is', 'Math.abs(s("Button").size - 175) < 2', 'grows under the mouse'], ['click', 'Button'], ['is', 'v("clicks") === 1 && s("Button").size < 160', 'squeezes and counts once'], ['shot'], ['is', 's("Gobo").y > -90', 'Gobo hops'], ['wait', 1], ['is', 'Math.abs(s("Button").size - 175) < 2 && s("Gobo").y === -90', 'everything settles'], ['set', 'clicks', 9], ['click', 'Button'], ['wait', 0.2], ['is', 'played().includes("Tada")', 'the tenth click is a party'], ['flag'], ['is', 'v("clicks") === 0', 'resets']]
  },
  tough: {
    title: 'Smash Lab', story: 'In this lab a ball drops on a melon. Three hits burst it. Flip the juice switch and test the very same hit with and without effects.', how: 'Space drops the ball. J or a click on the switch turns the juice on and off.',
    backdrops: ['Spaceship'], vars: { hits: 0, smashed: 0, juice: 1, shake: 0, 'shake x': 0, time: 1, ready: 1, dents: 0, amount: 0 }, show: ['hits', 'smashed'],
    stage: { code: `
when green flag clicked
set [hits] to 0
set [smashed] to 0
set [juice] to 1
set [shake] to 0
set [time] to 1
forever
  if <(shake) > 0.5> then
    set [shake x] to (pick random ((0) - (shake)) to (shake))
    set [shake] to ((shake) * (0.85))
  else
    set [shake x] to 0
  end
end

when [j] key pressed
broadcast [flip switch]

when I receive [flip switch]
set [juice] to ((1) - (juice))
set [shake] to 0
set [time] to 1` },
    sprites: [
      { name: 'Melon', from: 'Watermelon', x: 0, y: -80, size: 200, sounds: ['Crunch', 'Bonk', 'Boom Cloud', 'Squish Pop'], code: `
when green flag clicked
new melon
forever
  set x to (shake x)
  if <(juice) = 1> then
    change size by (((200) - (size)) * (0.2))
    turn right (((90) - (direction)) * (0.2)) degrees
  end
end

define new melon
set [dents] to 0
switch costume to [watermelon-a]
clear graphic effects
clear sound effects
point in direction 90
set size to 200 %
show
set [ready] to 1

when I receive [hit]
change [hits] by 1
change [dents] by 1
if <(juice) = 1> then
  react
end
if <(dents) = 2> then
  switch costume to [watermelon-b]
end
if <(dents) = 3> then
  burst
end

define react
set size to 150 %
turn right (pick random -20 to 20) degrees
set [pitch] effect to ((dents) * 40)
start sound [Crunch]
set [shake] to ((dents) * 6)
set [amount] to ((dents) * 4)
broadcast [bits]

define burst
set [ready] to 0
change [smashed] by 1
if <(juice) = 1> then
  set [time] to 0.25
  start sound [Boom Cloud]
  set [amount] to 24
  broadcast [bits]
  repeat 4
    change size by 25
    change [ghost] effect by 25
  end
end
hide
wait 1 seconds
set [time] to 1
new melon` },
      { name: 'Bit', from: 'Watermelon', x: 0, y: -80, size: 22, visible: false, costume: 'watermelon-c', vars: { up: 0, side: 0, left: 0 }, code: `
when green flag clicked
hide

when I receive [bits]
if <(left) = 0> then
  throw bits
end

define throw bits :: fast
repeat (amount)
  create clone of [myself]
end

when I start as a clone
set [left] to 30
go to x: (pick random -40 to 40) y: (pick random -90 to -50)
point in direction (pick random 0 to 359)
set size to (pick random 25 to 50) %
set [up] to (pick random 5.0 to 13.0)
set [side] to (pick random -9.0 to 9.0)
show
repeat until <(left) < 1>
  change x by ((side) * (time))
  change y by ((up) * (time))
  change [up] by ((-0.7) * (time))
  turn right ((side) * (time)) degrees
  change [ghost] effect by ((3) * (time))
  change [left] by ((0) - (time))
end
delete this clone` },
      { name: 'Ball', from: 'Basketball', x: 0, y: 130, size: 110, sounds: ['Whiz'], vars: { fall: 0, copy: 0 }, code: `
when green flag clicked
go to x: 0 y: 130
set [copy] to 0
set [fall] to 0
clear graphic effects

when [space] key pressed
if <<(copy) = 0> and <<(ready) = 1> and <(y position) > 125>>> then
  drop
end

define drop
set [fall] to 0
repeat until <<touching [Melon] ?> or <(y position) < -60>>
  change [fall] by -1.6
  change y by (fall)
  if <(juice) = 1> then
    set [copy] to 1
    create clone of [myself]
    set [copy] to 0
  end
end
broadcast [hit]
if <(juice) = 1> then
  wait 0.06 seconds
  repeat until <(y position) > 129>
    change y by ((((131) - (y position)) * (0.2)) * (time))
    set x to (shake x)
  end
else
  repeat until <(y position) > 125>
    change y by 12
  end
end
go to x: 0 y: 130

when I start as a clone
go to [back] layer
set [ghost] effect to 50
repeat 6
  change [ghost] effect by 8
  change size by -8
end
delete this clone` },
      { name: 'Switch', from: 'Button2', x: 175, y: -140, size: 70, costume: 'button2-b', code: `
when green flag clicked
forever
  if <(juice) = 1> then
    switch costume to [button2-b]
    say [Juice is on]
  else
    switch costume to [button2-a]
    say [Juice is off]
  end
end

when this sprite clicked
broadcast [flip switch]` }
    ],
    steps: [
      { title: 'Rules first', do: 'Drop the ball with gravity until it touches the melon. Send hit. The melon counts hits and dents, and the third dent bursts it.' },
      { title: 'Make the switch', do: 'J flips juice between 1 and 0. The rules must work the same in both cases, so keep hits and smashed outside the juice tests.', code: 'set [juice] to ((1) - (juice))' },
      { title: 'React to a hit', do: 'Make react: shrink to 150, tilt a little, play a crunch with a higher pitch for each dent. A loop eases it all back.' },
      { title: 'Shake', do: 'The stage picks a random shake x that gets smaller on each pass. The melon and the ball add it to their place.', code: 'set [shake x] to (pick random ((0) - (shake)) to (shake))\nset [shake] to ((shake) * (0.85))' },
      { title: 'Throw the bits', do: 'Each clone gets its own up and side speed, falls, fades and deletes itself.' },
      { title: 'Leave a trail', do: 'While the ball falls it leaves clones that shrink and fade behind it.' },
      { title: 'Slow end', do: 'On the burst set time to 0.25. Every speed is multiplied by time, so the bits float for a second.' }
    ],
    hints: ['If the space key makes the trail clones fall too, they need a variable copy that tells them they are not the real ball.', 'When the score differs with the juice off, a rule block has slipped into an if juice part.', 'Bits that stay on the stage never reach delete this clone. Check that left really gets smaller.'],
    play: [['is', 'v("hits") === 0 && v("juice") === 1', 'starts with juice'], ['key', 'space'], ['wait', 0.2], ['is', 'clones("Ball") > 0', 'the ball leaves a trail'], ['wait', 0.25], ['is', 'v("hits") === 1 && clones("Bit") > 0', 'one hit throws bits'], ['wait', 2.4], ['is', 'v("hits") === 1 && clones("Bit") === 0 && clones("Ball") === 0 && s("Melon").x === 0', 'one drop is one hit and everything tidies up'], ['key', 'space'], ['wait', 0.42], ['shot'], ['wait', 1.2], ['is', 's("Melon").costume === "watermelon-b"', 'second dent opens it'], ['key', 'space'], ['wait', 0.55], ['is', 'v("time") === 0.25 && clones("Bit") > 15', 'slow motion at the burst'], ['wait', 2.5], ['is', 'v("smashed") === 1 && s("Melon").visible && v("dents") === 0 && v("time") === 1', 'a new melon arrives'], ['key', 'j'], ['is', 'v("juice") === 0 && s("Switch").saying === "Juice is off"', 'switch off'], ['key', 'space'], ['wait', 0.5], ['is', 'v("hits") === 4 && clones("Bit") === 0 && clones("Ball") === 0 && v("shake") < 1', 'the same hit without effects'], ['wait', 1], ['key', 'space'], ['wait', 1.5], ['key', 'space'], ['wait', 2.5], ['is', 'v("hits") === 6 && v("smashed") === 2', 'the rules are the same'], ['flag'], ['is', 'v("hits") === 0 && v("smashed") === 0 && v("juice") === 1 && s("Melon").visible', 'resets']]
  },
  questions: [
    { l: 1, q: 'What does juice change in a game?', a: ['How an action feels', 'How many points you get', 'How to win', 'How many levels there are'], why: 'Juice is feedback. The rules stay the same.' },
    { l: 1, q: 'What does easing do near the end of a move?', a: ['It slows down softly', 'It stops very suddenly', 'It speeds up', 'It turns around'], why: 'The steps shrink as the target gets closer.' },
    { l: 1, q: 'What is a particle in a game?', a: ['A tiny picture that lives for a short time', 'A player with one life', 'A very small level', 'A part of the score'], why: 'Sparks, dust and splashes are made of particles.' },
    { l: 1, q: 'Why should shake have an off switch?', a: ['It can make some players feel sick', 'It uses too many variables', 'It changes the score', 'It only works with a mouse'], why: 'A good game lets people turn off strong effects.' },
    { l: 2, q: 'The size is 100 and the target is 200. What is the size after 2 passes?', code: 'set [s] to 100\nset [target] to 200\nrepeat 2\n  change [s] by (((target) - (s)) * (0.5))\nend', prove: ['v("s")'], a: ['175', '200', '150', '125'], why: 'First half of 100 is added: 150. Then half of the 50 that are left: 175.' },
    { l: 2, q: 'How does this shake end?', code: 'set [shake] to 10\nrepeat until <(shake) < 1>\n  set x to (pick random ((0) - (shake)) to (shake))\n  set [shake] to ((shake) * (0.5))\nend', a: ['It fades until it stops', 'It gets wilder and wilder', 'It never stops', 'It stops after one push'], why: 'shake is halved on each pass, so the pushes get smaller.' },
    { l: 2, q: 'How strong is the shake after 3 passes?', code: 'set [shake] to 80\nrepeat 3\n  set [shake] to ((shake) / 2)\nend', prove: ['v("shake")'], a: ['10', '40', '20', '0'], why: '80, 40, 20, 10.' },
    { l: 2, q: 'All the particles fly the same way like one lump. Why?', code: 'when I receive [bits]\nset [side] to (pick random -9 to 9)\nrepeat 10\n  create clone of [myself]\nend', a: ['The speed is picked once, before cloning', 'There are too few clones to see', 'pick random cannot give a negative number', 'The clones were never shown'], why: 'Each clone copies the same side. Pick it in when I start as a clone.' },
    { l: 2, q: 'time is 0.25 for a moment. What does the player see?', code: 'change x by ((side) * (time))\nchange y by ((up) * (time))', a: ['Slow motion', 'The bits stand still', 'The bits fly 4 times as fast', 'The bits fall upward'], why: 'Every step is only a quarter as long.' },
    { l: 3, q: 'After many hits the target stands 30 steps too far left. What is missing?', code: 'when I receive [hit]\nrepeat 10\n  change x by (pick random -8 to 8)\nend', a: ['Set x back to its place at the end', 'A bigger random range for x', 'A wait at the start of the loop', 'More passes in the repeat loop'], why: 'Random pushes do not cancel out. Go back to the exact spot after the shake.' },
    { l: 3, q: 'How many particles are thrown in total by the three hits?', code: 'set [dents] to 0\nset [bits] to 0\nrepeat 3\n  change [dents] by 1\n  change [bits] by ((dents) * 4)\nend', prove: ['v("bits")'], a: ['24', '12', '36', '8'], why: '4 plus 8 plus 12 is 24. Each hit is stronger than the last.' },
    { l: 3, q: 'With the juice off, no points are counted. What is the mistake?', code: 'when I receive [hit]\nif <(juice) = 1> then\n  change [score] by 1\n  start sound [Pop]\n  set size to 80 %\nend', a: ['The score block is inside the juice test', 'The sound plays before the size changes', 'juice should be 2 when it is switched on', 'The message hit is sent too early'], why: 'Rules must run in both modes. Only effects belong inside the if.' },
    { l: 3, q: 'When does the value first come within 10 of the target?', code: 'set [s] to 0\nset [passes] to 0\nrepeat until <(s) > 90>\n  change [s] by (((100) - (s)) * (0.5))\n  change [passes] by 1\nend', prove: ['v("passes")'], a: ['4', '2', '10', '7'], why: '50, 75, 87.5, 93.75. The fourth pass goes over 90.' },
    { l: 3, q: 'A game shakes the screen, flashes and roars for every coin. Which change is best?', a: ['Small effects for coins, big ones for rare events', 'Even more effects for each single coin', 'The same effects, but twice as long each time', 'No feedback at all, for coins or for big events'], why: 'If everything is loud, nothing feels special. The size of the effect should match the event.' }
  ]
}
