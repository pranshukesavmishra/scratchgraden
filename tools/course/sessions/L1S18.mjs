export default {
  id: 'L1S18', title: 'Backdrops and scenes', concept: 'Scenes and the backdrop event',
  goals: ['I can change the scene with a backdrop block.', 'I can start code when a scene begins.', 'I can make characters appear only in their own scene.'],
  hook: 'In a theater the lights go out for a moment, and when they come back we are in a forest. Who moved the trees? In Scratch, one block does it.',
  explain: [
    "A **backdrop** is the picture on the stage. **switch backdrop to** names the one you want. **next backdrop** goes to the next in the list, and after the last it starts again with the first.",
    "When the backdrop changes, every sprite is told. The hat block **when backdrop switches to** starts a script at that moment. So one block can wake up a whole scene.",
    "A character that belongs to one scene needs three small scripts: **hide** at the flag, **show** when its scene begins, **hide** when the next scene begins.",
    "A script from the old scene may still be running. Begin each new scene with **stop other scripts in sprite**, so old lines do not mix with new ones."
  ],
  why: 'Stories, levels, menus and slide shows are all scenes. When each sprite knows its own scene, a big project stays easy to understand.',
  blocks: ['switch backdrop to ()', 'next backdrop', 'when backdrop switches to ()', 'show', 'hide', 'stop [other scripts in sprite]', 'when this sprite clicked'],
  examples: [
    { title: 'A new place', code: 'when green flag clicked\nswitch backdrop to [Forest]\nwait 3 seconds\nswitch backdrop to [Desert]', note: 'The first block is the reset. The story always begins in the forest.' },
    { title: 'Only in the desert', code: 'when green flag clicked\nhide\n\nwhen backdrop switches to [Desert]\nshow\n\nwhen backdrop switches to [Forest]\nhide', note: 'A camel would use this. Every way out of the desert needs a hide.' },
    { title: 'Next scene by a click', code: 'when stage clicked\nnext backdrop', note: 'This script belongs to the stage. The reader decides when the story goes on.' }
  ],
  vocab: ['Backdrop: a background picture of the stage.', 'Scene: one part of a story in one place.', 'Signal: a message that something has happened.', 'Transition: the change from one scene to the next.'],
  teach: ['Tell a story with three places. The child holds up a picture card each time the place changes.', 'Add three backdrops and flip through them with next backdrop. What happens after the last one?', 'Give one sprite the hat when backdrop switches to. Change the backdrop by hand and watch the sprite react.', 'Make a table: scenes across, sprites down. Mark who is on the stage. Each change in a row is a show or a hide.'],
  watch: ['A character turns up in the wrong scene. A hide is missing in the scene that comes after its own.', 'The story starts in the last place of the last run. Switch to the first backdrop at the flag.', 'Two lines fight for one bubble. The script of the old scene is still talking, so stop the other scripts first.'],
  ask: ['Which block wakes up a scene? when backdrop switches to.', 'What does next backdrop do after the last one? It shows the first again.', 'A fish lives only in scene 2 of 3. Where does it need hide? At the flag and at the start of scene 3.'],
  support: 'Use two scenes and one character. Let the child say show or hide aloud each time the picture changes.',
  stretch: 'Give the time traveler a different costume in each age, and let it keep one souvenir from every scene.',
  homework: 'Take a story you know and cut it into four scenes. Write the place and who is there for each one.',
  easy: {
    title: 'Three-scene Holiday', story: 'The elephant cannot decide between the beach, the snow and the jungle. So it visits all three in ten seconds and packs something for each.', how: 'Click the green flag and travel along.',
    backdrops: ['Beach Malibu', 'Winter', 'Jungle'],
    sprites: [
      { name: 'Elephant', x: -60, y: -85, size: 85, rot: 'left-right', sounds: ['Ocean Wave', 'Jungle'], code: `
when green flag clicked
go to x: -60 y: -85
switch backdrop to [Beach Malibu]
start sound [Ocean Wave]
say [Sun, sand and a ball!] for 3 seconds
switch backdrop to [Winter]
say [Brrr! Where is my scarf?] for 3 seconds
switch backdrop to [Jungle]
start sound [Jungle]
say [Who is up there?] for 3 seconds
think [Home is nice, too.] for 2 seconds` },
      { name: 'Ball', from: 'Beachball', x: 130, y: -110, size: 80, code: `
when green flag clicked
hide

when backdrop switches to [Beach Malibu]
show

when backdrop switches to [Winter]
hide` },
      { name: 'Scarf', x: 12, y: -82, size: 60, visible: false, code: `
when green flag clicked
hide

when backdrop switches to [Winter]
show

when backdrop switches to [Jungle]
hide` },
      { name: 'Monkey', x: 140, y: 40, size: 60, visible: false, code: `
when green flag clicked
hide

when backdrop switches to [Jungle]
show
say [Me! Hello!] for 2 seconds` }
    ],
    steps: [
      { title: 'The travel plan', do: 'The elephant switches the backdrop, talks for 3 seconds and travels on. Always start at the beach.', code: 'switch backdrop to [Beach Malibu]\nsay [Sun, sand and a ball!] for 3 seconds' },
      { title: 'A ball for the beach', do: 'The ball shows when the beach begins and hides when winter begins.' },
      { title: 'A scarf for the snow', do: 'The scarf shows only in winter. Which scene must hide it?' },
      { title: 'A friend in the jungle', do: 'The monkey appears in the last scene and says hello.' },
      { title: 'Second holiday', do: 'Click the flag again. If the monkey is on the beach, it needs a hide at the flag.' }
    ],
    play: [['is', 'backdrop() === "Beach Malibu" && s("Ball").visible && !s("Monkey").visible && !s("Scarf").visible', 'the beach scene'], ['wait', 3.2], ['is', 'backdrop() === "Winter" && !s("Ball").visible && s("Scarf").visible', 'the winter scene'], ['shot'], ['wait', 3], ['is', 'backdrop() === "Jungle" && !s("Scarf").visible && s("Monkey").visible', 'the jungle scene'], ['wait', 5], ['flag'], ['is', 'backdrop() === "Beach Malibu" && !s("Monkey").visible && s("Ball").visible', 'a second holiday']]
  },
  tough: {
    title: 'Time Traveler', story: 'Dee has built a time machine out of one green button. It goes to the dinosaurs, to the knights, to the future and home again. Nobody may end up in the wrong age.', how: 'Click the green button to travel. Press h to go straight home from any age.',
    backdrops: ['Bedroom 3', 'Jurassic', 'Castle 2', 'Space City 1'],
    sprites: [
      { name: 'Dinosaur', from: 'Dinosaur1', x: 60, y: -60, size: 90, visible: false, rot: 'left-right', sounds: ['Growl'], code: `
when green flag clicked
hide

when backdrop switches to [Jurassic]
go to x: 60 y: -60
show
start sound [Growl]
repeat 6
  next costume
  wait 0.5 seconds
end

when backdrop switches to [Castle 2]
hide

when backdrop switches to [Bedroom 3]
hide` },
      { name: 'Pterosaur', from: 'Dinosaur3', x: 180, y: 110, size: 45, visible: false, rot: 'left-right', dir: -90, code: `
when green flag clicked
hide

when backdrop switches to [Jurassic]
go to x: 180 y: 110
show
glide 4 secs to x: -160 y: 60

when backdrop switches to [Castle 2]
hide

when backdrop switches to [Bedroom 3]
hide` },
      { name: 'Knight', x: 120, y: -85, size: 80, visible: false, rot: 'left-right', code: `
when green flag clicked
hide

when backdrop switches to [Castle 2]
go to x: 120 y: -85
show
wait 2 seconds
say [A visitor! Have you seen my dragon?] for 3 seconds

when backdrop switches to [Space City 1]
hide

when backdrop switches to [Bedroom 3]
hide` },
      { name: 'Robot', from: 'Retro Robot', x: 110, y: -70, size: 70, visible: false, code: `
when green flag clicked
hide

when backdrop switches to [Space City 1]
show
switch costume to [Retro Robot a]
start sound [computer beeps1]
wait 2 seconds
switch costume to [Retro Robot b]
say [Welcome to the year 3000.] for 3 seconds

when backdrop switches to [Bedroom 3]
hide` },
      { name: 'Dee', x: -120, y: -80, size: 70, rot: 'left-right', sounds: ['Snoring'], code: `
when backdrop switches to [Bedroom 3]
stop [other scripts in sprite]
switch costume to [dee-a]
say [My room. Shall we travel?] for 3 seconds

when backdrop switches to [Jurassic]
stop [other scripts in sprite]
switch costume to [dee-b]
say [That is one big lizard!] for 2 seconds
think [I hope it eats plants.] for 2 seconds

when backdrop switches to [Castle 2]
stop [other scripts in sprite]
switch costume to [dee-c]
say [Good day, sir knight.] for 2 seconds

when backdrop switches to [Space City 1]
stop [other scripts in sprite]
switch costume to [dee-d]
say [Are those flying cars?] for 2 seconds` },
      { name: 'Time Button', from: 'Button1', x: 195, y: 130, size: 75, sounds: ['Teleport2'], code: `
when green flag clicked
switch backdrop to [Bedroom 3]

when this sprite clicked
start sound [Teleport2]
next backdrop

when [h] key pressed
start sound [Teleport2]
switch backdrop to [Bedroom 3]` }
    ],
    steps: [
      { title: 'Make the table', do: 'Four scenes across: home, dinosaurs, castle, future. All sprites down. Mark who is seen where. The marks tell you every show and hide.' },
      { title: 'The time button', do: 'The flag always starts at home. A click plays a sound and shows the next backdrop. The fourth click brings you home by itself. Why?' },
      { title: 'Dinosaurs', do: 'Two creatures show themselves when their scene begins. One moves its costumes, one glides across the sky.', code: 'when backdrop switches to [Jurassic]\ngo to x: 60 y: -60\nshow' },
      { title: 'Leaving the scene', do: 'Hide them when the castle begins. But the key h jumps home from any age, so they also need a hide when the bedroom begins.' },
      { title: 'Knight and robot', do: 'They wait until Dee has spoken, then answer. Work out the wait from her line.' },
      { title: 'Dee talks in every age', do: 'Dee has one script for each scene. Travel on while Dee is still talking and listen for mixed up lines. Stop the other scripts first.', code: 'when backdrop switches to [Castle 2]\nstop [other scripts in sprite]\nsay [Good day, sir knight.] for 2 seconds' },
      { title: 'Try to break it', do: 'Click the button very fast, press h in every age, and click the flag in the middle. Nobody may be left behind.' }
    ],
    hints: ['next backdrop goes back to the first after the last, so the round trip closes by itself.', 'If a dinosaur stands in your bedroom, you left its scene by a way you did not think of.', 'The flag switches to the bedroom, and that starts the bedroom scripts too. So Dee needs no script for the flag.'],
    play: [['is', 'backdrop() === "Bedroom 3" && s("Dee").saying.includes("My room") && ["Dinosaur","Pterosaur","Knight","Robot"].every((n) => !s(n).visible)', 'home, alone'], ['click', 'Time Button'], ['is', 'backdrop() === "Jurassic" && s("Dinosaur").visible && s("Pterosaur").visible && s("Dee").saying === "That is one big lizard!"', 'the dinosaur age'], ['wait', 1.2], ['shot'], ['wait', 0.3], ['click', 'Time Button'], ['wait', 0.8], ['is', 's("Knight").visible && !s("Dinosaur").visible && !s("Pterosaur").visible && s("Dee").saying === "Good day, sir knight."', 'the castle, and no old lines'], ['wait', 1.8], ['is', 's("Knight").saying !== "" && s("Dee").saying === ""', 'the knight answers after Dee'], ['click', 'Time Button'], ['is', 'backdrop() === "Space City 1" && s("Robot").visible && !s("Knight").visible', 'the future'], ['wait', 2.6], ['is', 's("Robot").costume === "Retro Robot b" && s("Robot").saying !== ""', 'the robot speaks'], ['click', 'Time Button'], ['is', 'backdrop() === "Bedroom 3" && !s("Robot").visible', 'the fourth click leads home'], ['click', 'Time Button'], ['key', 'h'], ['wait', 0.2], ['is', 'backdrop() === "Bedroom 3" && !s("Dinosaur").visible && !s("Pterosaur").visible', 'h leads home from any age'], ['click', 'Time Button'], ['click', 'Time Button'], ['flag'], ['is', 'backdrop() === "Bedroom 3" && ["Dinosaur","Pterosaur","Knight","Robot"].every((n) => !s(n).visible)', 'the flag cleans up']]
  },
  questions: [
    { l: 1, q: 'What is a backdrop?', a: ['The picture on the stage', 'The last sprite in the list', 'A sprite that is hidden', 'The edge of the stage'], why: 'It is the background behind all sprites.' },
    { l: 1, q: 'Which hat block starts a script when a scene begins?', a: ['when backdrop switches to', 'when this sprite clicked', 'when green flag clicked', 'when space key pressed'], why: 'It runs at the moment the named backdrop appears.' },
    { l: 1, q: 'A project has 3 backdrops and shows the third. What does next backdrop show?', a: ['The first', 'The second', 'Nothing', 'The third again'], why: 'After the last one the list starts again.' },
    { l: 1, q: 'What should the green flag do with the backdrop of a story?', a: ['Switch to the first scene', 'Show the next backdrop', 'Leave it as it is', 'Delete the old ones'], why: 'A story must always begin at the beginning.' },
    { l: 2, q: 'Who hears the change when the backdrop switches to Theater?', a: ['Every sprite with that hat block', 'Only the sprite that switched it', 'Only the stage', 'Only sprites that are showing'], why: 'The event reaches all sprites, even hidden ones.' },
    { l: 2, q: 'An owl should be seen only at night. The scenes go day, night, morning. What is missing?', code: '// on the Owl\nwhen green flag clicked\nhide\n\nwhen backdrop switches to [Night]\nshow', a: ['hide when morning begins', 'show when morning begins', 'show at the green flag', 'hide when night begins'], why: 'Without it the owl stays on the stage in the morning.' },
    { l: 2, q: 'How long does the Pool scene last?', code: 'when green flag clicked\nswitch backdrop to [School]\nwait 2 seconds\nswitch backdrop to [Pool]\nsay [Splash!] for 1 seconds\nwait 3 seconds\nswitch backdrop to [School]', a: ['4 seconds', '3 seconds', '1 second', '6 seconds'], why: 'It lasts for the say and the wait: 1 + 3 = 4.' },
    { l: 2, q: 'There are 5 backdrops and the first is showing. How many next backdrop blocks lead back to the first?', a: ['5', '4', '1', '6'], why: 'Four changes reach the last one, and the fifth starts again.' },
    { l: 2, q: 'When does the sprite sing?', code: 'when backdrop switches to [Concert]\nwait 2 seconds\nstart sound [Singer1]', a: ['2 seconds after the concert scene begins', '2 seconds after the green flag', 'As soon as the concert scene begins', 'When the concert scene is over'], why: 'The event starts the script, then the wait runs.' },
    { l: 3, q: 'A bear belongs only to scene 2. You can go from scene 2 to 1, to 3 and to 4. How many hats with hide does the bear need for these ways out?', a: ['3', '1', '2', '4'], why: 'Each scene you can reach from scene 2 has to hide it.' },
    { l: 3, q: 'The scene changes to Beach after 1 second. Which words does the player see 2 seconds after the start?', code: 'when green flag clicked\nsay [We are at school] for 5 seconds\nsay [So boring] for 2 seconds\n\nwhen backdrop switches to [Beach]\nstop [other scripts in sprite]\nsay [Finally, the sea] for 3 seconds', a: ['Finally, the sea', 'We are at school', 'So boring', 'No words at all'], why: 'The new scene stops the old script and starts its own line.' },
    { l: 3, q: 'What is wrong with this start of a story? The stage has the backdrops Cover, Village and Cave.', code: 'when green flag clicked\nnext backdrop\nsay [Welcome!] for 2 seconds', a: ['It can start in any of the three scenes', 'It always starts in the Cave scene', 'The say block must come before it', 'It needs a wait of 3 seconds first'], why: 'next depends on the last run. Use switch backdrop to Cover.' },
    { l: 3, q: 'A boat should show in Lake and in River, which follow each other, but not in Town. What is the shortest right plan?', a: ['Show at Lake, hide at Town', 'Show at Lake, hide at River', 'Show at Town, hide at Lake', 'Show at River, hide at Lake'], why: 'It stays visible from Lake through River, and only Town must hide it.' },
    { l: 3, q: 'What does the sprite say 3 seconds after the flag?', code: 'when green flag clicked\nsay [A] for 4 seconds\nsay [B] for 4 seconds\n\nwhen green flag clicked\nwait 2 seconds\nstop [other scripts in sprite]\nsay [C] for 4 seconds', prove: ["s('Cat').saying", 3], a: ['C', 'A', 'B', 'A and C'], why: 'At second 2 the other script is stopped, and the line C takes over. The same trick cleans up a scene.' }
  ]
}
