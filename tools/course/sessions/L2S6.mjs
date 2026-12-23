const gate = (n, x, period) => ({ name: 'Gate ' + n, from: 'Paddle', x, y: -70, size: 190, dir: 0, vars: { closed: 0 }, sounds: ['Bonk'], code: `
when green flag clicked
go to x: ${x} y: -70
point in direction 0
forever
  if <(((timer) + (bridge)) mod ${period}) < ${(period * 0.55).toFixed(1)}> then
    set [closed] to 0
    set [ghost] effect to 85
  else
    set [closed] to 1
    set [ghost] effect to 0
  end
  if <<(closed) = 1> and <touching [Runner] ?>> then
    start sound [Bonk]
    set [bump] to 1
    wait 0.2 seconds
  end
end` })
export default {
  id: 'L2S6', title: 'Beat the clock', concept: 'Time pressure as part of the game design',
  goals: ['I can change a time limit while the game is running.', 'I can warn the player when time gets short.', 'I can store the best time, where a smaller number is better.'],
  hook: 'Baking a cake is calm. Baking a cake on a TV show with a giant clock is thrilling. The cake is the same, so where does the thrill come from?',
  explain: [
    "Put the time limit in a variable. The time left is always **limit - timer**. Now extra time is easy: change limit by 5, and the player has five more seconds. The timer itself is never touched during the game.",
    "Good time pressure has a **rhythm**. The player starts in a hurry, wins a few seconds at a checkpoint, breathes, and hurries again. If the bonus is too big, the pressure is gone. If it is too small, nobody gets far.",
    "**Warn** the player near the end with a sound, a color or a bigger number. And remember that the best time is the **smallest** one. If best starts at 0, nobody can beat it, so treat 0 as \"no time yet\"."
  ],
  why: 'Racing games, quiz shows and escape rooms all use the clock as an invisible opponent.',
  blocks: ['timer', 'reset timer', '() - ()', '() < ()', 'change () by ()', '<> or <>'],
  examples: [
    { title: 'A limit that can grow', code: 'when green flag clicked\nset [limit] to 15\nreset timer\nrepeat until <(timer) > (limit)>\n  set [left] to ([ceiling] of ((limit) - (timer)))\nend\nsay [Out of time!]', note: 'Any script may change limit, and the time left follows at once.' },
    { title: 'Last seconds', code: 'forever\n  if <(left) < 6> then\n    start sound [Pop]\n    change [color] effect by 25\n    wait 0.5 seconds\n  end\nend', note: 'The warning has its own script, so the game never has to wait for it.' },
    { title: 'Best time', code: 'if <<(best) = 0> or <(time) < (best)>> then\n  set [best] to (time)\n  say [New record!]\nend', note: 'The first time always counts, because best is still 0.' }
  ],
  vocab: ['Time limit: how long the player has.', 'Checkpoint: a place that saves progress or gives extra time.', 'Record: the best result so far.', 'Pressure: the feeling that you have to hurry.'],
  teach: ['Let a child sort ten cards twice, once in peace and once with a loud countdown. Talk about what changed.', 'Build limit minus timer on the stage and change limit by hand while it runs.', 'Play a round with a bonus of 1 second, then one with 10. Which one is exciting? Look for the middle.', 'Set best to 0 and test time < best. Nobody ever gets a record. Find the reason together.'],
  watch: ['Bonus time is given by resetting the timer. Then the total time of the run is lost. Change the limit.', 'The checkpoint gives its bonus again and again while the player stands on it. Let it count once.', 'best uses > as with points. For times, smaller is better.'],
  ask: ['How do you add five seconds? Change limit by 5.', 'Why is best = 0 a special case? It means that there is no time yet.', 'When should a warning begin? Early enough to do something, for example 5 or 10 seconds before the end.'],
  support: 'Give the clock script ready made. The child decides three numbers: the limit, the bonus and when the warning starts.',
  stretch: 'Show a ghost of the best run: a pale sprite that glides over the bridge in exactly the record time.',
  homework: 'Watch a game show or a sport with a clock. When does it get exciting, and what do they do in the last seconds?',
  easy: {
    title: 'Pizza Rush', story: 'Lunch break in the colorful city. Hungry people wave all over the street, and you have 30 seconds to bring them their hot boxes.', how: 'Left and right arrows run. Get a box at the food truck, then bring it to the waving customer. Each delivery gives 2 more seconds.',
    backdrops: ['Colorful City'], vars: { limit: 30, left: 30, orders: 0, holding: 0, best: 0 }, show: ['left', 'orders', 'best'],
    stage: { sounds: ['Tap Snare'], code: `
when green flag clicked
set [limit] to 30
set [left] to 30
clear graphic effects
reset timer
repeat until <(left) = 0>
  set [left] to ([ceiling] of ((limit) - (timer)))
  if <(timer) > (limit)> then
    set [left] to 0
  end
end

when green flag clicked
wait 0.1 seconds
forever
  if <<(left) < 8> and <(left) > 0>> then
    start sound [Tap Snare]
    set [brightness] effect to -25
    wait 0.25 seconds
    set [brightness] effect to 0
    wait 0.25 seconds
  end
end` },
    sprites: [
      { name: 'Truck', from: 'Food Truck', x: -180, y: -85, size: 50, costumes: ['Food Truck-a'] },
      { name: 'Customer', from: 'Characters 2', x: 130, y: -95, size: 45, sounds: ['Cheer', 'Coin'], code: `
when green flag clicked
set [orders] to 0
go to x: 130 y: -95
wait 0.1 seconds
repeat until <(left) = 0>
  say [Over here!]
  if <<touching [Courier] ?> and <(holding) = 1>> then
    start sound [Coin]
    set [holding] to 0
    change [orders] by 1
    change [limit] by 2
    say [Thank you!] for 0.4 seconds
    next costume
    go to x: (pick random -40 to 210) y: -95
  end
end
say []` },
      { name: 'Courier', from: 'Dinosaur4', x: -60, y: -120, size: 65, rot: 'left-right', costumes: ['dinosaur4-a', 'dinosaur4-b'], sounds: ['Triumph'], code: `
when green flag clicked
set [holding] to 0
go to x: -60 y: -120
say []
wait 0.1 seconds
repeat until <(left) = 0>
  if <key [right arrow] pressed?> then
    point in direction 90
    move 8 steps
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    move 8 steps
  end
end
start sound [Triumph]
if <(orders) > (best)> then
  set [best] to (orders)
end
say (join [Lunch is over! Orders: ] (orders))` },
      { name: 'Box', from: 'Takeout', x: -150, y: -130, size: 45, costumes: ['takeout-a'], sounds: ['Pop'], code: `
when green flag clicked
forever
  if <(holding) = 1> then
    go to [Courier]
    change y by 35
  else
    go to x: -130 y: -140
    if <touching [Courier] ?> then
      start sound [Pop]
      set [holding] to 1
    end
  end
end` }
    ],
    steps: [
      { title: 'The clock', do: 'On the stage, set limit to 30 and reset the timer. Until left is 0, left is limit minus timer, rounded up.', code: 'set [left] to ([ceiling] of ((limit) - (timer)))' },
      { title: 'Run', do: 'The courier moves with two arrow keys while there is time left.' },
      { title: 'Pick up', do: 'The box waits beside the truck. When it touches the courier, holding becomes 1 and the box follows.' },
      { title: 'Deliver', do: 'If the courier is there and holding is 1, count the order, add 2 to limit and send the next customer to a random place.', code: 'if <<touching [Courier] ?> and <(holding) = 1>> then\n  change [limit] by 2\nend' },
      { title: 'Hurry up', do: 'Below 8 seconds, let the stage flash and tick in its own script.' },
      { title: 'The record', do: 'At the end, compare orders with best and keep the bigger number.' }
    ],
    play: [['is', 'v("left") >= 29 && v("orders") === 0', 'starts'], ['key', 'right arrow', 0.3], ['is', 's("Courier").x > -30', 'runs'], ['put', 'Courier', 130, -120], ['wait', 0.2], ['is', 'v("orders") === 0', 'no box, no order'], ['put', 'Courier', -130, -120], ['wait', 0.2], ['is', 'v("holding") === 1', 'takes a box'], ['put', 'Courier', 20, -120], ['wait', 0.1], ['shot'], ['put', 'Courier', 130, -120], ['wait', 0.2], ['is', 'v("orders") === 1 && v("limit") === 32 && v("holding") === 0', 'one delivery, 2 more seconds'], ['put', 'Courier', -60, -120], ['wait', 25], ['is', 'v("left") > 0 && v("left") < 8', 'warning time'], ['wait', 8], ['is', 'v("left") === 0 && v("best") === 1 && s("Courier").saying.includes("Orders: 1")', 'ends and keeps the best'], ['flag'], ['is', 'v("orders") === 0 && v("limit") === 30 && v("best") === 1', 'resets']]
  },
  tough: {
    title: 'Bridge Runner', story: 'Three old bridges, nine magic gates, and a clock that never waits. Every bridge you cross gives you a few more seconds.', how: 'Hold the right arrow to run and the left arrow to step back. Green gates block the way and open in their own rhythm. A hit throws you back.',
    backdrops: ['Desert', 'Savanna', 'Mountain'], vars: { limit: 12, left: 12, bridge: 1, bump: 0, time: 0, best: 0, state: 'running' }, show: ['left', 'bridge', 'best'],
    stage: { sounds: ['Clock Ticking'], code: `
when green flag clicked
switch backdrop to [Desert]
clear graphic effects
set [limit] to 12
set [left] to 12
reset timer
wait 0.1 seconds
repeat until <not <(state) = [running]>>
  set [left] to ([ceiling] of ((limit) - (timer)))
  if <(timer) > (limit)> then
    set [left] to 0
    set [state] to [late]
  end
end

when green flag clicked
wait 0.1 seconds
repeat until <not <(state) = [running]>>
  if <(left) < 5> then
    set [brightness] effect to -20
    wait 0.2 seconds
    set [brightness] effect to 0
    wait 0.2 seconds
  end
end` },
    sprites: [
      { name: 'Bridge', from: 'Line', x: 0, y: -140, size: 100 },
      gate(1, -90, 2.4), gate(2, 25, 3), gate(3, 140, 1.8),
      { name: 'Runner', from: 'Unicorn Running', x: -205, y: -105, size: 32, rot: 'left-right', costumes: ['unicorn running-a', 'unicorn running-b', 'unicorn running-c', 'unicorn running-d', 'unicorn running-e', 'unicorn running-f'], sounds: ['Magic Spell', 'Win', 'Lose'], code: `
when green flag clicked
set [state] to [running]
set [bridge] to 1
set [bump] to 0
go to x: -205 y: -105
point in direction 90
say []
wait 0.1 seconds
repeat until <not <(state) = [running]>>
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by 5
    next costume
  end
  if <<key [left arrow] pressed?> and <(x position) > -205>> then
    point in direction -90
    change x by -5
    next costume
  end
  if <(bump) = 1> then
    repeat 5
      change x by -12
    end
    if <(x position) < -205> then
      set x to -205
    end
    set [bump] to 0
  end
  if <(x position) > 205> then
    if <(bridge) = 3> then
      set [time] to ((round ((timer) * 100)) / 100)
      set [state] to [finished]
    else
      change [bridge] by 1
      change [limit] by 6
      start sound [Magic Spell]
      next backdrop
      set x to -205
    end
  end
end
if <(state) = [finished]> then
  start sound [Win]
  if <<(best) = 0> or <(time) < (best)>> then
    set [best] to (time)
    say (join [New record: ] (join (time) [ seconds]))
  else
    say (join (time) (join [ seconds. The record is ] (best)))
  end
else
  start sound [Lose]
  say (join [Too late on bridge ] (bridge))
end` }
    ],
    steps: [
      { title: 'Run', do: 'The right arrow runs, the left arrow steps back. Keep the runner from leaving on the left with an and test.' },
      { title: 'A gate with a rhythm', do: 'timer mod 2.4 climbs from 0 to 2.4 again and again. In the first part of it the gate is open and nearly invisible.', code: 'if <((timer) mod 2.4) < 1.3> then\n  set [ghost] effect to 85\nend' },
      { title: 'Bump', do: 'If the gate is closed and touches the runner, it sets bump to 1. The runner is thrown back and sets bump to 0.' },
      { title: 'Next bridge', do: 'Past x 205 a new bridge begins: next backdrop, back to the left side, and 6 more seconds on the limit.' },
      { title: 'The clock', do: 'left is limit minus timer, rounded up. When the timer passes the limit, the state is late.' },
      { title: 'The best time', do: 'After bridge 3, copy the timer. It is a record if there is none yet or if it is smaller.' },
      { title: 'Tune it', do: 'Change the bonus and the gate rhythms until a good player needs almost all of the time.' }
    ],
    hints: ['Each gate has its own variable closed. Make it for this sprite only.', 'Adding bridge to the timer inside mod shifts the rhythm, so the gates behave differently on every bridge.', 'If nobody ever gets a record, best is still 0 and no time is smaller than 0. Ask for both cases with or.'],
    play: [['is', 'v("state") === "running" && v("left") >= 11 && v("bridge") === 1', 'starts'], ['key', 'right arrow', 0.4], ['is', 's("Runner").x > -160', 'runs'], ['wait', 0.2], ['shot'], ['put', 'Runner', -90, -105], ['wait', 2.6], ['is', 's("Runner").x < -90', 'a closed gate throws you back'], ['put', 'Runner', 204, -105], ['key', 'right arrow', 0.1], ['is', 'v("bridge") === 2 && v("limit") === 18 && s("Runner").x < -150 && backdrop() === "Savanna"', 'bridge 2 with more time'], ['put', 'Runner', 204, -105], ['key', 'right arrow', 0.1], ['put', 'Runner', 204, -105], ['key', 'right arrow', 0.1], ['wait', 0.1], ['is', 'v("state") === "finished" && v("best") === v("time") && v("time") > 3 && s("Runner").saying.includes("record")', 'first time is a record'], ['set', 'best', 1], ['flag'], ['is', 'v("bridge") === 1 && v("limit") === 12 && backdrop() === "Desert" && v("best") === 1', 'resets but keeps the record'], ['set', 'bridge', 3], ['put', 'Runner', 204, -105], ['wait', 1.5], ['key', 'right arrow', 0.5], ['put', 'Runner', 210, -105], ['wait', 0.2], ['is', 'v("state") === "finished" && v("best") === 1', 'a slower time is no record'], ['flag'], ['wait', 12.5], ['is', 'v("state") === "late" && v("left") === 0 && s("Runner").saying.includes("Too late")', 'late']]
  },
  questions: [
    { l: 1, q: 'What does a checkpoint often give the player?', a: ['Extra time', 'A new timer block', 'A slower computer', 'A smaller stage'], why: 'A few more seconds keep the game going and feel like a reward.' },
    { l: 1, q: 'Which time is the better record in a race?', a: ['18.4 seconds', '21.0 seconds', '19.9 seconds', '30.2 seconds'], why: 'In a race, the smallest time wins.' },
    { l: 1, q: 'Why do games warn you in the last seconds?', a: ['So you know that you must hurry', 'So the timer runs more slowly', 'So the score goes back to zero', 'So the green flag starts again'], why: 'The warning raises the tension and helps you to plan.' },
    { l: 1, q: 'limit is 25 and the timer shows 10. How many seconds are left?', a: ['15', '35', '10', '25'], why: '25 - 10 is 15.' },
    { l: 2, q: 'What is left at the end?', code: 'set [limit] to 20\nset [used] to 14\nrepeat 3\n  change [limit] by 4\nend\nset [left] to ((limit) - (used))', prove: ['v("left")'], a: ['18', '6', '10', '32'], why: 'Three bonuses make the limit 32, and 32 - 14 is 18.' },
    { l: 2, q: 'best starts at 0. What is best after a run of 12 seconds?', code: 'set [best] to 0\nset [time] to 12\nif <(time) < (best)> then\n  set [best] to (time)\nend', prove: ['v("best")'], a: ['0', '12', '-12', '1'], why: '12 is not smaller than 0, so no time can ever become the record.' },
    { l: 2, q: 'For how many seconds of each turn is this bridge up?', code: 'forever\n  if <((timer) mod 5) < 2> then\n    set [bridge] to [up]\n  else\n    set [bridge] to [down]\n  end\nend', a: ['2 of 5', '3 of 5', '5 of 7', '2 of 3'], why: 'timer mod 5 is below 2 for the first 2 seconds of every 5.' },
    { l: 2, q: 'Extra time is given with reset timer. What is the bad side effect?', a: ['The total time of the run is lost', 'The player loses all the points', 'The other scripts stop at once', 'The limit goes down to zero'], why: 'After a reset nobody knows how long the run has taken. Change the limit in its place.' },
    { l: 2, q: 'What is best at the end?', code: 'set [best] to 0\nset [time] to 30\nrepeat 4\n  change [time] by -4\n  if <<(best) = 0> or <(time) < (best)>> then\n    set [best] to (time)\n  end\nend', prove: ['v("best")'], a: ['14', '26', '0', '30'], why: 'Each time is smaller than the one before: 26, 22, 18, 14.' },
    { l: 3, q: 'A flag gives 5 seconds when touched. The player stands on it for one second and never runs out of time again. What is the fix?', code: 'forever\n  if <touching [Runner] ?> then\n    change [limit] by 5\n  end\nend', a: ['Hide the flag after the first touch', 'Give only 4 seconds for each touch', 'Reset the timer after each touch', 'Start the game with a lower limit'], why: 'The loop adds 5 many times each second. After hiding, the test is false.' },
    { l: 3, q: 'Every player finishes with 40 of 60 seconds left. How do you bring back the pressure?', a: ['Lower the limit in small steps and test again', 'Add more bonus time at each checkpoint', 'Hide the time so that nobody can see it', 'Make the finish line easier to reach'], why: 'The limit should be close to the time a good player needs.' },
    { l: 3, q: 'How many deliveries are possible?', code: 'set [time] to 10\nset [count] to 0\nrepeat until <(time) < 4>\n  change [time] by -4\n  change [count] by 1\n  change [time] by 2\nend', prove: ['v("count")'], a: ['4', '3', '2', '5'], why: 'A trip costs 4 and brings 2, so time goes 8, 6, 4, 2. That is 4 trips.' },
    { l: 3, q: 'The warning makes the hero stop for half a second again and again. Why?', code: 'forever\n  if <key [right arrow] pressed?> then\n    move 5 steps\n  end\n  if <(left) < 10> then\n    start sound [Pop]\n    wait 0.5 seconds\n  end\nend', a: ['The wait is in the movement script', 'The sound is too loud for the game', 'The key must be pressed two times', 'left is smaller than the 5 steps'], why: 'Move the warning into its own script, and the hero runs without a break.' },
    { l: 3, q: 'Which design keeps both beginners and experts under pressure?', a: ['Less bonus time at each later checkpoint', 'The same 999 seconds for each player', 'No clock until the very last second', 'A bonus that depends on the hat color'], why: 'Early on there is room to learn, and later the clock gets tighter and tighter.' }
  ]
}
