const mark = (n, x) => ({ name: 'Result ' + n, from: 'Star', x, y: -125, size: 110, code: `
when green flag clicked
forever
  if <(t${n}) > 0> then
    set [ghost] effect to 0
    say (join (t${n}) [ s])
  else
    set [ghost] effect to 70
    say []
  end
end` })
export default {
  id: 'L2S5', title: 'Timers and countdowns', concept: 'Measuring time exactly with the timer block',
  goals: ['I can measure how long something takes with reset timer and timer.', 'I can choose between the timer block and a countdown variable.', 'I can round a time and find an average.'],
  hook: 'Close your eyes and raise your hand when you think five seconds are over. Were you too early? People are terrible clocks. Your computer has a very good one built in.',
  explain: [
    "The **timer** is a stopwatch that never stops. It counts seconds with decimals from the moment the project was loaded, and it goes back to 0 with **reset timer** or with a click on the green flag. To measure something, reset it at the start and **copy** its value into a variable at the end.",
    "A countdown made with **wait 1 seconds** is easy to change, but it only moves in whole steps. The timer is exact and shows 3.47 seconds. For the time that is left, subtract: limit minus timer.",
    "There is only **one timer** for the whole project. If two sprites reset it, they spoil each other's measurement. And never test timer = 5. The timer jumps in tiny steps, so it may go from 4.98 to 5.01. Test timer > 5."
  ],
  why: 'Race times, reaction tests, combos and cooldowns all need a clock you can trust.',
  blocks: ['timer', 'reset timer', 'wait until <>', 'round ()', '() > ()', '() - ()'],
  examples: [
    { title: 'Stopwatch', code: 'when green flag clicked\nreset timer\nwait until <key [space] pressed?>\nset [time] to (timer)\nsay (time)', note: 'The timer runs on, but the copy in time stays.' },
    { title: 'Time left', code: 'when green flag clicked\nset [limit] to 20\nreset timer\nrepeat until <(timer) > (limit)>\n  say ([ceiling] of ((limit) - (timer)))\nend\nsay [Ring!]', note: 'ceiling shows 20, 19 and so on, although the timer has decimals.' },
    { title: 'How far from 3?', code: 'set [time] to 3.4\nset [error] to ([abs] of ((time) - 3))\nsay (error)', note: 'abs removes the minus sign, so too early and too late both count.' }
  ],
  vocab: ['Timer: the built-in stopwatch of the project.', 'Reset: set back to the start value.', 'Average: the sum of all values divided by how many there are.', 'Reaction time: how long you need to answer a signal.'],
  teach: ['Show the timer on the stage and let it run while you talk. Reset it. Ask what happens to it when the scripts stop. It keeps counting.', 'Measure how long a child needs to click three sprites. Say the timer directly, then say a copy. Why does the copy not move?', 'Try wait until timer = 2 several times. Sometimes it waits for ever. Replace it with > 2.', 'Take three reaction times and work out the average together, with rounding.'],
  watch: ['The project says the timer itself at the end, and the number keeps growing. Copy it into a variable first.', 'The timer is reset in a loop, so it is always near 0. Reset once, at the start.', 'Two sprites use reset timer. Let one sprite own the clock, or store a start time and subtract.'],
  ask: ['What does the timer do after stop all? It goes on counting.', 'Why test timer > 5 and not timer = 5? It may jump over exactly 5.', 'How do you round 0.3478 to 0.35? Times 100, round, divided by 100.'],
  support: 'Use the picture of a runner: reset timer is the starting gun, copying the timer is the photo at the finish line.',
  stretch: 'Measure two things at once without resetting: store the start time of each and subtract it from the timer.',
  homework: 'Use your reaction tester with someone in your family. Who is faster in the morning, and who in the evening?',
  easy: {
    title: 'Hold for 5 Seconds', story: 'This pufferfish wants to be puffed up for exactly five seconds. Too short looks silly, too long makes its cheeks hurt.', how: 'Hold the space key for 5 seconds by feeling, then let go. No counting aloud.',
    backdrops: ['Underwater 1'], vars: { time: 0, error: 0, best: 99, tries: 0 }, show: ['tries', 'best'],
    sprites: [
      { name: 'Puffer', from: 'Pufferfish', x: 0, y: -10, size: 70, costumes: ['pufferfish-a', 'pufferfish-b', 'pufferfish-c', 'pufferfish-d'], sounds: ['Glug', 'Tada', 'Squish Pop'], code: `
when green flag clicked
set [best] to 99
set [tries] to 0
set size to 70 %
forever
  switch costume to [pufferfish-a]
  say [Hold space for 5 seconds.]
  wait until <key [space] pressed?>
  reset timer
  start sound [Glug]
  say [...]
  switch costume to [pufferfish-c]
  repeat until <not <key [space] pressed?>>
    if <(size) < 150> then
      change size by 1
    end
  end
  set [time] to ((round ((timer) * 100)) / 100)
  set [error] to ((round (([abs] of ((time) - 5)) * 100)) / 100)
  change [tries] by 1
  set size to 70 %
  if <(error) < (best)> then
    set [best] to (error)
  end
  if <(error) < 0.3> then
    start sound [Tada]
    say (join [Wow! ] (join (time) [ seconds.])) for 2.5 seconds
  else
    start sound [Squish Pop]
    if <(time) < 5> then
      say (join [Too short: ] (time)) for 2.5 seconds
    else
      say (join [Too long: ] (time)) for 2.5 seconds
    end
  end
end` }
    ],
    steps: [
      { title: 'Start the clock', do: 'Wait until space is pressed, then reset the timer once.', code: 'wait until <key [space] pressed?>\nreset timer' },
      { title: 'Puff up', do: 'Repeat until the key is let go. The fish grows a little each time, up to 150 percent.' },
      { title: 'Take the photo', do: 'Copy the timer into time and round it to two decimals. After that the timer may run on.', code: 'set [time] to ((round ((timer) * 100)) / 100)' },
      { title: 'How far off', do: 'error is the distance from 5. Use abs, so too early and too late are treated alike.' },
      { title: 'Tell the player', do: 'Below 0.3 is excellent. If not, say too short or too long. Keep the smallest error as best.' }
    ],
    play: [['is', 's("Puffer").saying.includes("Hold")', 'waits'], ['down', 'space'], ['wait', 2], ['shot'], ['is', 's("Puffer").size > 90', 'puffs up'], ['wait', 1], ['up', 'space'], ['wait', 0.2], ['is', 'v("time") > 2.8 && v("time") < 3.2 && s("Puffer").saying.includes("Too short")', 'measures about 3 seconds'], ['is', 'v("best") > 1.8 && v("best") < 2.2 && v("tries") === 1', 'error from 5'], ['wait', 2.7], ['down', 'space'], ['wait', 5], ['up', 'space'], ['wait', 0.2], ['is', 's("Puffer").saying.includes("Wow") && v("best") < 0.3', 'a good try'], ['wait', 2.7], ['down', 'space'], ['wait', 6], ['up', 'space'], ['wait', 0.2], ['is', 's("Puffer").saying.includes("Too long") && v("best") < 0.3', 'best keeps the best'], ['flag'], ['is', 'v("tries") === 0 && v("best") === 99', 'resets']]
  },
  tough: {
    title: 'Reaction Tester', story: 'Race drivers train their eyes with a lamp. It turns from red to green after a time that nobody can guess. Press too early, and the round does not count.', how: 'Press space as soon as the lamp turns green. Three good rounds make an average. Early presses are false starts.',
    backdrops: ['Neon Tunnel'], vars: { round: 0, delay: 0, reaction: 0, t1: 0, t2: 0, t3: 0, average: 0, falseStarts: 0, best: 0, light: 'red' }, show: ['falseStarts', 'best'],
    sprites: [
      mark(1, -120), mark(2, 0), mark(3, 120),
      { name: 'Lamp', from: 'Button1', x: 0, y: 20, size: 110, sounds: ['Ping Pong Hit', 'Oops', 'Collect'], code: `
when green flag clicked
set [t1] to 0
set [t2] to 0
set [t3] to 0
set [falseStarts] to 0
set [round] to 0
set [average] to 0
repeat until <(round) = 3>
  set [light] to [red]
  set [color] effect to 135
  wait until <not <key [space] pressed?>>
  set [delay] to (pick random 1.5 to 4.0)
  reset timer
  wait until <<key [space] pressed?> or <(timer) > (delay)>>
  if <key [space] pressed?> then
    change [falseStarts] by 1
    start sound [Oops]
    set [light] to [false start]
    set [color] effect to 165
    wait 1.5 seconds
  else
    set [light] to [green]
    set [color] effect to 0
    reset timer
    wait until <<key [space] pressed?> or <(timer) > 3>>
    set [reaction] to ((round ((timer) * 100)) / 100)
    start sound [Ping Pong Hit]
    change [round] by 1
    if <(round) = 1> then
      set [t1] to (reaction)
    end
    if <(round) = 2> then
      set [t2] to (reaction)
    end
    if <(round) = 3> then
      set [t3] to (reaction)
    end
    set [light] to [done]
    wait 1.2 seconds
  end
end
set [average] to ((round (((((t1) + (t2)) + (t3)) / 3) * 100)) / 100)
if <<(best) = 0> or <(average) < (best)>> then
  set [best] to (average)
  start sound [Collect]
end
set [light] to [finished]` },
      { name: 'Coach', from: 'Nano', x: -180, y: -20, size: 70, costumes: ['nano-a', 'nano-b', 'nano-c', 'nano-d'], code: `
when green flag clicked
forever
  if <(light) = [red]> then
    switch costume to [nano-a]
    say (join [Round ] (join ((round) + 1) [: wait for green...]))
  end
  if <(light) = [green]> then
    say [NOW!]
  end
  if <(light) = [false start]> then
    switch costume to [nano-c]
    say [False start! This one does not count.]
  end
  if <(light) = [done]> then
    switch costume to [nano-b]
    say (join (reaction) [ seconds])
  end
  if <(light) = [finished]> then
    if <(average) < 0.3> then
      say (join [Lightning fast! Average: ] (average))
    else
      if <(average) < 0.5> then
        say (join [Good eyes. Average: ] (average))
      else
        say (join [Still sleepy? Average: ] (average))
      end
    end
  end
end` }
    ],
    steps: [
      { title: 'A lamp that waits', do: 'The lamp is red. Pick a random delay, reset the timer, and wait until the time is over or space is pressed.', code: 'wait until <<key [space] pressed?> or <(timer) > (delay)>>' },
      { title: 'False start', do: 'If space is down at that moment, it was too early. Count it, tell the player, and do not count the round.' },
      { title: 'Measure', do: 'Turn green, reset the timer and wait for space. Copy the timer and round it to 0.01. After 3 seconds stop waiting.' },
      { title: 'Three rounds', do: 'Store the results in t1, t2 and t3. Repeat until three rounds are good.' },
      { title: 'Average', do: 'Add the three times, divide by 3 and round. Keep the best average between games.', code: 'if <<(best) = 0> or <(average) < (best)>> then\n  set [best] to (average)\nend' },
      { title: 'A coach', do: 'The coach looks at the variable light and says the right words for every moment.' }
    ],
    hints: ['Hold the key and nothing should happen: before each round, wait until space is not pressed.', 'The timer is reset two times in each round: when the red wait begins and when the lamp turns green.', 'For the average you need the sum first. Nest it: (t1 + t2) + t3 goes into the left side of / 3.'],
    play: [['is', 'v("light") === "red" && v("round") === 0', 'red'], ['wait', 0.5], ['key', 'space', 0.1], ['is', 'v("falseStarts") === 1 && v("round") === 0 && s("Coach").saying.includes("False")', 'a false start is caught'], ['wait', 1.7], ['is', 'v("light") === "red" && v("falseStarts") === 1', 'the round is repeated'], ['set', 'delay', 0], ['wait', 0.3], ['is', 'v("light") === "green" && s("Coach").saying === "NOW!"', 'green'], ['shot'], ['key', 'space', 0.1], ['is', 'v("t1") > 0.2 && v("t1") < 0.6 && v("round") === 1', 'measures'], ['wait', 1.4], ['set', 'delay', 0], ['wait', 0.6], ['key', 'space', 0.1], ['wait', 1.4], ['is', 'v("t2") > (v("t1")) && v("t2") < 1', 'a slower answer is a bigger time'], ['set', 'delay', 0], ['wait', 0.2], ['key', 'space', 0.1], ['wait', 1.4], ['is', 'v("light") === "finished" && Math.abs(v("average") - (v("t1") + v("t2") + v("t3")) / 3) < 0.006 && v("best") === v("average")', 'average'], ['is', 's("Coach").saying.includes("Average")', 'coach tells it'], ['flag'], ['is', 'v("t1") === 0 && v("falseStarts") === 0 && v("best") > 0', 'resets but keeps best'], ['wait', 4.2], ['wait', 3.3], ['is', 'v("t1") >= 3 && v("t1") < 3.2', 'gives up after 3 seconds']]
  },
  questions: [
    { l: 1, q: 'What does reset timer do?', a: ['Sets the timer back to 0', 'Stops the timer for good', 'Sets all variables to 0', 'Waits for one second'], why: 'The timer starts again from 0 and goes on counting.' },
    { l: 1, q: 'How many timers does a Scratch project have?', a: ['One for the whole project', 'One for each sprite', 'One for each script', 'As many as you make'], why: 'All sprites share the same timer, so one reset changes it for all.' },
    { l: 1, q: 'What happens to the timer when all scripts are stopped?', a: ['It keeps counting', 'It goes back to 0', 'It stops at that moment', 'It counts backwards'], why: 'The timer does not need any script to run.' },
    { l: 1, q: 'Which block helps to show 3.4781 as 3.48?', a: ['round', 'mod', 'join', 'pick random'], why: 'Multiply by 100, round, and divide by 100.' },
    { l: 2, q: 'What does the sprite say?', code: 'reset timer\nwait 2 seconds\nset [lap] to (timer)\nwait 3 seconds\nsay (round (lap))', prove: ['s("Cat").saying'], a: ['2', '5', '3', '0'], why: 'lap is a copy that was taken after 2 seconds. It does not grow.' },
    { l: 2, q: 'Why might this wait never end?', code: 'reset timer\nwait until <(timer) = 4>\nsay [Four!]', a: ['The timer can jump over exactly 4', 'The timer counts only up to 3', 'The timer stops at the wait block', 'The timer must be shown on stage'], why: 'It may go from 3.99 to 4.02. Test timer > 4.' },
    { l: 2, q: 'What does the sprite say after 7.5 seconds?', code: 'reset timer\nforever\n  say ([ceiling] of ((10) - (timer)))\nend', prove: ['s("Cat").saying', 7.4], a: ['3', '7', '10', '2'], why: '10 - 7.5 is 2.5, and ceiling rounds it up to 3.' },
    { l: 2, q: 'What is error when time is 4.2?', code: 'set [time] to 4.2\nset [error] to ([abs] of ((time) - 6))', a: ['1.8', '-1.8', '4.2', '10.2'], why: '4.2 - 6 is -1.8, and abs takes the minus sign away.' },
    { l: 2, q: 'Which job needs the timer block and not a countdown with wait 1?', a: ['Measuring a jump to 0.01 seconds', 'Showing ten seconds going down', 'Taking 5 seconds for a mistake', 'Ending a round after a minute'], why: 'Whole-second steps are too rough for a measurement with decimals.' },
    { l: 3, q: 'A race shows the finish time, but the number keeps rising. What is the fix?', code: 'wait until <touching [Finish] ?>\nforever\n  say (join [Time: ] (timer))\nend', a: ['Copy the timer once and say the copy', 'Reset the timer inside the loop', 'Hide the timer from the stage', 'Say the time for only one second'], why: 'The loop reads the running timer again and again. A copy stays as it is.' },
    { l: 3, q: 'Two runners share the project. The second one starts later and also resets the timer. What goes wrong?', a: ['The first runner gets a time that is too short', 'The second runner gets a time that is too long', 'Both of the runners get no time at all', 'The timer runs at double speed from then on'], why: 'The reset throws away the seconds that the first one already ran. Store start times and subtract.' },
    { l: 3, q: 'What is average?', code: 'set [sum] to 0\nset [n] to 0\nrepeat 4\n  change [n] by 1\n  change [sum] by ((n) * 3)\nend\nset [average] to ((sum) / (n))', prove: ['v("average")'], a: ['7.5', '30', '3', '12'], why: '3 + 6 + 9 + 12 is 30, and 30 / 4 is 7.5.' },
    { l: 3, q: 'A blink lasts 0.5 seconds and starts every 2 seconds. Which test is true during the blink?', a: ['(timer mod 2) < 0.5', '(timer mod 0.5) < 2', '(timer / 2) < 0.5', 'timer = 0.5'], why: 'timer mod 2 runs from 0 to 2 again and again, and is below 0.5 at the start of each turn.' },
    { l: 3, q: 'A player holds space all the time and gets a perfect reaction of 0. How do you stop this?', a: ['Wait until the key is up before each round', 'Reset the timer two times in a row', 'Pick a longer random delay each time', 'Round the reaction to a whole second'], why: 'The key must be let go first, so holding it can never count as a reaction.' }
  ]
}
