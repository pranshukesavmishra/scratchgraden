export default {
  id: 'L2S43', title: 'Playtesting', concept: 'Measuring how people play and changing the game by data',
  goals: ['I can make a game record tries, wins and times in lists.', 'I can work out an average and a win rate from the lists.', 'I can use a rule that says when a game should be easier or harder.'],
  hook: 'You made the game, so you can win it with your eyes closed. That makes you the worst person in the world to judge how hard it is.',
  explain: [
    "**Playtesting** means watching other people play. Do not help and do not explain. Every time they get stuck you learn something about the game.",
    "Opinions differ, numbers help. Let the game keep a **log**: one item in a list for each try. Useful things to log are won or lost, how long it took and how close it was.",
    "Turn the log into two numbers. The **average** is the sum divided by the count. The **win rate** is the wins divided by the tries, times 100.",
    "Decide the rule before you look at the data. For example: under 40 percent wins means too hard, over 70 percent means too easy. Change **one** thing, test again and compare."
  ],
  why: 'Game studios collect such logs from thousands of players and adjust levels where too many people give up.',
  blocks: ['add () to []', 'length of []', 'item () of []', 'timer', 'reset timer', '() / ()', 'round ()'],
  examples: [
    { title: 'Log one try', code: 'add (round (timer)) to [times]\nadd (won) to [results]', note: 'won is 1 or 0. Both lists grow together, one item for each try.' },
    { title: 'The average of a list', code: 'set [sum] to 0\nset [i] to 0\nrepeat (length of [times])\n  change [i] by 1\n  change [sum] by (item (i) of [times])\nend\nset [average] to ((sum) / (length of [times]))', note: 'Add all the items, then divide by how many there are.' },
    { title: 'A rule for changes', code: 'if <(rate) < 40> then\n  say [Too hard]\nelse\n  if <(rate) > 70> then\n    say [Too easy]\n  else\n    say [Just right]\n  end\nend', note: 'The two limits were chosen before the test.' }
  ],
  vocab: ['Playtest: watching people play to learn about the game.', 'Log: a list of what happened.', 'Average: the sum divided by the count.', 'Win rate: how many percent of the tries were won.', 'Tester: a person who plays to find problems.'],
  teach: ['Let one child play another child\'s game while the maker must stay silent for one minute. Collect what the maker noticed.', 'Ask the class how hard a game is, then run the log for ten tries. Compare the guesses with the win rate.', 'Work out one average on the board, step by step, with only four numbers.', 'Change the speed and the size at the same time. Ask which one helped. Nobody can know. So change one thing.'],
  watch: ['The report divides by 0 because no try was logged yet. Test that the list is not empty.', 'Old logs from the last run are still in the lists. Empty them on the flag.', 'A try is logged twice, once by the player and once by the zone. Only one script may write the log.'],
  ask: ['Why should the maker not help the tester? Because later nobody will be there to help the player.', 'What does a win rate of 95 percent tell you? The game is probably too easy.', 'Why change only one thing at a time? So you know what caused the difference.'],
  support: 'Log only wins and losses at first. Add the times when the win rate works.',
  stretch: 'Let the game change the level by itself after each report, without asking.',
  homework: 'Let two people at home play one of your games. Write down one number and one sentence for each of them.',
  easy: {
    title: 'Click Counter Report', story: 'How fast can people tap the egg? The little dinosaur measures rounds of 5 seconds and writes a report.', how: 'Click the egg to start. Click as often as you can for 5 seconds. Play several rounds.',
    backdrops: ['Jurassic'], vars: { clicks: 0, playing: 0, average: 0, sum: 0, i: 0 }, lists: { rounds: [] }, show: ['clicks', 'average', 'rounds'],
    sprites: [
      { name: 'Egg', from: 'Egg', x: -60, y: -80, size: 180, sounds: ['Pop'], code: `
when green flag clicked
set [playing] to 0
set [clicks] to 0
set [average] to 0
delete all of [rounds]
switch costume to [egg-a]
set size to 180 %

when this sprite clicked
if <(playing) = 0> then
  set [clicks] to 0
  set [playing] to 1
  broadcast [round]
end
if <(playing) = 1> then
  change [clicks] by 1
  start sound [Pop]
  set size to 200 %
  wait 0.05 seconds
  set size to 180 %
end` },
      { name: 'Dino', from: 'Dinosaur2', x: 60, y: -75, size: 75, sounds: ['Win'], code: `
when green flag clicked
say [Click the egg to start]

when I receive [round]
say [Go!]
wait 5 seconds
set [playing] to 2
add (clicks) to [rounds]
work out average
start sound [Win]
next costume
say (join (join (clicks) [ clicks. That is ]) (join ((clicks) / 5) [ each second.])) for 3 seconds
say (join [Average of all rounds: ] (average))
set [playing] to 0

define work out average :: fast
set [sum] to 0
set [i] to 0
repeat (length of [rounds])
  change [i] by 1
  change [sum] by (item (i) of [rounds])
end
set [average] to ((round (((sum) / (length of [rounds])) * 10)) / 10)` }
    ],
    steps: [
      { title: 'Count clicks', do: 'The first click starts a round. Each click while playing is 1 adds 1 to clicks.' },
      { title: 'Stop after 5 seconds', do: 'When the dinosaur hears round, it waits 5 seconds and sets playing to 2, so late clicks do not count.' },
      { title: 'Log the round', do: 'Add clicks to the list rounds. There is one item for each round.' },
      { title: 'Work out the average', do: 'Add up all items with a loop and divide by the length of the list.', code: 'repeat (length of [rounds])\n  change [i] by 1\n  change [sum] by (item (i) of [rounds])\nend' },
      { title: 'Say the report', do: 'Tell the clicks for each second and then the average of all rounds.' }
    ],
    play: [['is', 'l("rounds").length === 0 && v("clicks") === 0', 'empty log'], ['click', 'Egg'], ['click', 'Egg'], ['click', 'Egg'], ['click', 'Egg'], ['is', 'v("clicks") === 4 && v("playing") === 1', 'counts each click once'], ['shot'], ['wait', 5], ['is', 'l("rounds").length === 1 && l("rounds")[0] == 4', 'the round is logged'], ['click', 'Egg'], ['is', 'v("clicks") === 4', 'late clicks do not count'], ['wait', 3.5], ['is', 's("Dino").saying === "Average of all rounds: 4"', 'report'], ['click', 'Egg'], ['wait', 8.5], ['is', 'l("rounds").length === 2 && v("average") === 2.5', 'average of 4 and 1'], ['flag'], ['is', 'l("rounds").length === 0 && v("average") === 0', 'resets']]
  },
  tough: {
    title: 'Test Bench', story: 'A small timing game is on the test bench. After every five tries the game studies its own log and tells you if it should be easier or harder.', how: 'Press space to stop the arrow over the green zone. After 5 tries press A to accept the advice, or space to play on.',
    backdrops: ['Chalkboard'], vars: { zone: 60, pace: 5, state: 'play', wins: 0, rate: 0, 'average miss': 0, 'average time': 0, advice: '', i: 0, tries: 0, miss: 0 }, lists: { results: [], misses: [], times: [] }, show: ['zone', 'pace', 'tries'],
    stage: { code: `
when green flag clicked
set [zone] to 60
set [pace] to 5
set [tries] to 0
delete all of [results]
delete all of [misses]
delete all of [times]
broadcast [new try]

when I receive [try over]
change [tries] by 1
add (miss) to [misses]
add ((round ((timer) * 10)) / 10) to [times]
if <(miss) < ((zone) * (0.45))> then
  add 1 to [results]
else
  add 0 to [results]
end
broadcast [mark]
wait 0.8 seconds
if <((tries) mod 5) = 0> then
  study log
  broadcast [report]
else
  broadcast [new try]
end

define study log :: fast
set [wins] to 0
set [average miss] to 0
set [average time] to 0
set [i] to ((tries) - 5)
repeat 5
  change [i] by 1
  change [wins] by (item (i) of [results])
  change [average miss] by ((item (i) of [misses]) / 5)
  change [average time] by ((item (i) of [times]) / 5)
end
set [rate] to (((wins) / 5) * 100)
set [advice] to [keep]
if <(rate) < 40> then
  set [advice] to [easier]
end
if <(rate) > 60> then
  set [advice] to [harder]
end

when [a] key pressed
if <(state) = [report]> then
  if <<(advice) = [harder]> and <(zone) > 25>> then
    change [zone] by -10
    change [pace] by 1
  end
  if <<(advice) = [easier]> and <(zone) < 120>> then
    change [zone] by 15
    if <(pace) > 2> then
      change [pace] by -1
    end
  end
  broadcast [new try]
end` },
    sprites: [
      { name: 'Track', from: 'Line', x: 0, y: 30, size: 48, code: `
when green flag clicked
go to x: 0 y: 30
set [brightness] effect to 60` },
      { name: 'Zone', from: 'Paddle', x: 30, y: 30, size: 60, code: `
when I receive [new try]
go to x: (pick random -65 to 65) y: 30
set size to (zone) %` },
      { name: 'Arrow', from: 'Arrow1', x: -100, y: 62, size: 70, costume: 'arrow1-c', sounds: ['Coin', 'Low Boing'], vars: { step: 5 }, code: `
when I receive [new try]
set [state] to [play]
set x to -105
set y to 62
set [step] to (pace)
clear graphic effects
reset timer
repeat until <not <(state) = [play]>>
  change x by (step)
  if <(x position) > 105> then
    set [step] to ((0) - (pace))
  end
  if <(x position) < -105> then
    set [step] to (pace)
  end
end

when [space] key pressed
if <(state) = [play]> then
  if <(timer) > 0.2> then
    set [state] to [stopped]
    set [miss] to (round ([abs] of ((x position) - ([x position] of [Zone]))))
    if <(miss) < ((zone) * (0.45))> then
      start sound [Coin]
      set [color] effect to 70
    else
      start sound [Low Boing]
      set [ghost] effect to 40
    end
    broadcast [try over]
  end
else
  if <(state) = [report]> then
    broadcast [new try]
  end
end` },
      { name: 'Mark', from: 'Button4', x: -100, y: -50, size: 45, visible: false, vars: { row: 0 }, code: `
when green flag clicked
hide
set [row] to 0

when I receive [mark]
if <(row) = 0> then
  if <((tries) mod 5) = 1> then
    broadcast [wipe]
    wait 0 seconds
  end
  set [row] to (tries)
  create clone of [myself]
  set [row] to 0
end

when I receive [wipe]
if <(row) > 0> then
  delete this clone
end

when I start as a clone
go to x: (((((row) - 1) mod 5) * 40) - 80) y: -50
if <(item (row) of [results]) = 1> then
  switch costume to [button4-a]
else
  switch costume to [button4-b]
  set [ghost] effect to 65
end
show` },
      { name: 'Tester', from: 'Dee', x: 190, y: -85, size: 65, sounds: ['Tada'], code: `
when I receive [new try]
switch costume to [dee-a]
say []

when I receive [report]
set [state] to [report]
switch costume to [dee-b]
start sound [Tada]
if <(advice) = [keep]> then
  say (join (rate) [% wins. Just right! Space goes on.])
else
  say (join (join (rate) [% wins. Make it ]) (join (advice) [? Press A.]))
end` }
    ],
    steps: [
      { title: 'Build the mini game', do: 'The arrow runs left and right by step while state is play. The green zone jumps to a new place for each try.' },
      { title: 'Stop and measure', do: 'Space changes the state and measures miss: the distance between the arrow and the zone.', code: 'set [miss] to (round ([abs] of ((x position) - ([x position] of [Zone]))))' },
      { title: 'Write the log', do: 'On try over, the stage adds the miss, the time and a 1 or 0 to three lists. Nobody else writes to them.' },
      { title: 'Show marks', do: 'Make one check mark clone for each try. A lost try is a faded one. Wipe them before a new set of five.' },
      { title: 'Study the last five', do: 'Start i at tries - 5 and walk over five items. Add the wins and the averages, then work out the rate.' },
      { title: 'Give advice', do: 'Under 40 percent say easier, over 60 say harder, in between keep the level.' },
      { title: 'Apply it', do: 'A changes the zone and the pace a little, but never past the limits. Then the next try starts.' }
    ],
    hints: ['A held space key stops the next try at once. Ignore the key for the first 0.2 seconds of a try.', 'If the rate is above 100, you counted all wins and not only the last five.', 'If the advice never changes the game, look at the state. A works only when the state is report.'],
    play: [['wait', 0.3], ['is', 'v("state") === "play" && l("results").length === 0 && s("Zone").size === 60', 'first try runs'], ['key', 'space'], ['wait', 0.1], ['is', 'l("results").length === 1 && l("times").length === 1 && l("misses").length === 1 && clones("Mark") === 1', 'one try is logged once'], ['is', 'l("results")[0] == (l("misses")[0] < 27 ? 1 : 0)', 'the log is honest'], ['wait', 1.3], ['key', 'space'], ['wait', 1.4], ['key', 'space'], ['wait', 1.2], ['shot'], ['key', 'space'], ['wait', 1.4], ['key', 'space'], ['wait', 1], ['is', 'v("tries") === 5 && v("state") === "report" && clones("Mark") === 5', 'a report after five tries'], ['is', 'v("rate") === l("results").reduce((a, b) => a + Number(b), 0) * 20', 'the win rate is right'], ['is', 's("Tester").saying.startsWith(String(v("rate")) + "% wins")', 'the tester reads it out'], ['set', 'advice', 'easier'], ['key', 'a'], ['is', 'v("zone") === 75 && v("pace") === 4 && v("state") === "play"', 'easier: bigger zone and slower'], ['is', 's("Zone").size === 75', 'the zone really grows'], ['set', 'tries', 9], ['set', 'state', 'report'], ['set', 'advice', 'harder'], ['key', 'a'], ['is', 'v("zone") === 65 && v("pace") === 5', 'harder'], ['key', 'a'], ['is', 'v("zone") === 65', 'A does nothing during a try'], ['flag'], ['is', 'v("tries") === 0 && l("results").length === 0 && v("zone") === 60 && clones("Mark") === 0', 'resets']]
  },
  questions: [
    { l: 1, q: 'What should you do while a tester plays your game?', a: ['Watch and stay silent', 'Tell them every trick', 'Play the hard parts for them', 'Change the code as they play'], why: 'Later players will not have you next to them, so watch where they get stuck.' },
    { l: 1, q: 'What is a log?', a: ['A record of what happened', 'The last level of a game', 'A list of all sprites', 'A kind of loop'], why: 'A log keeps one entry for every try, so you can study it later.' },
    { l: 1, q: 'How do you work out an average?', a: ['Add all numbers, divide by how many', 'Take the biggest number', 'Add all numbers, times two', 'Take the first and the last'], why: 'The sum is shared equally between all the entries.' },
    { l: 1, q: 'Why change only one thing between two tests?', a: ['So you know what made the difference', 'Because Scratch allows only one', 'So the test takes longer', 'Because lists hold one item'], why: 'With two changes you cannot tell which one helped.' },
    { l: 2, q: 'What is the average?', code: 'delete all of [times]\nadd 4 to [times]\nadd 8 to [times]\nadd 6 to [times]\nset [sum] to 0\nset [i] to 0\nrepeat (length of [times])\n  change [i] by 1\n  change [sum] by (item (i) of [times])\nend\nset [average] to ((sum) / (length of [times]))', prove: ['v("average")'], a: ['6', '18', '8', '3'], why: '4 plus 8 plus 6 is 18, and 18 divided by 3 is 6.' },
    { l: 2, q: '8 tries, 2 wins. What is the win rate in percent?', code: 'set [rate] to (((wins) / (tries)) * 100)', proof: 'set [wins] to 2\nset [tries] to 8\nset [rate] to (((wins) / (tries)) * 100)', prove: ['v("rate")'], a: ['25', '16', '4', '75'], why: '2 divided by 8 is 0.25, and times 100 is 25.' },
    { l: 2, q: 'The rate is 40. What does the game say?', code: 'if <(rate) < 40> then\n  say [easier]\nelse\n  say [keep]\nend', proof: 'set [rate] to 40\nif <(rate) < 40> then\n  say [easier]\nelse\n  say [keep]\nend', prove: ['s("Cat").saying'], a: ['keep', 'easier', '40', 'harder'], why: '40 is not less than 40, so the else part runs.' },
    { l: 2, q: 'Your friends all win on the first try and stop after a minute. What does the data suggest?', a: ['The game is too easy', 'The game is too hard', 'The game has a sound bug', 'The game needs fewer levels'], why: 'If everyone wins at once, there is no challenge to stay for.' },
    { l: 2, q: 'The log has 12 tries. This block studies only a part of them. Which tries?', code: 'set [i] to ((length of [results]) - 5)\nrepeat 5\n  change [i] by 1\n  change [wins] by (item (i) of [results])\nend', a: ['8 to 12', '1 to 5', '7 to 11', '5 to 12'], why: 'i starts at 7 and is raised before each read, so it reads 8, 9, 10, 11 and 12.' },
    { l: 3, q: 'The report shows a strange value when nobody has played yet. Why?', code: 'set [average] to ((sum) / (length of [times]))', a: ['It divides by 0', 'It rounds the sum', 'The list is too long', 'The timer is still running'], why: 'An empty list has the length 0. Check the length before you divide.' },
    { l: 3, q: 'One tester takes 60 seconds, four others take 5 each. What is the average, and what does it hide?', code: 'set [average] to (((60) + ((4) * 5)) / 5)\nset [text] to (join (average) [, but most needed only 5])', prove: ['v("text")'], a: ['16, but most needed only 5', '5, but most needed 60', '65, but most needed 13', '12, but most needed only 5'], why: 'The sum is 80 and 80 / 5 is 16. One very slow try can pull an average far away.' },
    { l: 3, q: 'After "too hard" you make the zone bigger and the arrow slower and add a life. The rate jumps to 95 percent. What now?', a: ['Undo it and change one thing at a time', 'Keep it, because more wins is always better', 'Add two more lives to be safe', 'Delete the log and stop testing'], why: 'The game is now too easy, and you cannot tell which change did it.' },
    { l: 3, q: 'What does the sprite say?', code: 'delete all of [results]\nset [run] to 0\nset [best] to 0\nset [i] to 0\nadd 1 to [results]\nadd 1 to [results]\nadd 0 to [results]\nadd 1 to [results]\nrepeat (length of [results])\n  change [i] by 1\n  if <(item (i) of [results]) = 1> then\n    change [run] by 1\n  else\n    set [run] to 0\n  end\n  if <(run) > (best)> then\n    set [best] to (run)\n  end\nend\nsay (best)', prove: ['s("Cat").saying'], a: ['2', '3', '1', '4'], why: 'It finds the longest row of wins. Two wins come first, then a loss sets run back to 0.' },
    { l: 3, q: 'Every try appears twice in the log. What is the most likely reason?', a: ['Two scripts both write to the list', 'The list was emptied on the flag', 'The tester pressed too softly', 'The average was rounded'], why: 'Let only one script write the log, and send it one message for each try.' }
  ]
}
