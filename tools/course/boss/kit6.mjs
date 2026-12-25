// Small parts shared by L1S25 to L1S42: a card, a button, and a test robot that finds its way on a map of 12 by 9 cells.
import { C, lite, dark, pic } from '../../art/draw.mjs'
export const card = (w, h, make, f = ['#3B2D78', '#22184C'], edge = '#A493FF') => pic(w, h, (p) => { p.rect(2, 6, w - 4, h - 8, 18, 'rgba(10,4,30,0.45)').rect(2, 2, w - 4, h - 8, 18, f, edge, 3); make?.(p) })
export const button = (s, c = C.violet, w = 104, h = 40, size = 23) => pic(w, h, (p) => p.rect(2, 4, w - 4, h - 6, (h - 6) / 2, dark(c, 0.45)).rect(2, 1.5, w - 4, h - 7, (h - 7) / 2, [lite(c, 0.28), c], C.ink, 2.5).rect(9, 5, w - 18, 4.5, 2.2, 'rgba(255,255,255,0.35)').text(s, w / 2, h / 2 + size * 0.24, size, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1.1 }))
export const put = (p, q, x, y, k = 1, turn = 0) => { p.defs += q.defs; return p.group(`translate(${x} ${y}) rotate(${turn}) scale(${k}) translate(${-q.cx} ${-q.cy})`, () => p.raw(q.body)) }
export const spot = (c, r) => [-220 + 40 * c, 160 - 40 * r]
// window.nav(rows, sprite, column, row): the arrow keys that lead there; window.there is true on arrival
export const NAV = ['is', `Boolean(window.nav = (rows, me, c, r, near = 1.5) => {
  const w = rows[0].length, h = rows.length, free = (x, y) => y >= 0 && y < h && x >= 0 && x < w && rows[y][x] !== '#', far = { [r * w + c]: 0 }, todo = [[c, r]], sx = Math.max(0, Math.min(w - 1, Math.round((me.x + 220) / 40))), sy = Math.max(0, Math.min(h - 1, Math.round((160 - me.y) / 40)))
  for (const [x, y] of todo) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (free(x + a, y + b) && !((y + b) * w + x + a in far)) { far[(y + b) * w + x + a] = far[y * w + x] + 1; todo.push([x + a, y + b]) }
  let bx = sx, by = sy; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if ((far[(sy + b) * w + sx + a] ?? 1e9) < (far[by * w + bx] ?? 1e9) && sx + a >= 0 && sx + a < w) { bx = sx + a; by = sy + b }
  const dx = -220 + 40 * bx - me.x, dy = 160 - 40 * by - me.y, k = []; window.there = sx === c && sy === r && Math.abs(dx) <= Math.max(near, 4) && Math.abs(dy) <= Math.max(near, 4)
  if (dx > near) k.push('right arrow'); if (dx < -near) k.push('left arrow'); if (dy > near) k.push('up arrow'); if (dy < -near) k.push('down arrow'); return k
})`, 'the test robot is ready']
