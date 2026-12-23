// heard() lists the note numbers that the music blocks really played
const EAR = (sprite) => `(() => { const find = Array.prototype.find; let t; Array.prototype.find = function (...a) { if (this[0]?.runtime) t = this[0]; return find.apply(this, a) }; s('${sprite}'); Array.prototype.find = find; const R = t.runtime, P = R._primitives; const play = P.music_playNoteForBeats; if (!play.ears) { P.music_playNoteForBeats = (a, u) => { if (!u.stackFrame.seen) { u.stackFrame.seen = 1; window.tune.push(Number(a.NOTE)) } return play(a, u) }; P.music_playNoteForBeats.ears = 1 } window.tune = []; window.heard = () => window.tune; R.targets.forEach((x) => x.blocks.resetCache()); return true })()`

export default {
  id: 'L2S39', title: 'Music with code', concept: 'Notes, beats, instruments and tempo',
  goals: ['I can play a tune with note numbers and beats.', 'I can change the instrument and the tempo.', 'I can keep three tracks together with one message for each bar.'],
  hook: 'A piano key is a number. A long note is a bigger number. Write down two numbers for each note and a whole song fits on a sticky note.',
  explain: [
    "The **Music** extension plays notes by number. 60 is middle C. One more is the next key on a piano, black keys included. Twelve more is the same note one **octave** higher.",
    "Length is counted in **beats**, not seconds. The **tempo** says how many beats fit in a minute. At tempo 60 one beat lasts one second. At 120 it lasts half a second. Change the tempo and the whole song speeds up without touching a note.",
    "**Set instrument to** picks the sound for this sprite only. Two sprites can play a flute and a bass at the same time, each from its own script. A **rest** is silence that lasts for some beats.",
    "Scripts that play for a long time drift apart by tiny amounts. So one **conductor** sends a message at the start of every **bar** of 4 beats. All tracks start their bar at that message, and small errors cannot add up."
  ],
  why: 'Music apps and game soundtracks store songs as notes, beats and tempo, so the music can speed up when the boss arrives.',
  blocks: ['play note () for () beats', 'rest for () beats', 'set tempo to ()', 'change tempo by ()', 'play drum () for () beats', 'broadcast ()', 'when I receive ()'],
  examples: [
    { title: 'Three steps up and home', code: 'when green flag clicked\nset instrument to 12\nset tempo to 100\nplay note 60 for 0.5 beats\nplay note 62 for 0.5 beats\nplay note 64 for 1 beats\nplay note 60 for 2 beats', note: 'The beats add up to 4, which is one full bar.' },
    { title: 'A chord from three scripts', code: 'when I receive [chord]\nplay note 60 for 2 beats\n\nwhen I receive [chord]\nplay note 64 for 2 beats\n\nwhen I receive [chord]\nplay note 67 for 2 beats', note: 'One play note block holds its script, so notes together need separate scripts.' },
    { title: 'Bass and rests', code: 'when I receive [bar]\nset instrument to 6\nplay note 36 for 1 beats\nrest for 1 beats\nplay note 43 for 1 beats\nrest for 1 beats', note: 'Rests keep the count right. Without them the bar would be too short.' }
  ],
  vocab: ['Beat: the steady pulse you tap your foot to.', 'Tempo: beats per minute.', 'Bar: a group of beats, here 4.', 'Octave: 12 steps up or down to the same note name.', 'Track: one part of the music, such as drums or bass.'],
  teach: ['Clap a steady beat together. Clap twice as fast on half beats. Write 1, 0.5 and 2 on the board and clap each one.', 'Play 60, 62, 64, 65, 67 and let a child sing along. Then play 60 and 72 and ask what is the same.', 'Let two scripts of different length loop side by side. Listen to them fall apart. Then add the bar message.', 'Mute one track while the others play. Ask what the bass was doing for the song.'],
  watch: ['Beats in one track add up to 3.5 or 4.5, so it never fits the bar. Add the numbers with a finger on each block.', 'The child expects set instrument on one sprite to change all sprites. Each sprite needs its own.', 'Notes are placed in a row and should sound together. One script plays one note at a time.'],
  ask: ['How long is a beat at tempo 120? Half a second.', 'What is one octave above 64? 76.', 'Why does the conductor send a message for every bar? To pull all tracks back to the same start.'],
  support: 'Give the note numbers for one bar as a row on paper and let the child choose only the beats.',
  stretch: 'Add a fourth track that plays only in every fourth bar as a fill.',
  homework: 'Write your own tune with 8 notes. Give each note a number and a length, and make the beats add up to 8.',
  easy: {
    title: 'First Tune', story: 'The elephant plays a small tune at sunset. It is a new melody in two parts: a question and an answer.', how: 'The flag starts the tune. Press 1, 2 or 3 for another instrument. Up and down arrows change the tempo.',
    backdrops: ['Savanna'], vars: { speed: 110 }, show: ['speed'],
    sprites: [
      { name: 'Trumpet', from: 'Trumpet', x: 95, y: -28, size: 65, code: `
when I receive [note]
switch costume to [trumpet-b]
wait 0.12 seconds
switch costume to [trumpet-a]` },
      { name: 'Elephant', from: 'Elephant', x: -30, y: -70, size: 110, rot: 'left-right', code: `
when green flag clicked
set [speed] to 110
set tempo to (speed)
set instrument to 9
say []
repeat 2
  sing 60 0.5
  sing 64 0.5
  sing 67 1
  sing 69 0.5
  sing 67 0.5
  sing 64 1
  sing 62 0.5
  sing 64 0.5
  sing 65 0.5
  sing 62 0.5
  sing 60 2
  rest for 1 beats
end
switch costume to [elephant-a]
say [Thank you!]

define sing (key) (beats)
broadcast [note]
next costume
play note (key) for (beats) beats

when [up arrow] key pressed
if <(speed) < 200> then
  change [speed] by 10
  set tempo to (speed)
end

when [down arrow] key pressed
if <(speed) > 50> then
  change [speed] by -10
  set tempo to (speed)
end

when [1] key pressed
set instrument to 9

when [2] key pressed
set instrument to 12

when [3] key pressed
set instrument to 16` }
    ],
    steps: [
      { title: 'Set up the player', do: 'Set the tempo from the variable speed and choose instrument 9, the trombone.' },
      { title: 'Make a sing block', do: 'It takes a key and beats, sends note, changes the costume and plays.', code: 'define sing (key) (beats)\nbroadcast [note]\nplay note (key) for (beats) beats' },
      { title: 'Write the question', do: 'The first six notes add up to 4 beats: 60, 64, 67, 69, 67, 64. Give the notes 0.5 or 1 beat.' },
      { title: 'Write the answer', do: 'Answer with 62, 64, 65, 62 and a long 60, so that the tune comes home. Then rest for 1 beat.' },
      { title: 'Repeat and tune', do: 'Play it twice. Add keys that change the tempo by 10 and the instrument.' }
    ],
    play: [['is', EAR('Elephant'), 'listen'], ['flag'], ['is', 'heard()[0] === 60', 'starts on 60'], ['wait', 3], ['is', 'heard().slice(0, 6).join() === "60,64,67,69,67,64"', 'plays the question in order'], ['shot'], ['key', 'up arrow'], ['is', 'v("speed") === 120', 'the tempo can rise'], ['wait', 9], ['is', 'heard().length === 22 && heard()[10] === 60', 'two times 11 notes'], ['is', 's("Elephant").saying === "Thank you!"', 'the end'], ['set', 'speed', 200], ['key', 'up arrow'], ['is', 'v("speed") === 200', 'the tempo has a limit'], ['flag'], ['is', 'v("speed") === 110 && s("Elephant").saying === ""', 'resets']]
  },
  tough: {
    title: 'Loop Station', story: 'Three instruments, one dancer and you at the mixing desk. Build a groove by switching tracks on and off while the loop never stops.', how: 'Keys 1, 2 and 3 (or a click) mute the drums, the bass and the keys. Up and down arrows change the tempo. Space changes the melody.',
    backdrops: ['Concert'], vars: { bar: 0, speed: 110, drums: 1, bass: 1, keys: 1, tune: 1 }, lists: { roots: [36, 33, 41, 43], 'tune 1': [72, 0, 76, 74, 72, 0, 69, 0], 'tune 2': [67, 69, 72, 0, 76, 0, 74, 72] }, show: ['bar', 'speed'],
    stage: { code: `
when green flag clicked
set [speed] to 110
set tempo to (speed)
set [bar] to 0
set [drums] to 1
set [bass] to 1
set [keys] to 1
set [tune] to 1
wait 0.2 seconds
forever
  set [bar] to (((bar) mod 4) + 1)
  broadcast [bar]
  rest for 4 beats
end

when [up arrow] key pressed
if <(speed) < 180> then
  change [speed] by 10
  set tempo to (speed)
end

when [down arrow] key pressed
if <(speed) > 60> then
  change [speed] by -10
  set tempo to (speed)
end

when [1] key pressed
set [drums] to ((1) - (drums))

when [2] key pressed
set [bass] to ((1) - (bass))

when [3] key pressed
set [keys] to ((1) - (keys))

when [space] key pressed
set [tune] to ((3) - (tune))` },
    sprites: [
      { name: 'Drums', from: 'Drum Kit', x: 0, y: -45, size: 110, code: `
when I receive [bar]
repeat 4
  beat 2
  beat 6
  beat 1
  beat 6
end

define beat (drum)
if <(drums) = 1> then
  next costume
  play drum (drum) for 0.25 beats
else
  rest for 0.25 beats
end

when green flag clicked
forever
  set [ghost] effect to ((60) * ((1) - (drums)))
end

when this sprite clicked
set [drums] to ((1) - (drums))` },
      { name: 'Bass', from: 'Guitar-electric1', x: -150, y: -50, size: 100, vars: { root: 36 }, code: `
when I receive [bar]
set instrument to 6
set [root] to (item (bar) of [roots])
pluck (root) 1
pluck (root) 0.5
pluck ((root) + 12) 0.5
pluck ((root) + 7) 1
pluck (root) 1

define pluck (key) (beats)
if <(bass) = 1> then
  next costume
  play note (key) for (beats) beats
else
  rest for (beats) beats
end

when green flag clicked
forever
  set [ghost] effect to ((60) * ((1) - (bass)))
end

when this sprite clicked
set [bass] to ((1) - (bass))` },
      { name: 'Keys', from: 'Keyboard', x: 145, y: -50, size: 110, vars: { i: 0, key: 0 }, code: `
when I receive [bar]
set instrument to 16
set [i] to 0
repeat 8
  change [i] by 1
  if <(tune) = 1> then
    set [key] to (item (i) of [tune 1])
  else
    set [key] to (item (i) of [tune 2])
  end
  if <<(keys) = 1> and <(key) > 0>> then
    switch costume to [keyboard-b]
    play note (key) for 0.5 beats
  else
    switch costume to [keyboard-a]
    rest for 0.5 beats
  end
end

when green flag clicked
forever
  set [ghost] effect to ((60) * ((1) - (keys)))
end

when this sprite clicked
set [keys] to ((1) - (keys))` },
      { name: 'Dancer', from: 'Ten80 Dance', x: 75, y: -20, size: 45, costumes: ['Ten80 stance', 'Ten80 top R step', 'Ten80 top L step', 'Ten80 pop left', 'Ten80 pop right', 'Ten80 pop R arm'], code: `
when I receive [bar]
repeat 4
  next costume
  rest for 1 beats
end` }
    ],
    steps: [
      { title: 'Hire a conductor', do: 'The stage sets the tempo. In a forever loop it counts the bar from 1 to 4, sends bar and rests for 4 beats.', code: 'set [bar] to (((bar) mod 4) + 1)\nbroadcast [bar]\nrest for 4 beats' },
      { title: 'Lay down the drums', do: 'On bar, play sixteen quarter beats: a kick (2), a hat (6), a snare (1) and a hat (6), four times over.' },
      { title: 'Add the bass', do: 'Read the root note of this bar from the list roots. Play it five times with beats that add up to 4, some of them higher.' },
      { title: 'Add a melody', do: 'The keys walk through a list of 8 half beats. A 0 in the list means a rest.' },
      { title: 'Build the mute switches', do: 'Each track has a variable that is 1 or 0. When it is 0, the track rests for the same number of beats.', code: 'set [drums] to ((1) - (drums))' },
      { title: 'Show what is muted', do: 'Fade an instrument with the ghost effect while its track is off.' },
      { title: 'Mix live', do: 'Arrows change the tempo between 60 and 180. Space swaps the two tunes.' }
    ],
    hints: ['A muted track must still count. If it plays nothing and also rests for nothing, it runs ahead of the others.', 'If one track sounds late, add up its beats. Each bar must have exactly 4.', 'Never put the forever loop in the tracks. They play one bar and wait for the next message.'],
    play: [['is', EAR('Drums'), 'listen'], ['flag'], ['wait', 0.4], ['is', 'v("bar") === 1 && heard().includes(36) && heard().includes(72)', 'bass and keys start in bar 1'], ['wait', 1.2], ['shot'], ['wait', 1.1], ['is', 'v("bar") === 2 && heard().includes(33)', 'bar 2 has a new root note'], ['key', '2'], ['is', 'v("bass") === 0', 'key 2 mutes the bass'], ['wait', 2.3], ['is', '(window.low = heard().filter((q) => q < 60).length) > 0 && s("Bass").ghost === 60', 'the bass fades'], ['wait', 4], ['is', 'heard().filter((q) => q < 60).length === window.low', 'a muted bass stays silent'], ['is', 'heard().filter((q) => q >= 60).length > 12', 'the keys go on'], ['key', 'up arrow'], ['is', 'v("speed") === 120', 'faster'], ['key', 'space'], ['wait', 2.5], ['is', 'v("tune") === 2 && heard().includes(67)', 'the second tune'], ['click', 'Drums'], ['is', 'v("drums") === 0', 'a click mutes the drums'], ['flag'], ['wait', 0.3], ['is', 'v("bar") === 1 && v("drums") === 1 && v("bass") === 1 && v("speed") === 110', 'starts fresh']]
  },
  questions: [
    { l: 1, q: 'What does the tempo tell you?', a: ['How many beats fit in a minute', 'How loud the music is', 'Which instrument plays', 'How many notes the tune has'], why: 'A higher tempo means more beats each minute, so the song is faster.' },
    { l: 1, q: 'What is a rest?', a: ['Silence that lasts for some beats', 'The last note of a song', 'A very quiet drum', 'A stop all block'], why: 'A rest takes up time in the bar without a sound.' },
    { l: 1, q: 'Note 60 is a C. Which number is the C one octave higher?', a: ['72', '61', '68', '120'], why: 'An octave is 12 steps.' },
    { l: 1, q: 'set instrument to 12 runs on the Cat. Who plays with instrument 12?', a: ['Only the Cat', 'All sprites', 'Only the stage', 'The next sprite in the list'], why: 'Every sprite has its own instrument.' },
    { l: 2, q: 'The tempo is 60. How many seconds does this take?', code: 'set tempo to 60\nplay note 60 for 1 beats\nplay note 64 for 0.5 beats\nplay note 67 for 0.5 beats\nrest for 2 beats', a: ['4', '3', '2', '60'], why: 'At tempo 60 one beat is one second, and the beats add up to 4.' },
    { l: 2, q: 'How many notes are played?', code: 'set tempo to 240\nrepeat 3\n  play note 60 for 0.5 beats\n  rest for 0.5 beats\n  play note 62 for 0.5 beats\nend', proof: 'set tempo to 240\nset [count] to 0\nrepeat 3\n  play note 60 for 0.5 beats\n  change [count] by 1\n  rest for 0.5 beats\n  play note 62 for 0.5 beats\n  change [count] by 1\nend', prove: ['v("count")'], a: ['6', '9', '3', '2'], why: 'Two notes in each pass, three passes. A rest is not a note.' },
    { l: 2, q: 'Which note number is played last?', code: 'set tempo to 240\nset [key] to 60\nrepeat 4\n  play note (key) for 0.25 beats\n  change [key] by 2\nend', proof: 'set tempo to 240\nset [key] to 60\nrepeat 4\n  play note (key) for 0.25 beats\n  set [last] to (key)\n  change [key] by 2\nend', prove: ['v("last")'], a: ['66', '68', '62', '60'], why: 'The notes are 60, 62, 64 and 66. key becomes 68 after the last one is played.' },
    { l: 2, q: 'You want three notes to sound at the same moment. What do you need?', a: ['Three scripts started together', 'One script with three notes', 'A higher tempo', 'A repeat 3 loop'], why: 'A play note block holds its own script until the note ends.' },
    { l: 2, q: 'Two bars of 4 beats are needed. How many times must this loop repeat?', code: 'repeat 8\n  play drum 2 for 0.5 beats\n  play drum 6 for 0.5 beats\nend', a: ['8, as it is', '4', '16', '2'], why: 'Each pass is 1 beat long, and two bars have 8 beats.' },
    { l: 3, q: 'A muted bass comes back out of time. What is wrong in this script?', code: 'if <(bass) = 1> then\n  play note 36 for 1 beats\nend\nif <(bass) = 1> then\n  play note 43 for 1 beats\nend', a: ['A muted track must rest for the same beats', 'The bass needs a higher note number', 'The bass should not be a variable', 'The tempo must be set after each note'], why: 'With no rest the script finishes at once, so a track that is switched on in the middle is not where the others are.' },
    { l: 3, q: 'What is the bar number after 6 messages?', code: 'set [bar] to 0\nrepeat 6\n  set [bar] to (((bar) mod 4) + 1)\nend', prove: ['v("bar")'], a: ['2', '6', '3', '1'], why: 'It counts 1, 2, 3, 4, 1, 2.' },
    { l: 3, q: 'Drums and bass each have their own forever loop. After a minute they are apart. What is the best design?', a: ['One sprite sends a message for every bar', 'Both sprites use a higher tempo', 'Both sprites play the same notes', 'One sprite waits an extra second'], why: 'A shared start for each bar removes the small errors before they add up.' },
    { l: 3, q: 'At tempo 150, how many seconds is a bar of 4 beats?', code: 'set [seconds] to (((60) / (150)) * 4)', prove: ['v("seconds")'], a: ['1.6', '2.5', '4', '0.4'], why: 'One beat is 60 / 150 = 0.4 seconds. Four beats are 1.6 seconds.' },
    { l: 3, q: 'What does the sprite say?', code: 'set tempo to 480\ndelete all of [song]\nadd 60 to [song]\nadd 0 to [song]\nadd 67 to [song]\nset [i] to 0\nset [heard] to 0\nrepeat (length of [song])\n  change [i] by 1\n  if <(item (i) of [song]) > 0> then\n    play note (item (i) of [song]) for 0.5 beats\n    change [heard] by 1\n  else\n    rest for 0.5 beats\n  end\nend\nsay (heard)', prove: ['s("Cat").saying'], a: ['2', '3', '67', '0'], why: 'The 0 in the list means a rest, so only two items are played.' }
  ]
}
