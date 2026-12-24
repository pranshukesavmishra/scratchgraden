const cloud = (n, start, size) => ({ name: 'Cloud ' + n, from: 'Cloud', x: start, y: n === 1 ? 90 : -40, size, sounds: ['Coin', 'Oops'], code: `
when green flag clicked
hide
set x to ${start}
wait 0.1 seconds
forever
  if <(flying) = 1> then
    show
    change x by (pace)
    if <(x position) < -215> then
      go to x: 225 y: (pick random -120 to 130)
      if <(mode) = [play]> then
        change [score] by 1
        start sound [Coin]
      end
    end
    if <touching [Toucan] ?> then
      if <(mode) = [play]> then
        start sound [Oops]
        set [mode] to [over]
        set [flying] to 0
      end
    end
  else
    hide
    set x to ${start}
  end
end` })
// warm-up helpers
const heart50 = (n) => ({ name: 'Heart ' + n, from: 'Life', x: 118 + n * 32, y: 104, size: 80, give: `
when green flag clicked
forever
  if <(lives) > ${n - 1}> then
    switch costume to [full]
  else
    switch costume to [empty]
  end
end` })
const guest50 = (n, look, wish, own) => ({ name: 'Guest ' + n, from: 'Critter', costumes: [look + '-1', look + '-2'], x: -270 + n * 90, y: -156, size: 112, rot: "don't rotate", sounds: ['Ya'], [own ? 'code' : 'give']: `
when green flag clicked
set y to -156
say []
wait 0.1 seconds
forever
  wait until <(part) = [vote]>
  wait ${n * 0.6} seconds
  if <${wish}> then
    change [likes] by 1
    start sound [Ya]
    say [Yes!]
    repeat 3
      change y by 16
      wait 0.1 seconds
      change y by -16
      wait 0.1 seconds
    end
  else
    say [Not yet.]
  end
  wait until <(part) = [talk]>
  say []
end` })
// end of warm-up helpers
export default {
  id: 'L1S50', title: 'Capstone: present your game', concept: 'Show it, explain it, listen, make it better',
  goals: ['I can present my game: what it is, how to play and what I am proud of.', 'I can build a demo and a how-to-play screen into the game itself.', 'I can use feedback to choose one improvement.'],
  hook: 'At a fair, one stand has a sign, a smiling helper and a game that is already moving. The next stand has a closed box. Where do you stop? Today you build the first kind of stand.',
  explain: [
    "A good presentation has four short parts. **Show** the game running. **Explain** the goal and the controls in two sentences. Tell one thing you are **proud of**, such as a clever script. Then let somebody **play** and stay quiet while they do.",
    "Old arcade machines presented themselves. When nobody played, they ran an **attract mode**: the game moved without a player to make people curious. You can do that too. In demo mode a script does what the player would do.",
    "Feedback is a gift, but you do not have to use all of it. Ask, \"What was fun? Where were you stuck?\" Write it down, look for something that **two people** said, and improve that first."
  ],
  why: 'A great game that nobody understands is not played. Showing your work well is part of making it.',
  blocks: ['say () for () seconds', 'wait () seconds', 'if <> then else', 'when [] key pressed', 'set () to ()', '() > ()'],
  examples: [
    { title: 'A demo that plays by itself', code: 'when green flag clicked\nset [mode] to [demo]\nforever\n  if <(mode) = [demo]> then\n    glide 1 secs to [random position]\n  else\n    go to [mouse-pointer]\n  end\nend', note: 'The same sprite is moved by the computer first and by the player later.' },
    { title: 'Keep the best score', code: 'when this sprite clicked\nif <(score) > (best)> then\n  set [best] to (score)\nend\nset [score] to 0', note: 'score is reset for each player. best is not.' },
    { title: 'Talk and point', code: 'when green flag clicked\nsay [This is my rocket.] for 2 seconds\npoint towards [Rocket]\nsay [Your job is to land it.] for 2 seconds', note: 'Short lines, one after the other, are easy to follow.' }
  ],
  vocab: ['Presentation: showing and explaining your work to others.', 'Attract mode: a demo that runs while nobody plays.', 'Feedback: what other people tell you about your work.', 'Improve: make a new version that is better than the last one.'],
  teach: ['Present a small game badly on purpose: mumble, hide the screen, explain every block. The class lists what should change.', 'Collect a plan of four cards on the board: show, explain, proud, play.', 'Build the demo mode together. Ask how the computer can pretend to be a player.', 'Pairs present to each other for two minutes. The listener gives one star and one wish. Each child writes down one change.'],
  watch: ['The child reads out every block. Ask for the goal and the controls, and one script they are proud of.', 'best is set to 0 on the flag together with score. Then it never lasts longer than one game.', 'The maker grabs the mouse to help. Let the tester struggle; that is where you learn the most.'],
  ask: ['What should people hear first? What the game is and what they have to do.', 'What is an attract mode for? It shows the game and makes people curious.', 'Which feedback do you use first? The thing that more than one person said.'],
  support: 'Give a presentation card with gaps: "My game is called ... You have to ... Press ... I am proud of ..." and practice it once in pairs.',
  stretch: 'Add a credits screen to your own game that thanks your testers by first name.',
  homework: 'Present your game to two people at home. Write down one star and one wish from each, then improve one thing.',
  easy: {
    title: 'Leap Live', story: 'The curtain is up and Boulder presents a new show. Pixel leaps over rolling fruit for three rounds, and each round rolls faster. Then five guests vote, and every guest has a different wish.', how: 'Press space to jump. Three rounds, four fruits in each, three hearts. After the vote, press space for the next show.',
    backdrops: ['Show Stage'], vars: { part: 'talk', round: 1, jumps: 0, lives: 3, likes: 0, best: 0, speed: 7, jump: 0, clean: 1 }, show: [{ name: 'jumps', x: 6, y: 46 }, { name: 'best', x: 6, y: 74 }],
    sprites: [
      { name: 'Boulder', from: 'Golem', x: -168, y: -52, size: 70, rot: "don't rotate", sounds: ['Triumph', 'Cheer'], code: `
when green flag clicked
set [part] to [talk]
switch costume to [golem-calm]
say [Welcome to Leap Live! I am Boulder.] for 2.5 seconds
say [Pixel leaps over rolling fruit. Press space!] for 2.5 seconds
forever
  set [round] to 1
  set [jumps] to 0
  set [lives] to 3
  set [likes] to 0
  repeat until <(part) = [vote]>
    say (join [Get ready for round ] (round)) for 1.5 seconds
    set [part] to [play]
    wait until <not <(part) = [play]>>
    start sound [Cheer]
  end
  say (join (jumps) [ clean jumps! Dear guests, please vote.]) for 4.5 seconds
  if <(likes) > (best)> then
    set [best] to (likes)
  end
  if <(likes) = 5> then
    switch costume to [golem-slam]
    start sound [Triumph]
    say [5 votes! A perfect show!] for 3 seconds
  else
    say (join (likes) [ votes. We want all five!]) for 3 seconds
  end
  switch costume to [golem-calm]
  say [Press space for the next show.]
  wait until <key [space] pressed?>
  set [part] to [talk]
end` },
      { name: 'Fruit', from: 'Slice Fruit', costumes: ['melon', 'orange', 'plum'], x: 110, y: -110, size: 58, sounds: ['Crunch', 'Pop'], code: `
when green flag clicked
hide
wait 0.1 seconds
forever
  wait until <(part) = [play]>
  switch costume to (round)
  set [speed] to (5 + ((round) * 2))
  repeat 4
    if <(lives) > 0> then
      go to x: 230 y: -110
      wait (pick random 0.3 to 1.3) seconds
      set [clean] to 1
      show
      repeat until <(x position) < -225>
        change x by (0 - (speed))
        turn left (speed) degrees
        if <touching [Pixel] ?> then
          set [clean] to 0
          change [lives] by -1
          start sound [Crunch]
          set x to -230
        end
      end
      hide
      change [jumps] by (clean)
      change [speed] by 0.4
    end
  end
  change [round] by 1
  set [part] to [talk]
  if <(round) > 3> then
    set [part] to [vote]
  end
  if <(lives) = 0> then
    set [part] to [vote]
  end
end` },
      { name: 'Pixel', x: -56, y: -92, size: 72, costumes: ['pixel-idle', 'pixel-jump', 'pixel-hurt', 'pixel-cheer'], rot: "don't rotate", sounds: ['Boing'], give: `
when green flag clicked
clear graphic effects
forever
  wait until <(clean) = 0>
  repeat 4
    set [ghost] effect to 70
    wait 0.08 seconds
    set [ghost] effect to 0
    wait 0.08 seconds
  end
  wait until <(clean) = 1>
end`, code: `
when green flag clicked
go to x: -56 y: -92
forever
  switch costume to [pixel-idle]
  if <(part) = [vote]> then
    switch costume to [pixel-cheer]
  end
  if <key [space] pressed?> then
    start sound [Boing]
    switch costume to [pixel-jump]
    set [jump] to 17
    repeat until <(jump) < -17>
      change y by (jump)
      change [jump] by -1.5
    end
    set y to -92
    wait until <not <key [space] pressed?>>
  end
end` },
      heart50(1), heart50(2), heart50(3),
      guest50(1, 'walker', '(jumps) > 3'), guest50(2, 'runner', '(jumps) > 7'), guest50(3, 'heal', '(round) > 3'), guest50(4, 'tank', '(jumps) > 10'), guest50(5, 'runner', '(lives) = 3', true)
    ],
    steps: [
      { title: 'Open the show', do: 'Boulder says who is speaking, what the goal is and which key to press. Then the show loop begins: set round, jumps, lives and likes to their first numbers.' },
      { title: 'One word runs it all', do: 'The variable part is talk, play or vote. Boulder calls the round, sets part to play and waits until the fruit has changed it.', code: 'set [part] to [play]\nwait until <not <(part) = [play]>>' },
      { title: 'A jump that curves', do: 'Set jump to 17 and add it to y again and again while it gets smaller. Pixel goes up fast, slows down on top and falls faster and faster.', code: 'repeat until <(jump) < -17>\n  change y by (jump)\n  change [jump] by -1.5\nend' },
      { title: 'Rolling fruit', do: 'Four fruits per round roll from right to left. A touch costs a heart and is not a clean jump. The speed comes from the round and grows a little after every fruit.', code: 'set [speed] to (5 + ((round) * 2))' },
      { title: 'End of a round', do: 'Add 1 to round. After round 3, or with no hearts left, part becomes vote. In all other cases it goes back to talk.' },
      { title: 'The guests vote', do: 'Click Guest 1 to 4 and read their wishes. Then write the toughest guest, number 5: it says yes only when no heart was lost. At the end Boulder reads the votes.', code: 'if <(lives) = 3> then\n  change [likes] by 1\nend' }
    ],
    play: [['is', '(window.rnd50 ??= Math.random, Math.random = () => 0.5, v("part") === "talk")', 'the host talks first'], ['wait', 2.6], ['is', 's("Boulder").saying.includes("space")', 'tells the key'], ['wait', 3.9], ['is', 'v("part") === "play" && v("lives") === 3', 'round 1 starts'], ['wait', 1.75], ['key', 'space', 0.1], ['wait', 0.2], ['is', 's("Pixel").y > 0', 'jumps high'], ['shot'], ['wait', 1.2], ['is', 'v("jumps") === 1 && v("lives") === 3 && s("Pixel").y === -92', 'a clean jump counts once'], ['wait', 2.6], ['is', 'v("lives") === 2 && v("jumps") === 1', 'standing still costs one heart'], ['set', 'lives', 1], ['wait', 3.6], ['is', 'v("lives") === 0 && v("part") === "vote"', 'no hearts: the vote begins'], ['wait', 3.6], ['is', 'v("likes") === 0 && s("Guest 5").saying === "Not yet."', 'a poor show gets no votes'], ['wait', 4.8], ['key', 'space', 0.1], ['wait', 1.9], ['is', 'v("part") === "play" && v("lives") === 3 && v("jumps") === 0', 'the next show starts clean'], ['set', 'jumps', 11], ['set', 'round', 3], ['set', 'lives', 9], ['wait', 15], ['set', 'lives', 3], ['wait', 4.4], ['is', 'v("likes") >= 4 && v("best") >= 4', 'a good show gets the votes'], ['flag'], ['is', 'v("part") === "talk" && s("Guest 1").saying === "" && !s("Fruit").visible', 'the flag clears the stage'], ['wait', 7], ['flag'], ['wait', 1.5], ['is', 'v("part") === "talk" && v("jumps") === 0 && !s("Fruit").visible', 'a flag click in the middle of a round starts over'], ['is', '(Math.random = window.rnd50, true)', 'end']]
  },
  tough: {
    title: 'Arcade Cabinet', story: 'Your game stands in an arcade between twenty others. It must call people over, teach them in five seconds, and remember the best score of the day.', how: 'Space walks through the screens: demo, how to play, play. While playing, space flaps. Each cloud you pass is a point.',
    backdrops: ['Blue Sky'], vars: { mode: 'demo', flying: 1, lift: 0, pace: -4, score: 0, best: 0 }, show: ['score', 'best'],
    sprites: [
      cloud(1, 60, 55), cloud(2, 225, 45),
      { name: 'Toucan', from: 'Toucan', x: -90, y: 20, size: 45, costumes: ['toucan-a', 'toucan-b', 'toucan-c'], sounds: ['High Whoosh'], code: `
when green flag clicked
set [flying] to 1
set [lift] to 0
set [pace] to -4
go to x: -90 y: 20
forever
  if <(flying) = 1> then
    show
    change y by (lift)
    change [lift] by -0.4
    if <(mode) = [demo]> then
      if <(y position) < -20> then
        set [lift] to 6
        next costume
      end
    end
    if <(y position) > 150> then
      set y to 150
      set [lift] to 0
    end
    if <(y position) < -145> then
      set [mode] to [over]
      set [flying] to 0
    end
  else
    hide
    set y to 20
  end
end

when [space] key pressed
if <(mode) = [play]> then
  set [lift] to 6
  start sound [High Whoosh]
  next costume
end` },
      { name: 'Cabinet', from: 'Retro Robot', x: 165, y: -95, size: 60, costumes: ['Retro Robot a', 'Retro Robot b', 'Retro Robot c'], sounds: ['Triumph', 'Lose'], code: `
when green flag clicked
set [mode] to [demo]
set [score] to 0
forever
  if <(mode) = [demo]> then
    say [Toucan Tour! Press space.]
  end
  if <(mode) = [help]> then
    say [Space flaps. Pass the clouds and do not touch the ground. Space starts.]
  end
  if <(mode) = [play]> then
    say []
  end
  if <(mode) = [over]> then
    if <(score) > (best)> then
      set [best] to (score)
      start sound [Triumph]
      say (join [New best: ] (best)) for 5 seconds
    else
      start sound [Lose]
      say (join [Score ] (join (score) (join [. Best is ] (best)))) for 5 seconds
    end
    set [score] to 0
    set [lift] to 0
    set [mode] to [demo]
    set [flying] to 1
  end
end

when [space] key pressed
if <(mode) = [demo]> then
  set [mode] to [help]
  set [flying] to 0
else
  if <(mode) = [help]> then
    set [score] to 0
    set [lift] to 5
    set [mode] to [play]
    set [flying] to 1
  end
end
wait until <not <key [space] pressed?>>` }
    ],
    steps: [
      { title: 'The flight', do: 'The toucan always moves by lift, and gravity takes a little away from lift. Setting lift to 6 is a flap.', code: 'change y by (lift)\nchange [lift] by -0.4' },
      { title: 'Attract mode', do: 'In demo mode the computer flaps whenever the toucan gets low. No player is needed.' },
      { title: 'Clouds', do: 'Clouds fly to the left while flying is 1 and return on the right at a random height. In play mode each pass is a point.' },
      { title: 'Space through the screens', do: 'Space goes from demo to help and from help to play. Wait until the key is let go, so one press moves on by one screen only.', code: 'wait until <not <key [space] pressed?>>' },
      { title: 'Game over', do: 'In play mode, a cloud or the ground sets mode to over. The cabinet shows the score and returns to the demo after 5 seconds.' },
      { title: 'Best of the day', do: 'If score beats best, store it. Reset score for each game, but never reset best.' },
      { title: 'Present it', do: 'Let three people play. Write down where they were stuck and improve the help text.' }
    ],
    hints: ['Two variables are easier than one here: mode says which screen it is, flying says if things move.', 'If one press jumps over the help screen, the key script ran twice. It needs the wait at the end.', 'Check both sides: in demo mode a cloud may touch the toucan and nothing should happen.'],
    play: [['is', 'v("mode") === "demo" && s("Cabinet").saying.includes("Press space")', 'demo runs'], ['wait', 1.2], ['shot'], ['wait', 15], ['is', 'v("mode") === "demo" && s("Toucan").y > -100 && v("score") === 0', 'the demo flies by itself and never scores'], ['key', 'space', 0.5], ['is', 'v("mode") === "help" && !s("Toucan").visible', 'one press shows the help'], ['key', 'space', 0.1], ['is', 'v("mode") === "play" && v("flying") === 1', 'starts'], ['put', 'Toucan', -90, -60], ['key', 'space', 0.1], ['wait', 0.2], ['is', 's("Toucan").y > -40', 'flaps'], ['set', 'lift', 0], ['put', 'Toucan', -90, 100], ['put', 'Cloud 1', -213, -120], ['wait', 0.15], ['is', 'v("score") === 1', 'a passed cloud is a point'], ['set', 'score', 7], ['put', 'Toucan', -90, -143], ['wait', 0.3], ['is', 'v("mode") === "over" && v("best") === 7 && s("Cabinet").saying === "New best: 7"', 'best is stored'], ['wait', 5.2], ['is', 'v("mode") === "demo" && v("score") === 0 && v("best") === 7', 'back to the demo'], ['key', 'space', 0.1], ['key', 'space', 0.1], ['is', 'v("mode") === "play"', 'second game'], ['set', 'score', 3], ['put', 'Toucan', -90, -143], ['set', 'lift', -5], ['wait', 0.3], ['is', 'v("best") === 7 && s("Cabinet").saying === "Score 3. Best is 7"', 'a lower score does not replace it'], ['flag'], ['is', 'v("best") === 7 && v("mode") === "demo" && v("score") === 0', 'the flag keeps the best score']]
  },
  questions: [
    { l: 1, q: 'What should you explain first when you show a game?', a: ['The goal and the controls', 'Every block in the project', 'How long it took to build', 'The names of the sounds'], why: 'With those two, anybody can start to play.' },
    { l: 1, q: 'What is an attract mode?', a: ['A demo that runs without a player', 'A magnet that pulls in the coins', 'A list of the best ten players', 'A level that is hard to win'], why: 'It shows the game moving to make people curious.' },
    { l: 1, q: 'What is feedback from a tester?', a: ['What they tell you about the game', 'The score they reach in the game', 'The number of sprites in the game', 'The sound at the end of the game'], why: 'Their words tell you what works and what does not.' },
    { l: 1, q: 'Which variable should NOT go back to 0 for each new player?', a: ['best', 'score', 'seconds', 'misses'], why: 'The best score has to last from one player to the next.' },
    { l: 2, q: 'What is best after these three games?', code: 'set [best] to 0\nset [score] to 6\nif <(score) > (best)> then\n  set [best] to (score)\nend\nset [score] to 9\nif <(score) > (best)> then\n  set [best] to (score)\nend\nset [score] to 4\nif <(score) > (best)> then\n  set [best] to (score)\nend', prove: ['v("best")'], a: ['9', '6', '4', '19'], why: 'Only a higher score replaces best: 6, then 9, and 4 changes nothing.' },
    { l: 2, q: 'Nobody touches the mouse or the keys. What does the bee do?', code: 'when green flag clicked\nset [mode] to [demo]\nforever\n  if <(mode) = [demo]> then\n    glide 1 secs to [random position]\n  else\n    go to [mouse-pointer]\n  end\nend', a: ['It flies around by itself', 'It follows the mouse', 'It stays in one place', 'It hides from view'], why: 'In demo mode the script moves the bee without a player.' },
    { l: 2, q: 'Three lines appear, but nobody can read the first two. What is missing?', code: 'when green flag clicked\nsay [Hello, I am Mia.]\nsay [This is my game.]\nsay [Please try it.]', a: ['Time after each line', 'A loop around the lines', 'A flag for each line', 'A bigger speaking sprite'], why: 'Without seconds, each line replaces the one before in no time.' },
    { l: 2, q: 'A tester does not find the start button. What should you do?', a: ['Watch, take a note, and make it clearer', 'Click the button for them and move on', 'Tell them that they must look harder', 'Take the button out of the project'], why: 'If one person misses it, others will too. The game should explain itself.' },
    { l: 2, q: 'How many times does the presenter speak?', code: 'set [lines] to 0\nrepeat until <(lines) = 3>\n  change [lines] by 1\n  say (join [Rule ] (lines)) for 2 seconds\nend\nsay [Go!]', a: ['4', '3', '2', '6'], why: 'Three rules in the loop and then "Go!".' },
    { l: 3, q: 'Best is always 0 when the next player arrives. What is the mistake?', code: 'when green flag clicked\nset [score] to 0\nset [best] to 0', a: ['best is reset on the green flag', 'score is reset on the green flag', 'best needs a wait before it', 'The flag must be clicked twice'], why: 'Take the last block away and best keeps its value.' },
    { l: 3, q: 'Five testers say: "Too fast", "Nice frog", "Too fast", "Add a shop", "Funny sound". What do you change first?', a: ['The speed', 'The frog', 'The shop', 'The sound'], why: 'Two people had the same problem, so it is probably real.' },
    { l: 3, q: 'One press of a key jumps over the help screen, straight into the game. Which fix is best?', code: 'forever\n  if <key [h] pressed?> then\n    change [screen] by 1\n  end\nend', a: ['Wait until the key is let go again', 'Take the help screen out of the game', 'Change screen by 2 and not by 1', 'Use a different letter for the help'], why: 'The loop runs many times during one press. The wait lets each press count once.' },
    { l: 3, q: 'What is record at the end?', code: 'set [record] to 5\nset [score] to 0\nrepeat 4\n  change [score] by 3\n  if <(score) > (record)> then\n    set [record] to (score)\n    set [score] to 0\n  end\nend', prove: ['v("record")'], a: ['6', '12', '5', '9'], why: 'score reaches 6 and becomes the record. Then it starts again and only gets to 6, which is not more than 6.' },
    { l: 3, q: 'Which sentence helps the maker most?', a: ['"I did not know that I could jump."', '"I think your game is very good."', '"My own game has more levels."', '"I do not like games with birds."'], why: 'It names one exact problem that can be fixed, for example on the help screen.' }
  ]
}
