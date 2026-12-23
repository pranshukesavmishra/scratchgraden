export default {
  id: 'L1S19', title: 'Size, show and hide', concept: 'Changing looks and resetting them',
  goals: ['I can make a sprite grow and shrink smoothly.', 'I can fade and color a sprite with effects.', 'I can write a reset that puts every look back.'],
  hook: 'Hold your thumb close to your eye. Now it is bigger than a house. Stretch out your arm and it is tiny again. Size is a great trick.',
  explain: [
    "**set size to 100 %** is the normal size. 50 is half as wide and half as high, and 200 is double. **change size by 5** adds to the size it has now.",
    "One big change looks like a jump. Many small changes in a **repeat** with a short wait look like growing.",
    "**Effects** change the look without changing the costume. **ghost** makes a sprite see-through: 0 is solid and 100 cannot be seen. **color** shifts all colors. **clear graphic effects** removes every effect.",
    "Size, effects and show or hide are **remembered** when a script ends. So a good reset has three parts: size, effects, and show or hide."
  ],
  why: 'Magic, danger, distance and dreams can all be shown by size and effects. A neat reset makes sure the magic also works the second time.',
  blocks: ['set size to () %', 'change size by ()', 'change [ghost] effect by ()', 'set () effect to ()', 'clear graphic effects', 'show', 'hide'],
  examples: [
    { title: 'Grow, do not jump', code: 'when green flag clicked\nset size to 40 %\nrepeat 12\n  change size by 5\n  wait 0.05 seconds\nend', note: '12 times 5 is 60, so it ends at 100.' },
    { title: 'Fade away', code: 'when [f] key pressed\nset [ghost] effect to 0\nrepeat 20\n  change [ghost] effect by 5\n  wait 0.05 seconds\nend\nhide', note: 'It fades to 100 and then hides, so it cannot be clicked any more.' },
    { title: 'The full reset', code: 'when green flag clicked\nset size to 100 %\nclear graphic effects\nshow', note: 'Three blocks that undo every look.' }
  ],
  vocab: ['Percent: a part of a hundred. 50 percent is half.', 'Effect: a change of the look that keeps the costume.', 'Ghost effect: makes a sprite see-through.', 'Fade: to appear or disappear little by little.'],
  teach: ['Compare two ways to get from 50 to 100: one block, or ten small steps. Which one looks alive?', 'Set the ghost effect to 0, 50, 80 and 100. Then add 20 more and ask why nothing seems to happen.', 'Leave out the reset on purpose. Run the growing script three times and enjoy the giant.', 'List everything a script changes: size, color, ghost, hidden. Tick off the block that puts each one back.'],
  watch: ['The sprite gets bigger with every flag click, because change size has no set size before it.', 'The sprite is there but nobody sees it. The ghost effect is still 100. Clear the effects.', 'After show nothing appears. The sprite has the size 5 or a full ghost effect. Check all three looks, not only one.'],
  ask: ['What is the size after set 60 and then change by -10? 50 percent.', 'What is the difference between hide and ghost 100? A hidden sprite cannot be clicked or touched. A ghost is still there.', 'Which three things belong in a full reset of looks? Size, effects, and show or hide.'],
  support: 'Let the child use only size at first. Add the ghost effect as a second step in the same loop.',
  stretch: 'Make two copies of a sprite: one grows while the other shrinks, so that together they always have 200 percent.',
  homework: 'Find something that looks smaller when it is far away. Draw it three times: near, middle and far. Write a size percent for each.',
  easy: {
    title: 'Magic Berry', story: 'Nobody knows what is in this strawberry. One bite makes the hedgehog as big as a bush, a sip of water makes it as small as a snail.', how: 'Press b to bite the berry, w to drink water, and space to be normal again.',
    backdrops: ['Wetland'],
    sprites: [
      { name: 'Berry', from: 'Strawberry', x: -180, y: -120, size: 60 },
      { name: 'Water', from: 'Glass Water', x: 185, y: -115, size: 55, costume: 'glass water-a' },
      { name: 'Hedgehog', x: 0, y: -80, size: 80, rot: 'left-right', sounds: ['Crunch', 'Glug', 'Pop'], code: `
when green flag clicked
set size to 80 %
clear graphic effects
say [Is this berry safe?] for 2 seconds

when [b] key pressed
start sound [Crunch]
set size to 80 %
repeat 12
  change size by 10
  change [color] effect by 5
  wait 0.05 seconds
end

when [w] key pressed
start sound [Glug]
set size to 80 %
repeat 12
  change size by -5
  wait 0.05 seconds
end

when [space] key pressed
start sound [Pop]
set size to 80 %
clear graphic effects` }
    ],
    steps: [
      { title: 'The normal look', do: 'At the flag, set the size to 80 and clear all effects.' },
      { title: 'One bite', do: 'When b is pressed, grow in 12 small steps. Work out how big the hedgehog is at the end.', code: 'repeat 12\n  change size by 10\n  wait 0.05 seconds\nend' },
      { title: 'A strange color', do: 'Add a small color change to the same loop, so size and color change together.' },
      { title: 'A sip of water', do: 'When w is pressed, shrink with a minus number. It must stay big enough to see.' },
      { title: 'Safe to repeat', do: 'Press b three times. If the hedgehog fills the stage, start the script with set size.' },
      { title: 'Back to normal', do: 'Space resets the size and the color in one moment.' }
    ],
    play: [['is', 'Math.round(s("Hedgehog").size) === 80', 'starts normal'], ['key', 'b'], ['wait', 1.3], ['is', 'Math.round(s("Hedgehog").size) === 200', 'grows to 200'], ['shot'], ['key', 'b'], ['wait', 1.3], ['is', 'Math.round(s("Hedgehog").size) === 200', 'a second bite does not make it bigger'], ['key', 'w'], ['wait', 1.3], ['is', 'Math.round(s("Hedgehog").size) === 20', 'shrinks to 20'], ['key', 'space'], ['is', 'Math.round(s("Hedgehog").size) === 80', 'back to normal']]
  },
  tough: {
    title: 'Genie in a Bottle', story: 'An old bottle lies in the hot sand. One click, and a genie rises out of it like smoke. It can be a giant, a dwarf or a rainbow, but in the end it must fit back into the bottle.', how: 'Click the bottle. Press 1 for giant, 2 for tiny, 3 for rainbow. Press r to send the genie home, then click the bottle again.',
    backdrops: ['Desert'],
    sprites: [
      { name: 'Genie', from: 'Wizard', x: 0, y: 10, size: 60, visible: false, sounds: ['Tada', 'Low Whoosh', 'High Whoosh', 'Dance Sitar'], code: `
when green flag clicked
hide
wait 0.5 seconds
forever
  wait until <([costume #] of [Bottle]) = 3>
  clear graphic effects
  go to x: 0 y: -70
  set size to 10 %
  set [ghost] effect to 100
  show
  start sound [Magic Spell]
  repeat 25
    change size by 2
    change y by 4
    change [ghost] effect by -4
    wait 0.05 seconds
  end
  say [Three wishes! Press 1, 2 or 3.] for 2 seconds
  wait until <([costume #] of [Bottle]) = 1>
end

when [1] key pressed
start sound [Low Whoosh]
set size to 60 %
repeat 10
  change size by 4
  wait 0.05 seconds
end

when [2] key pressed
start sound [High Whoosh]
set size to 60 %
repeat 10
  change size by -4
  wait 0.05 seconds
end

when [3] key pressed
set size to 60 %
start sound [Dance Sitar]
repeat 40
  change [color] effect by 10
  wait 0.05 seconds
end
set [color] effect to 0

when [r] key pressed
go to x: 0 y: 30
set size to 60 %
set [ghost] effect to 0
repeat 25
  change size by -2
  change y by -4
  change [ghost] effect by 4
  wait 0.05 seconds
end
hide
clear graphic effects` },
      { name: 'Bottle', from: 'Potion', x: 0, y: -115, size: 170, costume: 'potion-a', sounds: ['Rattle', 'Suction Cup'], code: `
when green flag clicked
switch costume to [potion-a]
go to x: 0 y: -115
say [A dusty old bottle...] for 2 seconds

when this sprite clicked
start sound [Rattle]
repeat 4
  change x by 4
  wait 0.05 seconds
  change x by -4
  wait 0.05 seconds
end
go to x: 0 y: -115
switch costume to [potion-c]

when [r] key pressed
wait 2.5 seconds
start sound [Suction Cup]
switch costume to [potion-a]` }
    ],
    steps: [
      { title: 'The bottle wakes up', do: 'A click shakes the bottle in a repeat and then switches to the glowing costume. That costume is the signal for the genie.' },
      { title: 'Invisible and tiny', do: 'The genie waits for the signal. Then it goes to the neck of the bottle with size 10 and ghost 100, and only then shows itself.' },
      { title: 'Rise like smoke', do: 'In 25 rounds three things change together: size, y and ghost. Choose the numbers so the genie ends with size 60 and ghost 0.', code: 'repeat 25\n  change size by 2\n  change y by 4\n  change [ghost] effect by -4\n  wait 0.05 seconds\nend' },
      { title: 'Giant and tiny', do: 'Keys 1 and 2 grow and shrink. Both begin with set size to 60, so you can press them in any order.' },
      { title: 'Rainbow', do: 'Key 3 changes the color 40 times and then sets the color effect back to 0. Do not clear all effects here. Think about why.' },
      { title: 'Back into the bottle', do: 'Key r runs the smoke loop the other way: smaller, lower and fainter. At the end hide the genie and clear the effects.' },
      { title: 'Again and again', do: 'The bottle returns to its first costume after the genie is inside. The genie waits for that, and its forever loop starts over. Test three rounds.' }
    ],
    hints: ['From size 10 to 60 in 25 rounds is 2 for each round. Ghost must go from 100 to 0.', 'Is the genie bigger in the second round? A script starts with change and has no set before it.', 'If the genie jumps out again right after r, the bottle still has the glowing costume when the genie looks.'],
    play: [['wait', 1], ['is', '!s("Genie").visible && s("Bottle").costume === "potion-a"', 'the bottle sleeps'], ['click', 'Bottle'], ['wait', 1.1], ['is', 's("Genie").visible && s("Genie").size < 60 && s("Genie").ghost > 0', 'the genie fades in'], ['wait', 2.2], ['is', 'Math.round(s("Genie").size) === 60 && s("Genie").ghost === 0 && s("Genie").y === 30', 'fully out'], ['key', '1'], ['wait', 1], ['is', 'Math.round(s("Genie").size) === 100', 'giant'], ['key', '1'], ['wait', 1], ['is', 'Math.round(s("Genie").size) === 100', 'never bigger than giant'], ['key', '2'], ['wait', 1], ['is', 'Math.round(s("Genie").size) === 20', 'tiny'], ['key', '3'], ['wait', 1.2], ['is', 'Math.round(s("Genie").size) === 60', 'rainbow at normal size'], ['shot'], ['wait', 3], ['key', 'r'], ['wait', 1], ['is', 's("Genie").size < 60 && s("Genie").ghost > 0', 'fades out'], ['wait', 2], ['is', '!s("Genie").visible && s("Genie").ghost === 0 && s("Bottle").costume === "potion-a"', 'back in the bottle'], ['click', 'Bottle'], ['wait', 3.3], ['is', 's("Genie").visible && Math.round(s("Genie").size) === 60 && s("Genie").y === 30', 'the second round is the same'], ['flag'], ['is', '!s("Genie").visible && s("Bottle").costume === "potion-a"', 'the flag resets'], ['wait', 1], ['is', '!s("Genie").visible', 'and the genie stays inside']]
  },
  questions: [
    { l: 1, q: 'Which number is the normal size of a sprite?', a: ['100 percent', '10 percent', '1 percent', '200 percent'], why: 'At 100 the picture has its own size.' },
    { l: 1, q: 'What does a ghost effect of 100 do?', a: ['Makes the sprite fully see-through', 'Makes the sprite white', 'Makes the sprite float', 'Makes the sprite 100 percent big'], why: '0 is solid and 100 cannot be seen at all.' },
    { l: 1, q: 'Which block removes all effects at once?', a: ['clear graphic effects', 'set size to 100', 'hide', 'show'], why: 'It takes away color, ghost and all the others.' },
    { l: 1, q: 'Which block brings back a hidden sprite?', a: ['show', 'clear graphic effects', 'set size to 100', 'next costume'], why: 'Only show undoes hide.' },
    { l: 2, q: 'How big is the sprite at the end?', code: 'when green flag clicked\nset size to 50 %\nrepeat 6\n  change size by 5\nend', prove: ["Math.round(s('Cat').size) + ' percent'"], a: ['80 percent', '55 percent', '30 percent', '56 percent'], why: '50 plus 6 times 5 is 80.' },
    { l: 2, q: 'The ghost effect is 0. After this loop, how does the sprite look?', code: 'when green flag clicked\nrepeat 5\n  change [ghost] effect by 10\nend', prove: ["s('Cat').ghost === 50 ? 'Half see-through' : 'other'"], a: ['Half see-through', 'Fully see-through', 'Solid', 'A little darker'], why: '5 times 10 is 50, and 50 is halfway.' },
    { l: 2, q: 'The flag is clicked three times. The sprite was at 100 percent. How big is it now?', code: 'when green flag clicked\nchange size by 10', a: ['130 percent', '110 percent', '100 percent', '30 percent'], why: 'There is no set size, so every click adds 10.' },
    { l: 2, q: 'Why does this look like a jump and not like growing?', code: 'when green flag clicked\nset size to 30 %\nwait 1 seconds\nset size to 120 %', a: ['It changes in one big step', 'The size is too small', 'It has no costume', 'The wait is too short'], why: 'Growing needs many small steps with short waits.' },
    { l: 2, q: 'A cat is hidden. A dog has the ghost effect 100. Which one can still be clicked?', a: ['Only the dog', 'Only the cat', 'Both', 'Neither'], why: 'The dog is see-through but still on the stage. A hidden sprite cannot be clicked.' },
    { l: 3, q: 'A cloud must shrink from 90 to 30 percent in 20 steps. Which number goes in change size by?', a: ['-3', '3', '-60', '-20'], why: '90 - 30 = 60, and 60 / 20 = 3. It gets smaller, so it is minus.' },
    { l: 3, q: 'The sprite does not appear, although show is there. Why?', code: 'when green flag clicked\nset [ghost] effect to 100\nset size to 80 %\nshow', a: ['The ghost effect is still 100', 'The size is too small', 'show must come first', 'The flag hides sprites'], why: 'It is shown, but fully see-through. Set the effect to 0 or clear it.' },
    { l: 3, q: 'What is the size at the end?', code: 'when green flag clicked\nset size to 40 %\nrepeat 3\n  change size by 30\n  change size by -10\nend\nsay (size)', prove: ["String(Math.round(Number(s('Cat').saying)))"], a: ['100', '60', '130', '110'], why: 'Each round adds 20 in total: 40 + 3 times 20 = 100.' },
    { l: 3, q: 'A star fades out while its color changes. Then clear graphic effects runs in the middle of the fade. What do you see?', a: ['The star is suddenly solid again', 'The star vanishes at once', 'Only the color stops changing', 'Nothing changes at all'], why: 'Clear removes the ghost effect too, so the fade starts over from 0.' },
    { l: 3, q: 'A script grows a sprite, colors it and hides it. Which reset is complete?', a: ['set size, clear graphic effects, show', 'show, next costume, go to x: 0 y: 0', 'clear graphic effects, show', 'set size to 100, show, wait 1'], why: 'Three things were changed, so three things must be put back.' }
  ]
}
