export default {
  id: 'L2S45', title: 'Publishing your work', concept: 'Everything around the game that a stranger needs',
  goals: ['I can build a cover that shows what the game is before it starts.', 'I can write help and credits that fit on one screen.', 'I can check what a player types before I use it.'],
  hook: 'Tomorrow a stranger opens your project. You are not there to say "press space". The stranger will wait about ten seconds. What will they see?',
  explain: [
    "A finished game needs more than a game. A **cover** shows the title idea and moves a little, so people want to press start. This moving picture is called an **attract screen**.",
    "**Help** answers three questions: What is my goal? Which keys do I use? What must I avoid? Keep it to one short line for each.",
    "**Credits** thank everyone whose work you used: pictures, sounds, ideas and testers. On a shared project you also write this in the Instructions and the Notes and Credits boxes on the project page.",
    "**Check every input.** A player may type nothing, or a name with fifty letters. Ask again until the answer fits. And ask for a **nickname**, never for a real name, an address or a school."
  ],
  why: 'Many good games are never played because nobody understood how to start. Clear help is worth more than one more level.',
  blocks: ['ask () and wait', 'answer', 'length of ()', 'repeat until <>', 'set volume to () %', 'when this sprite clicked', '<> or <>'],
  examples: [
    { title: 'Ask until it fits', code: 'ask [Choose a nickname] and wait\nrepeat until <<(length of (answer)) > 0> and <(length of (answer)) < 11>>\n  ask [1 to 10 letters, please] and wait\nend\nset [nickname] to (answer)', note: 'Empty answers and very long ones go back to the question.' },
    { title: 'One place for all sounds', code: 'when I receive [good]\nif <(muted) = 0> then\n  start sound [Coin]\nend', note: 'If only the stage plays sounds, one test can mute the whole game.' },
    { title: 'A hint that blinks', code: 'when green flag clicked\nforever\n  show\n  wait 0.6 seconds\n  hide\n  wait 0.3 seconds\nend', note: 'Longer on than off, so people can read it.' }
  ],
  vocab: ['Cover: the first screen a player sees.', 'Attract screen: a cover that moves to invite players.', 'Credits: the list of people whose work you used.', 'Input check: a test that an answer can be used.', 'Remix: a new version made from a shared project.'],
  teach: ['Open a project without a cover. Count aloud to ten. Ask who knows what to do. Then show one with a cover.', 'Collect help texts from the class. Cross out words until only goal, keys and danger are left.', 'Type an empty name and then a very long one into a game. Look at what breaks. Add the check together.', 'Talk about safe sharing: nicknames, no photos of yourself, no address, kind comments.'],
  watch: ['The help is a wall of text. If it does not fit into three speech bubbles, cut it.', 'The buttons of the cover can still be clicked during the game. Hide them on the other screens.', 'Mute stops the sound that is playing now, but the next one still starts. Test muted before each sound.'],
  ask: ['Which three things belong in the help? The goal, the keys and the danger.', 'Why ask for a nickname? Real names should stay private on the internet.', 'Who belongs in the credits? Everyone whose work you used, and your testers.'],
  support: 'Let the child fill in three sentences on paper first: You want to ..., you use ..., watch out for ....',
  stretch: 'Let the cover play a short demo of the game by itself when nobody presses a key for ten seconds.',
  homework: 'Write the Instructions and the Credits for one of your older projects. Ask someone to start it with only your text.',
  easy: {
    title: 'Cover Page', story: 'Unicorn Dash is nearly ready. It only needs a cover that invites people, one help page and one credits page.', how: 'Space starts, H shows the help, C shows the credits and B goes back.',
    backdrops: ['Hearts', 'Light', 'Hay Field'], vars: { page: 'cover' }, show: [],
    sprites: [
      { name: 'Unicorn', from: 'Unicorn 2', x: 0, y: 20, size: 120, sounds: ['Magic Spell'], code: `
when green flag clicked
set [page] to [cover]
broadcast [turn page]

when I receive [turn page]
say []
clear graphic effects
if <(page) = [cover]> then
  switch backdrop to [Hearts]
  go to x: 0 y: 20
  set size to 120 %
  invite
end
if <(page) = [help]> then
  switch backdrop to [Light]
  go to x: -50 y: -50
  set size to 80 %
  say [Goal: run far. Key: space jumps. Danger: hay bales!]
end
if <(page) = [credits]> then
  switch backdrop to [Light]
  go to x: -50 y: -50
  set size to 80 %
  say [Art: Scratch library. Code: me. Tester: my cousin.]
end
if <(page) = [play]> then
  switch backdrop to [Hay Field]
  go to x: -120 y: -90
  set size to 80 %
  start sound [Magic Spell]
  say [And off we go!] for 2 seconds
end

define invite
repeat until <not <(page) = [cover]>>
  change [color] effect by 2
  change y by (([sin] of ((timer) * 200)) * 1.5)
end
clear graphic effects

when [space] key pressed
if <(page) = [cover]> then
  set [page] to [play]
  broadcast [turn page]
end

when [h] key pressed
if <(page) = [cover]> then
  set [page] to [help]
  broadcast [turn page]
end

when [c] key pressed
if <(page) = [cover]> then
  set [page] to [credits]
  broadcast [turn page]
end

when [b] key pressed
set [page] to [cover]
broadcast [turn page]` },
      { name: 'Hint', from: 'Heart Candy', x: 0, y: -130, size: 45, costume: 'heart code', code: `
when green flag clicked
forever
  if <(page) = [cover]> then
    show
    say [Space = play, H = help]
    wait 0.8 seconds
    if <(page) = [cover]> then
      set size to 50 %
      wait 0.3 seconds
      set size to 45 %
    end
  else
    say []
    hide
  end
end` }
    ],
    steps: [
      { title: 'One variable for the page', do: 'Make page and set it to cover on the flag. Send turn page every time it changes.' },
      { title: 'Move the cover', do: 'While page is cover, let the unicorn float with sin of the timer and shift its color.' },
      { title: 'Write the help', do: 'On the help page say the goal, the key and the danger in three very short sentences.' },
      { title: 'Give credit', do: 'On the credits page name the art, the code and your tester.' },
      { title: 'Keys that know the page', do: 'Space, H and C work only on the cover. B goes back.', code: 'if <(page) = [cover]> then\n  set [page] to [help]\n  broadcast [turn page]\nend' }
    ],
    play: [['is', 'v("page") === "cover" && backdrop() === "Hearts"', 'opens on the cover'], ['is', 's("Hint").visible && s("Hint").saying.startsWith("Space")', 'tells how to start'], ['is', '(window.y0 = s("Unicorn").y) > -400', 'remember the place'], ['wait', 0.6], ['is', 's("Unicorn").y !== window.y0', 'the cover moves'], ['shot'], ['key', 'h'], ['wait', 1.2], ['is', 'v("page") === "help" && s("Unicorn").saying.startsWith("Goal") && !s("Hint").visible', 'help page'], ['key', 'space'], ['is', 'v("page") === "help"', 'space does nothing on the help page'], ['key', 'b'], ['key', 'c'], ['wait', 0.2], ['is', 's("Unicorn").saying.includes("Tester")', 'credits'], ['key', 'b'], ['key', 'space'], ['wait', 0.2], ['is', 'backdrop() === "Hay Field"', 'the game starts'], ['flag'], ['is', 'v("page") === "cover" && backdrop() === "Hearts"', 'back to the cover']]
  },
  tough: {
    title: 'Launch Kit', story: 'Hat Day is a small winter game: catch 8 hats in 20 seconds. Your job is to pack it like a real product, with buttons for play, help, credits, home and sound.', how: 'Click the buttons. In the game the left and right arrows move the snowman.',
    backdrops: ['Winter', 'Blue Sky 2 '], vars: { screen: 'cover', nickname: '', hats: 0, seconds: 20, muted: 0, best: 0 }, show: ['hats', 'seconds'],
    stage: { sounds: ['Pop', 'Coin', 'Win', 'Lose'], code: `
when green flag clicked
set [muted] to 0
set [nickname] to []
set [best] to 0
set [hats] to 0
set [seconds] to 20
open [cover]

define open (name)
set [screen] to (name)
broadcast [new screen]

when I receive [new screen]
if <<(screen) = [help]> or <(screen) = [credits]>> then
  switch backdrop to [Blue Sky 2 ]
else
  switch backdrop to [Winter]
end
if <(screen) = [play]> then
  show variable [hats]
  show variable [seconds]
else
  hide variable [hats]
  hide variable [seconds]
end

when I receive [start game]
set [hats] to 0
set [seconds] to 20
open [play]
repeat until <<(seconds) = 0> or <not <(screen) = [play]>>>
  wait 1 seconds
  if <(screen) = [play]> then
    change [seconds] by -1
  end
end
if <(screen) = [play]> then
  if <(hats) > (best)> then
    set [best] to (hats)
  end
  if <(hats) > 7> then
    broadcast [won sound]
  else
    broadcast [lost sound]
  end
  open [end]
end

when I receive [click sound]
if <(muted) = 0> then
  start sound [Pop]
end

when I receive [good sound]
if <(muted) = 0> then
  start sound [Coin]
end

when I receive [won sound]
if <(muted) = 0> then
  start sound [Win]
end

when I receive [lost sound]
if <(muted) = 0> then
  start sound [Lose]
end` },
    sprites: [
      { name: 'Hat', from: 'Winter Hat', x: 0, y: 160, size: 50, visible: false, code: `
when green flag clicked
hide

when I receive [start game]
hide
wait 0.1 seconds
repeat until <not <(screen) = [play]>>
  create clone of [myself]
  wait 0.75 seconds
end

when I start as a clone
go to x: (pick random -200 to 200) y: 165
set [color] effect to (pick random 0 to 199)
show
repeat until <<(y position) < -150> or <not <(screen) = [play]>>>
  change y by -5
  turn right 3 degrees
  if <touching [Snowman] ?> then
    change [hats] by 1
    broadcast [good sound]
    delete this clone
  end
end
delete this clone` },
      { name: 'Snowman', from: 'Snowman', x: 0, y: -90, size: 75, rot: 'left-right', code: `
when I receive [new screen]
say []
go to x: 0 y: -90
point in direction 90
if <(screen) = [cover]> then
  attract
end
if <(screen) = [help]> then
  say [Goal: catch 8 hats. Keys: left and right arrow. Danger: only 20 seconds!]
end
if <(screen) = [credits]> then
  roll credits
end
if <(screen) = [end]> then
  if <(hats) > 7> then
    say (join (join [Well done, ] (nickname)) (join [! Hats: ] (hats)))
  else
    say (join (join [So close, ] (nickname)) (join [! Hats: ] (hats)))
  end
end

define attract
repeat until <not <(screen) = [cover]>>
  if <((round (timer)) mod 6) < 3> then
    say [It is Hat Day! Click the flag to play.]
  else
    say (join [Best today: ] (best))
  end
  set x to (([sin] of ((timer) * 90)) * 40)
end

define roll credits
say [Pictures and sounds: the Scratch library] for 2 seconds
if <(screen) = [credits]> then
  say [Game and code: the Hat Day team] for 2 seconds
end
if <(screen) = [credits]> then
  say [Thank you to all our testers!]
end

when I receive [want to play]
if <(nickname) = []> then
  set [screen] to [name]
  broadcast [new screen] and wait
  ask [Choose a nickname, not your real name] and wait
  repeat until <<(length of (answer)) > 0> and <(length of (answer)) < 11>>
    ask [Please use 1 to 10 letters] and wait
  end
  set [nickname] to (answer)
end
broadcast [start game]

when green flag clicked
forever
  if <(screen) = [play]> then
    if <<key [right arrow] pressed?> and <(x position) < 205>> then
      point in direction 90
      change x by 7
    end
    if <<key [left arrow] pressed?> and <(x position) > -205>> then
      point in direction -90
      change x by -7
    end
  end
end` },
      { name: 'Play', from: 'Green Flag', x: 0, y: 85, size: 170, code: `
when I receive [new screen]
if <<(screen) = [cover]> or <(screen) = [end]>> then
  show
else
  hide
end

when this sprite clicked
hide
broadcast [click sound]
broadcast [want to play]` },
      { name: 'Help', from: 'Glasses', x: -120, y: 85, size: 110, code: `
when I receive [new screen]
if <(screen) = [cover]> then
  show
else
  hide
end

when this sprite clicked
broadcast [click sound]
set [screen] to [help]
broadcast [new screen]

when green flag clicked
forever
  if <<touching [mouse-pointer] ?> and <(screen) = [cover]>> then
    say [Help]
  else
    say []
  end
end` },
      { name: 'Credits', from: 'Microphone', x: 120, y: 85, size: 75, code: `
when I receive [new screen]
if <(screen) = [cover]> then
  show
else
  hide
end

when this sprite clicked
broadcast [click sound]
set [screen] to [credits]
broadcast [new screen]

when green flag clicked
forever
  if <<touching [mouse-pointer] ?> and <(screen) = [cover]>> then
    say [Credits]
  else
    say []
  end
end` },
      { name: 'Home', from: 'Home Button', x: -205, y: 145, size: 60, visible: false, code: `
when I receive [new screen]
if <<(screen) = [cover]> or <(screen) = [name]>> then
  hide
else
  show
end

when this sprite clicked
broadcast [click sound]
set [screen] to [cover]
broadcast [new screen]` },
      { name: 'Sound', from: 'Speaker', x: 210, y: 145, size: 45, code: `
when this sprite clicked
set [muted] to ((1) - (muted))
if <(muted) = 1> then
  stop all sounds
end
broadcast [click sound]

when green flag clicked
forever
  set [ghost] effect to ((60) * (muted))
end` }
    ],
    steps: [
      { title: 'List your screens', do: 'Write them down: cover, help, credits, name, play, end. One variable called screen holds the name, and new screen tells everyone.' },
      { title: 'Buttons that know when to show', do: 'Every button looks at screen when it hears new screen and shows or hides itself. Home shows on all screens but the cover.' },
      { title: 'Ask for a nickname safely', do: 'Before the first game ask for a nickname. Repeat the question until the answer has 1 to 10 letters.', code: 'repeat until <<(length of (answer)) > 0> and <(length of (answer)) < 11>>\n  ask [Please use 1 to 10 letters] and wait\nend' },
      { title: 'Put the small game in', do: 'Hats fall as clones for 20 seconds. All game loops stop as soon as screen is no longer play.' },
      { title: 'Give all sounds to the stage', do: 'Sprites send messages such as good sound. Only the stage plays them, and only when muted is 0.' },
      { title: 'Write help and credits', do: 'The snowman says the goal, the keys and the danger. The credits come in three lines.' },
      { title: 'Finish with an ending', do: 'Say the nickname and the hats. Show the flag again so the player can go for a new best.' }
    ],
    hints: ['If hats keep falling on the cover, the spawner loop does not look at screen.', 'The game asks for the name every time? Ask only when nickname is empty, and empty it only on the green flag.', 'A muted game that still pops has a start sound block outside the stage.'],
    play: [['is', 'v("screen") === "cover" && s("Play").visible && s("Help").visible && !s("Home").visible', 'cover with buttons'], ['wait', 1], ['is', 's("Snowman").saying.length > 5', 'the cover invites'], ['shot'], ['click', 'Help'], ['wait', 0.2], ['is', 'v("screen") === "help" && s("Snowman").saying.startsWith("Goal") && !s("Play").visible && s("Home").visible', 'help'], ['click', 'Home'], ['click', 'Credits'], ['wait', 4.5], ['is', 's("Snowman").saying.startsWith("Thank you")', 'credits'], ['click', 'Home'], ['wait', 0.1], ['click', 'Play'], ['is', 's("Snowman").saying.includes("nickname") && v("screen") === "name"', 'asks before the first game'], ['answer', ''], ['is', 'v("nickname") === "" && v("screen") === "name"', 'an empty name is refused'], ['answer', 'abcdefghijklmnop'], ['is', 'v("screen") === "name"', 'a long name is refused'], ['answer', 'Zuzu'], ['wait', 0.3], ['is', 'v("nickname") === "Zuzu" && v("screen") === "play" && v("seconds") === 20', 'a good name starts the game'], ['key', 'right arrow', 0.5], ['is', 's("Snowman").x > 60', 'the snowman moves'], ['click', 'Sound'], ['is', 'v("muted") === 1', 'mute'], ['is', '(window.heardCoins = played().filter((q) => q === "Coin").length) >= 0', 'count the coin sounds'], ['put', 'Snowman', 0, -90], ['wait', 5], ['set', 'hats', 7], ['is', 'played().filter((q) => q === "Coin").length === window.heardCoins', 'muted means silent'], ['set', 'hats', 9], ['wait', 16], ['is', 'v("screen") === "end" && s("Snowman").saying.startsWith("Well done, Zuzu") && v("best") >= 9', 'the ending uses the nickname'], ['is', 'clones("Hat") === 0', 'no hats fall after the end'], ['click', 'Play'], ['wait', 0.3], ['is', 'v("screen") === "play" && v("hats") === 0', 'plays again without asking'], ['click', 'Home'], ['wait', 2], ['is', 'v("screen") === "cover" && clones("Hat") === 0', 'home stops the game'], ['flag'], ['is', 'v("nickname") === "" && v("best") === 0 && v("muted") === 0 && v("screen") === "cover"', 'resets']]
  },
  questions: [
    { l: 1, q: 'What is an attract screen?', a: ['A cover that moves to invite players', 'A screen with the high scores only', 'The screen after you lose', 'The page where you write code'], why: 'It catches the eye before the game starts.' },
    { l: 1, q: 'Which three things belong in the help?', a: ['Goal, keys, danger', 'Date, size, color', 'Code, sprites, sounds', 'Name, age, school'], why: 'A new player needs to know what to do, how to do it and what to avoid.' },
    { l: 1, q: 'What do you write in the credits?', a: ['Whose work you used', 'How many points you have', 'Which keys to press', 'Where you live'], why: 'Credits thank the people who made the pictures, sounds and ideas.' },
    { l: 1, q: 'What should a shared game ask a player for?', a: ['A nickname', 'A full real name', 'A home address', 'The name of a school'], why: 'Private facts do not belong in a project that anyone can open.' },
    { l: 2, q: 'The player types nothing and presses enter. What happens?', code: 'ask [Nickname?] and wait\nrepeat until <(length of (answer)) > 0>\n  ask [Please type something] and wait\nend\nset [nickname] to (answer)', a: ['The game asks again', 'The nickname is empty', 'The nickname is 0', 'The game stops'], why: 'The length is 0, so the test is false and the loop asks again.' },
    { l: 2, q: 'Which nickname passes this check?', code: 'if <<(length of (answer)) > 2> and <(length of (answer)) < 8>> then\n  set [nickname] to (answer)\nend', a: ['Pixel', 'Jo', 'Thunderbolt', 'Starfish'], why: 'Pixel has 5 letters. Jo has 2, Starfish has 8 and Thunderbolt has 11.' },
    { l: 2, q: 'muted is 1. What does this do?', code: 'when I receive [good]\nif <(muted) = 0> then\n  start sound [Coin]\nend', a: ['Nothing is heard', 'The coin sound plays', 'The volume is set to 1', 'The message is sent again'], why: 'The test is false, so the sound never starts.' },
    { l: 2, q: 'How long is the hint hidden in each round?', code: 'forever\n  show\n  wait 0.7 seconds\n  hide\n  wait 0.2 seconds\nend', a: ['0.2 seconds', '0.7 seconds', '0.9 seconds', '0.5 seconds'], why: 'After hide the script waits 0.2 seconds before it shows again.' },
    { l: 2, q: 'What is the nickname after this runs?', code: 'set [typed] to [Moonwalker]\nset [nickname] to []\nset [i] to 0\nrepeat 4\n  change [i] by 1\n  set [nickname] to (join (nickname) (letter (i) of (typed)))\nend', prove: ['v("nickname")'], a: ['Moon', 'Moonwalker', 'walk', 'M'], why: 'The loop joins letters 1 to 4. That is one way to cut a long name.' },
    { l: 3, q: 'Players can start the game by clicking where the hidden flag was. What is true?', a: ['A hidden sprite cannot be clicked, so look for another cause', 'Hidden sprites still react to clicks, so delete the flag', 'The stage passes the click on to the flag', 'Only the first click on a hidden sprite works'], why: 'Scratch ignores clicks on hidden sprites. The flag may only be faded with ghost, or behind something.' },
    { l: 3, q: 'Home is clicked in the middle of a game, but hats go on falling on the cover. What is the best fix?', code: 'when I receive [start game]\nforever\n  create clone of [myself]\n  wait 0.75 seconds\nend', a: ['Repeat until screen is not play', 'Wait 20 seconds in place of 0.75', 'Hide the hat sprite on the cover', 'Send start game a second time'], why: 'The loop itself must check the screen. Clones would still be made even if you hide the original.' },
    { l: 3, q: 'Which check lets "0" through as a nickname but not an empty answer?', a: ['length of answer > 0', 'answer > 0', 'answer = 0', 'length of answer = 0'], why: 'The text 0 has one letter. The test answer > 0 would refuse it.' },
    { l: 3, q: 'How many times is the question asked before this list of answers is accepted?', code: 'delete all of [answers]\nadd [] to [answers]\nadd [abcdefghijkl] to [answers]\nadd [Zed] to [answers]\nset [asked] to 1\nrepeat until <<(length of (item (asked) of [answers])) > 0> and <(length of (item (asked) of [answers])) < 11>>\n  change [asked] by 1\nend', prove: ['v("asked")'], a: ['3', '1', '2', '4'], why: 'The first is empty and the second has 12 letters. The third one fits.' },
    { l: 3, q: 'Half of your visitors leave after ten seconds. Your game has a black first screen and starts on the key K. What helps most?', a: ['A moving cover that tells the start key', 'Three more levels at the end', 'A longer list of credits', 'A second key that also starts'], why: 'People leave because they do not know what to do. They never see the levels.' }
  ]
}
