export default {
  id: 'L2S15', title: 'Coordinating sprites', concept: 'broadcast and wait, and chains of cues',
  goals: ['I can use broadcast and wait to run jobs one after another.', 'I can let one script lead the others.', 'I can stop a chain when something goes wrong and start it again.'],
  hook: 'In a relay race the second runner does not start on a timer. The runner waits for the baton. How can sprites hand over a job like that?',
  explain: [
    "**broadcast and wait** sends a message and then holds the sender. The sender goes on only when every script that received the message has finished.",
    "This is better than guessing with waits. If an actor needs more time, the next cue simply comes later. Nothing has to be measured again.",
    "Put the cues in one leader script. Read it from top to bottom and you see the whole plan. If sprites start each other instead, the order is spread over many places and hard to change.",
    "A receiver with a **forever** loop never finishes, so the leader would wait for ever. A receiver that waits for a repair does the same, but only until the repair is done. That is how a fault can hold a whole line."
  ],
  why: 'Cartoons, boss fights and cooking games run on cues: first this, then that, whatever time each part takes.',
  blocks: ['broadcast () and wait', 'broadcast ()', 'when I receive ()', 'wait until <>', 'repeat until <>'],
  examples: [
    { title: 'Three cues in order', code: 'when green flag clicked\nbroadcast [curtain up] and wait\nbroadcast [song] and wait\nbroadcast [bow] and wait\nsay [The end] for 2 seconds', note: 'The song starts when the curtain script has finished.' },
    { title: 'The slowest one counts', code: 'when green flag clicked\nbroadcast [walk] and wait\nsay [Everyone is here] for 2 seconds\n\nwhen I receive [walk]\nglide 1 secs to x: -50 y: 0\n\nwhen I receive [walk]\nwait 4 seconds', note: 'Two scripts receive walk. The leader goes on after the longer one, 4 seconds later.' },
    { title: 'Hold the line', code: 'when I receive [weigh]\nif <(pick random 1 to 5) = 1> then\n  set [stuck] to [yes]\n  wait until <(stuck) = [no]>\nend\nglide 1 secs to x: 100 y: 0', note: 'Until stuck is no again, this script is not finished, so the leader waits too.' }
  ],
  vocab: ['Cue: the sign that tells an actor to start.', 'Leader: the one script that decides the order.', 'Chain: jobs where each one starts when the last is done.', 'Fault: something that stops a machine.'],
  teach: ['Pass a book along a row. Each child acts only after getting the book. Then try it by counting seconds and see it go wrong.', 'Build a two-actor scene with waits. Make one line longer and hear them talk over each other. Swap to broadcast and wait.', 'Read a leader script like a list of cues. Let the class change the order by moving one block.', 'Put a forever loop in a receiver. Ask why the next cue never comes.', 'Add a stuck variable to one receiver and let a click free it. Watch the whole chain pause and go on.'],
  watch: ['The next cue never comes, because a receiver contains forever. End the loop with repeat until.', 'Plain broadcast was picked by mistake, so all cues fire at once. The block must say "and wait".', 'A receiver uses broadcast without wait to start a second job. The leader does not wait for that second job.'],
  ask: ['When does broadcast and wait end? When all receiving scripts have finished.', 'Why use one leader? The whole order can be read and changed in one place.', 'What happens if nobody receives the message? There is nothing to wait for, so the script goes straight on.'],
  support: 'Write each cue on a paper strip and put the strips in order. Then build one block for each strip.',
  stretch: 'Let a random number choose between two endings: the leader sends one cue or the other.',
  homework: 'Write the cues for making a sandwich with three helpers. Mark which jobs must wait and which could happen together.',
  easy: {
    title: 'Play Director', story: 'Tonight: The Dragon Who Lost His Song. The director gives each cue, and no actor speaks too early.', how: 'Click the green flag and watch. Then change the order of the cues.',
    backdrops: ['Theater'], vars: { cue: 0 }, show: ['cue'],
    sprites: [
      { name: 'Director', from: 'Owl', x: -205, y: 120, size: 70, sounds: ['Cheer'], give: 'when green flag clicked\nset [cue] to 0', code: `
when green flag clicked
wait 0.5 seconds
broadcast [princess] and wait
broadcast [dragon] and wait
broadcast [prince] and wait
broadcast [song] and wait
start sound [Cheer]
say [Bravo!]` },
      { name: 'Princess', x: -230, y: -60, size: 45, costume: 'princess-a', visible: false, code: `
when green flag clicked
go to x: -230 y: -60
say []
hide

when I receive [princess]
change [cue] by 1
show
glide 1 secs to x: -120 y: -60
say [Who is crying up there?] for 2 seconds

when I receive [song]
repeat 4
  next costume
  wait 0.4 seconds
end` },
      { name: 'Dragon', x: 130, y: 170, size: 42, rot: 'left-right', dir: -90, visible: false, code: `
when green flag clicked
go to x: 130 y: 170
point in direction -90
say []
hide

when I receive [dragon]
change [cue] by 1
show
glide 2 secs to x: 110 y: -40
say [I lost my song.] for 2 seconds

when I receive [song]
change [cue] by 1
say [La la laaa!] for 3 seconds
say [Thank you, friends!]` },
      { name: 'Prince', x: -230, y: -75, size: 75, rot: 'left-right', visible: false, sounds: ['Singer1'], code: `
when green flag clicked
go to x: -230 y: -75
say []
hide

when I receive [prince]
change [cue] by 1
show
glide 1.5 secs to x: -20 y: -85
say [Try this one: la la la!]
start sound [Singer1]
wait 2 seconds
say []` }
    ],
    steps: [
      { title: 'Set the stage', do: 'Each actor hides at a start place when the flag is clicked.' },
      { title: 'Cue the princess', do: 'When she receives princess, she shows, glides in, speaks and clears her bubble.' },
      { title: 'Give the others a part', do: 'Build a receiver for the dragon and the prince. Their glides and lines may take any time you like.' },
      { title: 'Lead the play', do: 'On the director, send the cues in order with broadcast and wait.', code: 'broadcast [princess] and wait\nbroadcast [dragon] and wait\nbroadcast [prince] and wait' },
      { title: 'Sing together', do: 'Send song. The dragon sings while the princess dances, because both receive it. After that, the owl cheers.' }
    ],
    play: [['is', '!s("Princess").visible && v("cue") === 0', 'empty stage'], ['wait', 2], ['is', 's("Princess").visible && s("Princess").saying && !s("Dragon").visible', 'dragon waits for the princess'], ['wait', 4], ['is', 's("Dragon").saying.includes("lost") && !s("Princess").saying && !s("Prince").visible', 'one actor at a time'], ['wait', 3.2], ['is', 's("Prince").saying.includes("la la") && !s("Dragon").saying', 'prince comes after'], ['wait', 2], ['shot'], ['is', 's("Dragon").saying.includes("La la") && v("cue") === 4', 'the song'], ['wait', 3.6], ['is', 's("Director").saying === "Bravo!"', 'cheer after the last cue'], ['flag'], ['is', '!s("Prince").visible && v("cue") === 0', 'starts again']]
  },
  tough: {
    title: 'Factory Line', story: 'Six gifts must ship before the clock runs out. Four robots hand each box along the line. Now and then a robot jams, shakes and holds everything up.', how: 'Click the shaking robot to free it. Ship 6 boxes in 90 seconds.',
    backdrops: ['Wall 1', 'Party'], vars: { shipped: 0, 'time left': 90, jammed: 'none', 'jam spot': 0, state: 'run' }, show: ['shipped', 'time left'],
    sprites: [
      { name: 'Belt', from: 'Line', x: 0, y: -112, size: 100, code: `
when green flag clicked
set [color] effect to 110
set [brightness] effect to -30` },
      { name: 'Lamp', from: 'Button1', x: 0, y: 140, size: 60, sounds: ['Alert', 'Win', 'Lose', 'Collect'], code: `
when green flag clicked
switch backdrop to [Wall 1]
set [state] to [run]
set [shipped] to 0
set [time left] to 90
set [jammed] to [none]
set [color] effect to 0
say []
repeat until <(shipped) = 6>
  set [jam spot] to (pick random 1 to 6)
  broadcast [new box] and wait
  broadcast [load] and wait
  broadcast [next stop] and wait
  broadcast [wrap] and wait
  broadcast [next stop] and wait
  broadcast [label] and wait
  broadcast [next stop] and wait
  broadcast [ship] and wait
  change [shipped] by 1
  start sound [Collect]
end
set [state] to [won]
switch backdrop to [Party]
start sound [Win]
say (join [All shipped! Seconds left: ] (time left))
stop [other scripts in sprite]

when I receive [fault]
set [color] effect to 150
start sound [Alert]
say (join (jammed) [ is stuck!])

when I receive [fixed]
set [color] effect to 0
say []

when green flag clicked
wait 0.1 seconds
repeat until <(time left) = 0>
  wait 1 seconds
  change [time left] by -1
end
if <(state) = [run]> then
  set [state] to [lost]
  stop [other scripts in sprite]
  start sound [Lose]
  say (join [Time is up. Shipped: ] (shipped)) for 3 seconds
  stop [all]
end` },
      { name: 'Box', from: 'Gift', x: -225, y: -88, size: 50, code: `
when I receive [new box]
hide
clear graphic effects
set size to 30 %
go to x: -225 y: -88
switch costume to [gift-a]
show
glide 0.5 secs to x: -165 y: -88

when I receive [next stop]
repeat 22
  change x by 5
end

when I receive [load]
repeat 10
  change size by 4
end

when I receive [wrap]
switch costume to [gift-b]

when I receive [label]
set [color] effect to 60

when I receive [ship]
glide 0.5 secs to x: 235 y: -88
hide` },
      ...[['Loader', 'Retro Robot', 'Retro Robot b', -165, 1, 'load'], ['Wrapper', 'Retro Robot', 'Retro Robot a', -55, 2, 'wrap'], ['Labeler', 'Retro Robot', 'Retro Robot c', 55, 3, 'label'], ['Shipper', 'Robot', 'robot-a', 165, 4, 'ship']].map(([name, from, costume, x, n, msg]) => ({
        name, from, costume, x, y: -5, size: 60, sounds: ['Machine', 'Clang'], code: `
when green flag clicked
clear graphic effects
go to x: ${x} y: -5

when I receive [${msg}]
if <(jam spot) = ${n}> then
  set [jammed] to [${name}]
  broadcast [fault]
  repeat until <(jammed) = [none]>
    set [color] effect to 170
    turn right 5 degrees
    wait 0.1 seconds
    turn left 5 degrees
    wait 0.1 seconds
  end
  clear graphic effects
  broadcast [fixed]
end
start sound [Machine]
repeat 3
  change y by -12
  wait 0.1 seconds
  change y by 12
  wait 0.1 seconds
end

when this sprite clicked
if <(jammed) = [${name}]> then
  start sound [Clang]
  set [jammed] to [none]
end` }))
    ],
    steps: [
      { title: 'Move one box', do: 'The box receives new box and next stop. First it slides in, then it moves one robot further each time.' },
      { title: 'Teach the robots', do: 'Each robot receives its own message: load, wrap, label or ship. It presses down three times and then its script ends.' },
      { title: 'Lead the line', do: 'On the lamp, repeat until shipped = 6. Send the messages in order, always with broadcast and wait.', code: 'broadcast [load] and wait\nbroadcast [next stop] and wait\nbroadcast [wrap] and wait' },
      { title: 'Plan a fault', do: 'For each new box pick jam spot from 1 to 6. Robot 1 jams when it is 1, robot 2 when it is 2. With 5 or 6 there is no fault.' },
      { title: 'Stop on a fault', do: 'The jammed robot broadcasts fault and shakes until jammed is none. The leader is still waiting, so the whole line stops.', code: 'broadcast [fault]\nrepeat until <(jammed) = [none]>\n  turn right 5 degrees\n  wait 0.1 seconds\n  turn left 5 degrees\n  wait 0.1 seconds\nend\nbroadcast [fixed]' },
      { title: 'Free the robot', do: 'A click sets jammed to none, but only on the robot that is stuck.' },
      { title: 'Win or lose', do: 'After six boxes, stop the clock and celebrate. When time left reaches 0, stop everything.' }
    ],
    hints: ['If all robots work at once, one of your cues is a plain broadcast. It must be broadcast and wait.', 'If the line stays stopped after a click, compare the name in jammed with the name in the click script, letter by letter.', 'The clock needs its own script. It must run on while the leader is waiting.'],
    play: [['is', 'v("shipped") === 0 && v("time left") >= 89 && v("jammed") === "none"', 'fresh start'], ['set', 'jam spot', 2], ['wait', 1], ['is', 's("Box").x < -100', 'box is at the loader'], ['wait', 2.4], ['is', 'v("jammed") === "Wrapper" && s("Lamp").saying.includes("Wrapper")', 'wrapper jams and the lamp tells'], ['shot'], ['wait', 4], ['is', 'v("shipped") === 0 && Math.abs(s("Box").x + 55) < 3', 'the line stays stopped'], ['click', 'Loader'], ['is', 'v("jammed") === "Wrapper"', 'the wrong robot does not help'], ['click', 'Wrapper'], ['wait', 0.4], ['is', 'v("jammed") === "none" && s("Lamp").saying === ""', 'click frees it'], ['wait', 4.6], ['is', 'v("shipped") === 1', 'first box shipped'], ['set', 'shipped', 5], ['set', 'jam spot', 6], ['set', 'jammed', 'none'], ['wait', 7], ['is', 'v("shipped") === 6 && v("state") === "won" && backdrop() === "Party"', 'six boxes win'], ['flag'], ['is', 'v("shipped") === 0 && backdrop() === "Wall 1"', 'plays again'], ['set', 'time left', 2], ['wait', 2.5], ['is', 'v("state") === "lost" && s("Lamp").saying.includes("Time is up")', 'time over'], ['wait', 3], ['is', '!running()', 'time over stops the line']]
  },
  questions: [
    { l: 1, q: 'What does broadcast and wait do after sending?', a: ['Waits until all receivers have finished', 'Waits exactly one second', 'Sends the message again', 'Stops the other sprites'], why: 'The sender is held until the last receiving script ends.' },
    { l: 1, q: 'What is a leader script?', a: ['The script that sends all the cues', 'The longest script in the project', 'A script that only plays sounds', 'The first sprite in the list'], why: 'One script decides the order, so the plan is in one place.' },
    { l: 1, q: 'Which block sends a cue but does not hold the sender?', a: ['broadcast', 'broadcast and wait', 'wait until', 'when I receive'], why: 'A plain broadcast goes straight on to the next block.' },
    { l: 1, q: 'In a chain, when does the third job start?', a: ['When the second job is done', 'When the flag is clicked', 'Three seconds after the start', 'Together with the first job'], why: 'Each link waits for the one before it.' },
    { l: 2, q: 'About how long does it take until "Done" shows?', code: 'when green flag clicked\nbroadcast [paint] and wait\nsay [Done]\n\nwhen I receive [paint]\nwait 2 seconds\n\nwhen I receive [paint]\nwait 5 seconds', a: ['5 seconds', '2 seconds', '7 seconds', '0 seconds'], why: 'The two receivers run side by side, and the sender waits for the slower one.' },
    { l: 2, q: 'Why does "Next" never show?', code: 'when green flag clicked\nbroadcast [dance] and wait\nsay [Next]\n\nwhen I receive [dance]\nforever\n  next costume\n  wait 0.2 seconds\nend', a: ['The dance script never ends', 'The message has a wrong name', 'say needs a number of seconds', 'A sprite cannot hear itself'], why: 'forever has no end, so the sender waits for ever.' },
    { l: 2, q: 'What is text at the end?', code: 'when green flag clicked\nset [text] to []\nbroadcast [one] and wait\nbroadcast [two] and wait\n\nwhen I receive [one]\nwait 1 seconds\nset [text] to (join (text) [A])\n\nwhen I receive [two]\nset [text] to (join (text) [B])', prove: ['v("text")'], a: ['AB', 'BA', 'A', 'B'], why: 'The second message is sent only after the first script has added its A.' },
    { l: 2, q: 'Two cues in a row are changed to plain broadcasts. Actor 1 waits 1 second before the line, actor 2 does not wait. Who speaks first?', a: ['Actor 2', 'Actor 1', 'Neither of them', 'It changes each time'], why: 'Without waiting, both scripts start together and actor 2 has no wait.' },
    { l: 2, q: 'An actor gets a longer line. In which project must you change the other actors?', a: ['One that is timed with wait blocks', 'One with broadcast and wait', 'One with a leader script', 'None, it always fits'], why: 'Timed waits were measured for the old line. Cues move by themselves.' },
    { l: 3, q: 'What is text at the end?', code: 'when green flag clicked\nset [text] to []\nbroadcast [load]\nset [text] to (join (text) [X])\nbroadcast [send] and wait\nset [text] to (join (text) [Z])\n\nwhen I receive [load]\nwait 2 seconds\nset [text] to (join (text) [L])\n\nwhen I receive [send]\nwait 1 seconds\nset [text] to (join (text) [S])', prove: ['v("text")'], a: ['XSZL', 'LXSZ', 'XLSZ', 'XSLZ'], why: 'load is not waited for. X comes at once, S after 1 second, then Z, and L after 2 seconds.' },
    { l: 3, q: 'A machine must hold the line until it is repaired. What goes in its script?', a: ['wait until jammed = none', 'broadcast fault and stop all', 'forever with a next costume', 'wait 10 seconds'], why: 'The script stays unfinished until the repair, however long it takes.' },
    { l: 3, q: 'The leader goes on too early here. Why?', code: 'when green flag clicked\nbroadcast [build] and wait\nsay [Built!]\n\nwhen I receive [build]\nbroadcast [roof]\n\nwhen I receive [roof]\nglide 3 secs to x: 0 y: 80', a: ['build ends before the roof is done', 'roof is sent before build', 'glide cannot follow a message', 'say cuts the glide short'], why: 'The build script sends roof without waiting, so it is finished at once. Use and wait there too.' },
    { l: 3, q: 'How many times does the counter grow?', code: 'when green flag clicked\nset [n] to 0\nrepeat 3\n  broadcast [tap] and wait\nend\n\nwhen I receive [tap]\nrepeat 2\n  change [n] by 1\n  wait 0.2 seconds\nend', prove: ['v("n")'], a: ['6', '3', '2', '5'], why: 'Each tap adds 2 and is allowed to finish, so 3 x 2 is 6.' },
    { l: 3, q: 'Two jobs can happen at the same time, and a third must come after both. Which design is best?', a: ['One message for both, and wait, then a third', 'Three messages, each with and wait', 'One message that all three receive', 'Three plain broadcasts in a row'], why: 'Both jobs share one message, and the leader waits for the slower one.' }
  ]
}
