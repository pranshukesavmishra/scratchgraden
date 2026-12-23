const run = (n) => Array.from({ length: n }, () => [['key', 'left arrow', 0.07], ['key', 'right arrow', 0.07]]).flat()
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
    title: 'Race to the Flag', story: 'A hedgehog has dared a hare to a race. Tap fast enough and the little one wins.', how: 'Tap the left and right arrow keys in turn, as fast as you can.',
    backdrops: ['Blue Sky'], vars: { winner: 'none' }, show: ['winner'],
    sprites: [
      { name: 'Hedgehog', from: 'Hedgehog', x: -190, y: -125, size: 55, costumes: ['hedgehog-a', 'hedgehog-b'], sounds: ['Cheer'], give: '', code: `
when green flag clicked
set [winner] to [none]
go to x: -190 y: -125
repeat until <(x position) > 160>
  wait until <key [left arrow] pressed?>
  move 15 steps
  next costume
  wait until <key [right arrow] pressed?>
  move 15 steps
  next costume
end
if <(winner) = [none]> then
  set [winner] to [Hedgehog]
  start sound [Cheer]
  say [I won the race!] for 2 seconds
  stop [all]
end` },
      { name: 'Hare', from: 'Hare', x: -190, y: -45, size: 75, costumes: ['hare-a', 'hare-b', 'hare-c'], sounds: ['Lose'], code: `
when green flag clicked
go to x: -190 y: -45
glide 8 secs to x: 175 y: -45
if <(winner) = [none]> then
  set [winner] to [Hare]
  start sound [Lose]
  say [Too slow, hedgehog!] for 2 seconds
  stop [all]
end` },
      { name: 'Finish', from: 'Green Flag', x: 205, y: -70, size: 90 }
    ],
    steps: [
      { title: 'Line up', do: 'On the flag, send both racers to the left side and set winner to none.' },
      { title: 'Run by tapping', do: 'The hedgehog waits for the left arrow, moves, then waits for the right arrow and moves. Repeat until x is past 160.', code: 'wait until <key [left arrow] pressed?>\nmove 15 steps' },
      { title: 'Send the rival', do: 'The hare glides to the finish in 8 seconds. This number decides how hard the race is.' },
      { title: 'Only one winner', do: 'After each run, ask if winner is still none before you write a name in it.', code: 'if <(winner) = [none]> then\n  set [winner] to [Hare]\nend' },
      { title: 'Finish well', do: 'Say the result for 2 seconds, then use stop all. Test a win and a loss.' }
    ],
    play: [['is', 'v("winner") === "none"', 'no winner at the start'], ...run(6), ['shot'], ['is', 's("Hedgehog").x > -40', 'tapping moves the hedgehog'], ...run(6), ['wait', 0.2], ['is', 'v("winner") === "Hedgehog" && s("Hedgehog").saying !== ""', 'hedgehog wins'], ['wait', 2.5], ['is', '!running()', 'the game stops'], ['flag'], ['is', 'v("winner") === "none" && s("Hedgehog").x === -190', 'resets'], ['wait', 8.2], ['is', 'v("winner") === "Hare" && s("Hedgehog").saying === ""', 'hare wins when you do nothing']]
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
