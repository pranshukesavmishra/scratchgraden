export default {
  id: 'L2S44', title: 'Advanced debugging', concept: 'Four hidden traps and tests that check themselves',
  goals: ['I can spot a race condition and fix it with broadcast and wait.', 'I can choose between a variable for all sprites and one for this sprite only.', 'I can write a small test that says pass or fail.'],
  hook: 'Some bugs hide when you look at them. The game works nine times, and the tenth time it breaks. Those are not ghosts. They are four old tricks, and you can learn them all.',
  explain: [
    "A **race condition** is when two scripts run at once and the result depends on who is faster. If you need the result of another sprite, use **broadcast and wait**, so nobody has to guess the time.",
    "**Wrong scope**: clones that share one variable all overwrite it. If each clone needs its own value, make the variable **for this sprite only**.",
    "**A loop started twice**: two scripts both start a forever loop, and now everything moves at double speed. Give each run a number. A loop stops as soon as its number is no longer the newest.",
    "**Off by one**: a loop does one round too many or too few. Check the first and the last round by hand. A list with 5 items is read with 1 to 5, not with 0 to 4."
  ],
  why: 'Programmers write self-tests that run in seconds after every change. A test that finds a bug today saves a whole evening next week.',
  blocks: ['broadcast () and wait', 'if <> then else', 'define () with inputs', 'item () of []', 'stop [other scripts in sprite]', '() = ()', 'create clone of ()'],
  examples: [
    { title: 'A race and its fix', code: 'broadcast [count coins] and wait\nif <(coins) = 10> then\n  say [All here]\nend', note: 'With a plain broadcast the if would run before the counting is done.' },
    { title: 'A loop with a run number', code: 'define tick loop (mine)\nrepeat until <not <(mine) = (run)>>\n  change [ticks] by 1\n  wait 0.1 seconds\nend', note: 'When a newer loop starts, run changes and the old loop ends by itself.' },
    { title: 'A test that checks itself', code: 'define check (name) (got) (wanted)\nif <(got) = (wanted)> then\n  add (join (name) [: pass]) to [report]\nelse\n  add (join (name) [: FAIL]) to [report]\nend', note: 'One block can test everything: what did we get, and what did we want?' }
  ],
  vocab: ['Race condition: a result that depends on which script is faster.', 'Scope: which sprites can see and change a variable.', 'Off by one: one round too many or too few.', 'Self-test: code that checks other code and reports.', 'Reproduce: to make a bug happen again on purpose.'],
  teach: ['Two children run to the board. One writes a number, the other reads it aloud. Sometimes the reader is first. That is a race.', 'Give five clones one shared variable and let each say it. They all say the same. Then make it for this sprite only.', 'Count fence posts and gaps on the board: 6 posts, 5 gaps. Ask how many hops from the first to the last post.', 'Break a working block on purpose and run the self-test. The class should see FAIL. A test that cannot fail is useless.'],
  watch: ['The fix for a race is a longer wait. It works today and breaks on a slow computer. Use broadcast and wait.', 'A test compares the value with itself, so it always passes. Write down the wanted value first.', 'Several things are changed at once while searching. Change one block, test, then go on.'],
  ask: ['Why is wait 0.5 seconds a weak fix for a race? The other script may need longer than that.', 'When should a variable be for this sprite only? When each clone needs its own value.', 'How many hops are there between 6 stairs? 5.'],
  support: 'Hunt one trap at a time. Run only its test and read the script aloud before you change it.',
  stretch: 'Add a fifth test of your own for a bug that you once had in a real project.',
  homework: 'Write down a bug you met in this course: what you saw, what you thought it was, and what it really was.',
  easy: {
    title: 'Off by One Stairs', story: 'A hare hops up six stairs. One plan hops six times and falls off the end. The other plan counts the gaps.', how: 'Press B for the buggy plan and G for the good plan. Up and down arrows change the number of stairs.',
    backdrops: ['Forest'], vars: { stairs: 6, hops: 0, on: 1 }, show: ['stairs', 'hops'],
    sprites: [
      { name: 'Stair', from: 'Button3', x: -170, y: -140, size: 55, visible: false, vars: { n: 0 }, code: `
when I receive [build]
if <(n) = 0> then
  hide
  build stairs
else
  delete this clone
end

define build stairs :: fast
repeat (stairs)
  change [n] by 1
  create clone of [myself]
end
set [n] to 0

when I start as a clone
go to x: (((n) * 48) - 220) y: (((n) * 24) - 170)
set [color] effect to ((n) * 12)
show` },
      { name: 'Hare', from: 'Hare', x: -172, y: -98, size: 60, sounds: ['Boing', 'Win', 'Slide Whistle'], code: `
when green flag clicked
set [stairs] to 6
get ready

define get ready
broadcast [build] and wait
set [on] to 1
set [hops] to 0
go to x: -172 y: -98
say [B or G?]

when [g] key pressed
get ready
hop ((stairs) - 1)
check place

when [b] key pressed
get ready
hop (stairs)
check place

define hop (times)
say []
repeat (times)
  start sound [Boing]
  change [hops] by 1
  change [on] by 1
  repeat 6
    change x by 8
    change y by 4
  end
  wait 0.1 seconds
end

define check place
if <(on) = (stairs)> then
  start sound [Win]
  say [Pass: on the last stair]
else
  start sound [Slide Whistle]
  glide 0.5 secs to x: (x position) y: -150
  say [FAIL: one hop too many]
end

when [up arrow] key pressed
if <(stairs) < 8> then
  change [stairs] by 1
  get ready
end

when [down arrow] key pressed
if <(stairs) > 3> then
  change [stairs] by -1
  get ready
end` }
    ],
    steps: [
      { title: 'Build the stairs', do: 'Clone one stair for each number up to stairs. Every stair is 48 to the right and 24 higher.' },
      { title: 'Hop', do: 'Make hop with the input times. Each hop moves one stair on and adds 1 to hops and on.' },
      { title: 'Try the buggy plan', do: 'B hops as many times as there are stairs. Watch what happens.' },
      { title: 'Count the gaps', do: 'The hare already stands on stair 1. G hops stairs - 1 times.', code: 'hop ((stairs) - 1)\n\ndefine hop (times)\nchange [hops] by (times)' },
      { title: 'Let the code check', do: 'Compare on with stairs and say Pass or FAIL. Test it with 3 and with 8 stairs too.' }
    ],
    play: [['wait', 0.2], ['is', 'clones("Stair") === 6 && s("Hare").x === -172', 'six stairs'], ['key', 'g'], ['wait', 3], ['is', 'v("hops") === 5 && v("on") === 6 && s("Hare").saying.startsWith("Pass")', 'five hops reach stair six'], ['shot'], ['key', 'b'], ['wait', 4], ['is', 'v("hops") === 6 && s("Hare").saying.startsWith("FAIL") && s("Hare").y < -140', 'six hops go too far'], ['key', 'up arrow'], ['wait', 0.2], ['is', 'v("stairs") === 7 && clones("Stair") === 7', 'one more stair'], ['key', 'g'], ['wait', 3.5], ['is', 's("Hare").saying.startsWith("Pass")', 'the good plan fits any number'], ['flag'], ['wait', 0.2], ['is', 'v("stairs") === 6 && clones("Stair") === 6', 'resets']]
  },
  tough: {
    title: 'Glitch Hunter', story: 'Four glitches haunt the woods: Racer, Copycat, Doubler and One-Off. Each has a trap in the code. Build all four parts the right way and the self-tests will chase them off.', how: 'Space runs the four tests. B breaks the code on purpose, so you can see the tests fail.',
    backdrops: ['Woods'], vars: { bugs: 0, box: 0, run: 0, ticks: 0, sum: 0, passed: 0, testing: 0, names: '', i: 0 }, lists: { report: [], coins: [1, 2, 3, 4, 5], ids: [] }, show: ['bugs', 'passed'],
    sprites: [
      { name: 'Racer', from: 'Ghost', x: -165, y: 45, size: 62, costume: 'ghost-a', code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
switch costume to [ghost-a]
go to x: -165 y: 45
show

when I receive [fetch box]
wait 0.3 seconds
set [box] to 7

when I receive [caught 1]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'Copycat', from: 'Ghost', x: -55, y: 45, size: 62, costume: 'ghost-b', vars: { id: 0 }, code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
set [id] to 0
switch costume to [ghost-b]
go to x: -55 y: 45
set size to 62 %
show

when I receive [make copies]
if <(id) = 0> then
  repeat 5
    change [id] by 1
    create clone of [myself]
  end
  set [id] to 0
end

when I start as a clone
set size to 25 %
go to x: (((id) * 24) - 127) y: -5

when I receive [copies report]
if <(id) > 0> then
  if <(bugs) = 1> then
    add (i) to [ids]
  else
    add (id) to [ids]
  end
  wait 0.3 seconds
  delete this clone
end

when I receive [caught 2]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'Doubler', from: 'Ghost', x: 55, y: 45, size: 62, costume: 'ghost-a', code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
switch costume to [ghost-a]
go to x: 55 y: 45
show

when I receive [start ticker]
change [run] by 1
tick loop (run)

when I receive [start again]
if <(bugs) = 0> then
  change [run] by 1
end
tick loop (run)

define tick loop (mine)
repeat until <not <(mine) = (run)>>
  change [ticks] by 1
  wait 0.1 seconds
end

when I receive [caught 3]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'One-Off', from: 'Ghost', x: 165, y: 45, size: 62, costume: 'ghost-b', code: `
when green flag clicked
come back

when I receive [reset lab]
come back

define come back
clear graphic effects
switch costume to [ghost-b]
go to x: 165 y: 45
show

when I receive [add coins]
set [sum] to 0
set [i] to 0
repeat ((length of [coins]) - (bugs))
  change [i] by 1
  change [sum] by (item (i) of [coins])
end

when I receive [caught 4]
switch costume to [ghost-c]
repeat 10
  change y by 4
  change [ghost] effect by 8
end` },
      { name: 'Lamp', from: 'Button1', x: -165, y: -45, size: 38, visible: false, vars: { n: 0 }, code: `
when green flag clicked
hide
set [n] to 0
repeat 4
  change [n] by 1
  create clone of [myself]
end
set [n] to 0

when I start as a clone
go to x: (((n) * 110) - 275) y: -45
show
forever
  if <(length of [report]) < (n)> then
    set [brightness] effect to -40
    set [ghost] effect to 50
  else
    set [ghost] effect to 0
    set [brightness] effect to 0
    if <(item (n) of [report]) contains [pass] ?> then
      set [color] effect to 0
    else
      set [color] effect to -70
    end
  end
end` },
      { name: 'Hunter', from: 'Wizard Girl', x: 0, y: -118, size: 48, sounds: ['Win', 'Oops', 'Collect'], code: `
when green flag clicked
set [bugs] to 0
set [testing] to 0
set [passed] to 0
set [run] to 0
delete all of [report]
say [Press space to test]

when [space] key pressed
if <(testing) = 0> then
  run all tests
end

when [b] key pressed
if <(testing) = 0> then
  set [bugs] to ((1) - (bugs))
  if <(bugs) = 1> then
    say [The code is broken now. Test it!]
  else
    say [The code is fixed. Test it!]
  end
end

define run all tests
set [testing] to 1
set [passed] to 0
delete all of [report]
broadcast [reset lab] and wait
test race
test scope
test loops
test count
set [testing] to 0
if <(passed) = 4> then
  start sound [Win]
  say [All 4 tests pass. No glitches left!]
else
  start sound [Oops]
  say (join (passed) [ of 4 tests pass. Keep hunting.])
end

define test race
say [Test 1: who is first?]
set [box] to 0
if <(bugs) = 1> then
  broadcast [fetch box]
else
  broadcast [fetch box] and wait
end
check 1 [Race] (box) 7

define test scope
say [Test 2: whose number is it?]
delete all of [ids]
broadcast [make copies] and wait
set [i] to 5
broadcast [copies report] and wait
set [names] to []
set [i] to 0
repeat 5
  change [i] by 1
  if <[ids] contains (i) ?> then
    set [names] to (join (names) (i))
  end
end
check 2 [Scope] (names) 12345

define test loops
say [Test 3: how many loops run?]
set [ticks] to 0
broadcast [start ticker]
broadcast [start again]
wait 1 seconds
change [run] by 1
check 3 [Loops] <(ticks) < 14> <(1) = 1>

define test count
say [Test 4: is the last one in?]
broadcast [add coins] and wait
check 4 [Count] (sum) 15

define check (number) (name) (got) (wanted)
if <(got) = (wanted)> then
  add (join (name) [: pass]) to [report]
  change [passed] by 1
  start sound [Collect]
  if <(number) = 1> then
    broadcast [caught 1]
  end
  if <(number) = 2> then
    broadcast [caught 2]
  end
  if <(number) = 3> then
    broadcast [caught 3]
  end
  if <(number) = 4> then
    broadcast [caught 4]
  end
else
  add (join (name) [: FAIL]) to [report]
  start sound [Oops]
end
wait 0.6 seconds` }
    ],
    steps: [
      { title: 'Write the checker first', do: 'Make check with number, name, got and wanted. It adds pass or FAIL to the list report and counts the passes.', code: 'define check (number) (name) (got) (wanted)\nif <(got) = (wanted)> then\n  add (join (name) [: pass]) to [report]\nelse\n  add (join (name) [: FAIL]) to [report]\nend' },
      { title: 'Trap 1: the race', do: 'Racer needs 0.3 seconds to put 7 in the box. Fetch it with broadcast and wait, then check that box is 7.' },
      { title: 'Trap 2: the scope', do: 'Copycat makes 5 clones. Each adds its own id to a list. The test wants to find 1, 2, 3, 4 and 5.' },
      { title: 'Trap 3: two loops', do: 'Doubler gets two start messages. Each start takes a new run number, and an old loop stops when the number changes. In one second there may be only about 10 ticks.' },
      { title: 'Trap 4: off by one', do: 'One-Off adds up 5 coins. The sum must be 15, so the last coin has to be in it.' },
      { title: 'Run them all', do: 'Space runs the four tests one after another. A lamp turns green for each pass, and the ghost floats off.' },
      { title: 'Prove that the tests can fail', do: 'B switches the wrong versions on. Run the tests again and look for four FAILs.' }
    ],
    hints: ['If test 1 fails, the box is read too early. Do not add a wait. Let the message finish.', 'If all clones report the same number, id is a variable for all sprites.', 'About 20 ticks in one second means that two loops are running. Both must use the run number.'],
    play: [['wait', 0.2], ['is', 'clones("Lamp") === 4 && l("report").length === 0', 'four dark lamps'], ['key', 'space'], ['wait', 1], ['is', 'v("box") === 7 && l("report")[0] === "Race: pass"', 'the race is fixed'], ['key', 'space'], ['wait', 1.4], ['shot'], ['wait', 5], ['is', 'v("passed") === 4 && l("report").length === 4', 'all four pass, also when space is pressed twice'], ['is', 'l("report").every((r) => r.endsWith("pass"))', 'the report says pass'], ['is', 's("Hunter").saying.startsWith("All 4") && s("Racer").ghost > 70', 'the ghosts float off'], ['is', 'clones("Copycat") === 0', 'clones are gone'], ['key', 'b'], ['is', 'v("bugs") === 1', 'break it on purpose'], ['key', 'space'], ['wait', 7.5], ['is', 'v("passed") === 0 && l("report").every((r) => r.endsWith("FAIL"))', 'the tests can fail'], ['is', 's("Racer").ghost === 0', 'the ghosts are back'], ['key', 'b'], ['key', 'space'], ['wait', 7.5], ['is', 'v("passed") === 4', 'fixed again'], ['flag'], ['wait', 0.2], ['is', 'v("bugs") === 0 && v("passed") === 0 && l("report").length === 0 && clones("Lamp") === 4', 'resets']]
  },
  questions: [
    { l: 1, q: 'What is a race condition?', a: ['The result depends on which script is faster', 'A game in which two cars race', 'A loop that never ends', 'A variable with a wrong name'], why: 'When two scripts run at once, the order may change from run to run.' },
    { l: 1, q: 'Each clone needs its own speed. Which kind of variable do you make?', a: ['For this sprite only', 'For all sprites', 'A list for all sprites', 'A cloud variable'], why: 'Then every clone carries its own copy.' },
    { l: 1, q: 'What is an off by one bug?', a: ['One round too many or too few', 'One sprite that is hidden', 'A game for one player', 'One missing sound'], why: 'It often hides in the first or the last round of a loop.' },
    { l: 1, q: 'What does a self-test compare?', a: ['The value you got and the value you wanted', 'The size of two sprites', 'Two different games', 'The first and the last costume'], why: 'If both are equal, the test passes.' },
    { l: 2, q: 'The Helper needs 1 second to set total to 20. What does this say?', code: 'set [total] to 0\nbroadcast [add up]\nsay (total)', a: ['0', '20', '1', 'Nothing'], why: 'A plain broadcast does not wait, so total is read before the helper is done.' },
    { l: 2, q: 'Which one change makes the last script say 20?', code: 'set [total] to 0\nbroadcast [add up]\nsay (total)', a: ['Use broadcast and wait', 'Say total twice', 'Set total to 20 at the start', 'Put say in a forever loop with hide'], why: 'broadcast and wait goes on only when all receivers have finished.' },
    { l: 2, q: 'A fence has 9 posts with 2 meters between neighbors. How long is it?', code: 'set [posts] to 9\nset [length] to (((posts) - 1) * 2)', prove: ['v("length")'], a: ['16', '18', '20', '9'], why: '9 posts have 8 gaps, and 8 times 2 is 16.' },
    { l: 2, q: 'What is the sum here?', code: 'delete all of [coins]\nadd 5 to [coins]\nadd 10 to [coins]\nadd 20 to [coins]\nset [sum] to 0\nset [i] to 0\nrepeat (length of [coins])\n  change [sum] by (item (i) of [coins])\n  change [i] by 1\nend', prove: ['v("sum")'], a: ['15', '35', '30', '20'], why: 'i is 0, 1 and 2. Item 0 is empty and item 3 is never read, so 20 is missing.' },
    { l: 2, q: 'A forever loop moves the enemy by 3. It is started from two different scripts. What do you see?', a: ['The enemy moves at double speed', 'The enemy stands still', 'The enemy moves at normal speed', 'Scratch shows an error'], why: 'Both loops run, and each one adds 3.' },
    { l: 3, q: 'How many times is ticks changed after run becomes 2?', code: 'when green flag clicked\nset [ticks] to 0\nset [run] to 2\ntick loop 1\ntick loop 2\n\ndefine tick loop (mine)\nrepeat until <<not <(mine) = (run)>> or <(ticks) = 3>>\n  change [ticks] by 1\nend', prove: ['v("ticks")'], a: ['3', '6', '0', '1'], why: 'The loop with number 1 ends at once. Only the loop with number 2 counts, up to 3.' },
    { l: 3, q: 'A test always says pass, even with broken code. What is wrong with it?', code: 'set [wanted] to (score)\nif <(score) = (wanted)> then\n  say [pass]\nelse\n  say [FAIL]\nend', a: ['It compares the score with itself', 'It should say FAIL in both parts', 'The score must be a list, not a number', 'It should run twice in a row'], why: 'The wanted value must be known before the code runs, not copied from the result.' },
    { l: 3, q: 'A bug appears only sometimes. What should you do first?', a: ['Find steps that make it happen every time', 'Change ten blocks and hope for the best', 'Start the whole project again from zero', 'Add a wait of one second to every script'], why: 'When you can reproduce it, you can test whether your fix really works.' },
    { l: 3, q: 'What does the sprite say?', code: 'when green flag clicked\nset [text] to []\ncheck ((2) + 2) 4\ncheck ((7) mod 2) 0\ncheck (round 2.6) 3\nsay (text)\n\ndefine check (got) (wanted)\nif <(got) = (wanted)> then\n  set [text] to (join (text) [P])\nelse\n  set [text] to (join (text) [F])\nend', prove: ['s("Cat").saying'], a: ['PFP', 'PPP', 'PFF', 'FPF'], why: '2 + 2 is 4. 7 mod 2 is 1, not 0. 2.6 is rounded to 3.' },
    { l: 3, q: 'Ten clones each say the variable n, and all of them say 10. Why?', code: 'when green flag clicked\nset [n] to 0\nrepeat 10\n  change [n] by 1\n  create clone of [myself]\nend\n\nwhen I start as a clone\nwait 1 seconds\nsay (n)', a: ['n is shared by all sprites', 'The clones wait for too long', 'The loop makes only one clone', 'say cannot show small numbers'], why: 'All clones read the same variable, and it ended at 10. Make n for this sprite only.' }
  ]
}
