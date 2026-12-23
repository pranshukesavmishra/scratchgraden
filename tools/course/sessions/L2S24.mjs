export default {
  id: 'L2S24', title: 'Lists: storing many values', concept: 'Add, item, length, delete and looping over a list',
  goals: ['I can add things to a list and take them out.', 'I can get one item by its place number.', 'I can use a loop with a counter to visit every item.'],
  hook: 'You are packing for a trip and need to remember 25 things. Would you make 25 variables called thing1, thing2, thing3? What do you do on paper?',
  explain: [
    "A **variable** holds one value. A **list** holds many values under one name, in order. Each value is an **item**, and each item has a place number that starts at 1.",
    "**add** puts a new item at the end. **item 2 of** reads the second one without changing anything. **length of** tells how many there are, so it is also the number of the last item.",
    "**delete 2 of** takes the second item out, and everything below it moves up one place. The old item 3 is now item 2. Remember this when you delete inside a loop.",
    "To visit every item, use a counter. Set **i** to 1, repeat **length of** the list, use **item (i)**, and add 1 to i. The same five blocks work for 3 items or for 300."
  ],
  why: 'Shopping carts, playlists, team names, high scores and inventories are all lists.',
  blocks: ['add () to []', 'item () of []', 'length of []', 'delete () of []', 'insert () at () of []', '[] contains ()?', 'repeat ()'],
  examples: [
    { title: 'Fill a list', code: 'when green flag clicked\ndelete all of [bag]\nadd [torch] to [bag]\nadd [map] to [bag]\nadd [rope] to [bag]\nsay (item 2 of [bag]) for 2 seconds', note: 'It says map. Without delete all, the bag would grow with every click of the flag.' },
    { title: 'Visit every item', code: 'when green flag clicked\nset [i] to 1\nrepeat (length of [bag])\n  say (item (i) of [bag]) for 1 seconds\n  change [i] by 1\nend', note: 'i is 1, then 2, then 3. The loop fits any length.' },
    { title: 'Is it there?', code: 'when green flag clicked\nask [What are you looking for?] and wait\nif <[bag] contains (answer) ?> then\n  say (join [Place number ] (item # of (answer) in [bag])) for 2 seconds\nelse\n  say [Not in the bag.] for 2 seconds\nend', note: 'item # of finds the place of a value.' }
  ],
  vocab: ['List: many values kept in order under one name.', 'Item: one value in a list.', 'Index: the place number of an item.', 'Length: how many items a list has.'],
  teach: ['Line up five children with name cards. Ask for item 3. Let item 2 sit down and ask for item 3 again.', 'Make a list with three items and show it on the stage. Click item, length and delete blocks one at a time.', 'Build the counter loop slowly. Say i aloud in every round.', 'Forget delete all on purpose and click the flag three times. Let the class explain the long list.', 'Shuffle cards by hand: pick any card, put it on a new pile, repeat. Then find the same steps in blocks.'],
  watch: ['The loop says the same item every time, since i is never changed. Add change i by 1 at the end of the loop.', 'The list doubles with every run. Lists keep their items, so start with delete all of.', 'Every second item is skipped while deleting. After a delete the rest moves up, so do not change i in that round.'],
  ask: ['What is the number of the first item? 1, not 0.', 'What does add do? It puts the new item at the end.', 'Why use length of in the repeat? Then the loop still fits when the list changes.'],
  support: 'Let the child say the items by number first, without a loop. Then replace the number with i.',
  stretch: 'Read the list backward. Start i at the length and take away 1 each time.',
  homework: 'Write a list of your eight favorite foods on paper. Do these steps: delete item 3, insert soup at 1, and write the new list.',
  easy: {
    title: 'Shopping List Reader', story: 'Monty the monkey goes to the market with a list. He reads it out, takes new wishes and crosses off what he buys.', how: 'Press r to read, a to add something and b to buy the first thing.',
    backdrops: ['Urban'], vars: { i: 0 }, lists: { shopping: ['eggs', 'milk', 'bread'] }, show: ['shopping'],
    sprites: [
      { name: 'Monty', from: 'Monkey', x: -90, y: -70, size: 85, sounds: ['Coin', 'Pop'], give: 'when green flag clicked\ndelete all of [shopping]\nadd [eggs] to [shopping]\nadd [milk] to [shopping]\nadd [bread] to [shopping]', code: `
when [r] key pressed
say (join (join [I need ] (length of [shopping])) [ things.]) for 1 seconds
set [i] to 1
repeat (length of [shopping])
  say (join (join (i) [. ]) (item (i) of [shopping])) for 1 seconds
  change [i] by 1
end
say [That is all.] for 1 seconds

when [a] key pressed
ask [What else do we need?] and wait
if <[shopping] contains (answer) ?> then
  say [That is on the list already.] for 1 seconds
else
  add (answer) to [shopping]
  start sound [Pop]
end

when [b] key pressed
if <(length of [shopping]) = 0> then
  say [Nothing left. Home we go!] for 2 seconds
else
  start sound [Coin]
  say (join [Bought: ] (item 1 of [shopping])) for 1 seconds
  delete 1 of [shopping]
end` },
      { name: 'Basket', from: 'Takeout', costume: 'takeout-a', x: 45, y: -125, size: 60, code: `
when green flag clicked
forever
  set size to ((50) + ((length of [shopping]) * 8)) %
end` }
    ],
    steps: [
      { title: 'Read one item', do: 'When r is pressed, say how many things there are with length of. Then try item 1 of the list.' },
      { title: 'Read them all', do: 'Set i to 1 and repeat for the length of the list. Say item i and add 1 to i.', code: 'set [i] to 1\nrepeat (length of [shopping])\n  say (item (i) of [shopping]) for 1 seconds\n  change [i] by 1\nend' },
      { title: 'Add a wish', do: 'When a is pressed, ask for a thing. Add it only if the list does not contain it yet.' },
      { title: 'Buy the first', do: 'When b is pressed, say item 1 and delete it. Check first that the list is not empty.' },
      { title: 'Watch the basket', do: 'Let the size of the basket come from the length of the list.' }
    ],
    play: [['is', 'l("shopping").join() === "eggs,milk,bread"', 'starts with three things'], ['key', 'a', 0.1], ['answer', 'honey'], ['is', 'l("shopping").length === 4 && l("shopping")[3] === "honey"', 'new item goes to the end'], ['key', 'a', 0.1], ['answer', 'milk'], ['is', 'l("shopping").length === 4 && s("Monty").saying.includes("already")', 'no doubles'], ['wait', 1], ['key', 'r', 0.1], ['wait', 2.4], ['shot'], ['is', 's("Monty").saying === "2. milk"', 'reads item 2'], ['wait', 4], ['key', 'b', 0.1], ['wait', 1.2], ['is', 'l("shopping").join() === "milk,bread,honey"', 'buys the first'], ['wait', 0.5], ['is', 's("Basket").size === 74', 'basket follows the length'], ['flag'], ['is', 'l("shopping").length === 3 && l("shopping")[0] === "eggs"', 'resets the list']]
  },
  tough: {
    title: 'Playlist Machine', story: 'Build your own party mix. Click instruments to add songs, then play, skip, shuffle and remove. The machine always knows which number is on.', how: 'Click an instrument to add its song. Green flag button plays or stops, the arrow skips, the wand shuffles and the X removes the song that is on.',
    backdrops: ['Concert'], vars: { now: 0, playing: 'no', skip: 'no', pick: 0 }, lists: { songs: [], mixed: [] }, show: ['now', 'songs'],
    sprites: [
      { name: 'Machine', from: 'Radio', x: -60, y: 40, size: 130, sounds: ['Dance Funky', 'Dance Sitar', 'Dance Space', 'Hip Hop', 'Drum Machine'], code: `
when green flag clicked
stop all sounds
delete all of [songs]
delete all of [mixed]
set [now] to 0
set [playing] to [no]
set [skip] to [no]
say [Click an instrument to add a song.]
forever
  if <<(playing) = [yes]> and <(length of [songs]) > 0>> then
    change [now] by 1
    if <(now) > (length of [songs])> then
      set [now] to 1
    end
    set [skip] to [no]
    reset timer
    say (join (join (now) [. ]) (item (now) of [songs]))
    start sound (item (now) of [songs])
    repeat until <<(timer) > 6> or <<(skip) = [yes]> or <(playing) = [no]>>>
      wait 0.2 seconds
      next costume
    end
    stop all sounds
  end
end

when I receive [stopped]
say [Stopped.]` },
      { name: 'Play', from: 'Green Flag', x: -165, y: -50, size: 85, code: `
when this sprite clicked
if <(playing) = [yes]> then
  set [playing] to [no]
  broadcast [stopped]
else
  if <(length of [songs]) = 0> then
    say [Add a song first.] for 1 seconds
  else
    set [playing] to [yes]
  end
end` },
      { name: 'Skip', from: 'Arrow1', x: -95, y: -50, size: 85, sounds: ['Zip'], code: `
when this sprite clicked
start sound [Zip]
set [skip] to [yes]` },
      { name: 'Shuffle', from: 'Magic Wand', x: -20, y: -50, size: 85, sounds: ['Magic Spell'], code: `
when this sprite clicked
start sound [Magic Spell]
delete all of [mixed]
repeat until <(length of [songs]) = 0>
  set [pick] to (pick random 1 to (length of [songs]))
  add (item (pick) of [songs]) to [mixed]
  delete (pick) of [songs]
end
repeat until <(length of [mixed]) = 0>
  add (item 1 of [mixed]) to [songs]
  delete 1 of [mixed]
end
set [now] to 0
set [skip] to [yes]` },
      { name: 'Remove', from: 'Button5', costume: 'button5-b', x: 50, y: -50, size: 70, sounds: ['Rip'], code: `
when this sprite clicked
if <<(now) > 0> and <not <(now) > (length of [songs])>>> then
  start sound [Rip]
  delete (now) of [songs]
  change [now] by -1
  set [skip] to [yes]
end` },
      ...[['Trumpet', 'Trumpet', 'Dance Funky', -195, 70], ['Guitar', 'Guitar', 'Dance Sitar', -110, 60], ['Keyboard', 'Keyboard', 'Dance Space', -20, 70], ['Mic', 'Microphone', 'Hip Hop', 60, 70], ['Drums', 'Drum Kit', 'Drum Machine', 140, 65]].map(([name, from, song, x, size]) => ({
        name, from, x, y: -130, size, sounds: ['Pop'], code: `
when this sprite clicked
start sound [Pop]
add [${song}] to [songs]
repeat 3
  change y by 8
end
repeat 3
  change y by -8
end` }))
    ],
    steps: [
      { title: 'Fill the list', do: 'Each instrument adds the name of one sound to songs. The names must be spelled exactly like the sounds of the machine.' },
      { title: 'Play by index', do: 'Set now to the next number and start the sound with that item. The sound block takes a round block.', code: 'change [now] by 1\nif <(now) > (length of [songs])> then\n  set [now] to 1\nend\nstart sound (item (now) of [songs])' },
      { title: 'Wait for the end', do: 'Reset the timer when a song starts. Wait in small steps until the timer is over 6, or skip is yes, or playing is no.' },
      { title: 'Play, stop and skip', do: 'The buttons only change the variables playing and skip. The machine reacts in its loop.' },
      { title: 'Shuffle', do: 'While songs is not empty, pick a random place, add that item to mixed and delete it from songs. Then move all of them back.', code: 'set [pick] to (pick random 1 to (length of [songs]))\nadd (item (pick) of [songs]) to [mixed]\ndelete (pick) of [songs]' },
      { title: 'Remove a song', do: 'Delete item now. The rest moves up, so take 1 from now. Then the next song is not skipped.' },
      { title: 'Try to break it', do: 'Test an empty list, one song, the same song twice and removing the last song.' }
    ],
    hints: ['No sound? Read the name in the list and the name in the sound menu letter by letter.', 'If shuffle loses songs, you delete before you copy. Add to mixed first, then delete from songs.', 'If a song is skipped after a remove, now was not made smaller by 1.'],
    play: [['is', 'l("songs").length === 0 && v("playing") === "no"', 'empty machine'], ['click', 'Play'], ['is', 'v("playing") === "no" && s("Play").saying.includes("first")', 'no songs, no play'], ['click', 'Trumpet'], ['click', 'Mic'], ['click', 'Drums'], ['click', 'Guitar'], ['is', 'l("songs").join() === "Dance Funky,Hip Hop,Drum Machine,Dance Sitar"', 'songs in order'], ['click', 'Play'], ['wait', 0.3], ['is', 'v("now") === 1 && s("Machine").saying === "1. Dance Funky" && played().includes("Dance Funky")', 'plays song 1'], ['wait', 1], ['shot'], ['click', 'Skip'], ['wait', 0.4], ['is', 'v("now") === 2 && played().includes("Hip Hop")', 'skip'], ['wait', 7], ['is', 'v("now") === 3', 'next song by itself'], ['click', 'Remove'], ['wait', 0.4], ['is', 'l("songs").join() === "Dance Funky,Hip Hop,Dance Sitar" && v("now") === 3 && s("Machine").saying === "3. Dance Sitar"', 'remove plays the one that moved up'], ['click', 'Skip'], ['wait', 0.4], ['is', 'v("now") === 1', 'back to the first after the last'], ['click', 'Shuffle'], ['wait', 1], ['is', '[...l("songs")].sort().join() === "Dance Funky,Dance Sitar,Hip Hop" && l("mixed").length === 0', 'shuffle keeps every song'], ['click', 'Play'], ['wait', 0.4], ['is', 'v("playing") === "no" && s("Machine").saying === "Stopped."', 'stops'], ['flag'], ['is', 'l("songs").length === 0 && v("now") === 0', 'resets']]
  },
  questions: [
    { l: 1, q: 'What number does the first item of a list have?', a: ['1', '0', '10', 'It has no number'], why: 'Scratch lists count from 1.' },
    { l: 1, q: 'Where does add put the new item?', a: ['At the end of the list', 'At the start of the list', 'At a random place', 'In place of item 1'], why: 'To put it somewhere else, use insert at.' },
    { l: 1, q: 'What does length of a list tell you?', a: ['How many items it has', 'The longest word in it', 'The last item', 'How big it is on the stage'], why: 'It counts the items.' },
    { l: 1, q: 'What is a list better at than a variable?', a: ['Keeping many values in order', 'Keeping one number', 'Changing the costume', 'Moving a sprite'], why: 'A variable keeps only one value at a time.' },
    { l: 2, q: 'What does the sprite say?', code: 'delete all of [pets]\nadd [cat] to [pets]\nadd [fish] to [pets]\nadd [hen] to [pets]\ndelete 1 of [pets]\nsay (item 1 of [pets])', prove: ['s("Cat").saying'], a: ['fish', 'cat', 'hen', 'Nothing'], why: 'cat is deleted, and the others move up one place.' },
    { l: 2, q: 'What is the length after this code?', code: 'delete all of [box]\nrepeat 4\n  add [pen] to [box]\nend\ndelete 2 of [box]\nset [n] to (length of [box])', prove: ['v("n")'], a: ['3', '4', '2', '5'], why: 'Four pens go in and one comes out. The same value may be in a list many times.' },
    { l: 2, q: 'Which item is said last?', code: 'set [i] to 1\nrepeat (length of [names])\n  say (item (i) of [names]) for 1 seconds\n  change [i] by 1\nend', a: ['The last item of the list', 'The first item of the list', 'Always item 10', 'An empty item'], why: 'In the last round i is the same as the length.' },
    { l: 2, q: 'The flag is clicked three times. How many items does the list have, if it was empty before?', code: 'when green flag clicked\nadd [red] to [colors]\nadd [blue] to [colors]', a: ['6', '2', '3', '1'], why: 'Lists are not emptied by the flag, so 2 items are added each time.' },
    { l: 2, q: 'The list has tea, milk, juice. What does insert water at 2 give?', code: 'delete all of [drinks]\nadd [tea] to [drinks]\nadd [milk] to [drinks]\nadd [juice] to [drinks]\ninsert [water] at 2 of [drinks]\nset [third] to (item 3 of [drinks])', a: ['tea, water, milk, juice', 'tea, water, juice', 'tea, milk, water, juice', 'water, tea, milk, juice'], why: 'water takes place 2 and the items after it move down.' },
    { l: 3, q: 'What is sum at the end?', code: 'delete all of [coins]\nadd 5 to [coins]\nadd 10 to [coins]\nadd 20 to [coins]\nset [sum] to 0\nset [i] to 1\nrepeat (length of [coins])\n  change [sum] by (item (i) of [coins])\n  change [i] by 1\nend', prove: ['v("sum")'], a: ['35', '3', '20', '6'], why: 'The loop adds each item: 5 + 10 + 20.' },
    { l: 3, q: 'Which item is left in the list?', code: 'delete all of [q]\nadd [a] to [q]\nadd [b] to [q]\nadd [c] to [q]\nset [i] to 1\nrepeat 2\n  delete (i) of [q]\n  change [i] by 1\nend\nset [rest] to (item 1 of [q])', prove: ['v("rest")'], a: ['b', 'a', 'c', 'All are gone'], why: 'First a goes and b moves to place 1. Then place 2 is deleted, and that is c.' },
    { l: 3, q: 'What is best at the end of this list?', code: 'delete all of [n]\nadd 4 to [n]\nadd 9 to [n]\nadd 2 to [n]\nadd 7 to [n]\nset [best] to (item 1 of [n])\nset [i] to 2\nrepeat 3\n  if <(item (i) of [n]) > (best)> then\n    set [best] to (item (i) of [n])\n  end\n  change [i] by 1\nend', prove: ['v("best")'], a: ['9', '7', '4', '22'], why: 'best is replaced only by a bigger item, so the biggest one stays.' },
    { l: 3, q: 'You want to empty a list from the front. Which code always works?', a: ['repeat until length = 0, delete 1', 'repeat 10, delete i and change i', 'delete the item called length', 'repeat length, delete i and change i'], why: 'After each delete the next item becomes number 1, so deleting 1 again is right.' },
    { l: 3, q: 'now is 3 and song 3 is deleted. Which song has number 3 after that?', a: ['The one that was number 4', 'The one that was number 2', 'Still the deleted one', 'None, place 3 stays empty'], why: 'All items below move up. There are no empty places in a list.' }
  ]
}
