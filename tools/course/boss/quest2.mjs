// Realm of Pixel: pictures, maps and code shared by L2S46 to L2S50. realm(k) gives the finished game after part k.
import { C, lite, dark, mix, pic, star, heart, rnd } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { cast } from '../../art/cast.mjs'
import G from '../../art/glyphs.mjs'
const I = C.ink

/* ---- Pictures: every tile is 48 by 48 with an empty frame of 32, so it can slide off the stage ---- */
const box = (make) => pic(112, 112, (p) => p.group('translate(32 32)', () => make(p)), 56, 56)
const frame = (q, k = 1, m = 30, more) => pic(q.w * k + 2 * m, q.h * k + 2 * m, (p) => { p.defs += q.defs; more?.(p, m); p.raw(`<g transform="translate(${m} ${m}) scale(${k})">${q.body}</g>`) }, q.cx * k + m, q.cy * k + m)
const full = (p, c) => p.rect(-1, -1, 50, 50, 0, c)
const turf = (p, v = 0) => {
  full(p, '#78D174'); const r = rnd(31 + v * 7)
  for (let i = 0; i < 5; i++) { const x = 5 + r() * 38, y = 8 + r() * 36; p.path(`M${x} ${y}l1.6-4.5l1.6 4.5`, null, i % 2 ? '#62BD62' : '#8FE088', 1.8) }
  if (v === 1) p.path('M12 34q-3-9-6-11M12 34q0-10 1-13M12 34q3-8 7-10M34 18q-2-7-5-9M34 18q1-8 2-10M34 18q3-6 6-7', null, '#4FAE58', 2.2)
  if (v === 2) p.oval(33, 34, 5, 3.2, '#B9C6BE').oval(32, 33, 3, 1.6, '#D9E4DD').oval(14, 15, 3.4, 2.2, '#B9C6BE')
  if (v === 3) for (const [x, y, c] of [[12, 14, '#FF9AD6'], [34, 12, '#FFF08A'], [24, 32, '#FFFFFF'], [40, 36, '#FF9AD6']]) { for (let a = 0; a < 5; a++) p.circ(x + 3.2 * Math.cos(a * 1.257), y + 3.2 * Math.sin(a * 1.257), 2.2, c); p.circ(x, y, 1.9, C.gold) }
}
const snow = (p, v = 0) => {
  full(p, '#EAF5FF'); if (v === 1) p.path('M6 30q10-7 20 0t18-2', null, '#CFE3F7', 3)
  if (v === 2) p.path('M30 14q8-5 14 0', null, '#CFE3F7', 3).circ(12, 34, 1.6, '#FFFFFF').circ(20, 12, 1.8, '#C5DCF3'); if (v === 3) p.path('M14 36q-3-8-5-9M14 36q0-9 1-11M14 36q3-7 6-8', null, '#A9C8E6', 2.2).circ(36, 14, 1.8, '#C5DCF3')
}
const cavern = (p, v = 0) => {
  full(p, '#4A4178'); p.rect(1.5, 1.5, 21, 21, 3, '#524985').rect(25.5, 25.5, 21, 21, 3, '#524985')
  if (v === 1) p.path('M8 34l8-4l3 7l9-2', null, '#3A3263', 2.4); if (v === 2) p.oval(34, 12, 5, 3, '#6A619C').oval(14, 38, 3.6, 2.4, '#6A619C'); if (v === 3) p.rect(12, 32, 3.4, 8, 1.5, '#E9DFFF').path('M6 33Q8 25 13.7 25Q20 25 21.500 33Z', [lite(C.sky, 0.3), C.sky], I, 1.8)
}
const marble = (p) => { full(p, '#3B2F6E'); p.rect(1, 1, 46, 46, 3, ['#4A3C86', '#43367B']).path('M24 6L42 24L24 42L6 24Z', null, 'rgba(255,255,255,0.09)', 2) }
const BASE = { g: turf, f: cavern, s: snow, h: marble }
// a shape that runs to the edge where the neighbor is the same and is rounded where it is not. m: 1 up, 2 right, 4 down, 8 left
const blob = (m, d, r) => { const [u, R, D, L] = [m & 1, m & 2, m & 4, m & 8], x0 = L ? -1 : d, x1 = R ? 49 : 48 - d, y0 = u ? -1 : d, y1 = D ? 49 : 48 - d, c = (a, b) => (a || b ? 0 : r), [a, b, e, f] = [c(u, L), c(u, R), c(D, R), c(D, L)]; return `M${x0 + a} ${y0}H${x1 - b}Q${x1} ${y0} ${x1} ${y0 + b}V${y1 - e}Q${x1} ${y1} ${x1 - e} ${y1}H${x0 + f}Q${x0} ${y1} ${x0} ${y1 - f}V${y0 + a}Q${x0} ${y0} ${x0 + a} ${y0}Z` }
const water = (m, land, bank, c, two) => box((p) => { land(p); p.path(blob(m, 2, 17), bank).path(blob(m, 6.5, 13), c); if (!(m & 1)) p.path(`M${m & 8 ? 0 : 16} 11H${m & 2 ? 48 : 32}`, null, 'rgba(20,80,170,0.28)', 6); const w = two ? 5 : 0; if (m === 15 || m === 14) p.path(`M${8 + w} 20q5-5 10 0M${26 - w} 36q5-5 10 0`, null, 'rgba(255,255,255,0.65)', 2.8); else p.path(`M${18 + w / 2} 27q5-5 10 0`, null, 'rgba(255,255,255,0.65)', 2.8) })
const road = (m, land, edge, c, dot) => box((p) => { land(p); p.path(blob(m, 3, 17), edge).path(blob(m, 6, 14), c); for (const [x, y] of [[15, 17], [31, 13], [23, 30], [35, 34], [13, 35]]) p.oval(x, y, 2.6, 1.8, dot) })
const rock = (m, top, rim, face, deep, extra) => box((p) => {
  full(p, top); if ((m * 7) % 3 === 0) p.path('M12 18l8-5l9 4M22 34l10-3', null, mix(top, deep, 0.35), 2.6)
  if (!(m & 4)) { p.rect(-1, 25, 50, 23.7, 0, [face, deep]).path('M9 31v9M20 28v8M32 33v10M42 29v7', null, dark(deep, 0.25), 2.4).rect(-1, 24, 50, 3.4, 0, rim) } if (!(m & 1)) p.rect(-1, -1, 50, 5, 0, rim)
  if (!(m & 8)) p.rect(-1, -1, 4, 50, 0, lite(top, 0.18)); if (!(m & 2)) p.rect(44.7, -1, 4, 50, 0, deep); extra?.(p, m)
})
const shingles = (p, c, x0, x1, y0, y1) => { p.rect(x0, y0, x1 - x0, y1 - y0, 0, c); for (let y = y0, k = 0; y < y1 - 1; y += 12, k++) for (let x = x0 - (k % 2 ? 8 : 0); x < x1; x += 16) { const a = Math.max(x, x0), b = Math.min(x + 16, x1); if (b - a > 3) p.path(`M${a} ${y}H${b}V${Math.min(y + 6, y1)}Q${(a + b) / 2} ${Math.min(y + 14, y1)} ${a} ${Math.min(y + 6, y1)}Z`, k % 2 ? lite(c, 0.16) : lite(c, 0.07), dark(c, 0.22), 1.5) } }
const plaster = (p, x0, x1) => { p.rect(x0, 0, x1 - x0, 46, 0, ['#FFF6E4', '#F3DDBB']).rect(x0, 40, x1 - x0, 6, 0, '#C9A87A') }
const eave = (p, c, x0, x1) => p.rect(x0, -1, x1 - x0, 9, 0, dark(c, 0.28)).rect(x0, 8, x1 - x0, 4, 0, 'rgba(60,30,20,0.22)')
const house = (m, c) => box((p) => { turf(p); const x0 = m & 8 ? -1 : 2, x1 = m & 2 ? 49 : 46; if (m & 4) { const y0 = m & 1 ? -1 : 4; shingles(p, c, x0, x1, y0, 49); if (!(m & 1)) p.rect(x0 - 1, 0, x1 - x0 + 2, 8, 3, lite(c, 0.4), dark(c, 0.4), 2); if (!(m & 8)) p.rect(x0 - 1, y0, 4, 49 - y0, 0, lite(c, 0.3)); if (!(m & 2)) p.rect(x1 - 3, y0, 4, 49 - y0, 0, dark(c, 0.25)) } else { p.rect(x0, 44, x1 - x0, 5, 0, 'rgba(30,60,30,0.25)'); plaster(p, x0, x1); p.rect(13, 17, 22, 17, 3, ['#8FDBFF', '#4F9FE0'], '#8A5A34', 3).line(24, 18, 24, 33, '#8A5A34', 2.4).rect(11, 34, 26, 5, 2, '#D9705E'); eave(p, c, x0 - 1, x1 + 1) } })
const door = (c) => box((p) => { turf(p); plaster(p, -1, 49); p.path('M12 46V22Q12 12 24 12Q36 12 36 22V46Z', ['#C58A52', '#8E5A2E'], I, 2.6).line(24, 14, 24, 45, '#6E4320', 2).circ(31, 31, 2.6, C.gold, I, 1.6); eave(p, c, -1, 49) })
const trees = [0, 1, 2, 3].map((v) => box((p) => { turf(p, v % 2); const c = ['#3DB765', '#33A95C', '#55C169', '#2F9F63'][v], s = [21, 19, 20, 22][v]; p.oval(25, 42, 16, 4.5, 'rgba(20,60,40,0.28)').rect(20, 27, 9, 16, 3, ['#A8744A', '#7C4F2C'], '#5E3A1E', 1.8); p.circ(24, 14, s, dark(c, 0.3)).circ(24, 12.500, s - 1.5, [lite(c, 0.22), c, 'r']).circ(15, 19, 9, lite(c, 0.06)).circ(33, 18, 9, dark(c, 0.06)).oval(17, 4, 6, 4, 'rgba(255,255,255,0.32)'); if (v === 2) for (const [x, y] of [[14, 14], [30, 8], [33, 21], [21, 23]]) p.circ(x, y, 3, C.red, dark(C.red, 0.35), 1) }))
const pines = [0, 1, 2, 3].map((v) => box((p) => { snow(p, v % 3); const k = [0, 3, -2, 1][v]; p.oval(24, 43, 13, 4, 'rgba(60,90,140,0.25)').rect(21, 35, 7, 9, 2, '#8A5A2C'); for (const [y, w] of [[34, 19], [20, 15], [7, 11]]) p.path(`M24 ${y - 19 - k}L${24 - w} ${y + 5}Q24 ${y + 10} ${24 + w} ${y + 5}Z`, ['#3FA988', '#1F7F6E'], '#17614F', 1.6).path(`M24 ${y - 19 - k}L${24 - w * 0.62} ${y - 4}Q${24 - 4} ${y - 1} 24 ${y - 5}Q${24 + 5} ${y - 1} ${24 + w * 0.62} ${y - 4}Z`, '#FFFFFF') }))
const lump = (land, a, b) => box((p) => { land(p); p.oval(25, 41, 18, 4.5, 'rgba(20,30,60,0.25)').path('M6 38Q3 21 15 13Q30 5 40 17Q46 28 42 39Q24 45 6 38Z', [a, b], dark(b, 0.35), 2.4).path('M14 21q6-6 14-5', null, lite(a, 0.5), 3) })
const crystal = box((p) => { cavern(p); p.oval(24, 42, 17, 4.5, 'rgba(120,230,255,0.35)'); for (const [x, h, w, c] of [[14, 24, 6, C.pink], [35, 26, 6, C.mint], [24, 38, 8, C.sky]]) p.poly([[x - w, 41], [x - w, 44 - h], [x, 38 - h], [x + w, 44 - h], [x + w, 41]], [lite(c, 0.6), c], dark(c, 0.45), 2).poly([[x, 38 - h], [x + w, 44 - h], [x + 1, 46 - h]], 'rgba(255,255,255,0.6)') })
const plankway = box((p) => { full(p, '#56B6F5'); p.rect(-1, 3, 50, 42, 0, 'rgba(20,70,140,0.3)'); for (let i = 0; i < 4; i++) p.rect(i * 12 + 0.6, 5, 10.8, 36, 2, ['#E0A968', '#BC8245'], '#7C4F2C', 1.6); p.rect(-1, 2, 50, 5, 0, '#8A5A2C').rect(-1, 38, 50, 5, 0, '#8A5A2C') })
const fence = box((p) => { turf(p); p.rect(-1, 18, 50, 6, 0, '#E3C79C').rect(-1, 30, 50, 6, 0, '#E3C79C'); for (const x of [8, 24, 40]) p.rect(x - 4, 10, 8, 31, 3, ['#FBEBD2', '#D3B283'], '#8A5A2C', 2) })
const pillar = (land, c) => box((p) => { land(p); p.oval(25, 43, 17, 4.5, 'rgba(10,5,40,0.35)').rect(9, 32, 30, 11, 4, [lite(c, 0.3), dark(c, 0.15)], I, 2.4).rect(13, -6, 22, 40, 4, [lite(c, 0.35), c, 'x'], I, 2.4).path('M19 0V28M25 0V28', null, dark(c, 0.15), 2).rect(8, -12, 32, 10, 4, [lite(c, 0.45), c], I, 2.4) })
const carpet = box((p) => { marble(p); p.rect(4, -1, 40, 50, 0, ['#D9487E', '#C93A72']).rect(4, -1, 4, 50, 0, C.gold).rect(40, -1, 4, 50, 0, C.gold) })
/* things that stand on a floor: g grass, f cave floor, s snow, h hall */
const sign = (p) => p.oval(24, 43, 12, 3.500, 'rgba(20,30,40,0.25)').rect(21, 25, 6, 18, 2, '#8A5A2C', '#5E3A1E', 1.6).rect(5, 6, 38, 23, 5, ['#E2AE6D', '#B97F41'], '#6E4320', 2.6).path('M12 14h24M12 21h16', null, '#6E4320', 3)
const chest = (open) => (p) => { p.oval(24, 43, 18, 4, 'rgba(20,20,40,0.28)'); if (open) p.path('M6 16Q6 4 24 4Q42 4 42 16L39 21H9Z', ['#F6C678', '#C98638'], I, 2.6).rect(6, 22, 36, 20, 4, ['#D99B4E', '#A86B2A'], I, 2.6).rect(10, 18, 28, 7, 2, C.night); else p.rect(6, 20, 36, 22, 4, ['#D99B4E', '#A86B2A'], I, 2.6).path('M6 22Q6 7 24 7Q42 7 42 22Z', ['#F6C678', '#C98638'], I, 2.6).rect(19, 18, 10, 11, 3, C.gold, I, 2.2).circ(24, 23, 2, I) }
const beacon = (on) => (p) => { if (on) p.circ(24, 12, 30, ['rgba(255,220,110,0.75)', 'rgba(255,200,80,0)', 'glow']); p.oval(24, 43, 15, 4, 'rgba(20,30,40,0.28)').path('M13 42L17 24H31L35 42Z', ['#B1AECD', '#77749C'], I, 2.6).path('M10 16H38L34 27H14Z', ['#D5D2EA', '#8C89B0'], I, 2.6); if (on) p.path('M24 -14Q38 2 33 12Q31 18 24 18Q17 18 15 12Q12 3 19 -2Q20 4 23 4Q26 -4 24 -14Z', ['#FFD34D', '#FF7A3D'], '#B8431C', 2).path('M24 2Q30 8 28 14Q24 17 20 14Q18 8 24 2Z', '#FFF6C8'); else p.oval(24, 16, 12, 3, '#4B476B').path('M17 15l5-3l4 3l5-2', null, '#7D6A5A', 3) }
const nest = (open) => (p) => { p.oval(24, 28, 21, 17, '#2A1B4E'); if (open) p.oval(24, 27, 19, 15, ['#FF6AC6', '#5B2FC0', 'r']).path('M24 27Q32 20 36 28Q34 38 22 37Q10 34 12 24Q17 14 30 17', null, '#FFD6F2', 3).oval(24, 27, 4.500, 3.5, '#2A1B4E'); else p.oval(24, 27, 19, 15, ['#B7A6D8', '#8F7BB8']).path('M12 25l9 3l4-6l10 4M20 37l3-9', null, '#5B4A8C', 2.6).path('M24 24Q22 14 28 9M27 14q6-4 9 0q-4 5-9 0', '#5BD07B', '#279A55', 2.6) }
const mouth = (p) => { full(p, '#8F8ABA'); p.rect(-1, 25, 50, 23.7, 0, ['#6F6A9C', '#544F80']).path('M5 49V22Q6 5 24 5Q42 5 43 22V49Z', [C.night, '#2B1D58'], '#3C3768', 4).path('M12 48V28M36 48V28', null, 'rgba(255,255,255,0.08)', 3) }
const stairs = (p) => { full(p, '#2B2150'); for (let i = 0; i < 4; i++) p.rect(3 + i * 3, 3 + i * 11, 42 - i * 6, 10, 2, [lite('#8B80C8', 0.3 - i * 0.06), '#6A5FA8'], I, 1.6) }
const gate = (open) => (p) => { p.rect(-1, -1, 50, 50, 0, '#8F8ABA').rect(-1, 25, 50, 23.7, 0, '#6F6A9C'); if (open) p.path('M3 49V8H45V49Z', '#7FD6FF').path('M3 49V8H45V49Z', ['rgba(255,255,255,0.75)', 'rgba(255,255,255,0.05)']); else { p.rect(2, 4, 44, 45, 3, ['#B9C8E8', '#7488B4'], I, 2.6); for (const x of [11, 24, 37]) p.line(x, 6, x, 47, '#54678A', 3); p.circ(24, 26, 9, [lite(C.gold, 0.4), C.gold], I, 2.6).circ(24, 26, 3.6, I) } }
const torch = (on) => (p) => { if (on) p.circ(24, 8, 28, ['rgba(130,225,255,0.8)', 'rgba(120,200,255,0)', 'glow']); p.oval(24, 43, 13, 4, 'rgba(60,90,140,0.3)').path('M15 42L19 18H29L33 42Z', ['#CFE8FF', '#7FA9DB'], I, 2.6).rect(12, 12, 24, 9, 4, ['#EAF6FF', '#9CC3EA'], I, 2.6); if (on) p.path('M24 -16Q36 -2 31 8Q29 13 24 13Q18 13 16 7Q14 0 20 -5Q21 1 24 -1Q26 -8 24 -16Z', ['#D9FBFF', C.sky], '#1F6FB0', 2) }
const plainTop = (p) => { void p }
const THING = { S: sign, C: chest(0), X: chest(1), Y: beacon(0), Z: beacon(1), N: nest(1), M: nest(0), P: null, V: plainTop, G: gate(0), Q: gate(1), L: torch(0), J: torch(1) }
const on = (k, ground) => box((p) => { if (k === 'P') return ground === 'g' || ground === 's' ? mouth(p) : stairs(p); BASE[ground](p); THING[k](p) })
const names = (letter, n, make) => Object.fromEntries(Array.from({ length: n }, (_, i) => [letter + i, make(i)]))
const waves = (ch, land, bank, c) => ({ ...names(ch, 16, (m) => water(m, land, bank, c)), ...Object.fromEntries(Array.from({ length: 16 }, (_, m) => [ch + m + 'b', water(m, land, bank, c, 1)])) })
export const landTiles = (k) => ({ // the costume names are the map letters
  ...names('.', 4, (v) => box((p) => turf(p, v))), ...names('T', 4, (v) => trees[v]), ...names('-', 4, (v) => box((p) => cavern(p, v))),
  ...waves('~', turf, '#EFD79B', '#56B6F5'), ...waves('$', cavern, '#8E86C4', '#3F8FD6'), ...names(':', 16, (m) => road(m, turf, '#D2AE6E', '#F2DCA9', '#D9BA80')),
  ...names('#', 16, (m) => rock(m, '#9B95C6', '#BDB8E0', '#7B75A8', '#57527F')), ...names('H', 16, (m) => house(m, '#E8625E')), ...names('U', 16, (m) => house(m, '#5C8DF0')),
  D: door('#E8625E'), '%': door('#5C8DF0'), '=': plankway, F: fence, O: lump(turf, '#CFCBE2', '#8C88AC'), '*': crystal,
  ...Object.fromEntries('SCXYZNMPVG'.split('').map((t) => [t + 'g', on(t, 'g')])), Qg: on('Q', 'g'), ...Object.fromEntries('SCXYZNMPV'.split('').map((t) => [t + 'f', on(t, 'f')])),
  ...(k < 5 ? {} : { ...names('_', 4, (v) => box((p) => snow(p, v))), ...names('A', 4, (v) => pines[v]), ...names('I', 16, (m) => box((p) => { snow(p); p.path(blob(m, 2.5, 17), '#BFDDF6').path(blob(m, 6, 14), ['#BDEBFF', '#97D6F8']).path('M12 26L24 12M26 38L38 22', null, 'rgba(255,255,255,0.9)', 3.4) })), ...names(';', 16, (m) => road(m, snow, '#A9BBD9', '#CBD8EE', '#A5B6D6')), ...names('B', 16, (m) => rock(m, '#F6FBFF', '#FFFFFF', '#A9C1EA', '#6E88BE')), ...names('W', 16, (m) => rock(m, '#5A4C98', '#FFC83D', '#7C6BC4', '#43367B', (p, q) => { if (!(q & 4)) p.path('M-1 37H49M12 28v9M34 28v9M24 37v11', null, '#43367B', 2) })), '+': box(marble), '^': carpet, R: pillar(marble, '#8F7BC4'), E: lump(snow, '#E9F3FF', '#9FB6DC'), K: pillar(snow, '#9FB6DC'),
    ...Object.fromEntries('SCXYZNMPVGQLJ'.split('').map((t) => [t + 's', on(t, 's')])), Ph: on('P', 'h'), Vh: on('V', 'h') }),
})

