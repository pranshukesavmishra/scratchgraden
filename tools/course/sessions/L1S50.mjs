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
const vote = (name, from, x, size, like) => ({ name, from, x, y: 70, size, visible: false, sounds: ['Tada'], code: `
when green flag clicked
hide
wait 0.1 seconds
wait until <(part) = [ask]>
show
wait until <(part) = [thanks]>
hide

when this sprite clicked
if <(part) = [ask]> then${like}
  set [part] to [thanks]
end` })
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
    title: 'Showcase Stage', story: 'The curtain is up. Your presenter introduces a unicorn act, lets the audience try it, and asks what they think.', how: 'Watch the introduction. Press space to make the unicorn jump over the ball. After 3 clean jumps, click the check mark or the cross.',
    backdrops: ['Theater'], vars: { part: 'talk', jumps: 0, likes: 0 }, show: ['jumps', 'likes'],
    sprites: [
      { name: 'Unicorn', from: 'Unicorn 2', x: -40, y: -85, size: 75, sounds: ['Boing'], code: `
when green flag clicked
go to x: -40 y: -85
forever
  if <key [space] pressed?> then
    start sound [Boing]
    glide 0.35 secs to x: -40 y: 40
    glide 0.35 secs to x: -40 y: -85
  end
end` },
      { name: 'Rolling Ball', from: 'Beachball', x: 200, y: -115, size: 50, visible: false, sounds: ['Cheer', 'Oops'], code: `
when green flag clicked
hide
set [jumps] to 0
wait 0.1 seconds
wait until <(part) = [play]>
repeat until <(jumps) = 3>
  go to x: 200 y: -115
  show
  repeat until <(x position) < -195>
    change x by -6
    turn left 10 degrees
    if <touching [Unicorn] ?> then
      start sound [Oops]
      hide
      change [jumps] by -1
      set x to -210
    end
  end
  change [jumps] by 1
end
hide
start sound [Cheer]
set [part] to [ask]` },
      { name: 'Presenter', from: 'Avery', x: 175, y: -40, size: 65, code: `
when green flag clicked
set [part] to [talk]
say [Welcome! This is my game, Unicorn Hop.] for 2.5 seconds
say [Jump over the ball three times.] for 2.5 seconds
say [Press space to jump. I am proud of the timing!] for 2.5 seconds
set [part] to [play]
wait until <(part) = [ask]>
say [Did you like it? Click the check mark or the cross.]
wait until <(part) = [thanks]>
say (join [Thank you! Likes so far: ] (likes))` },
      vote('Yes', 'Button4', -110, 80, '\n  change [likes] by 1\n  start sound [Tada]'), vote('No', 'Button5', -10, 80, '')
    ],
    steps: [
      { title: 'Introduce the game', do: 'The presenter says the name, the goal and the control. Give each line enough seconds to be read.', code: 'say [Jump over the ball three times.] for 2.5 seconds' },
      { title: 'Pass the stage', do: 'A variable called part tells everyone what is happening: talk, play, ask or thanks.' },
      { title: 'The jump', do: 'When space is pressed, the unicorn glides up and down again.' },
      { title: 'The ball', do: 'In the play part the ball rolls across. A roll without a touch counts as a clean jump. After three the part becomes ask.' },
      { title: 'Ask for feedback', do: 'The check mark adds a like, the cross does not. Both lead to thank you. likes is not reset, so it grows with every visitor.', code: 'if <(part) = [ask]> then\n  change [likes] by 1\n  set [part] to [thanks]\nend' }
    ],
    play: [['is', 'v("part") === "talk" && s("Presenter").saying.includes("Unicorn Hop")', 'introduces'], ['wait', 7.8], ['is', 'v("part") === "play" && s("Rolling Ball").visible', 'the act begins'], ['wait', 0.5], ['key', 'space', 0.1], ['wait', 0.25], ['shot'], ['wait', 2.4], ['is', 'v("jumps") <= 1', 'counts at most one for a roll'], ['set', 'jumps', 2], ['put', 'Rolling Ball', -190, -115], ['wait', 0.3], ['is', 'v("part") === "ask" && s("Yes").visible', 'asks for feedback'], ['click', 'Yes'], ['wait', 0.2], ['is', 'v("likes") === 1 && s("Presenter").saying.includes("Thank you")', 'a like counts'], ['flag'], ['is', 'v("likes") === 1 && v("jumps") === 0 && !s("Yes").visible', 'likes stay, the rest resets'], ['wait', 12], ['is', 'v("jumps") === 0', 'standing still never scores']]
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
