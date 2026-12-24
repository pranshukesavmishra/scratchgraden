const tool = (name, from, n, y, size, sound, extra = {}) => ({ name, from, x: -120 + n * 60, y, size, sounds: [sound, 'Oops'], ...extra, code: `
when green flag clicked
hide
wait 0.1 seconds
forever
  wait until <(job) = 1>
  show
  wait until <(job) = 0>
end

when green flag clicked
forever
  glide ${(0.9 + n * 0.15).toFixed(2)} secs to x: (pick random -190 to 190) y: ${y}
end

when this sprite clicked
if <(job) = ${n}> then
  start sound [${sound}]
  hide
  change [job] by 1
else
  start sound [Oops]
  change [time] by -3
end` })
// warm-up helpers
const gem44 = (n, look, x, y, dir) => ({ name: look[0].toUpperCase() + look.slice(1) + ' Gem', from: 'Jewel', costumes: [look], x, y, dir, size: 105, rot: "don't rotate", sounds: ['Collect', 'Oops'], code: `
when green flag clicked
go to x: ${x} y: ${y}
point in direction ${dir}
wait 0.1 seconds
forever
  move ${(1 + n * 0.3).toFixed(1)} steps
  if on edge, bounce
  if <touching [Chip] ?> then
    if <(part) = [play]> then
      if <(want) = ${n}> then
        start sound [Collect]
        change [points] by 1
        set [want] to (after)
        set [after] to (pick random 1 to 4)
      else
        start sound [Oops]
        change [time] by -2
      end
      repeat until <(distance to [Chip]) > 130>
        go to x: (pick random -210 to 210) y: (pick random -150 to 70)
      end
    end
  end
end` })
// end of warm-up helpers
export default {
  id: 'L1S44', title: 'Score, time and challenge', concept: 'A countdown that turns spare time into points',
  goals: ['I can build a countdown with a variable and wait 1 second.', 'I can take time away for a mistake.', 'I can turn the seconds that are left into points.'],
  hook: 'Set a kitchen timer for 60 seconds and try to put on your shoes, coat and hat. Suddenly an easy job is exciting. What did the timer change?',
  explain: [
    "A **countdown** is a variable that starts at the time limit and goes down by 1 after every **wait 1 seconds**. A **repeat until** the time is 0 keeps it going, and the code below the loop runs at the moment when time is up.",
    "Because time is just a variable, any script can change it. A mistake can cost 3 seconds, and a bonus can give some back. Then time may jump from 2 to -1 and miss 0 completely, so test for **less than 1**, not for exactly 0.",
    "**Leftover seconds** make a second goal. Finish the job, stop the clock, and set the score to the time that is left. Now players do not just want to finish. They want to finish faster than last time."
  ],
  why: 'A clock turns the easiest task into a challenge, and it makes people want one more try.',
  blocks: ['wait () seconds', 'change () by ()', 'repeat until <>', '() < ()', 'set () to ()', 'say ()'],
  examples: [
    { title: 'Countdown', code: 'when green flag clicked\nset [time] to 10\nrepeat until <(time) < 1>\n  wait 1 seconds\n  change [time] by -1\nend\nsay [Ding!]', note: 'Everything below the loop happens when time runs out.' },
    { title: 'A mistake costs time', code: 'when this sprite clicked\nif <(door) = [right]> then\n  change [score] by 1\nelse\n  change [time] by -5\nend', note: 'The countdown goes on from the lower number.' },
    { title: 'Spare seconds', code: 'when green flag clicked\nwait until <(boxes) = 6>\nset [bonus] to (time)\nchange [score] by (bonus)', note: 'The copy in bonus does not change, even if the clock goes on.' }
  ],
  vocab: ['Countdown: a number that shrinks to zero as time passes.', 'Penalty: something you lose because of a mistake.', 'Time bonus: points for the seconds you did not need.'],
  teach: ['Count down from 10 aloud while a child stacks cups. Ask what else you could do with the seconds that are left.', 'Build the countdown and watch the number. Then swap the wait and the change, and look at when the first second goes.', 'Click a block that changes time by -3 when only 2 seconds are left. A test for exactly 0 now runs for ever. Fix it with less than 1.', 'Talk about the difference between points for each thing and points for spare time.'],
  watch: ['The wait is missing, so the countdown is over in a blink. Each second needs its own wait.', 'The clock still runs after the job is done and eats the bonus. Copy the time first, or stop the clock.', 'Two countdown scripts run at once and time falls by 2. Keep the clock in one place, on the stage.'],
  ask: ['Why test for less than 1 and not for 0? Because a penalty can jump over 0.', 'Where does the "time is up" code go? Right below the countdown loop.', 'How do you reward a fast player? Turn the seconds that are left into points.'],
  support: 'Let the child read the countdown as a sentence: "wait a second, take one away, again until nothing is left", and place one block for each part.',
  stretch: 'Make a red alert: in the last 5 seconds the clock ticks and the car changes color.',
  homework: 'Time yourself packing your school bag on three days. Which rule would make it a fair game: points for time, or points for things packed?',
  easy: {
    title: 'Beat the Bell', story: 'The evening bell will ring in 30 seconds. Chip must bring the gems in exactly the order on the board. A wrong gem costs 2 seconds. A little clock gives you 4 seconds back, if you catch it in time.', how: 'Move the mouse, Chip flies after it. The large gem is wanted now, the small one comes next. Press space for a new round.',
    backdrops: ['Soft Sunset'], vars: { part: 'play', time: 30, points: 0, want: 1, after: 2, best: 0 }, show: [{ name: 'points', x: 6, y: 6 }, { name: 'best', x: 6, y: 34 }],
    stage: { sounds: ['Clock Ticking'], code: `
when green flag clicked
forever
  set [points] to 0
  set [time] to 30
  set [want] to (pick random 1 to 4)
  set [after] to (pick random 1 to 4)
  set [part] to [play]
  repeat until <(time) < 1>
    wait 1 seconds
    change [time] by -1
    if <(time) < 6> then
      start sound [Clock Ticking]
    end
  end
  set [time] to 0
  set [part] to [end]
  if <(points) > (best)> then
    set [best] to (points)
  end
  wait 1 seconds
  wait until <key [space] pressed?>
end` },
    sprites: [
      { name: 'Board', from: 'Text Card', costumes: ['wide'], x: -8, y: 146, size: 46 },
      { name: 'Wanted', from: 'Jewel', costumes: ['pink', 'blue', 'green', 'gold'], x: -42, y: 147, size: 100, give: 'when green flag clicked\nforever\n  switch costume to (want)\nend' },
      { name: 'Next', from: 'Jewel', costumes: ['pink', 'blue', 'green', 'gold'], costume: 'blue', x: 24, y: 146, size: 62, give: 'when green flag clicked\nset [ghost] effect to 25\nforever\n  switch costume to (after)\nend' },
      { name: 'Time Bar', from: 'Meter', costume: 'm20', x: -186, y: 88, size: 92, give: `
when green flag clicked
forever
  if <(time) > 29> then
    switch costume to [m20]
  else
    switch costume to ((round (((time) * 20) / 30)) + 1)
  end
end` },
      { name: 'Bell', x: 184, y: 128, size: 78, sounds: ['Ship Bell'], code: `
when green flag clicked
point in direction 90
wait 0.1 seconds
forever
  if <(part) = [end]> then
    repeat 3
      start sound [Ship Bell]
      glide 0.15 secs to x: 172 y: 128
      glide 0.15 secs to x: 196 y: 128
      wait 0.3 seconds
    end
    go to x: 184 y: 128
    wait until <(part) = [play]>
  end
  if <(time) < 6> then
    turn right 15 degrees
    wait 0.12 seconds
    turn left 15 degrees
    wait 0.12 seconds
  end
end` },
      gem44(1, 'pink', -150, 40, 90), gem44(2, 'blue', 120, -20, -90), gem44(3, 'green', -90, -80, -90), gem44(4, 'gold', 60, -140, 90),
      { name: 'Clock', from: 'Beat', costumes: ['target'], x: 170, y: -100, size: 95, rot: "don't rotate", sounds: ['Fairydust'], code: `
when green flag clicked
hide
wait 0.1 seconds
forever
  wait (pick random 4 to 7) seconds
  if <(part) = [play]> then
    go to x: (pick random -200 to 200) y: (pick random -150 to 60)
    show
    set [left] to 90
    repeat until <(left) = 0>
      change [left] by -1
      if <touching [Chip] ?> then
        start sound [Fairydust]
        change [time] by 4
        set [left] to 0
      end
    end
    hide
  end
end`, vars: { left: 0 } },
      { name: 'Clock Hand', from: 'Needle', costumes: ['long'], x: 170, y: -100, size: 17, give: `
when green flag clicked
hide
forever
  go to [Clock]
  turn right 4 degrees
  if <([left] of [Clock]) > 0> then
    show
  else
    hide
  end
end` },
      { name: 'Chip', x: -20, y: 10, size: 82, costumes: ['chip-a', 'chip-b'], rot: 'left-right', give: `
when green flag clicked
go to x: 0 y: 0
forever
  if <(distance to [mouse-pointer]) > 6> then
    point towards [mouse-pointer]
    move ((distance to [mouse-pointer]) / 7) steps
  end
end

when green flag clicked
forever
  next costume
  wait 0.1 seconds
end

when green flag clicked
say []
wait 0.1 seconds
forever
  wait until <(part) = [end]>
  say (join (join (points) [ gems! Best: ]) (best))
  wait until <(part) = [play]>
  say []
end` }
    ],
    steps: [
      { title: 'Beat the clock', do: 'The stage sets time to 30 and takes 1 away every second. Below 6 it ticks. When time is under 1, part becomes end and the best score is kept.' },
      { title: 'The right gem', do: 'The pink gem is number 1. When it touches Chip and want is 1, it gives a point. Then after moves up to want, and after gets a new random number.', code: 'set [want] to (after)\nset [after] to (pick random 1 to 4)' },
      { title: 'The wrong gem', do: 'In the else part, a wrong gem takes 2 seconds. In both cases the gem must jump far away, or it would count again and again.', code: 'repeat until <(distance to [Chip]) > 130>\n  go to x: (pick random -210 to 210) y: (pick random -150 to 70)\nend' },
      { title: 'Four gems, one script', do: 'Copy the script to the blue, green and gold gem. Change only the number of the gem and its speed.' },
      { title: 'Bonus clock', do: 'Now and then a clock shows up for 90 short steps. If Chip touches it, time grows by 4 and the clock is gone at once.' },
      { title: 'The bell', do: 'In the last seconds the bell shakes, at the end it rings three times. Play three rounds: do you take the far clock, or the next gem?' }
    ],
    play: [['is', '(window.rnd44 ??= Math.random, Math.random = () => 0.5, v("part") === "play" && v("points") === 0)', 'the round starts'], ['flag'], ['wait', 1], ['is', 'v("time") === 29 || v("time") === 28', 'the time runs'], ['mouse', -100, -130], ['wait', 1], ['set', 'want', 1], ['set', 'after', 3], ['put', 'Pink Gem', -100, -130], ['wait', 0.2], ['is', 'v("points") === 1 && v("want") === 3 && Math.hypot(s("Pink Gem").x + 100, s("Pink Gem").y + 130) > 100', 'the wanted gem gives one point and jumps away'], ['is', '(window.t44 = v("time"), true)', 'time now'], ['put', 'Blue Gem', -100, -130], ['wait', 0.15], ['is', 'v("points") === 1 && v("time") <= window.t44 - 2 && v("time") >= window.t44 - 3', 'a wrong gem costs 2 seconds'], ['mouse', 60, 30], ['wait', 1.3], ['shot'], ['mouse', -200, 60], ['wait', 1], ['is', '(window.t44 = 0, true)', ''], ['wait', 1.6], ['is', 's("Clock").visible', 'a bonus clock comes'], ['mouse', 0, -45], ['is', '(window.t44 = v("time"), true)', ''], ['wait', 1.2], ['is', 'v("time") > window.t44 && !s("Clock").visible', 'the clock gives time back'], ['set', 'time', 2], ['wait', 3.2], ['is', 'v("part") === "end" && v("time") === 0 && v("best") >= 1 && s("Chip").saying.includes("gems")', 'the bell ends the round'], ['key', 'space', 0.1], ['wait', 0.3], ['is', 'v("part") === "play" && v("points") === 0 && v("time") === 30', 'space starts a new round'], ['flag'], ['is', 'v("points") === 0 && v("part") === "play" && s("Chip").saying === ""', 'the flag too'], ['is', '(Math.random = window.rnd44, true)', 'end']]
  },
  tough: {
    title: 'Pit Stop', story: 'Two green race cars roll into your garage. Each one needs the same four jobs in the same order, and the tools will not keep still.', how: 'Click the tools in order: broom, water, bananas for the driver, key. A wrong tool costs 3 seconds. Leftover seconds are your points.',
    backdrops: ['Night City With Street'], vars: { time: 40, job: 0, cars: 0, state: 'racing' }, show: ['time', 'cars'],
    stage: { code: `
when green flag clicked
set [time] to 40
wait until <(job) = 1>
repeat until <(time) < 1>
  wait 1 seconds
  if <(state) = [racing]> then
    change [time] by -1
  end
end
if <(state) = [racing]> then
  set [time] to 0
  set [state] to [late]
end` },
    sprites: [
      { name: 'Car', from: 'Convertible 2', x: 60, y: -95, size: 130, rot: "don't rotate", sounds: ['Car Vroom'], code: `
when green flag clicked
set [state] to [racing]
set [job] to 0
set [cars] to 0
repeat 2
  go to x: 235 y: -95
  show
  glide 1 secs to x: 60 y: -95
  set [job] to 1
  wait until <(job) = 5>
  set [job] to 0
  change [cars] by 1
  if <(cars) = 2> then
    if <(state) = [racing]> then
      set [state] to [done]
    end
  end
  start sound [Car Vroom]
  glide 1 secs to x: -235 y: -95
  hide
end` },
      tool('Broom', 'Broom', 1, 140, 45, 'Scrambling Feet'),
      tool('Water', 'Glass Water', 2, 90, 45, 'Water Drop', { costumes: ['glass water-a'] }),
      tool('Bananas', 'Bananas', 3, 45, 65, 'Bite'),
      tool('Key', 'Key', 4, 0, 90, 'Crank'),
      { name: 'Chief', from: 'Pico', x: -185, y: -105, size: 75, sounds: ['Triumph', 'Lose'], code: `
when green flag clicked
go to [front] layer
switch costume to [pico-a]
say [Broom, water, bananas, key! Remember it.] for 3 seconds

when green flag clicked
wait 0.1 seconds
wait until <not <(state) = [racing]>>
if <(state) = [done]> then
  switch costume to [pico-c]
  start sound [Triumph]
  say (join [Both cars are out! Points: ] (time))
else
  switch costume to [pico-d]
  start sound [Lose]
  say (join [Out of time. Cars fixed: ] (cars))
end
wait 4 seconds
stop [all]` }
    ],
    steps: [
      { title: 'A car arrives', do: 'The car glides in, sets job to 1 and waits until job is 5. Then it drives off and the next one comes.', code: 'set [job] to 1\nwait until <(job) = 5>' },
      { title: 'The first tool', do: 'When the broom is clicked, ask if job is 1. If yes, hide and move on to job 2. If no, take 3 seconds away.' },
      { title: 'Restless tools', do: 'Each tool glides to random x places on its own shelf for ever. It shows when a car is ready.' },
      { title: 'Copy the idea', do: 'Give the other three tools the same scripts with their own job number.' },
      { title: 'One clock', do: 'The stage counts down only while state is racing. A penalty can jump past 0, so test for less than 1.', code: 'repeat until <(time) < 1>\n  wait 1 seconds\nend' },
      { title: 'Two endings', do: 'The chief reads the order at the start. At the end the chief says the points, or how many cars were fixed.' }
    ],
    hints: ['One variable called job is enough for the order: 1 broom, 2 water, 3 bananas, 4 key, 5 finished, 0 no car.', 'Tools come back for car two because each one waits until job is 1 and then shows itself.', 'If the points keep shrinking after the win, the clock is still running. Let it count only while state is racing.'],
    play: [['is', 'v("time") === 40 && v("job") === 0 && s("Chief").saying.includes("Broom")', 'starts'], ['wait', 1.2], ['is', 'v("job") === 1 && s("Key").visible', 'the car is ready'], ['wait', 0.4], ['shot'], ['click', 'Key'], ['is', 'v("time") <= 37 && v("job") === 1 && s("Key").visible', 'a wrong tool costs 3 seconds'], ['click', 'Broom'], ['click', 'Water'], ['click', 'Bananas'], ['is', 'v("job") === 4 && !s("Bananas").visible', 'jobs go in order'], ['click', 'Key'], ['wait', 0.1], ['is', 'v("cars") === 1', 'car one is fixed'], ['wait', 2.4], ['is', 's("Broom").visible && v("job") === 1', 'car two'], ['click', 'Broom'], ['click', 'Water'], ['click', 'Bananas'], ['click', 'Key'], ['wait', 0.2], ['is', 'v("state") === "done" && s("Chief").saying.includes("Points")', 'win'], ['wait', 5], ['is', '!running() && v("time") > 25', 'the points stay'], ['flag'], ['is', 'v("time") === 40 && v("cars") === 0 && v("state") === "racing"', 'resets'], ['wait', 1.3], ['set', 'time', 2], ['click', 'Water'], ['wait', 1.2], ['is', 'v("state") === "late" && v("time") === 0 && s("Chief").saying.includes("Out")', 'a penalty past zero still ends the game']]
  },
  questions: [
    { l: 1, q: 'Which pair of blocks makes a countdown, inside a loop?', a: ['wait 1 seconds and change time by -1', 'wait 1 seconds and change time by 1', 'say time and hide the time variable', 'set time to 1 and change time by 0'], why: 'Wait one second, then take one away.' },
    { l: 1, q: 'What is a penalty in a game?', a: ['Something you lose for a mistake', 'A prize for the fastest player', 'The number of the next level', 'The very first screen you see'], why: 'Losing seconds or points is a penalty.' },
    { l: 1, q: 'What are leftover seconds good for?', a: ['Bonus points', 'New sprites', 'A slower clock', 'Louder sounds'], why: 'They reward a player who finishes early.' },
    { l: 1, q: 'Where should the main clock of a game be?', a: ['In one script only', 'In every sprite', 'In two sprites', 'In the title text'], why: 'With several clocks, time would fall too fast.' },
    { l: 2, q: 'How long does this script take, in seconds?', code: 'set [time] to 30\nrepeat until <(time) = 0>\n  wait 1 seconds\n  change [time] by -2\nend', a: ['15', '30', '60', '28'], why: '2 is taken away each second, so 30 is gone after 15 seconds.' },
    { l: 2, q: 'What is score at the end?', code: 'set [time] to 9\nset [score] to 4\nchange [time] by -3\nset [score] to ((score) + (time))', prove: ['v("score")'], a: ['10', '13', '4', '6'], why: 'time is 6 after the penalty, and 4 + 6 is 10.' },
    { l: 2, q: 'The green flag was clicked 3.5 seconds ago. What does time show?', code: 'when green flag clicked\nset [time] to 15\nrepeat until <(time) < 1>\n  wait 1 seconds\n  change [time] by -1\nend', prove: ['v("time")', 3.4], a: ['12', '11', '15', '3.5'], why: 'Three full seconds have passed, so 3 was taken away.' },
    { l: 2, q: 'time holds 2 and the player makes a mistake that costs 5. What does time hold now?', a: ['-3', '0', '3', '7'], why: 'Variables can go below zero: 2 - 5 is -3.' },
    { l: 2, q: 'What does the player see when time runs out?', code: 'repeat until <(time) < 1>\n  wait 1 seconds\n  change [time] by -1\n  say [Hurry!]\nend\nsay [Stop!]', a: ['Stop!', 'Hurry!', 'Both at once', 'No bubble at all'], why: 'The block below the loop runs last and replaces the bubble.' },
    { l: 3, q: 'Penalties take 3 seconds. Sometimes this clock goes below zero and never ends. What is the best fix?', code: 'repeat until <(time) = 0>\n  wait 1 seconds\n  change [time] by -1\nend', a: ['Test if time is less than 1', 'Start the clock at 100', 'Wait 3 seconds each time', 'Remove the wait block'], why: 'A jump from 2 to -1 skips 0, but -1 is still less than 1.' },
    { l: 3, q: 'What is total at the end?', code: 'set [time] to 8\nset [total] to 0\nrepeat until <(time) < 1>\n  change [time] by -3\n  change [total] by 1\nend', prove: ['v("total")'], a: ['3', '2', '8', '4'], why: 'time goes 5, 2, -1. The third run brings it below 1.' },
    { l: 3, q: 'The player finishes with 14 seconds left but gets only 11 points. What went wrong?', a: ['The clock ran on while the win was shown', 'The score was reset on the green flag', 'The countdown started from 14 seconds', 'The bonus was added two times over'], why: 'The time was copied 3 seconds late. Copy it at once or stop the clock.' },
    { l: 3, q: 'Which rule rewards careful AND fast play?', a: ['Mistakes cost seconds, spare seconds are points', 'Every click is worth a point, right or wrong', 'The time is always 60 and is never shown', 'Everybody gets 10 points after each game'], why: 'Fast players keep seconds, and careless ones lose them.' },
    { l: 3, q: 'Two sprites both run this script. How fast does time fall?', code: 'when green flag clicked\nrepeat until <(time) < 1>\n  wait 1 seconds\n  change [time] by -1\nend', a: ['2 each second', '1 each second', '1 every 2 seconds', 'It does not fall'], why: 'Both change the same variable once per second.' }
  ]
}
