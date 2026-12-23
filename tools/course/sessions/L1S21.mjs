export default {
  id: 'L1S21', title: 'Sound effects everywhere', concept: 'Sound as feedback, with pitch and volume',
  goals: ['I can use a sound to tell the player that something happened.', 'I can make one sound higher or lower with the pitch effect.', 'I can set the volume so that big things sound big and far things sound far away.'],
  hook: 'Hum a low note, then a high one. Now whisper, then speak up. You changed two different things: pitch is how high a sound is, and volume is how loud it is.',
  explain: [
    "A short sound that answers the player is called **feedback**. A boing says the jump worked, and a low buzz says no. The best feedback starts at the same moment as the action, so it goes right next to the move or the costume change.",
    "One sound can become many. **change pitch effect by 10** makes it a little higher, and a negative number makes it lower. A higher pitch also plays the sound faster, so a high boing is a shorter boing. **set pitch effect to 0** brings back the normal sound.",
    "**Volume** goes from 0 to 100. At 0 a sound still plays, but nobody hears it. If you ask for more than 100 you get 100. Pitch and volume belong to one sprite, so a loud door does not change a quiet mouse."
  ],
  why: 'Close your eyes while someone plays a game: you can still tell a jump from a prize. Good sounds help players know what happened without reading a word.',
  blocks: ['start sound ()', 'change [pitch] effect by ()', 'set [pitch] effect to ()', 'set volume to () %', 'change volume by ()', 'when [] key pressed', 'volume'],
  examples: [
    { title: 'A rising motor', code: 'when green flag clicked\nset [pitch] effect to 0\nstart sound [Machine]\nrepeat 10\n  change [pitch] effect by 15\n  wait 0.2 seconds\nend', note: 'The pitch moves while the sound is still playing.' },
    { title: 'Walking away', code: 'when green flag clicked\nset volume to 100 %\nrepeat 5\n  play sound [Drum] until done\n  change volume by -20\nend', note: 'Each beat is quieter, so the drummer seems to walk away.' },
    { title: 'Happy key, sad key', code: 'when [y] key pressed\nset [pitch] effect to 100\nstart sound [Pop]\n\nwhen [n] key pressed\nset [pitch] effect to -100\nstart sound [Pop]', note: 'One sound, two meanings: high for yes and low for no.' }
  ],
  vocab: ['Feedback: a sound or movement that tells the player what just happened.', 'Pitch: how high or low a sound is.', 'Volume: how loud a sound is, from 0 to 100.', 'Effect: a change to a sound that you can turn up, turn down or clear.'],
  teach: ['Play Pop with pitch 0, then 200, then -200. Ask which one sounds like a mouse and which sounds like an elephant.', 'Press a key that changes pitch by 40 five times. Ask how to get back to the first sound, then add set pitch effect to 0.', 'Set volume to 30 on one sprite and play a sound on another. Let children notice that the second one is still loud.', 'Play a jump with the sound at the start, then with a wait before it. Ask which one feels right.'],
  watch: ['The sound gets higher every time and never comes back. Set the pitch to 0 when the project starts or when a round ends.', 'The volume was turned down in an earlier test and the sprite stays quiet. Set the volume to 100 at the flag.', 'The change block is on a different sprite from the sound. Pitch and volume only work on their own sprite.'],
  ask: ['What is the difference between pitch and volume? Pitch is high or low, volume is loud or quiet.', 'Why does a sound with a high pitch end sooner? It is played faster.', 'Where should a jump sound go? At the start of the jump, next to the move.'],
  support: 'Give the jump script with an empty space at the top. The child chooses the sound and tries three pitch numbers until it feels right.',
  stretch: 'Build a tired jump: each press makes the sound lower and quieter, until a rest key brings everything back.',
  homework: 'Walk around your home and write down three feedback sounds, such as a microwave beep. Next to each one, write what it tells you.',
  easy: {
    title: 'Bouncy Trampoline', story: 'Jamal wants to bounce to the clouds. Every bounce makes a higher boing than the one before.', how: 'Press space to bounce. Press R to rest and start low again.',
    backdrops: ['Blue Sky'],
    sprites: [
      { name: 'Trampoline', x: 0, y: -115, size: 100, give: 'when green flag clicked\ngo to x: 0 y: -115', code: `
when [space] key pressed
wait 0.6 seconds
change y by -8
wait 0.1 seconds
change y by 8` },
      { name: 'Jamal', x: 0, y: -40, size: 60, costume: 'jamal-b', sounds: ['Boing', 'Glug'], code: `
when green flag clicked
go to x: 0 y: -40
switch costume to [jamal-b]
set volume to 100 %
set [pitch] effect to 0

when [space] key pressed
change [pitch] effect by 20
start sound [Boing]
switch costume to [jamal-c]
glide 0.3 secs to x: 0 y: 100
glide 0.3 secs to x: 0 y: -40
switch costume to [jamal-b]

when [r] key pressed
set [pitch] effect to 0
start sound [Glug]
say [Phew. Back to low.] for 1 seconds` }
    ],
    steps: [
      { title: 'Get ready', do: 'When the flag is clicked, put Jamal on the trampoline, set the volume to 100 and the pitch effect to 0.' },
      { title: 'Bounce', do: 'When space is pressed, change to the arms-up costume and glide up and down again.', code: 'glide 0.3 secs to x: 0 y: 100\nglide 0.3 secs to x: 0 y: -40' },
      { title: 'Add the boing', do: 'Start the sound before the glide, so it plays while he flies. Raise the pitch a little on each jump.', code: 'change [pitch] effect by 20\nstart sound [Boing]' },
      { title: 'Make it rest', do: 'Let the R key set the pitch back to 0, so the next boing is low again.' },
      { title: 'Squash the trampoline', do: 'Make the trampoline dip for a moment as Jamal lands. The jump takes 0.6 seconds.' }
    ],
    play: [['is', 's("Jamal").y === -40', 'starts on the trampoline'], ['wait', 0.15], ['key', 'space', 0.05], ['wait', 0.15], ['shot'], ['is', 's("Jamal").y > 60', 'flies up'], ['is', 'played().includes("Boing")', 'boing plays'], ['wait', 0.7], ['is', 'Math.round(s("Jamal").y) === -40 && s("Jamal").costume === "jamal-b"', 'lands again'], ['wait', 0.5], ['is', 's("Trampoline").y === -115', 'trampoline springs back'], ['key', 'r'], ['wait', 0.15], ['is', 's("Jamal").saying !== ""', 'rest key answers']]
  },
  tough: {
    title: 'Spooky Elevator', story: 'You run the elevator in a hotel for friendly monsters. Higher floors have higher, quieter chimes. Visit all four floors and meet every guest.', how: 'Press 1, 2, 3 or 4 to choose a floor. Wait for the chime before you press again. Click a guest to hear them.',
    backdrops: ['Castle 1', 'Witch House', 'Castle 3', 'Woods'],
    sprites: [
      { name: 'Toad', from: 'Wizard-toad', x: 70, y: -70, size: 80, visible: false, code: `
when backdrop switches to [Witch House]
show

when [any] key pressed
wait 0.6 seconds
hide

when this sprite clicked
set [pitch] effect to -60
start sound [croak]
say [Bug tea for two, please.] for 1.5 seconds` },
      { name: 'Skeleton', x: 70, y: -60, size: 75, visible: false, code: `
when backdrop switches to [Castle 3]
show

when [any] key pressed
wait 0.6 seconds
hide

when this sprite clicked
start sound [rattle]
repeat 6
  change [pitch] effect by 30
  next costume
  wait 0.15 seconds
end
set [pitch] effect to 0` },
      { name: 'Bat', x: 70, y: 40, size: 80, visible: false, sounds: ['Squeaks'], code: `
when backdrop switches to [Woods]
show
repeat 20
  next costume
  wait 0.2 seconds
end

when [any] key pressed
wait 0.6 seconds
hide

when this sprite clicked
set volume to 40 %
set [pitch] effect to 120
start sound [Squeaks]` },
      { name: 'Left Door', from: 'Button3', x: -430, y: 0, size: 640, costume: 'button3-a', sounds: ['Alien Creak1', 'Door Closing'], code: `
when green flag clicked
go to x: -295 y: 0
wait 0.5 seconds
start sound [Alien Creak1]
glide 1 secs to x: -430 y: 0

when [any] key pressed
start sound [Door Closing]
glide 0.5 secs to x: -295 y: 0
wait 2.2 seconds
start sound [Alien Creak1]
glide 1 secs to x: -430 y: 0` },
      { name: 'Right Door', from: 'Button3', x: 430, y: 0, size: 640, costume: 'button3-a', code: `
when green flag clicked
go to x: 295 y: 0
wait 0.5 seconds
glide 1 secs to x: 430 y: 0

when [any] key pressed
glide 0.5 secs to x: 295 y: 0
wait 2.2 seconds
glide 1 secs to x: 430 y: 0` },
      { name: 'Bell', from: 'Bell', x: 0, y: 140, size: 70, sounds: ['Doorbell'], code: `
when green flag clicked
switch backdrop to [Castle 1]

when [1] key pressed
wait 0.8 seconds
switch backdrop to [Castle 1]
wait 1.8 seconds
set volume to 100 %
set [pitch] effect to 0
start sound [Doorbell]

when [2] key pressed
wait 0.8 seconds
switch backdrop to [Witch House]
wait 1.8 seconds
set volume to 80 %
set [pitch] effect to 60
start sound [Doorbell]

when [3] key pressed
wait 0.8 seconds
switch backdrop to [Castle 3]
wait 1.8 seconds
set volume to 60 %
set [pitch] effect to 120
start sound [Doorbell]

when [4] key pressed
wait 0.8 seconds
switch backdrop to [Woods]
wait 1.8 seconds
set volume to 40 %
set [pitch] effect to 180
start sound [Doorbell]` },
      { name: 'Ghost', x: -120, y: -95, size: 85, sounds: ['Machine'], code: `
when green flag clicked
say [Welcome! Press 1, 2, 3 or 4.]

when [any] key pressed
say [Going...]
set [pitch] effect to -60
start sound [Machine]
repeat 10
  change [pitch] effect by 12
  change y by 3
  wait 0.1 seconds
  change y by -3
  wait 0.1 seconds
end

when backdrop switches to [Castle 1]
say [Floor 1. The front gate.] for 4 seconds

when backdrop switches to [Witch House]
say [Floor 2. The kitchen.] for 4 seconds

when backdrop switches to [Castle 3]
say [Floor 3. The dance hall.] for 4 seconds

when backdrop switches to [Woods]
say [Floor 4. The roof garden.] for 4 seconds` }
    ],
    steps: [
      { title: 'Move the doors', do: 'Both doors slide shut on any key, wait while the elevator travels, then slide open. Start with the left door.', code: 'when [any] key pressed\nglide 0.5 secs to x: -295 y: 0\nwait 2.2 seconds\nglide 1 secs to x: -430 y: 0' },
      { title: 'Change the floor in secret', do: 'On the bell, make key 1 wait 0.8 seconds and then switch the backdrop. The doors are shut by then, so nobody sees the change.' },
      { title: 'Give each floor its own chime', do: 'After the ride, set the volume and the pitch, then start the doorbell. Go up by 60 in pitch and down by 20 in volume for every floor.', code: 'set volume to 80 %\nset [pitch] effect to 60\nstart sound [Doorbell]' },
      { title: 'Start the motor', do: 'The ghost plays Machine and raises the pitch in small steps while the elevator climbs. Let the ghost shake a little too.' },
      { title: 'Bring in the guests', do: 'Each guest shows when their backdrop appears and hides 0.6 seconds after any key, behind the closed doors.' },
      { title: 'Give every guest a voice', do: 'Click scripts play a croak, a rattle and a squeak. Use pitch and volume so that a big guest sounds big and a small one sounds small.' }
    ],
    hints: ['A guest vanishes while the doors are still open? Hide it after the doors have closed, not at once.', 'If a chime has the wrong pitch, look for set, not change. Set gives the same result every time.', 'Pitch and volume belong to one sprite, so the bell and the ghost need their own blocks.'],
    play: [['wait', 1.6], ['is', 'Math.round(s("Left Door").x) === -430 && Math.round(s("Right Door").x) === 430', 'doors open at the start'], ['key', '2'], ['wait', 0.15], ['wait', 0.45], ['is', 'Math.round(s("Left Door").x) === -295 && Math.round(s("Right Door").x) === 295', 'doors close'], ['is', 'backdrop() === "Castle 1"', 'floor does not change too early'], ['wait', 1], ['is', 'backdrop() === "Witch House" && s("Toad").visible', 'floor 2 behind closed doors'], ['is', '!played().includes("Doorbell")', 'no chime yet'], ['wait', 1], ['wait', 0.15], ['wait', 1.5], ['is', 'played().includes("Doorbell") && played().includes("Machine")', 'chime at the end'], ['wait', 1], ['click', 'Toad'], ['wait', 0.15], ['shot'], ['is', 's("Toad").saying !== ""', 'toad speaks'], ['wait', 2], ['key', '4'], ['wait', 4], ['is', 'backdrop() === "Woods" && s("Bat").visible && !s("Toad").visible', 'only the bat is on floor 4'], ['click', 'Bat'], ['key', '3'], ['wait', 4], ['is', 's("Skeleton").visible && !s("Bat").visible', 'floor 3'], ['click', 'Skeleton'], ['wait', 1], ['flag'], ['is', 'backdrop() === "Castle 1"', 'back to floor 1']]
  },
  questions: [
    { l: 1, q: 'Which word means how high or low a sound is?', a: ['Pitch', 'Volume', 'Costume', 'Tempo'], why: 'Pitch is high or low. Volume is loud or quiet.' },
    { l: 1, q: 'Which block brings a sound back to its normal pitch?', a: ['set pitch effect to 0', 'set volume to 0 %', 'change pitch effect by 0', 'stop all sounds'], why: 'Setting the effect to 0 removes it. Changing by 0 does nothing.' },
    { l: 1, q: 'What is the loudest volume a sprite can have?', a: ['100', '10', '360', '1000'], why: 'Volume runs from 0 to 100, and Scratch does not go past the ends.' },
    { l: 1, q: 'Why do games play a short sound when you grab a prize?', a: ['To tell the player it worked', 'To make the game run faster', 'To save the project', 'To change the backdrop'], why: 'That sound is feedback: it answers the player.' },
    { l: 2, q: 'What does the sprite say at the end?', code: 'set volume to 50 %\nchange volume by 20\nchange volume by -40\nsay (volume)', prove: ['s("Cat").saying'], a: ['30', '-20', '70', '110'], why: '50 plus 20 is 70, and 70 minus 40 is 30.' },
    { l: 2, q: 'How does the fifth Pop sound compared with the first?', code: 'set [pitch] effect to 0\nrepeat 5\n  play sound [Pop] until done\n  change [pitch] effect by 30\nend', a: ['Higher', 'Lower', 'Louder', 'Exactly the same'], why: 'The pitch has gone up four times before the fifth Pop.' },
    { l: 2, q: 'The Dog sprite sets its volume to 10. What happens to the Cat sprite?', a: ['Nothing, it stays as loud as before', 'It drops to 10 as well', 'It becomes louder to make up for it', 'It cannot play sounds any more'], why: 'Every sprite keeps its own volume.' },
    { l: 2, q: 'What is the pitch effect after this script?', code: 'set [pitch] effect to 40\nchange [pitch] effect by 40\nset [pitch] effect to 10\nchange [pitch] effect by 40', a: ['50', '130', '90', '40'], why: 'The second set throws away the 80. Then 10 plus 40 is 50.' },
    { l: 2, q: 'You want a tiny mouse far away. Which settings fit best?', a: ['High pitch, low volume', 'Low pitch, high volume', 'High pitch, high volume', 'Low pitch, low volume'], why: 'Tiny things sound high, and things far away sound quiet.' },
    { l: 3, q: 'What does the sprite say?', code: 'set volume to 90 %\nrepeat 3\n  change volume by 30\nend\nchange volume by -25\nsay (volume)', prove: ['s("Cat").saying'], a: ['75', '155', '65', '100'], why: 'The volume stops at 100, so the loop leaves it at 100. Then 100 minus 25 is 75.' },
    { l: 3, q: 'Every game starts with a higher boing than the last one ended with, until you press the flag. What fixes a new round that begins with the N key?', code: 'when [n] key pressed\ngo to x: 0 y: 0\nstart sound [Boing]\nchange [pitch] effect by 20', a: ['Set the pitch to 0 at the top of this script', 'Set the volume to 0 at the end of this script', 'Change the pitch by 20 before the sound', 'Move the sound to another sprite'], why: 'change adds to the old pitch each time. A new round needs set.' },
    { l: 3, q: 'A jump takes one second and the boing should fit it. Which script feels best?', a: ['start sound, then glide 1 secs', 'glide 1 secs, then start sound', 'play sound until done, then glide 1 secs', 'wait 1 seconds, start sound, then glide'], why: 'start sound does not wait, so the sound and the jump begin together.' },
    { l: 3, q: 'The player presses space, waits, and presses space again. How many sounds play in all?', code: 'when [space] key pressed\nstart sound [Coin]\nrepeat 3\n  start sound [Pop]\n  wait 0.1 seconds\nend', prove: ['played().length', 1, [['space', 0.8], ['space', 0.8]]], a: ['8', '4', '2', '6'], why: 'Each press plays one Coin and three Pops, which is 4. Two presses make 8.' },
    { l: 3, q: 'The horn plays, but the pitch only changes after it ends. Why?', code: 'play sound [Car Horn] until done\nrepeat 10\n  change [pitch] effect by 10\n  wait 0.1 seconds\nend', a: ['until done holds the script until the horn ends', 'pitch never works on horns', 'the repeat needs a bigger number', 'the wait makes the pitch start late'], why: 'Use start sound, so the script goes on while the horn is playing.' }
  ]
}
