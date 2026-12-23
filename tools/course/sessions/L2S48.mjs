export default {
  id: 'L2S48', title: 'Capstone: features', concept: 'Adding power-ups and a shop without breaking the core',
  goals: ['I can add a power-up that ends by itself after some seconds.', 'I can build a shop that checks the price before it sells.', 'I can add one feature at a time and test the old ones again.'],
  hook: 'You add one tiny thing to a game that works. Now the hero runs through walls, the music plays twice and the score is a banana. What happened? Every new feature touches old ones.',
  explain: [
    "A **feature** is something you add on top of the core. Before you start, save a copy of the project that works. If the feature goes wrong, you can go back.",
    "A **power-up** is best stored as a number of **seconds left**. Taking it sets the number to 5. One script counts it down. Everybody else only asks: is it above 0? When it reaches 0 the effect is over, and no reset can be forgotten.",
    "Never write \"change speed by 5\" and later \"change speed by -5\". Two power-ups at once, or a game over in the middle, leave the speed wrong for ever. **Work the speed out** each time from the base speed and the power-ups that are on.",
    "A **shop** is one rule: if coins are at least the price, take the price and give the item. Test the edges: exactly enough coins, one too few, and the same item bought twice."
  ],
  why: 'Big games get new features every month. The teams test all old features after each one, because the breaks appear where nobody looked.',
  blocks: ['if <> then else', 'change () by ()', 'wait () seconds', 'create clone of ()', 'pick random () to ()', 'broadcast ()', 'not <>'],
  examples: [
    { title: 'Seconds left', code: 'when green flag clicked\nset [magnet] to 0\nforever\n  wait 1 seconds\n  if <(magnet) > 0> then\n    change [magnet] by -1\n  end\nend', note: 'One script counts down. It never goes below 0.' },
    { title: 'Work it out every time', code: 'set [speed] to (base)\nif <(boost) > 0> then\n  change [speed] by 4\nend\nif <(slow) > 0> then\n  change [speed] by -2\nend', note: 'When a power-up ends, the speed is right again by itself.' },
    { title: 'A fair shop', code: 'define buy (price)\nif <(coins) < (price)> then\n  say [Not enough coins] for 1 seconds\nelse\n  change [coins] by ((0) - (price))\n  change [hearts] by 1\nend', note: 'With exactly the price in your pocket you may buy.' }
  ],
  vocab: ['Feature: something added on top of the core game.', 'Power-up: a help that lasts for a short time.', 'Stacking: two effects that are on at the same time.', 'Regression: an old thing that breaks because of a new one.', 'Backup: a copy that you can go back to.'],
  teach: ['Give a child a paper that says "fast, 5 seconds" while they walk. Count aloud. At 0 they walk normally. That is a power-up.', 'Show the change by 5 and change by -5 version. Take two boosts at once and end the game in the middle. Look at the speed.', 'Play shop with real counters. Try to buy with exactly enough coins and with one too few.', 'After the new feature works, play the old game again from the start and tick off the old rules.'],
  watch: ['Every power-up has its own long script with a wait in it. A second pickup then starts or cancels it in odd ways. Use seconds left.', 'The shop sells with coins = price only. A rich player can buy nothing. Use not less than.', 'Several features are added at once and something breaks. Go back to the backup and add them one by one.'],
  ask: ['Why store seconds left? The effect ends by itself, and taking it again simply sets the number again.', 'What are the edges of a shop? Exactly enough, one too few, and a second purchase.', 'What do you do before you add a feature? Save a copy that works.'],
  support: 'Start with a game that has only one power-up and copy its pattern: number, countdown, question.',
  stretch: 'Add a fourth power-up of your own that changes how the stars fly.',
  homework: 'Invent three power-ups for your own game. For each write what it does, how long it lasts and what could go wrong.',
  easy: {
    title: 'One Power-up', story: 'The fox gathers strawberries before sunset. A pair of green shoes makes it twice as fast for five seconds.', how: 'Arrow keys run. Collect strawberries for 30 seconds and take the shoes when they appear.',
    backdrops: ['Wetland'], vars: { berries: 0, seconds: 30, boost: 0, speed: 5 }, show: ['berries', 'seconds', 'boost'],
    sprites: [
      { name: 'Berry', from: 'Strawberry', x: 90, y: -60, size: 45, sounds: ['Chomp'], code: `
when green flag clicked
set [berries] to 0
go to x: 90 y: -60
show
forever
  if <touching [Fox] ?> then
    start sound [Chomp]
    change [berries] by 1
    repeat until <(distance to [Fox]) > 90>
      go to x: (pick random -200 to 200) y: (pick random -140 to 60)
    end
  end
end` },
      { name: 'Shoes', from: 'Shoes', x: -100, y: 20, size: 60, visible: false, sounds: ['Magic Spell'], code: `
when green flag clicked
set [boost] to 0
hide
forever
  wait 4 seconds
  go to x: (pick random -200 to 200) y: (pick random -140 to 60)
  show
  wait until <touching [Fox] ?>
  start sound [Magic Spell]
  set [boost] to 5
  hide
  wait until <(boost) = 0>
end` },
      { name: 'Fox', from: 'Fox', x: -120, y: -100, size: 45, rot: 'left-right', costumes: ['fox-a'], sounds: ['Win'], code: `
when green flag clicked
go to x: -120 y: -100
set [seconds] to 30
say []
repeat until <(seconds) = 0>
  if <(boost) > 0> then
    set [speed] to 10
    change [color] effect by 15
  else
    set [speed] to 5
    set [color] effect to 0
  end
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by (speed)
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by ((0) - (speed))
  end
  if <key [up arrow] pressed?> then
    change y by (speed)
  end
  if <key [down arrow] pressed?> then
    change y by ((0) - (speed))
  end
end
clear graphic effects
start sound [Win]
say (join [Berries: ] (berries)) for 2 seconds
stop [all]

when green flag clicked
forever
  wait 1 seconds
  change [seconds] by -1
  if <(boost) > 0> then
    change [boost] by -1
  end
end` }
    ],
    steps: [
      { title: 'Core first', do: 'Build the fox, the strawberries and the 30 seconds. Play it. It must be fun without shoes.' },
      { title: 'Seconds left', do: 'Make boost. The same script that counts the seconds also takes 1 from boost while it is above 0.' },
      { title: 'Place the shoes', do: 'After 4 seconds the shoes show at a random place. A touch sets boost to 5 and hides them.' },
      { title: 'Work out the speed', do: 'On every pass, set speed to 10 if boost is above 0, else to 5.', code: 'if <(boost) > 0> then\n  set [speed] to 10\nelse\n  set [speed] to 5\nend' },
      { title: 'Show it', do: 'Let the fox change color while the boost lasts, so the player sees when it ends.' }
    ],
    play: [['is', 'v("berries") === 0 && v("boost") === 0 && !s("Shoes").visible', 'starts plain'], ['key', 'right arrow', 0.5], ['is', '(window.slow = s("Fox").x + 120) > 50', 'runs'], ['put', 'Fox', 90, -60], ['wait', 0.2], ['is', 'v("berries") === 1', 'one berry counts once'], ['put', 'Fox', -200, -140], ['wait', 4], ['is', 's("Shoes").visible', 'the shoes appear'], ['put', 'Shoes', -200, -120], ['wait', 0.2], ['is', 'v("boost") >= 4 && !s("Shoes").visible', 'a touch starts the boost'], ['put', 'Fox', -120, 80], ['key', 'right arrow', 0.5], ['is', 's("Fox").x + 120 > window.slow * 1.6', 'twice as fast'], ['shot'], ['wait', 5], ['is', 'v("boost") === 0 && v("speed") === 5', 'it ends by itself'], ['wait', 21.6], ['is', 's("Fox").saying.startsWith("Berries")', 'the end after 30 seconds'], ['wait', 2.5], ['flag'], ['is', 'v("berries") === 0 && v("boost") === 0 && v("seconds") === 30', 'resets']]
  },
  tough: {
    title: 'Power Arena', story: 'Sleepy bats flutter into the old arena. A fairy sends them home with stars. Potions give three powers, and between the waves you can spend your coins.', how: 'Arrow keys fly. Hold the mouse button to throw stars at the mouse-pointer. In the shop click an item, or press 1, 2 or 3. Click the flag or press space for the next wave.',
    backdrops: ['Greek Theater'], vars: { wave: 1, coins: 0, hearts: 3, left: 0, shield: 0, rapid: 0, freeze: 0, lasting: 6, pace: 4, state: 'wave', 'drop x': 0, 'drop y': 0 }, lists: { prices: [5, 4, 4] }, show: ['wave', 'coins', 'hearts', 'left'],
    stage: { sounds: ['Coin', 'Oops', 'Win', 'Lose'], code: `
when green flag clicked
set [wave] to 1
set [coins] to 0
set [hearts] to 3
set [lasting] to 6
set [pace] to 4
broadcast [start wave]

when I receive [start wave]
set [state] to [wave]
set [left] to ((3) + ((wave) * 2))
set [shield] to 0
set [rapid] to 0
set [freeze] to 0
broadcast [send bats]
wait until <<(left) < 1> or <(hearts) < 1>>
if <(hearts) < 1> then
  set [state] to [end]
  start sound [Lose]
  broadcast [lost]
else
  if <(wave) = 3> then
    set [state] to [end]
    start sound [Win]
    broadcast [won]
  else
    set [state] to [shop]
    broadcast [open shop]
  end
end

when green flag clicked
forever
  wait 1 seconds
  if <(shield) > 0> then
    change [shield] by -1
  end
  if <(rapid) > 0> then
    change [rapid] by -1
  end
  if <(freeze) > 0> then
    change [freeze] by -1
  end
end

define buy (n)
if <(state) = [shop]> then
  if <(coins) < (item (n) of [prices])> then
    start sound [Oops]
    broadcast [too poor]
  else
    change [coins] by ((0) - (item (n) of [prices]))
    start sound [Coin]
    if <(n) = 1> then
      change [hearts] by 1
    end
    if <(n) = 2> then
      change [lasting] by 2
    end
    if <(n) = 3> then
      change [pace] by 1
    end
    broadcast [sold]
  end
end

when I receive [want 1]
buy 1

when I receive [want 2]
buy 2

when I receive [want 3]
buy 3

when [1] key pressed
buy 1

when [2] key pressed
buy 2

when [3] key pressed
buy 3

when I receive [go on]
if <(state) = [shop]> then
  change [wave] by 1
  broadcast [close shop]
  broadcast [start wave]
end

when [space] key pressed
broadcast [go on]` },
    sprites: [
      { name: 'Potion', from: 'Potion', x: 0, y: 0, size: 90, visible: false, sounds: ['Magic Spell'], code: `
when I receive [start wave]
hide

when I receive [drop]
go to x: (drop x) y: (drop y)
switch costume to (pick random 1 to 3)
clear graphic effects
show
reset timer
wait until <<touching [Fairy] ?> or <(timer) > 7>>
if <touching [Fairy] ?> then
  start sound [Magic Spell]
  if <(costume number) = 1> then
    set [shield] to (lasting)
  end
  if <(costume number) = 2> then
    set [freeze] to (lasting)
  end
  if <(costume number) = 3> then
    set [rapid] to (lasting)
  end
end
hide` },
      { name: 'Star', from: 'Star', x: 0, y: 0, size: 45, visible: false, sounds: ['Whiz'], code: `
when green flag clicked
hide

when I receive [start wave]
hide
repeat until <not <(state) = [wave]>>
  if <mouse down?> then
    go to [Fairy]
    point towards [mouse-pointer]
    create clone of [myself]
    start sound [Whiz]
    if <(rapid) > 0> then
      wait 0.12 seconds
    else
      wait 0.4 seconds
    end
  end
  wait 0 seconds
end

when I start as a clone
show
repeat until <<touching [edge] ?> or <not <(state) = [wave]>>>
  move 13 steps
end
delete this clone` },
      { name: 'Bat', from: 'Bat', x: 0, y: 140, size: 36, visible: false, rot: "don't rotate", costumes: ['bat-a', 'bat-b'], sounds: ['Pop'], vars: { quick: 1 }, code: `
when green flag clicked
hide

when I receive [send bats]
hide
repeat (left)
  if <(state) = [wave]> then
    create clone of [myself]
  end
  wait ((1.4) - ((wave) * 0.25)) seconds
end

when I start as a clone
go to x: (pick random -200 to 200) y: 155
set [quick] to ((1.2) + ((wave) * 0.4))
show
repeat until <not <(state) = [wave]>>
  if <(freeze) > 0> then
    set [color] effect to 120
  else
    set [color] effect to 0
    point towards [Fairy]
    move (quick) steps
    next costume
  end
  if <touching [Star] ?> then
    go home 1
  end
  if <touching [Fairy] ?> then
    if <(shield) > 0> then
      go home 1
    else
      broadcast [ouch]
      go home 0
    end
  end
end
delete this clone

define go home (reward)
change [coins] by (reward)
start sound [Pop]
if <<(reward) = 1> and <(pick random 1 to 3) = 1>> then
  set [drop x] to (x position)
  set [drop y] to (y position)
  broadcast [drop]
end
change [left] by -1
delete this clone` },
      { name: 'Fairy', from: 'Fairy', x: 0, y: -90, size: 32, rot: 'left-right', sounds: ['Oops'], code: `
when I receive [start wave]
go to x: 0 y: -90
clear graphic effects
say (join [Wave ] (wave)) for 1 seconds

when I receive [start wave]
repeat until <not <(state) = [wave]>>
  if <<key [right arrow] pressed?> and <(x position) < 220>> then
    point in direction 90
    change x by (pace)
  end
  if <<key [left arrow] pressed?> and <(x position) > -220>> then
    point in direction -90
    change x by ((0) - (pace))
  end
  if <<key [up arrow] pressed?> and <(y position) < 130>> then
    change y by (pace)
  end
  if <<key [down arrow] pressed?> and <(y position) > -135>> then
    change y by ((0) - (pace))
  end
  if <(shield) > 0> then
    set [brightness] effect to (([sin] of ((timer) * 500)) * 30)
  else
    set [brightness] effect to 0
  end
end

when I receive [ouch]
change [hearts] by -1
start sound [Oops]
repeat 4
  change x by 6
  wait 0.03 seconds
  change x by -6
  wait 0.03 seconds
end

when I receive [open shop]
go to x: 0 y: -100
clear graphic effects
say [Shop! Heart 5, potion time 4, shoes 4. The flag goes on.]

when I receive [too poor]
say [Not enough coins for that.]

when I receive [sold]
say (join [Sold! Coins left: ] (coins))

when I receive [won]
say (join [All three waves are home! Coins: ] (coins)) for 3 seconds
stop [all]

when I receive [lost]
say (join [The bats win in wave ] (wave)) for 3 seconds
stop [all]` },
      { name: 'Buy Heart', from: 'Heart', x: -120, y: 40, size: 50, visible: false, code: `
when I receive [open shop]
show

when I receive [start wave]
hide

when this sprite clicked
broadcast [want 1]` },
      { name: 'Buy Time', from: 'Potion', x: -40, y: 40, size: 150, visible: false, costume: 'potion-a', code: `
when I receive [open shop]
show

when I receive [start wave]
hide

when this sprite clicked
broadcast [want 2]` },
      { name: 'Buy Shoes', from: 'Shoes', x: 45, y: 40, size: 85, visible: false, code: `
when I receive [open shop]
show

when I receive [start wave]
hide

when this sprite clicked
broadcast [want 3]` },
      { name: 'Next', from: 'Green Flag', x: 135, y: 40, size: 110, visible: false, sounds: ['Pop'], code: `
when I receive [open shop]
show

when I receive [close shop]
hide

when I receive [start wave]
hide

when this sprite clicked
broadcast [go on]` }
    ],
    steps: [
      { title: 'Core: fly and throw', do: 'The fairy flies with the arrows. While the mouse button is down, a star clone flies to the mouse-pointer every 0.4 seconds.' },
      { title: 'Core: bats', do: 'Send 3 + wave * 2 bats. Each one flies to the fairy. A star sends it home for a coin, a touch costs a heart.' },
      { title: 'Save a copy', do: 'Play one full wave. If it works, save a copy of the project before you go on.' },
      { title: 'Three timers', do: 'Make shield, rapid and freeze. One script takes 1 from each every second while it is above 0.' },
      { title: 'Drop potions', do: 'One bat in three leaves a potion. Its costume decides which timer is set.', code: 'if <(costume number) = 2> then\n  set [freeze] to (lasting)\nend' },
      { title: 'Ask the timers', do: 'Bats stand still while freeze is above 0. Stars fly faster after each other with rapid. The shield turns touches into coins.' },
      { title: 'Open the shop', do: 'After a wave, set state to shop. Make buy with an input: check the price in the list, take the coins, give the item.', code: 'define buy (n)\nif <(coins) < (item (n) of [prices])> then\n  start sound [Oops]\nend' },
      { title: 'Go on or finish', do: 'The flag starts the next wave. After wave 3 the game is won. Then test all the old rules again.' }
    ],
    hints: ['A wave never ends? Every bat must take 1 from left, no matter how it leaves.', 'You can buy during a wave? The buy block must ask for the state first.', 'If a power-up never stops, look for a script that sets its timer again and again.'],
    play: [['wait', 0.3], ['is', 'v("wave") === 1 && v("left") === 5 && v("hearts") === 3 && v("coins") === 0', 'wave 1 sends five bats'], ['is', '!s("Next").visible', 'the shop is closed'], ['key', 'right arrow', 0.4], ['is', 's("Fairy").x > 30', 'flies'], ['key', '1'], ['is', 'v("hearts") === 3 && v("coins") === 0', 'no shopping during a wave'], ['mouse', 0, 150, true], ['wait', 0.5], ['is', 'clones("Star") >= 1', 'throws stars'], ['wait', 0.6], ['release'], ['set', 'freeze', 3], ['wait', 0.1], ['is', '(window.by = all("Bat").map((b) => b.y).join()).length > 0', 'where are the bats'], ['wait', 0.5], ['is', 'all("Bat").slice(0, 1).every((b) => String(b.y) === window.by.split(",")[0])', 'frozen bats stand still'], ['wait', 3.5], ['is', 'v("freeze") === 0', 'the freeze ends by itself'], ['set', 'shield', 30], ['is', '(window.c0 = v("coins"), window.h0 = v("hearts"), true)', 'remember'], ['wait', 18], ['is', 'v("state") === "shop" && v("left") === 0 && s("Next").visible', 'the shop opens when all bats are gone'], ['is', 'v("hearts") === window.h0 && v("coins") > window.c0', 'the shield turns touches into coins'], ['set', 'coins', 4], ['click', 'Buy Heart'], ['wait', 0.1], ['is', 'v("coins") === 4 && v("hearts") === window.h0', 'one coin short is too little'], ['click', 'Buy Time'], ['wait', 0.1], ['is', 'v("coins") === 0 && v("lasting") === 8', 'exactly enough buys'], ['set', 'coins', 5], ['key', '1'], ['wait', 0.1], ['is', 'v("hearts") === window.h0 + 1 && v("coins") === 0', 'a heart for 5'], ['click', 'Next'], ['wait', 0.3], ['is', 'v("wave") === 2 && v("left") === 7 && !s("Next").visible && v("state") === "wave"', 'wave 2 is bigger'], ['set', 'shield', 20], ['mouse', 160, 150, true], ['wait', 3.2], ['shot'], ['release'], ['set', 'wave', 3], ['set', 'left', 0], ['wait', 0.3], ['is', 'v("state") === "end" && s("Fairy").saying.startsWith("All three")', 'wins after wave 3'], ['wait', 3.5], ['flag'], ['wait', 0.2], ['is', 'v("wave") === 1 && v("hearts") === 3 && v("lasting") === 6 && v("pace") === 4', 'resets'], ['set', 'hearts', 0], ['wait', 0.3], ['is', 's("Fairy").saying.startsWith("The bats win")', 'loses at 0 hearts']]
  },
  questions: [
    { l: 1, q: 'What should you do before you add a feature?', a: ['Save a copy that works', 'Delete the old scripts', 'Make the score bigger', 'Change all the costumes'], why: 'If the feature breaks something, you can go back.' },
    { l: 1, q: 'How is a timed power-up stored best?', a: ['As a number of seconds left', 'As a long wait in the player', 'As a second player sprite', 'As a new backdrop'], why: 'The number counts down to 0, and then the effect is over.' },
    { l: 1, q: 'What does stacking mean?', a: ['Two effects are on at the same time', 'Two sprites stand on each other', 'One effect is on for ever', 'One script starts another'], why: 'For example a shield and a speed boost together.' },
    { l: 1, q: 'What is a regression?', a: ['An old thing breaks after a new one is added', 'A sprite walks backward', 'The score goes down after a hit', 'A level that is too easy'], why: 'That is why you test the old features again.' },
    { l: 2, q: 'The player takes the shoes again when boost is 2. What is boost right after that?', code: 'when I receive [shoes]\nset [boost] to 5', a: ['5', '7', '2', '3'], why: 'set replaces the old value, so the time starts again and does not add up.' },
    { l: 2, q: 'What is boost after 4 passes?', code: 'set [boost] to 3\nrepeat 4\n  if <(boost) > 0> then\n    change [boost] by -1\n  end\nend', prove: ['v("boost")'], a: ['0', '-1', '3', '1'], why: 'It goes 2, 1, 0. In the last pass the test is false, so it stays at 0.' },
    { l: 2, q: 'You have 8 coins. The item costs 8. What happens?', code: 'if <(coins) > 8> then\n  change [coins] by -8\n  change [hearts] by 1\nelse\n  say [Too few coins]\nend', proof: 'set [coins] to 8\nif <(coins) > 8> then\n  change [coins] by -8\nelse\n  say [Too few coins]\nend', prove: ['s("Cat").saying'], a: ['Too few coins', 'You get a heart', 'You have -8 coins', 'Nothing is said'], why: '8 is not more than 8. The shop has a bug at the edge: exact money must be enough.' },
    { l: 2, q: 'base is 5, boost is 3 and slow is 0. What is the speed?', code: 'set [base] to 5\nset [boost] to 3\nset [slow] to 0\nset [speed] to (base)\nif <(boost) > 0> then\n  change [speed] by 4\nend\nif <(slow) > 0> then\n  change [speed] by -2\nend', prove: ['v("speed")'], a: ['9', '7', '5', '8'], why: 'Only the boost is on. It adds 4 to the base of 5. The 3 is only the time that is left.' },
    { l: 2, q: 'A wave has 7 bats. 4 are hit by stars and 3 touch the fairy. How often must left go down by 1?', a: ['7', '4', '3', '1'], why: 'Every bat that leaves must be counted, or the wave never ends.' },
    { l: 3, q: 'Two boosts are taken one second apart, and the game ends during the second. What is the danger of this script?', code: 'when I receive [boost]\nchange [speed] by 5\nwait 5 seconds\nchange [speed] by -5', a: ['The -5 may never run, so the speed stays wrong', 'The speed can never be more than 5', 'The wait stops all the other sprites too', 'The message can be received only once'], why: 'If the script is stopped or started again in the middle, the way back is lost. Work the speed out from the timer.' },
    { l: 3, q: 'How many coins are left after this shopping trip?', code: 'when green flag clicked\nset [coins] to 11\nbuy 5\nbuy 4\nbuy 4\n\ndefine buy (price)\nif <not <(coins) < (price)>> then\n  change [coins] by ((0) - (price))\nend', prove: ['v("coins")'], a: ['2', '-2', '6', '11'], why: '11 minus 5 is 6, minus 4 is 2. The last item costs 4, and 2 is not enough.' },
    { l: 3, q: 'You added a shop, a boss and music in one evening. Now the player cannot move. What is the best way to find the reason?', a: ['Go back to the backup and add one thing at a time', 'Rewrite the player and hope that it helps', 'Add a fourth feature that moves the player', 'Delete sounds until the player moves again'], why: 'After each single step you know at once which feature broke the movement.' },
    { l: 3, q: 'The freeze stops the bats, but they can still hurt the fairy. Which design question was forgotten?', a: ['What happens when a frozen bat is touched', 'Which color a frozen bat should have', 'How many potions the shop should sell', 'How loud the freeze sound should be'], why: 'A new feature meets old rules. You must decide each meeting, for example freeze and touch.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [shield] to 2\nset [hearts] to 3\nset [text] to []\nrepeat 4\n  if <(shield) > 0> then\n    change [shield] by -1\n    set [text] to (join (text) [S])\n  else\n    change [hearts] by -1\n    set [text] to (join (text) (hearts))\n  end\nend\nsay (text)', prove: ['s("Cat").saying'], a: ['SS21', 'SS32', 'SSSS', '21SS'], why: 'The shield takes two hits. After that the hearts drop to 2 and then to 1.' }
  ]
}
