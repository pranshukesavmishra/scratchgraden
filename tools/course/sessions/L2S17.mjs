export default {
  id: 'L2S17', title: 'Title and game-over screens', concept: 'Screens that sprites enter and leave',
  goals: ['I can split a game into screens such as menu, play and results.', 'I can make each sprite show only on its own screens.', 'I can build buttons that change the screen.'],
  hook: 'Think of the last game you opened. You did not start to play at once. What did you see first, and what did you see at the very end?',
  explain: [
    "A **screen** is what the player sees at one time: a menu, the game, the results. One variable called **screen** stores which one is on.",
    "To change the screen, set the variable first and then **broadcast [new screen]**. Every sprite receives it, looks at the variable and decides: show or hide.",
    "Each sprite needs to know only its own screens. A Start button asks \"is it the menu?\" A coin asks \"is it play?\" No sprite has to hide the others.",
    "Showing a screen is not the same as starting a game. Coming back from **pause** shows the play screen again, but the score must stay. So the reset belongs to the Start button, not to the screen."
  ],
  why: 'A title tells players what the game is, and a results screen makes them want another go.',
  blocks: ['broadcast ()', 'when I receive ()', 'when this sprite clicked', 'show', 'hide', 'switch backdrop to ()', 'set () to ()'],
  examples: [
    { title: 'A button that knows its screen', code: 'when I receive [new screen]\nif <(screen) = [menu]> then\n  show\nelse\n  hide\nend', note: 'It shows for the menu and hides for every other screen.' },
    { title: 'A Start button', code: 'when this sprite clicked\nset [screen] to [play]\nbroadcast [new screen]\nbroadcast [start game]', note: 'Two messages: one changes the view, the other resets and starts the game.' },
    { title: 'Pause and go on', code: 'when [p] key pressed\nif <(screen) = [play]> then\n  set [screen] to [pause]\nelse\n  if <(screen) = [pause]> then\n    set [screen] to [play]\n  end\nend\nbroadcast [new screen]', note: 'start game is not sent here, so the score is kept.' }
  ],
  vocab: ['Screen: what the player sees at one time.', 'Menu: the screen with the first choices.', 'Pause: a stop that keeps the game as it is.', 'Results: the screen that shows how it went.'],
  teach: ['Let the class name the screens of a game they know. Draw one box for each and arrows for the buttons.', 'Make a table with sprites down the side and screens across the top. Tick where each sprite shows.', 'Build one button with show and hide from the table. Copy the script to the next sprite and change only the screen name.', 'Press Start twice and ask what must be reset. Put that in start game.', 'Add pause last. Test that the score and the places stay the same.'],
  watch: ['A sprite shows on every screen, because it has show but no else with hide.', 'The message is sent before the variable is set, so the sprites check the old screen. Set first, then send.', 'A hidden button is tested by its key and still works. Clicks cannot reach a hidden sprite, but keys can, so check the screen in key scripts.'],
  ask: ['Why set the variable before the broadcast? The receivers read it as soon as they start.', 'Why does pause not send start game? That message resets the score.', 'Which screens must a player be able to leave? All of them.'],
  support: 'Start with two screens, menu and play. Add results only when both work.',
  stretch: 'Add a screen where the player picks one of two characters before the game begins.',
  homework: 'Design the screens of a game about your street on paper. Draw each button and an arrow to the screen it opens.',
  easy: {
    title: 'Star Tap Menu', story: 'A small game with a real front door: a menu, a ten-second game and a results screen.', how: 'Click the round green button to start. Then click the star as often as you can.',
    backdrops: ['Space City 1', 'Stars', 'Rays'], vars: { screen: 'menu', score: 0, seconds: 10 }, show: ['score', 'seconds'],
    stage: { code: `
when I receive [new screen]
if <(screen) = [menu]> then
  switch backdrop to [Space City 1]
end
if <(screen) = [play]> then
  switch backdrop to [Stars]
end
if <(screen) = [results]> then
  switch backdrop to [Rays]
end` },
    sprites: [
      { name: 'Start Button', from: 'Button1', x: 0, y: -60, size: 110, sounds: ['Zip', 'Win'], give: 'when green flag clicked\nset [screen] to [menu]\nset [score] to 0\nbroadcast [new screen]', code: `
when I receive [new screen]
if <(screen) = [menu]> then
  show
  say [Star Tap! Click me to start]
end
if <(screen) = [play]> then
  hide
end
if <(screen) = [results]> then
  show
  say (join (join [Stars: ] (score)) [. Click to play again])
end

when this sprite clicked
if <not <(screen) = [play]>> then
  start sound [Zip]
  set [score] to 0
  set [seconds] to 10
  set [screen] to [play]
  broadcast [new screen]
  repeat 10
    wait 1 seconds
    change [seconds] by -1
  end
  set [screen] to [results]
  start sound [Win]
  broadcast [new screen]
end` },
      { name: 'Star', x: 0, y: 80, size: 130, sounds: ['Collect'], code: `
when I receive [new screen]
if <(screen) = [play]> then
  go to x: 0 y: 80
  show
else
  hide
end

when this sprite clicked
if <(screen) = [play]> then
  start sound [Collect]
  change [score] by 1
  go to x: (pick random -200 to 200) y: (pick random -140 to 140)
end` }
    ],
    steps: [
      { title: 'Show the menu', do: 'The button receives new screen. On the menu it shows and says the name of the game.' },
      { title: 'Hide during play', do: 'Add an if for play that hides it, and an if for results that shows it with the score.' },
      { title: 'Start the game', do: 'When clicked, set score, seconds and screen. Then broadcast new screen.', code: 'set [score] to 0\nset [screen] to [play]\nbroadcast [new screen]' },
      { title: 'Count ten seconds', do: 'Under that, count down and then switch to results.' },
      { title: 'Let the star play', do: 'The star shows only in play. A click scores and moves it.' },
      { title: 'Change the backdrop', do: 'On the Stage, pick one backdrop for each screen.' }
    ],
    play: [['is', 'v("screen") === "menu" && s("Start Button").visible && !s("Star").visible', 'menu first'], ['shot'], ['click', 'Start Button'], ['is', 'v("screen") === "play" && s("Star").visible && !s("Start Button").visible && backdrop() === "Stars"', 'play screen'], ['click', 'Star'], ['click', 'Star'], ['is', 'v("score") === 2', 'stars count'], ['wait', 10.2], ['is', 'v("screen") === "results" && s("Start Button").saying.includes("Stars: 2") && !s("Star").visible', 'results'], ['click', 'Start Button'], ['is', 'v("score") === 0 && v("screen") === "play"', 'play again'], ['flag'], ['is', 'v("screen") === "menu" && !s("Star").visible', 'back to the menu']]
  },
  tough: {
    title: 'Beetle Maze', story: 'Bring the beetle through four walls to the star, past a rolling ball. The game has five screens: menu, help, play, pause and results.', how: 'Click the round button for play or help. Arrow keys move the beetle, p pauses, and the house brings you home.',
    backdrops: ['Jungle', 'Light', 'Neon Tunnel', 'Party'], vars: { screen: 'menu', bumps: 0, seconds: 0, best: 999 }, show: ['bumps', 'seconds'],
    stage: { code: `
when green flag clicked
set [screen] to [menu]
set [bumps] to 0
set [seconds] to 0
broadcast [new screen]

when I receive [new screen]
if <(screen) = [menu]> then
  switch backdrop to [Jungle]
end
if <(screen) = [help]> then
  switch backdrop to [Light]
end
if <<(screen) = [play]> or <(screen) = [pause]>> then
  switch backdrop to [Neon Tunnel]
end
if <(screen) = [results]> then
  switch backdrop to [Party]
end

when [p] key pressed
if <(screen) = [play]> then
  set [screen] to [pause]
  broadcast [new screen]
else
  if <(screen) = [pause]> then
    set [screen] to [play]
    broadcast [new screen]
  end
end

when green flag clicked
forever
  wait 1 seconds
  if <(screen) = [play]> then
    change [seconds] by 1
  end
end` },
    sprites: [
      ...[['A', -120, -70], ['B', -30, 70], ['C', 60, -70], ['D', 150, 70]].map(([n, x, y]) => ({ name: 'Wall ' + n, from: 'Paddle', x, y, dir: 0, size: 250, visible: false, code: `
when I receive [new screen]
if <<(screen) = [play]> or <(screen) = [pause]>> then
  show
else
  hide
end` })),
      { name: 'Finish', from: 'Star', x: 205, y: 130, size: 90, visible: false, code: `
when I receive [new screen]
if <<(screen) = [play]> or <(screen) = [pause]>> then
  show
else
  hide
end` },
      { name: 'Roller', from: 'Beachball', x: 15, y: 0, size: 50, visible: false, vars: { speed: 3 }, code: `
when I receive [new screen]
if <<(screen) = [play]> or <(screen) = [pause]>> then
  show
else
  hide
end

when I receive [start game]
go to x: 15 y: 0
set [speed] to 3

when green flag clicked
forever
  if <(screen) = [play]> then
    change y by (speed)
    turn right 10 degrees
    if <(y position) > 150> then
      set [speed] to -3
    end
    if <(y position) < -150> then
      set [speed] to 3
    end
  end
end` },
      { name: 'Player', from: 'Beetle', x: -205, y: -140, size: 42, visible: false, sounds: ['Boing', 'Win'], code: `
when I receive [new screen]
if <<(screen) = [play]> or <(screen) = [pause]>> then
  show
else
  hide
end

when I receive [start game]
go to x: -205 y: -140
point in direction 90
set [bumps] to 0
set [seconds] to 0

when green flag clicked
forever
  if <(screen) = [play]> then
    if <key [right arrow] pressed?> then
      point in direction 90
      change x by 4
    end
    if <key [left arrow] pressed?> then
      point in direction -90
      change x by -4
    end
    if <key [up arrow] pressed?> then
      point in direction 0
      change y by 4
    end
    if <key [down arrow] pressed?> then
      point in direction 180
      change y by -4
    end
    if <<<touching [Wall A] ?> or <touching [Wall B] ?>> or <<touching [Wall C] ?> or <<touching [Wall D] ?> or <touching [Roller] ?>>>> then
      start sound [Boing]
      change [bumps] by 1
      go to x: -205 y: -140
    end
    if <touching [Finish] ?> then
      start sound [Win]
      if <(seconds) < (best)> then
        set [best] to (seconds)
      end
      set [screen] to [results]
      broadcast [new screen]
    end
  end
end` },
      { name: 'Guide', from: 'Kiran', x: -120, y: -20, size: 90, code: `
when I receive [new screen]
hide
if <(screen) = [menu]> then
  switch costume to [kiran-a]
  show
  say [Welcome to Beetle Maze!]
end
if <(screen) = [help]> then
  switch costume to [kiran-e]
  show
  say [Arrow keys move. Do not touch walls or the ball. p is pause.]
end
if <(screen) = [results]> then
  switch costume to [kiran-d]
  show
  say (join (join (seconds) [ seconds. Best: ]) (best))
end` },
      { name: 'Play Button', from: 'Button1', x: 60, y: -70, size: 85, sounds: ['Zip'], code: `
when I receive [new screen]
if <<(screen) = [menu]> or <(screen) = [results]>> then
  show
  say [Play]
else
  hide
end

when this sprite clicked
start sound [Zip]
set [screen] to [play]
broadcast [start game]
broadcast [new screen]` },
      { name: 'Help Button', from: 'Button2', x: 170, y: -70, size: 75, code: `
when I receive [new screen]
if <(screen) = [menu]> then
  show
  say [Help]
else
  hide
end

when this sprite clicked
set [screen] to [help]
broadcast [new screen]` },
      { name: 'Home', from: 'Home Button', x: 205, y: -145, size: 75, visible: false, code: `
when I receive [new screen]
if <<(screen) = [menu]> or <(screen) = [play]>> then
  hide
else
  show
end

when this sprite clicked
set [screen] to [menu]
broadcast [new screen]` }
    ],
    steps: [
      { title: 'Make the table', do: 'List the sprites and the five screens. Tick where each sprite shows. Walls, star, ball and beetle show on play and on pause.' },
      { title: 'Change screens on the Stage', do: 'Under the flag set screen to menu and broadcast new screen. When it is received, pick the backdrop.' },
      { title: 'Show and hide', do: 'Turn each row of the table into one if else.', code: 'when I receive [new screen]\nif <<(screen) = [play]> or <(screen) = [pause]>> then\n  show\nelse\n  hide\nend' },
      { title: 'Build the buttons', do: 'Play, Help and Home each set screen and send the message. Only Play also sends start game.' },
      { title: 'Move only in play', do: 'Beetle, ball and clock all check for screen = play in their loops. That alone makes pause work.' },
      { title: 'Pause with p', do: 'The p key swaps play and pause. On the other screens it does nothing.' },
      { title: 'Show the results', do: 'At the star, save the best time and switch to results. The guide reads out both times.' }
    ],
    hints: ['Do not use glide for the ball. A glide runs on during pause, but small changes in a loop stop at once.', 'If the beetle jumps to the start after a pause, the reset is in new screen. Move it to start game.', 'If a button shows on the wrong screen, compare its if with your table.'],
    play: [['is', 'v("screen") === "menu" && s("Play Button").visible && s("Help Button").visible && !s("Player").visible', 'menu'], ['click', 'Help Button'], ['is', 'v("screen") === "help" && s("Guide").saying.includes("Arrow") && !s("Play Button").visible && s("Home").visible', 'help'], ['key', 'p', 0.1], ['is', 'v("screen") === "help"', 'p does nothing on help'], ['click', 'Home'], ['click', 'Play Button'], ['is', 'v("screen") === "play" && s("Player").visible && s("Wall A").visible && !s("Guide").visible', 'play'], ['key', 'up arrow', 0.8], ['is', 's("Player").y > -80', 'beetle moves'], ['wait', 1.2], ['shot'], ['key', 'p', 0.1], ['is', 'v("screen") === "pause" && s("Player").visible && s("Home").visible', 'pause'], ['key', 'up arrow', 0.6], ['set', 'bumps', 2], ['wait', 1.5], ['is', 'v("seconds") <= 3', 'clock stands still'], ['key', 'p', 0.1], ['is', 'v("screen") === "play" && s("Player").y > -80 && v("bumps") === 2', 'pause keeps the game'], ['put', 'Player', -120, -70], ['wait', 0.1], ['is', 'v("bumps") === 3 && s("Player").x === -205', 'a wall counts once and sends back'], ['put', 'Player', 205, 125], ['wait', 0.2], ['is', 'v("screen") === "results" && v("best") === v("seconds") && s("Guide").saying.includes("Best") && !s("Wall A").visible', 'results with best time'], ['click', 'Play Button'], ['is', 'v("bumps") === 0 && s("Player").x === -205', 'new game is reset'], ['flag'], ['is', 'v("screen") === "menu" && !s("Player").visible', 'back to the menu']]
  },
  questions: [
    { l: 1, q: 'Which screen does a player usually see first?', a: ['The menu', 'The results', 'The pause screen', 'The last level'], why: 'The menu shows the title and the first choices.' },
    { l: 1, q: 'What does a pause screen keep?', a: ['The score and all places', 'Only the music', 'Only the best time', 'Nothing at all'], why: 'Pause stops the game but does not reset it.' },
    { l: 1, q: 'Which two blocks make a sprite belong to a screen?', a: ['show and hide', 'say and think', 'move and turn', 'join and round'], why: 'A sprite shows on its own screens and hides on the others.' },
    { l: 1, q: 'How do all sprites learn that the screen has changed?', a: ['They receive a message', 'They count the seconds', 'They touch each other', 'They read the backdrop colors'], why: 'One broadcast reaches every sprite.' },
    { l: 2, q: 'On which screens is this sprite visible?', code: 'when I receive [new screen]\nif <(screen) = [shop]> then\n  show\nelse\n  hide\nend', a: ['Only on shop', 'On all but shop', 'On every screen', 'On none'], why: 'The else part hides it whenever the screen is not shop.' },
    { l: 2, q: 'What goes wrong with this order?', code: 'broadcast [new screen]\nwait 1 seconds\nset [screen] to [play]', a: ['Sprites check the old screen name', 'Sprites receive nothing', 'The variable cannot be set', 'All sprites are deleted'], why: 'The receivers read the variable before it is changed.' },
    { l: 2, q: 'p is pressed three times, starting in play. Which screen is on?', code: 'when [p] key pressed\nif <(screen) = [play]> then\n  set [screen] to [pause]\nelse\n  set [screen] to [play]\nend', a: ['pause', 'play', 'menu', 'It is empty'], why: 'pause, play, pause.' },
    { l: 2, q: 'After Home and then p, the game suddenly runs behind the menu. How do you fix the p script?', a: ['Let p work only on play and pause', 'Hide the Home button', 'Use another key such as q', 'Send the message two times'], why: 'A key works on any screen, so the script must check the screen first.' },
    { l: 2, q: 'What is screen after both scripts have run?', code: 'when green flag clicked\nset [screen] to [menu]\nset [lives] to 0\nbroadcast [check]\n\nwhen I receive [check]\nif <(lives) = 0> then\n  set [screen] to [over]\nend', prove: ['v("screen")'], a: ['over', 'menu', 'play', 'check'], why: 'lives is 0, so the receiver changes the screen to over.' },
    { l: 3, q: 'The score goes to 0 every time the player comes back from pause. Where is the mistake?', a: ['The reset is in the new screen script', 'The pause key is pressed too long', 'The score is shown on the stage', 'The Start button sends two messages'], why: 'Pause also sends new screen. The reset must be in a script that only Start begins.' },
    { l: 3, q: 'An enemy moves by glide 3 secs. What happens when the game is paused in the middle of a glide?', a: ['It goes on to the end of the glide', 'It stops right there', 'It jumps back to the start', 'It is hidden by the glide'], why: 'The state is checked only between blocks, and a glide is one long block.' },
    { l: 3, q: 'What is seconds at the end?', code: 'set [seconds] to 0\nset [screen] to [play]\nset [n] to 0\nrepeat 8\n  change [n] by 1\n  if <(n) = 6> then\n    set [screen] to [pause]\n  end\n  if <(screen) = [play]> then\n    change [seconds] by 1\n  end\nend', prove: ['v("seconds")'], a: ['5', '6', '8', '2'], why: 'The clock counts in rounds 1 to 5. From round 6 on the screen is pause.' },
    { l: 3, q: 'A game has 4 screens and 10 sprites. Which plan is easiest to grow?', a: ['Each sprite checks which screens are its own', 'The Stage hides each sprite by its name', 'Each button hides all other sprites', 'Every screen is a new project'], why: 'A new sprite needs only its own check. No other sprite has to change.' },
    { l: 3, q: 'Which screen shows after this code?', code: 'set [screen] to [help]\nif <(screen) = [menu]> then\n  set [screen] to [play]\nelse\n  if <<(screen) = [help]> or <(screen) = [results]>> then\n    set [screen] to [menu]\n  end\nend', prove: ['v("screen")'], a: ['menu', 'play', 'help', 'results'], why: 'help is not menu, so the else part runs, and help leads back to menu.' }
  ]
}
