export default {
  id: 'L2S14', title: 'Broadcast and receive', concept: 'Messages that start many scripts at once',
  goals: ['I can send a message and receive it in another sprite.', 'I can make many sprites react to one message.', 'I can explain why the sender does not wait.'],
  hook: 'A teacher blows one whistle on the playground. Some children line up, some put balls away, and one opens the door. One sound, many different jobs. How do they all know what to do?',
  explain: [
    "**broadcast [message]** calls out a message to the whole project. Every sprite and the Stage can hear it, and so can the sprite that sent it.",
    "A script with **when I receive [message]** on top starts when that message is sent. If five sprites have that hat, five scripts start together, and each one can do something different.",
    "The sender does not wait. It sends the message and goes straight to its next block, while the receivers are still busy.",
    "The sender does not need to know who is listening. You can add a new sprite later that reacts to the same message, and the old code does not change."
  ],
  why: 'Almost every game uses messages: game start, level up, door open and game over are heard by many sprites.',
  blocks: ['broadcast ()', 'when I receive ()', 'when this sprite clicked', 'when green flag clicked', 'wait until <>'],
  examples: [
    { title: 'One sender, two receivers', code: 'when this sprite clicked\nbroadcast [rain]\n\nwhen I receive [rain]\nset [brightness] effect to -30\n\nwhen I receive [rain]\nstart sound [Pop]', note: 'Both receiving scripts start when the sprite is clicked.' },
    { title: 'The sender runs on', code: 'when green flag clicked\nbroadcast [grow]\nsay [Sent!]\n\nwhen I receive [grow]\nrepeat 20\n  change size by 5\nend', note: '"Sent!" appears at once. It does not wait for the growing to finish.' },
    { title: 'Everyone reports back', code: 'when green flag clicked\nset [done] to 0\nbroadcast [tidy up]\nwait until <(done) = 3>\nsay [All tidy!] for 2 seconds\n\nwhen I receive [tidy up]\nglide 1 secs to x: 0 y: 0\nchange [done] by 1', note: 'Three sprites have the second script. Each adds 1 when its job is over.' }
  ],
  vocab: ['Broadcast: to send a message to the whole project.', 'Message: a name that sprites can listen for.', 'Receiver: a script that starts when its message is sent.', 'Event: something that happens and starts a script.'],
  teach: ['Play the whistle game. Give each child a secret job card for the word "storm". Call it once and watch everyone act.', 'Make a new message from the menu of the broadcast block. Name it for what happened, such as "lights on", not "message1".', 'Add the same receiving hat to three sprites with different actions. Send the message once.', 'Put a say block under broadcast and a long loop in the receiver. Ask which one the class sees first.', 'Let the receivers count themselves done with a variable, and let one script wait for the total.'],
  watch: ['The message is sent under one name and received under another. Pick both from the menu and read them aloud.', 'The receiver restarts from the top when the same message comes again before it is finished. Send it only once per event.', 'The script waits for a click but the click script was put on the wrong sprite. Check which sprite is selected.'],
  ask: ['Who can hear a broadcast? Every sprite, the Stage and even the sender.', 'What does the sender do after broadcast? It goes on with its next block at once.', 'Why is "alarm" a better name than "message1"? It says what happened, so the code can be read.'],
  support: 'Draw the sender in the middle of a page and an arrow to each receiver. Write what each one does on its arrow, then build one arrow at a time.',
  stretch: 'Add a new sprite that listens to an old message, without touching any other sprite.',
  homework: 'Find three signals at home or school that many people react to, such as a doorbell. Write the message and two receivers for each.',
  easy: {
    title: 'Light Switch', story: 'One switch, a sleepy room. When the light comes on, the cat gets up and the radio plays. When it goes off, only the owl is happy.', how: 'Click the switch to turn the light on and off.',
    backdrops: ['Bedroom 1'], vars: { light: 'off' },
    stage: { code: `
when I receive [light on]
set [brightness] effect to 0

when I receive [light off]
set [brightness] effect to -55` },
    sprites: [
      { name: 'Switch', from: 'Button2', x: -190, y: 40, size: 55, sounds: ['Snap'], give: 'when green flag clicked\nset [light] to [off]\nbroadcast [light off]', code: `
when this sprite clicked
start sound [Snap]
if <(light) = [off]> then
  set [light] to [on]
  switch costume to [button2-b]
  broadcast [light on]
else
  set [light] to [off]
  switch costume to [button2-a]
  broadcast [light off]
end` },
      { name: 'Cat', x: 20, y: -100, size: 90, sounds: ['Meow'], code: `
when I receive [light on]
set [brightness] effect to 0
point in direction 90
start sound [Meow]
say [Good morning!]

when I receive [light off]
set [brightness] effect to -40
point in direction 180
think [Zzz]` },
      { name: 'Radio', x: 185, y: -105, size: 65, sounds: ['Dance Funky'], code: `
when I receive [light on]
set [brightness] effect to 0
start sound [Dance Funky]
repeat 10
  next costume
  wait 0.3 seconds
end

when I receive [light off]
set [brightness] effect to -40
stop all sounds` },
      { name: 'Owl', x: -130, y: 118, size: 75, sounds: ['Owl'], code: `
when I receive [light off]
switch costume to [owl-c]
start sound [Owl]
say [Hoo! My time!]

when I receive [light on]
switch costume to [owl-a]
say []` }
    ],
    steps: [
      { title: 'Build the switch', do: 'When the switch is clicked, check whether the light is off. Change the variable and send light on or light off.', code: 'if <(light) = [off]> then\n  set [light] to [on]\n  broadcast [light on]\nelse\n  set [light] to [off]\n  broadcast [light off]\nend' },
      { title: 'Light the room', do: 'On the Stage, receive both messages. Set brightness to 0 for on and -55 for off.' },
      { title: 'Wake the cat', do: 'Give the cat two receiving scripts. One stands it up and says good morning. The other lays it down.' },
      { title: 'Add the radio', do: 'The radio plays and dances when the light comes on. It goes quiet when the light goes off.' },
      { title: 'Add the owl', do: 'The owl does the opposite: it opens its wings when the light goes off. The switch code does not change.' }
    ],
    play: [['is', 'v("light") === "off" && s("Cat").saying === "Zzz" && s("Owl").costume === "owl-c"', 'night at the start'], ['click', 'Switch'], ['is', 'v("light") === "on" && s("Cat").saying.includes("morning") && s("Owl").costume === "owl-a"', 'one message, many reactions'], ['is', 'played().includes("Dance Funky")', 'radio plays'], ['wait', 0.4], ['shot'], ['click', 'Switch'], ['is', 'v("light") === "off" && s("Cat").dir === 180', 'back to sleep'], ['click', 'Switch'], ['flag'], ['is', 'v("light") === "off" && s("Cat").saying === "Zzz"', 'resets']]
  },
  tough: {
    title: 'Fire Station', story: 'Smoke over the city! Ring the bell and four jobs start at once: the crew runs, the dog jumps in, the light turns red and the truck warms up. When everyone is ready, the truck rolls.', how: 'Click the bell when you see smoke. When the truck arrives, press space again and again to spray. Clear 3 calls as fast as you can.',
    backdrops: ['Colorful City', 'Party'], vars: { state: 'quiet', ready: 0, calls: 0, seconds: 0 }, show: ['calls', 'seconds'],
    sprites: [
      { name: 'Bell', x: -190, y: 95, size: 100, sounds: ['Ship Bell', 'Win'], code: `
when green flag clicked
switch backdrop to [Colorful City]
set [state] to [quiet]
set [ready] to 0
set [calls] to 0
set [seconds] to 0
say [Watch for smoke!]
wait (pick random 2 to 3) seconds
say []
broadcast [smoke]

when this sprite clicked
if <(state) = [smoke]> then
  set [state] to [alarm]
  set [ready] to 0
  broadcast [alarm]
  start sound [Ship Bell]
  repeat 6
    turn right 20 degrees
    wait 0.1 seconds
    turn left 20 degrees
    wait 0.1 seconds
  end
end

when I receive [all clear]
change [calls] by 1
if <(calls) = 3> then
  broadcast [finished]
else
  wait (pick random 3 to 4) seconds
  broadcast [smoke]
end

when I receive [finished]
switch backdrop to [Party]
start sound [Win]
if <(seconds) < 30> then
  say (join (seconds) [ seconds. Super fast crew!])
else
  say (join (seconds) [ seconds. Can you beat it?])
end

when green flag clicked
forever
  wait 1 seconds
  if <not <(state) = [quiet]>> then
    change [seconds] by 1
  end
end` },
      { name: 'Smoke', from: 'Cloud', x: 150, y: 20, size: 60, visible: false, sounds: ['Splash'], code: `
when green flag clicked
hide

when I receive [smoke]
set [state] to [smoke]
set [brightness] effect to -45
set [ghost] effect to 15
set size to 45 %
go to x: (pick random 70 to 180) y: 30
show
repeat until <<(state) = [spray]> or <(size) > 130>>
  wait 0.5 seconds
  change size by 5
end

when [space] key pressed
if <(state) = [spray]> then
  start sound [Splash]
  change size by -15
  if <(size) < 30> then
    hide
    set [state] to [quiet]
    broadcast [all clear]
  end
end` },
      { name: 'Truck', costumes: ['Truck-a', 'Truck-b'], costume: 'Truck-b', x: -90, y: -125, size: 45, rot: 'left-right', sounds: ['Car Horn', 'Car Vroom'], code: `
when green flag clicked
go to x: -90 y: -125

when I receive [alarm]
repeat 5
  start sound [Car Horn]
  change y by 3
  wait 0.1 seconds
  change y by -3
  wait 0.1 seconds
end
change [ready] by 1
wait until <(ready) = 4>
broadcast [roll out]

when I receive [roll out]
start sound [Car Vroom]
glide 1 secs to x: (([x position] of [Smoke]) - 40) y: -125
set [state] to [spray]

when I receive [all clear]
glide 1 secs to x: -90 y: -125` },
      { name: 'Crew', from: 'Avery Walking', x: -205, y: -70, size: 45, rot: 'left-right', code: `
when green flag clicked
go to x: -205 y: -100
show

when I receive [alarm]
repeat 12
  change x by 8
  next costume
  wait 0.05 seconds
end
hide
change [ready] by 1

when I receive [all clear]
wait 1 seconds
go to x: -205 y: -100
show
say [Good work!] for 1 seconds` },
      { name: 'Dog', from: 'Dog1', x: 60, y: -150, size: 45, rot: 'left-right', sounds: ['Bark'], code: `
when green flag clicked
go to x: 60 y: -150
point in direction -90
show

when I receive [alarm]
start sound [Bark]
say [Woof!]
glide 0.8 secs to x: -60 y: -140
say []
hide
change [ready] by 1

when I receive [all clear]
wait 1 seconds
go to x: 60 y: -150
show` },
      { name: 'Traffic Light', from: 'Stop', x: 215, y: -70, size: 80, code: `
when green flag clicked
set [color] effect to 70

when I receive [alarm]
repeat 5
  set [color] effect to 0
  wait 0.15 seconds
  set [color] effect to 30
  wait 0.15 seconds
end
set [color] effect to 0
change [ready] by 1

when I receive [all clear]
set [color] effect to 70` }
    ],
    steps: [
      { title: 'Send the smoke', do: 'After a random wait the bell broadcasts smoke. The cloud receives it, shows at a random x and grows until the truck is there.' },
      { title: 'Ring the alarm', do: 'A click on the bell counts only when state is smoke. Change the state, set ready to 0 and broadcast alarm.', code: 'if <(state) = [smoke]> then\n  set [state] to [alarm]\n  set [ready] to 0\n  broadcast [alarm]\nend' },
      { title: 'Give four sprites a job', do: 'Crew, dog, light and truck each receive alarm and do their own job. The last block of each job adds 1 to ready.' },
      { title: 'Roll out together', do: 'The truck waits until ready = 4 and then broadcasts roll out.', code: 'change [ready] by 1\nwait until <(ready) = 4>\nbroadcast [roll out]' },
      { title: 'Spray the smoke', do: 'When the truck arrives, state becomes spray. Now every press of space makes the cloud smaller.' },
      { title: 'All clear', do: 'When the cloud is tiny, hide it and broadcast all clear. Everybody goes back to the start place.' },
      { title: 'Count calls and time', do: 'After the third all clear, broadcast finished. A second script adds 1 to seconds whenever state is not quiet.' }
    ],
    hints: ['If the truck never leaves, one job forgot to add 1 to ready. Watch the variable while you test.', 'If the truck leaves too early on the second call, ready was not set back to 0 before the alarm.', 'The state variable protects you from early clicks and early sprays. Check it first in both scripts.'],
    play: [['is', 'v("state") === "quiet" && !s("Smoke").visible && v("calls") === 0', 'quiet start'], ['click', 'Bell'], ['is', 'v("state") === "quiet"', 'the bell does nothing without smoke'], ['wait', 3.3], ['is', 'v("state") === "smoke" && s("Smoke").visible', 'smoke appears'], ['click', 'Bell'], ['wait', 0.4], ['is', 's("Crew").x > -190 && s("Dog").x < 50', 'jobs run at the same time'], ['is', 'v("ready") < 4 && s("Truck").x < -80', 'truck waits'], ['shot'], ['wait', 3], ['is', 'v("ready") === 4 && v("state") === "spray" && s("Truck").x > 20', 'truck arrives when all are ready'], ...Array(8).fill(['key', 'space', 0.1]), ['is', 'v("calls") === 1 && !s("Smoke").visible && v("state") === "quiet"', 'first call cleared'], ['wait', 1.5], ['is', 's("Crew").visible && s("Dog").visible && s("Truck").x < -85', 'everyone is back'], ['wait', 3], ['click', 'Bell'], ['wait', 3.4], ...Array(8).fill(['key', 'space', 0.1]), ['wait', 4.4], ['click', 'Bell'], ['wait', 3.4], ...Array(8).fill(['key', 'space', 0.1]), ['is', 'v("calls") === 3 && backdrop() === "Party"', 'three calls win'], ['wait', 5], ['is', 'v("calls") === 3', 'no more calls'], ['flag'], ['is', 'v("calls") === 0 && v("seconds") === 0 && s("Truck").x === -90', 'plays again']]
  },
  questions: [
    { l: 1, q: 'Which hat block starts a script when a message is sent?', a: ['when I receive', 'when this sprite clicked', 'when backdrop switches to', 'broadcast'], why: 'when I receive listens for one message.' },
    { l: 1, q: 'Who can receive a broadcast?', a: ['All sprites and the Stage', 'Only the nearest sprite', 'Only the sprite that sent it', 'Only sprites that show'], why: 'A message goes to the whole project, even to hidden sprites.' },
    { l: 1, q: 'What does the sender do right after a broadcast block?', a: ['Runs its next block', 'Stops for one second', 'Waits for all receivers', 'Goes back to the start'], why: 'A plain broadcast does not wait for anyone.' },
    { l: 1, q: 'Which is the clearest name for a message?', a: ['door open', 'message1', 'x', 'hello 2'], why: 'A good name says what happened, so the scripts are easy to read.' },
    { l: 2, q: 'What is count at the end?', code: 'when green flag clicked\nset [count] to 0\nbroadcast [add]\n\nwhen I receive [add]\nchange [count] by 1\n\nwhen I receive [add]\nchange [count] by 5', prove: ['v("count")'], a: ['6', '1', '5', '0'], why: 'Both receiving scripts run: 1 + 5.' },
    { l: 2, q: 'What does the player see first?', code: 'when green flag clicked\nbroadcast [fly]\nsay [Bye!]\n\nwhen I receive [fly]\nglide 3 secs to x: 0 y: 150', a: ['Bye! as the flight begins', 'Bye! after the 3 seconds', 'Bye! in the middle of the glide', 'Only the glide'], why: 'broadcast does not wait, so say runs at once.' },
    { l: 2, q: 'The bee sends "honey". No sprite receives "honey". What happens?', a: ['Nothing, and the bee goes on', 'The project stops', 'The bee waits for ever', 'An error message shows'], why: 'A message without listeners is allowed. It has no effect.' },
    { l: 2, q: 'A script says broadcast [Jump] and another says when I receive [Jumping]. What happens?', a: ['The second script does not start', 'It starts, as the words are close', 'It starts, but later', 'Both scripts stop'], why: 'The two messages have different names, so they are not linked.' },
    { l: 2, q: 'You add a new bird that should also fly off at "storm". What must you change?', a: ['Only the bird: add a receiver', 'The sender: send it twice', 'Every sprite that hears storm', 'The Stage: a new backdrop'], why: 'The sender does not know its receivers, so a new one can simply listen.' },
    { l: 3, q: 'What is n at the end?', code: 'when green flag clicked\nset [n] to 1\nbroadcast [double]\nwait 1 seconds\nbroadcast [double]\n\nwhen I receive [double]\nset [n] to ((n) * 2)\n\nwhen I receive [double]\nset [n] to ((n) * 2)', prove: ['v("n")'], a: ['16', '4', '8', '2'], why: 'Each message doubles n twice. 1 becomes 4, then 16.' },
    { l: 3, q: 'Four sprites must finish before the bus leaves. Which plan works?', a: ['Each adds 1 to ready, and the bus waits for 4', 'The bus leaves after the first message', 'Each sprite sends its own bus message', 'The bus waits until ready = 1'], why: 'The count reaches 4 only when the last sprite is done.' },
    { l: 3, q: 'The message is sent again after 1 second. What does the receiver do?', code: 'when I receive [go]\nset x to 0\nrepeat 60\n  change x by 2\nend', a: ['Starts again from x 0', 'Ignores the second message', 'Runs both copies side by side', 'Finishes first, then repeats'], why: 'The same script cannot run twice in one sprite. A new message restarts it from the top.' },
    { l: 3, q: 'ready should go from 0 to 3 in every round, but the second round starts too early. Why?', code: 'when I receive [new round]\nbroadcast [work]\nwait until <(ready) > 2>\nbroadcast [launch]', a: ['ready is not set back to 0', 'work is sent too late', 'wait until works only once', 'launch has no receiver'], why: 'ready still holds 3 from the first round, so the wait ends at once.' },
    { l: 3, q: 'What does total become?', code: 'when green flag clicked\nset [total] to 0\nbroadcast [a]\nchange [total] by 10\n\nwhen I receive [a]\nwait 1 seconds\nset [total] to ((total) * 2)', prove: ['v("total")'], a: ['20', '10', '0', '30'], why: 'The sender adds 10 at once. One second later the receiver doubles it.' }
  ]
}
