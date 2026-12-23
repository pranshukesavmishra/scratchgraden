export default {
  id: 'L2S40', title: 'Rhythm and melody', concept: 'Rhythm patterns stored as data and read step by step',
  goals: ['I can write a drum pattern as a row of steps.', 'I can read a pattern with a step counter that starts again at 1.', 'I can let the player change the pattern while it plays.'],
  hook: 'Tap: loud, soft, soft, loud, soft, soft, loud, soft. You just made a famous rhythm from only two signs. A computer could store it as 1 0 0 1 0 0 1 0.',
  explain: [
    "Cut a **bar of 4 beats** into 8 equal **steps** of half a beat. On each step a drum either hits or stays silent. So a pattern is only a row of eight signs, such as x and - or 1 and 0.",
    "A **step counter** runs through the row: 1, 2, 3 up to 8 and then 1 again. The sum **((step) mod 8) + 1** does that without any if block.",
    "Several drums can share one clock. The clock changes the step and sends a message. Each drum looks at its own row and decides whether to play. That keeps them exactly together.",
    "When the pattern lives in a **list**, the player can change it while it plays. A click replaces one item, and the next time the counter reaches that step you hear the change. This tool is called a **sequencer**."
  ],
  why: 'Nearly every pop song starts in a step sequencer. The same idea runs enemy waves, blinking lights and dance steps.',
  blocks: ['play drum () for () beats', 'letter () of ()', '() mod ()', 'item () of []', 'replace item () of [] with ()', 'broadcast ()', 'rest for () beats'],
  examples: [
    { title: 'A pattern as text', code: 'when green flag clicked\nset [pattern] to [x--x--x-]\nset [step] to 0\nforever\n  set [step] to (((step) mod 8) + 1)\n  if <(letter (step) of (pattern)) = [x]> then\n    play drum 2 for 0.5 beats\n  else\n    rest for 0.5 beats\n  end\nend', note: 'Hit or rest, every step takes the same time.' },
    { title: 'Flip one step', code: 'if <(item (step) of [kick]) = 1> then\n  replace item (step) of [kick] with 0\nelse\n  replace item (step) of [kick] with 1\nend', note: 'An on step turns off and an off step turns on.' },
    { title: 'A melody on the same clock', code: 'when I receive [tick]\nset [key] to (item (step) of [melody])\nif <(key) > 0> then\n  play note (key) for 0.4 beats\nend', note: 'The melody list holds a note number for each step, or 0 for silence.' }
  ],
  vocab: ['Step: one small slot of a pattern.', 'Pattern: a row of hits and rests that repeats.', 'Playhead: the marker that shows which step is playing now.', 'Sequencer: a tool that plays steps in order, again and again.', 'Backbeat: the strong hits on beats 2 and 4.'],
  teach: ['Eight children stand in a row, each with a card, x or -. Walk along the row at a steady pace. Children with an x clap.', 'Write kick, snare and hat as three rows under each other. Let the class read the grid like a map.', 'Show ((step) mod 8) + 1 with the numbers 7, 8 and 1. Ask what would happen without the plus 1.', 'Change one item in a list while the beat runs. Point at the moment the new hit is heard.'],
  watch: ['The off steps have no rest, so the pattern speeds up over the gaps. Hit and silence must take the same time.', 'The counter starts at 0 and reads letter 0, which is empty. Add 1 before the first read.', 'Each drum has its own counter in its own loop, and they slide apart. Use one clock.'],
  ask: ['How many half beat steps are in a bar of 4 beats? 8.', 'What does mod 8 do for the counter? After 8 it sends it back to the start.', 'Why use a list and not twenty blocks? The player can change a list while the music plays.'],
  support: 'Use one drum and a pattern of four steps first. Then copy the row for a second drum.',
  stretch: 'Give the pads three values: 0 off, 1 soft, 2 loud, and set the volume before the hit.',
  homework: 'Listen to a song you like. Tap the kick and write it as a row of 8 signs with x and -.',
  easy: {
    title: 'Beat Box', story: 'An old radio learned three rhythms. Every rhythm is a line of eight letters, and the radio reads them one by one.', how: 'Keys 1, 2 and 3 pick a rhythm. Space switches the beat on and off.',
    backdrops: ['Urban'], vars: { step: 0, playing: 1, kick: 'x---x---', snare: '--x---x-', hits: 0 }, show: ['kick', 'snare', 'step'],
    sprites: [
      { name: 'Radio', from: 'Radio', x: -40, y: -95, size: 120, code: `
when green flag clicked
set tempo to 130
set [step] to 0
set [hits] to 0
set [playing] to 1
set [kick] to [x---x---]
set [snare] to [--x---x-]
forever
  if <(playing) = 1> then
    set [step] to (((step) mod 8) + 1)
    broadcast [tick]
  end
  rest for 0.5 beats
end

when I receive [tick]
if <(letter (step) of (kick)) = [x]> then
  change [hits] by 1
  set size to 130 %
  play drum 2 for 0.25 beats
  set size to 120 %
end

when I receive [tick]
if <(letter (step) of (snare)) = [x]> then
  switch costume to [Radio-b]
  play drum 1 for 0.25 beats
  switch costume to [Radio-a]
end

when I receive [tick]
play drum 6 for 0.25 beats

when [1] key pressed
set [kick] to [x---x---]
set [snare] to [--x---x-]

when [2] key pressed
set [kick] to [x--x--x-]
set [snare] to [--x---x-]

when [3] key pressed
set [kick] to [xx-x-x--]
set [snare] to [--x---xx]

when [space] key pressed
set [playing] to ((1) - (playing))
set [step] to 0` },
      { name: 'Dancer', from: 'Hippo1', x: 120, y: -90, size: 75, rot: 'left-right', code: `
when I receive [tick]
if <((step) mod 2) = 1> then
  point in direction 90
else
  point in direction -90
end
change y by 8
rest for 0.2 beats
set y to -90` }
    ],
    steps: [
      { title: 'Start the clock', do: 'In a forever loop, count step from 1 to 8 and back to 1. Send tick and rest for half a beat.', code: 'set [step] to (((step) mod 8) + 1)\nbroadcast [tick]\nrest for 0.5 beats' },
      { title: 'Read the kick', do: 'On tick, look at the letter with the number step. If it is an x, play drum 2.', code: 'if <(letter (step) of (kick)) = [x]> then\n  play drum 2 for 0.25 beats\nend' },
      { title: 'Add snare and hat', do: 'The snare reads its own line. The hat plays drum 6 on every tick.' },
      { title: 'Pick a rhythm', do: 'Keys 1, 2 and 3 write new letters into kick and snare.' },
      { title: 'Move to it', do: 'Let the radio grow on a kick and the hippo turn on every step.' }
    ],
    play: [['is', 'v("step") >= 1 && v("playing") === 1', 'the beat starts'], ['wait', 1.95], ['is', 'v("hits") >= 2 && v("hits") <= 4', 'kick plays on steps 1 and 5'], ['shot'], ['key', '2'], ['is', 'v("kick") === "x--x--x-"', 'key 2 changes the pattern'], ['wait', 2], ['is', 'v("step") >= 1 && v("step") <= 8', 'the counter stays from 1 to 8'], ['key', 'space'], ['wait', 1], ['is', 'v("step") === 0 && v("playing") === 0', 'space stops the beat'], ['set', 'hits', 0], ['wait', 1], ['is', 'v("hits") === 0', 'silence'], ['key', 'space'], ['wait', 1], ['is', 'v("hits") > 0', 'and it starts again'], ['flag'], ['is', 'v("kick") === "x---x---" && v("playing") === 1', 'resets']]
  },
  tough: {
    title: 'Drum Sequencer', story: 'A light board for your own beats. Each row is a drum, each column is a step, and the arrow shows what is playing.', how: 'Click pads to switch them on or off. Space starts and stops. Up and down arrows change the tempo. R makes a random beat, C clears the board.',
    backdrops: ['Night City'], vars: { step: 0, playing: 1, speed: 120, i: 0, 'pads on': 0 }, lists: { pads: [], starter: [1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 0] }, show: ['speed', 'pads on'],
    stage: { code: `
when green flag clicked
set [speed] to 120
set tempo to (speed)
set [playing] to 1
set [step] to 0
fill board 0
broadcast [build]
forever
  if <(playing) = 1> then
    set [step] to (((step) mod 8) + 1)
    broadcast [tick]
  end
  rest for 0.5 beats
end

define fill board (kind) :: fast
delete all of [pads]
set [i] to 0
repeat 24
  change [i] by 1
  if <(kind) = 0> then
    add (item (i) of [starter]) to [pads]
  end
  if <(kind) = 1> then
    if <(pick random 1 to 3) = 1> then
      add 1 to [pads]
    else
      add 0 to [pads]
    end
  end
  if <(kind) = 2> then
    add 0 to [pads]
  end
end
count pads

define count pads :: fast
set [pads on] to 0
set [i] to 0
repeat 24
  change [i] by 1
  change [pads on] by (item (i) of [pads])
end

when I receive [changed]
count pads

when [r] key pressed
fill board 1

when [c] key pressed
fill board 2

when [space] key pressed
set [playing] to ((1) - (playing))
set [step] to 0

when [up arrow] key pressed
if <(speed) < 200> then
  change [speed] by 10
  set tempo to (speed)
end

when [down arrow] key pressed
if <(speed) > 60> then
  change [speed] by -10
  set tempo to (speed)
end` },
    sprites: [
      { name: 'Pad', from: 'Button3', x: -124, y: 70, size: 42, visible: false, vars: { id: 0, column: 0 }, sounds: ['Pop'], code: `
when I receive [build]
hide
make pads

define make pads :: fast
set [id] to 0
repeat 24
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I start as a clone
set [column] to ((((id) - 1) mod 8) + 1)
go to x: (((column) * 46) - 170) y: ((70) - (([floor] of (((id) - 1) / 8)) * 65))
show
forever
  if <(item (id) of [pads]) = 1> then
    switch costume to [button3-b]
  else
    switch costume to [button3-a]
  end
  if <(column) = (step)> then
    set size to 50 %
  else
    set size to 42 %
  end
end

when this sprite clicked
if <(id) > 0> then
  replace item (id) of [pads] with ((1) - (item (id) of [pads]))
  start sound [Pop]
  broadcast [changed]
end` },
      { name: 'Hat', from: 'Drum-highhat', x: -200, y: 70, size: 65, code: `
when I receive [tick]
if <(item (step) of [pads]) = 1> then
  switch costume to [drum-highhat-b]
  play drum 6 for 0.25 beats
  switch costume to [drum-highhat-a]
end` },
      { name: 'Snare', from: 'Drum-snare', x: -200, y: 5, size: 75, code: `
when I receive [tick]
if <(item ((step) + 8) of [pads]) = 1> then
  switch costume to [drum-snare-b]
  play drum 1 for 0.25 beats
  switch costume to [drum-snare-a]
end` },
      { name: 'Kick', from: 'Drum', x: -200, y: -60, size: 65, code: `
when I receive [tick]
if <(item ((step) + 16) of [pads]) = 1> then
  switch costume to [drum-b]
  play drum 2 for 0.25 beats
  switch costume to [drum-a]
end` },
      { name: 'Playhead', from: 'Arrow1', x: -124, y: 112, size: 55, costume: 'arrow1-c', code: `
when green flag clicked
go to x: -124 y: 112
show

when I receive [tick]
set x to (((step) * 46) - 170)` }
    ],
    steps: [
      { title: 'Plan the list', do: 'pads holds 24 items: 1 to 8 for the hat, 9 to 16 for the snare, 17 to 24 for the kick. A 1 is a hit.' },
      { title: 'Build the board', do: 'The pad makes 24 clones. Each works out its own column and row from its id.', code: 'set [column] to ((((id) - 1) mod 8) + 1)' },
      { title: 'Show the pattern', do: 'Every pad looks at its own item for ever. Blue means on, gray means off.' },
      { title: 'Click to change', do: 'A click replaces the item with 1 minus the old value and sends changed.' },
      { title: 'Run the clock', do: 'The stage counts step from 1 to 8, sends tick and rests for half a beat. The playhead moves to that column.' },
      { title: 'Play the drums', do: 'Each drum reads its own part of the list: step, step + 8 or step + 16.', code: 'if <(item ((step) + 8) of [pads]) = 1> then\n  play drum 1 for 0.25 beats\nend' },
      { title: 'Add the controls', do: 'Space stops and starts, arrows change the tempo, R fills at random, C clears.' }
    ],
    hints: ['Clicking one pad changes another? Check the id. The first clone must have id 1, not 0.', 'If every row plays the hat pattern, the + 8 and + 16 are missing.', 'When a pattern sounds uneven, look for a drum block that sits in the clock loop. The clock should only count, send and rest.'],
    play: [['wait', 0.3], ['is', 'clones("Pad") === 24 && l("pads").length === 24 && v("pads on") === 9', '24 pads with a starter beat'], ['is', 'all("Pad")[0].x === -124 && all("Pad")[23].x === 198 && all("Pad")[23].y === -60', 'pads stand in 3 rows of 8'], ['wait', 1], ['is', 'v("step") >= 3 && s("Playhead").x === v("step") * 46 - 170', 'the playhead follows the step'], ['click', 'Pad', 1], ['is', 'l("pads")[1] == 1 && v("pads on") === 10 && all("Pad")[1].costume === "button3-b"', 'a click switches pad 2 on'], ['click', 'Pad', 1], ['is', 'l("pads")[1] == 0 && v("pads on") === 9', 'and off again'], ['key', 'r'], ['wait', 0.2], ['is', 'l("pads").length === 24', 'random beat keeps 24 pads'], ['shot'], ['key', 'c'], ['wait', 0.2], ['is', 'v("pads on") === 0 && all("Pad").every((p) => p.costume === "button3-a")', 'clear switches all off'], ['key', 'space'], ['wait', 1], ['is', 'v("step") === 0', 'space stops the clock'], ['key', 'space'], ['wait', 0.6], ['is', 'v("step") > 0', 'space starts it'], ['key', 'up arrow'], ['is', 'v("speed") === 130', 'tempo up'], ['flag'], ['wait', 0.3], ['is', 'clones("Pad") === 24 && v("pads on") === 9 && v("speed") === 120', 'starts fresh']]
  },
  questions: [
    { l: 1, q: 'What is a step in a drum pattern?', a: ['One small slot that hits or rests', 'The volume of a drum', 'The name of the song', 'A full minute of music'], why: 'A bar is cut into equal steps, and each one is a hit or silence.' },
    { l: 1, q: 'What does the playhead show?', a: ['The step that is playing now', 'The loudest drum', 'The end of the song', 'The player with the best score'], why: 'It moves along the steps in time with the music.' },
    { l: 1, q: 'A bar has 4 beats. How many steps of half a beat fit in it?', a: ['8', '4', '2', '16'], why: '4 divided by 0.5 is 8.' },
    { l: 1, q: 'What must an off step still do?', a: ['Take the same time as a hit', 'Play a different drum', 'Stop the script', 'Skip to the next hit'], why: 'If silence took no time, the rhythm would rush.' },
    { l: 2, q: 'How many kicks does this pattern play in one round?', code: 'set [pattern] to [x-xx--x-]\nset [step] to 0\nset [kicks] to 0\nrepeat (length of (pattern))\n  change [step] by 1\n  if <(letter (step) of (pattern)) = [x]> then\n    change [kicks] by 1\n  end\nend', prove: ['v("kicks")'], a: ['4', '8', '3', '5'], why: 'There is an x at steps 1, 3, 4 and 7.' },
    { l: 2, q: 'step is 8. What is it after this block?', code: 'set [step] to (((step) mod 8) + 1)', proof: 'set [step] to 8\nset [step] to (((step) mod 8) + 1)', prove: ['v("step")'], a: ['1', '9', '0', '8'], why: '8 mod 8 is 0, and plus 1 gives 1. The round starts again.' },
    { l: 2, q: 'Pads 1 to 8 are row 1, 9 to 16 are row 2. In which column is pad 13?', code: 'set [column] to ((((13) - 1) mod 8) + 1)', prove: ['v("column")'], a: ['5', '4', '13', '6'], why: '13 minus 1 is 12, 12 mod 8 is 4, plus 1 is 5.' },
    { l: 2, q: 'What does the click do to a pad that holds 1?', code: 'replace item (id) of [pads] with ((1) - (item (id) of [pads]))', a: ['It becomes 0', 'It becomes 2', 'It stays 1', 'It is deleted from the list'], why: '1 minus 1 is 0. A second click gives 1 minus 0, which is 1.' },
    { l: 2, q: 'You click a pad that the playhead has just passed. When do you hear the change?', a: ['In the next round', 'At once', 'After the flag is clicked', 'Never'], why: 'The list is read when the counter comes to that step again.' },
    { l: 3, q: 'This rhythm rushes over the gaps. What is the fix?', code: 'forever\n  set [step] to (((step) mod 8) + 1)\n  if <(letter (step) of (pattern)) = [x]> then\n    play drum 2 for 0.5 beats\n  end\nend', a: ['Add else with a rest of 0.5 beats', 'Use a longer pattern of 16 letters', 'Change mod 8 to mod 4', 'Start the step counter at 1'], why: 'A step without an x takes no time at all. A rest gives it the same length as a hit.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [text] to []\nset [step] to 5\nrepeat 5\n  set [step] to (((step) mod 8) + 1)\n  set [text] to (join (text) (step))\nend\nsay (text)', prove: ['s("Cat").saying'], a: ['67812', '56781', '67891', '67801'], why: 'After 5 come 6, 7 and 8. Then it goes back to 1 and 2.' },
    { l: 3, q: 'Kick, snare and hat each count their own steps. Later they do not match. What is the best design?', a: ['One clock counts and sends a tick to all', 'All three loops get a shorter wait', 'The kick waits for the snare to finish', 'Each drum gets a longer pattern'], why: 'With one counter there is only one time, so nothing can slide apart.' },
    { l: 3, q: 'The pads list has 24 items for 3 drums. Which item is step 6 of the third drum?', code: 'set [step] to 6\nset [item] to ((step) + 16)', prove: ['v("item")'], a: ['22', '18', '14', '9'], why: 'The first two drums take 16 items, and 6 more is 22.' },
    { l: 3, q: 'You want 16 steps in place of 8. What must change?', a: ['The mod number and the length of the rows', 'Only the tempo of the song', 'Only the drum numbers', 'The size of the playhead'], why: 'The counter must run to 16, and every row needs 16 items to read.' }
  ]
}
