const bar = (name, value, max, x0, sign) => ({ name, from: 'Paddle', x: x0, y: -158, size: 200, vars: { shown: 100, percent: 100 }, code: `
when green flag clicked
show
set [shown] to 100
clear graphic effects
forever
  set [percent] to ((${value}) / (${max}) * 100)
  change [shown] by (((percent) - (shown)) / 5)
  go to x: ((${x0}) ${sign} ((100) - (shown)) * 1.76) y: -158
  if <(percent) < 30> then
    set [color] effect to 135
  else
    if <(percent) < 60> then
      set [color] effect to 165
    else
      set [color] effect to 0
    end
  end
  if <(shown) < 1> then
    hide
  else
    show
  end
end`.replace(`((${value}) / (${max}) * 100)`, `(((${value}) / (${max})) * 100)`).replace(`((${x0}) ${sign} ((100) - (shown)) * 1.76)`, `((${x0}) ${sign} (((100) - (shown)) * 1.76))`) })
export default {
  id: 'L2S8', title: 'Health bars', concept: 'Turning a number into a picture with percent',
  goals: ['I can turn any value into percent of its maximum.', 'I can make a sprite show that percent by size or position.', 'I can change the color of a bar when the value gets low.'],
  hook: 'Your tablet does not write "2,140 of 5,000 units left". It draws a small battery, and one look is enough. How does a number become a picture?',
  explain: [
    "60 health sounds like a lot. Is it? It depends on the maximum. **Percent** makes values comparable: divide by the maximum and multiply by 100. 60 of 80 is 75 percent, but 60 of 300 is only 20.",
    "A picture needs a **formula** that turns the percent into a size or a place. A plant with size 40 + percent * 0.6 is 40 at zero health and 100 at full health. For a bar, slide a long sprite sideways: at 100 percent it is all visible, at 50 percent half of it has slid off the stage.",
    "**Color** is the fastest signal. Green when things are fine, yellow in the middle, red under 30 percent. To make a bar move smoothly, do not jump to the new value: go a fifth of the way in each run of the loop."
  ],
  why: 'Loading bars, batteries, fuel gauges and boss health all use the same idea: value, maximum, percent, picture.',
  blocks: ['() / ()', '() * ()', 'set size to () %', 'set x to ()', '() < ()', 'set () effect to ()'],
  examples: [
    { title: 'Percent', code: 'set [energy] to 45\nset [max] to 60\nset [percent] to (((energy) / (max)) * 100)\nsay (join (round (percent)) [ %])', note: 'It says 75 %. Rounding keeps the text short.' },
    { title: 'Size from percent', code: 'forever\n  set size to ((40) + ((percent) * 0.6)) %\nend', note: 'The + 40 stops the sprite from shrinking to nothing.' },
    { title: 'Smooth change', code: 'forever\n  change [shown] by (((real) - (shown)) / 5)\nend', note: 'shown runs after real: quickly at first, then more and more slowly.' }
  ],
  vocab: ['Percent: how many out of 100.', 'Maximum: the biggest value that is possible.', 'Health bar: a picture that shows how much health is left.', 'Formula: a sum that turns one value into another.'],
  teach: ['Hold up a paper strip as a bar and hide a part of it behind a book. Ask for the percent that is still visible.', 'Work out 30 of 40 and 30 of 120 in percent. Which hero is in trouble?', 'Build the formula for the size and test it with 0, 50 and 100. The two ends tell you if it is right.', 'Slide a bar sprite to the left in steps and note the x for each percent. Find the rule together.'],
  watch: ['The bar uses health itself, not percent, so it breaks when the maximum changes. Divide by the maximum first.', 'Size gets very close to 0 and the sprite seems to be gone. Add a smallest size in the formula.', 'The value goes below 0 or above the maximum and the bar slides the wrong way. Keep the value inside its limits.'],
  ask: ['What is 20 of 80 in percent? 25.', 'Which two values test a formula best? 0 and 100 percent.', 'Why use color as well as length? You can see it without looking straight at the bar.'],
  support: 'Make a table with health, maximum and percent. The child fills three rows with a calculator before touching any blocks.',
  stretch: 'Add a white copy of the bar behind the colored one that follows more slowly, so that you can see the last damage.',
  homework: 'Find three things at home that show a value as a picture: a battery, a thermometer, a tank. What is the maximum of each?',
  easy: {
    title: 'Plant Health', story: 'This young tree is thirsty. It has room for 80 units of water, and the sun takes some of it every moment.', how: 'Click the glass to water the tree. Keep it alive for 5 days. A glass needs a moment to fill up again.',
    backdrops: ['Farm'], vars: { water: 60, max: 80, percent: 75, days: 0, full: 1 }, show: ['percent', 'days'],
    stage: { code: `
when green flag clicked
set [days] to 0
set [water] to 60
wait 0.1 seconds
repeat until <<(water) < 1> or <(days) = 5>>
  repeat 20
    wait 0.3 seconds
    change [water] by -1.5
    if <(water) < 0> then
      set [water] to 0
    end
  end
  if <(water) > 0> then
    change [days] by 1
  end
end` },
    sprites: [
      { name: 'Tree', from: 'Tree1', x: 20, y: -20, size: 85, sounds: ['Win', 'Lose'], code: `
when green flag clicked
clear graphic effects
set [max] to 80
wait 0.1 seconds
repeat until <<(water) < 1> or <(days) = 5>>
  set [percent] to (round (((water) / (max)) * 100))
  set size to ((40) + ((percent) * 0.6)) %
  if <(percent) < 30> then
    set [color] effect to -35
    say [So thirsty...]
  else
    set [color] effect to 0
    say (join (percent) [ %])
  end
end
set [percent] to (round (((water) / (max)) * 100))
if <(days) = 5> then
  start sound [Win]
  say [Five days! Look how I have grown.]
else
  start sound [Lose]
  set [brightness] effect to -40
  say [I dried out. Press the flag for a new seed.]
end` },
      { name: 'Glass', from: 'Glass Water', x: -170, y: -110, size: 85, sounds: ['Water Drop'], code: `
when green flag clicked
set [full] to 1
forever
  if <(full) = 1> then
    switch costume to [glass water-a]
  else
    switch costume to [glass water-b]
    wait 2 seconds
    set [full] to 1
  end
end

when this sprite clicked
if <<(full) = 1> and <(water) > 0>> then
  set [full] to 0
  start sound [Water Drop]
  change [water] by 15
  if <(water) > (max)> then
    set [water] to (max)
  end
end` }
    ],
    steps: [
      { title: 'Water runs out', do: 'On the stage, take 1.5 units of water away every 0.3 seconds, but never go below 0. After 20 times one day is over.' },
      { title: 'Percent', do: 'The tree works out water divided by max, times 100, and rounds it.', code: 'set [percent] to (round (((water) / (max)) * 100))' },
      { title: 'A picture of the number', do: 'Set the size from the percent: 40 at 0 percent and 100 at 100 percent.', code: 'set size to ((40) + ((percent) * 0.6)) %' },
      { title: 'Warning color', do: 'Under 30 percent the leaves change color and the tree complains.' },
      { title: 'The glass', do: 'A click adds 15 units, but never more than max. Then the glass is empty for 2 seconds.' },
      { title: 'Endings', do: 'Five days win. At 0 water the tree dries out.' }
    ],
    play: [['wait', 0.2], ['is', 'v("percent") === 75 && Math.round(s("Tree").size) === 85', '60 of 80 is 75 percent'], ['shot'], ['set', 'water', 40], ['wait', 0.1], ['is', 'v("percent") > 46 && v("percent") <= 50 && s("Tree").size < 71', 'half full is smaller'], ['set', 'water', 75], ['click', 'Glass'], ['is', 'v("water") > 77 && v("water") <= 80 && v("full") === 0', 'never above the maximum'], ['set', 'water', 40], ['click', 'Glass'], ['is', 'v("water") <= 40', 'an empty glass gives nothing'], ['set', 'water', 20], ['wait', 0.1], ['is', 's("Tree").saying.includes("thirsty")', 'warns under 30 percent'], ['set', 'water', 80], ['set', 'days', 4], ['wait', 8], ['is', 'v("days") === 5 && s("Tree").saying.includes("Five days")', 'five days win'], ['flag'], ['is', 'v("days") === 0 && v("water") === 60', 'resets'], ['wait', 18], ['is', 'v("water") === 0 && s("Tree").saying.includes("dried") && v("percent") === 0', 'without water it dries out']]
  },
  tough: {
    title: 'Monster Duel', story: 'Rex and Spike settle an old question tonight: who is the greatest show monster? They take turns with tail swings and mighty roars until one of them needs a nap.', how: 'Your turn: A is a safe tail swing, B is a mighty roar that fails half of the time, H eats a snack. You have 3 snacks.',
    backdrops: ['Spotlight'], vars: { hp: 120, hpMax: 120, foe: 180, foeMax: 180, turn: 'me', snacks: 3, foeSnack: 1, power: 0 }, show: ['snacks', 'turn'],
    sprites: [
      bar('Rex Bar', 'hp', 'hpMax', -146, '-'), bar('Spike Bar', 'foe', 'foeMax', 146, '+'),
      { name: 'Spike', from: 'Dinosaur2', x: 130, y: -50, size: 110, rot: 'left-right', dir: -90, costumes: ['dinosaur2-a', 'dinosaur2-b', 'dinosaur2-c', 'dinosaur2-d'], sounds: ['Growl', 'Bite', 'Snoring'], code: `
when green flag clicked
set [foeMax] to 180
set [foe] to 180
set [foeSnack] to 1
go to x: 130 y: -50
point in direction -90
set [brightness] effect to 0
say []
wait 0.1 seconds
repeat until <(turn) = [over]>
  if <(turn) = [foe]> then
    wait 0.8 seconds
    if <<(foe) < ((foeMax) * 0.3)> and <(foeSnack) = 1>> then
      set [foeSnack] to 0
      start sound [Bite]
      change [foe] by 40
      say [Yum! Plus 40.] for 1 seconds
    else
      next costume
      glide 0.15 secs to x: 40 y: -50
      set [power] to (pick random 12 to 24)
      start sound [Growl]
      change [hp] by ((0) - (power))
      glide 0.25 secs to x: 130 y: -50
      say (join [Take that! ] (power)) for 1 seconds
    end
    if <(hp) < 1> then
      set [hp] to 0
      set [turn] to [over]
      say [I am the show monster!]
    else
      set [turn] to [me]
    end
  end
end
if <(foe) < 1> then
  start sound [Snoring]
  set [brightness] effect to -30
  say [Zzz... good show...]
end` },
      { name: 'Rex', from: 'Dinosaur5', x: -130, y: -50, size: 110, rot: 'left-right', costumes: ['Dinosaur5-a', 'Dinosaur5-b', 'Dinosaur5-c', 'Dinosaur5-d'], sounds: ['Boing', 'Crazy Laugh', 'Chomp', 'Win', 'Snoring', 'Oops'], code: `
when green flag clicked
set [hpMax] to 120
set [hp] to 120
set [snacks] to 3
set [turn] to [me]
go to x: -130 y: -50
set [brightness] effect to 0
switch costume to [Dinosaur5-a]
say [A: tail swing, B: roar, H: snack]

when [a] key pressed
if <(turn) = [me]> then
  set [turn] to [busy]
  say []
  next costume
  glide 0.15 secs to x: -40 y: -50
  set [power] to (pick random 14 to 20)
  start sound [Boing]
  change [foe] by ((0) - (power))
  glide 0.25 secs to x: -130 y: -50
  say (join [Tail swing! ] (power)) for 1 seconds
  if <(foe) < 1> then
    set [foe] to 0
    set [turn] to [over]
    start sound [Win]
    say (join [I win with ] (join (round (((hp) / (hpMax)) * 100)) [ % health!]))
  else
    set [turn] to [foe]
  end
end

when [b] key pressed
if <(turn) = [me]> then
  set [turn] to [busy]
  if <(pick random 1 to 2) = 1> then
    start sound [Crazy Laugh]
    change size by 20
    change [foe] by -38
    say [ROAR! 38] for 1 seconds
    change size by -20
  else
    start sound [Oops]
    say [Roa... cough, cough] for 1 seconds
  end
  if <(foe) < 1> then
    set [foe] to 0
    set [turn] to [over]
    start sound [Win]
    say (join [I win with ] (join (round (((hp) / (hpMax)) * 100)) [ % health!]))
  else
    set [turn] to [foe]
  end
end

when [h] key pressed
if <<(turn) = [me]> and <(snacks) > 0>> then
  set [turn] to [busy]
  start sound [Chomp]
  change [snacks] by -1
  change [hp] by 45
  if <(hp) > (hpMax)> then
    set [hp] to (hpMax)
  end
  say [Delicious!] for 1 seconds
  set [turn] to [foe]
end

when green flag clicked
wait 0.1 seconds
wait until <<(turn) = [over]> and <(hp) = 0>>
start sound [Snoring]
set [brightness] effect to -30
say [Zzz... next time...]` }
    ],
    steps: [
      { title: 'Values', do: 'Each monster has a value and a maximum: hp and hpMax, foe and foeMax. Reset both on the flag.' },
      { title: 'A bar that slides', do: 'Work out the percent. At 100 the bar sits fully on the stage. For each percent less, it slides 1.76 steps towards the edge.', code: 'set [percent] to (((hp) / (hpMax)) * 100)' },
      { title: 'Smooth and colorful', do: 'Let shown run after percent, a fifth of the way each time. Use one color effect under 60 percent and another under 30.', code: 'change [shown] by (((percent) - (shown)) / 5)' },
      { title: 'Your moves', do: 'The keys work only while turn is me. The tail always hits, the roar is strong but fails half of the time.' },
      { title: 'Snacks', do: 'A snack gives 45 health but never more than the maximum. Three snacks are all you have.' },
      { title: 'The opponent', do: 'When turn is foe, Spike thinks for a moment and attacks. Under 30 percent it eats its only snack.' },
      { title: 'The end', do: 'Check after each hit. Set the loser to exactly 0, turn to over, and tell the winner\'s health in percent.' }
    ],
    hints: ['Set turn to busy as soon as a key is accepted, or a fast player attacks twice.', 'The second bar uses the same script with plus in place of minus, because it slides to the right.', 'Test the bars alone first: set hp by hand to 120, 60, 30 and 0 and look at the place and the color.'],
    play: [['wait', 0.5], ['is', 'v("hp") === 120 && v("foe") === 180 && v("turn") === "me"', 'starts'], ['is', 'Math.abs(s("Rex Bar").x + 146) < 2 && s("Rex Bar").visible', 'a full bar'], ['set', 'hp', 60], ['wait', 1], ['is', 'Math.abs(s("Rex Bar").x + 234) < 4', 'half of the bar is off the stage'], ['set', 'hp', 90], ['set', 'foe', 100], ['wait', 1], ['key', 'a'], ['wait', 0.5], ['is', 'v("foe") <= 86 && v("foe") >= 80 && v("turn") === "busy"', 'tail swing hits'], ['key', 'b'], ['is', 'v("foe") >= 80', 'no second attack in the same turn'], ['shot'], ['wait', 4], ['is', 'v("turn") === "me" && v("hp") < 90', 'the opponent answers'], ['set', 'hp', 100], ['key', 'h'], ['is', 'v("hp") === 120 && v("snacks") === 2', 'a snack stops at the maximum'], ['wait', 4], ['set', 'foe', 40], ['key', 'h'], ['wait', 2.2], ['is', 'v("foe") === 80 && v("foeSnack") === 0', 'the opponent eats when low'], ['wait', 2], ['is', 'v("turn") === "me"', 'my turn'], ['set', 'foe', 5], ['set', 'hp', 60], ['key', 'a'], ['wait', 1.8], ['is', 'v("turn") === "over" && v("foe") === 0 && s("Rex").saying === "I win with 50 % health!"', 'win in percent'], ['wait', 1.5], ['is', '!s("Spike Bar").visible', 'an empty bar is gone'], ['flag'], ['wait', 0.5], ['is', 'v("foe") === 180 && v("snacks") === 3 && s("Spike Bar").visible', 'resets'], ['set', 'hp', 3], ['key', 'a'], ['wait', 4], ['is', 'v("turn") === "over" && v("hp") === 0 && s("Spike").saying.includes("show monster")', 'loses']]
  },
  questions: [
    { l: 1, q: 'How do you turn a value into percent of its maximum?', a: ['Divide by the maximum, times 100', 'Add the maximum, minus 100', 'Times the maximum, minus 100', 'Take it away from the maximum'], why: '45 of 60: 45 / 60 is 0.75, and times 100 is 75.' },
    { l: 1, q: 'Why do health bars often turn red?', a: ['To warn that health is low', 'To show that health is full', 'To make the monsters angry', 'To save space on the stage'], why: 'A change of color is noticed at once, even in a busy game.' },
    { l: 1, q: 'What does 100 percent health mean?', a: ['Health is at its maximum', 'Health is exactly 100', 'Health is about to end', 'Health cannot be lost'], why: 'If the maximum is 40, then 40 health is 100 percent.' },
    { l: 1, q: 'Which of these shows a value as a picture?', a: ['A battery symbol', 'A list of names', 'A green flag', 'A sound effect'], why: 'The filled part of the battery stands for a number.' },
    { l: 2, q: 'What is percent?', code: 'set [fuel] to 18\nset [max] to 72\nset [percent] to (((fuel) / (max)) * 100)', prove: ['v("percent")'], a: ['25', '18', '54', '400'], why: '18 is a quarter of 72.' },
    { l: 2, q: 'What is the size when percent is 0?', code: 'set [percent] to 0\nset [result] to ((25) + ((percent) * 0.5))', prove: ['v("result")'], a: ['25', '0', '50', '75'], why: 'The product is 0, so only the smallest size of 25 is left.' },
    { l: 2, q: 'Hero A has 50 of 200 health and hero B has 30 of 40. Who is in more danger?', a: ['A, with 25 percent', 'B, with 30 percent', 'B, with 75 percent', 'Both, with 50 percent'], why: 'A has 25 percent and B has 75 percent, although 50 is more than 30.' },
    { l: 2, q: 'A bar is 200 steps wide. How far must it slide off the stage at 70 percent?', a: ['60', '70', '140', '30'], code: 'set [percent] to 70\nset [slide] to ((100 - (percent)) * 2)', prove: ['v("slide")'], why: '30 percent is missing, and each percent is 2 steps wide.' },
    { l: 2, q: 'What is mood?', code: 'set [health] to 21\nset [max] to 70\nset [percent] to (((health) / (max)) * 100)\nif <(percent) < 30> then\n  set [mood] to [red]\nelse\n  set [mood] to [green]\nend', proof: 'set [health] to 21\nset [max] to 70\nset [percent] to (round (((health) / (max)) * 100))\nif <(percent) < 30> then\n  set [mood] to [red]\nelse\n  set [mood] to [green]\nend', prove: ['v("mood")'], a: ['green', 'red', '30', '21'], why: '21 of 70 is 30 percent, and 30 is not less than 30.' },
    { l: 3, q: 'A bar fits a hero with 100 health. For a boss with 500 health it is far too long. What is the best fix?', code: 'forever\n  set size to (health) %\nend', a: ['Use percent of the maximum', 'Give the boss only 100 health', 'Take 400 away from the size', 'Make a second, bigger stage'], why: 'Percent always lies between 0 and 100, for every maximum.' },
    { l: 3, q: 'What is shown at the end?', code: 'set [real] to 40\nset [shown] to 100\nrepeat 2\n  change [shown] by (((real) - (shown)) / 2)\nend', prove: ['v("shown")'], a: ['55', '40', '70', '85'], why: 'It goes half of the way each time: 100, 70, 55.' },
    { l: 3, q: 'After a heal the bar shows 130 percent. What was forgotten?', a: ['A check against the maximum', 'A wait after the healing', 'A second color for the bar', 'A round block for the percent'], why: 'If health is above the maximum, set it to the maximum.' },
    { l: 3, q: 'Size should be 20 at 0 percent and 120 at 100 percent. Which formula is right?', a: ['20 + percent', '120 - percent', '20 * percent', '20 + (percent * 1.2)'], why: 'Test both ends: 20 + 0 is 20 and 20 + 100 is 120.' },
    { l: 3, q: 'The hero has 0 health, but the bar still shows a thin strip at the edge. Why?', a: ['Scratch keeps part of a sprite on the stage', 'The percent can never become exactly 0', 'The color effect draws an extra strip', 'The bar is touching the mouse pointer'], why: 'A sprite cannot leave the stage completely, so hide the bar when it is empty.' }
  ]
}