/* ---- People, foes, letters, signs of the game ---- */
const folk = (c, hat, blink) => pic(64, 74, (p) => {
  p.oval(32, 68, 17, 4.500, 'rgba(20,10,50,0.28)').rect(19, 58, 11, 9, 4, dark(c, 0.35), I, 2.4).rect(34, 58, 11, 9, 4, dark(c, 0.35), I, 2.4)
  p.line(17, 46, 14, 54, c, 7).line(47, 46, 50, 54, c, 7).rect(18, 40, 28, 22, 9, ['#FFFFFF', lite(c, 0.62)], I, 2.6).rect(11, 15, 42, 30, 14, [lite(c, 0.34), c], I, 2.8).rect(17, 23, 30, 16, 8, C.night, I, 1.6)
  if (blink) p.path('M23 31h6M35 31h6', null, '#7CF5FF', 2.8); else p.oval(26, 31, 2.8, 4.2, '#7CF5FF').oval(38, 31, 2.8, 4.2, '#7CF5FF')
  hat(p)
}, 32, 60)
const HATS = {
  nova: [C.gold, (p) => p.poly([[19, 17], [17, 3], [26, 10], [32, 0], [38, 10], [47, 3], [45, 17]], [lite(C.gold, 0.4), C.gold], I, 2.4).circ(32, 11, 2.6, C.pink)],
  moss: ['#4CBF6A', (p) => p.oval(32, 17, 25, 6, ['#F6DA94', '#D9A94E'], I, 2.4).path('M20 16Q21 3 32 3Q43 3 44 16Z', ['#F9E3AA', '#E0B45C'], I, 2.4).rect(20, 12, 24, 4, 1, C.red)],
  rivet: [C.orange, (p) => p.rect(15, 13, 34, 8, 4, C.slate, I, 2.4).circ(25, 17, 6, ['#CFF3FF', C.sky], I, 2.4).circ(39, 17, 6, ['#CFF3FF', C.sky], I, 2.4)],
  penny: [C.sky, (p) => p.path('M14 17Q14 4 32 4Q50 4 50 17Z', [lite(C.pink, 0.3), C.pink], I, 2.4).rect(30, 14, 28, 5, 2.5, dark(C.pink, 0.2), I, 2.2).circ(32, 4, 3, '#fff', I, 1.8)],
  basil: ['#C9B8F5', (p) => p.path('M20 17V9Q12 7 17 1Q22 -3 27 1Q32 -4 37 1Q43 -3 47 1Q52 7 44 9V17Z', ['#FFFFFF', '#E4DEF7'], I, 2.4)],
  dot: [C.pink, (p) => p.path('M32 15Q20 4 18 12Q20 18 32 15Q44 4 46 12Q44 18 32 15Z', [lite(C.violet, 0.3), C.violet], I, 2.4).circ(32, 14, 3, C.gold, I, 1.8)],
  frost: ['#8FC9F2', (p) => p.path('M9 30Q7 5 32 4Q57 5 55 30L49 26Q47 14 32 14Q17 14 15 26Z', ['#FFFFFF', '#CFE2F7'], I, 2.6)],
}
const run = (c, ...a) => frame(c, ...a)
const under = (y, r) => (p, m) => p.oval(m + 28, m + y, r, 4, 'rgba(20,10,50,0.25)')
const LETTERS = [...'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.,!?:;-+/()\'"%=<>×&']
const SIZE = 21
export const letterWide = LETTERS.map((c) => Math.round(G[c][0] * SIZE) / 100)
const icon = (make) => pic(36, 36, make)
const flame = (p, a, b, o) => p.path('M18 2Q32 14 28 25Q26 33 18 33Q10 33 8 25Q5 16 12 9Q13 15 17 15Q20 8 18 2Z', [a, b], o, 2.4)
const logo = pic(420, 154, (p) => { p.oval(210, 90, 200, 56, ['rgba(120,80,255,0.55)', 'rgba(120,80,255,0)', 'glow']); p.text('Realm of', 210, 36, 46, '#FFFFFF', { stroke: '#3B1F8F', sw: 5 }).text('Pixel', 210, 126, 108, ['#FFE98A', '#FF9F3D'], { stroke: '#3B1F8F', sw: 7, space: 3 }); for (const [x, y, r] of [[56, 96, 13], [366, 86, 15], [336, 40, 8], [84, 44, 8]]) p.poly(star(x, y, r, 0.36, 4), '#FFFFFF') })
const card = (w, h, make) => pic(w, h, (p) => { p.rect(2, 6, w - 4, h - 8, 18, 'rgba(10,4,30,0.45)').rect(2, 2, w - 4, h - 8, 18, ['#3B2D78', '#22184C'], '#A493FF', 3).rect(12, 7, w - 24, 4, 2, 'rgba(255,255,255,0.14)'); make?.(p) })
const heartGem = (c) => pic(40, 38, (p) => p.path(heart(20, 19, 16), [lite(c, 0.45), c], I, 2.8).path('M10 14L20 20L30 13M20 20V33', null, 'rgba(255,255,255,0.6)', 2).oval(12, 12, 3.4, 2.4, 'rgba(255,255,255,0.85)'))
const veil = (a, b) => pic(500, 380, (p) => p.rect(0, 0, 500, 380, 0, [a, b]))
export const pictures = (k) => ({
  Land: { costumes: landTiles(k) },
  Folk: { costumes: Object.fromEntries(Object.entries(HATS).flatMap(([n, [c, h]]) => [[n + '-1', frame(folk(c, h), 0.8)], [n + '-2', frame(folk(c, h, 1), 0.8)]])) },
  Foe: { costumes: { 'slime-1': frame(cast.Slime.costumes['slime-a'], 0.8), 'slime-2': frame(cast.Slime.costumes['slime-b'], 0.8), 'drone-1': frame(cast.Drone.costumes['drone-a'], 0.7, 30, under(46, 14)), 'drone-2': frame(cast.Drone.costumes['drone-b'], 0.7, 30, under(46, 14)), 'tank-1': frame(cast.Critter.costumes['tank-1'], 1.25), 'tank-2': frame(cast.Critter.costumes['tank-2'], 1.25), coin: frame(things['Gold Coin'].costumes['coin-1'], 0.8), heart: frame(things.Life.costumes.full, 0.85) } },
  Letter: { costumes: Object.fromEntries(LETTERS.map((c, i) => [c, pic(Math.max(6, letterWide[i]) + 4, 32, (p) => p.text(c, 2, 23, SIZE, '#FFFFFF', { align: 'start', stroke: '#1E1440', sw: 1.7 }), 2, 23)])) },
  Digit: { costumes: Object.fromEntries([...'0123456789:.-'].map((c) => [c, pic(20, 28, (p) => p.text(c, 10, 21, 25, '#FFFFFF', { stroke: '#1E1440', sw: 2 }))])) },
  Golem: { costumes: Object.fromEntries(['calm', 'angry', 'slam', 'hurt'].map((n) => [n, frame(cast.Golem.costumes['golem-' + n], 0.9, 60)])) },
  Danger: { costumes: { ring: pic(400, 400, (p) => { p.circ(200, 200, 128, 'rgba(251,77,94,0.22)', 'rgba(251,77,94,0.9)', 5).circ(200, 200, 96, undefined, 'rgba(251,77,94,0.5)', 3) }), mark: pic(140, 140, (p) => p.oval(70, 70, 34, 22, 'rgba(30,10,60,0.45)', '#FB4D5E', 3)), rock: pic(140, 140, (p) => p.path('M40 84Q34 62 52 50Q74 36 94 54Q110 70 102 88Q70 100 40 84Z', ['#C0BDD6', '#7E799F'], I, 3).path('M56 62q8-7 18-5', null, '#ECEAF7', 4)) } },
  Credits: { costumes: Object.fromEntries([['Realm of Pixel', 'A game in five parts'], ['Story, maps, code', 'written by you'], ['Pictures', 'GradeNext Scratch Academy'], ['Thank you', 'for playing!']].map(([a, c], i) => ['page-' + (i + 1), pic(420, 90, (p) => p.rect(2, 2, 416, 86, 20, 'rgba(20,10,54,0.78)', '#A493FF', 2.5).text(a, 210, 42, 32, '#FFE27A').text(c, 210, 72, 22, '#FFFFFF'))])) },
  'Small Map': { costumes: Object.fromEntries(Object.entries(world(k).maps).map(([n, rows]) => [n, pic(rows[0].length * 2 + 8, rows.length * 2 + 8, (p) => { p.rect(1, 1, rows[0].length * 2 + 6, rows.length * 2 + 6, 6, '#1E1440', '#A493FF', 2); const col = { '.': '#78D174', ',': '#78D174', V: '#78D174', T: '#2F9F63', '~': '#56B6F5', $: '#3F8FD6', '=': '#BC8245', ':': '#F2DCA9', '-': '#5D5390', '#': '#8F89BC', H: '#E8625E', U: '#5C8DF0', _: '#EAF5FF', A: '#2F8F7E', I: '#8FD3F7', ';': '#A5B6D6', B: '#B8C9E8', W: '#43367B', '+': '#6C5CB0', '^': '#D9487E', Y: C.orange, N: C.pink, C: C.gold, P: C.night, G: '#54678A' }, runs = {}; rows.forEach((l, y) => { for (let x = 0; x < l.length;) { let e = x; const c = col[l[x]] ?? '#A89FC8'; while (e < l.length && (col[l[e]] ?? '#A89FC8') === c) e++; (runs[c] ??= []).push(`M${x * 2 + 4} ${y * 2 + 4}h${(e - x) * 2}v2h${(x - e) * 2}z`); x = e } }); for (const [c, d] of Object.entries(runs)) p.path(d.join(''), c) }, 4, 4)])) },
  Button: { costumes: Object.fromEntries([['play', 'Play', C.mint], ['load', 'Load', C.violet], ['options', 'Options', C.sky], ['test', 'Test', C.orange]].map(([n, t, c]) => [n, pic(108, 44, (p) => p.rect(2, 5, 104, 37, 18, dark(c, 0.45)).rect(2, 2, 104, 36, 18, [lite(c, 0.28), c], I, 2.6).rect(12, 6, 84, 5, 2.5, 'rgba(255,255,255,0.35)').text(t, 54, 28, 25, '#FFFFFF', { stroke: dark(c, 0.5), sw: 1.2 }))])) },
  Spot: { costumes: { spot: pic(12, 12, (p) => p.circ(6, 6, 4, C.pink, '#FFFFFF', 2)) } },
  Item: { costumes: { flask: icon((p) => { const q = things.Flask.costumes.red; p.defs += q.defs; p.raw(`<g transform="translate(4 0) scale(0.84)">${q.body}</g>`) }), boots: icon((p) => p.path('M7 5h9v14l9 4q5 2 4 8H7Z', [lite(C.mint, 0.3), C.mint], I, 2.6).rect(6, 28, 24, 4, 2, I)), chick: icon((p) => p.oval(18, 20, 12, 11, [lite(C.gold, 0.4), '#FFB020'], I, 2.6).circ(22, 17, 2.4, I).path('M28 20l7 2l-7 3Z', C.orange, I, 2)), sun: icon((p) => p.poly(star(18, 18, 17, 0.7, 8), [C.gold, C.orange], '#9A5B00', 2).poly([[18, 8], [27, 18], [18, 28], [9, 18]], ['#FFFBE0', '#FFD95E'], '#9A5B00', 2)), heart: icon((p) => p.path(heart(18, 18, 15), [lite(C.pink, 0.4), C.pink], I, 2.6).path('M10 12L18 19L27 11M18 19V31', null, '#fff', 2)), nest: icon((p) => p.oval(18, 18, 15, 12, ['#8FE3A6', '#3DA864', 'r'], I, 2.6).path('M11 18l5 5l9-10', null, '#FFFFFF', 4)) } },
  Panel: { costumes: { options: card(300, k < 5 ? 210 : 246, (p) => { p.text('Options', 150, 40, 30, '#FFE27A'); ['Music', 'Sparks', 'Small map', 'Clock for fast runs'].slice(0, k < 5 ? 3 : 4).forEach((t, i) => p.circ(38, 76 + i * 40, 12, [C.red, C.pink, C.mint, C.sky][i]).text(String(i + 1), 38, 83 + i * 40, 20, '#fff').text(t, 60, 84 + i * 40, i < 3 ? 23 : 18, '#fff', { align: 'start' })); p.text('Space goes back', 150, k < 5 ? 194 : 230, 15, '#CFC2FF') }), bag: card(330, 84, (p) => { for (let i = 0; i < 6; i++) p.rect(16 + i * 50, 16, 46, 46, 10, 'rgba(255,255,255,0.10)') }), shop: card(420, 206, (p) => { p.text("Penny's Shop", 210, 40, 30, '#FFE27A'); [['1', 'Red flask', 'heals all', '#FB4D5E'], ['2', 'Big heart', 'one more heart', '#FF6AC6'], ['3', 'Fast boots', 'run faster', '#34D399']].forEach(([n, a, c, h], i) => { const x = 18 + i * 130; p.rect(x, 54, 124, 112, 14, 'rgba(255,255,255,0.10)', 'rgba(255,255,255,0.25)', 2).circ(x + 18, 72, 12, h).text(n, x + 18, 79, 20, '#fff').text(a, x + 62, 128, 20, '#fff').text(c, x + 62, 146, 14, '#CFC2FF') }); p.text('Space leaves the shop', 210, 188, 15, '#CFC2FF') }) } },
  Chick: { costumes: { 'chick-1': frame(cast.Chip.costumes['chip-a'], 0.55), 'chick-2': frame(cast.Chip.costumes['chip-b'], 0.55) } },
  Bubble: { costumes: { bubble: frame(pic(30, 30, (p) => p.circ(15, 15, 12.5, ['rgba(255,255,255,0.95)', 'rgba(110,215,255,0.65)', 'r'], '#2C7FE0', 2.2).oval(10.5, 10, 3.6, 2.6, '#FFFFFF')), 1, 20), orb: frame(pic(26, 26, (p) => p.circ(13, 13, 10.5, ['#FFFFFF', C.pink, 'r'], I, 2)), 1, 20) } },
  Icon: { costumes: { 'flame-off': icon((p) => flame(p, 'rgba(40,26,90,0.55)', 'rgba(40,26,90,0.55)', '#BDB0F0')), 'flame-on': icon((p) => flame(p, '#FFE27A', '#FF7A3D', '#8A2F12')), sun: icon((p) => { for (let a = 0; a < 8; a++) p.line(18 + 11 * Math.cos(a * 0.785), 18 + 11 * Math.sin(a * 0.785), 18 + 16 * Math.cos(a * 0.785), 18 + 16 * Math.sin(a * 0.785), '#FFB020', 4); p.circ(18, 18, 9, ['#FFF6CF', '#FFC83D', 'r'], '#9A5B00', 2) }), coin: icon((p) => p.oval(18, 18, 13, 13, ['#FFE27A', '#F5A81C'], '#9A5B00', 2.6).oval(18, 18, 8, 8, undefined, '#FFF3B8', 2.2)), 'nest-on': icon((p) => p.oval(18, 18, 15, 12, ['#FF8AD6', '#5B2FC0', 'r'], I, 2.6).oval(18, 18, 5, 3.6, I)), 'nest-off': icon((p) => p.oval(18, 18, 15, 12, ['#8FE3A6', '#3DA864', 'r'], I, 2.6).path('M11 18l5 5l9-10', null, '#FFFFFF', 4)), clock: icon((p) => p.circ(18, 18, 14, ['#FFFFFF', '#D8D0F5'], I, 2.8).path('M18 9V18L25 22', null, I, 3)) } },
  Dark: { costumes: Object.fromEntries([['lamp', 0.15, 0.3], ['bright', 0.24, 0.42]].map(([n, a, c]) => [n, pic(1000, 760, (p) => { p.defs += `<radialGradient id="dk${n}" gradientUnits="userSpaceOnUse" cx="500" cy="380" r="400"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.12"/><stop offset="${a}" stop-color="#1A1140" stop-opacity="0.1"/><stop offset="${c}" stop-color="#0D0828" stop-opacity="0.86"/><stop offset="1" stop-color="#0D0828" stop-opacity="0.95"/></radialGradient>`; p.rect(0, 0, 1000, 760, 0, `url(#dk${n})`) })])) },
  Logo: { costumes: { logo } }, Card: { costumes: { talk: card(452, 108), big: card(420, 290) } }, Strip: { costumes: { strip: pic(330, 36, (p) => p.rect(2, 2, 326, 32, 16, 'rgba(26,16,64,0.86)', 'rgba(164,147,255,0.9)', 2)) } },
  Face: { costumes: { pixel: frame(cast.Pixel.costumes['pixel-idle'], 0.86, 4), cheer: frame(cast.Pixel.costumes['pixel-cheer'], 0.86, 4), hurt: frame(cast.Pixel.costumes['pixel-hurt'], 0.86, 4), sign: pic(76, 76, (p) => { p.group('translate(4 6) scale(1.42)', () => sign(p)) }), ...Object.fromEntries(Object.entries(HATS).map(([n, [c, h]]) => [n, frame(folk(c, h), 1.12, 4)])) } }, Veil: { costumes: { dusk: veil('#5A3FC0', '#FF7A3D'), night: veil('#0D0838', '#2A1F6E'), danger: pic(500, 380, (p) => { p.defs += '<radialGradient id="dg" cx="0.5" cy="0.5" r="0.72"><stop offset="0.62" stop-color="#FB4D5E" stop-opacity="0"/><stop offset="1" stop-color="#FB4D5E" stop-opacity="0.75"/></radialGradient>'; p.rect(0, 0, 500, 380, 0, 'url(#dg)') }), black: veil('#120A2E', '#120A2E'), white: veil('#FFFFFF', '#FFFFFF') } },
})

