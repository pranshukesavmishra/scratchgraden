const coin = (n, x, y) => ({ name: 'Coin ' + n, from: 'Ball', x, y, size: 60, costumes: ['ball-a'], sounds: ['Coin'], code: `
when green flag clicked
go to x: ${x} y: ${y}
show
wait 0.1 seconds
wait until <touching [Fox] ?>
start sound [Coin]
change [coins] by 1
hide` })
const part = (name, from, x, y, size, costumes) => ({ name, from, x, y, size, ...(costumes ? { costumes } : {}), sounds: ['Connect'], code: `
when green flag clicked
go to x: ${x} y: ${y}
show
wait 0.1 seconds
wait until <<touching [Dot] ?> and <(state) = [working]>>
start sound [Connect]
repeat until <touching [Rocket] ?>
  go to [Dot]
  change y by 25
end
change [parts] by 1
hide` })
export default {
  id: 'L2S4', title: 'Two conditions to win', concept: 'A win that needs several things at once, in any order',
  goals: ['I can make a win depend on several conditions at once.', 'I can let the player do the tasks in any order.', 'I can show a checklist that says what is still missing.'],
  hook: 'A pilot never just pushes the button. Doors closed? Fuel full? Runway free? Only if every answer is yes does the plane go, and nobody cares which one was checked first.',
  explain: [
    "One condition makes a simple goal. Two or three make a **checklist**. Give each task its own variable, and let the exit ask for all of them with **and**. Since every task has its own variable, the player can do them in any order.",
    "Some conditions stay true once they are done, such as a key you have found. Others can **change back**: fuel can run low and weather can turn. That is why the final test must run at the very moment of the launch, not earlier.",
    "Players need to know why nothing happens. When the test fails, say **what is missing**. You can build one sentence step by step: start with an empty text and join a word for each thing that is not ready."
  ],
  why: 'Boss doors, crafting recipes and rocket launches all work this way: everything ready, all at once.',
  blocks: ['<> and <>', 'wait until <>', 'not <>', 'join () ()', 'set () to ()', 'if <> then else'],
  examples: [
    { title: 'Any order', code: 'when green flag clicked\nset [soup] to 0\nset [bread] to 0\nwait until <<(soup) = 1> and <(bread) = 1>>\nsay [Dinner is served!]', note: 'Soup first or bread first: the waiting block does not care.' },
    { title: 'What is missing', code: 'set [text] to []\nif <not <(tent) = 1>> then\n  set [text] to (join (text) [tent ])\nend\nif <not <(food) = 1>> then\n  set [text] to (join (text) [food ])\nend\nsay (join [Still missing: ] (text))', note: 'Each if adds its own word, so the sentence fits every case.' },
    { title: 'Check at the moment of truth', code: 'when [space] key pressed\nif <<(battery) > 49> and <not <(wind) > 6>>> then\n  say [Drone in the air]\nelse\n  say [Not safe yet]\nend', note: 'Battery and wind can change, so the test runs at the key press.' }
  ],
  vocab: ['Checklist: all the things that must be true before something may happen.', 'Flag variable: a variable that is 0 or 1 and remembers if something is done.', 'Any order: the tasks do not have to follow each other.'],
  teach: ['Pack a pretend suitcase. Three children hold a card each, and the case closes only when all three cards are in. Try different orders.', 'Build two waits in a row, first key, then coin. Do the coin first and see what happens. Then replace them with one and.', 'Discuss which things can change back: a found key, a full tank, the weather.', 'Build the "what is missing" sentence together, one if at a time.'],
  watch: ['Two waits in a row force an order. One wait with and does not.', 'A thing is counted twice and stands in for another one: two coins open a door that needs a coin and a key. Use separate variables.', 'The weather was checked at the start only. Test at the moment of the launch.'],
  ask: ['Why does each task get its own variable? So we know exactly which one is done.', 'Which condition can become false again? Fuel or weather, for example.', 'What should a locked door do when you touch it? Tell you what is missing.'],
  support: 'Draw the checklist with empty boxes. The child ticks a box each time a variable becomes 1, and reads out the and test at the end.',
  stretch: 'Add a fourth condition that must be false: the rocket may not launch while the dog is standing in front of the engines.',
  homework: 'Write the checklist for leaving home in the morning. Which items can become undone again?',
  easy: {
    title: 'Key and Coin Door', story: 'Fox has found a new home. The door opens for anyone who has the key and all three coins for the first rent.', how: 'Arrow keys move Fox. Find the key and 3 coins in any order, then go to the door.',
    backdrops: ['Forest'], vars: { coins: 0, key: 0, text: '' }, show: ['coins', 'key'],
    sprites: [
      { name: 'Door', from: 'Home Button', x: 185, y: 20, size: 60, sounds: ['Door Closing', 'Win'], code: `
when green flag clicked
say []
clear graphic effects
wait 0.1 seconds
repeat until <<<(key) = 1> and <(coins) = 3>> and <touching [Fox] ?>>
  if <touching [Fox] ?> then
    set [text] to [Missing:]
    if <not <(key) = 1>> then
      set [text] to (join (text) [ key])
    end
    if <(coins) < 3> then
      set [text] to (join (text) (join [ coins: ] ((3) - (coins))))
    end
    say (text)
  else
    say []
  end
end
start sound [Win]
set [brightness] effect to 30
say [Welcome home, Fox!]` },
      { name: 'Key', from: 'Key', x: -20, y: 90, size: 80, sounds: ['Collect'], code: `
when green flag clicked
go to x: -20 y: 90
show
wait 0.1 seconds
wait until <touching [Fox] ?>
start sound [Collect]
set [key] to 1
hide` },
      coin(1, -170, 50), coin(2, 60, -20), coin(3, 170, -130),
      { name: 'Fox', from: 'Fox', x: -150, y: -110, size: 55, rot: 'left-right', costumes: ['fox-a', 'fox-b'], code: `
when green flag clicked
set [coins] to 0
set [key] to 0
go to x: -150 y: -110
forever
  if <key [right arrow] pressed?> then
    point in direction 90
    move 6 steps
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 6 steps
  end
  if <key [up arrow] pressed?> then
    change y by 6
  end
  if <key [down arrow] pressed?> then
    change y by -6
  end
end` }
    ],
    steps: [
      { title: 'Move Fox', do: 'Arrow keys in a forever loop. On the flag, set coins and key to 0.' },
      { title: 'Things to find', do: 'Each coin waits for Fox, adds 1 to coins and hides. The key sets key to 1.' },
      { title: 'The door test', do: 'The door repeats until three things are true at once: the key, 3 coins, and Fox standing at the door.', code: 'repeat until <<<(key) = 1> and <(coins) = 3>> and <touching [Fox] ?>>\nend' },
      { title: 'Tell what is missing', do: 'Inside the loop, if Fox is at the door, build a text from the things that are not there yet.', code: 'if <not <(key) = 1>> then\n  set [text] to (join (text) [ key])\nend' },
      { title: 'Try every order', do: 'Test key first, coins first, and the door too early.' }
    ],
    play: [['is', 'v("coins") === 0 && v("key") === 0', 'starts'], ['key', 'right arrow', 0.3], ['is', 's("Fox").x > -130', 'moves'], ['put', 'Fox', 60, -20], ['wait', 0.1], ['is', 'v("coins") === 1 && !s("Coin 2").visible', 'a coin counts once'], ['put', 'Fox', 185, 20], ['wait', 0.1], ['is', 's("Door").saying === "Missing: key coins: 2"', 'says what is missing'], ['put', 'Fox', -80, -70], ['wait', 0.1], ['shot'], ['put', 'Fox', -170, 50], ['wait', 0.1], ['put', 'Fox', 170, -130], ['wait', 0.1], ['put', 'Fox', 185, 20], ['wait', 0.1], ['is', 'v("coins") === 3 && s("Door").saying === "Missing: key"', 'coins alone do not open it'], ['put', 'Fox', -20, 90], ['wait', 0.1], ['is', 'v("key") === 1 && s("Door").saying === ""', 'not before Fox is there'], ['put', 'Fox', 185, 20], ['wait', 0.1], ['is', 's("Door").saying.includes("Welcome")', 'opens'], ['flag'], ['is', 'v("coins") === 0 && v("key") === 0 && s("Key").visible', 'resets']]
  },
  tough: {
    title: 'Rocket Repair', story: 'Dot, the space dog, crashed on a purple planet. The rocket needs three parts and a full tank, and it may take off only when the sky is calm. The air lasts for 70 seconds.', how: 'Arrow keys move Dot. Carry parts to the rocket, stand at the barrel to pump fuel, and press space to launch. A false launch burns 30 fuel.',
    backdrops: ['Space City 2', 'Stars'], vars: { parts: 0, fuel: 0, storm: 0, air: 70, state: 'working', text: '' }, show: ['parts', 'fuel', 'air'],
    stage: { code: `
when green flag clicked
switch backdrop to [Space City 2]
set [air] to 70
wait 0.1 seconds
repeat until <<(air) < 1> or <not <(state) = [working]>>>
  wait 1 seconds
  if <(state) = [working]> then
    change [air] by -1
  end
end
if <(state) = [working]> then
  set [state] to [lost]
end` },
    sprites: [
      { name: 'Storm Cloud', from: 'Cloud', x: -20, y: 125, size: 110, sounds: ['Boom Cloud'], code: `
when green flag clicked
set [storm] to 0
clear graphic effects
show
wait 0.1 seconds
repeat until <not <(state) = [working]>>
  set [storm] to 0
  set [brightness] effect to 0
  say []
  wait (pick random 3 to 6) seconds
  set [storm] to 1
  set [brightness] effect to -65
  start sound [Boom Cloud]
  say [Storm!]
  wait (pick random 3 to 5) seconds
end
hide` },
      { name: 'Rocket', from: 'Rocketship', x: 170, y: -20, size: 75, costumes: ['rocketship-e', 'rocketship-a'], sounds: ['Low Whoosh', 'Oops'], code: `
when green flag clicked
go to x: 170 y: -20
switch costume to [rocketship-e]
show
wait 0.1 seconds
wait until <not <(state) = [working]>>
if <(state) = [won]> then
  switch costume to [rocketship-a]
  start sound [Low Whoosh]
  glide 2 secs to x: 170 y: 190
  switch backdrop to [Stars]
  glide 1.5 secs to x: 0 y: 10
end

when [space] key pressed
if <(state) = [working]> then
  if <<<(parts) = 3> and <(fuel) > 99>> and <not <(storm) = 1>>> then
    set [state] to [won]
  else
    start sound [Oops]
    change [fuel] by -30
    if <(fuel) < 0> then
      set [fuel] to 0
    end
    set [text] to [Not ready:]
    if <(parts) < 3> then
      set [text] to (join (text) [ parts])
    end
    if <(fuel) < 70> then
      set [text] to (join (text) [ fuel])
    end
    if <(storm) = 1> then
      set [text] to (join (text) [ storm])
    end
    say (text) for 1 seconds
  end
end` },
      { name: 'Barrel', from: 'Drum', x: -195, y: -120, size: 65, costumes: ['drum-a'], sounds: ['Glug'], code: `
when green flag clicked
set [fuel] to 0
show
wait 0.1 seconds
repeat until <not <(state) = [working]>>
  if <<touching [Dot] ?> and <(fuel) < 100>> then
    change [fuel] by 5
    start sound [Glug]
    say (join (fuel) [ %])
    wait 0.3 seconds
  else
    say []
  end
end
say []
hide` },
      part('Radio', 'Radio', -110, 60, 55, ['Radio-a']), part('Battery', 'Lightning', 60, 60, 35), part('Computer', 'Laptop', 40, -130, 50),
      { name: 'Dot', from: 'Dot', x: -100, y: -80, size: 55, rot: 'left-right', costumes: ['dot-a', 'dot-b'], sounds: ['Win', 'Lose'], code: `
when green flag clicked
set [parts] to 0
set [state] to [working]
go to x: -100 y: -80
show
say []
repeat until <not <(state) = [working]>>
  if <key [right arrow] pressed?> then
    point in direction 90
    move 5 steps
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 5 steps
  end
  if <<key [up arrow] pressed?> and <(y position) < 70>> then
    change y by 5
  end
  if <key [down arrow] pressed?> then
    change y by -5
  end
end
if <(state) = [won]> then
  hide
  start sound [Win]
else
  start sound [Lose]
  say [The air is gone. Reset the suit and try again.]
end` }
    ],
    steps: [
      { title: 'Dot walks', do: 'Move Dot with the arrow keys while state is working. Keep Dot below the clouds with an and test.' },
      { title: 'Three parts', do: 'Each part waits for Dot, then follows Dot until it touches the rocket. Then it counts and hides.', code: 'repeat until <touching [Rocket] ?>\n  go to [Dot]\nend' },
      { title: 'Fuel', do: 'The barrel pumps 5 more every 0.3 seconds while Dot is there and the tank is not full.' },
      { title: 'Weather', do: 'The cloud switches storm between 0 and 1 after random times and shows it clearly.' },
      { title: 'The launch test', do: 'When space is pressed, ask all three questions at once. If the answer is no, burn 30 fuel and list what is missing.', code: 'if <<<(parts) = 3> and <(fuel) > 99>> and <not <(storm) = 1>>> then\nend' },
      { title: 'Endings', do: 'A good launch flies to the stars. If the air runs out first, the game is lost.' }
    ],
    hints: ['Test the launch rule with fixed numbers first: set parts to 3 and fuel to 100, then wait for calm weather.', 'A part may be picked up at any time, so never use two waits in a row for two different tasks.', 'Fuel can drop below 0 after a false launch. Set it back to 0 if that happens.'],
    play: [['is', 'v("parts") === 0 && v("fuel") === 0 && v("state") === "working"', 'starts'], ['wait', 0.5], ['put', 'Dot', -60, -60], ['wait', 0.1], ['shot'], ['key', 'space'], ['is', 'v("state") === "working" && s("Rocket").saying.includes("parts fuel")', 'an early launch fails and says why'], ['put', 'Dot', -195, -110], ['wait', 1], ['is', 'v("fuel") >= 10 && v("fuel") <= 25', 'pumps'], ['set', 'fuel', 100], ['put', 'Dot', 40, -130], ['wait', 0.1], ['is', 'v("parts") === 0', 'a part must be carried'], ['put', 'Dot', 160, -60], ['wait', 0.1], ['is', 'v("parts") === 1 && !s("Computer").visible', 'part one'], ['put', 'Dot', 60, 60], ['wait', 0.1], ['put', 'Dot', 160, -60], ['wait', 0.1], ['put', 'Dot', -110, 60], ['wait', 0.1], ['put', 'Dot', 160, -60], ['wait', 0.1], ['is', 'v("parts") === 3', 'all parts'], ['set', 'storm', 1], ['key', 'space'], ['is', 'v("state") === "working" && v("fuel") === 70 && s("Rocket").saying.includes("storm")', 'no launch in a storm'], ['wait', 1.1], ['set', 'fuel', 100], ['set', 'storm', 0], ['key', 'space'], ['is', 'v("state") === "won"', 'everything ready: lift off'], ['wait', 4], ['is', 'backdrop() === "Stars" && !s("Dot").visible', 'reaches the stars'], ['flag'], ['is', 'v("parts") === 0 && v("fuel") === 0 && v("state") === "working" && s("Radio").visible && backdrop() === "Space City 2"', 'resets'], ['set', 'air', 1], ['wait', 1.3], ['is', 'v("state") === "lost" && s("Dot").saying.includes("air")', 'no air, no launch']]
  },
  questions: [
    { l: 1, q: 'Which block joins two conditions that must both be true?', a: ['and', 'or', 'not', 'join'], why: 'and is true only if both sides are true.' },
    { l: 1, q: 'What does a flag variable usually hold?', a: ['0 or 1', 'A long sentence', 'A picture', 'Any random number'], why: 'It remembers one yes or no: done or not done.' },
    { l: 1, q: 'A game needs a map and a lamp in any order. How many variables are best?', a: ['Two, one for each thing', 'One that counts to two', 'None, waiting is enough', 'Three, with one for luck'], why: 'With one for each you always know which is missing.' },
    { l: 1, q: 'What should a locked gate do when the player arrives too early?', a: ['Say what is missing', 'Do nothing at all', 'End the whole game', 'Take away the key'], why: 'Without a hint the player thinks that the game is broken.' },
    { l: 2, q: 'The player finds the shell first and then the pearl. What happens?', code: 'set [pearl] to 0\nset [shell] to 0\nwait until <(pearl) = 1>\nwait until <(shell) = 1>\nsay [Open!]', a: ['It opens, because shell is still 1', 'It never opens in this order', 'It opens before the pearl', 'It opens and closes again'], why: 'The variable remembers the shell, so the second wait is over at once.' },
    { l: 2, q: 'Is the cake baked?', code: 'set [flour] to 1\nset [eggs] to 2\nset [oven] to 150\nset [cake] to [no]\nif <<<(flour) = 1> and <(eggs) > 1>> and <(oven) > 170>> then\n  set [cake] to [yes]\nend', prove: ['v("cake")'], a: ['no', 'yes', '1', '150'], why: 'Flour and eggs are fine, but the oven has only 150.' },
    { l: 2, q: 'What does text hold?', code: 'set [rope] to 0\nset [boat] to 1\nset [paddle] to 0\nset [text] to [Need]\nif <(rope) = 0> then\n  set [text] to (join (text) [ rope])\nend\nif <(boat) = 0> then\n  set [text] to (join (text) [ boat])\nend\nif <(paddle) = 0> then\n  set [text] to (join (text) [ paddle])\nend', prove: ['v("text")'], a: ['Need rope paddle', 'Need rope', 'Need boat', 'Need rope boat paddle'], why: 'Only the things with 0 add their word.' },
    { l: 2, q: 'Which of these conditions can become false again during a game?', a: ['The tank is full', 'The letter was read', 'The key was found', 'The statue was visited'], why: 'Fuel is used up. The others stay done once they are done.' },
    { l: 2, q: 'The player touches the exit with a full bag, but the guard is awake. What happens?', code: 'forever\n  if <<touching [Exit] ?> and <<(bag) = 5> and <not <(guard) = [awake]>>>> then\n    say [Escaped!]\n  end\nend', a: ['Nothing yet', 'The player escapes', 'The bag is emptied', 'The guard falls asleep'], why: 'not awake is false, so the whole and is false.' },
    { l: 3, q: 'A door needs a red gem and a blue gem. A player opens it with two red ones. Why?', code: 'when green flag clicked\nset [gems] to 0\nwait until <(gems) = 2>\nsay [Open!]', a: ['One counter cannot tell the gems apart', 'The door must wait for three gems', 'The gems must be the same color', 'The counter starts at the wrong value'], why: 'Use red and blue as separate variables and join them with and.' },
    { l: 3, q: 'What is launches at the end?', code: 'set [launches] to 0\nset [fuel] to 0\nset [i] to 0\nrepeat 12\n  change [i] by 1\n  change [fuel] by 10\n  if <<(fuel) > 39> and <((i) mod 2) = 0>> then\n    change [launches] by 1\n    set [fuel] to 0\n  end\nend', prove: ['v("launches")'], a: ['3', '2', '6', '1'], why: 'Fuel reaches 40 at i 4, 8 and 12, and all of them are even.' },
    { l: 3, q: 'The weather is good at the flag, but the balloon starts in a storm. Which change is right?', code: 'when green flag clicked\nwait until <(storm) = 0>\nwait until <(passengers) = 4>\nsay [Up we go!]', a: ['Join both tests with and in one wait', 'Swap the order of the two waits', 'Add a third wait for the storm at the top', 'Wait for 5 passengers and not for 4'], why: 'The storm was checked long before the last passenger came. One wait checks both at the same moment.' },
    { l: 3, q: 'A level needs 3 stars and more than 0 lives. The last star costs the last life. Which rule should win?', a: ['The one the designer chose and tested', 'Always the script that was built first', 'Always the sprite with the lower layer', 'None, Scratch stops with an error'], why: 'Both things happen together, so the maker must decide and write the test for that case.' },
    { l: 3, q: 'Three tasks can be done in any order. In how many different orders can a player do them?', code: 'set [orders] to 1\nset [n] to 1\nrepeat 3\n  set [orders] to ((orders) * (n))\n  change [n] by 1\nend', prove: ['v("orders")'], a: ['6', '3', '9', '8'], why: '3 choices for the first, 2 for the second and 1 for the last: 3 * 2 * 1. A tester should try several of them.' }
  ]
}
