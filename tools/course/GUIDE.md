# Writing a session
Read `sessions/L1S24.mjs` first: it is the quality bar and shows every field. Then your rows in `SCOPE.md`. Sprite, costume, backdrop and sound names are in `LIBRARY.md`; use `grep`, never guess. Block keys for `blocks:` are in `blocks.json`.

Write one file per session: `sessions/<ID>.mjs`. Check it: `python3 check.py L1S3 L1S4`. It compiles the code, plays both builds in the real Scratch engine and lists what is wrong. Fix until it says OK, then look at the pictures `/tmp/course/<ID>-easy-shot.webp` and `<ID>-tough-shot.webp` with Read (join several with `montage`) and fix anything ugly: overlapping sprites, giant or tiny sprites, floating animals, empty scenes.

## The class
One-hour live class for ages 7 to 12: about 15 minutes learning, 5 test, 12 easy build, 25 tough build. The course was judged far too easy and repetitive, so: real depth, no filler, and tough means a full small game. Builds open with the sprites and backdrops in place and NO code, so the child writes it; `give:` on a sprite is optional code that is already there (easy only, short).

## Writing
Plain, friendly US English a 9-year-old can read. Short sentences. No emoji, no exclamation spam, no brand names or known characters, nothing scary or violent (robots, ghosts and meteors are fine, no guns or blood). `**bold**` marks block names and key words in `explain`. No em dashes. Everything stated about Scratch must be true in Scratch 3: note that a `forever` loop with no visible change runs many times per frame, so never claim an exact number of runs unless there is a `wait`.
Each session must teach only its own row. No example, question or story may appear in another session.

## Questions: 14, levels 4 x l:1 (recall), 5 x l:2 (think: read code, predict), 5 x l:3 (tough: trace, debug, choose the best design)
First answer in `a` is the right one; the site shuffles. Four different answers, similar length, wrong ones are real mistakes children make. At least 6 questions have `code`. When an answer can be computed, add `prove: ['v("score")']`: the engine runs the code and compares with a[0]. `prove: ['v("x")', 8, [['right arrow', 0.1]]]` = seconds to run and keys to press. `proof:` = fuller code to run when the shown code is a part. Use prove in at least 3 questions where the level allows.

