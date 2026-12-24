// warm-up helpers
const lane41 = (n, y) => ({ name: 'Lane ' + n, from: 'Ground Strip', costumes: ['road'], x: 0, y, rot: "don't rotate" })
const rival41 = (name, from, looks, y, size, pace) => ({ name, from, x: -210, y, size, costumes: looks, rot: "don't rotate", vars: { laps: 0, pace: 3, rest: 0 }, code: `
when green flag clicked
go to x: -210 y: ${y}
wait 0.1 seconds
forever
  wait until <(part) = [ready]>
  set [laps] to 0
  go to x: -210 y: ${y}
  wait until <(part) = [run]>
  repeat until <not <(part) = [run]>>
${pace.split('\n').map((l) => '    ' + l).join('\n')}
    change x by (pace)
    if <(x position) > 185> then
      change [laps] by 1
      if <(laps) = 3> then
        if <(winner) = [nobody]> then
          set [winner] to [${name}]
          set [part] to [photo]
        end
      else
        set x to -215
      end
    end
  end
end` })
// end of warm-up helpers
export default {
  id: 'L1S41', title: 'Winning and losing', concept: 'End states: one clear ending for every game',
  goals: ['I can give a game a win and a loss.', 'I can store the result in a variable so only one ending happens.', 'I can finish a game with stop all in the right place.'],
  hook: 'Two runners cross the line and both shout "I won!" Who do we believe? The judge writes the first name on the board, and after that nobody can change it.',
  explain: [
    "A game is in one of a few **states**: it is still being played, it has been won, or it has been lost. A variable can remember which one. Set it to **playing** on the green flag and change it when something big happens.",
    "Two scripts can reach an ending at almost the same time. Before a script says who won, it should ask: is the game still being played? If the answer is no, somebody was faster, so it does nothing. That one **if** makes sure there is only one ending.",
    "**stop all** ends every script in every sprite, and it also wipes speech bubbles off the stage. So show the message first, with **say for 2 seconds**, and stop after it. Anything you put below stop all can never run."
  ],
  why: 'Players feel cheated when a game says they won and lost. One clear result is what makes a game fair.',
  blocks: ['stop [all]', 'set () to ()', '() = ()', 'if <> then', 'wait until <>', 'repeat until <>'],
  examples: [
    { title: 'First name wins', code: 'when green flag clicked\nset [winner] to [none]\nglide 3 secs to x: 180 y: 0\nif <(winner) = [none]> then\n  set [winner] to [Turtle]\n  say [First!] for 2 seconds\nend', note: 'If somebody else has already won, the if skips the party.' },
    { title: 'Message, then stop', code: 'wait until <(lamps) = 0>\nsay [The lights are out. You lose.] for 2 seconds\nstop [all]', note: 'Swap the last two blocks and nobody ever sees the message.' },
    { title: 'Wait for any result', code: 'set [state] to [playing]\nwait until <not <(state) = [playing]>>\nif <(state) = [won]> then\n  start sound [Pop]\nelse\n  say [Try again] for 2 seconds\nend', note: 'One script waits for the result and shows the matching ending.' }
  ],
  vocab: ['State: what the game is doing right now, such as playing or won.', 'End state: a state that finishes the game.', 'Referee script: the one script that decides and shows the result.'],
  teach: ['Play a race on the board with two counters. Let both reach the end and ask how a computer could know who was first.', 'Build two gliding sprites that both say "I won!". Run it and let the class see the two bubbles.', 'Add the winner variable and the if. Run it again, then change the glide times and check that the other one can win.', 'Move stop all above the say block. Ask what will be seen, then run it. The bubble never comes.'],
  watch: ['stop all sits before the message, so the game just freezes. Message first, stop last.', 'The result is not reset on the flag, so the second game is over before it begins.', 'The child tests only the win. Always lose once on purpose too.'],
  ask: ['Why store the winner in a variable? So the other scripts can see that the race is already decided.', 'What does stop all do to a speech bubble? It clears it, so give people time to read it first.', 'Which state should the green flag set? Playing, every time.'],
  support: 'Write three cards: playing, won, lost. The child holds up the right card while you play, then turns the cards into set blocks.',
  stretch: 'Holding both arrow keys down is cheating in the race. Add waits for each key to be let go.',
  homework: 'Add a photo finish: when the race ends, the winner grows to double size and the loser claps.',
  easy: {
    title: 'Photo Finish', story: 'Three runners, three laps, three races. They can be so close that nobody in the crowd can tell who was first. Your finish line must know it, and there must be exactly one winner every time.', how: 'Hold space to sprint while Pixel has energy. The up arrow jumps over the crates. Win 2 of 3 races for the cup.',
    backdrops: ['Grass Field'], vars: { part: 'ready', winner: 'nobody', race: 1, wins: 0, energy: 100, jump: 0 }, show: [{ name: 'race', x: 6, y: 6 }, { name: 'wins', x: 6, y: 34 }],
    stage: { sounds: ['Finger Snap', 'Cheer'], code: `
when green flag clicked
set [wins] to 0
set [race] to 1
repeat 3
  set [winner] to [nobody]
  set [part] to [ready]
  wait 2 seconds
  set [part] to [run]
  wait until <(part) = [photo]>
  start sound [Finger Snap]
  if <(winner) = [Pixel]> then
    change [wins] by 1
    start sound [Cheer]
  end
  wait 3.5 seconds
  change [race] by 1
end
set [race] to 3
if <(wins) > 1> then
  set [part] to [cup]
else
  set [part] to [no cup]
end` },
    sprites: [
      lane41(1, 66), lane41(2, -18), lane41(3, -102),
      { name: 'Finish', from: 'Plank', costumes: ['beam'], x: 190, y: -18, dir: 0, size: 54 },
      { name: 'Crate A', from: 'Tile', costumes: ['crate'], x: -60, y: -22, size: 52 }, { name: 'Crate B', from: 'Tile', costumes: ['crate'], x: 90, y: -22, size: 52 },
      { name: 'Start Light', from: 'Signal Light', costumes: ['red', 'yellow', 'green', 'off'], x: -206, y: 132, size: 78, sounds: ['Computer Beep'], give: `
when green flag clicked
wait 0.1 seconds
forever
  switch costume to [off]
  wait until <(part) = [ready]>
  repeat 2
    next costume
    start sound [Computer Beep]
    wait 1 seconds
  end
  switch costume to [green]
  wait until <(part) = [photo]>
  wait until <not <(part) = [photo]>>
end` },
      rival41('Slime', 'Slime', ['slime-a', 'slime-b'], 74, 82, `set [pace] to (2.4 + (((race) / 10) + ((pick random 0 to 4) / 10)))`),
      rival41('Dash', 'Critter', ['runner-1', 'runner-2'], -92, 115, `change [rest] by 1
if <(rest) > 30> then
  set [pace] to 1.5
else
  set [pace] to (4 + ((race) / 10))
end
if <(rest) > (pick random 50 to 65)> then
  set [rest] to 0
end`),
      { name: 'Pixel', x: -210, y: -2, size: 66, costumes: ['pixel-idle', 'pixel-run1', 'pixel-run3', 'pixel-jump', 'pixel-hurt', 'pixel-cheer'], rot: "don't rotate", vars: { laps: 0, pace: 2.4, trip: 0 }, sounds: ['Bonk', 'Boing'], give: `
when green flag clicked
forever
  if <(part) = [run]> then
    if <(jump) = 0> then
      switch costume to [pixel-run1]
      wait 0.08 seconds
      switch costume to [pixel-run3]
      wait 0.08 seconds
    else
      switch costume to [pixel-jump]
    end
    if <(trip) > 0> then
      switch costume to [pixel-hurt]
    end
  else
    switch costume to [pixel-idle]
    if <(winner) = [Pixel]> then
      switch costume to [pixel-cheer]
    end
  end
end`, code: `
when green flag clicked
go to x: -210 y: -2
wait 0.1 seconds
forever
  wait until <(part) = [ready]>
  set [laps] to 0
  set [energy] to 100
  set [jump] to 0
  set [trip] to 0
  go to x: -210 y: -2
  wait until <(part) = [run]>
  repeat until <not <(part) = [run]>>
    set [pace] to 2.4
    if <(energy) < 100> then
      change [energy] by 0.35
    end
    if <key [space] pressed?> then
      if <(energy) > 2> then
        set [pace] to 4.4
        change [energy] by -1.6
      end
    end
    if <key [up arrow] pressed?> then
      if <(jump) = 0> then
        set [jump] to 10
        start sound [Boing]
      end
    end
    if <not <(jump) = 0>> then
      change y by (jump)
      change [jump] by -0.9
      if <(y position) < -2> then
        set y to -2
        set [jump] to 0
      end
    end
    if <(trip) > 0> then
      change [trip] by -1
      set [pace] to 0.6
    else
      if <touching [Crate A] ?> then
        set [trip] to 20
        start sound [Bonk]
      end
      if <touching [Crate B] ?> then
        set [trip] to 20
        start sound [Bonk]
      end
      if <(trip) = 20> then
        change x by 34
      end
    end
    change x by (pace)
    if <(x position) > 185> then
      change [laps] by 1
      if <(laps) = 3> then
        if <(winner) = [nobody]> then
          set [winner] to [Pixel]
          set [part] to [photo]
        end
      else
        set x to -215
      end
    end
  end
end` },
      { name: 'Energy', from: 'Meter', costume: 'm20', x: 10, y: 32, size: 80, give: `
when green flag clicked
forever
  switch costume to ((round ((energy) / 5)) + 1)
end` },
      { name: 'Gold Star', from: 'Medal', costumes: ['gold'], x: 190, y: 0, size: 60, visible: false, code: `
when green flag clicked
hide
wait 0.1 seconds
forever
  wait until <(part) = [photo]>
  if <(winner) = [Slime]> then
    go to [Slime]
  end
  if <(winner) = [Dash]> then
    go to [Dash]
  end
  if <(winner) = [Pixel]> then
    go to [Pixel]
  end
  set size to 60 %
  show
  repeat 12
    change y by 3
    change size by 8
    turn right 30 degrees
  end
  wait until <not <(part) = [photo]>>
  hide
end` },
      { name: 'Judge', from: 'Drone', costumes: ['drone-calm'], x: 96, y: 146, size: 80, rot: "don't rotate", give: `
when green flag clicked
say []
wait 0.1 seconds
forever
  wait until <(part) = [ready]>
  say (join [Race ] (race))
  wait until <(part) = [photo]>
  say [Photo!]
  wait 1 seconds
  say (join (winner) [ was first!])
  wait until <not <(part) = [photo]>>
  if <(part) = [cup]> then
    say (join (wins) [ wins. The cup is yours!])
  end
  if <(part) = [no cup]> then
    say (join (wins) [ wins. No cup today. Click the flag!])
  end
end` },
      { name: 'Flash', from: 'Shade', costumes: ['white'], x: 0, y: 0, visible: false, give: `
when green flag clicked
hide
wait 0.1 seconds
forever
  wait until <(part) = [photo]>
  set [ghost] effect to 0
  show
  repeat 10
    change [ghost] effect by 10
  end
  hide
  wait until <not <(part) = [photo]>>
end` }
    ],
    steps: [
      { title: 'One word for the race', do: 'The stage runs three races. part goes from ready to run, and the finish line changes it to photo. A win for Pixel adds 1 to wins.' },
      { title: 'Exactly one winner', do: 'A runner past x 185 has finished a lap. After lap 3 it asks: is the winner still nobody? Only then it may write its own name. A second runner in the same moment finds the place taken.', code: 'if <(winner) = [nobody]> then\n  set [winner] to [Slime]\n  set [part] to [photo]\nend' },
      { title: 'Two rivals, two styles', do: 'Slime picks a new pace all the time. Dash runs fast for 30 steps and rests for 30. Both get a bit faster with every race.' },
      { title: 'Sprint and jump', do: 'Space makes Pixel fast but eats energy. The up arrow jumps. A touched crate makes Pixel trip and stumble slowly for 20 steps.', code: 'if <(energy) > 2> then\n  set [pace] to 4.4\n  change [energy] by -1.6\nend' },
      { title: 'The gold star', do: 'In the photo the star flies to the sprite whose name stands in winner.' },
      { title: 'One ending', do: 'After three races there are two endings: cup or no cup. An if else makes sure that both can never happen. Test both!' }
    ],
    play: [['is', 'v("part") === "ready" && v("winner") === "nobody" && s("Pixel").x === -210', 'on the start line'], ['wait', 2.2], ['is', 'v("part") === "run"', 'green light'], ['down', 'space'], ['wait', 0.7], ['is', 's("Pixel").x > -140 && v("energy") < 80', 'sprinting is fast and costs energy'], ['key', 'up arrow', 0.1], ['wait', 0.15], ['up', 'space'], ['is', 's("Pixel").y > 20', 'jumps'], ['wait', 0.3], ['shot'], ['set', 'laps', 2, 'Pixel'], ['put', 'Pixel', 181, -2], ['set', 'laps', 2, 'Slime'], ['put', 'Slime', 183, 74], ['set', 'laps', 2, 'Dash'], ['put', 'Dash', 184.5, -92], ['wait', 0.3], ['is', 'v("part") === "photo" && ["Pixel", "Slime", "Dash"].includes(v("winner"))', 'a close finish has one winner'], ['is', '(window.w41 = v("winner"), window.x41 = s("Pixel").x, true)', ''], ['wait', 1], ['is', 'v("winner") === window.w41 && s("Pixel").x === window.x41 && s("Gold Star").visible && v("wins") === (window.w41 === "Pixel" ? 1 : 0)', 'the photo stays, the winner too'], ['wait', 2.4], ['is', 'v("race") === 2 && v("part") === "ready" && s("Slime").x === -210 && v("winner") === "nobody"', 'race 2'], ['wait', 2.2], ['set', 'wins', 1], ['set', 'laps', 2, 'Pixel'], ['put', 'Pixel', 184, -2], ['wait', 0.3], ['is', 'v("wins") === 2 && v("winner") === "Pixel"', 'Pixel wins'], ['wait', 5.6], ['set', 'laps', 2, 'Slime'], ['put', 'Slime', 184, 74], ['wait', 4.2], ['is', 'v("part") === "cup" && s("Judge").saying.includes("cup is yours")', 'two wins are the cup'], ['flag'], ['wait', 0.3], ['is', 'v("wins") === 0 && v("race") === 1 && v("part") === "ready" && !s("Gold Star").visible', 'a new cup starts clean']]
  },
  tough: {
    title: 'Glitter Bomb Squad', story: 'A prankster has wired this gift box to burst in 20 seconds and cover the party in glitter. One of the four wires makes it safe. The other three set it off.', how: 'Wire 1 is at the top, wire 4 at the bottom. Click the robot for a clue, which takes 2 seconds. Click a wire to cut it.',
    backdrops: ['Room 2', 'Party'], vars: { state: 'playing', safe: 1, clue: 1, time: 20 }, show: ['time'],
    stage: { sounds: ['Tap Snare'], code: `
when green flag clicked
set [time] to 20
repeat until <(time) = 0>
  wait 1 seconds
  if <(state) = [playing]> then
    change [time] by -1
    start sound [Tap Snare]
  end
end
if <(state) = [playing]> then
  set [state] to [lost]
end` },
    sprites: [
      ...[1, 2, 3, 4].map((n) => ({ name: 'Wire ' + n, from: 'Paddle', x: 135, y: 130 - n * 48, size: 170, sounds: ['Snap'], code: `
when green flag clicked
show
set [color] effect to ${n * 45}
go to x: 135 y: ${130 - n * 48}

when this sprite clicked
if <(state) = [playing]> then
  start sound [Snap]
  hide
  if <(safe) = ${n}> then
    set [state] to [won]
  else
    set [state] to [lost]
  end
end` })),
      { name: 'Box', from: 'Gift', x: 20, y: 10, size: 190, costumes: ['gift-a', 'gift-b'], sounds: ['Triumph', 'Boom Cloud'], code: `
when green flag clicked
set [state] to [playing]
set [safe] to (pick random 1 to 4)
switch backdrop to [Room 2]
switch costume to [gift-a]
clear graphic effects
set size to 190 %
wait until <not <(state) = [playing]>>
if <(state) = [won]> then
  switch backdrop to [Party]
  start sound [Triumph]
  say [Safe! The party can begin.] for 3 seconds
else
  switch costume to [gift-b]
  start sound [Boom Cloud]
  repeat 20
    change size by 6
    change [color] effect by 15
  end
  say [Glitter everywhere!] for 3 seconds
end
stop [all]` },
      { name: 'Robot', from: 'Robot', x: -160, y: -40, size: 70, code: `
when green flag clicked
say [One wire is safe. Click me for a clue.]

when this sprite clicked
if <(state) = [playing]> then
  say [Scanning...] for 2 seconds
  set [clue] to (pick random 1 to 4)
  repeat until <not <(clue) = (safe)>>
    set [clue] to (pick random 1 to 4)
  end
  start sound [computer beep]
  say (join [It is not wire ] (clue))
end` }
    ],
    steps: [
      { title: 'Set the scene', do: 'The box resets everything: state is playing, safe is a random wire from 1 to 4, and the look is back to normal.' },
      { title: 'Cut a wire', do: 'Each wire works only while state is playing. If its own number is the safe one the state becomes won, else it becomes lost.', code: 'if <(safe) = 1> then\n  set [state] to [won]\nelse\n  set [state] to [lost]\nend' },
      { title: 'Start the clock', do: 'The stage counts down from 20. At 0 it may set state to lost, but only if nobody has won yet.' },
      { title: 'One referee', do: 'The box waits until state is not playing. Then a single if else shows one of the two endings and stops the game.', code: 'wait until <not <(state) = [playing]>>' },
      { title: 'Helpful robot', do: 'The robot picks random wires until it finds one that is not safe, then tells the player. The scan must cost time.' },
      { title: 'Test every ending', do: 'Win once, cut a wrong wire once, and let the clock run out once. After each, press the flag and check the reset.' }
    ],
    hints: ['Wires must never show an ending themselves. They only change state, and the box does the rest.', 'If the game ends at once on the second try, state was not set back to playing on the flag.', 'The robot loop is a repeat until: keep choosing a new number until the clue is not equal to safe.'],
    play: [['is', 'v("state") === "playing" && v("time") === 20', 'starts'], ['set', 'safe', 2], ['click', 'Robot'], ['wait', 2.2], ['is', 'v("clue") !== 2 && s("Robot").saying.includes(v("clue"))', 'the clue is true'], ['shot'], ['click', 'Wire 2'], ['wait', 0.2], ['is', 'v("state") === "won" && backdrop() === "Party"', 'safe wire wins'], ['click', 'Wire 1'], ['is', 'v("state") === "won"', 'no loss after a win'], ['wait', 3.5], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("state") === "playing" && s("Wire 2").visible && backdrop() === "Room 2"', 'resets'], ['set', 'safe', 3], ['click', 'Wire 4'], ['wait', 1], ['is', 'v("state") === "lost" && s("Box").costume === "gift-b"', 'wrong wire loses'], ['flag'], ['wait', 20.5], ['is', 'v("state") === "lost" && backdrop() === "Room 2"', 'time out loses']]
  },
  questions: [
    { l: 1, q: 'Which block ends the scripts of every sprite at once?', a: ['stop [all]', 'stop [this script]', 'hide', 'wait 10 seconds'], why: 'stop all reaches every script in the project.' },
    { l: 1, q: 'A speech bubble is showing when stop all runs. What happens to it?', a: ['It disappears', 'It stays for ever', 'It shows for 2 more seconds', 'It turns into a think bubble'], why: 'stop all clears the bubbles, so show a timed message before it.' },
    { l: 1, q: 'Which of these is an end state?', a: ['lost', 'playing', 'score', 'forever'], why: 'Lost finishes the game. Playing means it still goes on.' },
    { l: 1, q: 'When should a game set its state back to playing?', a: ['On the green flag', 'After stop all', 'When it is lost', 'It never has to'], why: 'Variables keep their old value, so each new game must reset them.' },
    { l: 2, q: 'What is in winner at the end?', code: 'set [winner] to [none]\nif <(winner) = [none]> then\n  set [winner] to [Fox]\nend\nif <(winner) = [none]> then\n  set [winner] to [Owl]\nend', prove: ['v("winner")'], a: ['Fox', 'Owl', 'none', 'FoxOwl'], why: 'After Fox is stored, the second question gets the answer no.' },
    { l: 2, q: 'What will the player see?', code: 'wait until <(keys) = 3>\nstop [all]\nsay [You escaped!] for 2 seconds', a: ['The game stops with no message', 'The message, then the game stops', 'The message stays for ever', 'The message flashes three times'], why: 'Nothing below stop all can run.' },
    { l: 2, q: 'You press the flag for a second game and it is lost at once. Why?', a: ['The state still says lost from last time', 'The green flag only works one time', 'The stop all block is still running', 'The sprites are on the wrong layer'], why: 'The old value is still in the variable until a script resets it.' },
    { l: 2, q: 'What is time when this script has finished?', code: 'set [state] to [playing]\nset [time] to 5\nrepeat 5\n  change [time] by -1\n  if <(time) = 2> then\n    set [state] to [won]\n  end\nend', prove: ['v("time")'], a: ['0', '2', '3', '5'], why: 'Changing state does not end the loop. It still runs 5 times.' },
    { l: 2, q: 'A dragon has a fly script and a roar script. On a win it must stop flying and roaring but still say "Well done". Which block goes first?', code: 'wait until <(gold) = 0>\nsay [Well done] for 2 seconds', a: ['stop [other scripts in sprite]', 'stop [this script]', 'stop [all]', 'hide'], why: 'It ends the other scripts of that sprite and lets the current one go on.' },
    { l: 3, q: 'Sometimes this maze shows "You win" and "Time is up" together. What is the best fix?', a: ['Check that state is playing before either ending', 'Make the clock start with 100 more seconds', 'Say both messages with a smaller font', 'Put the two messages in different sprites'], why: 'The first ending changes state, so the second one is skipped.' },
    { l: 3, q: 'What is in result?', code: 'set [result] to [open]\nset [lives] to 1\nset [coins] to 9\nchange [coins] by 1\nchange [lives] by -1\nif <(lives) = 0> then\n  set [result] to [lost]\nend\nif <(coins) = 10> then\n  if <(result) = [open]> then\n    set [result] to [won]\n  end\nend', prove: ['v("result")'], a: ['lost', 'won', 'open', '10'], why: 'Lives is tested first, so result is no longer open when the coins are tested.' },
    { l: 3, q: 'A game has 6 enemies and each can end it. Which design is easiest to keep free of bugs?', a: ['Enemies set state; one script shows the ending', 'Each enemy has its own game over scene', 'Each enemy uses stop all with no message', 'The player counts the enemies each second'], why: 'With one referee, the ending is written in one place and fixed in one place.' },
    { l: 3, q: 'The runner is at x 150 and nobody has won. What is wrong with this ending?', code: 'forever\n  if <(x position) > 100> then\n    say [You win!] for 2 seconds\n  end\nend', a: ['It wins again and again', 'It can never win', 'It wins only at x 100', 'It stops after 2 seconds'], why: 'Nothing ends the loop, so the message comes back for as long as x is past 100.' },
    { l: 3, q: 'How do you test that a game has exactly one ending?', a: ['Reach the win and the loss at nearly the same time', 'Play it once and win as quickly as you can', 'Read the title and the instructions aloud', 'Press the green flag and watch the first second'], why: 'Bugs with two endings hide in the moment when both are almost true.' }
  ]
}
