// heard() lists the note numbers that the music blocks really played
const EAR = (sprite) => `(() => { const find = Array.prototype.find; let t; Array.prototype.find = function (...a) { if (this[0]?.runtime) t = this[0]; return find.apply(this, a) }; s('${sprite}'); Array.prototype.find = find; const R = t.runtime, P = R._primitives; const play = P.music_playNoteForBeats; if (!play.ears) { P.music_playNoteForBeats = (a, u) => { if (!u.stackFrame.seen) { u.stackFrame.seen = 1; window.tune.push(Number(a.NOTE)) } return play(a, u) }; P.music_playNoteForBeats.ears = 1 } window.tune = []; window.heard = () => window.tune; R.targets.forEach((x) => x.blocks.resetCache()); return true })()`

export default {
  id: 'L2S41', title: 'Compose a piece', concept: 'Scales, form and melodies made by rules',
  goals: ['I can build a scale from a start note and a row of steps.', 'I can write rules that make a random melody sound right.', 'I can give a piece a form with a part that comes back.'],
  hook: 'Let a cat walk on a piano and you get noise. Let the cat walk only on certain keys, and only to a neighbor each time, and people will ask who wrote the song.',
  explain: [
    "A **scale** is a small set of notes that sound good together. A major scale starts on any note and goes up by 2, 2, 1, 2, 2, 2, 1. Store the notes in a list and say \"note 3 of the scale\" in place of a number.",
    "Pure random notes jump about. Good melodies mostly take **small steps**. So do not pick a new note. Pick a step from -2 to 2 and add it to the last place in the scale.",
    "A melody wants to come home. End each part on note 1 of the scale, the **home note**. The ear hears a full stop.",
    "**Form** is the order of the parts. In **A B A** the first part comes back after something new. To repeat a part exactly you must save it in a list, because a second random run would give other notes."
  ],
  why: 'Some games write their own music while you play. They follow rules like these, so the music stays fresh and still sounds right.',
  blocks: ['add () to []', 'item () of []', 'pick random () to ()', 'play note () for () beats', 'define () with inputs', 'delete () of []', 'length of []'],
  examples: [
    { title: 'Build a major scale', code: 'when green flag clicked\ndelete all of [scale]\nset [key] to 60\nset [i] to 0\nrepeat 8\n  add (key) to [scale]\n  change [i] by 1\n  change [key] by (letter (i) of [2212221])\nend', note: 'Change 60 and the whole scale moves to another start note.' },
    { title: 'A walk on the scale', code: 'when green flag clicked\nset [place] to 1\nrepeat 8\n  play note (item (place) of [scale]) for 0.5 beats\n  change [place] by (pick random -2 to 2)\n  if <(place) < 1> then\n    set [place] to 1\n  end\n  if <(place) > 8> then\n    set [place] to 8\n  end\nend', note: 'Small steps and two fences keep the tune on the scale.' },
    { title: 'Form with one block', code: 'when green flag clicked\nplay part 1\nplay part 2\nplay part 1\n\ndefine play part (n)\nif <(n) = 1> then\n  play note 60 for 1 beats\nelse\n  play note 67 for 1 beats\nend', note: 'Three calls make A B A.' }
  ],
  vocab: ['Scale: a row of notes that belong together.', 'Home note: the note where a melody sounds finished.', 'Interval: how far it is from one note to the next.', 'Form: the order of the parts in a piece.', 'Chorus: the part that comes back.'],
  teach: ['Play 60, 62, 64, 65, 67, 69, 71 and stop. Everybody wants the last note. Play 72 and talk about home.', 'Run a melody of pure random notes from 48 to 84, then one that walks on a scale. Vote for the better one.', 'Stop a tune on note 2, then on note 1. Ask which one sounds finished.', 'Play A, B and A again with a saved list. Then make A new each time. Ask who can hum the chorus.'],
  watch: ['The place runs below 1 or past the end of the list, and the note becomes empty. Add the two fences.', 'The chorus is composed again and not read from the list, so it is a new tune each time.', 'The scale list grows on every run because it was not emptied first.'],
  ask: ['Why pick a step and not a note? Small steps sound like a melody, big random jumps do not.', 'What makes a part sound finished? It ends on the home note.', 'How can a chorus come back exactly? Save its notes in a list and play the list again.'],
  support: 'Use a scale with five notes: 60, 62, 64, 67, 69. Nearly every order of them sounds fine.',
  stretch: 'Add a rhythm list next to the notes, so that some notes last twice as long.',
  homework: 'Write a melody with 8 numbers from 1 to 8. Take small steps and end on 1. Bring it to class to play.',
  easy: {
    title: 'Scale Climber', story: 'A ballerina climbs eight stairs, and every stair rings a note of the scale. Then she comes down again.', how: 'Space climbs up and down. M switches between a major and a minor scale. Up and down arrows move the start note.',
    backdrops: ['Theater'], vars: { start: 60, minor: 0, i: 0, key: 0, busy: 0 }, lists: { scale: [] }, show: ['start', 'minor'],
    sprites: [
      { name: 'Stair', from: 'Button2', x: -130, y: -105, size: 36, visible: false, vars: { n: 0 }, code: `
when green flag clicked
hide
set [n] to 0
repeat 8
  change [n] by 1
  create clone of [myself]
end

when I start as a clone
go to x: (((n) * 36) - 162) y: (((n) * 15) - 125)
show

when I receive [ring]
if <(n) = (i)> then
  switch costume to [button2-b]
else
  switch costume to [button2-a]
end` },
      { name: 'Ballerina', from: 'Ballerina', x: -126, y: -68, size: 65, rot: 'left-right', code: `
when green flag clicked
set [start] to 60
set [minor] to 0
set [busy] to 0
set tempo to 140
set instrument to 17
stand on 1

when [space] key pressed
if <(busy) = 0> then
  set [busy] to 1
  build scale
  point in direction 90
  set [i] to 0
  repeat 8
    change [i] by 1
    ring stair
  end
  point in direction -90
  repeat 7
    change [i] by -1
    ring stair
  end
  point in direction 90
  set [busy] to 0
end

define ring stair
stand on (i)
next costume
broadcast [ring]
play note (item (i) of [scale]) for 0.5 beats

define stand on (n)
go to x: (((n) * 36) - 162) y: (((n) * 15) - 83)

define build scale :: fast
delete all of [scale]
set [key] to (start)
set [i] to 0
repeat 8
  add (key) to [scale]
  change [i] by 1
  if <(minor) = 1> then
    change [key] by (letter (i) of [2122122])
  else
    change [key] by (letter (i) of [2212221])
  end
end

when [m] key pressed
set [minor] to ((1) - (minor))

when [up arrow] key pressed
if <(start) < 72> then
  change [start] by 1
end

when [down arrow] key pressed
if <(start) > 48> then
  change [start] by -1
end` }
    ],
    steps: [
      { title: 'Build the scale', do: 'Start with the note in start. Add it to the list, then step up by the numbers 2, 2, 1, 2, 2, 2, 1.', code: 'change [key] by (letter (i) of [2212221])' },
      { title: 'Stand on a stair', do: 'Make stand on with the input n. Each stair is 36 to the right and 15 higher.' },
      { title: 'Ring it', do: 'Move the dancer, change her pose, tell the stairs and play item i of the scale for half a beat.' },
      { title: 'Go up and down', do: 'Count i from 1 to 8, then back down to 1. Use busy so that a second press cannot start it twice.' },
      { title: 'Change the mood', do: 'M switches to the minor row 2122122. The arrows move the start note.' }
    ],
    play: [['is', EAR('Stair'), 'listen'], ['flag'], ['wait', 0.2], ['is', 'clones("Stair") === 8 && v("start") === 60', 'eight stairs'], ['key', 'space'], ['wait', 1.4], ['is', 'l("scale").join() === "60,62,64,65,67,69,71,72"', 'the major scale'], ['shot'], ['key', 'space'], ['wait', 3], ['is', 'heard().length === 15 && heard()[7] === 72 && heard()[14] === 60', 'up and down once, even when space is pressed twice'], ['is', 'v("busy") === 0 && s("Ballerina").x === -126', 'back on the first stair'], ['key', 'm'], ['key', 'up arrow'], ['key', 'up arrow'], ['key', 'space'], ['wait', 1], ['is', 'l("scale").join() === "62,64,65,67,69,70,72,74"', 'a minor scale from 62'], ['flag'], ['wait', 0.2], ['is', 'v("start") === 60 && v("minor") === 0 && clones("Stair") === 8', 'resets']]
  },
  tough: {
    title: 'Composer Robot', story: 'This robot writes a new song every time you ask. It follows three rules: small steps, stay on the scale, come home at the end of each part. Its chorus always comes back.', how: 'Space writes and plays a new song. P plays the same song again. Up and down arrows change the tempo.',
    backdrops: ['Space City 1'], vars: { place: 1, i: 0, playing: 0, speed: 140, form: 'A B C B', part: '', from: 0 }, lists: { scale: [60, 62, 64, 67, 69, 72, 74, 76], song: [] }, show: ['form', 'speed'],
    sprites: [
      { name: 'Note', from: 'Ball', x: -180, y: 0, size: 30, visible: false, vars: { n: 0 }, code: `
when I receive [show song]
if <(n) = 0> then
  hide
  draw notes
else
  delete this clone
end

when green flag clicked
hide
set [n] to 0

define draw notes :: fast
repeat (length of [song])
  change [n] by 1
  create clone of [myself]
end
set [n] to 0

when I start as a clone
go to x: (((((n) - 1) mod 16) * 26) - 195) y: (((item (n) of [song]) * 11) + ((60) - (([floor] of (((n) - 1) / 16)) * 95)))
if <<<(n) > 8> and <(n) < 17>> or <(n) > 24>> then
  set [color] effect to 130
end
if <<(n) > 16> and <(n) < 25>> then
  set [color] effect to 60
end
show

when I receive [sound]
if <(n) = (i)> then
  set size to 60 %
  repeat 5
    change size by -6
  end
end` },
      { name: 'Robot', from: 'Robot', x: 175, y: -115, size: 55, code: `
when green flag clicked
set [speed] to 140
set tempo to (speed)
set instrument to 17
set [playing] to 0
delete all of [song]
broadcast [show song]
say [Press space for a song]

when [space] key pressed
if <(playing) = 0> then
  compose
  broadcast [show song]
  broadcast [play]
end

when [p] key pressed
if <<(playing) = 0> and <(length of [song]) = 32>> then
  broadcast [play]
end

define compose :: fast
delete all of [song]
write part 1
write part 3
write part 5
copy part 9

define write part (home) :: fast
set [place] to (home)
repeat 7
  add (place) to [song]
  change [place] by (pick random -2 to 2)
  if <(place) < 1> then
    set [place] to 2
  end
  if <(place) > 8> then
    set [place] to 7
  end
end
if <(item (length of [song]) of [song]) > 3> then
  replace item (length of [song]) of [song] with 3
end
add 1 to [song]

define copy part (first) :: fast
set [from] to (first)
repeat 8
  add (item (from) of [song]) to [song]
  change [from] by 1
end

when I receive [play]
set [playing] to 1
set [i] to 0
repeat (length of [song])
  if <((i) mod 8) = 0> then
    set [part] to (letter ((((i) / 8) * 2) + 1) of (form))
    say (join [Part ] (part))
    next costume
  end
  change [i] by 1
  broadcast [sound]
  play note (item (item (i) of [song]) of [scale]) for 0.5 beats
end
say [Again? Press P]
set [playing] to 0

when [up arrow] key pressed
if <(speed) < 220> then
  change [speed] by 10
  set tempo to (speed)
end

when [down arrow] key pressed
if <(speed) > 80> then
  change [speed] by -10
  set tempo to (speed)
end` }
    ],
    steps: [
      { title: 'Choose a safe scale', do: 'The list scale has eight notes that all fit together. The song stores places from 1 to 8, not note numbers.' },
      { title: 'Write one part', do: 'Make write part. Start at home, add the place, then change it by a random step from -2 to 2. Do this 7 times.', code: 'add (place) to [song]\nchange [place] by (pick random -2 to 2)' },
      { title: 'Add fences and a landing', do: 'Turn back at 1 and 8. If the seventh note is too high, bring it down to 3, then finish on 1.' },
      { title: 'Repeat the chorus', do: 'Write the parts A, B and C. Then copy the 8 notes of B from the list to the end.', code: 'add (item (from) of [song]) to [song]\nchange [from] by 1' },
      { title: 'Play it', do: 'Go through the song. Look up the place in the scale and play that note for half a beat. Say the part every 8 notes.' },
      { title: 'Draw the score', do: 'Make one clone for each note. Its number decides x and row, its pitch decides y, its part decides the color.' },
      { title: 'Light the notes', do: 'On sound, the clone whose n equals i grows and shrinks back.' }
    ],
    hints: ['item (item i of song) of scale looks hard. Say it aloud: which place, then which note lives there.', 'If the chorus is different the second time, you composed it again. Copy it from the list.', 'Notes missing at the end? The place went past 8. Check both fences.'],
    play: [['is', EAR('Robot'), 'listen'], ['flag'], ['is', 'l("song").length === 0 && clones("Note") === 0', 'no song yet'], ['key', 'space'], ['wait', 0.5], ['is', 'l("song").length === 32 && clones("Note") === 32', '8 bars with 4 notes each'], ['is', 'l("song").every((q) => q >= 1 && q <= 8)', 'every note is on the scale'], ['is', '[7, 15, 23, 31].every((k) => l("song")[k] == 1)', 'every part comes home'], ['is', 'l("song").slice(8, 16).join() === l("song").slice(24, 32).join()', 'the chorus comes back exactly'], ['is', 'l("song").every((q, k) => k % 8 === 0 || k % 8 >= 6 || Math.abs(q - l("song")[k - 1]) <= 2)', 'small steps'], ['is', '(window.one = l("song").join()).length > 60', 'remember the song'], ['key', 'space'], ['is', 'l("song").join() === window.one', 'space cannot break a song that is playing'], ['wait', 2.2], ['shot'], ['wait', 6], ['is', 'v("playing") === 0 && heard().length === 32', 'plays all 32 notes'], ['is', 'heard().every((q, k) => q == l("scale")[l("song")[k] - 1])', 'plays what is written'], ['key', 'p'], ['wait', 1], ['is', 'v("playing") === 1 && l("song").join() === window.one', 'P plays the same song'], ['flag'], ['is', 'v("playing") === 0 && l("song").length === 0', 'starts fresh'], ['key', 'space'], ['wait', 0.3], ['is', 'clones("Note") === 32', 'and composes again']]
  },
  questions: [
    { l: 1, q: 'What is a scale?', a: ['A row of notes that fit together', 'The speed of the music', 'The number of instruments', 'A drum pattern of 8 steps'], why: 'Melodies are built from the notes of a scale.' },
    { l: 1, q: 'On which note does a melody sound finished?', a: ['The home note', 'The highest note', 'Any random note', 'The longest note'], why: 'Note 1 of the scale feels like a full stop.' },
    { l: 1, q: 'What does the form A B A mean?', a: ['The first part comes back at the end', 'Two parts play at the same time', 'The song has two notes', 'Every part is played twice'], why: 'A is played, then something new, then A again.' },
    { l: 1, q: 'Why save the chorus in a list?', a: ['To play exactly the same notes later', 'To make it louder', 'To change its tempo', 'To find its last note'], why: 'A new random run would give a different tune.' },
    { l: 2, q: 'The scale starts on 60 and steps up by 2, 2, 1. What is the fourth note?', code: 'set [key] to 60\nchange [key] by 2\nchange [key] by 2\nchange [key] by 1', prove: ['v("key")'], a: ['65', '64', '63', '67'], why: '60, 62, 64, 65.' },
    { l: 2, q: 'Which note is played?', code: 'set tempo to 240\ndelete all of [scale]\nadd 60 to [scale]\nadd 62 to [scale]\nadd 64 to [scale]\nadd 67 to [scale]\nadd 69 to [scale]\nset [place] to 2\nchange [place] by 2\nplay note (item (place) of [scale]) for 0.5 beats', proof: 'delete all of [scale]\nadd 60 to [scale]\nadd 62 to [scale]\nadd 64 to [scale]\nadd 67 to [scale]\nadd 69 to [scale]\nset [place] to 2\nchange [place] by 2\nset [heard] to (item (place) of [scale])', prove: ['v("heard")'], a: ['67', '64', '62', '4'], why: 'The place is 4, and item 4 of the scale is 67.' },
    { l: 2, q: 'Which way of choosing sounds most like a melody?', a: ['Add a step from -2 to 2 to the last place', 'Pick any note number from 21 to 108', 'Play the same note all the time', 'Pick only 1 or 8 by chance'], why: 'Small steps connect the notes, as a singer would.' },
    { l: 2, q: 'You want the same scale, but starting one octave higher. What do you change?', a: ['The start note, by 12', 'The row of steps, by 12', 'The tempo, by 12', 'The length of the list, by 12'], why: 'The steps stay the same, so only the first note must move up by 12.' },
    { l: 2, q: 'How many notes does the finished song have?', code: 'when green flag clicked\nset [notes] to 0\npart 8\npart 8\npart 4\npart 8\n\ndefine part (n)\nrepeat (n)\n  change [notes] by 1\nend', prove: ['v("notes")'], a: ['28', '4', '32', '20'], why: '8 plus 8 plus 4 plus 8 is 28.' },
    { l: 3, q: 'Sometimes a note is missing. Why?', code: 'change [place] by (pick random -2 to 2)\nplay note (item (place) of [scale]) for 0.5 beats', a: ['The place can leave the list', 'The step is too small to hear', 'The scale has too many notes', 'pick random cannot be negative'], why: 'Place 0 or 9 has no item in a list of 8, so there is no note to play.' },
    { l: 3, q: 'What does the sprite say?', code: 'delete all of [song]\nadd 3 to [song]\nadd 5 to [song]\nadd 1 to [song]\nset [from] to 1\nrepeat 3\n  add (item (from) of [song]) to [song]\n  change [from] by 1\nend\nsay (join (item 5 of [song]) (length of [song]))', prove: ['s("Cat").saying'], a: ['56', '53', '36', '16'], why: 'The song becomes 3, 5, 1, 3, 5, 1. Item 5 is 5 and the length is 6.' },
    { l: 3, q: 'The robot should write A B A, but the last A is different from the first. What is wrong?', code: 'when green flag clicked\nwrite part 1\nwrite part 3\nwrite part 1\n\ndefine write part (home)\nadd (home) to [song]\nadd (pick random 1 to 8) to [song]', a: ['It writes a new A and does not copy the old one', 'It should call the block with 3 both times', 'It has one part too many for this form', 'It needs a list for each single note'], why: 'The block uses random numbers, so each call gives another result. Copy the first notes instead.' },
    { l: 3, q: 'A walk starts at place 1. The fence sends a place below 1 to 2. What is the place at the end?', code: 'set [place] to 1\nrepeat 3\n  change [place] by -2\n  if <(place) < 1> then\n    set [place] to 2\n  end\nend', prove: ['v("place")'], a: ['2', '1', '-5', '0'], why: '1 becomes -1, then 2. Next 2 becomes 0, then 2. The same happens again.' },
    { l: 3, q: 'The song sounds right but dull: every note has the same length. What is the best next step?', a: ['Add a second list with a length for each note', 'Choose every note at random from all keys', 'Play the whole song twice as loud', 'Make the scale two notes shorter'], why: 'Rhythm gives a melody its shape. A list of beats can be read with the same counter.' }
  ]
}
