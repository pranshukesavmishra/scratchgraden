import { C, pic, star } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { ALL, letters, button, put } from './kit.mjs'
const NAMES = 'ADA ALEX AMIR ANNA ARIA BEN BIBI BRUNO CARA CLEO COCO DAN DARIA DEV EDDA ELI EMMA EVAN FAY FINN FLORA GIA GUS HANA HUGO IDA INES IVAN JADE JONAH JUNE KAI KIM KIRA LARS LEO LILA LUCA MAX MIA MILO NAOMI NICO NORA OLGA OMAR OSCAR PAUL PIA QUINN RAY ROSA RUBY SAM SOFIA TARA THEO UMA VERA ZOE'.split(' ')
const SCORES = NAMES.map((_, i) => 200 + ((i * 379 + 113) % 97) * 20)
const ORDER = NAMES.map((n, i) => [n, SCORES[i]]).sort((a, b) => b[1] - a[1])
const LOOK = letters(ALL + ';')
const hall = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#3A1C71', '#1B1148']); for (let i = 0; i < 12; i++) p.path(`M240 -60L${i * 80 - 200} 420L${i * 80 - 160} 420Z`, 'rgba(255,214,120,0.05)')
  p.circ(410, 60, 120, ['rgba(255,200,61,0.35)', 'rgba(255,200,61,0)', 'glow']).rect(12, 8, 330, 344, 16, 'rgba(10,6,34,0.55)', '#FFC83D', 3).text('CHAMPION BOARD', 177, 34, 22, '#FFD866', { stroke: '#4A2A05', sw: 1.2 })
  p.rect(388, 74, 44, 12, 4, '#7A4A1E', C.ink, 2).rect(402, 58, 16, 18, 2, '#F59E0B', C.ink, 2).path('M384 14H436Q436 60 410 60Q384 60 384 14Z', ['#FFE680', '#F59E0B'], C.ink, 2.5).path('M384 22Q368 22 372 36Q376 46 388 44M436 22Q452 22 448 36Q444 46 432 44', null, C.ink, 4).poly(star(410, 34, 11), '#FFFFFF')
})
const strip = (f, s) => pic(312, 25, (p) => p.rect(1, 1, 310, 23, 7, f, s, 1.6))
const preview = pic(330, 344, (p) => ORDER.slice(0, 10).forEach(([n, q], i) => {
  const y = 50 + i * 26, T = (t, x) => [...t].forEach((c, k) => put(p, LOOK[c], x + k * 11, y, 0.55)); put(p, strip(i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.12)'), 165, y); if (i < 3) put(p, things.Medal.costumes[['gold', 'silver', 'bronze'][i]], 30, y, 0.6); T(String(i + 1), 50); T(n, 98); T(String(q), 262)
}))
const B = ['ADD', 'FIND', 'SORT', 'NEXT', 'BACK', 'SAVE', 'LOAD'], at = (n) => [170, 74 - B.indexOf(n) * 39], tap = (n) => ['tap', ...at(n)]
const seal = (t) => { let c = 7; [...t].forEach((q, i) => { c = (c * 3 + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:;'.indexOf(q) + 2 + i) % 9973 }); return t + c }
const go = [['wait', 0.5], ['is', 'l("names").length === 60 && l("scores").length === 60 && l("ranks").length === 60', 'After the flag names, scores and ranks should have 60 items.']]
const ask = (...a) => a.flatMap((q) => [['until', 'asked()', 3, 'A question should appear.'], ['answer', q], ['wait', 0.2]]), add = (n, s) => [tap('ADD'), ...ask(n, String(s))]
const sorted = 'l("scores").every((q, i, a) => !i || Number(a[i - 1]) >= Number(q))'
export default {
  id: 'L2S26', title: 'Champion Board', idea: 'Three lists belong together: item 7 of each list tells about the same player.',
  story: 'The Star Arcade has 60 champions, and everyone wants to see their name. Build the board that finds, sorts, adds and even saves them.', how: 'Use the buttons. ADD puts a new score in its place, FIND jumps to a name, SORT changes between score and name. SAVE gives a code, LOAD takes it back.',
  power: [['insert (score) at (low) of [scores]', 'puts a score right into its place'], ['(item (item (i) of [by name]) of [names])', 'a list that points into another list'], ['ask [NAME?] and wait', 'lets the player type']],
  scenes: { 'Trophy Hall': hall }, backdrops: ['Trophy Hall'],
  art: { Board: { costumes: { preview, 'row-a': strip('rgba(255,255,255,0.12)'), 'row-b': strip('rgba(255,255,255,0.05)'), 'row-found': strip(['#FF6AC6', '#8B72FF'], '#FFFFFF'), gold: things.Medal.costumes.gold, silver: things.Medal.costumes.silver, bronze: things.Medal.costumes.bronze, ...LOOK } }, Buttons: { costumes: Object.fromEntries(B.map((b, i) => [b.toLowerCase(), button(b, ['#34D399', '#38BDF8', '#8B72FF', '#FF8A3D', '#FF8A3D', '#FF6AC6', '#FF6AC6'][i], 104, 36, 19)])) } },
  vars: { page: 1, sort: 'SCORE', found: 0, low: 1, looks: 0, message: '', pressed: 0, name: '', code: '' },
  lists: { names: [], scores: [], ranks: [], 'by name': [], 'save code': [], 'first names': ORDER.map((q) => q[0]).sort(), 'first scores': ORDER.slice().sort((a, b) => (a[0] < b[0] ? -1 : 1)).map((q) => q[1]) },
  sprites: [
    { name: 'Board', from: 'Board', x: -63, y: 0, costume: 'preview', vars: { i: 0, n: 0, mid: 0, high: 0, who: 0, check: 0, text: '', number: 0 }, lists: { signs: [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:;'], medals: ['gold', 'silver', 'bronze'], strips: ['row-a', 'row-b'], sorts: ['SCORE', 'NAME'], tools: ['ADD', 'FIND', 'SORT', 'NEXT', 'BACK', 'SAVE', 'LOAD'] }, sounds: ['Collect', 'Oops', 'Win', 'Zip', 'Pop'], give: `
define type (text) at (left) (up) size (big) :: fast
set size to (big) %
set [n] to 0
repeat (length of (text))
  change [n] by 1
  go to x: ((left) + (((n) * (big)) * 0.2)) y: (up)
  switch costume to (letter (n) of (text))
  stamp
end`, code: `
when green flag clicked
hide
hide list [save code]
set [page] to 1
set [sort] to [SCORE]
set [found] to 0
set [message] to [60 CHAMPIONS]
fill the board
draw the board

define fill the board :: fast
empty the lists
set [i] to 0
repeat (length of [first names])
  change [i] by 1
  put in (item (i) of [first names]) (item (i) of [first scores])
end
make ranks and names

define empty the lists :: fast
delete all of [names]
delete all of [scores]

define put in (name) (score) :: fast
set [low] to 1
set [high] to (length of [scores])
set [looks] to 0
repeat until <(low) > (high)>
  change [looks] by 1
  set [mid] to ([floor] of (((low) + (high)) / 2))
  if <(item (mid) of [scores]) < (score)> then
    set [high] to ((mid) - 1)
  else
    set [low] to ((mid) + 1)
  end
end
insert (name) at (low) of [names]
insert (score) at (low) of [scores]
set [found] to (low)

define look for (name) :: fast
set [found] to 0
set [low] to 1
set [high] to (length of [by name])
set [looks] to 0
repeat until <(low) > (high)>
  change [looks] by 1
  set [mid] to ([floor] of (((low) + (high)) / 2))
  set [who] to (item (item (mid) of [by name]) of [names])
  if <(who) = (name)> then
    set [found] to (item (mid) of [by name])
    stop [this script]
  end
  if <(who) > (name)> then
    set [high] to ((mid) - 1)
  else
    set [low] to ((mid) + 1)
  end
end

define make ranks and names :: fast
set [who] to (found)
delete all of [ranks]
delete all of [by name]
set [i] to 0
set [number] to (who)
repeat (length of [names])
  change [i] by 1
  if <<(i) > 1> and <(item (i) of [scores]) = (item ((i) - 1) of [scores])>> then
    add (item ((i) - 1) of [ranks]) to [ranks]
  else
    add (i) to [ranks]
  end
  look for (item (i) of [names])
  insert (i) at (low) of [by name]
end
set [found] to (number)

when I receive [button]
set [text] to (item (pressed) of [tools])
if <(text) = [ADD]> then
  add a player
end
if <(text) = [FIND]> then
  ask [NAME?] and wait
  clean (answer)
  look for (name)
  set [message] to (join (name) (join [: ] (join (looks) [ LOOKS])))
  if <(found) = 0> then
    set [message] to (join (name) [ IS NOT HERE])
    start sound [Oops]
  end
  go to the page
end
if <(text) = [SORT]> then
  set [sort] to (item (3 - (item # of (sort) in [sorts])) of [sorts])
  set [message] to (join [SORTED BY ] (sort))
  set [page] to 1
end
if <(text) = [NEXT]> then
  change [page] by 1
  if <((page) * 10) > ((length of [names]) + 9)> then
    set [page] to 1
  end
end
if <(text) = [BACK]> then
  change [page] by -1
  if <(page) < 1> then
    set [page] to ([ceiling] of ((length of [names]) / 10))
  end
end
if <(text) = [SAVE]> then
  make the code
  delete all of [save code]
  add (code) to [save code]
  show list [save code]
  set [message] to [COPY THE CODE]
else
  hide list [save code]
end
if <(text) = [LOAD]> then
  ask [CODE?] and wait
  load the code (answer)
end
draw the board

define add a player
ask [NAME? UP TO 8 LETTERS] and wait
clean (answer)
ask [SCORE?] and wait
set [number] to (round (answer))
if <<(length of (name)) = 0> or <<(number) < 1> or <(number) > 9999>>> then
  start sound [Oops]
  set [message] to [NAME OR SCORE IS WRONG]
else
  look for (name)
  if <<(found) > 0> and <not <(item (found) of [scores]) < (number)>>> then
    set [message] to (join (name) [ WAS BETTER BEFORE])
  else
    if <(found) > 0> then
      delete (found) of [names]
      delete (found) of [scores]
    end
    put in (name) (number)
    make ranks and names
    start sound [Win]
    set [message] to (join (name) (join [ IS NUMBER ] (item (found) of [ranks])))
  end
  go to the page
end

define clean (word) :: fast
set [name] to []
set [i] to 0
repeat (length of (word))
  change [i] by 1
  set [mid] to (item # of (letter (i) of (word)) in [signs])
  if <<<(mid) > 0> and <(mid) < 37>> and <(length of (name)) < 8>> then
    set [name] to (join (name) (item (mid) of [signs]))
  end
end

define go to the page :: fast
if <(found) > 0> then
  start sound [Collect]
  set [i] to (found)
  if <(sort) = [NAME]> then
    set [i] to (item # of (found) in [by name])
  end
  set [page] to ([ceiling] of ((i) / 10))
end

define make the code :: fast
set [code] to []
set [i] to 0
repeat (length of [names])
  change [i] by 1
  set [code] to (join (code) (join (item (i) of [names]) (join [:] (join (item (i) of [scores]) [;]))))
end
count the check (code)
set [code] to (join (code) (check))

define count the check (long) :: fast
set [check] to 7
set [i] to 0
repeat (length of (long))
  change [i] by 1
  set [check] to ((((check) * 3) + ((item # of (letter (i) of (long)) in [signs]) + (i))) mod 9973)
end

define load the code (long) :: fast
set [who] to []
set [number] to 0
set [i] to 0
repeat (length of (long))
  change [i] by 1
  set [who] to (join (who) (letter (i) of (long)))
  if <(letter (i) of (long)) = [;]> then
    set [number] to (i)
    set [who] to []
  end
end
set [name] to (who)
set [code] to []
set [i] to 0
repeat (number)
  change [i] by 1
  set [code] to (join (code) (letter (i) of (long)))
end
count the check (code)
if <<(number) = 0> or <not <(check) = (name)>>> then
  start sound [Oops]
  set [message] to [THIS CODE IS WRONG]
else
  read the code
  start sound [Win]
  set [message] to [BOARD LOADED]
end

define read the code :: fast
empty the lists
set [who] to []
set [n] to 0
repeat (length of (code))
  change [n] by 1
  set [text] to (letter (n) of (code))
  if <(text) = [:]> then
    set [name] to (who)
    set [who] to []
  else
    if <(text) = [;]> then
      add (name) to [names]
      add (who) to [scores]
      set [who] to []
    else
      set [who] to (join (who) (text))
    end
  end
end
set [found] to 0
set [page] to 1
make ranks and names

define draw the board :: fast
erase all
set [i] to (((page) - 1) * 10)
repeat 10
  change [i] by 1
  set [who] to (i)
  if <(sort) = [NAME]> then
    set [who] to (item (i) of [by name])
  end
  if <not <(i) > (length of [names])>> then
    draw row (122 - ((((i) - 1) mod 10) * 26)) (item (who) of [ranks])
  end
end
type (message) at -222 -140 size 54
type (join [PAGE ] (join (page) (join [/] ([ceiling] of ((length of [names]) / 10))))) at 14 -160 size 40
type (join [SORT: ] (sort)) at -222 -160 size 40

define draw row (y) (rank) :: fast
set size to 100 %
go to x: -63 y: (y)
switch costume to (item (((i) mod 2) + 1) of [strips])
if <(who) = (found)> then
  switch costume to [row-found]
end
stamp
if <(rank) < 4> then
  set size to 60 %
  go to x: -198 y: (y)
  switch costume to (item (rank) of [medals])
  stamp
end
type (rank) at -189 (y) size 55
type (item (who) of [names]) at -141 (y) size 55
type (item (who) of [scores]) at (84 - ((length of (item (who) of [scores])) * 11)) (y) size 55` },
    { name: 'Buttons', from: 'Buttons', x: 170, y: 74, vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
set [id] to 0
repeat 7
  change [id] by 1
  switch costume to ((id) + 0)
  go to x: 170 y: (113 - ((id) * 39))
  show
  create clone of [myself]
end
set [id] to 0
hide

when this sprite clicked
start sound [Pop]
set [pressed] to (id)
broadcast [button]
set size to 92 %
wait 0.1 seconds
set size to 100 %` },
  ],
  steps: [
    { title: 'Lists that stay together', do: 'names, scores and ranks: item 7 of each belongs to one player. Whatever you insert or delete in one list, do the same in the others.' },
    { title: 'A place by halving', do: 'The scores go from high to low. Look in the middle. If the middle is lower than the new score, search in the front half, else in the back half.', code: 'if <(item (mid) of [scores]) < (score)> then\n  set [high] to ((mid) - 1)\nelse\n  set [low] to ((mid) + 1)\nend' },
    { title: 'Fair ranks', do: 'Same score as the player before? Then the same rank. If not, the rank is the place in the list. So after two times 3 comes 5.' },
    { title: 'Pages', do: 'Page 1 shows items 1 to 10, page 2 shows 11 to 20. The first item is (page - 1) * 10 + 1. After the last page comes page 1 again.' },
    { title: 'A list that points', do: 'by name does not hold names. It holds numbers: the places in names, sorted from A to Z. So nothing else has to move.', code: '(item (item (i) of [by name]) of [names])' },
    { title: 'Find and add', do: 'FIND halves the list by name. ADD first looks if the name is there. A better score replaces the old one, a lower score is not taken.' },
    { title: 'Save with a check', do: 'Join all names and scores to one long text. Count a check number from every letter and its place, and put it at the end.' },
    { title: 'Load only good codes', do: 'Count the check number again. Is it different from the one in the code? Then somebody changed something: refuse it!' },
  ],
  hints: ['Names and scores do not fit any more? You forgot to delete or insert in one of the lists.', 'New equal scores go behind the old ones. The first one to get there stays on top.', 'To test your check number, change one digit in the code.', 'After each change make ranks and by name again.'],
  extra: ['Add a DELETE button that asks if you are sure.', 'Show how many points are missing to the next rank.', 'Make the code harder to read: move every letter by 5 places.'],
  goals: [
    { medal: 'bronze', step: 2, text: '60 players, sorted by score', test: [...go, ['is', sorted, 'The scores should go from high to low.'], ['is', `l("names")[0] === ${JSON.stringify(ORDER[0][0])}`, 'The best player should be on top.']] },
    { medal: 'silver', step: 3, text: 'Equal scores share a rank', test: [...go, ...add('Tina', 5000), ...add('Tom', 5000), ...add('Rex', 4000), ['is', 'l("ranks").slice(0, 3).join() === "1,1,3"', 'Two times 5000 and then 4000 should give the ranks 1, 1, 3.'], ['is', 'l("names").slice(0, 3).join() === "TINA,TOM,REX" && l("scores").length === 63', 'Names and scores should stay together.']] },
    { medal: 'silver', step: 4, text: 'Six pages, then page 1 again', test: [...go, tap('NEXT'), ['wait', 0.2], ['is', 'v("page") == 2', 'NEXT should show page 2.'], tap('BACK'), ['wait', 0.2], tap('BACK'), ['wait', 0.2], ['is', 'v("page") == 6', 'BACK from page 1 should show page 6.'], tap('NEXT'), ['wait', 0.2], ['is', 'v("page") == 1', 'After page 6 comes page 1.']] },
    { medal: 'silver', step: 6, text: 'FIND needs 6 looks or less', test: [...go, tap('FIND'), ...ask('nora'), ['is', 'l("names")[v("found") - 1] === "NORA" && v("looks") <= 6 && v("page") == Math.ceil(v("found") / 10)', 'FIND should jump to the page with NORA.'], tap('FIND'), ...ask('Kiki'), ['is', 'v("found") == 0 && /NOT/.test(v("message"))', 'KIKI is not on the board.']] },
    { medal: 'gold', step: 6, text: 'Each name is there once, with its best score', test: [...go, ...add('Leo', 9000), ['is', 'l("names")[0] === "LEO" && l("names").filter((q) => q === "LEO").length === 1 && l("names").length === 60', 'LEO should move to the top and be there once.'], ...add('Leo', 50), ['is', 'l("scores")[0] == 9000', 'A lower score should not replace the best one.'], tap('SORT'), ['wait', 0.2], ['is', 'l("by name").map((q) => l("names")[q - 1]).every((q, i, a) => !i || a[i - 1] < q)', 'by name should point to the names from A to Z.']] },
    { medal: 'gold', step: 8, text: 'A good code loads, a changed code is refused', test: [...go, ...add('Zed', 8000), tap('SAVE'), ['wait', 0.3], ['is', '(window.k = String(v("code")), window.k.length > 400)', 'SAVE should make a code with all players.'], ['flag'], ['wait', 0.5], ['is', 'l("names")[0] !== "ZED"', 'After the flag the old board should be back.'], tap('LOAD'), ['until', 'asked()', 3, 'LOAD should ask for the code.'], ['answer', 'ZED:8000;ADA:7000;123'], ['wait', 0.4], ['is', 'l("names").length === 60 && /WRONG/.test(v("message"))', 'A wrong check number should be refused.'], tap('LOAD'), ['until', 'asked()', 3, 'LOAD should ask for the code.'], ['answer', 'CODE'], ['wait', 0.4], ['is', 'l("names").length === 60', 'Some text is not a code.'], tap('LOAD'), ['until', 'asked()', 3, 'LOAD should ask for the code.'], ['answer', seal('ZED:8000;ADA:7000;')], ['wait', 0.4], ['is', 'l("names").join() === "ZED,ADA" && l("scores").join() === "8000,7000" && l("ranks").length === 2', 'A good code should bring back its players.']] },
  ],
  play: [...go, ...add('Skye', 1650), ['wait', 0.2], ['shot'], tap('SORT'), ['wait', 0.2], tap('NEXT'), ['wait', 0.2], ['shot'], tap('FIND'), ...ask('Zoe'), ['shot'], tap('SAVE'), ['wait', 0.3], ['shot'], ...add('', 5), ['is', '/WRONG/.test(v("message")) && l("names").length === 61', 'empty name'], ...add('Max', 77777), ['is', 'l("names").length === 61', 'too high'], ['flag'], ['wait', 0.5], ['is', 'v("page") == 1 && l("names").length === 60', 'flag'], ['shot']],
}
