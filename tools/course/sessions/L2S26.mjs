export default {
  id: 'L2S26', title: 'High score tables', concept: 'Insert in order, keep the top, names beside scores',
  goals: ['I can find the right place for a new score in a sorted list.', 'I can keep names and scores together in two lists.', 'I can keep a table short by deleting the last place.'],
  hook: 'A runner crosses the line with a new time. Nobody writes the whole winners\' list again. How do you find the one place where the new name goes?',
  explain: [
    "A high score table is a list that is always **sorted**, with the biggest score at place 1. If you keep it sorted, you never have to sort it all again.",
    "To add a score, start at place 1 and walk down **while the old scores are at least as big**. Stop at the first smaller one, or after the end. That is the new place.",
    "**insert at** puts the score there and moves the rest down. Insert the name at the same place of the names list. Now both lists still belong together.",
    "A top 5 keeps only five. After the insert, if the length is more than 5, **delete 6** from both lists. The lowest score drops off by itself."
  ],
  why: 'Arcade games, sport tables and music charts all insert into an order that is already there.',
  blocks: ['insert () at () of []', 'item () of []', 'length of []', 'delete () of []', 'repeat until <>', '<> or <>', '() < ()'],
  examples: [
    { title: 'Find the place', code: 'when green flag clicked\nset [place] to 1\nrepeat until <<(place) > (length of [scores])> or <(item (place) of [scores]) < (new)>>\n  change [place] by 1\nend\ninsert (new) at (place) of [scores]', note: 'The loop stops at the first score that is smaller, or just after the last one.' },
    { title: 'Cut to five', code: 'when green flag clicked\nif <(length of [scores]) > 5> then\n  delete 6 of [scores]\n  delete 6 of [names]\nend', note: 'Only one score is added at a time, so one delete is enough.' },
    { title: 'Read the table', code: 'when green flag clicked\nset [i] to 1\nrepeat (length of [scores])\n  say (join (join (item (i) of [names]) [ ]) (item (i) of [scores])) for 1 seconds\n  change [i] by 1\nend', note: 'One index reads the name and the score of the same player.' }
  ],
  vocab: ['Sorted: in order, such as from big to small.', 'Insert: to put a value between others.', 'Rank: the place of a player in the table.', 'Tie: two players with the same score.'],
  teach: ['Line up five children by height. Bring a sixth and let the class find the place by walking along the line.', 'Do the same with number cards 90, 70, 70, 40. Insert 70 and discuss who should be first in a tie.', 'Build the search loop and let it say the place only. Test with a big, a middle and a small number.', 'Add insert for scores, then for names. Look at both lists on the stage.', 'Fill the table with five scores and add a sixth. Check that the lowest one leaves.'],
  watch: ['The table is empty after each flag click, because of delete all. Let the table live on, and empty it only with a special key.', 'Names and scores do not fit any more, since only one of them was inserted or deleted.', 'The new lowest score goes to the wrong end. The loop must also stop when place is bigger than the length.'],
  ask: ['Where does the search start? At place 1, with the best score.', 'Why delete place 6 and not place 1? The lowest score is the one that has to go.', 'What makes the first player win a tie? The search goes past scores that are the same.'],
  support: 'Use number cards and an arrow made of paper. The child moves the arrow and says "smaller?" at each card before building the loop.',
  stretch: 'Make a table for a race, where the smallest time is the best. Change as few blocks as you can.',
  homework: 'Collect the scores of one game played with your family. Keep a top 3 on paper and insert each new score in its place.',
  easy: {
    title: 'Best Three', story: 'Long jump day at the hare school. After each jump, the board shows only the three best results.', how: 'Press space to jump. Press c to clear the board.',
    backdrops: ['Playing Field'], vars: { jump: 0, place: 0 }, lists: { best: [] }, show: ['jump', 'best'],
    sprites: [
      { name: 'Hare', x: -190, y: -90, size: 90, costume: 'hare-a', sounds: ['Jump', 'Cheer'], vars: { busy: 'no' }, give: 'when green flag clicked\ngo to x: -190 y: -90\nset [busy] to [no]\nswitch costume to [hare-a]', code: `
when [space] key pressed
if <(busy) = [no]> then
  set [busy] to [yes]
  go to x: -190 y: -90
  set [jump] to (pick random 100 to 300)
  start sound [Jump]
  switch costume to [hare-b]
  glide 0.4 secs to x: ((-190) + ((jump) / 2)) y: 0
  glide 0.4 secs to x: ((-190) + (jump)) y: -90
  switch costume to [hare-a]
  set [place] to 1
  repeat until <<(place) > (length of [best])> or <(item (place) of [best]) < (jump)>>
    change [place] by 1
  end
  insert (jump) at (place) of [best]
  if <(length of [best]) > 3> then
    delete 4 of [best]
  end
  if <(place) = 1> then
    start sound [Cheer]
    say [New record!] for 1 seconds
  else
    say (join (jump) [ points]) for 1 seconds
  end
  set [busy] to [no]
end

when [c] key pressed
delete all of [best]` }
    ],
    steps: [
      { title: 'Jump', do: 'When space is pressed, pick a random length and glide up and down again over that distance.' },
      { title: 'Find the place', do: 'Start at place 1. Go on until the place is past the end or the result there is smaller.', code: 'repeat until <<(place) > (length of [best])> or <(item (place) of [best]) < (jump)>>\n  change [place] by 1\nend' },
      { title: 'Insert it', do: 'Insert the jump at place. The rest moves down by itself.' },
      { title: 'Keep three', do: 'If the length is over 3, delete number 4.' },
      { title: 'Cheer', do: 'Place 1 is a new record. For all others, say the points. Let c empty the board.' }
    ],
    play: [['key', 'c', 0.1], ['is', 'l("best").length === 0', 'empty board'], ['key', 'space', 0.1], ['wait', 2.2], ['is', 'l("best").length === 1 && Number(l("best")[0]) === v("jump")', 'first jump is on the board'], ['key', 'space', 0.1], ['wait', 0.28], ['shot'], ['wait', 2], ['key', 'space', 0.1], ['wait', 2.2], ['key', 'space', 0.1], ['wait', 2.2], ['key', 'space', 0.1], ['wait', 2.2], ['is', 'l("best").length === 3', 'only three stay'], ['is', 'Number(l("best")[0]) >= Number(l("best")[1]) && Number(l("best")[1]) >= Number(l("best")[2])', 'biggest first'], ['set', 'best', [299, 200, 101]], ['key', 'space', 0.1], ['wait', 2.2], ['is', 'l("best").map(Number).join() === [299, 200, 101, v("jump")].sort((a, b) => b - a).slice(0, 3).join()', 'inserted at the right place'], ['flag'], ['is', 'l("best").length === 3', 'the board stays after a new start'], ['key', 'c', 0.1], ['is', 'l("best").length === 0', 'c clears it']]
  },
  tough: {
    title: 'Hall of Fame', story: 'Catch as many butterflies as you can in 15 seconds. The best five names are carved into the wall, and they stay there for the next player.', how: 'Click the butterflies. A small one is worth 3. Then type your name. Click the button to play again.',
    backdrops: ['Jungle', 'Castle 1'], vars: { score: 0, 'time left': 15, state: 'ready', place: 0, player: '', i: 0 }, lists: { names: ['Mia', 'Omar', 'Lin'], scores: [20, 12, 5] }, show: ['score', 'time left', 'names'],
    sprites: [
      { name: 'Butterfly', from: 'Butterfly 1', x: 0, y: 40, size: 90, visible: false, sounds: ['Collect'], vars: { worth: 1 }, code: `
when I receive [play]
show
repeat until <not <(state) = [play]>>
  if <(pick random 1 to 4) = 1> then
    set [worth] to 3
    set size to 50 %
    set [color] effect to 80
  else
    set [worth] to 1
    set size to 90 %
    set [color] effect to 0
  end
  glide 0.8 secs to x: (pick random -200 to 100) y: (pick random -120 to 140)
end
hide

when green flag clicked
hide
forever
  next costume
  wait 0.1 seconds
end

when this sprite clicked
if <(state) = [play]> then
  start sound [Collect]
  change [score] by (worth)
  set [worth] to 0
  set [ghost] effect to 80
  wait 0.3 seconds
  set [ghost] effect to 0
end` },
      { name: 'Start', from: 'Button1', x: -190, y: -140, size: 75, sounds: ['Zip'], code: `
when green flag clicked
switch backdrop to [Jungle]
set [state] to [ready]
set [score] to 0
set [time left] to 15
show
say [Click me to play]

when this sprite clicked
if <(state) = [ready]> then
  start sound [Zip]
  say []
  hide
  switch backdrop to [Jungle]
  set [score] to 0
  set [time left] to 15
  set [state] to [play]
  broadcast [play]
  repeat 15
    wait 1 seconds
    change [time left] by -1
  end
  set [state] to [name]
  broadcast [enter] and wait
  set [state] to [ready]
  show
  say [Click me to play again]
end` },
      { name: 'Herald', from: 'Wizard Girl', x: -120, y: -60, size: 80, visible: false, sounds: ['Tada', 'Trumpet1'], code: `
when green flag clicked
hide

when I receive [play]
hide

when I receive [enter]
switch backdrop to [Castle 1]
show
start sound [Trumpet1]
set [place] to 1
repeat until <<(place) > (length of [scores])> or <(item (place) of [scores]) < (score)>>
  change [place] by 1
end
if <(place) > 5> then
  say (join (score) [ points. Not in the top 5 yet.]) for 2 seconds
else
  ask (join (join [Place ] (place)) [! What is your name?]) and wait
  set [player] to (answer)
  if <(length of (player)) = 0> then
    set [player] to [Mystery]
  end
  insert (score) at (place) of [scores]
  insert (player) at (place) of [names]
  if <(length of [scores]) > 5> then
    delete 6 of [scores]
    delete 6 of [names]
  end
  start sound [Tada]
end
set [i] to 1
repeat (length of [scores])
  say (join (join (join (i) [. ]) (item (i) of [names])) (join [: ] (item (i) of [scores]))) for 1 seconds
  change [i] by 1
end

when [x] key pressed
if <(state) = [ready]> then
  delete all of [names]
  delete all of [scores]
end` }
    ],
    steps: [
      { title: 'Build the click game', do: 'While state is play, the butterfly glides about. One in four is small and worth 3. A click adds worth and sets it to 0 until the next flight.' },
      { title: 'Run the clock', do: 'The button starts the game, counts 15 seconds down and then sends enter and waits.' },
      { title: 'Find the place', do: 'The herald walks down the scores from place 1 until a smaller one or the end.', code: 'repeat until <<(place) > (length of [scores])> or <(item (place) of [scores]) < (score)>>\n  change [place] by 1\nend' },
      { title: 'Ask for a name', do: 'Only a place from 1 to 5 gets into the table. If the name is empty, use Mystery.' },
      { title: 'Insert in both lists', do: 'Insert the score and the name at the same place. Then cut both lists to five.' },
      { title: 'Read out the wall', do: 'Loop over the table and say rank, name and score.' },
      { title: 'Check the tie rule', do: 'Play with a score that is in the table already. The older name must stay above, because the loop walks past equal scores.' }
    ],
    hints: ['The table must not be emptied under the green flag. Only the x key may do that.', 'If a tie puts the new player first, look at the test. It must be smaller than, not smaller or equal.', 'If a name stands beside the wrong score, count the inserts and deletes. Each list needs the same ones.'],
    play: [['is', 'v("state") === "ready" && !s("Butterfly").visible && l("names").length === 3', 'ready with the old table'], ['click', 'Start'], ['wait', 1], ['is', 'v("state") === "play" && s("Butterfly").visible', 'game runs'], ['shot'], ['click', 'Butterfly'], ['is', 'v("score") === 1 || v("score") === 3', 'a click scores'], ['set', 'score', 12], ['wait', 15.6], ['is', 's("Herald").saying.includes("Place 3")', 'a tie goes below the older one'], ['answer', 'Zoe'], ['is', 'l("names").join() === "Mia,Omar,Zoe,Lin" && l("scores").map(Number).join() === "20,12,12,5"', 'inserted in both lists'], ['wait', 5], ['is', 'v("state") === "ready" && s("Start").visible', 'ready again'], ['click', 'Start'], ['set', 'score', 50], ['wait', 16.4], ['answer', ''], ['is', 'l("names").join() === "Mystery,Mia,Omar,Zoe,Lin"', 'new best and an empty name'], ['wait', 6], ['click', 'Start'], ['set', 'score', 15], ['wait', 16.4], ['answer', 'Ravi'], ['is', 'l("names").join() === "Mystery,Mia,Ravi,Omar,Zoe" && l("scores").length === 5', 'only five stay'], ['wait', 6], ['click', 'Start'], ['set', 'score', 2], ['wait', 16.6], ['is', 's("Herald").saying.includes("Not in the top")', 'too low for the wall'], ['wait', 9], ['flag'], ['is', 'l("names").length === 5 && v("score") === 0 && v("state") === "ready"', 'the wall stays, the game resets']]
  },
  questions: [
    { l: 1, q: 'Which score is at place 1 of a high score table?', a: ['The biggest', 'The newest', 'The smallest', 'The first one played'], why: 'The list is sorted from big to small.' },
    { l: 1, q: 'What does insert 50 at 2 do?', a: ['Puts 50 at place 2 and moves the rest down', 'Replaces the item at place 2', 'Puts 50 at the end', 'Adds 50 to the item at place 2'], why: 'insert makes room. replace would overwrite the old item.' },
    { l: 1, q: 'What is a tie?', a: ['Two equal scores', 'The lowest score', 'An empty table', 'A deleted name'], why: 'Two players with the same score are tied, so a rule must decide who stands first.' },
    { l: 1, q: 'Which item leaves a top 5 after a new score was inserted?', a: ['Item 6', 'Item 1', 'Item 5', 'The new one'], why: 'After the insert there are six, and the last one is the lowest.' },
    { l: 2, q: 'The table is 90, 60, 30. Where does 45 go?', a: ['Place 3', 'Place 2', 'Place 4', 'Place 1'], why: '90 and 60 are bigger. 30 is the first smaller one, at place 3.' },
    { l: 2, q: 'What is place after this search?', code: 'delete all of [scores]\nadd 80 to [scores]\nadd 50 to [scores]\nadd 20 to [scores]\nset [new] to 70\nset [place] to 1\nrepeat until <<(place) > (length of [scores])> or <(item (place) of [scores]) < (new)>>\n  change [place] by 1\nend', prove: ['v("place")'], a: ['2', '1', '3', '4'], why: '80 is not smaller than 70, so the loop goes on. 50 is smaller, so it stops at 2.' },
    { l: 2, q: 'What is place when the table is empty?', code: 'delete all of [scores]\nset [new] to 10\nset [place] to 1\nrepeat until <<(place) > (length of [scores])> or <(item (place) of [scores]) < (new)>>\n  change [place] by 1\nend', prove: ['v("place")'], a: ['1', '0', '2', '10'], why: 'The length is 0, and 1 > 0 is true at once, so the loop does not run.' },
    { l: 2, q: 'Scores was cut with delete 6, but names was not. What happens after some games?', a: ['Names stay in the table too long', 'The scores are sorted wrongly', 'The first name is deleted', 'Nothing, names cannot grow'], why: 'The names list gets longer and longer, with names that have no score.' },
    { l: 2, q: 'Why does the table vanish on each start?', code: 'when green flag clicked\ndelete all of [scores]\nset [score] to 0', a: ['The flag script empties the list', 'Lists are never kept', 'score and scores are the same', 'The table needs a new name'], why: 'Take that block out. The list keeps its items when the flag is clicked.' },
    { l: 3, q: 'What is third at the end?', code: 'delete all of [t]\nadd 9 to [t]\nadd 7 to [t]\nadd 4 to [t]\ninsert 8 at 2 of [t]\ndelete 4 of [t]\nset [third] to (item 3 of [t])', prove: ['v("third")'], a: ['7', '4', '8', '9'], why: 'The list becomes 9, 8, 7, 4. Then 4 is deleted, so place 3 is 7.' },
    { l: 3, q: 'A race table must have the smallest time first. What changes in the search?', a: ['Stop at the first bigger time', 'Start at the last place', 'Delete place 1 at the end', 'Nothing changes'], why: 'Use > in place of < for the test. Then smaller times stay above.' },
    { l: 3, q: 'The player with 30 points starts at rank 1. What is the rank at the end?', code: 'delete all of [t]\nset [rank] to 1\nadd 30 to [t]\nif <40 > (item 1 of [t])> then\n  insert 40 at 1 of [t]\n  change [rank] by 1\nend\nif <20 > (item 2 of [t])> then\n  insert 20 at 2 of [t]\n  change [rank] by 1\nend\nif <35 > (item 2 of [t])> then\n  insert 35 at 2 of [t]\n  change [rank] by 1\nend', prove: ['v("rank")'], a: ['3', '4', '2', '1'], why: '30 starts at place 1. 40 and 35 go above it, 20 does not.' },
    { l: 3, q: 'In a tie the newer player should be first. What must the search do?', a: ['Stop at the first score that is not bigger', 'Stop at the first score that is smaller', 'Always insert at place 1', 'Skip all scores that are equal'], why: 'Then it stops at the equal score and the new one is inserted above it.' },
    { l: 3, q: 'What is wrong with this search?', code: 'set [place] to 1\nrepeat until <(item (place) of [scores]) < (new)>\n  change [place] by 1\nend', a: ['It has no stop for a new lowest score', 'It starts at the wrong place', 'It changes the scores in the list', 'It can only find place 1'], why: 'Also test whether place is bigger than the length, so the end of the list is a clear stop.' }
  ]
}
