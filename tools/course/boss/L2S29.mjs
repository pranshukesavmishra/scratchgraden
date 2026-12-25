import { C, lite, dark, pic } from '../../art/draw.mjs'
import { ALL, letters, button, put } from './kit.mjs'
const HUE = ['#FF6AC6', '#FB4D5E', '#FF8A3D', '#FFC83D', '#34D399', '#38BDF8', '#8B72FF'], wide = (k) => 30 + k * 11.5
const ring = (k) => { const w = wide(k), c = HUE[k - 1]; return pic(w, 24, (p) => p.rect(1.5, 1.5, w - 3, 21, 10.5, [lite(c, 0.35), dark(c, 0.08)], C.ink, 2.4).rect(w / 2 - 6, 1.5, 12, 6, 2, dark(c, 0.4)).rect(10, 6, w - 26, 3.5, 1.7, 'rgba(255,255,255,0.5)')) }
const temple = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#FFB37A', '#7A3F8F']).circ(180, 150, 120, ['rgba(255,240,190,0.75)', 'rgba(255,200,130,0)', 'glow']).circ(180, 150, 46, '#FFF1C9')
  p.path('M0 250Q60 190 130 230Q200 180 270 226Q330 190 370 236V360H0Z', 'rgba(80,40,110,0.55)').path('M0 280Q120 240 230 274Q320 250 370 282V360H0Z', 'rgba(50,24,84,0.75)')
  p.rect(8, 284, 352, 16, 6, ['#D9A066', '#8A5426'], C.ink, 2.6)
  for (const x of [60, 180, 300]) p.rect(x - 5, 112, 10, 174, 5, ['#F2C58B', '#A8682F'], C.ink, 2.4)
  p.rect(366, 4, 110, 304, 12, 'rgba(24,12,52,0.82)', '#FFC83D', 2.5).text('OPEN CALLS', 421, 24, 13, '#FFD866').rect(6, 4, 352, 32, 10, 'rgba(24,12,52,0.7)')
})
const preview = pic(360, 240, (p) => { for (let k = 5; k > 0; k--) put(p, ring(k), 60, 220 - (5 - k) * 22) })
const B = ['LESS', 'MORE', 'UNDO', 'HINT', 'SOLVE', 'AGAIN'], at = (n) => [B.indexOf(n) * 78 - 195, -154], tap = (n) => ['tap', ...at(n)]
const poles = 'l("on pole").map(Number).join("")', go = [['wait', 0.5], ['is', `v("mode") === "play" && ${poles} === "1111" && v("best") == 15`, 'Start with 4 rings on pole 1. The best is 15 moves.']]
const P = (n) => ['tap', n * 120 - 300, -20], mv = (a, b) => [P(a), ['wait', 0.35], P(b), ['wait', 0.75]]
const less = [tap('LESS'), ['wait', 0.3]], more = [tap('MORE'), ['wait', 0.3]]
export default {
  id: 'L2S29', title: 'Ring Tower', idea: 'A block that calls itself: to move 7 rings, it asks for 6. And 6 asks for 5.',
  story: 'An old puzzle from a temple in the mountains. Bring the whole tower to the right pole. One ring at a time, and never a big ring on a small one.', how: 'Click a pole to lift its top ring, then click the pole where it should go. UNDO takes back, HINT does the best next move, SOLVE shows how it is done.',
  power: [['bring ((n) - 1) to (goal)', 'the block calls itself with a smaller job'], ['add (join [BRING ] (n)) to [calls]', 'lets you see all open calls'], ['(item (n) of [on pole])', 'on which pole is ring n?']],
  scenes: { 'Sunset Temple': temple }, backdrops: ['Sunset Temple'],
  art: { Ring: { costumes: { preview, ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((k) => ['ring-' + k, ring(k)])) } }, Board: { costumes: letters(ALL) }, Buttons: { costumes: Object.fromEntries(B.map((b, i) => [b.toLowerCase(), button(b, ['#38BDF8', '#38BDF8', '#FF8A3D', '#FF6AC6', '#34D399', '#8B72FF'][i], 74, 34, 15.5)])) } },
  vars: { mode: 'play', rings: 4, picked: 0, moves: 0, best: 15, left: 0, moving: 0, goal: 0, message: '', pressed: 0 },
  lists: { 'on pole': [], 'old rings': [], 'old poles': [], calls: [] },
  stage: { code: `
when stage clicked
broadcast [clicked]` },
  sprites: [
    { name: 'Board', from: 'Board', visible: false, vars: { n: 0, i: 0, top: 0, aim: 0 }, sounds: ['Win', 'Oops', 'Pop', 'Fairydust'], give: `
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
set [rings] to 4
new tower

define new tower :: fast
set [mode] to [play]
set [picked] to 0
set [moves] to 0
delete all of [on pole]
delete all of [old rings]
delete all of [old poles]
delete all of [calls]
repeat (rings)
  add 1 to [on pole]
end
set [message] to [ALL RINGS TO THE RIGHT]
count what is left
set [best] to (left)
draw the texts
broadcast [set up]

define count what is left :: fast
set [left] to 0
set [aim] to 3
set [i] to (rings)
set [top] to 1
repeat ((rings) - 1)
  set [top] to ((top) * 2)
end
set [moving] to 0
repeat (rings)
  if <not <(item (i) of [on pole]) = (aim)>> then
    change [left] by (top)
    set [moving] to (i)
    set [goal] to (aim)
    set [aim] to (6 - ((aim) + (item (i) of [on pole])))
  end
  set [top] to ((top) / 2)
  change [i] by -1
end

define find the top ring of (pole) :: fast
set [top] to (item # of (pole) in [on pole])

when I receive [clicked]
if <<(mode) = [play]> and <<(mouse x) < 120> and <(mouse y) > -122>>> then
  set [aim] to ([ceiling] of (((mouse x) + 240) / 120))
  find the top ring of (aim)
  if <(picked) = 0> then
    set [picked] to (top)
    start sound [Pop]
    broadcast [lift]
  else
    if <<(top) = 0> or <<(top) > (picked)> or <(top) = (picked)>>> then
      set [moving] to (picked)
      set [picked] to 0
      if <(top) = (moving)> then
        broadcast [set up]
      else
        move ring (moving) to (aim)
        look if it is done
      end
    else
      start sound [Oops]
      set [message] to [TOO BIG FOR THIS PLACE]
      draw the texts
    end
  end
end

define move ring (ring) to (pole)
add (ring) to [old rings]
add (item (ring) of [on pole]) to [old poles]
change [moves] by 1
carry (ring) to (pole)

define carry (ring) to (pole)
replace item (ring) of [on pole] with (pole)
count what is left
set [moving] to (ring)
draw the texts
broadcast [fly] and wait

define look if it is done
if <(left) = 0> then
  set [mode] to [won]
  set [message] to (join [DONE IN ] (join (moves) [ MOVES]))
  if <not <(moves) > (best)>> then
    set [message] to [PERFECT! NOBODY CAN DO LESS]
  end
  start sound [Win]
  broadcast [cheer]
end
draw the texts

when I receive [button]
if <(pressed) = 6> then
  new tower
end
if <<(pressed) < 3> and <not <(mode) = [solve]>>> then
  if <<(pressed) = 1> and <(rings) > 3>> then
    change [rings] by -1
  end
  if <<(pressed) = 2> and <(rings) < 7>> then
    change [rings] by 1
  end
  new tower
end
if <(mode) = [play]> then
  set [picked] to 0
  if <(pressed) = 3> then
    take one back
  end
  if <(pressed) = 4> then
    set [message] to [THIS WAS THE BEST MOVE]
    count what is left
    move ring (moving) to (goal)
    look if it is done
  end
  if <(pressed) = 5> then
    broadcast [solve it]
  end
end

define take one back
if <(length of [old rings]) > 0> then
  set [top] to (item (length of [old rings]) of [old rings])
  set [aim] to (item (length of [old rings]) of [old poles])
  delete (length of [old rings]) of [old rings]
  delete (length of [old poles]) of [old poles]
  change [moves] by -1
  carry (top) to (aim)
end

when I receive [solve it]
set [mode] to [solve]
broadcast [set up]
set [message] to [WATCH THE CALLS]
bring (rings) to 3
if <(mode) = [solve]> then
  set [mode] to [won]
  look if it is done
end

define bring (ring) to (pole)
if <<(ring) > 0> and <(mode) = [solve]>> then
  add (join (ring) (join [ TO ] (pole))) to [calls]
  draw the texts
  if <(item (ring) of [on pole]) = (pole)> then
    bring ((ring) - 1) to (pole)
  else
    bring ((ring) - 1) to (6 - ((pole) + (item (ring) of [on pole])))
    if <(mode) = [solve]> then
      move ring (ring) to (pole)
    end
    bring ((ring) - 1) to (pole)
  end
  delete (length of [calls]) of [calls]
end

define draw the texts :: fast
erase all
type (join [MOVES ] (moves)) at -232 161 size 44
type (join [BEST ] (best)) at -122 161 size 44
type (join [LEFT ] (left)) at -26 161 size 44
type (join [RINGS ] (rings)) at 60 161 size 40
type (message) at -228 132 size 46
set [i] to 0
repeat (length of [calls])
  change [i] by 1
  type (join [BRING ] (item (i) of [calls])) at (126 + ((i) * 2)) (150 - ((i) * 22)) size 34
end` },
    { name: 'Ring', from: 'Ring', x: -60, y: 7, costume: 'preview', vars: { id: 0, below: 0, i: 0 }, sounds: ['Pluck', 'Wood Tap'], code: `
when green flag clicked
make the rings

define make the rings :: fast
hide
set [id] to 0
repeat 7
  change [id] by 1
  switch costume to ((id) + 1)
  create clone of [myself]
end
set [id] to 0

when this sprite clicked
broadcast [clicked]

when I receive [set up]
if <(id) > 0> then
  clear graphic effects
  if <(id) > (rings)> then
    hide
  else
    count the rings below me
    glide 0.15 secs to x: (((item (id) of [on pole]) * 120) - 300) y: (-93 + ((below) * 22))
    show
  end
end

define count the rings below me :: fast
set [below] to 0
set [i] to (id)
repeat ((rings) - (id))
  change [i] by 1
  if <(item (i) of [on pole]) = (item (id) of [on pole])> then
    change [below] by 1
  end
end

when I receive [lift]
if <<(id) > 0> and <(id) = (picked)>> then
  start sound [Pluck]
  glide 0.12 secs to x: (x position) y: 96
end

when I receive [fly]
if <<(id) > 0> and <(id) = (moving)>> then
  count the rings below me
  glide 0.1 secs to x: (x position) y: 96
  glide 0.14 secs to x: (((item (id) of [on pole]) * 120) - 300) y: 96
  glide 0.12 secs to x: (x position) y: (-93 + ((below) * 22))
  start sound [Wood Tap]
end

when I receive [cheer]
if <(id) > 0> then
  repeat 20
    change [brightness] effect by 3
    change [color] effect by 10
  end
  clear graphic effects
end` },
    { name: 'Buttons', from: 'Buttons', x: -195, y: -154, vars: { id: 0 }, sounds: ['Pop'], code: `
when green flag clicked
set [id] to 0
repeat 6
  change [id] by 1
  switch costume to ((id) + 0)
  go to x: (((id) * 78) - 273) y: -154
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
    { title: 'One list for everything', do: 'on pole has one item for each ring. Item 1 is the smallest ring. The number tells its pole: 1, 2 or 3. More is not needed!' },
    { title: 'Place the rings', do: 'A ring sits on all bigger rings of the same pole. Count them, times 22 steps, and you have its height.' },
    { title: 'The top ring', do: 'The top ring is the smallest one on a pole. So it is the first item in the list with this pole number. If there is none, you get 0.', code: 'set [top] to (item # of (pole) in [on pole])' },
    { title: 'Move by the rules', do: 'First click lifts a ring. Second click: free pole or bigger top ring? Then it may go there. Write each move into the old lists for UNDO.' },
    { title: 'A block that calls itself', do: 'To bring ring n to a pole, first bring all smaller rings out of the way. Then move ring n. Then bring the smaller ones on top of it.', code: 'bring ((ring) - 1) to (6 - ((pole) + (item (ring) of [on pole])))\nmove ring (ring) to (pole)\nbring ((ring) - 1) to (pole)' },
    { title: 'It has to stop', do: 'bring 0 does nothing. Without this end the block would call itself for ever. Is the ring already there? Then only the smaller ones are left to do.' },
    { title: 'See the open calls', do: 'Add a line to calls at the beginning of bring and delete the last line at the end. The panel shows who waits for whom.' },
    { title: 'Hint and moves left', do: 'Go from the biggest ring to the smallest. Each ring in the wrong place costs 1, 2, 4 or 8 moves, always double. The last wrong one is the next to move.' },
  ],
  hints: ['The three poles add up to 6. So 6 minus two poles is the third one.', 'Best for n rings: double the best for one less and add 1. So 7, 15, 31, 63, 127.', 'The smallest ring moves every second time. Watch it!', 'A call gets its own inputs. That is why ring and pole are still right after the inner call.'],
  extra: ['Add a timer and keep the best time for each tower.', 'Start from a random position. SOLVE can do that too!', 'Add a fourth pole. How many moves do you need now?'],
  goals: [
    { medal: 'bronze', step: 4, text: 'Rings move by clicks, big on small is refused', test: [...go, ...mv(1, 2), ['is', `${poles} === '2111' && v('moves') == 1`, 'The smallest ring should go to pole 2.'], ...mv(1, 2), ['is', `${poles} === '2111' && v('moves') == 1`, 'Ring 2 may not go on ring 1.'], P(3), ['wait', 0.6], ['is', `${poles} === '2311' && v('moves') == 2`, 'Ring 2 should still be picked and go to pole 3.']] },
    { medal: 'silver', step: 4, text: 'Three rings in 7 moves are perfect', test: [...go, ...less, ['is', 'v("best") == 7 && l("on pole").length === 3', 'With LESS there should be 3 rings and the best is 7.'], ...mv(1, 3), ...mv(1, 2), ...mv(3, 2), ...mv(1, 3), ...mv(2, 1), ...mv(2, 3), ...mv(1, 3), ['is', 'v("mode") === "won" && v("moves") == 7 && /PERFECT/.test(v("message"))', 'After 7 moves the tower should be done.']] },
    { medal: 'silver', step: 4, text: 'UNDO goes back to the start', test: [...go, ...mv(1, 2), ...mv(1, 3), ...mv(2, 3), tap('UNDO'), ['wait', 0.7], ['is', `${poles} === '2311' && v('moves') == 2`, 'The last move should be taken back.'], tap('UNDO'), ['wait', 0.7], tap('UNDO'), ['wait', 0.7], tap('UNDO'), ['wait', 0.4], ['is', `${poles} === '1111' && v('moves') == 0`, 'All moves should be taken back.']] },
    { medal: 'gold', step: 5, text: 'SOLVE needs only the best number of moves', test: [...go, ...more, tap('SOLVE'), ['until', 'l("calls").length === 5', 5, 'The list calls should show 5 open calls.'], ['until', 'v("mode") === "won"', 60, 'SOLVE should finish 5 rings.'], ['is', `${poles} === '33333' && v('moves') == 31 && l('calls').length === 0`, '5 rings need 31 moves, and then no call is open.']] },
    { medal: 'gold', step: 6, text: 'SOLVE works from any position', test: [...go, ...mv(1, 2), ...mv(1, 3), ...mv(2, 1), ['is', 'v("left") >= 12', 'left should count the moves that are missing.'], ['is', '(window.w = Number(v("left")) + Number(v("moves")), true) && window.w > 14', 'left should be right.'], tap('SOLVE'), ['until', 'v("mode") === "won"', 60, 'SOLVE should finish from here.'], ['is', 'v("moves") == window.w', 'It should take exactly the moves that were left.']] },
    { medal: 'silver', step: 8, text: 'HINT always does the best move', test: [...go, ...less, ...Array.from({ length: 7 }, () => [tap('HINT'), ['wait', 0.8]]).flat(), ['is', 'v("mode") === "won" && v("moves") == 7', 'Seven hints should solve 3 rings.']] },
  ],
  play: [...go, ...more, ...more, ...mv(1, 2), tap('SOLVE'), ['wait', 11], ['shot'], tap('AGAIN'), ['wait', 1], ['is', 'v("mode") === "play" && v("moves") == 0 && l("calls").length === 0', 'stops'], ...less, ...less, ...less, ...mv(1, 3), ...mv(1, 2), P(3), ['wait', 0.4], ['shot'], P(2), ['wait', 0.7], ...mv(1, 3), ...mv(2, 1), ...mv(2, 3), ...mv(1, 3), ['shot'], tap('AGAIN'), ['wait', 0.4], ...more, ...more, ...more, ...more, ...more, ['is', 'v("rings") == 7 && v("best") == 127', '7 rings'], tap('SOLVE'), ['until', 'v("mode") === "won"', 120, '7 solved'], ['is', 'v("moves") == 127', '127'], ['wait', 0.5], ['shot'], ['flag'], ['wait', 0.5], ['is', 'v("rings") == 4 && v("mode") === "play"', 'flag'], ['shot']],
}
