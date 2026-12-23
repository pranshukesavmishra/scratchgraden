const tray = (n, x, extra) => ({ name: 'Muffin ' + n, from: 'Muffin', x, y: -105, size: 50, visible: false, costumes: ['muffin-a'], vars: { heat: 0 }, sounds: ['Pop', 'Oops', 'Bonk'], code: `
when green flag clicked
hide

when backdrop switches to [Witch House]
show
wait ${n * 0.4} seconds
repeat until <not <(backdrop name) = [Witch House]>>
  set [heat] to 0
  repeat until <(heat) > 100>
    change [heat] by (speed)
    change [heat] by ${extra}
    if <(heat) > 60> then
      set size to 62 %
      set [brightness] effect to 0
    else
      set size to 42 %
      set [brightness] effect to 45
    end
  end
  if <(backdrop name) = [Witch House]> then
    start sound [Bonk]
    set [brightness] effect to -75
    change [hearts] by -1
    wait 0.6 seconds
  end
end
hide

when this sprite clicked
if <(heat) > 60> then
  if <(heat) < 101> then
    start sound [Pop]
    change [baked] by 1
    change [total] by 1
    set [heat] to 0
  end
else
  start sound [Oops]
  set [heat] to 0
end` })
export default {
  id: 'L1S49', title: 'Capstone: endings and polish', concept: 'Polish: small effects that make a game feel alive',
  goals: ['I can add polish such as a pop, a flash and a bounce.', 'I can put effects back to normal afterwards.', 'I can finish a full game with a title, two endings and a clean restart.'],
  hook: 'Two cakes taste the same. One stands on a paper plate. The other has cream, a cherry and a candle. Which one do people take a photo of?',
  explain: [
    "**Polish** does not change the rules. It makes every action feel bigger: a **sound** when something is caught, a short **flash**, a sprite that grows a little and shrinks back. Designers call it juice.",
    "An effect needs **two halves**: go away from normal and come back. Repeat 5 with brightness +10, then repeat 5 with brightness -10. If you forget the second half, the sprite stays bright. A **clear graphic effects** and a **set size** on the flag repair whatever was left over.",
    "Polish must not slow the game. If the script that moves the player waits for an effect, the controls freeze. Put the effect in **its own script**. And polish comes last: first the game works, then it shines."
  ],
  why: 'Players cannot name these little touches, but they feel at once when they are missing.',
  blocks: ['set () effect to ()', 'clear graphic effects', 'change size by ()', 'start sound ()', 'next costume', 'wait until <>'],
  examples: [
    { title: 'Bounce', code: 'when this sprite clicked\nstart sound [Pop]\nrepeat 4\n  change size by 8\nend\nrepeat 4\n  change size by -8\nend', note: 'Out and back by the same amount, so the size ends where it began.' },
    { title: 'Flash in its own script', code: 'when green flag clicked\nset [old] to 0\nforever\n  wait until <(points) > (old)>\n  set [old] to (points)\n  set [brightness] effect to 60\n  wait 0.1 seconds\n  set [brightness] effect to 0\nend', note: 'This script watches the points. The script that moves the sprite never has to wait.' },
    { title: 'Fade out', code: 'repeat 10\n  change [ghost] effect by 10\nend\nhide\nset [ghost] effect to 0', note: 'Set the ghost effect back, or the sprite is invisible after the next show.' }
  ],
  vocab: ['Polish: the finishing touches that make a game feel good.', 'Juice: strong feedback for a small action.', 'Clean restart: a new round in which nothing is left over from the last one.'],
  teach: ['Show a plain catch game and the same game with sound, flash and bounce. Ask what changed in the rules. Nothing did.', 'Build one bounce together. Forget the second half on purpose and click ten times. The sprite is a giant.', 'Put the flash into the movement script and feel the controls freeze. Then move it to its own script.', 'Test the restart: play three rounds in a row and look for anything that is left over.'],
  watch: ['A sprite grows after every hit, because size goes up 40 and comes back only 30. Both halves must match.', 'So many effects run at once that the player cannot see the danger. Two or three are enough.', 'Polish starts before the game works. Finish the rules first.'],
  ask: ['Does polish change the rules? No, only how the game feels.', 'Why put an effect in its own script? So the movement never has to wait for it.', 'Which blocks belong under the flag because of effects? Clear graphic effects and set size.'],
  support: 'Hand out three finished polish scripts on cards: sound, bounce and flash. The child decides where each one belongs and adds it.',
  stretch: 'Add a shake: when a muffin burns, let the baker jump 5 steps left and 5 right a few times.',
  homework: 'Choose one of your old projects and add exactly three touches of polish. Ask someone which one they noticed.',
  easy: {
    title: 'Polish the Catch', story: 'Baseball practice works, but it feels dull. Give every catch a snap, a flash and a bounce, and give the game a proper end.', how: 'Left and right arrows move the catcher. Catch 10 balls before 3 hit the ground.',
    backdrops: ['Baseball 1', 'Party'], vars: { caught: 0, dropped: 0, old: 0, result: 'open' }, show: ['caught', 'dropped'],
    sprites: [
      { name: 'Ball', from: 'Baseball', x: 60, y: 90, size: 60, sounds: ['Snap', 'Low Boing'], code: `
when green flag clicked
set [caught] to 0
set [dropped] to 0
show
wait 0.1 seconds
repeat until <not <(result) = [open]>>
  go to x: (pick random -190 to 190) y: 165
  repeat until <(y position) < -150>
    change y by -6
    turn right 12 degrees
    if <touching [Catcher] ?> then
      start sound [Snap]
      change [caught] by 1
      go to x: (pick random -190 to 190) y: 165
    end
    if <(caught) = 10> then
      set [result] to [won]
      set y to -160
      change [dropped] by -1
    end
  end
  change [dropped] by 1
  if <(dropped) = 3> then
    set [result] to [lost]
  end
end
hide` },
      { name: 'Catcher', from: 'Catcher', x: 0, y: -105, size: 80, costumes: ['catcher-a', 'catcher-b'], sounds: ['Cheer', 'Lose'], give: `when green flag clicked
go to x: 0 y: -105
forever
  if <key [right arrow] pressed?> then
    change x by 8
  end
  if <key [left arrow] pressed?> then
    change x by -8
  end
end`, code: `
when green flag clicked
clear graphic effects
set size to 80 %
switch costume to [catcher-a]
wait 0.1 seconds
set [old] to 0
forever
  wait until <(caught) > (old)>
  set [old] to (caught)
  switch costume to [catcher-b]
  set [brightness] effect to 40
  repeat 3
    change size by 6
  end
  repeat 3
    change size by -6
  end
  set [brightness] effect to 0
  switch costume to [catcher-a]
end

when green flag clicked
switch backdrop to [Baseball 1]
set [result] to [open]
wait until <not <(result) = [open]>>
if <(result) = [won]> then
  switch backdrop to [Party]
  start sound [Cheer]
  say [Ten catches! What a game.] for 3 seconds
else
  start sound [Lose]
  say (join [Good try. Catches: ] (caught)) for 3 seconds
end
stop [all]` }
    ],
    steps: [
      { title: 'The plain game', do: 'The catcher can already move. Make the ball fall again and again, and count catches and drops.' },
      { title: 'Snap', do: 'Play a sound at the exact moment of the catch, before the ball jumps away.' },
      { title: 'Flash and bounce', do: 'In a new script on the catcher, wait until caught is more than old. Then flash, grow and shrink back.', code: 'wait until <(caught) > (old)>\nset [old] to (caught)' },
      { title: 'Two endings', do: 'Ten catches set result to won, three drops set it to lost. A third script waits for the result and shows it.' },
      { title: 'Tidy up', do: 'On the flag, clear the effects, set the size back and switch to the first backdrop.', code: 'clear graphic effects\nset size to 80 %' }
    ],
    play: [['is', 'v("caught") === 0 && v("result") === "open"', 'starts'], ['key', 'right arrow', 0.3], ['is', 's("Catcher").x > 40', 'moves'], ['put', 'Catcher', -60, -105], ['put', 'Ball', -60, -30], ['wait', 0.2], ['is', 'v("caught") === 1', 'one catch counts once'], ['shot'], ['wait', 0.6], ['is', 'Math.round(s("Catcher").size) === 80 && s("Catcher").costume === "catcher-a"', 'back to normal after the bounce'], ['put', 'Catcher', 200, -105], ['set', 'dropped', 2], ['put', 'Ball', -150, -145], ['wait', 0.2], ['is', 'v("dropped") === 3 && v("result") === "lost"', 'three drops lose'], ['wait', 4], ['is', '!running()', 'stops'], ['flag'], ['is', 'v("caught") === 0 && v("dropped") === 0 && v("result") === "open"', 'plays again'], ['set', 'caught', 9], ['put', 'Catcher', 0, -105], ['put', 'Ball', 0, -30], ['wait', 0.4], ['is', 'v("result") === "won" && backdrop() === "Party" && v("dropped") === 0', 'ten catches win']]
  },
  tough: {
    title: 'Midnight Bakery', story: 'The village wakes up in a few hours and the shelves are empty. Three trays bake at three speeds. Take each muffin out when it is golden and puffed up.', how: 'Press space to open. Click a muffin when it is big and golden. Too early starts it again; burnt costs a heart. Three rounds: 3, 4 and 5 muffins.',
    backdrops: ['Night City With Street', 'Witch House', 'Party', 'Night City'], vars: { round: 1, baked: 0, goal: 3, total: 0, old: 0, hearts: 3, speed: 1 },
    stage: { sounds: ['Tada'], code: `
when green flag clicked
clear graphic effects
hide variable [baked]
hide variable [goal]
hide variable [hearts]
switch backdrop to [Night City With Street]

when [space] key pressed
if <not <(backdrop name) = [Witch House]>> then
  switch backdrop to [Witch House]
end

when backdrop switches to [Witch House]
set [round] to 1
set [baked] to 0
set [total] to 0
set [goal] to 3
set [hearts] to 3
set [speed] to 1
show variable [baked]
show variable [goal]
show variable [hearts]
repeat until <not <(backdrop name) = [Witch House]>>
  if <(hearts) < 1> then
    switch backdrop to [Night City]
  else
    if <(baked) = (goal)> then
      if <(round) = 3> then
        switch backdrop to [Party]
      else
        start sound [Tada]
        change [round] by 1
        change [goal] by 1
        change [speed] by 0.4
        set [baked] to 0
        repeat 5
          change [brightness] effect by 8
        end
        repeat 5
          change [brightness] effect by -8
        end
      end
    end
  end
end` },
    sprites: [
      tray(1, -165, 0), tray(2, -60, 0.3), tray(3, 45, 0.6),
      { name: 'Baker', from: 'Wanda', x: 165, y: -70, size: 110, sounds: ['Win', 'Lose'], code: `
when backdrop switches to [Night City With Street]
go to x: 0 y: -70
set size to 110 %
say [Midnight Bakery. Press space to light the ovens.]

when backdrop switches to [Witch House]
go to x: 165 y: -70
set size to 90 %
set [old] to 0
repeat until <not <(backdrop name) = [Witch House]>>
  say (join [Round ] (round))
  if <(total) > (old)> then
    set [old] to (total)
    repeat 3
      change size by 5
    end
    repeat 3
      change size by -5
    end
  end
end

when backdrop switches to [Party]
go to x: 0 y: -70
start sound [Win]
say (join [Breakfast is saved! Hearts left: ] (hearts))

when backdrop switches to [Night City]
go to x: 0 y: -70
start sound [Lose]
say (join [Smoke everywhere. Muffins sold: ] (total))` }
    ],
    steps: [
      { title: 'Four scenes', do: 'Make a title, a bakery, a happy ending and a smoky ending. Space opens the bakery from every other scene.' },
      { title: 'One baking muffin', do: 'Give the muffin its own variable heat. It climbs by speed. Up to 60 the dough is small and pale; above 60 it is big and golden.', code: 'if <(heat) > 60> then\n  set size to 62 %\n  set [brightness] effect to 0\nend' },
      { title: 'Burnt', do: 'When heat passes 100, the muffin turns dark for a moment, one heart is lost, and a new one goes in.' },
      { title: 'Click it', do: 'A click on a golden muffin counts and puts in a new one. A click on pale dough just starts it again.' },
      { title: 'Three rounds', do: 'The stage watches. When baked reaches goal, raise the round, the goal and the speed. After round 3 show the happy ending.' },
      { title: 'Polish', do: 'Add a pop, a bounce of the baker in its own loop, and a flash of light at each new round.' },
      { title: 'Clean restart', do: 'Set every variable when the bakery scene opens. Play twice in a row to test it.' }
    ],
    hints: ['Copy the finished muffin twice. Only the extra speed and the start wait are different.', 'Before a burnt muffin takes a heart, ask if the bakery is still open, or you lose hearts on the ending screen.', 'The flash needs two loops: five steps brighter and five steps darker.'],
    play: [['is', 'backdrop() === "Night City With Street" && !s("Muffin 1").visible && s("Baker").saying.includes("space")', 'title'], ['key', 'space'], ['is', 'backdrop() === "Witch House" && v("hearts") === 3 && v("goal") === 3', 'opens'], ['wait', 1.2], ['is', 's("Muffin 1").visible && s("Muffin 1").size < 50', 'pale dough is small'], ['click', 'Muffin 1'], ['is', 'v("baked") === 0 && v("hearts") === 3', 'too early does not count'], ['set', 'speed', 0], ['wait', 2.2], ['set', 'heat', 80], ['wait', 0.1], ['is', 's("Muffin 1").size > 55', 'golden is big'], ['shot'], ['click', 'Muffin 1'], ['is', 'v("baked") === 1 && v("total") === 1', 'golden counts once'], ['set', 'baked', 3], ['wait', 0.6], ['is', 'v("round") === 2 && v("goal") === 4 && v("baked") === 0', 'round two'], ['set', 'round', 3], ['set', 'goal', 5], ['set', 'baked', 5], ['wait', 0.2], ['is', 'backdrop() === "Party" && s("Baker").saying.includes("saved")', 'happy ending'], ['set', 'speed', 3], ['wait', 5], ['is', '!s("Muffin 1").visible && !s("Muffin 3").visible', 'trays are gone'], ['key', 'space'], ['is', 'v("round") === 1 && v("total") === 0 && v("hearts") === 3 && v("speed") === 1', 'clean restart'], ['wait', 3.8], ['is', 'v("hearts") < 3', 'burnt muffins cost hearts'], ['wait', 12], ['is', 'backdrop() === "Night City" && s("Baker").saying.includes("Smoke")', 'smoky ending'], ['flag'], ['is', 'backdrop() === "Night City With Street"', 'back to the title']]
  },
  questions: [
    { l: 1, q: 'What does polish change in a game?', a: ['How it feels', 'Who can win it', 'What the goal is', 'Which keys are used'], why: 'The rules stay the same. The feedback gets better.' },
    { l: 1, q: 'Which block removes color, ghost and brightness changes at once?', a: ['clear graphic effects', 'stop all sounds', 'set size to 100 %', 'switch costume'], why: 'It sets every graphic effect back to 0.' },
    { l: 1, q: 'When is the best time to add polish?', a: ['After the game works', 'Before the first script', 'While fixing a big bug', 'Before there is a goal'], why: 'Effects on a broken game only hide the problems.' },
    { l: 1, q: 'Which of these is polish?', a: ['A small bounce after a catch', 'A rule for losing a life', 'A key that moves the hero', 'A variable for the score'], why: 'The bounce makes the catch feel good but changes no rule.' },
    { l: 2, q: 'What is result at the end?', code: 'set size to 100 %\nrepeat 4\n  change size by 10\nend\nrepeat 3\n  change size by -10\nend\nset [result] to (round (size))', prove: ['v("result")'], a: ['110', '100', '140', '70'], why: 'It grows by 40 but shrinks by only 30, so 10 is left over.' },
    { l: 2, q: 'A ghost sprite fades out with this script. Later it uses show but nobody can see it. Why?', code: 'repeat 10\n  change [ghost] effect by 10\nend\nhide', a: ['The ghost effect is still 100', 'The size has become 0 percent', 'The sprite was deleted by hide', 'The show block only works once'], why: 'show does not touch effects. Set ghost back to 0 as well.' },
    { l: 2, q: 'How long is the sprite bright?', code: 'set [brightness] effect to 80\nwait 0.2 seconds\nset [brightness] effect to 0\nwait 1 seconds', a: ['0.2 seconds', '1 second', '1.2 seconds', '80 seconds'], why: 'The sprite is bright only until brightness goes back to 0.' },
    { l: 2, q: 'After each catch the hero cannot be moved for half a second. Where is the effect?', a: ['In the same loop as the arrow keys', 'In its own script on the hero', 'In a script on the stage backdrop', 'In the script of a different sprite'], why: 'The loop has to finish the effect before it can look at the keys again.' },
    { l: 2, q: 'The player catches one more. What does this script do?', code: 'forever\n  wait until <(points) > (old)>\n  set [old] to (points)\n  start sound [Pop]\nend', a: ['It plays the sound one time', 'It plays the sound for ever', 'It sets the points to zero', 'It adds one point to old'], why: 'old catches up with points, so the test is false until the next point.' },
    { l: 3, q: 'What is wrong with this bounce?', code: 'when this sprite clicked\nchange size by 20\nwait 0.1 seconds\nset size to 100 %', a: ['It ends at 100 even if the sprite was 60', 'It never makes the sprite any bigger', 'It plays only if there is a sound too', 'It makes the sprite smaller each time'], why: 'A sprite that was 60 is suddenly 100. Shrinking by the same amount is safer.' },
    { l: 3, q: 'What is sparks at the end?', code: 'set [sparks] to 0\nset [round] to 1\nrepeat until <(round) > 3>\n  repeat (round)\n    change [sparks] by 2\n  end\n  change [round] by 1\nend', prove: ['v("sparks")'], a: ['12', '6', '18', '8'], why: 'The rounds add 1, 2 and 3 times 2: 2 + 4 + 6 is 12.' },
    { l: 3, q: 'In round two the hero starts tiny and see-through. What is the best fix?', a: ['Reset size and effects when a round starts', 'Add a second hero that has the right size', 'Start round two with a different backdrop', 'Tell the player to press the flag two times'], why: 'Effects and size stay as they are until a script sets them back.' },
    { l: 3, q: 'A game has 14 effects at once and players miss the danger. What should the maker do?', a: ['Keep the effects that explain something', 'Make the danger exactly as colorful', 'Add a loud sound to all the effects', 'Make the whole stage flash more often'], why: 'Good polish points at what matters. Everything else gets in the way.' },
    { l: 3, q: 'You have 10 minutes left before the show. The restart is broken and the pop sound is missing. What comes first?', a: ['Fix the restart, then add the sound', 'Add the sound, then fix the restart', 'Draw a better title and skip both', 'Remove the ending so nobody restarts'], why: 'A working game beats a pretty one. Polish waits until the rules work.' }
  ]
}
