export default {
  id: 'L1S10', title: 'Press a key', concept: 'Key events: one press starts one script',
  goals: ['I can start a script with a key.', 'I can give each key one clear job.', 'I can stop a trick from starting again before it is reset.'],
  hook: 'A light switch, a doorbell, a game button. You press, something happens. What would a keyboard with six magic buttons do?',
  explain: [
    "A key press is an **event**: something that happens and can start code. **when [space] key pressed** is a hat block that waits for that key.",
    "Different keys can start different scripts, and different sprites can listen to the **same** key. Then one press starts them all.",
    "If a key script is still running, pressing the key again does **not** start it a second time. The new press is ignored until the script has finished.",
    "We can use that. If a trick ends with **wait until key r pressed**, its script stays busy, so the trick is locked until somebody presses r."
  ],
  why: 'Keys are the fastest way for a player to talk to your project. Good key jobs are easy to remember and never surprise the player.',
  blocks: ['when [] key pressed', 'key () pressed?', 'wait until <>', 'switch costume to ()', 'start sound ()', 'show', 'hide'],
  examples: [
    { title: 'One key, one job', code: 'when [b] key pressed\nstart sound [Boing]\nmove 20 steps', note: 'b for bounce is easier to remember than q.' },
    { title: 'Two sprites, one key', code: 'when [space] key pressed\nsay [Me too!] for 1 seconds', note: 'Copy this to three sprites and press space once.' },
    { title: 'Locked until r', code: 'when [1] key pressed\nshow\nwait until <key [r] pressed?>\nhide', note: 'While it waits for r, more presses of 1 do nothing.' }
  ],
  vocab: ['Event: something that happens and can start a script.', 'Key press: pushing a key on the keyboard.', 'Lock: a way to stop something from starting again too early.', 'Input: what the user gives to the program.'],
  teach: ['Play a human keyboard: tap the left hand and the child claps, tap the right hand and the child hops.', 'Build a key script with a sound. Press the key and let the child say event and action aloud.', 'Give two sprites the same key. Ask how many presses are needed.', 'Make a script that lasts 3 seconds and press its key ten times quickly. Count how many times it runs, and explain the lock.'],
  watch: ['Nothing happens on a key press, because the code area is active. Click the stage once, then press the key.', 'Two scripts in one sprite use the same key and fight. Give each job its own key.', 'The trick can be started only once in the whole show. The reset key was never pressed, or the script waits for a different key.'],
  ask: ['What is an event? Something that starts a script, such as a key press.', 'What happens if you press a key while its script is still running? Nothing new starts.', 'How can one key start three things? Three sprites or scripts listen to the same key.'],
  support: 'Use only two keys and put small stickers on them. Add a third key when the first two are remembered.',
  stretch: 'Make a secret trick that needs two keys: the first key shows a box, and only after that does the second key open it.',
  homework: 'Design a remote control on paper with six buttons for your own room. Write what each button does.',
  easy: {
    title: 'Sound Board', story: 'The dinosaur wants to work in radio. Give it one pose and one sound for every key.', how: 'Press r to roar, h to honk, b to bounce and m for music.',
    backdrops: ['Theater 2'],
    sprites: [
      { name: 'Dino', from: 'Dinosaur4', x: -60, y: -45, size: 110, rot: 'left-right', sounds: ['Growl', 'Clown Honk', 'Boing'], code: `
when green flag clicked
go to x: -60 y: -45
switch costume to [dinosaur4-a]
say [Press r, h, b or m!] for 2 seconds

when [r] key pressed
switch costume to [dinosaur4-d]
start sound [Growl]
wait 1 seconds
switch costume to [dinosaur4-a]

when [h] key pressed
switch costume to [dinosaur4-c]
start sound [Clown Honk]
wait 0.5 seconds
switch costume to [dinosaur4-a]

when [b] key pressed
start sound [Boing]
glide 0.2 secs to x: -60 y: 10
glide 0.2 secs to x: -60 y: -45` },
      { name: 'Radio', x: 135, y: -90, size: 95, sounds: ['Hip Hop'], code: `
when green flag clicked
switch costume to [Radio-a]

when [m] key pressed
switch costume to [Radio-b]
start sound [Hip Hop]
wait 5 seconds
switch costume to [Radio-a]` }
    ],
    steps: [
      { title: 'Pick the keys', do: 'Choose a key for each sound that is easy to remember: r for roar, h for honk, b for bounce.' },
      { title: 'The first key', do: 'When r is pressed, show the open mouth, growl, wait and close the mouth again.', code: 'when [r] key pressed\nswitch costume to [dinosaur4-d]\nstart sound [Growl]\nwait 1 seconds\nswitch costume to [dinosaur4-a]' },
      { title: 'More keys', do: 'Give h and b their own scripts. For the bounce, glide up and down.' },
      { title: 'The radio', do: 'The m key belongs to the radio. It shows the notes for as long as the music plays.' },
      { title: 'Tell the user', do: 'The green flag puts everything back and says which keys to press.' }
    ],
    play: [['is', 's("Dino").saying.includes("Press")', 'explains the keys'], ['key', 'r'], ['is', 's("Dino").costume === "dinosaur4-d" && played().includes("Growl")', 'r roars'], ['shot'], ['wait', 1.2], ['is', 's("Dino").costume === "dinosaur4-a"', 'the mouth closes'], ['key', 'b'], ['is', 's("Dino").y > -45', 'b bounces'], ['wait', 0.6], ['is', 's("Dino").y === -45', 'lands again'], ['key', 'm'], ['is', 's("Radio").costume === "Radio-b" && played().includes("Hip Hop")', 'm plays music'], ['wait', 5.2], ['is', 's("Radio").costume === "Radio-a"', 'the radio rests']]
  },
  tough: {
    title: 'Magic Show', story: 'The young wizard has six tricks, one on every number key. A real magician never does a trick twice in a row by accident, so each one stays locked until the stage is cleared.', how: 'Press 1 to 6 for the tricks. Press r to clear the stage and unlock them all.',
    backdrops: ['Theater 2'],
    sprites: [
      { name: 'Rabbit', x: -165, y: -80, size: 45, visible: false, code: `
when green flag clicked
hide
go to x: -165 y: -80

when [1] key pressed
show
start sound [pop]
glide 0.5 secs to x: -165 y: -10
say [Did somebody call me?] for 2 seconds
wait until <key [r] pressed?>
glide 0.3 secs to x: -165 y: -80
hide` },
      { name: 'Magic Hat', from: 'Wizard Hat', x: -165, y: -95, size: 100, dir: -90 },
      { name: 'Dove', x: 95, y: 20, size: 45, visible: false, rot: 'left-right', sounds: ['Bird'], code: `
when green flag clicked
hide
go to x: 95 y: 20

when [2] key pressed
show
start sound [Bird]
glide 2 secs to x: -60 y: 130
wait until <key [r] pressed?>
hide
go to x: 95 y: 20` },
      { name: 'Potion', x: -75, y: -115, size: 130, costume: 'potion-a', sounds: ['Glug'], code: `
when green flag clicked
switch costume to [potion-a]

when [3] key pressed
start sound [Glug]
switch costume to [potion-b]
wait 0.5 seconds
switch costume to [potion-c]
wait until <key [r] pressed?>
switch costume to [potion-a]` },
      { name: 'Cake', x: 20, y: -105, size: 70, visible: false, sounds: ['Tada'], code: `
when green flag clicked
hide

when [4] key pressed
show
start sound [Tada]
say [Who ordered cake?] for 2 seconds
wait until <key [r] pressed?>
hide` },
      { name: 'Wizard', from: 'Wizard Girl', x: 160, y: -62, size: 75, rot: 'left-right', sounds: ['Slide Whistle'], code: `
when green flag clicked
go to x: 160 y: -62
say [Keys 1 to 6. Then r.] for 3 seconds

when [5] key pressed
start sound [Slide Whistle]
glide 1 secs to x: 160 y: 60
wait until <key [r] pressed?>
glide 0.5 secs to x: 160 y: -62` },
      { name: 'Balloon', from: 'Balloon1', x: 75, y: -100, size: 60, visible: false, code: `
when green flag clicked
hide
go to x: 75 y: -100

when [6] key pressed
show
next costume
glide 2 secs to x: 75 y: 115
wait until <key [r] pressed?>
start sound [Pop]
hide
go to x: 75 y: -100` }
    ],
    steps: [
      { title: 'Clear the stage', do: 'On the green flag, hide everything that belongs to a trick and send it to its first place.' },
      { title: 'Trick 1: the rabbit', do: 'Key 1 shows the rabbit behind the hat and glides it up. The hat must be in front of the rabbit.' },
      { title: 'The lock', do: 'End the trick with a wait until r is pressed, then hide the rabbit and send it back. Press 1 many times to test the lock.', code: 'wait until <key [r] pressed?>\nglide 0.3 secs to x: -165 y: -80\nhide' },
      { title: 'Tricks 2 and 3', do: 'The dove flies away and the potion changes its color. Both end with the same lock.' },
      { title: 'Tricks 4 and 5', do: 'A cake appears from nowhere and the wizard floats. After r the wizard must land on the floor again.' },
      { title: 'Trick 6', do: 'A balloon rises and pops when the stage is cleared. Each show uses the next color.' },
      { title: 'The full show', do: 'Run all six tricks, press r once, and run them again in another order. Everything must come back.' }
    ],
    hints: ['The lock works because the script is still busy. A press of its key is ignored until it ends.', 'If a trick starts from the wrong place the second time, the way home after r is missing.', 'All six tricks wait for the same key, so one press of r clears the whole stage.'],
    play: [['is', '!s("Rabbit").visible && !s("Dove").visible && !s("Cake").visible && !s("Balloon").visible', 'the stage is clear'], ['key', '1'], ['wait', 0.6], ['is', 's("Rabbit").visible && s("Rabbit").y === -10', 'trick 1 works'], ['wait', 2.5], ['key', '1'], ['wait', 0.6], ['is', 'played().length === 1 && s("Rabbit").y === -10', 'trick 1 is locked'], ['key', '2'], ['key', '3'], ['key', '4'], ['key', '5'], ['key', '6'], ['wait', 1.2], ['shot'], ['wait', 1.5], ['is', 's("Dove").y === 130 && s("Potion").costume === "potion-c" && s("Cake").visible && s("Wizard").y === 60 && s("Balloon").y === 115', 'tricks 2 to 6 work together'], ['key', 'r'], ['wait', 1], ['is', '!s("Rabbit").visible && !s("Dove").visible && !s("Cake").visible && !s("Balloon").visible && s("Potion").costume === "potion-a" && s("Wizard").y === -62', 'r clears the stage'], ['key', '1'], ['wait', 0.6], ['is', 's("Rabbit").visible && s("Rabbit").y === -10', 'trick 1 is unlocked'], ['key', '4'], ['flag'], ['is', '!s("Rabbit").visible && !s("Cake").visible', 'the flag clears too']]
  },
  questions: [
    { l: 1, q: 'What is an event?', a: ['Something that starts a script', 'A block with a round shape', 'A sprite with no costume', 'The last block in a script'], why: 'A key press, a flag click or a sprite click are all events.' },
    { l: 1, q: 'What kind of block is when space key pressed?', a: ['A hat block', 'A loop', 'A round value block', 'A sound block'], why: 'It sits on top of a script and starts it.' },
    { l: 1, q: 'Three sprites have a script for the k key. You press k once. What happens?', a: ['All three scripts start', 'Only the first one starts', 'You must press three times', 'None of them starts'], why: 'Every script that listens to the key hears the same press.' },
    { l: 1, q: 'You press a key and nothing happens. What do you try first?', a: ['Click the stage, then press again', 'Restart the computer', 'Delete the key script', 'Add a forever loop'], why: 'The stage must be active, or the key press goes somewhere else.' },
    { l: 2, q: 'The right arrow key is tapped 3 times. Where is the sprite now, if it began at x 0?', code: 'when [right arrow] key pressed\nmove 25 steps', prove: ["Math.round(s('Cat').x)", 0.2, [['right arrow', 0.07], ['a', 0.1], ['right arrow', 0.07], ['a', 0.1], ['right arrow', 0.07]]], a: ['75', '25', '28', '3'], why: 'Each tap runs the script once: 3 times 25 = 75.' },
    { l: 2, q: 'You press d twice within one second. What happens?', code: 'when [d] key pressed\nstart sound [Drum Roll]\nwait 3 seconds\nstart sound [Cymbal]', a: ['The second press is ignored', 'The drum roll starts twice', 'The wait becomes 6 seconds', 'The script stops at once'], why: 'The script is still busy, so it does not start again.' },
    { l: 2, q: 'Which key does the sprite need before it goes away?', code: 'when [s] key pressed\nshow\nwait until <key [e] pressed?>\nhide', a: ['e', 's', 'Any key', 'No key at all'], why: 's shows the sprite. Then the script waits for e.' },
    { l: 2, q: 'What does the sprite say after the keys a, b, a?', code: 'when [a] key pressed\nsay [Up]\n\nwhen [b] key pressed\nsay [Down]', prove: ["s('Cat').saying", 0.2, [['a', 0.1], ['b', 0.1], ['a', 0.1]]], a: ['Up', 'Down', 'Up Down Up', 'Nothing'], why: 'Each key replaces the bubble. The last key was a.' },
    { l: 2, q: 'A painter app uses these keys. Which choice is easiest for the user?', a: ['r for red, b for blue', 'x for red, q for blue', '7 for red, 2 for blue', 'space for both'], why: 'The first letter of the word is easy to remember.' },
    { l: 3, q: 'A frog should jump only once until the reset key is pressed. Which block ends the jump script?', code: 'when [j] key pressed\nchange y by 50', a: ['wait until key r pressed', 'wait 1 seconds', 'stop all', 'a second jump'], why: 'The script stays busy until r is pressed, so j is ignored.' },
    { l: 3, q: 'How many pops do you hear if o is pressed 4 times quickly, all within one second?', code: 'when [o] key pressed\nstart sound [Pop]\nwait 2 seconds', a: ['1', '4', '2', '8'], why: 'The first press starts the script. For 2 seconds the other presses are ignored.' },
    { l: 3, q: 'The lamp turns on but never off. What is wrong?', code: 'when [l] key pressed\nswitch costume to [on]\nwait until <key [l] pressed?>\nswitch costume to [off]', a: ['l is still down, so it is off at once', 'A key can start only one script', 'The costume on does not exist', 'wait until needs a forever loop'], why: 'When the script checks, the finger is still on l. The lamp flashes on and off too fast to see. Use another key for off.' },
    { l: 3, q: 'You press t, wait until it is over, and press t again. Where is the balloon if it started at y 0?', code: 'when [t] key pressed\ngo to x: 0 y: 0\nrepeat 5\n  change y by 20\nend', proof: 'when [t] key pressed\ngo to x: 0 y: 0\nrepeat 5\n  change y by 20\nend', prove: ["Math.round(s('Cat').y)", 1, [['t', 0.5], ['a', 0.5], ['t', 0.5]]], a: ['100', '200', '20', '0'], why: 'The script begins with a reset, so the second run ends in the same place: 5 times 20 = 100.' },
    { l: 3, q: 'One sprite must dance on 1 and sing on 2, also both together. What is the best plan?', a: ['Two scripts, one for each key', 'One script with both keys on top', 'One script that waits for 2', 'Two sprites that listen to 1'], why: 'Each script has its own hat, so the two jobs can run side by side.' }
  ]
}
