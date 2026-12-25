// Small parts shared by L2S1 to L2S13: letters, buttons, panels and a block that writes text with clones.
import { C, lite, dark, pic } from '../../art/draw.mjs'
export const S = (...l) => l.filter(Boolean).map((s) => s.split('\n').filter((x) => x.trim()).join('\n')).join('\n\n')
export const letters = (chars, f = '#FFFFFF', stroke) => Object.fromEntries([...new Set(chars)].map((c) => [c, pic(30, 38, (p) => (c === ' ' ? p : p.text(c, 15, 28.5, 34, f, stroke ? { stroke, sw: 2 } : {})))]))
export const button = (s, c, w = 104, h = 40, size = 23) => pic(w, h, (p) => p.rect(2, 4, w - 4, h - 6, (h - 6) / 2, dark(c, 0.45)).rect(2, 1.5, w - 4, h - 7, (h - 7) / 2, [lite(c, 0.28), c], C.ink, 2.5).rect(9, 5, w - 18, 4.5, 2.2, 'rgba(255,255,255,0.35)').text(s, w / 2, h / 2 + size * 0.24, size, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1.1 }))
export const put = (p, q, x, y, k = 1, turn = 0) => { p.defs += q.defs; return p.group(`translate(${x} ${y}) rotate(${turn}) scale(${k}) translate(${-q.cx} ${-q.cy})`, () => p.raw(q.body)) }
export const card = (p, x, y, w, h, r = 18, f = ['#3A2C72', '#241A4E'], edge = '#9C86FF') => p.rect(x, y + 5, w, h, r, 'rgba(10,4,30,0.4)').rect(x, y, w, h, r, f, edge, 3)
export const paper = (p, x, y, w, h, r = 14) => card(p, x, y, w, h, r, ['#FFFFFF', '#EFE9FF'], '#8B72FF')
// clones of one letter each: write (text) at (left) (up) size (big). copy is 0 for the original, 1 for a letter
export const write = `define write (text) at (left) (up) size (big) :: fast
set [copy] to 1
set size to (big) %
set [n] to 0
repeat (length of (text))
  change [n] by 1
  go to x: ((left) + (((n) * (big)) * 0.2)) y: (up)
  switch costume to (letter (n) of (text))
  create clone of [myself]
end
set [copy] to 0`
export const wipe = (message) => `when I receive [${message}]
if <(copy) = 1> then
  delete this clone
end
hide`
export const born = 'when I start as a clone\nshow'
export const ALL = '0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ.,!?:/+-×=()<>%'
