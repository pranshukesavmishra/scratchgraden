const card = (name, from, x, line, size, extra = '', costumes) => ({ name, from, x, y: 55, size, vars: { seen: 0 }, ...(costumes ? { costumes } : {}), code: `
when green flag clicked
set [seen] to 0
clear graphic effects
go to x: ${x} y: 55
show${extra}

when this sprite clicked
if <(parts) < 4> then
  start sound [Finger Snap]
  set [note] to [${line}]
  if <(seen) = 0> then
    set [seen] to 1
    change [parts] by 1
    change size by 10
    wait 0.2 seconds
    change size by -10
  end
end`, sounds: ['Finger Snap'] })
const demo = (body) => `

when green flag clicked
wait 0.1 seconds
wait until <(parts) = 4>
wait 1 seconds
${body}`
const withDemo = (c, body) => ({ ...c, code: c.code + demo(body) })
export default {
  id: 'L1S46', title: 'Capstone: plan your game', concept: 'Goal, controls, danger and end: a plan before the code',
  goals: ['I can plan a game with four parts: goal, controls, danger and end.', 'I can choose the smallest version that is already fun.', 'I can build in a good order and test after each part.'],
  hook: 'Before anyone lays a brick, somebody draws the house: door here, stairs there. Moving a line on paper takes a second. Moving a wall takes a week. Your next game deserves a drawing too.',
  explain: [
    "Every game answers four questions. **Goal**: what do I want? **Controls**: how do I move or act? **Danger**: what can stop me? **End**: how do I win or lose? If one answer is missing, players feel lost or bored.",
    "Next, make it small. The **smallest version** has one hero, one goal, one danger and one ending. Levels, pets and shops go on a later list. A tiny game that works beats a giant game that never starts.",
    "Build in the order of the questions and **test after each part**: first move the hero, then reach the goal, then add the danger, then the endings. When something breaks, the mistake is almost always in the part you just added."
  ],
  why: 'Most games that are never finished were too big on day one. A plan of four lines keeps yours alive.',
  blocks: ['when green flag clicked', 'if <> then', 'touching ()?', 'set () to ()', 'forever', 'say ()'],
  examples: [
    { title: 'Part 1: controls', code: 'when green flag clicked\ngo to x: -180 y: 0\nforever\n  if <key [right arrow] pressed?> then\n    change x by 4\n  end\nend', note: 'Nothing to win yet, but it can be tested already.' },
    { title: 'Part 2: a goal', code: 'when green flag clicked\nwait until <touching [Castle] ?>\nsay [I am home!]', note: 'Now the walk has a reason.' },
    { title: 'Part 3: a danger', code: 'when green flag clicked\nforever\n  if <touching [Puddle] ?> then\n    go to x: -180 y: 0\n  end\nend', note: 'The danger sends the hero back, so the goal is not free.' }
  ],
  vocab: ['Plan: the decisions you make before you code.', 'Smallest version: the tiniest game that has a goal, controls, danger and an end.', 'Feature: one part or extra of a game.', 'Playtest: letting somebody play to find out what works.'],
  teach: ['Name three games everybody knows. For each one the class fills in goal, controls, danger and end.', 'Show a wish list with fifteen ideas. Cross out everything that the game can live without, until four lines are left.', 'Each child writes their own four lines and reads them to a partner. The partner asks: how do I lose?', 'Build only the first part and test it. Do not allow decoration before the hero can move.'],
  watch: ['The plan lists sprites, not actions. Ask what the player does and what happens then.', 'The child draws costumes for an hour. Use library sprites first and draw at the end.', 'Four parts are coded before the first test. Stop and test after each part.'],
  ask: ['What are the four parts of a plan? Goal, controls, danger and end.', 'Which part do we build first? The controls, because everything else needs a hero who moves.', 'What do we do with ideas that are not needed yet? Write them on a list for later.'],
  support: 'Offer sentence starters: "You are a ... You want to ... You press ... Watch out for ... You win when ..."',
  stretch: 'Plan the same goal with two different dangers, and write down which would be easier to build and why.',
  homework: 'Write the four lines for your own game on a sheet of paper. Ask someone at home to guess the game from the lines.',
  easy: {
    title: 'Plan Board', story: 'Four cards hang on the board, one for each part of a plan. Read all four, and the cards come to life as a tiny game.', how: 'Click the star, the arrow, the lightning and the stop sign. Then use the right arrow key to walk to the star.',
    backdrops: ['Chalkboard'], vars: { parts: 0, note: '' }, show: ['parts'],
    sprites: [
      withDemo(card('Goal', 'Star', -100, 'Goal: what does the player want?', 110), 'glide 1 secs to x: 190 y: -100'),
      withDemo(card('Controls', 'Arrow1', -35, 'Controls: which keys do what?', 90, '', ['arrow1-a']), 'glide 1 secs to x: 0 y: 120'),
      withDemo(card('Danger', 'Lightning', 35, 'Danger: what can stop you?', 40), 'repeat until <(parts) = 5>\n  glide 1 secs to x: 40 y: 60\n  glide 1 secs to x: 40 y: -110\nend\nhide'),
      withDemo(card('End', 'Stop', 100, 'End: how do you win or lose?', 100), 'hide'),
      { name: 'Planner', from: 'Beetle', x: -185, y: -100, size: 75, sounds: ['Win'], code: `
when green flag clicked
set [parts] to 0
set [note] to [Click the four cards to make a plan.]
go to x: -185 y: -100
repeat until <(parts) = 4>
  say (note)
end
wait 2 seconds
say [Now play it! Walk to the star.]
repeat until <touching [Goal] ?>
  if <key [right arrow] pressed?> then
    change x by 5
  end
  if <touching [Danger] ?> then
    go to x: -185 y: -100
  end
end
set [parts] to 5
start sound [Win]
say [Four parts, one game!]` }
    ],
    steps: [
      { title: 'The first card', do: 'When the star is clicked, put its question into the variable note. The beetle reads note aloud.', code: 'set [note] to [Goal: what does the player want?]' },
      { title: 'Count each card once', do: 'Give the card its own variable seen. Only the first click adds 1 to parts.', code: 'if <(seen) = 0> then\n  set [seen] to 1\n  change [parts] by 1\nend' },
      { title: 'Four cards', do: 'Copy the script to the arrow, the lightning and the stop sign, and write their questions.' },
      { title: 'Cards become the game', do: 'All cards wait until parts is 4. Then the star flies to the finish and the lightning starts its patrol.' },
      { title: 'Play the plan', do: 'The beetle walks with the right arrow, goes back when the lightning touches it, and wins at the star.' }
    ],
    play: [['is', 'v("parts") === 0 && s("Planner").saying.includes("Click")', 'starts'], ['click', 'Goal'], ['wait', 0.3], ['is', 'v("parts") === 1 && s("Planner").saying.includes("Goal")', 'a card is read'], ['shot'], ['click', 'Goal'], ['wait', 0.3], ['is', 'v("parts") === 1', 'a card counts once'], ['click', 'Controls'], ['click', 'Danger'], ['click', 'End'], ['wait', 2.4], ['is', 'v("parts") === 4 && s("Goal").x > 150 && !s("End").visible', 'the demo is ready'], ['key', 'right arrow', 0.5], ['is', 's("Planner").x > -150', 'the beetle walks'], ['put', 'Planner', 40, -100], ['wait', 2], ['is', 's("Planner").x === -185', 'danger sends it back'], ['put', 'Planner', 190, -100], ['wait', 0.2], ['is', 's("Planner").saying.includes("one game")', 'win'], ['flag'], ['is', 'v("parts") === 0 && s("End").visible', 'plays again'], ['wait', 1.5], ['is', 's("Goal").x === -100', 'cards are back']]
  },
  tough: {
    title: 'Jungle Escape', story: 'The river boat leaves today, and Monkey wants to be on it. The captain asks for three bunches of bananas, and Monkey can carry only one at a time.', how: 'Arrow keys move Monkey. Pick up bananas on the right and bring them to the boat. A bat or snake makes you drop them and costs a life.',
    backdrops: ['Jungle', 'Beach Malibu', 'Woods'], vars: { loaded: 0, lives: 3, holding: 0, state: 'playing' }, show: ['loaded', 'lives'],
    sprites: [
      { name: 'Boat', from: 'Sailboat', x: -185, y: -105, size: 45, code: `
when green flag clicked
go to x: -185 y: -105
show
wait 0.1 seconds
wait until <not <(state) = [playing]>>
if <(state) = [won]> then
  glide 3 secs to x: 100 y: -60
else
  hide
end` },
      { name: 'Snake', from: 'Snake', x: 90, y: -95, size: 32, rot: 'left-right', code: `
when green flag clicked
show
go to x: 150 y: -100
repeat until <not <(state) = [playing]>>
  point in direction -90
  glide 2 secs to x: -60 y: -100
  point in direction 90
  glide 2 secs to x: 150 y: -100
end
hide` },
      { name: 'Bat', from: 'Bat', x: 20, y: 60, size: 45, costumes: ['bat-a', 'bat-b'], code: `
when green flag clicked
show
go to x: 20 y: 130
wait 0.1 seconds
repeat until <not <(state) = [playing]>>
  glide 1.2 secs to x: 20 y: -20
  next costume
  glide 1.2 secs to x: 20 y: 130
  next costume
end
hide` },
      { name: 'Bananas', from: 'Bananas', x: 185, y: 40, size: 55, sounds: ['Collect', 'Bite'], code: `
when green flag clicked
set [loaded] to 0
set [holding] to 0
show
wait 0.1 seconds
repeat until <not <(state) = [playing]>>
  go to x: 185 y: (pick random -120 to 110)
  wait until <touching [Monkey] ?>
  start sound [Bite]
  set [holding] to 1
  repeat until <(holding) = 0>
    go to [Monkey]
    if <touching [Boat] ?> then
      start sound [Collect]
      change [loaded] by 1
      set [holding] to 0
    end
  end
  if <(loaded) = 3> then
    set [state] to [won]
  end
end
hide` },
      { name: 'Monkey', from: 'Monkey', x: -120, y: -20, size: 38, costumes: ['monkey-a', 'monkey-b'], sounds: ['Oops', 'Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Jungle]
set [state] to [playing]
set [lives] to 3
say []
show
go to x: -120 y: -20
repeat until <not <(state) = [playing]>>
  if <key [right arrow] pressed?> then
    change x by 5
  end
  if <key [left arrow] pressed?> then
    change x by -5
  end
  if <key [up arrow] pressed?> then
    change y by 5
  end
  if <key [down arrow] pressed?> then
    change y by -5
  end
end
if <(state) = [won]> then
  switch backdrop to [Beach Malibu]
  start sound [Win]
  go to x: 0 y: 60
  say [We made it! Bananas for everyone.]
else
  switch backdrop to [Woods]
  start sound [Lose]
  go to x: 0 y: -60
  say [It got dark. Let us try again.]
end
wait 4 seconds
stop [all]

when green flag clicked
wait 0.1 seconds
repeat until <not <(state) = [playing]>>
  if <touching [Snake] ?> then
    set [holding] to 2
  end
  if <touching [Bat] ?> then
    set [holding] to 2
  end
  if <(holding) = 2> then
    set [holding] to 0
    start sound [Oops]
    change [lives] by -1
    go to x: -120 y: -20
  end
  if <(lives) = 0> then
    set [state] to [lost]
  end
end` }
    ],
    steps: [
      { title: 'Write the four lines', do: 'Goal: load 3 bunches. Controls: arrow keys. Danger: a bat and a snake. End: all loaded, or no lives left. Keep these lines next to you.' },
      { title: 'Controls first', do: 'Move the monkey with the arrow keys while state is playing. Test it before you go on.' },
      { title: 'The goal', do: 'The bananas wait for the monkey, then stick to it until they reach the boat. Then they count and a new bunch appears.', code: 'repeat until <(holding) = 0>\n  go to [Monkey]\nend' },
      { title: 'The danger', do: 'Send the snake left and right and the bat up and down. Leave gaps where a careful player can pass.' },
      { title: 'One hit, one life', do: 'After a hit the monkey drops the bananas by setting holding to 0, loses one life and goes back to its start.' },
      { title: 'Two endings', do: 'The last bunch sets state to won, and the last life sets it to lost. The monkey shows the matching scene.' },
      { title: 'Playtest', do: 'Let someone else play. Write down the first place where they are stuck or bored, and change that only.' }
    ],
    hints: ['holding is 1 when bananas are carried and 0 when they are not. A hit only has to set it to 0; the bananas notice it themselves.', 'The start place of the monkey must be out of reach of both animals, or one hit turns into three.', 'Only the monkey changes the backdrop. Everyone else just waits until state is not playing.'],
    play: [['is', 'v("state") === "playing" && v("lives") === 3 && v("loaded") === 0', 'starts'], ['key', 'up arrow', 0.3], ['is', 's("Monkey").y > 10', 'controls'], ['wait', 1], ['shot'], ['set', 'lives', 3], ['put', 'Bananas', 185, 100], ['put', 'Monkey', 185, 100], ['wait', 0.2], ['is', 'v("holding") === 1 && v("loaded") === 0', 'picks up'], ['put', 'Monkey', -180, -80], ['wait', 0.2], ['is', 'v("loaded") === 1 && v("holding") === 0', 'delivers one'], ['wait', 0.2], ['is', 's("Bananas").x === 185 && v("loaded") === 1', 'counts once and a new bunch waits'], ['put', 'Bananas', 185, 100], ['put', 'Monkey', 185, 100], ['wait', 0.2], ['put', 'Monkey', 20, 70], ['wait', 2.5], ['is', 'v("lives") === 2 && v("holding") === 0 && s("Monkey").x === -120', 'a hit costs one life and drops the bananas'], ['set', 'loaded', 2], ['put', 'Bananas', 185, 100], ['put', 'Monkey', 185, 100], ['wait', 0.2], ['put', 'Monkey', -180, -80], ['wait', 0.3], ['is', 'v("state") === "won" && backdrop() === "Beach Malibu"', 'three bunches win'], ['wait', 5], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("state") === "playing" && backdrop() === "Jungle" && v("loaded") === 0 && s("Snake").visible', 'plays again'], ['set', 'lives', 1], ['put', 'Monkey', 20, 70], ['wait', 2.6], ['is', 'v("state") === "lost" && backdrop() === "Woods"', 'losing works']]
  },
  questions: [
    { l: 1, q: 'Which four parts belong in a game plan?', a: ['Goal, controls, danger, end', 'Title, colors, music, name', 'Sprites, costumes, sounds, size', 'Start, pause, save, load'], why: 'These four tell the player what to want, do, avoid and reach.' },
    { l: 1, q: 'What does the goal of a game tell you?', a: ['What the player wants to do', 'Which keys the player uses', 'How many sprites are needed', 'Who wrote the first script'], why: 'The goal is the reason to play.' },
    { l: 1, q: 'Which part is best to build first?', a: ['A hero that moves', 'A list of high scores', 'The tenth level', 'A long title song'], why: 'Everything else needs a hero to test with.' },
    { l: 1, q: 'When should you test your game?', a: ['After each new part', 'Once, on the last day', 'Only when it is broken', 'Before you write any code'], why: 'Small steps make mistakes easy to find.' },
    { l: 2, q: 'Which part of the plan does this script build?', code: 'forever\n  if <key [up arrow] pressed?> then\n    change y by 4\n  end\nend', a: ['Controls', 'Goal', 'Danger', 'End'], why: 'It turns a key press into a movement.' },
    { l: 2, q: 'Which part of the plan is this?', code: 'wait until <(shells) = 8>\nsay [You filled the bucket!]\nstop [all]', a: ['The end', 'The danger', 'The controls', 'The title'], why: 'It says when the game is won and stops it.' },
    { l: 2, q: 'This is the whole code of a game. Players say it is boring because they always win. What is missing?', code: 'forever\n  if <key [right arrow] pressed?> then\n    change x by 5\n  end\n  if <touching [Trophy] ?> then\n    say [You win!]\n  end\nend', a: ['A danger', 'A longer name', 'A second hero', 'A louder sound'], why: 'Without a danger there is nothing to overcome.' },
    { l: 2, q: 'Which idea belongs on the "later" list of a first version?', a: ['A shop with 20 hats', 'A way to win', 'Keys to move the hero', 'Something to avoid'], why: 'Hats are nice, but the game works without them.' },
    { l: 2, q: 'The hero touches the thorns at x 60. Where is it a moment later?', code: 'forever\n  if <touching [Thorns] ?> then\n    go to x: -200 y: 0\n  end\nend', a: ['At x -200', 'Still at x 60', 'At x 0', 'At x 200'], why: 'The danger sends the hero back to its start.' },
    { l: 3, q: 'You added a danger and now the hero does not move. Where do you look first?', a: ['In the danger code you just added', 'In the title of the project', 'In the costume list of the hero', 'In the sounds of the stage'], why: 'It worked before the last change, so the last change is the first suspect.' },
    { l: 3, q: 'You have one hour. Which plan is most likely to be finished?', a: ['One hero, one goal, one danger, one ending', 'Ten levels with three bosses in each one', 'An open world with cars, pets and houses', 'A game for two that also works on phones'], why: 'The smallest version comes first, and everything else can be added later.' },
    { l: 3, q: 'What is steps after the whole plan has run?', code: 'set [steps] to 0\nset [danger] to 2\nrepeat 6\n  change [steps] by 1\n  if <(steps) = 3> then\n    if <(danger) > 0> then\n      set [steps] to 0\n      change [danger] by -1\n    end\n  end\nend', prove: ['v("steps")'], a: ['0', '3', '6', '1'], why: 'The hero is sent back after 3 steps, two times, so after 6 runs it stands at 0.' },
    { l: 3, q: 'A plan says: "You are a cook. There is a kitchen, a pan and an oven." What is the best question to ask?', a: ['What does the player do, and how does it end?', 'Which color does the kitchen floor have?', 'How many pans are there in the library?', 'Should the oven stand left or right?'], why: 'The plan lists things. A game needs actions and an ending.' },
    { l: 3, q: 'What does the player see when lives reach 0 and gems is 5?', code: 'if <(gems) = 5> then\n  say [Win]\nelse\n  if <(lives) = 0> then\n    say [Lose]\n  end\nend', a: ['Win', 'Lose', 'Both words', 'Nothing'], why: 'The gems are tested first, and else runs only when that test is false.' }
  ]
}
