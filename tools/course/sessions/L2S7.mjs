const heart = (n) => ({ name: 'Heart ' + n, from: 'Heart', x: 95 + n * 35, y: 155, size: 24, costumes: ['heart red'], code: `
when green flag clicked
forever
  if <(lives) < ${n}> then
    set [ghost] effect to 80
  else
    set [ghost] effect to 0
  end
end` })
const jelly = (n, wait, speed) => ({ name: 'Jelly ' + n, from: 'Jellyfish', x: 60 + n * 60, y: n === 1 ? 60 : -70, size: 40, costumes: n === 1 ? ['jellyfish-a', 'jellyfish-b'] : ['jellyfish-c', 'jellyfish-d'], code: `
when green flag clicked
hide
wait ${wait} seconds
show
forever
  go to x: 225 y: (pick random -130 to 110)
  repeat until <(x position) < -215>
    change x by ${speed}
  end
  next costume
end` })
const rock = (n, wait) => ({ name: 'Lava Rock ' + n, from: 'Rocks', x: n === 1 ? 90 : -20, y: n === 1 ? 130 : 40, size: 40, vars: { vx: 0, vy: 0 }, sounds: ['Low Whoosh'], code: `
when green flag clicked
hide
set [color] effect to 80
wait ${wait} seconds
repeat until <not <(state) = [flying]>>
  go to x: 160 y: 80
  set [vx] to (pick random -6.5 to 0.5)
  set [vy] to 8
  show
  start sound [Low Whoosh]
  repeat until <<(y position) < -160> or <not <(state) = [flying]>>>
    change x by (vx)
    change y by (vy)
    change [vy] by -0.4
    turn right 8 degrees
  end
  hide
  wait (pick random 0.3 to 1.2) seconds
end` })
export default {
  id: 'L2S7', title: 'Lives and health', concept: 'Lives, one loss per hit, and a short safe time',
  goals: ['I can make one hit cost exactly one life.', 'I can give the player a short safe time and show it by blinking.', 'I can add a life pickup that never goes over the limit.'],
  hook: 'In tag, after you are caught you get a moment to run away before you can be caught again. Without that rule the game would be over in a second. Your game needs the same rule.',
  explain: [
    "A touch lasts longer than you think. Two sprites overlap for perhaps half a second, and a fast loop asks about it many times. Each yes takes a life, and three lives are gone at once.",
    "The best cure is a **safe time**. A variable called safe is 0 at first. A hit counts only if the player is touching the danger **and** safe is 0. Then set safe to 1, wait a second or two, and set it back to 0. Let the sprite **blink** meanwhile, so the player understands it.",
    "A pickup can give a life back. Always check the **top limit** first: only add one if lives is below the maximum. And test the end with lives < 1, so the game also stops if two dangers hit together."
  ],
  why: 'Fair hits are the difference between "one more try!" and "this game cheats".',
  blocks: ['touching ()?', '<> and <>', 'change () by ()', '() < ()', 'wait () seconds', 'set () effect to ()'],
  examples: [
    { title: 'Hit with a safe time', code: 'when green flag clicked\nset [lives] to 3\nset [safe] to 0\nforever\n  if <<touching [Cactus] ?> and <(safe) = 0>> then\n    change [lives] by -1\n    set [safe] to 1\n    wait 2 seconds\n    set [safe] to 0\n  end\nend', note: 'During the 2 seconds this script is busy waiting, so nothing more can be lost.' },
    { title: 'Blink', code: 'when green flag clicked\nforever\n  if <(safe) = 1> then\n    set [ghost] effect to 70\n    wait 0.1 seconds\n    set [ghost] effect to 0\n    wait 0.1 seconds\n  end\nend', note: 'A second script shows the safe time and does not touch the lives.' },
    { title: 'Never more than 5', code: 'if <(lives) < 5> then\n  change [lives] by 1\nelse\n  change [score] by 10\nend', note: 'A player with full lives gets points, so the pickup is never useless.' }
  ],
  vocab: ['Lives: how many mistakes a player may still make.', 'Safe time: a short time after a hit in which nothing can hurt you.', 'Pickup: an object that helps the player when touched.', 'Limit: the highest value that is allowed.'],
  teach: ['Build a hit without a safe time and let the lives fall from 10 to 0 in one touch. Say the numbers aloud together.', 'Add safe, and let one child play the variable with a card: 0 on one side, 1 on the other.', 'Add blinking in its own script. Ask why it should not be in the script that moves the player.', 'Give everybody 3 lives and a pickup. Collect ten hearts and see lives at 13. Then add the limit.'],
  watch: ['The wait of the safe time is in the movement script, so the player cannot steer while blinking. Use a second script.', 'safe is still 1 from the last game and nobody can be hurt. Reset it on the flag.', 'Only lives = 0 is tested. If two hits come together, lives may be -1 and the game goes on for ever.'],
  ask: ['Why did three lives vanish at once? The loop asked again while the sprites still touched.', 'How does the player see the safe time? The sprite blinks.', 'What must you check before giving an extra life? Whether lives is below the limit.'],
  support: 'Let the child act it out: tag, count to two while blinking with a hand, then you can be tagged again. Then match each step to a block.',
  stretch: 'Make the safe time shorter each time the player is hit: 2 seconds, then 1.5, then 1.',
  homework: 'Look at a game you like. How many lives or how much health do you have? What happens right after a hit?',
  easy: {
    title: 'Three Hearts', story: 'A little clownfish swims against the current to reach its reef. Jellyfish drift past, and each sting costs one heart.', how: 'Arrow keys swim. Stay alive for 30 seconds with three hearts.',
    backdrops: ['Underwater 1'], vars: { lives: 3, safe: 0, time: 30 }, show: ['time'],
    sprites: [
      jelly(1, 0.5, -5), jelly(2, 1.6, -7),
      heart(1), heart(2), heart(3),
      { name: 'Clownfish', from: 'Fish', x: -120, y: 0, size: 55, rot: 'left-right', costumes: ['fish-a'], sounds: ['Bonk', 'Win', 'Lose'], code: `
when green flag clicked
set [lives] to 3
set [time] to 30
go to x: -120 y: 0
say []
repeat until <<(lives) < 1> or <(time) < 1>>
  if <key [up arrow] pressed?> then
    change y by 5
  end
  if <key [down arrow] pressed?> then
    change y by -5
  end
  if <key [right arrow] pressed?> then
    change x by 5
  end
  if <key [left arrow] pressed?> then
    change x by -5
  end
end
if <(lives) < 1> then
  start sound [Lose]
  say [Ouch! Back to the start.] for 3 seconds
else
  start sound [Win]
  say (join [Home at last! Hearts left: ] (lives)) for 3 seconds
end
stop [all]

when green flag clicked
set [safe] to 0
clear graphic effects
forever
  if <<<touching [Jelly 1] ?> or <touching [Jelly 2] ?>> and <(safe) = 0>> then
    change [lives] by -1
    start sound [Bonk]
    set [safe] to 1
    repeat 6
      set [ghost] effect to 70
      wait 0.15 seconds
      set [ghost] effect to 0
      wait 0.15 seconds
    end
    set [safe] to 0
  end
end

when green flag clicked
wait 0.1 seconds
repeat until <(time) < 1>
  wait 1 seconds
  change [time] by -1
end` }
    ],
    steps: [
      { title: 'Swim', do: 'Four arrow keys in a repeat until lives is below 1 or time is below 1.', code: 'repeat until <<(lives) < 1> or <(time) < 1>>\nend' },
      { title: 'Drifting danger', do: 'Each jellyfish starts on the right at a random height, drifts left and starts again.' },
      { title: 'One sting, one heart', do: 'In a second script, take a life only if a jellyfish touches you and safe is 0.', code: 'if <<touching [Jelly 1] ?> and <(safe) = 0>> then\n  change [lives] by -1\n  set [safe] to 1\nend' },
      { title: 'Blink', do: 'Repeat a short ghost effect six times. This takes about 2 seconds. Then set safe back to 0.' },
      { title: 'Heart pictures', do: 'Heart 3 fades when lives is less than 3, heart 2 when it is less than 2, and so on.' },
      { title: 'Two endings', do: 'No hearts left is a loss. If the time reaches 0, the fish is home.' }
    ],
    play: [['is', 'v("lives") === 3 && v("safe") === 0', 'starts'], ['key', 'up arrow', 0.3], ['is', 's("Clownfish").y > 20', 'swims'], ['wait', 1], ['put', 'Jelly 1', 60, 60], ['put', 'Jelly 2', 160, -70], ['put', 'Clownfish', -120, 0], ['shot'], ['set', 'lives', 3], ['set', 'safe', 0], ['put', 'Clownfish', 0, 0], ['put', 'Jelly 1', 10, 0], ['wait', 0.3], ['is', 'v("lives") === 2 && v("safe") === 1', 'one hit costs one life'], ['put', 'Jelly 1', 10, 0], ['wait', 0.2], ['is', 'v("lives") === 2 && s("Heart 3").ghost === 80 && s("Heart 2").ghost === 0', 'safe while blinking, and a heart fades'], ['put', 'Clownfish', -200, 165], ['wait', 2], ['is', 'v("safe") === 0', 'safe time ends'], ['set', 'time', 1], ['set', 'lives', 2], ['wait', 1.2], ['is', 's("Clownfish").saying.includes("Hearts left: 2")', 'win'], ['wait', 3], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("lives") === 3 && v("time") === 30', 'resets'], ['set', 'lives', 0], ['wait', 0.1], ['is', 's("Clownfish").saying.includes("Ouch")', 'loses']]
  },
  tough: {
    title: 'Volcano Rescue', story: 'The volcano is awake! Six baby dinosaurs sit on the hot sand. Only the flying hippo is brave enough to carry them to the rescue truck, one by one.', how: 'Arrow keys fly. Touch a baby to pick it up and bring it to the truck. Lava rocks cost a life. A heart gives one back, up to 4.',
    backdrops: ['Jurassic', 'Party', 'Woods'], vars: { lives: 3, safe: 0, rescued: 0, holding: 0, state: 'flying' }, show: ['lives', 'rescued'],
    sprites: [
      { name: 'Truck', from: 'Truck', x: -160, y: -140, size: 40, costumes: ['Truck-a'] },
      { name: 'Baby', from: 'Dinosaur2', x: 110, y: -110, size: 32, costumes: ['dinosaur2-a', 'dinosaur2-b'], sounds: ['Squeaky Toy', 'Toy Honk'], code: `
when green flag clicked
set [rescued] to 0
set [holding] to 0
show
wait 0.1 seconds
repeat until <not <(state) = [flying]>>
  go to x: (pick random -20 to 200) y: (pick random -140 to -80)
  wait until <<touching [Hippo] ?> or <not <(state) = [flying]>>>
  set [holding] to 1
  start sound [Squeaky Toy]
  repeat until <<touching [Truck] ?> or <not <(state) = [flying]>>>
    go to [Hippo]
    change y by -30
  end
  set [holding] to 0
  if <(state) = [flying]> then
    start sound [Toy Honk]
    change [rescued] by 1
    next costume
  end
  if <(rescued) = 6> then
    set [state] to [won]
  end
end
hide` },
      rock(1, 1), rock(2, 2.4),
      { name: 'Bonus Heart', from: 'Heart', x: -60, y: 60, size: 28, visible: false, costumes: ['heart red'], sounds: ['Fairydust'], code: `
when green flag clicked
hide
repeat until <not <(state) = [flying]>>
  wait (pick random 7 to 12) seconds
  go to x: (pick random -200 to 100) y: (pick random -20 to 130)
  show
  set [heartTime] to 0
  repeat until <<touching [Hippo] ?> or <(heartTime) > 5>>
    wait 0.1 seconds
    change [heartTime] by 0.1
  end
  if <<touching [Hippo] ?> and <(lives) < 4>> then
    change [lives] by 1
    start sound [Fairydust]
  end
  hide
end`, vars: { heartTime: 0 } },
      { name: 'Hippo', from: 'Hippo1', x: -150, y: 40, size: 50, rot: 'left-right', costumes: ['hippo1-a', 'hippo1-b'], sounds: ['Bonk', 'Win', 'Lose'], code: `
when green flag clicked
switch backdrop to [Jurassic]
set [state] to [flying]
set [lives] to 3
go to x: -150 y: 40
say []
repeat until <not <(state) = [flying]>>
  if <key [right arrow] pressed?> then
    point in direction 90
    change x by ((6) - ((holding) * 2))
  end
  if <key [left arrow] pressed?> then
    point in direction -90
    change x by ((-6) + ((holding) * 2))
  end
  if <key [up arrow] pressed?> then
    change y by 5
    next costume
  end
  if <key [down arrow] pressed?> then
    change y by -5
  end
  if <(lives) < 1> then
    set [state] to [lost]
  end
end
set [ghost] effect to 0
go to x: 0 y: -20
if <(state) = [won]> then
  switch backdrop to [Party]
  start sound [Win]
  say (join [All six are safe! Lives left: ] (lives)) for 4 seconds
else
  switch backdrop to [Woods]
  start sound [Lose]
  say (join [Too hot! Babies rescued: ] (rescued)) for 4 seconds
end
stop [all]

when green flag clicked
set [safe] to 0
clear graphic effects
wait 0.1 seconds
repeat until <not <(state) = [flying]>>
  if <<<touching [Lava Rock 1] ?> or <touching [Lava Rock 2] ?>> and <(safe) = 0>> then
    change [lives] by -1
    set [safe] to 1
    start sound [Bonk]
    repeat 8
      set [ghost] effect to 75
      wait 0.1 seconds
      set [ghost] effect to 0
      wait 0.1 seconds
    end
    set [safe] to 0
  end
end` }
    ],
    steps: [
      { title: 'Fly', do: 'The hippo moves with arrow keys while state is flying. It is slower while holding is 1.', code: 'change x by ((6) - ((holding) * 2))' },
      { title: 'Pick up and drop off', do: 'A baby waits for the hippo, hangs below it until it touches the truck, and then counts. The next baby appears.' },
      { title: 'Lava rocks', do: 'A rock starts at the volcano with a random sideways speed vx and an upward speed vy. Each time vy gets 0.4 smaller, so it flies in a curve.', code: 'change x by (vx)\nchange y by (vy)\nchange [vy] by -0.4' },
      { title: 'Fair hits', do: 'In a second script: touching a rock and safe is 0 costs one life. Then blink for about 1.6 seconds with safe at 1.' },
      { title: 'Bonus heart', do: 'A heart appears now and then for 5 seconds. It gives a life only if there are fewer than 4.' },
      { title: 'Endings', do: 'Six babies win. Fewer than 1 life loses. Show a matching scene for each.' }
    ],
    hints: ['The blinking must be in a second script, or the hippo freezes in the air when it is hit.', 'Every loop that waits for something must also end when the state changes. That is what the or is for.', 'Give each rock its own vx and vy: "For this sprite only".'],
    play: [['is', 'v("lives") === 3 && v("rescued") === 0 && v("state") === "flying"', 'starts'], ['key', 'right arrow', 0.2], ['is', 's("Hippo").x > -130', 'flies'], ['wait', 1.4], ['put', 'Hippo', -70, 40], ['shot'], ['set', 'lives', 3], ['set', 'safe', 0], ['put', 'Baby', 100, -100], ['put', 'Hippo', 100, -100], ['wait', 0.1], ['is', 'v("holding") === 1', 'picks up'], ['put', 'Hippo', -160, -100], ['wait', 0.1], ['is', 'v("rescued") === 1 && v("holding") === 0', 'counts once'], ['put', 'Hippo', -150, 120], ['set', 'lives', 3], ['wait', 0.5], ['put', 'Lava Rock 1', -150, 120], ['wait', 0.1], ['put', 'Lava Rock 1', -150, 120], ['wait', 0.2], ['is', 'v("lives") >= 2 && v("lives") <= 3', 'at most one life for a hit'], ['set', 'lives', 3], ['set', 'safe', 1], ['put', 'Lava Rock 2', -150, 120], ['wait', 0.1], ['is', 'v("lives") === 3', 'safe means safe'], ['set', 'rescued', 5], ['put', 'Baby', 100, -100], ['put', 'Hippo', 100, -100], ['wait', 0.1], ['put', 'Hippo', -160, -100], ['wait', 0.2], ['is', 'v("state") === "won" && backdrop() === "Party"', 'six rescued'], ['wait', 4.5], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("rescued") === 0 && v("lives") === 3 && backdrop() === "Jurassic"', 'resets'], ['set', 'lives', 4], ['wait', 1], ['put', 'Hippo', -200, 160], ['wait', 20], ['is', 'v("lives") <= 4', 'never more than 4'], ['set', 'lives', 0], ['wait', 0.2], ['is', 'v("state") === "lost" && s("Hippo").saying.includes("Too hot")', 'loses']]
  },
  questions: [
    { l: 1, q: 'What is a safe time in a game?', a: ['A moment after a hit when nothing hurts', 'The time before the game is loaded', 'A room in the game with no enemies', 'The time that the player has in total'], why: 'It gives the player a chance to get away from the danger.' },
    { l: 1, q: 'Why does a sprite blink after a hit?', a: ['To show that it is safe for a moment', 'To show that the game has crashed', 'To make the enemy move faster', 'To hide the number of lives'], why: 'Blinking is a sign that players know from many games.' },
    { l: 1, q: 'What does a limit for lives do?', a: ['It stops lives from growing too high', 'It ends the game after some minutes', 'It makes every hit cost two lives', 'It hides the hearts from the stage'], why: 'With a limit of 4, a fifth heart gives no extra life.' },
    { l: 1, q: 'Which test is the safest one for the end of the game?', a: ['lives < 1', 'lives = 0', 'lives > 0', 'lives = 1'], why: 'If two hits come together, lives may be -1. That is still less than 1.' },
    { l: 2, q: 'What is lives at the end?', code: 'set [lives] to 5\nset [safe] to 0\nrepeat 4\n  if <(safe) = 0> then\n    change [lives] by -1\n    set [safe] to 1\n  end\nend', prove: ['v("lives")'], a: ['4', '1', '5', '0'], why: 'After the first hit safe is 1 and nothing sets it back.' },
    { l: 2, q: 'What is lives at the end?', code: 'set [lives] to 2\nrepeat 6\n  if <(lives) < 5> then\n    change [lives] by 1\n  end\nend', prove: ['v("lives")'], a: ['5', '8', '6', '2'], why: 'Lives go up to 5, and then the test is false.' },
    { l: 2, q: 'The hero gets hurt once and can never be hurt again. What is missing?', code: 'forever\n  if <<touching [Thorn] ?> and <(safe) = 0>> then\n    change [lives] by -1\n    set [safe] to 1\n  end\nend', a: ['A wait, then safe back to 0', 'A second thorn on the stage', 'A bigger number of lives', 'A hide block for the thorn'], why: 'The safe time has a beginning but no end.' },
    { l: 2, q: 'Which picture row fits lives = 2, if the maximum is 4?', a: ['2 red hearts and 2 pale ones', '4 red hearts and 0 pale ones', '1 red heart and 3 pale ones', '3 red hearts and 1 pale one'], why: 'A heart is red as long as its number is not higher than lives.' },
    { l: 2, q: 'The hero touches the bee for 5 seconds. How many lives are lost?', code: 'forever\n  if <touching [Bee] ?> then\n    change [lives] by -1\n    wait 2 seconds\n  end\nend', a: ['3', '1', '2', '5'], why: 'Hits come at 0, 2 and 4 seconds. The hero is still touching the bee each time.' },
    { l: 3, q: 'After a hit the player cannot steer for 2 seconds. Where is the mistake?', code: 'forever\n  if <key [right arrow] pressed?> then\n    change x by 5\n  end\n  if <<touching [Spike] ?> and <(safe) = 0>> then\n    change [lives] by -1\n    set [safe] to 1\n    wait 2 seconds\n    set [safe] to 0\n  end\nend', a: ['The wait blocks the movement loop', 'The spike is touching the edge', 'safe has the wrong start value', 'The arrow key test is too early'], why: 'Put the hit into its own script. Then the movement loop never has to wait.' },
    { l: 3, q: 'What is lives at the end?', code: 'set [lives] to 3\nset [safe] to 0\nset [i] to 0\nrepeat 9\n  change [i] by 1\n  if <(safe) = 0> then\n    change [lives] by -1\n    set [safe] to 4\n  else\n    change [safe] by -1\n  end\nend', prove: ['v("lives")'], a: ['1', '0', '2', '-6'], why: 'Here safe counts down. Hits come in run 1 and run 6 only.' },
    { l: 3, q: 'Two enemies touch the hero in the same moment, each with its own script. Lives go from 1 to -1 and the game goes on. What is the best fix?', a: ['End the game if lives is less than 1', 'End the game if lives is exactly -1', 'Give the hero one more life at first', 'Remove one of the enemies for good'], why: 'less than 1 works for 0, -1 and everything below.' },
    { l: 3, q: 'Players run into spikes on purpose, because the safe time lets them walk through walls of fire. What do you change?', a: ['Make the safe time shorter', 'Make the safe time longer', 'Give more lives at the start', 'Let the hero blink faster'], why: 'A long safe time turns into a power. Just long enough to get away is right.' },
    { l: 3, q: 'A heart pickup is touched while lives is already at the limit. Which design feels best?', a: ['The heart gives points in this case', 'The heart takes away one life', 'The heart does nothing, without a hint', 'The heart raises the limit each time'], why: 'The player gets something for the effort and the limit still holds.' }
  ]
}