/* ---- Maps. Small letters and numbers in the drafts are things; each becomes a tile letter and one line in the table of things ---- */
const VALE = `
################################################
#TTTTTTTTTTTTTT.~~~.TTT#gg#TTTTTTT##############
#TT....T....TTT.~~~.TT..::4.TTTT..u#############
#T..TT...TT...T.~~~.....::.....T..#####q########
#T.TTTT.TT.T....~~~..T..::..T....:####.:.#######
#T..T.k..T..b.T.~~~.....::......:::::::::...####
#T.TTT.T.TT..TT.~~~..T..::...T..:.3......T..####
#T...T.T....TTT.~~~.....::......:...T.......T.##
#TT.T....TT.T...~~~.TT..::..TT..:.....T.O.m....#
#T..T.TT..T...T.~~~.....::......:..............#
#T.TT..TT...TTT.~~~.HHH.::.UUU..:...~~~~~~~~...#
#T....T...T..T..~~~.HHH.::.UUU..:..~~~~~~~~~~..#
#TT.T...T....TT.~~~.HDH5::.U%UP.:..~~~.T..~~~..#
#T..TT.TT.TT....~~~..:..::N.:...:..~~~.s..~~~..#
#T.....T...2..:.~~~..::::::::...:..~~~....~~~..#
#TT.TT...T::::::===:::::a::::::::::====.d.~~~..#
#T....T.T.:.TT..~~~..:..::..:...:..~~~..T.~~~..#
#T.TT.....:..T..~~~..HHH::.HHH..:..~~~~~~~~~~..#
#TT..T.TT.::....~~~.RHHH::.HHHB.::..~~~~~~~~...#
#T.T...T...:..T.~~~..HDH::.HDH...:.............#
#T...T..T..:.T..~~~...:::::::....:...OO...OO...#
#T.T..T....::...~~~.FFFF::.......:..O..n...O...#
#TT..T..T...:...~~~.t..F::..T.T..::.O.....:.O..#
#T.O....O...::..~~~....M::........:...6.:::....#
#T..O.p......:::===::::::::::::::::::::::.O.O..#
#TO......O...:..~~~..F..:..T..T.TT..O...O......#
#T..OO..O....:..~~~.FFFF:.T.TT.T..T..O.c..O.O..#
#T.O...o.......T~~~...T.:..TT.r.T.TT.O...O....O#
#TT...r..O..T..~~~~.T...:7.....T.T.........O...#
#TTT.O...T.T.T.~~~~T..T.k.T.TT.TT.TT.O.TT....TT#
#TTTTTTTTTTTTT~~~~TTTTTTTTTTTTTTTTTTTTTTTTTTTTT#
################################################`
const CAVE = `
################################
#####........######...##########
####..*....*..####..r..#####..##
###...........#####...#####...##
##..#..e..#...######.######.n.##
##..##...##..#######.#####....##
#*...........######...####..*.##
##..####..#######.....#####..###
##...###..######..*...######.###
###..####...###...s...######.###
####..####..##..~~~~...####...##
#####..###.....~~~~~~~..##....##
###.........~~~~~~~~~~~......*##
##..*..~~~~~~~~~~~.~~~~~.....###
##.....===========..====..######
##..*..~~~~~~~~~~~*~~~~~..######
###....~~~~~..~~~~~~~~~...######
####.....~~......~~~...*..######
#####.........##.....##..#######
#####o..*...####.8...###.k######
######.....######.q.############
################################`
const SNOW = `
BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB
BAAAAAAAABBBBBBBBBBBBBggBBBBBBBBBBBBAAAAAAAAAAAB
BA.....AAABBBBBBBB..K.;;.K..BBBBBAAA.......AAAAB
BA.l....AAABBBBB......;;......BBBAA....l....AAAB
BA.......AAABBB...b...;;.......BBA..........AAAB
BAA..n....AAAA........;;........AA....E......AAB
BAAA......AAA..A......;;....A.........E..o...AAB
BAAAA....AAA.......A..;;..A......A..........AAAB
BAAAAA..;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;....AAAAB
BAAAA...;......A......;;....A.........;..AAAAAAB
BAAA....;..IIIIII.....;;.....IIIIIII..;...AAAAAB
BAA.....;.IIIIIIIII...;;...IIIIIIIIII.;....AAAAB
BA......;IIIIIIIIIII..;;..IIIIIIIIIIIII.....AAAB
BA..E...IIIIIIcIIIIII.;;.IIIIIIIIIIIIIII.....AAB
BA......IIIIIIIIIIIII.;;.IIIIIIIIIIIIIIII....AAB
BA.......IIIIIIIIIII..;;..IIIIIIIhIIIIIII....AAB
BAA.......IIIIIIIII...;;...IIIIIIIIIIIII....AAAB
BAAA.......IIIIII..A..;;.....IIIIIIIII.....AAAAB
BAAAA...........A.....;;..A..............AAAAAAB
BAAAAAA......A........;;......A...A.....AAAAAAAB
BAAAAAAAA......E......;;.............E..AAAAAAAB
BAAAAAAAAA............;;..A....l..........AAAAAB
BAAAAAAAAAAA...A...f..;;.........E......AAAAAAAB
BAAAAAAAAAAAAA........;;..A........A..AAAAAAAAAB
BAAAAAAAAAAAAAAAA..s..;;......AAAAAAAAAAAAAAAAAB
BAAAAAAAAAAAAAAAAAAA..;;..AAAAAAAAAAAAAAAAAAAAAB
BBBBBBBBBBBBBBBBBBBBBBvvBBBBBBBBBBBBBBBBBBBBBBBB
BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB`
const HALL = `
WWWWWWWWWWWWWWWW
W......^^......W
W..R...^^...R..W
W......^^......W
W......^^......W
W..R...^^...R..W
W......^^......W
W......^^......W
W..R...^^...R..W
W......^^......W
W......xx......W
WWWWWWWWWWWWWWWW`
/* a thing: letter in the draft -> [tile letter, text, number, first part it is in] */
const THINGS = {
  vale: {
    5: ['S', 'Pixelton plaza. Woods: west. Lake: east. Echo Cave: north east.', 0, 1], 2: ['S', 'Whisper Woods. The old beacon stands deep between the trees.', 0, 1], 3: ['S', 'Echo Cave. It is dark in there. The crystals show the way.', 0, 1], 4: ['S', 'North Gate. Shut for a hundred years. Only the sun stone opens it.', 0, 1], 6: ['S', 'Old quarry. Stones everywhere, and one forgotten beacon.', 0, 1], 7: ['S', 'South meadow. The ponds are west, the quarry is east.', 0, 1],
    a: ['Y', 'plaza', 0, 1], b: ['Y', 'woods', 0, 1], c: ['Y', 'quarry', 0, 1], d: ['Y', 'island', 0, 1], p: ['Y', 'ponds', 0, 1], q: ['P', 'cave', 'q', 1], g: ['G', 'gate', 0, 1],
    m: ['N', 'slime', 6, 2], o: ['N', 'drone', 7, 2], n: ['N', 'tank', 9, 2],
    r: ['C', 'coins', 12, 3], u: ['C', 'coins', 25, 3], t: ['C', 'flask', 2, 3], s: ['C', 'heart', 1, 3], k: ['K', 'chick', 0, 3],
    N: ['V', 'nova', 1, 3], M: ['V', 'moss', 2, 3], R: ['V', 'rivet', 3, 3], P: ['V', 'penny', 4, 3], B: ['V', 'basil', 5, 3],
  },
  snow: { s: ['S', 'Three torches open the temple. The ice is slippery, so brake early!', 0, 5], b: ['Y', 'temple', 0, 5], v: ['P', 'vale', 'g', 5], g: ['G', 'temple gate', 0, 5], l: ['L', 'torch', 0, 5], n: ['N', 'drone', 7, 5], o: ['N', 'tank', 9, 5], c: ['C', 'coins', 30, 5], h: ['C', 'heart', 1, 5], f: ['V', 'frost', 6, 5] },
  hall: {},
  cave: { 8: ['S', 'The long bridge leads to the west halls. Something hums there.', 0, 1], e: ['Y', 'cave', 0, 1], q: ['P', 'vale', 'q', 1], n: ['N', 'slime', 8, 2], o: ['N', 'drone', 7, 2], r: ['C', 'sun', 1, 3], s: ['C', 'heart', 1, 3], k: ['K', 'chick', 0, 3] },
}
const PLAIN = { vale: '.', cave: '-', snow: '_', hall: '+' }, GROUND = { vale: 'g', cave: 'f', snow: 's', hall: 'h' }
export const world = (k) => { // everything the project needs to know about the maps, as lists
  const drafts = { vale: VALE, cave: CAVE, ...(k > 4 ? { snow: SNOW, hall: HALL } : {}) }, rows = [], list = { thing: [], 'thing cell': [], 'thing kind': [], 'thing text': [], 'thing more': [] }, raw = Object.fromEntries(Object.entries(drafts).map(([n, t]) => [n, t.trim().split('\n')])), maps = {}
  const cellOf = (land, ch, dy = 0) => { const y = raw[land].findIndex((l) => l.includes(ch)); return (y + dy) * raw[land][0].length + raw[land][y].indexOf(ch) + 1 }
  for (const [land, lines] of Object.entries(raw)) {
    const w = lines[0].length, found = [], out = lines.map((l, y) => [...l].map((ch, x) => { const t = THINGS[land][ch]; if (!t) return ch === '.' ? PLAIN[land] : ch === '~' && land === 'cave' ? '$' : ch === 'x' ? '^' : ch; if (t[3] > k) return PLAIN[land]; found.push([y * w + x + 1, ...t]); return t[0] === 'K' ? PLAIN[land] : t[0] }).join(''))
    lines.forEach((l, y) => { if (l.length !== w) throw new Error(`${land} row ${y + 1}: ${l.length} letters, needs ${w}`) })
    found.sort((a, b) => 'SYPGNCVKL'.indexOf(a[1]) - 'SYPGNCVKL'.indexOf(b[1]) || a[0] - b[0])
    for (const [cell, kind, text, more] of found) { list.thing.push(land + cell); list['thing cell'].push(cell); list['thing kind'].push(kind); list['thing text'].push(kind === 'K' ? 'chick' + (list['thing kind'].filter((q) => q === 'K').length) : text); list['thing more'].push(kind === 'G' ? (k < 5 ? 0 : land === 'vale' ? cellOf('snow', 'v', -1) : cellOf('hall', 'x')) : kind === 'P' ? cellOf(text, more, text === 'cave' || text === 'hall' ? -1 : 1) : more) }
    rows.push('>' + land, '', ...out, ''); maps[land] = out
  }
  return { rows, ...list, maps, raw }
}
export const JOINS = [['~', '~='], ['$', '$='], [':', ':=DGPQ%'], ['#', '#PGQ'], ['H', 'HD'], ['U', 'U%'], ['I', 'I'], [';', ';PGQ='], ['B', 'BPGQ'], ['W', 'WP']]
const VARIED = '.T-_A', KINDS = 'SCXYZNMPVGQLJ', MIX = '000112213'
export const lookOf = (rows, x, y, land) => { // the same rule as the block "add tile"
  const ch = rows[y][x], j = JOINS.find((q) => q[0] === ch), w = rows[0].length, mate = (a, b) => (rows[b]?.[a] === undefined || j[1].includes(rows[b][a]) ? 1 : 0)
  if (j) return ch + (mate(x, y - 1) + 2 * mate(x + 1, y) + 4 * mate(x, y + 1) + 8 * mate(x - 1, y))
  if (VARIED.includes(ch)) return ch + MIX[(((Math.floor(parseFloat(Math.sin(((y * w + x + 1) * 77 * Math.PI) / 180).toFixed(10)) * 1000) % 9) + 9) % 9)]
  return KINDS.includes(ch) ? ch + GROUND[land] : ch
}
export const paint = (rows, land, k, x0, y0, W, H, lit = []) => pic(W, H, (p) => { const t = landTiles(k); for (let y = Math.floor(y0 / 48); y * 48 < y0 + H; y++) for (let x = Math.floor(x0 / 48); x * 48 < x0 + W; x++) if (rows[y]?.[x]) { let n = lookOf(rows, x, y, land); if (n[0] === 'Y' && lit.includes(y * rows[0].length + x + 1)) n = 'Z' + n[1]; const q = t[n]; if (!q) throw new Error('no tile ' + n); p.defs += q.defs; p.raw(`<g transform="translate(${x * 48 - x0 - 32} ${y * 48 - y0 - 32})">${q.body}</g>`) } })

