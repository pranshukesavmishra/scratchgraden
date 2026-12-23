export default {
  id: 'L1S31', title: 'Score in your game', concept: 'Which sprite changes the score, and taking points away',
  goals: ['I can decide which sprite should change the score.', 'I can let several sprites share one score.', 'I can take points away and stop the score from going below 0.'],
  hook: 'In basketball the ring decides if you get points, not the ball and not the crowd. Every game needs somebody who says: that counts!',
  explain: [
    "One score can be changed by many sprites. If the variable was made **for all sprites**, each sprite can use **change score**. The sprite that knows what happened should be the one that changes it: the duck knows that it was clicked.",
    "Change the score in **one place** for each event. If both the arrow and the target add a point for the same hit, every hit counts twice.",
    "A minus number **takes points away**: change score by -2. Under 0 looks strange in most games, so check right after it: if score < 0, set score to 0.",
    "Points can depend on how well you did. **distance to** gives the gap between two sprites as a number. A small gap earns many points, a big gap earns few."
  ],
  why: 'A score tells the player what the game cares about. Points for accuracy make people aim, points for speed make people hurry.',
  blocks: ['change () by ()', 'set () to ()', 'when this sprite clicked', 'distance to ()', 'if <> then', '() < ()', 'join () ()'],
  examples: [
    { title: 'A mistake costs points', code: 'when this sprite clicked\nstart sound [Oops]\nchange [score] by -3\nif <(score) < 0> then\n  set [score] to 0\nend', note: 'With 2 points left, the player lands on 0 and not on -1.' },
    { title: 'Closer is better', code: 'when [space] key pressed\nset [points] to 0\nif <(distance to [Hole]) < 80> then\n  set [points] to 2\nend\nif <(distance to [Hole]) < 25> then\n  set [points] to 8\nend\nchange [score] by (points)', note: 'The better case stands lower, so it replaces the smaller number.' },
    { title: 'Read out the result', code: 'when [e] key pressed\nsay (join (score) [ points today]) for 2 seconds', note: 'The value comes first, then the words.' }
  ],
  vocab: ['For all sprites: a variable that every sprite can read and change.', 'Penalty: points that are taken away.', 'Distance: how far apart two sprites are, counted in steps.', 'Rank: a title you get for your result.'],
  teach: ['Name an event, such as duck clicked. Let the child point at the sprite that should change the score and explain why.', 'Build the same point in two sprites on purpose and test it. The score jumps by two. Find the double.', 'Play until the score is -4 and ask how that would look on a scoreboard. Then add the check for 0.', 'Show the value of distance to on the stage while you drag a sprite. Mark the rings of a target with numbers.'],
  watch: ['The same hit is counted in two sprites. Keep one change block for each event.', 'The check for 0 stands above the change block, so the score can still go below 0 for a while.', 'The variable was made for this sprite only, so the other sprites cannot find it in their list.'],
  ask: ['Who should change the score when a duck is clicked? The duck, because it knows about the click.', 'Score is 1 and you lose 5. What should the player see? 0, if the check is there.', 'What does distance to tell you? How many steps lie between two sprites.'],
  support: 'Give each sprite a paper label with its value, such as +1, +3 or -2. The child copies the number into the change block of that sprite.',
  stretch: 'Give every third good click in a row double points. You need one more variable that counts the row and goes back to 0 after a mistake.',
  homework: 'Watch or remember a sport. Write down what gives points, how many, and who decides that it counts.',
  easy: {
    title: 'Duck Pond', story: 'Two ducks want a snack. Click them to feed them. The grumpy crab wants to be left alone and costs you points.', how: 'Click the slow duck for 1 point and the fast duck for 3. The crab takes 2 away.',
    backdrops: ['Pool'], vars: { score: 0 }, show: ['score'],
    sprites: [
      { name: 'Slow Duck', from: 'Duck', x: -120, y: 0, size: 65, rot: 'left-right', give: 'when green flag clicked\nset [score] to 0', code: `
when green flag clicked
go to x: -120 y: 0
forever
  point in direction 90
  glide 4 secs to x: 150 y: 0
  point in direction -90
  glide 4 secs to x: -150 y: 0
end

when this sprite clicked
start sound [duck]
change [score] by 1` },
      { name: 'Fast Duck', from: 'Duck', x: 120, y: -90, size: 45, rot: 'left-right', code: `
when green flag clicked
go to x: 120 y: -90
forever
  point in direction -90
  glide 1.3 secs to x: -180 y: (pick random -130 to -60)
  point in direction 90
  glide 1.3 secs to x: 180 y: (pick random -130 to -60)
end

when this sprite clicked
start sound [duck]
change [score] by 3` },
      { name: 'Crab', x: 0, y: -50, size: 45, sounds: ['Oops'], code: `
when green flag clicked
forever
  glide 1 secs to x: (pick random -150 to 150) y: (pick random -100 to 0)
  next costume
  wait 0.5 seconds
end

when this sprite clicked
start sound [Oops]
change [score] by -2
if <(score) < 0> then
  set [score] to 0
end
say [Hands off!] for 1 seconds` }
    ],
    steps: [
      { title: 'Let the ducks swim', do: 'Each duck glides left and right for ever. Use more seconds for the slow one and fewer for the fast one.' },
      { title: 'Give points', do: 'On each duck, use a click script that quacks and changes the score. The slow duck gives 1, the fast one 3.', code: 'when this sprite clicked\nchange [score] by 3' },
      { title: 'Add the crab', do: 'The crab wanders to random places in the pool.' },
      { title: 'Take points away', do: 'A click on the crab changes the score by -2. Then check that the score is not below 0.', code: 'if <(score) < 0> then\n  set [score] to 0\nend' }
    ],
    play: [['is', 'v("score") === 0', 'starts at 0'], ['click', 'Slow Duck'], ['is', 'v("score") === 1', 'slow duck gives 1'], ['click', 'Fast Duck'], ['is', 'v("score") === 4', 'fast duck gives 3'], ['click', 'Crab'], ['is', 'v("score") === 2 && s("Crab").saying !== ""', 'crab takes 2'], ['wait', 1.2], ['set', 'score', 1], ['click', 'Crab'], ['is', 'v("score") === 0', 'never below 0'], ['wait', 1.2], ['shot'], ['flag'], ['is', 'v("score") === 0', 'resets']]
  },
  tough: {
    title: 'Archery Day', story: 'The centaur has 10 arrows and a sight that will not hold still. The closer the arrow lands to the middle, the more points it earns.', how: 'Press space to shoot at the black cross. Gold gives 10, pink 5 and blue 1. You have 10 arrows.',
    backdrops: ['Blue Sky', 'Party'], vars: { score: 0, arrows: 10, points: 0 }, show: ['score', 'arrows'],
    sprites: [
      { name: 'Blue Ring', from: 'Ball', x: 90, y: 35, size: 430, costume: 'ball-b', code: `
when backdrop switches to [Blue Sky]
show

when backdrop switches to [Party]
hide` },
      { name: 'Pink Ring', from: 'Ball', x: 90, y: 35, size: 270, costume: 'ball-c', code: `
when backdrop switches to [Blue Sky]
show

when backdrop switches to [Party]
hide` },
      { name: 'Middle', from: 'Ball', x: 90, y: 35, size: 115, costume: 'ball-a', code: `
when backdrop switches to [Blue Sky]
show

when backdrop switches to [Party]
hide` },
      { name: 'Archer', from: 'Centaur', x: -165, y: -65, size: 70, costume: 'centaur-a', sounds: ['Triumph'], code: `
when green flag clicked
switch backdrop to [Blue Sky]
switch costume to [centaur-a]
set [score] to 0
set [arrows] to 10
say [Press space to shoot.] for 2 seconds

when green flag clicked
wait 0.5 seconds
wait until <(arrows) < 1>
switch backdrop to [Party]
switch costume to [centaur-d]
start sound [Triumph]
say (join [Bronze! Points: ] (score))
if <(score) > 29> then
  say (join [Silver! Points: ] (score))
end
if <(score) > 59> then
  say (join [Gold! Points: ] (score))
end` },
      { name: 'Sight', from: 'Button5', x: 90, y: 35, size: 45, costume: 'button5-a', code: `
when green flag clicked
go to x: 90 y: 35
show
forever
  glide (pick random 0.5 to 0.9) secs to x: (pick random -10 to 190) y: (pick random -65 to 135)
end

when backdrop switches to [Party]
hide` },
      { name: 'Arrow', from: 'Arrow1', x: -115, y: -30, size: 70, costume: 'arrow1-a', visible: false, sounds: ['Low Whoosh', 'Wood Tap', 'Tada'], code: `
when green flag clicked
hide
say []

when [space] key pressed
if <(arrows) > 0> then
  go to x: -115 y: -30
  point towards [Sight]
  show
  start sound [Low Whoosh]
  glide 0.4 secs to [Sight]
  start sound [Wood Tap]
  set [points] to 0
  if <(distance to [Middle]) < 100> then
    set [points] to 1
  end
  if <(distance to [Middle]) < 62> then
    set [points] to 5
  end
  if <(distance to [Middle]) < 27> then
    set [points] to 10
    start sound [Tada]
  end
  change [score] by (points)
  say (points) for 0.7 seconds
  hide
  change [arrows] by -1
end` }
    ],
    steps: [
      { title: 'Keep the sight moving', do: 'The black cross glides for ever to random places on and around the target, in a random time.' },
      { title: 'Shoot', do: 'When space is pressed, the arrow starts at the archer, points towards the sight, shows and glides there.', code: 'go to x: -115 y: -30\npoint towards [Sight]\nshow\nglide 0.4 secs to [Sight]' },
      { title: 'Let the ring decide', do: 'Set points to 0. Then ask three times how far the arrow is from the middle: less than 100, less than 62 and less than 27.', code: 'if <(distance to [Middle]) < 62> then\n  set [points] to 5\nend' },
      { title: 'Add the points once', do: 'After the three questions, change score by points and show the number for a moment.' },
      { title: 'Count the arrows', do: 'Take one arrow away after each shot. The whole shot sits in an if that asks for more than 0 arrows.' },
      { title: 'Give a rank', do: 'The archer waits until fewer than 1 arrow is left. It says Bronze first, and two ifs may change that to Silver or Gold.' }
    ],
    hints: ['Order matters: ask about the biggest ring first and the smallest ring last, so the best result wins.', 'If one shot gives 16 points, you used change in each if. Use set for points and change only once for the score.', 'If the last arrow is missing in the final score, take the arrow away after you add the points.'],
    play: [['is', 'v("score") === 0 && v("arrows") === 10', 'resets'], ['wait', 1], ['key', 'space'], ['wait', 0.7], ['is', '(() => { const d = Math.hypot(s("Arrow").x - 90, s("Arrow").y - 35), p = d < 27 ? 10 : d < 62 ? 5 : d < 100 ? 1 : 0; return v("points") === p && v("score") === p && s("Arrow").visible })()', 'distance decides the points'], ['shot'], ['key', 'space'], ['is', 'v("arrows") === 10', 'no second arrow in the air'], ['wait', 1], ['is', 'v("arrows") === 9 && !s("Arrow").visible', 'one arrow used'], ['set', 'arrows', 1], ['set', 'score', 60], ['key', 'space'], ['wait', 1.8], ['is', 'v("arrows") === 0 && backdrop() === "Party" && s("Archer").saying.startsWith("Gold")', 'gold rank after the last arrow'], ['is', 's("Archer").saying.endsWith(String(v("score")))', 'final score is right'], ['key', 'space'], ['wait', 1], ['is', 'v("arrows") === 0 && !s("Arrow").visible', 'no arrows left'], ['flag'], ['is', 'v("score") === 0 && v("arrows") === 10 && backdrop() === "Blue Sky" && s("Middle").visible', 'plays again'], ['wait', 1], ['set', 'arrows', 0], ['wait', 0.2], ['is', 's("Archer").saying.startsWith("Bronze")', 'low score gets bronze']]
  },
  questions: [
    { l: 1, q: 'How do you take 4 points away?', a: ['change score by -4', 'set score to -4', 'change score by 4', 'hide variable score'], why: 'A minus number in change makes the value smaller.' },
    { l: 1, q: 'Which kind of variable can every sprite change?', a: ['One made for all sprites', 'One made for this sprite only', 'One that is hidden', 'One with a short name'], why: 'A variable for this sprite only does not show up in the other sprites.' },
    { l: 1, q: 'What does distance to give you?', a: ['A number of steps between two sprites', 'True or false', 'The name of the nearest sprite', 'The size of the stage'], why: 'It is a round block with a number, so you can compare it.' },
    { l: 1, q: 'What is a penalty?', a: ['Points you lose', 'Points you win', 'A new level', 'A second score'], why: 'A penalty is the price for a mistake.' },
    { l: 2, q: 'What is score at the end?', code: 'when green flag clicked\nset [score] to 3\nchange [score] by -5\nif <(score) < 0> then\n  set [score] to 0\nend\nchange [score] by 2', prove: ['v("score")'], a: ['2', '0', '-2', '5'], why: '3 minus 5 is -2, the check makes it 0, and then 2 is added.' },
    { l: 2, q: 'Each hit gives 2 points, but it should give 1. Both scripts run for one hit. What is the best fix?', code: 'when green flag clicked\nforever\n  wait until <touching [Dart] ?>\n  change [score] by 1\n  wait until <not <touching [Dart] ?>>\nend', a: ['Delete the change in one of the two sprites', 'Change the score by 0.5 in both sprites', 'Set the score to 1 in both sprites', 'Make the dart move at half the speed'], why: 'The dart and the board both count the same hit. One of them is enough.' },
    { l: 2, q: 'The red fish gives 2 points, the blue fish 5, the boot takes 3. You click red, blue, boot, red. What is the score?', a: ['6', '12', '4', '9'], why: '2 plus 5 is 7, minus 3 is 4, plus 2 is 6.' },
    { l: 2, q: 'The arrow lands 40 steps from the middle. How many points does it get?', code: 'set [points] to 0\nif <(distance to [Middle]) < 90> then\n  set [points] to 2\nend\nif <(distance to [Middle]) < 50> then\n  set [points] to 6\nend\nif <(distance to [Middle]) < 20> then\n  set [points] to 20\nend', a: ['6', '2', '8', '20'], why: '40 is less than 90 and less than 50, but not less than 20. The last true one sets 6.' },
    { l: 2, q: 'A balloon pops when the bird touches it. Which sprite is a good owner of the point?', a: ['The balloon, it knows that it popped', 'The backdrop, it is always there', 'Both, to be on the safe side', 'A third sprite that touches neither'], why: 'One owner that notices the event keeps the count right.' },
    { l: 3, q: 'What is score at the end?', code: 'when green flag clicked\nset [score] to 0\nrepeat 3\n  change [score] by 4\n  change [score] by -6\n  if <(score) < 0> then\n    set [score] to 0\n  end\nend\nchange [score] by 4', prove: ['v("score")'], a: ['4', '-2', '0', '10'], why: 'Each round goes 4, then -2, then back to 0. After three rounds 4 is added.' },
    { l: 3, q: 'The middle should give 10 points, but it gives 1. What is the bug?', code: 'set [points] to 0\nif <(distance to [Middle]) < 20> then\n  set [points] to 10\nend\nif <(distance to [Middle]) < 90> then\n  set [points] to 1\nend', a: ['The big ring is checked last and wins', 'The number 20 is too small for a hit', 'The points must start at 10, not 0', 'The first if needs a > sign'], why: 'A hit in the middle is also less than 90 away, so 10 is replaced by 1. Swap the ifs.' },
    { l: 3, q: 'What is score at the end?', code: 'when green flag clicked\nset [score] to 10\nset [fine] to 1\nrepeat 3\n  change [score] by (0 - (fine))\n  change [fine] by 1\nend', prove: ['v("score")'], a: ['4', '7', '6', '13'], why: 'The fines are 1, 2 and 3, together 6. 10 minus 6 is 4.' },
    { l: 3, q: 'The final message shows one shot too few. In which order must the last shot work?', a: ['Add the points, then take the arrow away', 'Take the arrow away, then add the points', 'Say the rank, then add the points', 'Take the arrow away, then say the rank'], why: 'The end starts as soon as no arrow is left. By then the points have to be in the score.' },
    { l: 3, q: 'You want players to aim well and not just click fast. Which rule helps most?', a: ['Take 1 point away for each miss', 'Give 1 point for each click', 'Give 2 points for each click', 'Never take any points away'], why: 'With a penalty for a miss, wild clicking costs more than it earns.' }
  ]
}
