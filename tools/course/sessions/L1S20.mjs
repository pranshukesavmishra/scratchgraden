export default {
  id: 'L1S20', title: 'Adding sound', concept: 'Start sound or play until done',
  goals: ['I can add sounds to a sprite and choose the right one.', 'I can explain the difference between start sound and play sound until done.', 'I can control the volume with keys.'],
  hook: 'Watch a movie without sound for ten seconds. Something is missing. Now close your eyes and only listen. You still know what is going on.',
  explain: [
    "Every sprite has its own list in the **Sounds** tab. Add a sound there before a block can play it.",
    "**start sound** starts the sound and goes on at once. The next block runs while you still hear it. Use it when something moves at the same time.",
    "**play sound until done** holds the script until the sound is over. Use it for a melody, where one sound must follow the other.",
    "**Volume** goes from 0, which is silent, to 100. Each sprite has its **own** volume. **stop all sounds** makes everything quiet but does not stop the scripts."
  ],
  why: 'Sound tells players that something worked, that danger is near, or that a scene is happy. It is half of the feeling of a game.',
  blocks: ['start sound ()', 'play sound () until done', 'stop all sounds', 'set volume to () %', 'change volume by ()', 'volume', 'forever'],
  examples: [
    { title: 'Together', code: 'when green flag clicked\nstart sound [Dance Funky]\nrepeat 10\n  next costume\n  wait 0.5 seconds\nend', note: 'The dance runs while the music plays.' },
    { title: 'One after the other', code: 'when green flag clicked\nplay sound [Drum Roll] until done\nplay sound [Cymbal Crash] until done\nsay [Ladies and gentlemen!] for 2 seconds', note: 'The words come after both sounds.' },
    { title: 'Louder and quieter', code: 'when [up arrow] key pressed\nchange volume by 10\nsay (join [Volume ] (volume)) for 1 seconds', note: 'The volume stops at 100, even if you press more often.' }
  ],
  vocab: ['Volume: how loud a sound is.', 'Melody: sounds that follow each other like a tune.', 'Beat: the steady pulse you can clap to.', 'Sound tab: the list of sounds that a sprite owns.'],
  teach: ['Open the Sounds tab, listen to five sounds and find a picture for each one.', 'Put three start sound blocks under each other. It is a mess. Change them to play until done and listen again.', 'Build a dance with music. Try both blocks and find out which one lets the sprite dance.', 'Set the volume of one sprite to 20 and leave the other at 100. Let both play. Whose volume changed?'],
  watch: ['All notes sound at once, because start sound does not wait. Use play until done for a melody.', 'The dancer freezes while the music plays. play until done holds the script. Use start sound or a second script.', 'A loop with only start sound stutters like a machine. The sound starts again before it is over. Add a wait.'],
  ask: ['Which block lets the next block run at once? start sound.', 'Which block would you use for a tune of four sounds? play sound until done.', 'If you turn down the volume of the cat, does the dog get quieter? No, each sprite has its own volume.'],
  support: 'Use short sounds with clear endings, such as a bell and a drum, so the difference is easy to hear.',
  stretch: 'Build a fade out: a key that lowers the volume by 5 in a loop until the band is silent, then sets it back for the next song.',
  homework: 'Record three sounds at home, such as a spoon, a door and your voice. Write a tiny story that needs all three.',
  easy: {
    title: 'Animal Farm', story: 'It is six in the morning and the farm is much too quiet. Wake up the animals and find out who is the loudest.', how: 'Click the animals. Press s for silence.',
    backdrops: ['Farm'],
    sprites: [
      { name: 'Horse', x: 130, y: -35, size: 65, rot: 'left-right', sounds: ['Gallop'], code: `
when green flag clicked
switch costume to [horse-a]

when this sprite clicked
play sound [horse] until done
start sound [Gallop]
repeat 6
  next costume
  wait 0.25 seconds
end` },
      { name: 'Duck', x: 30, y: -120, size: 50, code: `
when green flag clicked
go to x: 30 y: -120

when this sprite clicked
repeat 3
  start sound [duck]
  change y by 15
  wait 0.15 seconds
  change y by -15
  wait 0.35 seconds
end` },
      { name: 'Hen', x: 165, y: -130, size: 50, sounds: ['Squawk'], code: `
when green flag clicked
switch costume to [hen-a]

when this sprite clicked
switch costume to [hen-d]
start sound [Squawk]
wait 0.6 seconds
switch costume to [hen-a]` },
      { name: 'Rooster', x: -40, y: 5, size: 45, code: `
when green flag clicked
say [Click us!] for 2 seconds

when this sprite clicked
switch costume to [rooster-b]
play sound [rooster] until done
switch costume to [rooster-a]
say [Good morning!] for 2 seconds

when [s] key pressed
stop all sounds
say [Shhh!] for 1 seconds` }
    ],
    steps: [
      { title: 'The rooster', do: 'It crows with its beak open and speaks when the sound is over. Which sound block does that need?', code: 'switch costume to [rooster-b]\nplay sound [rooster] until done\nswitch costume to [rooster-a]' },
      { title: 'The horse', do: 'It calls first, then gallops with its own sound while the costumes change. This time the sound and the legs run together.' },
      { title: 'The duck', do: 'Three quacks in a repeat, each with a little hop and a wait.' },
      { title: 'The hen', do: 'It pecks at the ground with a squawk, then looks up again.' },
      { title: 'Silence', do: 'The s key stops all sounds. Try it during the gallop. Do the legs stop too?' }
    ],
    play: [['wait', 2.3], ['click', 'Duck'], ['is', 'played().includes("duck") && s("Duck").y === -105', 'quacks and hops at the same time'], ['wait', 1.8], ['is', 'played().filter((n) => n === "duck").length === 3 && s("Duck").y === -120', 'three quacks'], ['click', 'Hen'], ['is', 's("Hen").costume === "hen-d"', 'the hen pecks'], ['click', 'Rooster'], ['wait', 0.2], ['click', 'Horse'], ['wait', 0.1], ['shot'], ['wait', 2.5], ['is', 's("Hen").costume === "hen-a" && played().indexOf("horse") < played().indexOf("Gallop") && played().includes("rooster")', 'the horse calls, then gallops'], ['key', 's'], ['is', 's("Rooster").saying === "Shhh!"', 'silence']]
  },
  tough: {
    title: 'Robot Band', story: 'Tonight the machines play. One robot sings a melody, one keeps the beat, and one dances and claps. You sit at the mixing desk and decide how loud each part is.', how: 'Click the green flag to start the song. Up and down arrow change the singer, 1 and 2 change the drummer. Press m for a moment of silence.',
    backdrops: ['Neon Tunnel'],
    sprites: [
      { name: 'Drummer', from: 'Retro Robot', x: -150, y: -65, size: 72, costumes: ['Retro Robot c'], sounds: ['Kick Drum', 'Snare Drum'], code: `
when green flag clicked
set volume to 80 %
forever
  start sound [Kick Drum]
  go to x: -150 y: -70
  wait 0.5 seconds
  start sound [Snare Drum]
  go to x: -150 y: -65
  wait 0.5 seconds
end

when [2] key pressed
change volume by 10
say (join [Drums ] (volume)) for 1 seconds

when [1] key pressed
change volume by -10
say (join [Drums ] (volume)) for 1 seconds` },
      { name: 'Singer', from: 'Retro Robot', x: 0, y: -45, size: 85, costumes: ['Retro Robot a', 'Retro Robot b'], sounds: ['Boop Bing Bop', 'Xylo4', 'Guitar Strum', 'Triumph'], code: `
when green flag clicked
set volume to 70 %
clear graphic effects
forever
  switch costume to [Retro Robot a]
  repeat 2
    play sound [Boop Bing Bop] until done
  end
  switch costume to [Retro Robot b]
  play sound [Xylo4] until done
  play sound [Guitar Strum] until done
  wait 0.5 seconds
end

when green flag clicked
forever
  turn right 4 degrees
  wait 0.25 seconds
  turn left 8 degrees
  wait 0.25 seconds
  turn right 4 degrees
end

when [up arrow] key pressed
change volume by 10
say (join [Song ] (volume)) for 1 seconds

when [down arrow] key pressed
change volume by -10
say (join [Song ] (volume)) for 1 seconds` },
      { name: 'Dancer', from: 'Robot', x: 150, y: -50, size: 72, sounds: ['Hand Clap'], code: `
when green flag clicked
go to x: 150 y: -50
set volume to 100 %
switch costume to [robot-a]
wait 4 seconds
forever
  repeat 3
    next costume
    start sound [Hand Clap]
    change y by 20
    wait 0.25 seconds
    change y by -20
    wait 0.25 seconds
  end
  next costume
  wait 0.5 seconds
end

when [m] key pressed
stop all sounds
say [Listen... nothing!] for 1 seconds` },
      { name: 'Desk', from: 'Speaker', x: -215, y: 120, size: 45, code: `
when green flag clicked
say [Arrows: song. 1 and 2: drums.] for 4 seconds` }
    ],
    steps: [
      { title: 'The beat', do: 'The drummer plays a low and a high drum, half a second apart, for ever. Use start sound and a wait, so the beat stays even.', code: 'forever\n  start sound [Kick Drum]\n  wait 0.5 seconds\n  start sound [Snare Drum]\n  wait 0.5 seconds\nend' },
      { title: 'The melody', do: 'Choose three sounds from the list and play them one after the other. One of them comes twice. Each must be finished before the next begins.' },
      { title: 'Rock while you sing', do: 'The melody script is busy waiting for its sounds. Give the singer a second script that rocks left and right.' },
      { title: 'The dancer', do: 'It listens for 4 seconds, then claps and hops three times and rests once. The sound and the hop must happen together.' },
      { title: 'Volume for the song', do: 'The arrow keys make the singer louder and quieter and show the volume. Set a good volume at the flag.', code: 'when [up arrow] key pressed\nchange volume by 10\nsay (join [Song ] (volume)) for 1 seconds' },
      { title: 'Volume for the drums', do: 'Give the drummer its own two keys. Check that the song stays the same when you turn down the drums.' },
      { title: 'A moment of silence', do: 'Key m stops all sounds. Why does the band begin again by itself after a moment?' }
    ],
    hints: ['If the whole melody sounds at once, you used start sound in place of play until done.', 'If the drummer gets slower and slower against the clap, look for a play until done in the drum script.', 'Volume belongs to one sprite. The keys must be on the sprite that you want to change.'],
    play: [['is', 'played().includes("Kick Drum") && played().includes("Boop Bing Bop") && !played().includes("Hand Clap")', 'the song starts without the dancer'], ['wait', 1], ['is', 'played().includes("Snare Drum") && s("Dancer").y === -50', 'the beat goes on, the dancer waits'], ['wait', 2.6], ['is', 'played().indexOf("Boop Bing Bop") < played().indexOf("Xylo4") && played().indexOf("Xylo4") < played().indexOf("Guitar Strum")', 'the melody has an order'], ['wait', 0.6], ['is', 'played().includes("Hand Clap") && s("Dancer").costume !== "robot-a"', 'the dancer joins in'], ['key', 'up arrow'], ['is', 's("Singer").saying === "Song 80"', 'the song gets louder'], ['shot'], ['key', '1'], ['key', '1'], ['wait', 1.1], ['key', '1'], ['is', 's("Drummer").saying === "Drums 60"', 'the drums have their own volume'], ['wait', 1.2], ['key', 'down arrow'], ['is', 's("Singer").saying === "Song 70"', 'the song kept its volume'], ['key', 'm'], ['is', 's("Dancer").saying.includes("nothing") && running()', 'silence, but the band goes on'], ['flag'], ['wait', 0.2], ['key', '2'], ['is', 's("Drummer").saying === "Drums 90"', 'the flag resets the volume']]
  },
  questions: [
    { l: 1, q: 'What does start sound do?', a: ['Starts the sound and goes on at once', 'Waits until the sound is over', 'Plays the sound for ever', 'Records a new sound'], why: 'The next block runs while the sound is still playing.' },
    { l: 1, q: 'Which volume is silent?', a: ['0', '1', '50', '100'], why: '0 percent means you hear nothing.' },
    { l: 1, q: 'Where do you add a new sound for a sprite?', a: ['In the Sounds tab', 'In the Costumes tab', 'On the stage', 'In the green flag'], why: 'Every sprite has its own list of sounds there.' },
    { l: 1, q: 'What does stop all sounds do?', a: ['It makes everything quiet', 'It stops all scripts', 'It deletes the sounds', 'It sets the volume to 50'], why: 'The scripts go on, so they can start new sounds.' },
    { l: 2, q: 'The sound Song lasts 5 seconds. When does the sprite speak?', code: 'when green flag clicked\nplay sound [Song] until done\nsay [Bravo!] for 2 seconds', a: ['After 5 seconds', 'At once', 'After 2 seconds', 'After 7 seconds'], why: 'until done holds the script for the whole sound.' },
    { l: 2, q: 'And now, with the same 5 second sound?', code: 'when green flag clicked\nstart sound [Song]\nsay [Bravo!] for 2 seconds', a: ['At once, during the song', 'After 5 seconds', 'After 2 seconds', 'It never speaks'], why: 'start sound does not wait.' },
    { l: 2, q: 'What does the bubble show?', code: 'when green flag clicked\nset volume to 60 %\nchange volume by -20\nchange volume by 10\nsay (volume)', prove: ["s('Cat').saying"], a: ['50', '60', '40', '70'], why: '60 - 20 + 10 = 50.' },
    { l: 2, q: 'You want a bee to buzz while it flies across the stage. Which pair is right?', a: ['start sound, then glide', 'play until done, then glide', 'glide, then start sound', 'glide, then play until done'], why: 'start sound lets the glide begin while the buzz plays.' },
    { l: 2, q: 'The tuba is too loud, the flute is fine. What do you do?', a: ['Lower the volume on the tuba sprite', 'Lower the volume on the flute sprite', 'Lower the volume on the stage', 'Use stop all sounds'], why: 'Each sprite has its own volume.' },
    { l: 3, q: 'What does the bubble show?', code: 'when green flag clicked\nset volume to 80 %\nrepeat 4\n  change volume by 10\nend\nchange volume by -30\nsay (volume)', prove: ["s('Cat').saying"], a: ['70', '90', '50', '120'], why: 'The volume cannot go over 100. So it is 100, and then 100 - 30 = 70.' },
    { l: 3, q: 'Sound A lasts 2 seconds and sound B lasts 3 seconds. How long do you hear something?', code: 'when green flag clicked\nstart sound [A]\nplay sound [B] until done\nplay sound [A] until done', a: ['5 seconds', '7 seconds', '3 seconds', '2 seconds'], why: 'A and B start together, B ends at second 3, then A plays for 2 more.' },
    { l: 3, q: 'A sound of 4 seconds is in this loop. What do you hear?', code: 'when green flag clicked\nforever\n  start sound [Song]\n  wait 1 seconds\nend', a: ['The first second again and again', 'The whole song again and again', 'The song once, then silence', 'Nothing at all'], why: 'After 1 second the same sound starts again from its beginning.' },
    { l: 3, q: 'The puppet should wave its arms during the music, but it waves only between two songs. What is the best fix?', code: 'when green flag clicked\nforever\n  play sound [Song] until done\n  next costume\nend', a: ['Move next costume to its own loop', 'Put next costume above the sound', 'Add a second next costume block', 'Make the song a little louder'], why: 'until done holds the loop. A second script can wave while the music plays.' },
    { l: 3, q: 'You press the key for stop all sounds, but the music comes back after two seconds. Why?', a: ['A loop starts the next sound', 'The volume was too high', 'The key was not held down', 'The sound tab is still open'], why: 'Only the sounds were stopped. The forever loop is still running.' }
  ]
}
