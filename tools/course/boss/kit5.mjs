// Small parts shared by L2S33 to L2S45: buttons, cards and the sprite Words, which writes the list "say" on the stage.
import { C, lite, dark, pic } from '../../art/draw.mjs'
import G from '../../art/glyphs.mjs'
const CHARS = [...'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,!?:;-+/()\'"%=<>×&#']
export const button = (s, c = C.violet, w = 104, h = 40, size = 23) => pic(w, h, (p) => p.rect(2, 4, w - 4, h - 6, (h - 6) / 2, dark(c, 0.45)).rect(2, 1.5, w - 4, h - 7, (h - 7) / 2, [lite(c, 0.28), c], C.ink, 2.5).rect(9, 5, w - 18, 4.5, 2.2, 'rgba(255,255,255,0.35)').text(s, w / 2, h / 2 + size * 0.24, size, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1.1 }))
export const card = (w, h, make, f = ['#3B2D78', '#22184C'], edge = '#A493FF') => pic(w, h, (p) => { p.rect(2, 6, w - 4, h - 8, 18, 'rgba(10,4,30,0.45)').rect(2, 2, w - 4, h - 8, 18, f, edge, 3); make?.(p) })
export const put = (p, q, x, y, k = 1, turn = 0) => { p.defs += q.defs; return p.group(`translate(${x} ${y}) rotate(${turn}) scale(${k}) translate(${-q.cx} ${-q.cy})`, () => p.raw(q.body)) }
export const wide = (q, k = 1, m = 30) => pic(q.w * k + 2 * m, q.h * k + 2 * m, (p) => { p.defs += q.defs; p.raw(`<g transform="translate(${m} ${m}) scale(${k})">${q.body}</g>`) }, q.cx * k + m, q.cy * k + m) // a picture with an empty frame can slide off the stage
export const lettersArt = (f = '#FFFFFF', stroke = '#1E1440') => ({ costumes: Object.fromEntries(CHARS.map((c) => [c, pic(G[c][0] * 0.24 + 6, 36, (p) => p.text(c, 3, 26, 24, f, stroke ? { align: 'start', stroke, sw: 1.8 } : { align: 'start' }), 3, 18)])) })
// lines: [text, x, y, percent, 'mid']; put a new text into the list say and the letters change by themselves
export const words = (lines, from = 'Letter') => ({
  lists: { said: [], say: lines.map((l) => l[0]), 'say x': lines.map((l) => l[1]), 'say y': lines.map((l) => l[2]), 'say percent': lines.map((l) => l[3] ?? 80), 'say mid': lines.map((l) => (l[4] === 'mid' ? 1 : 0)), 'letter wide': CHARS.map((c) => Math.round(G[c][0] * 24) / 100) },
  sprite: { name: 'Words', from, visible: false, vars: { copy: 0, line: 0, text: '', i: 0, spot: 0, big: 0 }, give: `
when green flag clicked
hide
set [copy] to 0
delete all of [said]
forever
  look through the lines
  wait 0 seconds
end

define look through the lines :: fast
set [line] to 1
repeat (length of [say])
  if <not <(join [.] (item (line) of [say])) = (join [.] (item (line) of [said]))>> then
    write (item (line) of [say])
  end
  change [line] by 1
end

define write (new) :: fast
if <(length of [said]) < (line)> then
  add (new) to [said]
else
  replace item (line) of [said] with (new)
end
set [text] to (new)
set size to (item (line) of [say percent]) %
set [spot] to 0
set [i] to 1
repeat ((length of (new)) * (item (line) of [say mid]))
  letter width (letter (i) of (new))
  change [spot] by ((big) / -2)
  change [i] by 1
end
change [spot] by (item (line) of [say x])
set [i] to 1
set [copy] to 1
repeat (length of (new))
  if <not <(letter (i) of (new)) = [ ]>> then
    switch costume to (letter (i) of (new))
    go to x: (spot) y: (item (line) of [say y])
    create clone of [myself]
  end
  letter width (letter (i) of (new))
  change [spot] by (big)
  change [i] by 1
end
set [copy] to 0

define letter width (one) :: fast
if <(one) = [ ]> then
  set [big] to (6 * ((item (line) of [say percent]) / 100))
else
  switch costume to (one)
  set [big] to ((item (costume number) of [letter wide]) * ((item (line) of [say percent]) / 100))
end

when I start as a clone
show
wait until <not <(join [.] (text)) = (join [.] (item (line) of [said]))>>
delete this clone` },
})
// clones 1 to n, made in one go; the original keeps number 0
export const brood = (n, before = '') => `when green flag clicked
make the clones

define make the clones :: fast
hide${before ? '\n' + before : ''}
set [id] to 0
repeat ${n}
  change [id] by 1
  create clone of [myself]
end
set [id] to 0`