/* ---- The game. b(from, text, else) gives a piece of code only from that part on ---- */
const HOME = { x: 1224, y: 800 } // where the hero wakes up on the plaza
const WALK_ON = '.,:=-_;I+^PQ'
export function realm(k) {
  const b = (from, text, other = '') => (k >= from ? text : other), upto = (last, text) => (k <= last ? text : ''), W = world(k)
  const vars = { tick: 0, mode: 'walk', land: 'vale', ground: 'g', wide: 48, high: 32, 'hero x': HOME.x, 'hero y': HOME.y, 'face x': 0, 'face y': 1, 'go x': 0, 'go y': 0, speed: 5, pace: 5, 'cam x': HOME.x, 'cam y': HOME.y, 'first cell': 1, left: 0, top: 0, free: 1, cell: 0, letter: '', walkable: WALK_ON, found: 0, kind: '', held: 0, typed: 1, page: '', news: '', after: 'walk', speaker: 'pixel', 'note left': 0, wave: '', 'beacons lit': 0, i: 0, n: 0, line: 0, col: 0, mask: 0, friends: '' }
  const lists = { rows: W.rows, thing: W.thing, 'thing cell': W['thing cell'], 'thing kind': W['thing kind'], 'thing text': W['thing text'], 'thing more': W['thing more'], 'thing done': [], before: ['Y', 'N', 'C', 'G', 'L'], after: ['Z', 'M', 'X', 'Q', 'J'], lands: ['vale', 'cave', 'snow', 'hall'].slice(0, k < 5 ? 2 : 4), grounds: ['g', 'f', 's', 'h'].slice(0, k < 5 ? 2 : 4), joins: JOINS.map((j) => j[0]), mates: JOINS.map((j) => j[1]), map: [], look: [], pages: [], 'letter wide': letterWide }
  Object.assign(vars, { 'sun left': 100, 'best time': 999, 'run time': 0 })
  if (k > 4) {
    Object.assign(vars, { torches: 0, 'soup left': 0, reach: 12, 'demo goal': 0, 'demo step': 0, idle: 0, ending: 0, grip: 1, under: '', 'slide x': 0, 'slide y': 0, 'boss life': 0, phase: 1, 'boss x': 384, 'boss y': 200, 'boss act': 'sleep', 'clock text': '' })
    Object.assign(lists, { endings: [0, 0, 0], 'empty or gold': ['empty', 'gold'], 'golem looks': ['angry', 'hurt'], warnings: ['', 'Now stones fall! Watch the marks.', 'Now it charges! Step aside.'], attacks: ['slam', 'stones', 'charge'], 'ending texts': ['You put the three pieces together: a whole heart! The Golem looks at its hands and smiles.', 'Now it carries children through the snow. Ending 1 of 3: A friend of stone.', 'The Golem sleeps. All of Greenvale comes to the plaza, and Basil cooks for everybody.', 'They will tell this story for years. Ending 2 of 3: The hero of Greenvale.', 'The Golem sleeps and the land is safe. But nobody knows who did it.', 'Talk to more people next time! Ending 3 of 3: The quiet stranger.'] })
  }
  if (k > 3) {
    Object.assign(vars, { night: 0, beat: 1, tone: '', code: '', 'spark x': 0, 'spark y': 0, 'sparks now': 0, passed: 0 })
    Object.assign(lists, { settings: k < 5 ? [1, 1, 1] : [1, 1, 1, 0], 'first words': [k < 5 ? 'The people of Greenvale need help. Talk to them with space. Who hops has news for you!' : 'Far in the north the old Golem rages. The people of Greenvale need you. Who hops has news!'], tunes: ['e-g-a-g-e-d-c---d-e-g-e-d-----e-g-a-c1a-g-e-g-e-d-c-d-c-------'.replace('1', '').padEnd(64, '-').slice(0, 64), 'c---d-e---d-c---a---c-----------c---d-e---g-e---d---c-----------', ...(k < 5 ? [] : ['h---g-e-g---e-d-e---d-c-d-------h---g-e-g---i-h-g---e-d-c-------', 'a-a-caa-d-a-c-aca-a-caa-e-d-c-a-a-a-caa-d-a-c-acd-d-cda-e-g-e-d-'])], 'tone names': [...'acdeghijkl'], 'tone numbers': [69, 60, 62, 64, 67, 72, 74, 76, 79, 81], alphabet: [...'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'], state: [], bits: [4, 9, 9, 5, 6, 3, 11, 4, 1, 2, 1, 2, 3, 2, 2, 2, 2, 2, 2, 2, 12] })
  }
  if (k > 2) {
    Object.assign(vars, { points: 0, level: 1, 'quests done': 0, panel: '' })
    Object.assign(lists, { bag: Array(7).fill(0), 'bag names': ['flask', 'boots', 'chick', 'sun', 'heart', 'nest', 'soup'].slice(0, k < 5 ? 6 : 7), 'quest state': Array(7).fill(0), 'quest item': [4, 3, 6, 1, 1, 7, 1], 'quest need': [1, 3, 5, 99, 99, k < 5 ? 99 : 1, 99], names: Object.keys(HATS).filter((n) => n !== 'dot'), lines: LINES(k), prices: [8, 30, 25], 'walk or shop': ['walk', 'shop'], 'off or on': ['off', 'on'], 'open or shut': ['-1', '-2'], 'shop looks': ['flask', 'heart', 'boots'], 'chest words': W['thing kind'].map((c, i) => (c === 'C' ? { coins: W['thing more'][i] + ' coins', flask: '2 red flasks', heart: 'a piece of a heart', sun: 'the sun stone' }[W['thing text'][i]] : '')), 'trail x': [], 'trail y': [] })
  }
  if (k > 1) {
    Object.assign(vars, { life: 6, 'life max': 6, safe: 0, coins: 0, power: 1, breath: 100, falls: 0, rest: 0, using: 0, 'nests closed': 0, closing: 0, 'last land': 'vale', 'last spot': 794, 'last cell': 0, round: 0, head: 0, here: 0, steps: 0, 'hit power': 0, 'hit x': 0, 'hit y': 0, 'push x': 0, 'push y': 0, shake: 0, airy: WALK_ON + '~$F' })
    Object.assign(lists, { near: [], todo: [], 'nests here': [], kinds: ['slime', 'drone', 'tank'], 'kind life': [2, 2, 5], 'kind speed': [2.6, 4, 1.6], 'kind rest': [15, 28, 0], 'kind hit': [1, 1, 2], 'kind coins': [1, 2, 3], 'foe goal': Array(9).fill(0), sides: [1, -1, 48, -48], gifts: ['coin', 'coin', 'coin', 'heart'], 'heart looks': ['full', 'half'] })
  }
  const hero = [`
when green flag clicked
new game
forever
  change [tick] by 1
  feel the space key
  if <(mode) = [walk]> then
    steer
    step on the tile
    if <(held) = 1> then
      use what is in front${b(2, `
      set [using] to (found)`)}
    end${upto(1, `
    let the sun sink`)}${b(2, `
    blow bubbles
    feel hits
    lead the foes`)}${b(3, `
    grow stronger`)}${b(5, `
    keep the soup hot`)}
  else
    ${b(5, `if <(mode) = [title]> then
      change [idle] by 1
      if <(idle) > 300> then
        set [demo goal] to 0
        set [mode] to [demo]
      end
    end
    if <(mode) = [demo]> then
      play by itself
      if <key [any] pressed?> then
        new game
      end
    end
    if <(mode) = [credits]> then
      change [idle] by 1
      if <<(held) = 1> or <(idle) > 540>> then
        new game
      end
    end
    `)}${b(4, `if <<(mode) = [title]> and <(held) = 1>> then
      begin
    end
    if <<(mode) = [options]> and <(held) = 1>> then
      set [mode] to [title]
    end
    `)}${b(3, `if <(mode) = [shop]> then
      if <(held) = 1> then
        set [mode] to [walk]
      end
    else
      ${b(4, `if <(mode) = [read]> then
        read on
      end`, 'read on')}
    end`, 'read on')}
  end
  move the camera
  broadcast [draw]
end

define new game :: fast
set [tick] to 0
set [beacons lit] to 0
${upto(1, `set [sun left] to 100
`)}set [run time] to 0${b(2, `
set [life max] to 6
set [life] to 6
set [safe] to 0
set [coins] to 0
set [power] to 1
set [breath] to 100
set [falls] to 0
set [nests closed] to 0
set [last land] to [vale]
set [last spot] to 794`)}${b(3, `
set [points] to 0
set [level] to 1
set [speed] to 5${b(5, `
set [torches] to 0
set [ending] to 0
set [idle] to 0
set [slide x] to 0
set [slide y] to 0`)}
set [quests done] to 0
replace item 2 of [prices] with 30
replace item 3 of [prices] with 25
delete all of [bag]
delete all of [quest state]
repeat 7
  add 0 to [bag]
  add 0 to [quest state]
end
delete all of [trail x]
delete all of [trail y]`)}
delete all of [thing done]
repeat (length of [thing])
  add 0 to [thing done]
end
replace item (item # of [plaza] in [thing text]) of [thing done] with 1
load land [vale]
set [hero x] to ${HOME.x}
set [hero y] to ${HOME.y}
set [face x] to 0
set [face y] to 1
set [cam x] to (hero x)
set [cam y] to (hero y)
delete all of [pages]
${upto(1, `add [Five beacons sleep in this land. Light them all before the sun is gone!] to [pages]
add [Walk with the arrow keys. Space uses what is in front of you: signs and beacons.] to [pages]`)}${k === 2 ? `add [Strange nests send out wild foes. Close all five, three here and two in the cave!] to [pages]
add [Hold space to blow bubbles. They push foes back and break nests. Beacons heal you.] to [pages]` : ''}${b(3, `add [The people of Greenvale need help. Talk to them with space. Who hops has news for you!] to [pages]
add [Hold space for bubbles. B opens the bag, E drinks a flask. Beacons heal you.] to [pages]`)}
start reading as [pixel] then [walk]${b(4, `
set [page] to []
set [mode] to [title]`)}

define load land (name) :: fast
set [land] to (name)
set [ground] to (item (item # of (name) in [lands]) of [grounds])
set [line] to ((item # of (join [>] (name)) in [rows]) + 2)
set [wide] to (length of (item (line) of [rows]))${b(2, `
replace item 3 of [sides] with (wide)
replace item 4 of [sides] with (0 - (wide))`)}
set [high] to 0
delete all of [map]
delete all of [look]${b(2, `
delete all of [near]
delete all of [nests here]
set [round] to 0
set [last cell] to 0`)}
repeat until <(length of (item (line) of [rows])) = 0>
  set [col] to 1
  repeat (wide)
    add tile (letter (col) of (item (line) of [rows]))
    change [col] by 1
  end
  change [line] by 1
  change [high] by 1
end
set [i] to 1
repeat (length of [thing])
  if <(item (i) of [thing]) = (join (land) (item (i) of [thing cell]))> then
    if <(item (i) of [thing done]) = 1> then
      show as done (i)
    end${b(2, `
    if <(item (i) of [thing kind]) = [N]> then
      add (i) to [nests here]
    end`)}
  end
  change [i] by 1
end

define add tile (one) :: fast
add (one) to [map]${b(2, `
add 0 to [near]`)}
set [n] to (item # of (one) in [joins])
if <(n) > 0> then
  set [friends] to (item (n) of [mates])
  set [mask] to 0
  friend (letter (col) of (item ((line) - 1) of [rows])) 1
  friend (letter ((col) + 1) of (item (line) of [rows])) 2
  friend (letter (col) of (item ((line) + 1) of [rows])) 4
  friend (letter ((col) - 1) of (item (line) of [rows])) 8
  add (join (one) (mask)) to [look]
else
  if <[${VARIED}] contains (one) ?> then
    set [n] to (([floor] of (([sin] of ((length of [map]) * 77)) * 1000)) mod 9)
    add (join (one) (letter ((n) + 1) of [${MIX}])) to [look]
  else
    if <[${KINDS}] contains (one) ?> then
      add (join (one) (ground)) to [look]
    else
      add (one) to [look]
    end
  end
end

define friend (other) (worth) :: fast
if <(friends) contains (other) ?> then
  change [mask] by (worth)
end

define show as done (number) :: fast
set [letter] to (item (item # of (item (number) of [thing kind]) in [before]) of [after])
replace item (item (number) of [thing cell]) of [map] with (letter)
replace item (item (number) of [thing cell]) of [look] with (join (letter) (ground))

define steer :: fast
set [go x] to (<key [right arrow] pressed?> - <key [left arrow] pressed?>)
set [go y] to (<key [down arrow] pressed?> - <key [up arrow] pressed?>)
set [pace] to (speed)
if <<not <(go x) = 0>> and <not <(go y) = 0>>> then
  set [pace] to ((speed) * 0.75)
end
if <not <(go y) = 0>> then
  set [face x] to 0
  set [face y] to (go y)
end
if <not <(go x) = 0>> then
  set [face x] to (go x)
  set [face y] to 0
end
${b(5, `set [grip] to (1 - (0.93 * <(under) = [I]>))
change [slide x] by ((((go x) * (pace)) - (slide x)) * (grip))
change [slide y] by ((((go y) * (pace)) - (slide y)) * (grip))
walk (slide x) (slide y)`, `walk ((go x) * (pace)) ((go y) * (pace))`)}

define walk (dx) (dy) :: fast
try to stand at ((hero x) + (dx)) (hero y)
if <(free) = 1> then
  change [hero x] by (dx)
end
try to stand at (hero x) ((hero y) + (dy))
if <(free) = 1> then
  change [hero y] by (dy)
end

define try to stand at (x) (y) :: fast
set [free] to 1
corner ((x) - 13) ((y) - 8)
corner ((x) + 13) ((y) - 8)
corner ((x) - 13) ((y) + 8)
corner ((x) + 13) ((y) + 8)

define corner (x) (y) :: fast
tile at (x) (y)
if <not <(walkable) contains (letter) ?>> then
  set [free] to 0
end

define tile at (x) (y) :: fast
set [cell] to (((([floor] of ((y) / 48)) * (wide)) + ([floor] of ((x) / 48))) + 1)
set [letter] to (item (cell) of [map])

define step on the tile :: fast
tile at (hero x) (hero y)
${b(5, `set [under] to (letter)
`)}if <(letter) = [P]> then
  set [found] to (item # of (join (land) (cell)) in [thing])
  set [n] to (item (found) of [thing more])
  load land (item (found) of [thing text])
  arrive at (item (found) of [thing more])
end${k > 2 && k < 5 ? `
if <(letter) = [Q]> then
  win
end` : ''}${b(5, `
if <(under) = [Q]> then
  set [found] to (item # of (join (land) (cell)) in [thing])
  if <(land) = [vale]> then
    load land [snow]
  else
    load land [hall]
  end
  arrive at (item (found) of [thing more])
end`)}

define arrive at (place) :: fast
set [hero x] to (((((place) - 1) mod (wide)) * 48) + 24)
set [hero y] to ((([floor] of (((place) - 1) / (wide))) * 48) + 28)
set [cam x] to (hero x)
set [cam y] to (hero y)
broadcast [flash]
start sound [Teleport]

define use what is in front :: fast
tile at ((hero x) + ((face x) * 38)) (((hero y) - 4) + ((face y) * 38))
set [found] to (item # of (join (land) (cell)) in [thing])
if <(found) > 0> then
  set [kind] to (item (found) of [thing kind])
  if <(kind) = [S]> then
    delete all of [pages]
    add (item (found) of [thing text]) to [pages]
    start reading as [sign] then [walk]
  end
  if <(kind) = [Y]> then
    if <(item (found) of [thing done]) = 0> then
      light the beacon
    end${b(2, `
    set [life] to (life max)
    set [last land] to (land)
    set [last spot] to (last cell)`)}
  end${b(2, `
  if <(kind) = [N]> then
    set [found] to 0
  end`)}${b(3, `
  if <<(kind) = [C]> and <(item (found) of [thing done]) = 0>> then
    open the chest
  end
  ${b(5, `if <<(kind) = [L]> and <(item (found) of [thing done]) = 0>> then
    light a torch
  end
  `)}if <(kind) = [V]> then
    talk to (item (found) of [thing more])
  end`)}
end

define light the beacon :: fast
replace item (found) of [thing done] with 1
show as done (found)
change [beacons lit] by 1
start sound [Magic Spell]
note (join (join [The beacon burns: ] (item (found) of [thing text])) [!])${upto(1, `
change [sun left] by 25
if <(beacons lit) = 5> then
  win
end`)}${b(2, `

define blow bubbles :: fast
change [rest] by -1
change [run time] by 0.0333
if <(breath) < 100> then
  change [breath] by 1
end
if <<<(held) > 0> and <(using) = 0>> and <<(rest) < 1> and <(breath) > 14>>> then
  create clone of [Bubble]
  set [rest] to 8
  change [breath] by -15
  start sound [Water Drop]
end

define feel hits :: fast
if <(safe) > 0> then
  change [safe] by -1
  set [hit power] to 0
end
if <(hit power) > 0> then
  change [life] by (0 - (hit power))
  set [hit power] to 0
  set [safe] to 60
  set [shake] to 5
  set [push x] to (((hero x) - (hit x)) / 2)
  set [push y] to (((hero y) - (hit y)) / 2)
  start sound [Boop Bing Bop]
  if <(life) < 1> then
    fall down
  end
end
if <(([abs] of (push x)) + ([abs] of (push y))) > 1> then
  walk (push x) (push y)
  set [push x] to ((push x) * 0.7)
  set [push y] to ((push y) * 0.7)
end

define fall down :: fast
change [falls] by 1
set [life] to (life max)
set [coins] to ([ceiling] of ((coins) * 0.7))
set [push x] to 0
set [push y] to 0
start sound [Lose]
delete all of [pages]${upto(2, `
if <(falls) = 3> then
  add (join (nests closed) [ of 5 nests are closed. Three falls are too many. Try once more!]) to [pages]
  start reading as [hurt] then [new]
else
  add (join (join [Fall number ] (falls)) [. You wake up at your last beacon. Some coins are gone.]) to [pages]
  start reading as [hurt] then [wake]
end`)}${b(3, `
add [You wake up at your last beacon. Some coins are gone.] to [pages]
start reading as [hurt] then [wake]`)}

define lead the foes :: fast
tile at (hero x) (hero y)
if <not <(cell) = (last cell)>> then
  set [last cell] to (cell)
  spread from (cell)
end

define spread from (start) :: fast
change [round] by 1000
delete all of [todo]
add (start) to [todo]
replace item (start) of [near] with (round)
set [head] to 1
repeat until <(head) > (length of [todo])>
  set [here] to (item (head) of [todo])
  set [steps] to ((item (here) of [near]) + 1)
  if <(steps) < ((round) + ${b(5, '(reach)', '12')})> then
    look next ((here) + 1)
    look next ((here) - 1)
    look next ((here) + (wide))
    look next ((here) - (wide))
  end
  change [head] by 1
end

define look next (place) :: fast
if <<(item (place) of [near]) < (round)> and <(walkable) contains (item (place) of [map]) ?>> then
  replace item (place) of [near] with (steps)
  add (place) to [todo]
end

when I receive [nest closed]
show as done (closing)
change [nests closed] by 1${b(3, `
replace item 6 of [bag] with (nests closed)`)}
change [coins] by 5
set [shake] to 8
note (join (nests closed) [${k < 5 ? ' of 5' : ''} nests are closed!])${upto(2, `
if <(nests closed) = 5> then
  win
end`)}`)}
${upto(1, `
define let the sun sink :: fast
change [sun left] by -0.0333
change [run time] by 0.0333
if <(sun left) < 0> then
  start sound [Lose]
  delete all of [pages]
  add (join (beacons lit) [ of 5 beacons burn, but the sun is gone. Try a shorter way!]) to [pages]
  start reading as [hurt] then [new]
end
`)}${b(5, `
define light a torch :: fast
replace item (found) of [thing done] with 1
show as done (found)
change [torches] by 1
start sound [Magic Spell]
note (join (torches) [ of 3 torches burn!])
if <(torches) = 3> then
  open every [temple gate]
  note [The temple gate is open!]
end

define keep the soup hot :: fast
if <(item 7 of [bag]) = 1> then
  change [soup left] by -0.0333
  if <((tick) mod 30) = 0> then
    note (join (join [Hot soup: ] (round (soup left))) [ seconds left])
  end
  if <(soup left) < 0> then
    replace item 7 of [bag] with 0
    note [The soup is cold. Basil has more.]
  end
end

define play by itself :: fast
tile at (hero x) (hero y)
if <<(cell) = (demo goal)> or <(demo goal) = 0>> then
  set [demo goal] to ((item (pick random 1 to 5) of [thing cell]) + (wide))
  note [Press any key to play!]
  set [last cell] to 0
end
if <not <(cell) = (last cell)>> then
  set [last cell] to (cell)
  set [reach] to 500
  spread from (demo goal)
  set [reach] to 12
  set [n] to 1
  set [steps] to 999999999
  repeat 4
    set [here] to ((cell) + (item (n) of [sides]))
    if <<(item (here) of [near]) < (steps)> and <(item (here) of [near]) > ((round) - 1)>> then
      set [steps] to (item (here) of [near])
      set [demo step] to (here)
    end
    change [n] by 1
  end
end
set [go x] to ((((((demo step) - 1) mod (wide)) * 48) + 24) - (hero x))
set [go y] to (((([floor] of (((demo step) - 1) / (wide))) * 48) + 28) - (hero y))
set [face x] to (<(go x) > 4> - <(go x) < -4>)
set [face y] to ((<(go y) > 4> - <(go y) < -4>) * <(face x) = 0>)
change [hero x] by (4 * (<(go x) > 3> - <(go x) < -3>))
change [hero y] by (4 * (<(go y) > 3> - <(go y) < -3>))

when I receive [golem down]
the end

define the end :: fast
start sound [Win]
set [ending] to (3 - <(quests done) > 2>)
if <(item 5 of [bag]) > 2> then
  set [ending] to 1
end
replace item (ending) of [endings] with 1
if <(run time) < (best time)> then
  set [best time] to (round (run time))
end
delete all of [pages]
add (item (((ending) * 2) - 1) of [ending texts]) to [pages]
add (item ((ending) * 2) of [ending texts]) to [pages]
add (join (join (join [Time: ] (round (run time))) (join [ seconds. Best: ] (best time))) (join (join [. Quests: ] (quests done)) (join [ of 4. Falls: ] (falls)))) to [pages]
start reading as [cheer] then [credits]
`)}${b(4, `
define begin :: fast
set [mode] to [read]
set [held] to 2
set [typed] to 0
set [page] to (item 1 of [first words])

when I receive [play]
if <(mode) = [title]> then
  begin
end

when I receive [wake up]
load land (last land)
arrive at (last spot)
set [life] to (life max)
set [page] to []
set [mode] to [walk]
`)}${b(3, `
define put in the bag (what) (amount) :: fast
set [n] to (item # of (what) in [bag names])
replace item (n) of [bag] with ((item (n) of [bag]) + (amount))

define open the chest :: fast
replace item (found) of [thing done] with 1
show as done (found)
if <(item (found) of [thing text]) = [coins]> then
  change [coins] by (item (found) of [thing more])
else
  put in the bag (item (found) of [thing text]) (item (found) of [thing more])
end
start sound [Magic Spell]
note (join [In the chest: ] (item (found) of [chest words]))

define talk to (person) :: fast
set [n] to (item (person) of [quest state])
if <<(n) = 1> and <(item (item (person) of [quest item]) of [bag]) > ((item (person) of [quest need]) - 1)>> then
  set [n] to 2
end
delete all of [pages]
add (item (((person) * 4) + ((n) - 3)) of [lines]) to [pages]
start reading as (item (person) of [names]) then (item (1 + <(person) = 4>) of [walk or shop])
${b(5, `if <<(person) = 5> and <(item 7 of [bag]) = 0>> then
  replace item 7 of [bag] with 1
  set [soup left] to 90
end
if <<(person) = 6> and <(n) = 2>> then
  replace item 7 of [bag] with 0
end
`)}if <<(n) = 0> and <(item (person) of [quest need]) < 99>> then
  replace item (person) of [quest state] with 1
end
if <(n) = 2> then
  replace item (person) of [quest state] with 3
  change [quests done] by 1
  change [coins] by 20
  change [points] by 12
  start sound [Win]
  if <(person) = 1> then
    open every [gate]
  end
end

define open every (name) :: fast
set [i] to 1
repeat (length of [thing])
  if <(item (i) of [thing text]) = (name)> then
    replace item (i) of [thing done] with 1
    show as done (i)
  end
  change [i] by 1
end

define grow stronger :: fast
if <(points) > ((((level) * (level)) * 5) + 4)> then
  change [level] by 1
  if <((level) mod 2) = 0> then
    change [power] by 0.5
  else
    change [life max] by 2
  end
  set [life] to (life max)
  start sound [Magic Spell]
  note (join (join [Level ] (level)) [! You feel stronger.])
end
insert (hero x) at 1 of [trail x]
insert (hero y) at 1 of [trail y]
delete 60 of [trail x]
delete 60 of [trail y]

when [e] key pressed
if <<(item 1 of [bag]) > 0> and <<(life) < (life max)> and <(mode) = [walk]>>> then
  put in the bag [flask] -1
  set [life] to (life max)
  start sound [Collect]
end

when [b] key pressed
if <(mode) = [walk]> then
  delete all of [pages]
  add (join (join (join [Level ] (level)) (join [, ] (points))) (join (join [ points, ] (quests done)) (join (join [ quests done. Flasks: ] (item 1 of [bag])) [. E drinks one.]))) to [pages]
  start reading as [pixel] then [walk]
  set [panel] to [bag]
end

when [1] key pressed
buy 1

when [2] key pressed
buy 2

when [3] key pressed
buy 3

define buy (number) :: fast
if <<(mode) = [shop]> and <(coins) > ((item (number) of [prices]) - 1)>> then
  change [coins] by (0 - (item (number) of [prices]))
  start sound [Coin]
  if <(number) = 1> then
    put in the bag [flask] 1
  end
  if <(number) = 2> then
    change [life max] by 2
    set [life] to (life max)
    replace item 2 of [prices] with ((item 2 of [prices]) * 2)
  end
  if <(number) = 3> then
    put in the bag [boots] 1
    set [speed] to 6.5
    replace item 3 of [prices] with 999
  end
end`)}${k > 2 && k < 5 ? `

define win :: fast
start sound [Win]
if <(run time) < (best time)> then
  set [best time] to (round (run time))
end
delete all of [pages]
add (join (join [The North Gate is open! You needed ] (round (run time))) (join [ seconds and did ] (join (quests done) [ of 3 quests.]))) to [pages]
add (join (join [Snow lies behind the gate. The story goes on! Best time: ] (best time)) [ seconds.]) to [pages]
start reading as [cheer] then [new]` : ''}${upto(2, `
define win :: fast
start sound [Win]
if <(run time) < (best time)> then
  set [best time] to (round (run time))
end
delete all of [pages]
add (join (join [${k === 1 ? 'All beacons burn' : 'All nests are closed'}! You needed ] (round (run time))) [ seconds.${k === 1 ? ' The night can come.' : ''}]) to [pages]
add (join (join [Your best time is ] (best time)) [ seconds. Can you find a faster way?]) to [pages]
start reading as [cheer] then [new]`)}

define start reading as (who) then (what) :: fast
set [mode] to [read]
set [speaker] to (who)
set [after] to (what)
turn the page

define turn the page :: fast
set [typed] to 0
set [page] to (item 1 of [pages])
delete 1 of [pages]

define read on :: fast
change [typed] by 1.5
if <(held) = 1> then
  if <(typed) < (length of (page))> then
    set [typed] to 999
  else
    if <(length of [pages]) > 0> then
      turn the page
    else
      set [page] to []
      set [mode] to [walk]${b(3, `
      set [panel] to (after)
      if <(after) = [shop]> then
        set [mode] to [shop]
      end`)}
      if <(after) = [new]> then
        new game
      end${b(5, `
      if <(after) = [credits]> then
        load land [vale]
        arrive at 794
        set [idle] to 0
        set [mode] to [credits]
      end`)}${b(2, `
      if <(after) = [wake]> then
        load land (last land)
        arrive at (last spot)
      end`)}
    end
  end
end

define note (words) :: fast
set [news] to (words)
set [note left] to 75

define feel the space key :: fast
if <key [space] pressed?> then
  change [held] by 1
else
  set [held] to 0
end
if <(note left) > 0> then
  change [note left] by -1
else
  set [news] to []
end

define move the camera :: fast
change [cam x] by (round ((((hero x) + ((face x) * 45)) - (cam x)) / 8))
change [cam y] by (round ((((hero y) + ((face y) * 35)) - (cam y)) / 8))
if <(cam x) < 240> then
  set [cam x] to 240
end
if <(cam x) > (((wide) * 48) - 240)> then
  set [cam x] to (((wide) * 48) - 240)
end
if <(cam y) < 180> then
  set [cam y] to 180
end
if <(cam y) > (((high) * 48) - 180)> then
  set [cam y] to (((high) * 48) - 180)
end
${b(2, `if <(shake) > 0> then
  change [shake] by -1
  change [cam x] by (pick random (0 - (shake)) to (shake))
  change [cam y] by (pick random (0 - (shake)) to (shake))
end
`)}set [i] to ([floor] of (((cam x) - 240) / 48))
set [n] to ([floor] of (((cam y) - 180) / 48))
set [left] to ((((i) * 48) + 24) - (cam x))
set [top] to ((cam y) - (((n) * 48) + 24))
set [first cell] to ((((n) * (wide)) + (i)) + 1)

when I receive [draw]
draw me

define draw me :: fast
go to x: ((hero x) - (cam x)) y: (((cam y) - (hero y)) + 13)
if <<(go x) = 0> and <(go y) = 0>> then
  set [step] to 1
else
  set [step] to (([floor] of ((tick) / 5)) mod 2)
end
if <(face x) = 0> then
  if <(face y) = -1> then
    switch costume to (join [up-] ((step) + 1))
  else
    switch costume to (join [down-] ((step) + 1))
  end
else
  switch costume to (join [side-] ((step) + 1))
  point in direction ((face x) * 90)
end${b(2, `
if <((safe) mod 6) > 2> then
  set [ghost] effect to 60
else
  set [ghost] effect to 0
end`)}`].join('\n')
  const tiles = `
when green flag clicked
lay the tiles

define lay the tiles :: fast
hide
set [slot] to 0
repeat 99
  change [slot] by 1
  set [my col] to (((slot) - 1) mod 11)
  set [my row] to ([floor] of (((slot) - 1) / 11))
  create clone of [myself]
end
set [slot] to 0

when I receive [draw]
if <(slot) > 0> then
  show my tile
else
  set [wave] to (letter (([floor] of (((tick) mod 40) / 20)) + 1) of [ b])
  if <(wave) = [ ]> then
    set [wave] to []
  end
end

define show my tile :: fast
go to x: ((left) + ((my col) * 48)) y: ((top) - ((my row) * 48))
set [new] to (item (((first cell) + (my col)) + ((my row) * (wide))) of [look])
if <[~$] contains (letter 1 of (new)) ?> then
  set [new] to (join (new) (wave))
end
if <not <(new) = (shown)>> then
  switch costume to (new)
  set [shown] to (new)
end
show`
  const letters = `
when green flag clicked
hide
set [kind] to 0

when I receive [draw]
if <(kind) = 0> then
  if <not <(old page) = (page)>> then
    set [old page] to (page)
    write (page) -140 -98 205 1
  end
  if <not <(old news) = (news)>> then
    set [old news] to (news)
    write (news) -110 113 230 2
  end
else
  if <<<(kind) = 1> and <not <(old page) = (page)>>> or <<(kind) = 2> and <not <(old news) = (news)>>>> then
    delete this clone
  end
  if <<(kind) = 2> or <(typed) > (at)>> then
    show
  end
end

define write (words) (x) (y) (right) (what) :: fast
set [spot] to (x)
set [line y] to (y)
set [at] to 1
repeat until <(at) > (length of (words))>
  set [word] to 0
  set [last] to (at)
  repeat until <<(last) > (length of (words))> or <(letter (last) of (words)) = [ ]>>
    switch costume to (letter (last) of (words))
    change [word] by (item (costume number) of [letter wide])
    change [last] by 1
  end
  if <((spot) + (word)) > (right)> then
    set [spot] to (x)
    change [line y] by -25
  end
  set [kind] to (what)
  repeat until <(at) = (last)>
    switch costume to (letter (at) of (words))
    go to x: (spot) y: (line y)
    create clone of [myself]
    change [spot] by (item (costume number) of [letter wide])
    change [at] by 1
  end
  set [kind] to 0
  change [at] by 1
  change [spot] by 6
end`
  const card = `
when green flag clicked
hide

when I receive [draw]
if <(mode) = [read]> then
  show
else
  hide
end`, S = { // every sprite of the game in its layer, back to front
    Land: { from: 'Land', visible: false, vars: { slot: 0, 'my col': 0, 'my row': 0, new: '', shown: '' }, code: tiles },
    ...(k > 1 ? fight(k) : {}),
    ...(k > 2 ? people(k) : {}),
    ...(k > 4 ? golem(k) : {}),
    Hero: { from: 'Pixel Map', x: 0, y: 13, size: 90, rot: 'left-right', vars: { step: 0 }, sounds: ['Teleport', 'Magic Spell', 'Win', 'Lose', ...(k > 1 ? ['Collect', 'Water Drop', 'Boop Bing Bop'] : []), ...(k > 2 ? ['Coin'] : [])], code: hero },
    Veil: { from: 'Veil', costumes: ['dusk', 'danger', 'night'], visible: false, code: `
when green flag clicked
hide

when I receive [draw]
${k === 1 ? `if <<(sun left) < 45> and <(land) = [vale]>> then
  set [ghost] effect to (52 + (sun left))
  show
else
  hide
end` : `if <(life) < 3> then
  switch costume to [danger]
  set [ghost] effect to (40 + (30 * ([sin] of ((tick) * 12))))
  show
else${b(4, `
  set [night] to ([sin] of (((tick) / 12) - 50))
  if <<(night) > 0> and <[gs] contains (ground) ?>> then
    switch costume to [night]
    set [ghost] effect to (100 - (60 * (night)))
    show
  else
    hide
  end`, `
  hide`)}
end`}` },
    Dark: { from: 'Dark', visible: false, code: `
when green flag clicked
hide

when I receive [draw]
if <(land) = [cave]> then
  go to x: ((hero x) - (cam x)) y: (((cam y) - (hero y)) + 10)
  set size to (100 + (3 * ([sin] of ((tick) * 9)))) %
  show
else
  hide
end` },
    'Goal Icon': { from: 'Icon', costumes: ['flame-off', 'flame-on', 'nest-on', 'nest-off'], x: k === 1 ? -220 : 30, y: 158, size: k === 1 ? 80 : 66, costume: k === 1 ? 'flame-off' : 'nest-on', vars: { id: 1 }, code: `
when green flag clicked
hang five icons

define hang five icons :: fast
set size to ${k === 1 ? 80 : 66} %
set [id] to 1
repeat 4
  change [id] by 1
  go to x: ${k === 1 ? '(((id) * 25) - 245)' : '(((id) * 24) + 6)'} y: 158
  create clone of [myself]
end
set [id] to 1
go to x: ${k === 1 ? -220 : 30} y: 158

when I receive [draw]
if <(id) > (${k === 1 ? 'beacons lit' : 'nests closed'})> then
  switch costume to [${k === 1 ? 'flame-off' : 'nest-on'}]
else
  switch costume to [${k === 1 ? 'flame-on' : 'nest-off'}]
end` },
    'Corner Icon': { from: 'Icon', costumes: ['sun', 'coin'], costume: k === 1 ? 'sun' : 'coin', x: k === 1 ? 110 : 168, y: 158, size: k === 1 ? 92 : 80, code: k === 1 ? `
when I receive [draw]
turn right 1 degrees` : `
when green flag clicked
switch costume to [coin]
point in direction 90
set size to 80 %
go to x: 168 y: 158

when I receive [draw]
set size to (80 + (4 * ([sin] of ((tick) * 5)))) %` },
    Bar: { from: 'Meter', x: k === 1 ? 181 : -181, y: k === 1 ? 158 : 134, size: k === 1 ? 100 : 76, costume: 'm20', code: k === 1 ? `
when I receive [draw]
if <(sun left) > 100> then
  switch costume to [m20]
else
  switch costume to (join [m] ([ceiling] of ((sun left) / 5)))
end` : `
when green flag clicked
go to x: -181 y: 134
set size to 76 %

when I receive [draw]
switch costume to (join [m] ([floor] of ((breath) / 5)))` },
    ...(k > 4 ? legend(k) : {}),
    ...(k > 1 ? hud(k) : {}),
    Strip: { from: 'Strip', x: 40, y: 120, visible: false, code: `
when green flag clicked
hide

when I receive [draw]
if <(length of (news)) > 0> then
  show
else
  hide
end` },
    ...(k > 2 ? village(k) : {}),
    ...(k > 3 ? polish(k) : {}),
    Card: { from: 'Card', costumes: ['talk', 'big'], x: 0, y: -118, visible: false, code: card },
    Face: { from: 'Face', x: -180, y: -116, visible: false, code: card.replace('  show', '  switch costume to (speaker)\n  show') },
    Letter: { from: 'Letter', visible: false, vars: { kind: 0, 'old page': '', 'old news': '', spot: 0, 'line y': 0, at: 0, word: 0, last: 0 }, code: letters },
    Flash: { from: 'Veil', costumes: ['black', 'white'], visible: false, code: `
when green flag clicked
hide

when I receive [flash]
set [ghost] effect to 0
show
repeat 10
  change [ghost] effect by 10
end
hide` },
  }
  if (k > 3) for (const n of ['Goal Icon', 'Corner Icon', 'Bar', 'Heart', 'Digit']) S[n].code = S[n].code.replace('when I receive [draw]\n', 'when I receive [draw]\nif <[title options credits demo] contains (mode) ?> then\n  hide\n  stop [this script]\nend\nshow\n')
  return { vars, lists, sprites: S, stage: k > 3 ? { code: `
when green flag clicked
set tempo to 80
set volume to 40 %
set instrument to 11
set [beat] to 1
forever
  set [tone] to (letter (beat) of (item (item # of (land) in [lands]) of [tunes]))
  if <<(tone) = [-]> or <(item 1 of [settings]) = 0>> then
    rest for 0.25 beats
  else
    play note (item (item # of (tone) in [tone names]) of [tone numbers]) for 0.25 beats
  end
  change [beat] by 1
  if <(beat) > 64> then
    set [beat] to 1
  end
end` } : {} }
}
// the fields of one part: the starting project is the part before with the new pictures, maps and names
export function part(k, given = []) {
  const now = realm(k), old = k > 1 ? realm(k - 1) : null, scene = `Green Vale`
  return { backdrops: [scene], scenes: { [scene]: paint(world(1).maps.vale, 'vale', 1, HOME.x - 240, HOME.y - 180, 480, 360, [745]) }, art: Object.fromEntries(Object.entries(pictures(k)).filter(([n]) => Object.values(now.sprites).some((s) => s.from === n))), vars: now.vars, lists: now.lists, stage: { ...now.stage, start: old ? old.stage.code ?? '' : undefined }, sprites: Object.entries(now.sprites).map(([name, s]) => ({ name, ...s, ...(k === 1 ? (given.includes(name) ? { give: s.code, code: '' } : {}) : { start: old.sprites[name]?.code ?? '' }) })) }
}

/* ---- Robots for the tests: nav walks to a tile (use: stops beside it and looks at it) with numbers that spread from the goal ---- */
export const NAV = ['is', `Boolean(window.nav = (v, l, goal, use) => {
  const w = v('wide'), m = l('map'), W = String(v('walkable')), ok = (c) => c > 0 && m[c - 1] !== undefined && W.includes(m[c - 1]), hx = v('hero x'), hy = v('hero y'), here = Math.floor(hy / 48) * w + Math.floor(hx / 48) + 1, D = [1, -1, w, -w], far = new Map(), todo = []
  for (const g of use ? D.map((d) => goal + d).filter(ok) : [goal]) { far.set(g, 0); todo.push(g) }
  for (let i = 0; i < todo.length && !far.has(here); i++) for (const d of D) { const c = todo[i] + d; if (ok(c) && !far.has(c)) { far.set(c, far.get(todo[i]) + 1); todo.push(c) } }
  window.there = false
  const to = (c) => { const x = ((c - 1) % w) * 48 + 24, y = Math.floor((c - 1) / w) * 48 + 26, k = []; if (x - hx > 4) k.push('right arrow'); if (hx - x > 4) k.push('left arrow'); if (y - hy > 4) k.push('down arrow'); if (hy - y > 4) k.push('up arrow'); return k }
  if (far.get(here) === 0) { const k = to(here); if (k.length || !use) { window.there = !k.length; return k } const d = goal - here, [fx, fy, key] = d === 1 ? [1, 0, 'right arrow'] : d === -1 ? [-1, 0, 'left arrow'] : d > 0 ? [0, 1, 'down arrow'] : [0, -1, 'up arrow']; if (v('face x') === fx && v('face y') === fy) { window.there = true; return [] } return [key] }
  let best = here; for (const d of D) if (far.has(here + d) && far.get(here + d) < (far.get(best) ?? 1e9)) best = here + d
  return to(best)
})`, 'the test robot is ready']
export const CLOSE = ['bot', `v('mode') === 'walk' ? [] : Math.floor(time() * 7) % 2 ? ['space'] : []`, 20, `v('mode') === 'walk'`]
export const cellOf = (text) => `l('thing cell')[l('thing text').indexOf('${text}')]`
export const goUse = (text, secs = 40) => [['bot', `window.nav(v, l, ${cellOf(text)}, true)`, secs, 'window.there'], ['wait', 0.1], ['key', 'space', 0.1], ['wait', 0.15]]
export const goTo = (js, secs = 40, stop = 'window.there') => ['bot', `window.nav(v, l, ${js}, false)`, secs, stop]
export const place = (k, text, land, nth = 0) => { const W = world(k), i = W['thing text'].map((t, j) => [t, j]).filter(([t, j]) => t.startsWith(text) && (!land || W.thing[j].startsWith(land)))[nth][1], name = W.thing[i].replace(/\d+/, ''), m = W.maps[name], w = m[0].length, c = W['thing cell'][i] - 1, at = m.join(''); for (const [d, key] of [[w, 'up arrow'], [-w, 'down arrow'], [1, 'left arrow'], [-1, 'right arrow']]) if (WALK_ON.includes(at[c + d])) return { x: ((c + d) % w) * 48 + 24, y: Math.floor((c + d) / w) * 48 + 26, key } }
export const visit = (k, text, land, nth = 0) => { const p = place(k, text, land, nth); return [['set', 'hero x', p.x], ['set', 'hero y', p.y], ['key', p.key, 0.2], ['wait', 0.05], ['key', 'space', 0.1], ['wait', 0.2]] }

/* ---- Part 2: foes and bubbles ---- */
const at = (x, y, up = 6) => `go to x: ((${x}) - (cam x)) y: (((cam y) - (${y})) + ${up})`
function fight(k) {
  const b = (from, text, other = '') => (k >= from ? text : other)
  return {
    Bubble: { from: 'Bubble', visible: false, vars: { bx: 0, by: 0, dx: 0, dy: 0, 'time left': 0 }, sounds: ['Crunch', 'Triumph'], code: `
when I start as a clone
set [dx] to ((face x) * 10)
set [dy] to ((face y) * 10)
set [bx] to ((hero x) + (dx))
set [by] to (((hero y) - 8) + (dy))
set [time left] to 22

when I receive [draw]
if <(time left) > 0> then
  fly
  if <(time left) < 1> then
    delete this clone
  end
end

define fly :: fast
change [time left] by -1
change [bx] by (dx)
change [by] by (dy)
${at('bx', 'by')}
show
if ${b(5, '<<touching [Foe] ?> or <touching [Golem] ?>>', '<touching [Foe] ?>')} then
  set [time left] to ((time left) * <(time left) = 1>)
  change [time left] by 1
end
set [closing] to (((([floor] of ((by) / 48)) * (wide)) + ([floor] of ((bx) / 48))) + 1)
if <not <(airy) contains (item (closing) of [map]) ?>> then
  set [time left] to 0
  if <(item (closing) of [map]) = [N]> then
    set [closing] to (item # of (join (land) (closing)) in [thing])
    break the nest
  end
end

define break the nest :: fast
start sound [Crunch]
set [shake] to 3
replace item (closing) of [thing done] with ((item (closing) of [thing done]) + ((power) / 10))
if <(item (closing) of [thing done]) > 0.95> then
  replace item (closing) of [thing done] with 1
  start sound [Triumph]${b(4, `
  set [spark x] to (bx)
  set [spark y] to (by)
  broadcast [sparkle]`)}
  broadcast [nest closed]
end` },
    Foe: { from: 'Foe', visible: false, rot: 'left-right', vars: { id: 0, health: 0, type: 1, nest: 0, 'my land': '', fx: 0, fy: 0, gx: 0, gy: 0, goal: 0, pace: 0, stun: 0, wait: 0, best: 0, pick: 0, gift: '' }, sounds: ['Squish Pop', 'Boing', 'Coin', 'Collect'], code: `
when green flag clicked
make nine clones

define make nine clones :: fast
hide
set [id] to 0
repeat 9
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <(id) > 0> then
  if <not <(my land) = (land)>> then
    set [my land] to (land)
    set [health] to 0
    set [gift] to []
    set [wait] to ((id) * 12)
  end
  if <(mode) = [walk]> then
    think
  end
  show me
end

define think :: fast
if <(health) > 0> then
  walk to the goal
  if <<touching [Bubble] ?> and <(stun) < 1>> then
    get hit
  end
  if <<touching [Hero] ?> and <(health) > 0>> then
    set [hit power] to (item (type) of [kind hit])
    set [hit x] to (fx)
    set [hit y] to (fy)
  end
else
  if <(length of (gift)) = 0> then
    wait in the nest
  else
    if <touching [Hero] ?> then
      give the gift
    end
  end
end

define wait in the nest :: fast
change [wait] by -1
if <(wait) < 1> then
  set [wait] to 60
  set [nest] to (item ([ceiling] of ((id) / 3)) of [nests here])
  set [goal] to ((item (nest) of [thing cell]) + (wide))
  center of the goal
  if <<<(nest) > 0> and <(item (nest) of [thing done]) < 1>> and <(([abs] of ((gx) - (hero x))) + ([abs] of ((gy) - (hero y)))) < 520>> then
    set [fx] to (gx)
    set [fy] to (gy)
    set [type] to (item # of (item (nest) of [thing text]) in [kinds])
    set [health] to (item (type) of [kind life])
  end
end

define center of the goal :: fast
set [gx] to (((((goal) - 1) mod (wide)) * 48) + 24)
set [gy] to ((([floor] of (((goal) - 1) / (wide))) * 48) + 26)
replace item (id) of [foe goal] with (goal)

define walk to the goal :: fast
change [stun] by -1
set [pace] to (item (type) of [kind speed])
if <(((tick) + ((id) * 11)) mod 40) < (item (type) of [kind rest])> then
  set [pace] to 0
end
if <(stun) > 0> then
  set [pace] to 9
end
if <(([abs] of ((gx) - (fx))) + ([abs] of ((gy) - (fy)))) < ((pace) + 1)> then
  set [fx] to (gx)
  set [fy] to (gy)
  if <(stun) < 1> then
    choose the next tile
  end
else
  change [fx] by ((pace) * (<(gx) > ((fx) + 0.5)> - <(gx) < ((fx) - 0.5)>))
  change [fy] by ((pace) * (<(gy) > ((fy) + 0.5)> - <(gy) < ((fy) - 0.5)>))
end

define choose the next tile :: fast
set [pick] to (goal)
set [best] to (item (goal) of [near])
if <(best) < (round)> then
  set [best] to 999999999
  look at ((goal) + (item (pick random 1 to 4) of [sides])) 0
else
  look at ((goal) + 1) (round)
  look at ((goal) - 1) (round)
  look at ((goal) + (wide)) (round)
  look at ((goal) - (wide)) (round)
end
set [goal] to (pick)
center of the goal

define look at (place) (least) :: fast
if <<(walkable) contains (item (place) of [map]) ?> and <not <[foe goal] contains (place) ?>>> then
  if <<(item (place) of [near]) < (best)> and <(item (place) of [near]) > ((least) - 1)>> then
    set [best] to (item (place) of [near])
    set [pick] to (place)
  end
end

define get hit :: fast
set [stun] to 9
change [health] by (0 - (power))
start sound [Boing]
set [pick] to (((goal) + (face x)) + ((face y) * (wide)))
if <(walkable) contains (item (pick) of [map]) ?> then
  set [goal] to (pick)
  center of the goal
end
if <(health) < 1> then
  set [stun] to 0
  replace item (id) of [foe goal] with 0
  start sound [Squish Pop]
  set [gift] to (item (pick random 1 to 4) of [gifts])${b(3, `
  change [points] by ${b(4, '((type) * (1 + <(night) > 0.3>))', '(type)')}`)}${b(4, `
  set [spark x] to (fx)
  set [spark y] to (fy)
  broadcast [sparkle]`)}
end

define give the gift :: fast
if <(gift) = [coin]> then
  change [coins] by (item (type) of [kind coins])
  start sound [Coin]
else
  set [life] to (([floor] of ((life) / 2)) * 2)
  change [life] by 2
  if <(life) > (life max)> then
    set [life] to (life max)
  end
  start sound [Collect]
end
set [gift] to []
set [wait] to 330

define show me :: fast
if <<<(health) < 1> and <(length of (gift)) = 0>> or <<([abs] of ((fx) - (cam x))) > 275> or <([abs] of ((fy) - (cam y))) > 215>>> then
  hide
else
  ${at('fx', 'fy')}
  if <(health) > 0> then
    switch costume to (join (join (item (type) of [kinds]) [-]) ((<((tick) mod 12) > 5> * <(pace) > 0>) + 1))
    point in direction (90 - (180 * <(gx) < (fx)>))
  else
    switch costume to (gift)
  end
  set [brightness] effect to (((stun) * 9) * <(stun) > 0>)${b(5, `
  set [color] effect to ((<(land) = [snow]> * <(health) > 0>) * 95)`)}
  show
end` },
  }
}
/* ---- Hearts and numbers ---- */
function hud(k) {
  return {
    Heart: { from: 'Life', x: -222, y: 158, size: 74, vars: { id: 1 }, code: `
when green flag clicked
hang the hearts

define hang the hearts :: fast
set [id] to 1
repeat 8
  go to x: (((id) * 25) - 247) y: 158
  create clone of [myself]
  change [id] by 1
end
set [id] to 99

when I receive [draw]
if <((id) * 2) > (life max)> then
  hide
else
  show
  if <(life) < (((id) * 2) - 1)> then
    switch costume to [empty]
  else
    switch costume to (item (1 + <(life) = (((id) * 2) - 1)>) of [heart looks])
  end
end` },
    Digit: { from: 'Digit', x: 190, y: 158, costume: '0', vars: { id: 1 }, code: `
when green flag clicked
hang the digits

define hang the digits :: fast
set [id] to 1
repeat 3
  go to x: (((id) * 14) + 176) y: 158
  create clone of [myself]
  change [id] by 1
end
hide

when I receive [draw]
if <(id) > (length of (coins))> then
  hide
else
  switch costume to (letter (id) of (coins))
  show
end` },
  }
}
// a robot that fights: walks to a nest, stands in line with it and blows bubbles; runs from nothing
export const FIGHT = ['is', `Boolean(window.fight = (v, l, all, cell, reach = 3) => {
  const w = v('wide'), m = l('map'), W = String(v('walkable')), air = String(v('airy')), hx = v('hero x'), hy = v('hero y'), here = Math.floor(hy / 48) * w + Math.floor(hx / 48) + 1, KEY = { 1: 'right arrow', '-1': 'left arrow', [w]: 'down arrow', [-w]: 'up arrow' }, F = { 1: [1, 0], '-1': [-1, 0], [w]: [0, 1], [-w]: [0, -1] }
  const near = all('Foe').filter((f) => f.visible && f.v('health') > 0).map((f) => [f.v('fx') - hx, f.v('fy') - hy]).filter(([a, b]) => Math.hypot(a, b) < 190).sort((p, q) => Math.hypot(...p) - Math.hypot(...q))
  const shoot = (d) => (v('face x') === F[d][0] && v('face y') === F[d][1] ? (v('breath') > 14 ? ['space'] : []) : [KEY[d]])
  const away = () => { let best = [], most = -1; for (const d of [1, -1, w, -w]) if (W.includes(m[here + d - 1])) { const x = hx + F[d][0] * 40, y = hy + F[d][1] * 40, q = Math.min(...near.map(([a, b]) => Math.hypot(hx + a - x, hy + b - y))); if (q > most) { most = q; best = window.nav(v, l, here + d, false) } } return best }
  const line = ([a, b]) => Math.min(Math.abs(a), Math.abs(b)) < 26
  if (near.length && Math.hypot(...near[0]) < 85 && !(line(near[0]) && v('breath') > 14 && Math.hypot(...near[0]) > 50)) return away()
  for (const [a, b] of near) { const d = Math.abs(a) > Math.abs(b) ? (a > 0 ? 1 : -1) : b > 0 ? w : -w; if (Math.min(Math.abs(a), Math.abs(b)) < 26) { if (v('breath') < 14) return away(); return shoot(d) } }
  if (near.length && Math.hypot(...near[0]) < 120) { const [a, b] = near[0], d = Math.abs(a) < Math.abs(b) ? (a > 0 ? 1 : -1) : b > 0 ? w : -w; if (W.includes(m[here + d - 1])) return window.nav(v, l, here + d, false) }
  if (!near.length) { const g = all('Foe').filter((f) => f.visible && f.v('health') < 1 && Math.hypot(f.v('fx') - hx, f.v('fy') - hy) < 160)[0]; if (g) return window.nav(v, l, Math.floor(g.v('fy') / 48) * w + Math.floor(g.v('fx') / 48) + 1, false) }
  if (v('breath') < 40 && window.rest !== false) { window.rest = true } if (v('breath') > 90) window.rest = null
  for (const d of [1, -1, w, -w]) for (let i = 1, c = here + d; i <= reach && (air.includes(m[c - 1]) || c === cell); i++, c += d) if (c === cell) return window.rest ? [] : shoot(d)
  return window.nav(v, l, cell, true)
})`, 'the fighting robot is ready']
export const closeNest = (land, text, secs = 90) => [['is', `(window.nest = l('thing').findIndex((t, i) => t.startsWith('${land}') && l('thing kind')[i] === 'N' && l('thing text')[i] === '${text}')) >= 0`, 'there is a nest'], ['bot', `v('mode') === 'read' ? (Math.floor(time() * 7) % 2 ? ['space'] : []) : window.fight(v, l, all, l('thing cell')[window.nest])`, secs, `l('thing done')[window.nest] == 1`]]

/* ---- Part 3: people, chicks, bag and shop. lines: four texts for each person, for quest state 0 new, 1 open, 2 ready, 3 done ---- */
const same = (t) => [t, t, t, t]
const SOUP = same('Frost in the snow is freezing! Take this soup there fast. It gets cold in 90 seconds.')
const FROST = ['Brr! Something hot would help. Basil in Greenvale makes the best soup of all.', 'Still so cold here. Soup, please, and bring it hot!', 'Thank you! Three torches open the temple. A whole heart calms the Golem.', 'Three torches open the temple. Only a whole heart of three pieces calms the Golem.', ...same('')]
const LINES = (k) => [
  'The sun stone opens the North Gate. It lies in a chest in Echo Cave. Please bring it to me!', 'Echo Cave is north of the lake. The chest stands behind the water in the dark.', 'The sun stone! Look, the North Gate is open. Go and see what lies behind it!', 'The road north is free. Take care of yourself, Pixel.',
  'My three chicks ran away! One likes trees, one likes the south, one likes the dark.', 'Three chicks, please. They follow you when you touch them.', 'All three are back! Take these coins and my best thanks.', 'Listen to them chirp. What a fine day!',
  'The nests hum all night. Close all five and we can sleep again.', 'Three nests are in Greenvale, two in the cave. Bubbles break them.', 'Quiet at last! Here, you have earned this.', 'Not one hum all night. Well done!',
  ...same('Welcome to my shop! Coins come from foes, nests and chests.'),
  ...(k < 5 ? same('The old Golem in the north lost its heart. It broke in three. Who finds the pieces?') : SOUP),
  ...(k < 5 ? [...same(''), ...same('')] : FROST),
]
const spotOf = (list) => [`set [x here] to (((((${list}) - 1) mod (${'wide'})) * 48) + 24)`, `set [y here] to ((([floor] of (((${list}) - 1) / (wide))) * 48) + 28)`].join('\n')
function people(k) {
  return {
    Folk: { from: 'Folk', visible: false, vars: { id: 0, me: 0, 'x here': 0, 'y here': 0 }, code: `
when green flag clicked
make the clones

define make the clones :: fast
hide
set [id] to 0
repeat ${k < 5 ? 5 : 6}
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <(id) > 0> then
  stand
end

define stand :: fast
set [me] to (item # of (item (id) of [names]) in [thing text])
if <(item (me) of [thing]) = (join (land) (item (me) of [thing cell]))> then
  ${spotOf('item (me) of [thing cell]').replace('\n', '\n  ')}
  if <<(item (id) of [quest state]) = 0> or <<(item (id) of [quest state]) = 1> and <(item (item (id) of [quest item]) of [bag]) > ((item (id) of [quest need]) - 1)>>> then
    change [y here] by (0 - ([abs] of (8 * ([sin] of ((tick) * 12)))))
  end
  ${at('x here', 'y here', 10)}
  hide
  if <<([abs] of ((x here) - (cam x))) < 275> and <([abs] of ((y here) - (cam y))) < 220>> then
    show
  end
  switch costume to (join (item (id) of [names]) (item (1 + <(((tick) + ((id) * 23)) mod 90) < 5>) of [open or shut]))
else
  hide
end` },
    Chick: { from: 'Chick', visible: false, rot: 'left-right', vars: { id: 0, me: 0, 'x here': 0, 'y here': 0 }, sounds: ['Chirp'], code: `
when green flag clicked
make the clones

define make the clones :: fast
hide
set [id] to 0
repeat 3
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <(id) > 0> then
  live
end

define live :: fast
hide
set [me] to (item # of (join [chick] (id)) in [thing text])
if <(item (me) of [thing done]) = 0> then
  if <(item (me) of [thing]) = (join (land) (item (me) of [thing cell]))> then
    ${spotOf('item (me) of [thing cell]').replace('\n', '\n    ')}
    show me
    if <touching [Hero] ?> then
      replace item (me) of [thing done] with 1
      replace item 3 of [bag] with ((item 3 of [bag]) + 1)
      start sound [Chirp]
    end
  end
else
  if <(item 2 of [quest state]) < 3> then
    set [x here] to (item (((id) * 13) + 4) of [trail x])
    set [y here] to (item (((id) * 13) + 4) of [trail y])
    show me
  end
end

define show me :: fast
${at('x here', 'y here', "([abs] of (9 * ([sin] of (((tick) * 14) + ((id) * 50)))))")}
switch costume to (join [chick-] (1 + <((tick) mod 10) > 4>))
if <<([abs] of ((x here) - (cam x))) < 265> and <([abs] of ((y here) - (cam y))) < 210>> then
  show
end` },
  }
}
function village(k) {
  const b = (from, text, other = '') => (k >= from ? text : other)
  return {
    Panel: { from: 'Panel', x: 0, y: 30, visible: false, code: `
when green flag clicked
hide

when I receive [draw]
${b(4, `if <(mode) = [options]> then
  switch costume to [options]
  show
  stop [this script]
end
`)}if <<(mode) = [shop]> or <<(mode) = [read]> and <(panel) = [bag]>>> then
  switch costume to (panel)
  show
else
  hide
end` },
    Item: { from: 'Item', x: 0, y: 34, visible: false, size: 110, vars: { id: 0 }, code: `
when green flag clicked
make the clones

define make the clones :: fast
hide
set [id] to 0
repeat 6
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
hide
if <(id) > 0> then
  if <(panel) = [bag]> then
    switch costume to (item (id) of [bag names])
    go to x: (((id) * 50) - 176) y: 33
    set [ghost] effect to (75 * <(item (id) of [bag]) = 0>)
    if <(mode) = [read]> then
      show
    end
  else
    set [ghost] effect to 0
    go to x: (((id) * 130) - 260) y: 44
    if <<(mode) = [shop]> and <(id) < 4>> then
      switch costume to (item (id) of [shop looks])
      show
    end
  end
end` },
    Price: { from: 'Digit', x: 0, y: 0, visible: false, vars: { id: 0, digit: 0 }, code: `
when green flag clicked
make the clones

define make the clones :: fast
hide
set [id] to 0
repeat 9
  set [digit] to (((id) mod 3) + 1)
  change [id] by 1
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
hide
if <<(mode) = [shop]> and <(id) > 0>> then
  if <(digit) < ((length of (item ([ceiling] of ((id) / 3)) of [prices])) + 1)> then
    switch costume to (letter (digit) of (item ([ceiling] of ((id) / 3)) of [prices]))
    go to x: (((([ceiling] of ((id) / 3)) * 130) - 274) + ((digit) * 13)) y: 78
    show
  end
end` },
  }
}

/* ---- Part 4: title, options, small map, sparks, save code and self test ---- */
function polish(k) {
  const b = (from, text, other = '') => (k >= from ? text : other)
  const LAST = 22 // the numbers before the things in the list state
  return {
    Logo: { from: 'Logo', x: 0, y: 106, size: 86, code: `
when I receive [draw]
if <(mode) = [title]> then
  set y to (106 + (4 * ([sin] of ((tick) * 4))))
  show
else
  hide
end` },
    Button: { from: 'Button', x: -168, y: -146, size: 100, costume: 'play', vars: { id: 1 }, sounds: ['Pop'], code: `
when green flag clicked
make the buttons

define make the buttons :: fast
set [id] to 1
repeat 3
  change [id] by 1
  create clone of [myself]
end
set [id] to 1

when I receive [draw]
if <(mode) = [title]> then
  switch costume to (id)
  go to x: (((id) * 112) - 280) y: -146
  show
else
  hide
end

when this sprite clicked
if <(mode) = [title]> then
  start sound [Pop]
  if <(id) = 1> then
    broadcast [play]
  end
  if <(id) = 2> then
    broadcast [load a code]
  end
  if <(id) = 3> then
    set [mode] to [options]
  end
  if <(id) = 4> then
    broadcast [self test]
  end
end` },
    Switch: { from: 'Lever', x: 90, y: 0, visible: false, vars: { id: 1 }, sounds: ['Pop'], code: `
when green flag clicked
make the switches

define make the switches :: fast
hide
set [id] to 1
repeat ${k < 5 ? 2 : 3}
  change [id] by 1
  create clone of [myself]
end
set [id] to 1

when I receive [draw]
if <(mode) = [options]> then
  go to x: 96 y: (${k < 5 ? 102 : 120} - ((id) * 40))
  switch costume to (item ((item (id) of [settings]) + 1) of [off or on])
  show
else
  hide
end

when this sprite clicked
flip

when [1] key pressed
if <(id) = 1> then
  flip
end

when [2] key pressed
if <(id) = 2> then
  flip
end

when [3] key pressed
if <(id) = 3> then
  flip
end
${b(5, `
when [4] key pressed
if <(id) = 4> then
  flip
end
`)}
define flip :: fast
if <(mode) = [options]> then
  replace item (id) of [settings] with (1 - (item (id) of [settings]))
  start sound [Pop]
end` },
    'Small Map': { from: 'Small Map', x: 126, y: -104, visible: false, code: `
when green flag clicked
hide

when I receive [draw]
if <<(mode) = [walk]> and <(item 3 of [settings]) = 1>> then
  switch costume to (land)
  go to x: (224 - ((wide) * 2)) y: (((high) * 2) - 168)
  set [ghost] effect to 12
  show
else
  hide
end` },
    Spot: { from: 'Spot', x: 0, y: 0, visible: false, code: `
when green flag clicked
hide

when I receive [draw]
if <<(mode) = [walk]> and <(item 3 of [settings]) = 1>> then
  go to x: ((224 - ((wide) * 2)) + ((hero x) / 24)) y: ((((high) * 2) - 168) - ((hero y) / 24))
  set size to (100 + (20 * ([sin] of ((tick) * 15)))) %
  show
else
  hide
end` },
    Spark: { from: 'Spark', costumes: ['star', 'dot', 'square'], visible: false, vars: { sx: 0, sy: 0, vx: 0, vy: 0, age: -1 }, code: `
when green flag clicked
hide
set [sparks now] to 0
set [age] to -1

when I receive [sparkle]
if <(age) = -1> then
  throw sparks
end

define throw sparks :: fast
if <<(item 2 of [settings]) = 1> and <(sparks now) < 25>> then
  set [sx] to (spark x)
  set [sy] to (spark y)
  set [age] to 0
  repeat 8
    set [vx] to (pick random -5.0 to 5.0)
    set [vy] to (pick random -7.0 to 1.0)
    switch costume to (pick random 1 to 3)
    create clone of [myself]
    change [sparks now] by 1
  end
  set [age] to -1
end

when I receive [draw]
if <(age) > -1> then
  change [age] by 1
  change [sx] by (vx)
  change [sy] by (vy)
  change [vy] by 0.6
  ${at('sx', 'sy')}
  set size to (90 - ((age) * 4)) %
  show
  if <(age) > 15> then
    change [sparks now] by -1
    delete this clone
  end
end` },
    Keeper: { from: 'Spot', visible: false, vars: { i: 0, number: 0, 'bits left': 0, value: 0, worth: 1, sum: 0, at: 0, good: 0, typed: '' }, sounds: ['Collect', 'Oops'], code: `
when green flag clicked
hide

when [s] key pressed
if <(mode) = [walk]> then
  make the code
  delete all of [pages]
  set [page] to (join [Write down your code: ] (code))
  set [typed] to 0
  set [speaker] to [sign]
  set [after] to [walk]
  set [mode] to [read]
end

define gather the numbers :: fast
delete all of [state]
add (level) to [state]
add (points) to [state]
add (coins) to [state]
add (life max) to [state]
add ((power) * 2) to [state]
add (item # of (last land) in [lands]) to [state]
add (last spot) to [state]
set [i] to 1
repeat 6
  add (item (i) of [bag]) to [state]
  change [i] by 1
end
set [i] to 1
repeat 7
  add (item (i) of [quest state]) to [state]
  change [i] by 1
end
add (round (run time)) to [state]
set [i] to 1
repeat (length of [thing])
  add ([floor] of (item (i) of [thing done])) to [state]
  change [i] by 1
end

define make the code :: fast
gather the numbers
set [code] to []
set [sum] to 7
set [value] to 0
set [worth] to 1
set [i] to 1
repeat (length of [state])
  set [number] to (item (i) of [state])
  how many bits for (i)
  repeat (bits left)
    change [value] by ((worth) * ((number) mod 2))
    set [number] to ([floor] of ((number) / 2))
    set [worth] to ((worth) * 2)
    if <(worth) = 32> then
      add a letter
    end
  end
  change [i] by 1
end
add a letter
set [value] to ((sum) mod 31)
add a letter

define how many bits for (place) :: fast
set [bits left] to 1
if <(place) < ((length of [bits]) + 1)> then
  set [bits left] to (item (place) of [bits])
end

define add a letter :: fast
set [code] to (join (code) (item ((value) + 1) of [alphabet]))
change [sum] by ((value) * (length of (code)))
set [value] to 0
set [worth] to 1

when I receive [load a code]
ask [Type your code, or leave it empty for the last one] and wait
set [typed] to (answer)
if <(length of (typed)) = 0> then
  set [typed] to (code)
end
check the code (typed)
if <(good) = 1> then
  read the code (typed)
  start sound [Collect]
  broadcast [wake up]
else
  start sound [Oops]
  delete all of [pages]
  set [page] to [This code is not right. Look at every letter again!]
  set [typed] to 0
  set [after] to [new]
  set [mode] to [read]
end

define check the code (word) :: fast
set [sum] to 7
set [at] to 1
repeat ((length of (word)) - 1)
  change [sum] by (((item # of (letter (at) of (word)) in [alphabet]) - 1) * (at))
  change [at] by 1
end
make the length
set [good] to (<(letter (length of (word)) of (word)) = (item (((sum) mod 31) + 1) of [alphabet])> * <(length of (word)) = (value)>)

define make the length :: fast
set [value] to (length of [thing])
set [i] to 1
repeat (length of [bits])
  change [value] by (item (i) of [bits])
  change [i] by 1
end
set [value] to (([ceiling] of (((value) + 0.5) / 5)) + 1)

define read the code (word) :: fast
delete all of [state]
set [at] to 0
set [bits left] to 0
set [i] to 1
set [worth] to 32
repeat ((length of [bits]) + (length of [thing]))
  how many bits for (i)
  set [number] to 0
  set [sum] to 1
  repeat (bits left)
    if <(worth) = 32> then
      change [at] by 1
      set [value] to ((item # of (letter (at) of (word)) in [alphabet]) - 1)
      set [worth] to 1
    end
    change [number] by ((sum) * ((value) mod 2))
    set [value] to ([floor] of ((value) / 2))
    set [sum] to ((sum) * 2)
    set [worth] to ((worth) * 2)
  end
  add (number) to [state]
  change [i] by 1
end
use the numbers

define use the numbers :: fast
set [level] to (item 1 of [state])
set [points] to (item 2 of [state])
set [coins] to (item 3 of [state])
set [life max] to (item 4 of [state])
set [power] to ((item 5 of [state]) / 2)
set [last land] to (item (item 6 of [state]) of [lands])
set [last spot] to (item 7 of [state])
set [i] to 1
repeat 6
  replace item (i) of [bag] with (item ((i) + 7) of [state])
  change [i] by 1
end
set [i] to 1
set [quests done] to 0
repeat 7
  replace item (i) of [quest state] with (item ((i) + 13) of [state])
  change [quests done] by <(item (i) of [quest state]) = 3>
  change [i] by 1
end
set [run time] to (item 21 of [state])
set [nests closed] to (item 6 of [bag])${b(5, `
set [torches] to 0
set [i] to 1
repeat (length of [thing])
  change [torches] by (<(item (i) of [thing kind]) = [L]> * <(item ((i) + 21) of [state]) = 1>)
  change [i] by 1
end`)}
set [speed] to (5 + (1.5 * (item 2 of [bag])))
set [i] to 1
repeat (length of [thing])
  replace item (i) of [thing done] with (item ((i) + 21) of [state])
  change [i] by 1
end

when I receive [self test]
test everything
delete all of [pages]
set [page] to (join (join [Self test: ] (passed)) [ of 4 parts work. Maps, save code, wrong code, path numbers.])
set [typed] to 0
set [after] to [new]
set [mode] to [read]

define test everything :: fast
set [passed] to 0
set [good] to <(length of [map]) = ((wide) * (high))>
change [passed] by (good)
set [coins] to 123
make the code
set [coins] to 0
check the code (code)
if <(good) = 1> then
  read the code (code)
end
change [passed] by <(coins) = 123>
check the code (join [A] (code))
change [passed] by (1 - (good))
set [i] to 1
set [good] to 1
repeat (length of [near])
  if <(item (i) of [near]) > (round)> then
    if <not <<<(item ((i) + 1) of [near]) = ((item (i) of [near]) - 1)> or <(item ((i) - 1) of [near]) = ((item (i) of [near]) - 1)>> or <<(item ((i) + (wide)) of [near]) = ((item (i) of [near]) - 1)> or <(item ((i) - (wide)) of [near]) = ((item (i) of [near]) - 1)>>>> then
      set [good] to 0
    end
  end
  change [i] by 1
end
change [passed] by (good)` },
  }
}

/* ---- Part 5: the Golem, clock, medals and credits ---- */
function golem(k) {
  return {
    Danger: { from: 'Danger', visible: false, vars: { sx: 0, sy: 0, wait: -1 }, sounds: ['Crash Cymbal'], code: `
when green flag clicked
hide

when I start as a clone
set [sx] to ((hero x) + ((slide x) * 8))
set [sy] to ((hero y) + ((slide y) * 8))
set [wait] to 32
switch costume to [mark]

when I receive [draw]
if <(wait) = -1> then
  if <<(boss act) = [slam]> and <(land) = [hall]>> then
    ${at('boss x', 'boss y', -30)}
    set [ghost] effect to (30 + (30 * ([sin] of ((tick) * 30))))
    show
  else
    hide
  end
else
  fall
end

define fall :: fast
if <(mode) = [walk]> then
  change [wait] by -1
end
${at('sx', 'sy', 0)}
set size to (115 - (wait)) %
if <(wait) = 6> then
  switch costume to [rock]
  start sound [Crash Cymbal]
  set [shake] to 4
  if <<([abs] of ((sx) - (hero x))) < 38> and <([abs] of ((sy) - (hero y))) < 30>> then
    set [hit power] to 1
    set [hit x] to (sx)
    set [hit y] to (sy)
  end
end
show
if <(wait) < 1> then
  delete this clone
end` },
    Golem: { from: 'Golem', visible: false, vars: { wait: 0, vx: 0, vy: 0, stun: 0 }, sounds: ['Crash Cymbal', 'Boing', 'Triumph'], code: `
when green flag clicked
hide

when I receive [draw]
if <(land) = [hall]> then
  if <(boss act) = [sleep]> then
    wake up
  end
  if <<(mode) = [walk]> and <(boss life) > 0>> then
    fight
  end
  show me
else
  set [boss act] to [sleep]
  set [boss life] to 0
  if <<(mode) = [credits]> and <(ending) = 1>> then
    set [boss x] to 1400
    set [boss y] to 850
    switch costume to [calm]
    ${at('boss x', 'boss y')}
    show
  else
    hide
  end
end

define wake up :: fast
set [boss x] to 384
set [boss y] to 200
set [boss life] to 60
set [phase] to 1
set [boss act] to [walk]
set [wait] to 80
set [stun] to 0

define fight :: fast
change [wait] by -1
change [stun] by -1
if <(boss act) = [walk]> then
  aim ((0.9) + ((phase) * 0.5))
  step by (vx) (vy)
  if <(wait) < 1> then
    set [boss act] to (item (pick random 1 to (phase)) of [attacks])
    set [wait] to 34
  end
else
  if <(boss act) = [slam]> then
    slam
  end
  if <<(boss act) = [stones]> and <((wait) mod 11) = 0>> then
    create clone of [Danger]
  end
  if <(boss act) = [charge]> then
    if <(wait) > 18> then
      aim 11
    else
      step by (vx) (vy)
    end
  end
  if <(wait) < 1> then
    set [boss act] to [walk]
    set [wait] to (90 - ((phase) * 15))
  end
end
if <touching [Hero] ?> then
  set [hit power] to 1
  set [hit x] to (boss x)
  set [hit y] to ((boss y) - 20)
end
if <<touching [Bubble] ?> and <(stun) < 1>> then
  lose life
end

define aim (pace) :: fast
set [vx] to ((hero x) - (boss x))
set [vy] to ((hero y) - (boss y))
set [vx] to (((vx) / (([sqrt] of (((vx) * (vx)) + ((vy) * (vy)))) + 1)) * (pace))
set [vy] to (((vy) / (([sqrt] of ((((hero x) - (boss x)) * ((hero x) - (boss x))) + ((vy) * (vy)))) + 1)) * (pace))

define step by (dx) (dy) :: fast
if <([abs] of (((boss x) + (dx)) - 384)) < 260> then
  change [boss x] by (dx)
end
if <([abs] of (((boss y) + (dy)) - 310)) < 180> then
  change [boss y] by (dy)
end

define slam :: fast
if <(wait) < 1> then
  start sound [Crash Cymbal]
  set [shake] to 10
  if <([sqrt] of ((((hero x) - (boss x)) * ((hero x) - (boss x))) + (((hero y) - (boss y)) * ((hero y) - (boss y))))) < 125> then
    set [hit power] to 2
    set [hit x] to (boss x)
    set [hit y] to (boss y)
  end
end

define lose life :: fast
set [stun] to 7
change [boss life] by (0 - (power))
start sound [Boing]
if <(boss life) < (60 - ((phase) * 20))> then
  if <(phase) < 3> then
    change [phase] by 1
    set [shake] to 12
    if <((life) + 3) < (life max)> then
      change [life] by 4
    end
    set [boss act] to [walk]
    set [wait] to 50
    set [news] to (item (phase) of [warnings])
    set [note left] to 90
  end
end
if <(boss life) < 0.1> then
  set [boss life] to 0
  set [boss act] to [calm]
  start sound [Triumph]
  broadcast [golem down]
end

define show me :: fast
${at('boss x', 'boss y', 10)}
if <(boss life) = 0> then
  switch costume to [calm]
else
  if <(boss act) = [slam]> then
    switch costume to [slam]
  else
    switch costume to (item (1 + <(stun) > 3>) of [golem looks])
  end
end
if <<(boss act) = [charge]> and <(wait) > 18>> then
  set [color] effect to (25 * <((wait) mod 6) > 2>)
else
  set [color] effect to 0
end
set [brightness] effect to ((stun) * (6 * <(stun) > 0>))
show` },
  }
}
function legend(k) {
  return {
    'Boss Bar': { from: 'Meter', x: 0, y: -158, size: 190, visible: false, code: `
when green flag clicked
hide

when I receive [draw]
if <<(land) = [hall]> and <<(mode) = [walk]> and <(boss life) > 0>>> then
  switch costume to (join [m] ([ceiling] of ((boss life) / 3)))
  show
else
  hide
end` },
    Clock: { from: 'Digit', x: 0, y: 0, visible: false, size: 80, vars: { id: 0 }, code: `
when green flag clicked
make the digits

define make the digits :: fast
hide
set [id] to 0
repeat 7
  change [id] by 1
  go to x: ((160) + ((id) * 11)) y: 134
  create clone of [myself]
end
set [id] to 0

when I receive [draw]
if <(id) = 0> then
  set [clock text] to (join ([floor] of ((run time) / 60)) (join [:] (join (letter 2 of (([floor] of ((run time) mod 60)) + 100)) (join (letter 3 of (([floor] of ((run time) mod 60)) + 100)) (join [.] ([floor] of (((run time) * 10) mod 10)))))))
else
  if <<(item 4 of [settings]) = 1> and <<(mode) = [walk]> and <(id) < ((length of (clock text)) + 1)>>> then
    switch costume to (letter (id) of (clock text))
    show
  else
    hide
  end
end` },
    'End Star': { from: 'Medal', costumes: ['empty', 'gold'], x: -44, y: -100, visible: false, size: 84, vars: { id: 1 }, code: `
when green flag clicked
make the stars

define make the stars :: fast
set [id] to 1
repeat 2
  change [id] by 1
  create clone of [myself]
end
set [id] to 1

when I receive [draw]
if <(mode) = [title]> then
  go to x: (((id) * 44) - 88) y: -100
  switch costume to (item ((item (id) of [endings]) + 1) of [empty or gold])
  show
else
  hide
end` },
    Credits: { from: 'Credits', x: 0, y: 100, visible: false, code: `
when green flag clicked
hide

when I receive [draw]
if <(mode) = [credits]> then
  switch costume to (join [page-] (([floor] of ((idle) / 136)) + 1))
  go to x: 0 y: (130 - (20 * ([cos] of (((idle) mod 136) * 1.32))))
  set [ghost] effect to ((([abs] of (((idle) mod 136) - 68)) - 54) * 7)
  show
else
  hide
end` },
  }
}

// a robot for the last fight: keeps away from red marks, stands in line with the Golem and blows bubbles
export const BOSS = ['is', `Boolean(window.boss = (v, l, all) => {
  if (v('mode') !== 'walk') return Math.floor(v('tick') / 4) % 2 ? ['space'] : []
  const x = v('hero x'), y = v('hero y'), a = v('boss x') - x, b = v('boss y') - y, d = Math.hypot(a, b), act = v('boss act'), w = v('wide'), m = l('map'), W = String(v('walkable')), D = { 'right arrow': [1, 0], 'left arrow': [-1, 0], 'down arrow': [0, 1], 'up arrow': [0, -1] }
  const marks = all('Danger').filter((q) => q.v('wait') > -1).map((q) => [q.v('sx') - x, q.v('sy') - y]), ok = ([p, q]) => W.includes(m[Math.floor((y + q * 34) / 48) * w + Math.floor((x + p * 34) / 48)])
  const flee = (list) => { let best = [], most = -1e9; for (const [k, p] of Object.entries(D)) if (ok(p)) { const q = Math.min(...list.map(([e, f]) => Math.hypot(e - p[0] * 40, f - p[1] * 40))) - (Math.hypot(x + p[0] * 40 - 384, y + p[1] * 40 - 310)) / 1.6; if (q > most) { most = q; best = [k] } } return best }
  if (marks.some(([p, q]) => Math.abs(p) < 52 && Math.abs(q) < 46)) return flee(marks)
  if (d < 95 || (act === 'slam' && d < 165)) return flee([[a, b]])
  if (act === 'charge' && Math.min(Math.abs(a), Math.abs(b)) < 70) return Math.abs(a) > Math.abs(b) ? (ok([0, b > 0 ? -1 : 1]) ? [b > 0 ? 'up arrow' : 'down arrow'] : [b > 0 ? 'down arrow' : 'up arrow']) : ok([a > 0 ? -1 : 1, 0]) ? [a > 0 ? 'left arrow' : 'right arrow'] : [a > 0 ? 'right arrow' : 'left arrow']
  if (Math.abs(a) < 45 && Math.abs(b) < 230) return v('face y') === Math.sign(b) && v('face x') === 0 ? (v('breath') > 14 ? ['space'] : []) : [b > 0 ? 'down arrow' : 'up arrow']
  if (Math.abs(b) < 40 && Math.abs(a) < 230) return v('face x') === Math.sign(a) ? (v('breath') > 14 ? ['space'] : []) : [a > 0 ? 'right arrow' : 'left arrow']
  return Math.abs(a) < Math.abs(b) ? [a > 0 ? 'right arrow' : 'left arrow'] : [b > 0 ? 'down arrow' : 'up arrow']
})`, 'the robot for the last fight is ready']