## Code text
One block per line, `end` closes forever / repeat / if. `else` is on its own line. Blank line or a hat block starts a new script. `(…)` round values and variables, `<…>` yes/no blocks, `[…]` text, menus, names. Plain numbers need no brackets. Note `touching [X] ?` has a space before `?`.
Motion: move 10 steps · turn right 90 degrees · turn left 15 degrees · point in direction 90 · point towards [mouse-pointer] · go to x: 0 y: 0 · go to [random position] · glide 1 secs to x: 0 y: 0 · glide 1 secs to [Cat] · change x by 5 · set y to 0 · if on edge, bounce · set rotation style [left-right] · (x position) (y position) (direction)
Looks: say [Hi] for 2 seconds · say [Hi] · say [] · think [Hmm] for 1 seconds · switch costume to [cat-a] · next costume · switch backdrop to [Forest] · switch backdrop to [Forest] and wait · next backdrop · set size to 50 % · change size by 5 · set [ghost] effect to 50 · change [color] effect by 25 · clear graphic effects · show · hide · go to [front] layer · go [backward] 1 layers · (costume number) (costume name) (backdrop number) (backdrop name) (size)
Sound: start sound [Pop] · play sound [Pop] until done · stop all sounds · change volume by -10 · set volume to 50 % · change [pitch] effect by 10 · set [pitch] effect to 0 · clear sound effects · (volume)
Events: when green flag clicked · when [space] key pressed · when this sprite clicked · when stage clicked · when backdrop switches to [Forest] · when [timer] > 10 · broadcast [go] · broadcast [go] and wait · when I receive [go]
Control: wait 1 seconds · repeat 10 · forever · if <…> then · else · wait until <…> · repeat until <…> · stop [all] / [this script] / [other scripts in sprite] · create clone of [myself] · when I start as a clone · delete this clone
Sensing: <touching [Cat] ?> <touching [edge] ?> <touching [mouse-pointer] ?> <touching color [#ff0000] ?> <key [left arrow] pressed?> <mouse down?> (mouse x) (mouse y) (distance to [Cat]) · ask [Name?] and wait · (answer) (timer) · reset timer · ([x position] of [Cat]) ([score] of [Cat]) for a sprite's own variable · set drag mode [draggable]
Operators: ((a) + 1) ((a) - (b)) ((a) * 2) ((a) / 2) ((a) mod 5) (pick random 1 to 10) (round (a)) ([abs] of (a)) also floor, ceiling, sqrt, sin, cos · <(a) > 5> <(a) = [yes]> <<…> and <…>> <<…> or <…>> <not <…>> · (join [Hi ] (name)) (letter 1 of (word)) (length of (word)) <(word) contains [a] ?>
Variables: set [score] to 0 · change [score] by 1 · show variable [score] · hide variable [score] · lists: add (x) to [names] · delete 1 of [names] · delete all of [names] · insert (x) at 1 of [names] · replace item 1 of [names] with (x) · (item 1 of [names]) (length of [names]) (item # of (x) in [names]) <[names] contains (x) ?> · show list [names]
Own blocks: `define jump (height) <big>` then call `jump 10 <touching [edge] ?>`. Add ` :: fast` to the define line to run without screen refresh.
Pen: erase all · stamp · pen down · pen up · set pen color to [#ff0000] · change pen [color] by 5 · set pen size to 3 · change pen size by 1. Music: play note 60 for 0.5 beats · play drum 1 for 0.25 beats · rest for 0.5 beats · set instrument to 1 · set tempo to 120 · change tempo by 10
Lines starting with // are ignored.
Level 1 sessions use only blocks a child has met by then: variables from L1S30, touching from L1S24, if from L1S23, random from L1S28, broadcasts, clones, lists, pen and own blocks only in Level 2 (Level 1 scenes may use backdrop switches as signals from L1S18).

## A build
`title, story, how, backdrops:[…], vars:{score:0}, lists:{}, show:['score']` (monitors), `stage:{code, sounds:['Pop']}`, `sprites:[{name, from:'Library name', x, y, size, dir, rot:'left-right'|"don't rotate", visible:false, costumes:['cat-a','cat-b=run'], costume:'cat-b', sounds:['Pop'] (extra, from the Sounds list), vars:{speed:0} (this sprite only), drag:true, give, code}]`, `steps`, `hints` (tough), `play`.
Several sprites may share one `from` with different `name`s. Every variable and list used must be listed. Stage is x -240..240, y -180..180. Good games: reset everything on the flag, work when played twice, never lose three lives in one touch, keep sprites on stage, say the goal or show it.
`steps`: easy 4 to 6, tough 5 to 8. `do` says what to make and why, not every block; `code` only where a child would be stuck. Never give the whole answer away in tough.

## play: how the tester plays (time is simulated, so long waits are free)
['wait', s] ['key', 'right arrow', seconds] ['down', key] ['up', key] ['click', 'Cat'] (['click', 'Star', 0] = first clone, ['click','Stage']) ['mouse', x, y, isDown] ['press'] ['release'] ['answer', 'text'] ['set', 'score', 9] ['put', 'Cat', x, y] ['flag'] ['shot'] (take the cover picture now, at a lively moment) ['is', 'js that must be true', 'what it proves']
Inside is: v('score') l('names') s('Cat').x .y .size .dir .visible .costume .saying .ghost · clones('Star') count · all('Star')[0].x · backdrop() · played() list of sounds · notes() · asked() · ink() drawn pixels · running().
Prove the real promises: it starts right, the controls work, scoring counts once, winning works, losing works, and a second ['flag'] resets it. Random things: use put / set, or test ranges. Do not weaken a check to make a broken game pass; fix the game.
