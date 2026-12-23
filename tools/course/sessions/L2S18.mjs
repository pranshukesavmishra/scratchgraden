export default {
  id: 'L2S18', title: 'Restart without bugs', concept: 'A full reset, and no loop that runs twice',
  goals: ['I can list everything that must be reset before a new game.', 'I can say what the green flag cleans up and what it leaves.', 'I can restart a game many times without speeding it up.'],
  hook: 'A game works fine the first time. On the second try the player starts in the wrong place, and on the third everything runs twice as fast. What was left over from last time?',
  explain: [
    "The green flag stops all scripts, deletes all clones and clears graphic effects. It does not touch **variables, lists, places, sizes, directions, costumes, the backdrop** or what is hidden. Those you must reset yourself.",
    "A Restart button does even less. It only runs its own script, so clones and running loops stay. Clean up first: send a message that makes every clone **delete this clone**, then set the variables.",
    "Strange speed often means that a loop runs twice. This happens when a second script starts the same kind of loop while the first one still goes. Keep one main loop, and use **stop [other scripts in sprite]** before a new start.",
    "Clones hear messages too. If a sprite makes clones when it receives **new game**, each clone does it as well, and one becomes two, four, eight. Let the Stage create the clones, since it can have none."
  ],
  why: 'Players press restart again and again. A game that is only right the first time feels broken.',
  blocks: ['stop [other scripts in sprite]', 'delete this clone', 'broadcast () and wait', 'when I receive ()', 'clear graphic effects', 'set () to ()', 'go to x: () y: ()'],
  examples: [
    { title: 'One reset script', code: 'when I receive [new game]\ngo to x: -180 y: 0\npoint in direction 90\nset size to 60 %\nclear graphic effects\nshow', note: 'Place, direction, size, effects and show: the whole look of a sprite in one script.' },
    { title: 'Clones clean up', code: 'when I receive [clean up]\ndelete this clone', note: 'Every clone obeys. The original sprite cannot be deleted by this block, so it stays.' },
    { title: 'Only one main loop', code: 'when I receive [new game]\nstop [other scripts in sprite]\nset [score] to 0\nforever\n  wait 1 seconds\n  change [score] by 1\nend', note: 'Other scripts of this sprite end first, so an old loop cannot go on beside the new one.' }
  ],
  vocab: ['Reset: to put everything back as it was at the start.', 'Leftover: something that stays from the last game.', 'Double loop: the same loop running two times at once.', 'Clone: a copy of a sprite that is made while the project runs.'],
  teach: ['Run a finished game twice and collect what is different the second time. Write a reset list on the board.', 'Change size, color effect and place of a sprite by hand, then click the flag. See which ones come back by themselves.', 'Show the double loop on purpose: a forever loop started by the space key and another one by the flag. Watch the speed.', 'Explain clones in one minute as copies that a sprite can make. The next session is all about them.', 'Test like a professional: press restart five times quickly, then check the numbers.'],
  watch: ['Only the score is reset. Go through the list: variables, place, direction, size, costume, effects, show, backdrop, clones.', 'The restart message is sent before the clean up is finished. Use broadcast and wait for the clean up.', 'New clones appear in every sprite that is a clone already. Move the create clone block to the Stage or to a flag script.'],
  ask: ['Which leftovers does the green flag remove? Running scripts, clones and graphic effects.', 'Why do clones multiply on restart? Each clone hears the message and makes more.', 'How can you test a restart? Press it many times and compare with the first game.'],
  support: 'Give a printed checklist with one line for each kind of leftover. The child ticks each line and adds the block for it.',
  stretch: 'Keep the best score when the game restarts, and write down why this one variable must not be reset.',
  homework: 'Open an old project of yours. Play it three times without reloading and write down every difference. Fix one of them.',
  easy: {
    title: 'One-button Reset', story: 'The toad is trying spells and the room is a mess. One button must bring back order, however big the mess is.', how: 'Press space for a spell. Click the house to reset.',
    backdrops: ['Witch House', 'Rays'], vars: { spells: 0 }, show: ['spells'],
    stage: { code: `
when I receive [reset]
switch backdrop to [Witch House]
set [spells] to 0` },
    sprites: [
      { name: 'Reset Button', from: 'Home Button', x: -195, y: -140, size: 80, sounds: ['Teleport'], give: 'when green flag clicked\nbroadcast [reset]', code: `
when this sprite clicked
start sound [Teleport]
broadcast [reset]` },
      { name: 'Toad', from: 'Wizard-toad', x: -40, y: -75, size: 90, sounds: ['croak'], code: `
when I receive [reset]
stop [other scripts in sprite]
go to x: -40 y: -75
point in direction 90
set size to 90 %
clear graphic effects
switch costume to [wizard-toad-a]
say []

when [space] key pressed
start sound [croak]
change [spells] by 1
next costume
change size by 15
turn right 20 degrees
change y by 10
change [color] effect by 30
say [Oops!]
if <(spells) > 3> then
  switch backdrop to [Rays]
end` },
      { name: 'Hat', from: 'Wizard Hat', x: 120, y: -90, size: 70, code: `
when I receive [reset]
stop [other scripts in sprite]
show
go to x: 120 y: -90
point in direction 90
set size to 70 %

when [space] key pressed
glide 0.4 secs to x: (pick random -200 to 200) y: (pick random 0 to 150)
turn left 45 degrees
if <(spells) > 2> then
  hide
end` }
    ],
    steps: [
      { title: 'Make a mess', do: 'On the toad, let space change the costume, size, direction, height and color. Count the spells.' },
      { title: 'Move the hat', do: 'Each spell throws the hat to a random place and turns it. After three spells it vanishes.' },
      { title: 'List the leftovers', do: 'Write down everything that changed: variable, places, directions, sizes, costume, effect, backdrop, hidden hat.' },
      { title: 'Reset the toad', do: 'When it receives reset, stop its other scripts and set each thing from your list.', code: 'when I receive [reset]\nstop [other scripts in sprite]\nset size to 90 %\nclear graphic effects' },
      { title: 'Reset the rest', do: 'Do the same for the hat and the Stage. Then make a big mess and click the house.' }
    ],
    play: [['is', 'v("spells") === 0 && s("Toad").size === 90', 'tidy start'], ['key', 'space', 0.1], ['wait', 0.5], ['key', 'space', 0.1], ['wait', 0.5], ['is', 'v("spells") === 2 && s("Toad").size === 120 && s("Hat").dir !== 90', 'a real mess'], ['shot'], ['key', 'space', 0.1], ['wait', 0.5], ['key', 'space', 0.1], ['wait', 0.5], ['is', 'backdrop() === "Rays" && !s("Hat").visible', 'hat is gone'], ['click', 'Reset Button'], ['wait', 0.2], ['is', 'v("spells") === 0 && s("Toad").size === 90 && s("Toad").dir === 90 && s("Toad").y === -75 && s("Toad").costume === "wizard-toad-a"', 'toad is back'], ['is', 's("Hat").visible && s("Hat").x === 120 && s("Hat").dir === 90 && backdrop() === "Witch House"', 'hat and room are back'], ['key', 'space', 0.05], ['click', 'Reset Button'], ['wait', 0.6], ['is', 's("Hat").x === 120', 'reset also stops a flying hat']]
  },
  tough: {
    title: 'Endless Diner', story: 'Hungry guests line up at the food truck. Serve three rounds before their patience runs out. Then restart five times: the diner must behave exactly as in the first game.', how: 'Click the food that the first guest asks for. The wrong food costs patience. Click the house to restart at any time.',
    backdrops: ['Urban', 'Party'], vars: { round: 0, money: 0, stars: 3, patience: 10, served: 0, guests: 0, number: 0, wish: 0, state: 'play' }, show: ['round', 'money', 'stars', 'patience'],
    stage: { sounds: ['Win', 'Lose', 'Oops'], code: `
when green flag clicked
broadcast [new game]

when I receive [new game]
stop [other scripts in sprite]
broadcast [clean up] and wait
switch backdrop to [Urban]
set [state] to [play]
set [round] to 0
set [money] to 0
set [stars] to 3
repeat until <<(round) = 3> or <(stars) < 1>>
  change [round] by 1
  set [served] to 0
  set [wish] to 0
  set [guests] to ((round) + 1)
  set [number] to 0
  repeat (guests)
    change [number] by 1
    create clone of [Guest]
    wait 0.3 seconds
  end
  set [patience] to 10
  repeat until <<(served) = (guests)> or <(stars) < 1>>
    wait 1 seconds
    change [patience] by -1
    if <(patience) < 1> then
      start sound [Oops]
      change [stars] by -1
      set [wish] to 0
      change [served] by 1
      set [patience] to 10
    end
  end
  wait 1 seconds
  broadcast [clean up] and wait
end
if <(stars) > 0> then
  set [state] to [won]
  switch backdrop to [Party]
  start sound [Win]
else
  set [state] to [closed]
  start sound [Lose]
end` },
    sprites: [
      { name: 'Truck', from: 'Food Truck', x: 135, y: -20, size: 72, costume: 'Food Truck-b', code: `
when green flag clicked
forever
  if <(state) = [won]> then
    say (join [Great day! Money: ] (money))
  end
  if <(state) = [closed]> then
    say [Closed. Too many hungry guests.]
  end
  if <(state) = [play]> then
    say []
  end
end` },
      { name: 'Guest', from: 'Characters 1', x: -300, y: -75, size: 46, visible: false, vars: { place: 0, order: 0, spot: 0 }, code: `
when green flag clicked
hide

when I start as a clone
set [place] to (number)
set [order] to (pick random 1 to 3)
switch costume to (pick random 1 to 13)
go to x: -230 y: -75
show
set [spot] to (place)
repeat until <(spot) < 1>
  set [spot] to ((place) - (served))
  if <(x position) < ((70) - ((spot) * 75))> then
    change x by 5
  end
  if <(spot) = 1> then
    if <(wish) = 0> then
      set [wish] to (order)
      if <(order) = 1> then
        say [A taco, please!]
      end
      if <(order) = 2> then
        say [A donut, please!]
      end
      if <(order) = 3> then
        say [Some milk, please!]
      end
    end
  end
end
say []
repeat 15
  change y by -6
  change [ghost] effect by 7
end
hide

when I receive [clean up]
delete this clone` },
      ...[['Taco', 'Taco', 65, 38, 1, 'taco'], ['Donut', 'Donut', 135, 52, 2, 'donut'], ['Milk', 'Milk', 205, 55, 3, 'milk']].map(([name, from, x, size, n]) => ({
        name, from, x, y: -145, size, sounds: ['Coin', 'Bonk'], code: `
when green flag clicked
go to x: ${x} y: -145

when this sprite clicked
if <(state) = [play]> then
  if <(wish) = ${n}> then
    start sound [Coin]
    set [wish] to 0
    change [served] by 1
    change [money] by 5
    set [patience] to 10
  else
    start sound [Bonk]
    change [patience] by -2
  end
end` })),
      { name: 'Restart', from: 'Home Button', x: -210, y: -150, size: 70, sounds: ['Teleport'], code: `
when this sprite clicked
start sound [Teleport]
broadcast [new game]` }
    ],
    steps: [
      { title: 'Write the reset list', do: 'Before any code, list what changes in a game: 8 variables, the backdrop, the clones and the main loop.' },
      { title: 'One start for all', do: 'The flag and the house only broadcast new game. The Stage receives it, stops its other scripts and cleans up first.', code: 'when I receive [new game]\nstop [other scripts in sprite]\nbroadcast [clean up] and wait\nset [stars] to 3' },
      { title: 'Send in the guests', do: 'The Stage creates clones of the guest, one more in each round. number tells each clone its place in the line.' },
      { title: 'Queue and order', do: 'A clone copies number into its own place. Its spot is place minus served. Spot 1 is the front, and that guest asks for food.', code: 'set [spot] to ((place) - (served))' },
      { title: 'Serve the food', do: 'Each food checks whether it is the wish. Right: money, next guest, full patience. Wrong: 2 patience less.' },
      { title: 'Lose patience', do: 'In the one main loop, take 1 patience each second. At 0 a star is lost and the next guest comes.' },
      { title: 'Test the restart', do: 'Click the house five times, fast. There must be 2 guests, 3 stars, no money, and patience must still fall by 1 a second.' }
    ],
    hints: ['Twice as many guests after a restart? The guest sprite makes its own clones when it hears the message. Let the Stage do it.', 'Patience falls by 2 each second? The old loop still runs. Look for stop other scripts at the top of new game.', 'Use broadcast and wait for clean up. If not, new guests may be deleted together with the old ones.'],
    play: [['wait', 2.6], ['is', 'v("round") === 1 && clones("Guest") === 2 && v("stars") === 3', 'two guests in round 1'], ['is', 'v("wish") >= 1 && v("wish") <= 3', 'front guest asks'], ['shot'], ['set', 'wish', 1], ['click', 'Taco'], ['is', 'v("money") === 5 && v("served") === 1', 'right food pays'], ['wait', 1.5], ['is', 'v("wish") >= 1', 'next guest asks'], ['set', 'wish', 2], ['set', 'patience', 9], ['click', 'Milk'], ['is', 'v("money") === 5 && v("patience") <= 7', 'wrong food costs patience'], ...Array(5).fill(0).flatMap(() => [['click', 'Restart'], ['wait', 0.2]]), ['wait', 1.5], ['is', 'clones("Guest") === 2 && v("money") === 0 && v("stars") === 3 && v("round") === 1', 'five restarts leave the same game'], ['set', 'patience', 10], ['wait', 3], ['is', 'v("patience") === 7', 'the loop still runs once a second'], ['set', 'patience', 1], ['wait', 1.1], ['is', 'v("stars") === 2 && v("served") === 1', 'no patience costs one star'], ['set', 'round', 3], ['set', 'served', 2], ['wait', 2.4], ['is', 'v("state") === "won" && backdrop() === "Party" && clones("Guest") === 0', 'win and all clones are gone'], ['click', 'Restart'], ['wait', 0.9], ['is', 'backdrop() === "Urban" && v("state") === "play" && clones("Guest") === 2', 'restart after winning'], ['set', 'stars', 0], ['wait', 2.5], ['is', 'v("state") === "closed" && s("Truck").saying.includes("Closed")', 'losing works']]
  },
  questions: [
    { l: 1, q: 'Which of these does the green flag delete by itself?', a: ['Clones', 'Variables', 'Costumes', 'Lists'], why: 'All clones are removed when the flag is clicked. Variables keep their values.' },
    { l: 1, q: 'What does a full reset do?', a: ['Puts everything back to the start', 'Only sets the score to 0', 'Deletes the project', 'Makes the game faster'], why: 'Every value and look that changed must return to its start value.' },
    { l: 1, q: 'Which block ends the other scripts of the same sprite?', a: ['stop other scripts in sprite', 'stop all sounds', 'delete this clone', 'wait until'], why: 'The script with this block goes on, and the others in that sprite stop.' },
    { l: 1, q: 'What happens to the original sprite when it runs delete this clone?', a: ['Nothing', 'It is deleted', 'It is hidden', 'It becomes a clone'], why: 'The block works only on clones.' },
    { l: 2, q: 'The sprite was at x 90 when the game ended. The flag is clicked. Where is it?', code: 'when green flag clicked\nset [score] to 0\nset size to 50 %', a: ['At x 90', 'At x 0', 'At a random place', 'Outside the stage'], why: 'No block sets the place, and the flag does not either.' },
    { l: 2, q: 'The game ended with a color effect of 100. What is the color effect right after the flag is clicked?', a: ['0', '100', '50', '200'], why: 'The green flag clears graphic effects.' },
    { l: 2, q: 'After a restart the score grows by 2 each second. What is the most likely reason?', code: 'when I receive [new game]\nforever\n  wait 1 seconds\n  change [score] by 1\nend\n\nwhen this sprite clicked\nforever\n  wait 1 seconds\n  change [score] by 1\nend', a: ['Two copies of the loop are running', 'The wait is too short', 'The variable is too small', 'The sprite has two costumes'], why: 'Two loops that each add 1 look like one loop that adds 2.' },
    { l: 2, q: 'What is x at the end?', code: 'when green flag clicked\nset [x] to 0\nbroadcast [run]\nwait 1 seconds\nset [x] to 0\n\nwhen I receive [run]\nset [x] to 5\nwait 2 seconds\nchange [x] by 3', prove: ['v("x")'], a: ['3', '8', '0', '5'], why: 'The reset sets 0, but the old script still runs and adds 3 later. It should have been stopped.' },
    { l: 2, q: 'Which variable should a restart leave alone?', a: ['The best score', 'The lives', 'The round', 'The time left'], why: 'A best score is meant to last over many games.' },
    { l: 3, q: 'There is 1 sprite and no clones. go is sent three times. How many clones are there?', code: 'when I receive [go]\ncreate clone of [myself]', a: ['7', '3', '4', '8'], why: 'Clones hear go too. There are 2, then 4, then 8 sprites in all, and 7 of them are clones.' },
    { l: 3, q: 'What is best in front of a new game when old guests are still on the stage?', a: ['Send clean up and wait, then create new ones', 'Create new ones, then send clean up', 'Hide the original guest sprite', 'Set the guest variable to 0'], why: 'Clean up must end first, or it deletes the new clones as well.' },
    { l: 3, q: 'What is n after two seconds?', code: 'when green flag clicked\nset [n] to 0\nbroadcast [count]\n\nwhen I receive [count]\nrepeat 3\n  wait 0.2 seconds\n  change [n] by 1\nend\n\nwhen I receive [count]\nrepeat 3\n  wait 0.2 seconds\n  change [n] by 1\nend', prove: ['v("n")'], a: ['6', '3', '2', '9'], why: 'Two receivers run the same loop, so every count happens twice.' },
    { l: 3, q: 'Why does the main loop belong on the Stage in a game with many clones?', a: ['The Stage has no clones to copy the loop', 'The Stage runs faster than sprites', 'Sprites cannot use forever', 'The Stage is reset by the flag'], why: 'A message starts a script once on the Stage, but once more for every clone of a sprite.' },
    { l: 3, q: 'What is text at the end?', code: 'when green flag clicked\nset [text] to []\nbroadcast [a]\nwait 0.5 seconds\nstop [other scripts in sprite]\nset [text] to (join (text) [Z])\n\nwhen I receive [a]\nset [text] to (join (text) [A])\nwait 1 seconds\nset [text] to (join (text) [B])', prove: ['v("text")'], a: ['AZ', 'AZB', 'ABZ', 'Z'], why: 'A is added at once. The script is stopped before it can add B.' }
  ]
}
