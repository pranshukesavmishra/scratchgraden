// Pixel Quest, shared by L1S46 to L1S50: maps, pictures, code and a robot player. Every part is the finished part before plus something new.
import { C, lite, dark, pic, star, heart, rnd } from '../../art/draw.mjs'
import { cast } from '../../art/cast.mjs'
import { things } from '../../art/things.mjs'
const I = C.ink, Z = 30, W = 480, H = 360

/* ---- Maps: 16 columns, 12 rows. # ground, = plank, h ladder, ^ spikes, ~ lava, o coin, x goal, k key, c Chip, j spring, f checkpoint, s slime, d drone up and down, e drone left and right ---- */
const rows = (s) => s.trim().split('\n').map((l) => l.trim().padEnd(16, '.').slice(0, 16))
export const MAPS = {
  1: rows(`................\n................\n......o.o.....x.\n.....=====.#####\nk.o........#####\n====............\n......os.o.....c\n.....=====.....#\n............o.o.\n...........====.\n....o...f...s...\n#####..#########`),
  2: rows(`................\n................\n.x.....o.o......\n####...===.d....\n####.........o..\n............===.\n..k...o..so.....\n.===...====.....\nc..............o\n.............===\n.....o....fo....\n####~~##~~##~###`),
  3: rows(`................\n................\n.x..o.o.........\n####...==h==....\n###......h.....k\n.........h...o..\n..c....s.h..===.\n.===..=====.....\n................\n......o..o......\n.............f.j\n####........####`),
  4: rows(`................\n..k.............\n.....o.do..d..x.\nh==..==.==..####\nh..............#\nh..^..s.^.f.....\n###########.....\n................\n................\n......oo.......c\n...^^.....s.....\n#######~~###~~~~`),
  5: rows(`................\n................\n................\n.......c........\n................\n................\n..o..........o..\n..===......===..\no..............o\n==............==\n................\n################`),
}
const NAMES = ['Green Hills', 'Sunset Canyon', 'Cloud Stairs', 'Crystal Cave', 'Golem Castle']
const LOOK = {
  1: { soil: ['#A87347', '#7A4F30'], dot: ['#C19265', '#6A4328'], top: '#3FB65C', hi: '#A5F296', plank: ['#E8B777', '#B57A3E'], edge: '#7C4F2C' },
  2: { soil: ['#D8794C', '#9C4632'], dot: ['#EFA06E', '#7F3527'], top: '#F2B04E', hi: '#FFE6A6', plank: ['#F0C58A', '#B4713A'], edge: '#7A4420' },
  3: { soil: ['#93A9DE', '#6076B8'], dot: ['#B7C8F0', '#50639F'], top: '#FFFFFF', hi: '#FFFFFF', plank: ['#FFFFFF', '#CFE0FA'], edge: '#8FA6D8' },
  4: { soil: ['#5A4A9E', '#352A6B'], dot: ['#7B69C4', '#2A2158'], top: '#24B8A6', hi: '#8FF7E8', plank: ['#8E7BD8', '#5B49A6'], edge: '#352A6B' },
  5: { soil: ['#7D6FB4', '#4C4180'], dot: ['#9486CC', '#3E3570'], top: '#A797E6', hi: '#DDD3FF', plank: ['#C3A5FF', '#7F5DF9'], edge: '#3C2A86', brick: true },
}

/* ---- Level pictures ---- */
const each = (map, ch, f) => map.forEach((l, y) => [...l].forEach((c, x) => ch.includes(c) && f(x * Z, y * Z, x, y)))
const groundPic = (k) => pic(W, H, (p) => {
  const map = MAPS[k], L = LOOK[k], on = (x, y) => y < 0 || y > 11 || x < 0 || x > 15 || map[y][x] === '#', r = rnd(k * 7 + 3); let d = '', g = ''
  each(map, '#', (X, Y) => { d += `M${X} ${Y}h30v30h-30Z` }); p.path(d, L.soil)
  each(map, '#', (X, Y, x, y) => {
    if (L.brick) p.path(`M${X} ${Y + 15}h30M${X + (y % 2 ? 9 : 21)} ${Y}v15M${X + (y % 2 ? 21 : 9)} ${Y + 15}v15`, null, L.dot[1], 1.8)
    else for (let i = 0; i < 2; i++) p.oval(X + 5 + r() * 20, Y + 13 + r() * 13, 2 + r() * 2.4, 1.5 + r(), L.dot[i])
    if (!on(x - 1, y)) p.rect(X, Y, 3, Z, 0, L.dot[0]); if (!on(x + 1, y)) p.rect(X + 27, Y, 3, Z, 0, L.dot[1]); if (!on(x, y + 1)) p.rect(X, Y + 26, Z, 4, 0, L.dot[1])
    if (!on(x, y - 1) || y === 0) g += L.brick ? `M${X} ${Y}h30v6h-30Z` : `M${X} ${Y}h30v8q-4 7-8 1q-4 7-8 0q-3.500 6-7 0q-3 5-7-1Z`
  })
  p.path(g, L.top); each(map, '#', (X, Y, x, y) => { if (!on(x, y - 1)) p.rect(X, Y, Z, 3.2, 0, L.hi) })
})
const planksPic = (k) => pic(W, H, (p) => { const L = LOOK[k], top = MAPS[k].map((l, y) => [...l].map((c, x) => (c === 'h' && MAPS[k][y - 1][x] !== 'h' ? '=' : c)).join('')); top.forEach((l, y) => { for (const m of l.matchAll(/=+/g)) { const X = m.index * Z, w = m[0].length * Z, Y = y * Z; if (k === 3) { for (let i = 0; i < w / 15; i++) p.circ(X + 8 + i * 15, Y + 9, 8 - (i % 2) * 2, '#C3D8F7') } p.rect(X + 0.5, Y, w - 1, 13, 5, L.plank, L.edge, 1.6).rect(X + 6, Y + 2.6, w - 12, 2.8, 1.4, 'rgba(255,255,255,0.55)'); if (k !== 3) for (let i = 1; i < m[0].length; i++) p.line(X + i * Z, Y + 2, X + i * Z, Y + 11, L.edge, 1.4) } }) })
const ladderPic = (k) => pic(W, H, (p) => { each(MAPS[k], 'h', (X, Y) => { p.rect(X + 5, Y, 20, Z, 0, 'rgba(120,80,40,0.04)'); for (const d of [6, 24]) p.line(X + d, Y + 1, X + d, Y + Z, '#8A5A2C', 4).line(X + d - 1, Y + 1, X + d - 1, Y + Z, '#C98B4C', 1.4); for (const d of [4, 14, 24]) p.line(X + 7, Y + d, X + 23, Y + d, '#E2AE6D', 3.6) }) })
const dangerPic = (k, s) => pic(W, H, (p) => {
  each(MAPS[k], '^', (X, Y) => { for (const d of [1, 10.7, 20.4]) p.poly([[X + d, Y + 30], [X + d + 4.4, Y + 11], [X + d + 8.8, Y + 30]], ['#F6F8FF', '#8E93B8'], I, 1.6) })
  MAPS[k].forEach((l, y) => { for (const m of l.matchAll(/~+/g)) { const X = m.index * Z, w = m[0].length * Z, Y = y * Z + 10; let d = `M${X} ${Y}`; for (let i = 0; i < w / 15; i++) d += `q7.500 ${(i + s) % 2 ? 7 : -7} 15 0`; p.path(d + `V${H}H${X}Z`, ['#FFB13D', '#D92B2B']).path(d, null, '#FFF0A0', 2.6); for (let i = 0; i < w / 30; i++) p.circ(X + 9 + i * 30 + s * 9, Y + 11 - s * 4, 2.4 - s * 0.6, '#FFE27A') } })
})

/* ---- Backdrops ---- */
const cloud = (p, x, y, k, c = 'rgba(255,255,255,0.9)') => p.group(`translate(${x} ${y}) scale(${k})`, () => p.path('M0 20Q0 8 13 9Q17-4 32-1Q46-6 50 9Q66 8 64 21Q63 30 52 30H11Q0 29 0 20Z', c))
const ridge = (p, y, h, c, seed, step) => { const r = rnd(seed); let d = `M0 ${H}V${y}`; for (let x = 0; x < W; x += step) d += `Q${x + step / 2} ${y - h * (0.4 + r() * 0.8)} ${x + step} ${y - h * 0.25 * r()}`; p.path(d + `V${H}Z`, c) }
const peaks = (p, y, h, c, seed, step) => { const r = rnd(seed); let d = `M0 ${H}V${y}`; for (let x = 0; x < W; x += step) { const t = y - h * (0.5 + r() * 0.5); d += `L${x + step * 0.2} ${t}H${x + step * 0.62}L${x + step * 0.85} ${y}H${x + step}` } p.path(d + `V${H}Z`, c) }
const stars = (p, n, seed, max) => { const r = rnd(seed); for (let i = 0; i < n; i++) p.circ(r() * W, r() * max, 0.6 + r() * 1.2, `rgba(255,255,255,${(0.35 + r() * 0.6).toFixed(2)})`) }
const tree = (p, x, y, k, a, b) => p.group(`translate(${x} ${y}) scale(${k})`, () => p.rect(-3, -18, 6, 20, 2, '#8A5A34').circ(0, -30, 16, [a, b]).circ(-9, -22, 10, [a, b]).circ(9, -22, 10, [a, b]))
const flower = (p, x, y, c) => { p.line(x, y, x, y - 8, '#2F9E58', 1.8); for (const a of [0, 72, 144, 216, 288]) p.circ(x + 2.6 * Math.cos(a / 57.3), y - 10 + 2.6 * Math.sin(a / 57.3), 1.8, c); p.circ(x, y - 10, 1.6, '#FFF2B0') }
const crystal = (p, x, y, k, c) => p.group(`translate(${x} ${y}) scale(${k})`, () => p.poly([[-7, 0], [-9, -12], [-4, -20], [0, -11], [-1, 0]], [lite(c, 0.55), c]).poly([[-2, 0], [0, -22], [5, -30], [9, -20], [7, 0]], [lite(c, 0.45), c]).line(5, -28, 4, -4, 'rgba(255,255,255,0.6)', 1.2))
const bush = (p, x, y, a, b) => p.circ(x - 7, y - 4, 6, [a, b]).circ(x + 7, y - 4, 6, [a, b]).circ(x, y - 7, 8, [a, b])
const decor = (p, k, seed, draw) => { const map = MAPS[k], r = rnd(seed); each(map, '#=', (X, Y, x, y) => { if (y > 0 && map[y - 1][x] === '.' && r() > 0.45) draw(X + 6 + r() * 18, Y, r) }) }
const SKY = {
  1: (p) => { p.rect(0, 0, W, H, 0, ['#62BEFF', '#E8F8FF']); p.circ(392, 66, 54, ['rgba(255,246,200,0.75)', 'rgba(255,246,200,0)', 'glow']).circ(392, 66, 23, ['#FFFBE0', '#FFD34D', 'r']); cloud(p, 36, 62, 1.1); cloud(p, 246, 40, 0.8, 'rgba(255,255,255,0.75)'); ridge(p, 250, 90, '#B4DDF7', 3, 96); ridge(p, 278, 70, '#93DDA9', 12, 80); for (const [x, y, s] of [[40, 272, 1], [146, 276, 1.2], [262, 274, 0.9], [372, 276, 1.2], [444, 272, 1]]) tree(p, x, y, s, '#8CE3A2', '#58B97B'); ridge(p, 312, 50, '#6CCB86', 9, 68); decor(p, 1, 5, (x, y, r) => (r() > 0.6 ? bush(p, x, y, '#7BE08E', '#2F9E58') : flower(p, x, y, ['#FF8AD0', '#FFE27A', '#FFFFFF', '#B79BFF'][Math.floor(r() * 4)]))) },
  2: (p) => { p.rect(0, 0, W, H, 0, ['#5A3AA6', '#FFB07A']); p.circ(330, 196, 100, ['rgba(255,226,150,0.6)', 'rgba(255,226,150,0)', 'glow']).circ(330, 196, 36, ['#FFF6CF', '#FFB84D', 'r']); cloud(p, 60, 64, 1, 'rgba(255,214,220,0.45)'); cloud(p, 210, 96, 0.8, 'rgba(255,214,220,0.4)'); peaks(p, 262, 120, '#C9658A', 4, 120); peaks(p, 292, 86, '#A5497A', 8, 96); ridge(p, 322, 40, '#7E3568', 5, 80); decor(p, 2, 8, (x, y, r) => (r() > 0.55 ? p.group(`translate(${x} ${y})`, () => p.path('M0 0V-22M0-8h-7v-7M0-12h7v-6', null, '#1F7F5C', 5.500).path('M-1 0V-21M-1-8', null, '#4FC27A', 1.6)) : p.oval(x, y - 2, 6, 4, ['#E9A07A', '#A9543C']))) },
  3: (p) => { p.rect(0, 0, W, H, 0, ['#2F7BF0', '#D6F0FF']); p.circ(90, 58, 60, ['rgba(255,255,255,0.7)', 'rgba(255,255,255,0)', 'glow']).circ(90, 58, 20, ['#FFFFFF', '#FFF0B8', 'r']); for (const [x, y, s] of [[300, 96, 0.8], [402, 150, 0.6], [196, 176, 0.5]]) p.group(`translate(${x} ${y}) scale(${s})`, () => p.path('M-46 0H46Q30 40 0 52Q-34 38-46 0Z', ['#8FA6DE', '#6E86C8']).rect(-48, -6, 96, 10, 5, '#A8F0B0').circ(-16, -18, 12, ['#8CE3A2', '#58B97B']).circ(2, -22, 15, ['#8CE3A2', '#58B97B'])); for (let i = 0; i < 9; i++) cloud(p, i * 62 - 40, 292 + (i % 3) * 12, 1.7, 'rgba(255,255,255,0.75)'); p.rect(0, 336, W, 24, 0, 'rgba(255,255,255,0.8)'); decor(p, 3, 14, (x, y, r) => { if (r() > 0.4) flower(p, x, y, ['#FF8AD0', '#FFE27A', '#8FD8FF'][Math.floor(r() * 3)]) }) },
  4: (p) => { p.rect(0, 0, W, H, 0, ['#191140', '#43317F']); const r = rnd(31); p.circ(120, 190, 130, ['rgba(56,189,248,0.24)', 'rgba(56,189,248,0)', 'glow']).circ(380, 110, 120, ['rgba(255,106,198,0.20)', 'rgba(255,106,198,0)', 'glow']); for (let i = 0; i < 16; i++) { const x = r() * W, k = 20 + r() * 44; p.poly([[x - 13, 0], [x + 13, 0], [x, k]], i % 2 ? '#241A55' : '#2C2063') } ridge(p, 330, 90, '#241A55', 6, 74); for (const [x, y, s, c] of [[50, 330, 1.2, C.sky], [196, 330, 1.5, C.violet], [318, 330, 1.2, C.pink], [452, 330, 1.6, C.sky], [250, 180, 0.9, C.mint], [150, 180, 1, C.pink]]) crystal(p, x, y, s, c); decor(p, 4, 6, (x, y, q) => (q() > 0.5 ? crystal(p, x, y, 0.45, [C.sky, C.pink, C.mint][Math.floor(q() * 3)]) : p.rect(x - 1.5, y - 7, 3, 7, 1, '#E9E0FF').path(`M${x - 7} ${y - 6}q7-11 14 0Z`, [C.pink, '#C8297F']))) },
  5: (p) => { p.rect(0, 0, W, H, 0, ['#241046', '#6A2B72']); for (let y = 0; y < 11; y++) for (let x = 0; x < 9; x++) p.rect(x * 60 - (y % 2) * 30 + 1, y * 30 + 1, 57, 27, 3, 'rgba(255,255,255,0.035)'); for (const x of [120, 240, 360]) { p.path(`M${x - 30} 214V104Q${x - 30} 70 ${x} 66Q${x + 30} 70 ${x + 30} 104V214Z`, ['#0F0B34', '#5A3FA8'], '#8F7BC4', 5); for (const [a, b] of [[-12, 120], [10, 96], [4, 160], [-16, 180], [16, 140]]) p.circ(x + a, b, 1.3, '#FFFFFF'); p.line(x, 70, x, 212, '#8F7BC4', 3) } p.circ(244, 108, 11, '#FFF1C0'); for (const x of [58, 422]) { p.rect(x - 15, 60, 30, 272, 3, ['#8F7BC4', '#54438A']).rect(x - 22, 50, 44, 14, 4, '#B3A2E6').rect(x - 22, 318, 44, 14, 4, '#B3A2E6'); p.circ(x, 118, 40, ['rgba(255,190,90,0.55)', 'rgba(255,190,90,0)', 'glow']).path(`M${x - 5} 134h10l-2 14h-6Z`, '#5E3A1E').path(`M${x} 98q12 16 6 28q-6 8-12 0q-6-12 6-28Z`, ['#FFF0A0', '#FF7A2E']) } for (const x of [180, 300]) p.path(`M${x - 13} 62h26v62l-13-12l-13 12Z`, [C.pink, '#A8246E']).poly(star(x, 86, 8), C.gold) },
  0: (p) => { p.rect(0, 0, W, H, 0, ['#3D2A92', '#FF9BB4']); stars(p, 46, 4, 150); p.circ(240, 250, 190, ['rgba(255,236,180,0.75)', 'rgba(255,236,180,0)', 'glow']); cloud(p, 20, 120, 1.1, 'rgba(255,225,240,0.5)'); cloud(p, 390, 90, 1, 'rgba(255,225,240,0.5)'); ridge(p, 270, 96, '#8A58C4', 3, 96); ridge(p, 296, 60, '#5E3FA8', 12, 80); ridge(p, 322, 40, '#45B07A', 9, 68); p.rect(0, 322, W, 38, 0, ['#A87347', '#7A4F30']); let d = ''; for (let x = 0; x < W; x += 30) d += `M${x} 320h30v9q-4 7-8 1q-4 7-8 0q-3.500 6-7 0q-3 5-7-1Z`; p.path(d, '#3FB65C').rect(0, 320, W, 3.2, 0, '#A5F296'); for (const [x, k] of [[26, 1.2], [456, 1.3]]) tree(p, x, 322, k, '#74E08C', '#279A55'); for (const [x, c] of [[70, '#FF8AD0'], [96, '#FFE27A'], [402, '#FFFFFF'], [424, '#FF8AD0']]) flower(p, x, 321, c) },
}
const holes = (k) => (p) => { SKY[k](p); if (k !== 3) [...MAPS[k][11]].forEach((c, x) => { if (c !== '#') p.rect(x * Z, 316, Z, 44, 0, ['rgba(24,12,70,0)', 'rgba(24,12,70,0.75)']) }) }
export const scenes = (n) => Object.fromEntries([...Array.from({ length: n }, (_, i) => ['World ' + (i + 1), pic(W, H, holes(i + 1))]), ['Evening', pic(W, H, SKY[0])]])

/* ---- Pixel with three more poses and two hit boxes, the Golem with more moods ---- */
const back = (s) => pic(68, 92, (p) => { const up = s ? 14 : 24, lo = s ? 24 : 14; p.line(20, 50, 13, up, I, 11).line(20, 50, 13, up, C.violet, 6).circ(13, up, 5, lite(C.violet, 0.45), I, 2.5).line(48, 50, 55, lo, I, 11).line(48, 50, 55, lo, C.violet, 6).circ(55, lo, 5, lite(C.violet, 0.45), I, 2.5); for (const [x, y] of [[27, s ? 80 : 74], [41, s ? 74 : 80]]) p.line(x, 64, x, y, I, 11).line(x, 64, x, y, C.violet, 6).rect(x - 7, y - 3, 14, 9, 4.5, [lite(C.pink, 0.2), '#E23FA4'], I, 2.5); p.rect(20, 40, 28, 28, 10, ['#FFFFFF', '#CFC2FF'], I, 3).rect(27, 47, 14, 13, 4, lite(C.violet, 0.5), I, 2); p.line(34, 14, 34, 5, I, 4).circ(34, 5, 4.5, C.gold, I, 2.5).rect(11, 11, 46, 34, 16, [lite(C.violet, 0.3), '#6440E6'], I, 3).path('M18 20Q26 14 38 14', null, '#FFFFFF', 3.5) }, 34, 48)
const idle = cast.Pixel.costumes['pixel-idle'], blink = pic(68, 92, (p) => { p.defs = idle.defs; p.raw(idle.body.replace(/<ellipse[^>]*#7CF5FF[^>]*>/g, '')); p.line(33, 28, 39, 28, '#7CF5FF', 2.6).line(44, 28, 50, 28, '#7CF5FF', 2.6) }, 34, 48)
const box = pic(68, 92, (p) => p.rect(16, 13, 36, 72, 0, '#FF00FF'), 34, 48), feet = pic(68, 92, (p) => p.rect(20, 79, 28, 6, 0, '#FF00FF'), 34, 48)
const golem = ({ mood = 'calm', up = 0, step = 0, sit = 0 }) => pic(200, 176, (p) => p.group(`translate(25 ${24 + sit})`, () => {
  const c = mood === 'hurt' ? '#C9657A' : '#7A76A3', hot = mood === 'angry' ? C.orange : mood === 'happy' ? C.mint : C.sky
  p.oval(75, 142 - sit, 56, 7, 'rgba(20,10,50,0.3)')
  for (const s of [-1, 1]) p.group(`translate(75 0) scale(${s} 1)`, () => { const q = step * s; p.rect(12, 104 - Math.max(0, q) * 6 - sit * 0.7, 26, 36 - sit * 0.3, 9, [lite(c, 0.12), dark(c, 0.2)], I, 3.5); p.group(`rotate(${up * -148 + q * 9} 44 64)`, () => p.rect(40, 54, 24, 46, 11, [lite(c, 0.2), dark(c, 0.15)], I, 3.5).rect(37, 90, 32, 30, 12, [lite(c, 0.25), dark(c, 0.2)], I, 3.5)) })
  p.path('M36 52Q40 26 75 24Q110 26 114 52L108 106Q75 122 42 106Z', [lite(c, 0.28), dark(c, 0.18)], I, 4).path('M58 88l12-8 6 10 14-8', null, hot, 4).path('M48 70l8 4M102 66l-8 6', null, dark(c, 0.35), 3).rect(48, 10, 54, 40, 14, [lite(c, 0.32), c], I, 4)
  if (mood === 'hurt') p.path('M58 24l10 9M68 24l-10 9M82 24l10 9M92 24l-10 9', null, '#FFFFFF', 4)
  else if (mood === 'dizzy') { for (const x of [64, 86]) p.circ(x, 29, 7, '#FFFFFF', I, 2.6).path(`M${x - 3} 29a3 3 0 1 1 3 3`, null, I, 2.2); for (const [x, y] of [[44, 2], [75, -10], [106, 2]]) p.poly(star(x, y, 8), C.gold, I, 2) }
  else if (mood === 'happy') p.path('M57 31Q63 23 69 31M81 31Q87 23 93 31', null, I, 4)
  else { p.path(mood === 'calm' ? 'M58 28h12M80 28h12' : 'M56 23l14 7M94 23l-14 7', null, I, 4); p.circ(64, 33, 4.5, hot).circ(86, 33, 4.5, hot) }
  p.path(mood === 'happy' ? 'M62 39Q75 50 88 39' : mood === 'dizzy' ? 'M64 43q5-5 11 0t11 0' : mood === 'angry' ? 'M62 44Q75 38 88 44' : 'M63 43h24', null, I, 4)
}), 100, 114)

/* ---- Cards, buttons and small things ---- */
const put = (p, q, x, y, k = 1, turn = 0) => { p.defs += q.defs; p.group(`translate(${x} ${y}) rotate(${turn}) scale(${k}) translate(${-q.cx} ${-q.cy})`, () => p.raw(q.body)) }
const Px = cast.Pixel.costumes, T = things
const panel = (p, x, y, w, h) => p.rect(x, y + 6, w, h, 24, 'rgba(20,8,50,0.45)').rect(x, y, w, h, 24, ['#FFFFFF', '#E9E1FF'], C.violet, 5)
const title = (p, s, x, y, size, f = ['#FFF3B0', '#FFB92E'], edge = '#5A2A9E', sw = 5) => p.text(s, x, y + 4, size, 'rgba(30,10,70,0.55)', { stroke: 'rgba(30,10,70,0.55)', sw }).text(s, x, y, size, f, { stroke: edge, sw })
const key = (p, s, x, y, w = 34) => p.rect(x - w / 2, y - 15, w, 33, 8, '#8E7BD8').rect(x - w / 2, y - 17, w, 31, 8, ['#FFFFFF', '#DCD2FF'], I, 2.4).text(s, x, y + 5, 19, C.deep)
const arrow = (p, x, y, a) => { key(p, '', x, y); p.group(`translate(${x} ${y - 1}) rotate(${a})`, () => p.path('M-7 4L0-6L7 4Z', C.deep, C.deep, 3)) }
const logo = (p, y) => { p.poly(star(240, y + 12, 104, 0.5, 5), ['#FFF6CF', '#FFC83D'], '#B36A00', 5).poly(star(240, y + 12, 80, 0.5, 5), 'rgba(255,255,255,0.35)'); title(p, 'PIXEL', 240, y + 6, 88, ['#FFFFFF', '#BFE9FF'], '#4B2FB8', 7); title(p, 'QUEST', 240, y + 78, 88, ['#FFE27A', '#FF8A3D'], '#8A1F6B', 7) }
const CARD = {
  title: (p) => { logo(p, 92); p.rect(118, 192, 244, 30, 15, 'rgba(30,12,80,0.7)').text('Five lands. One lost star.', 240, 213, 18, '#FFFFFF') },
  title4: (p) => { logo(p, 92); p.rect(118, 192, 244, 30, 15, 'rgba(30,12,80,0.7)').text('Four lands. One lost star.', 240, 213, 18, '#FFFFFF') },
  help: (p) => { panel(p, 40, 26, 400, 262); title(p, 'How to play', 240, 66, 36, ['#FFFFFF', '#E6DCFF'], '#5A35D6', 4); arrow(p, 76, 104, -90); arrow(p, 114, 104, 90); p.text('Walk', 144, 110, 20, I, { align: 'start' }); key(p, 'space', 96, 148, 70); p.text('Jump. Hold for a high jump.', 144, 154, 20, I, { align: 'start' }); arrow(p, 76, 192, 0); arrow(p, 114, 192, 180); p.text('Climb a ladder', 144, 198, 20, I, { align: 'start' }); key(p, 'P', 330, 192); p.text('Pause', 354, 198, 20, I, { align: 'start' }); put(p, T['Room Key'].costumes.gold, 84, 240, 0.8); p.text('Opens the door', 112, 246, 17, I, { align: 'start' }); put(p, cast.Slime.costumes['slime-a'], 262, 240, 0.6); p.text('Jump on top', 286, 246, 17, I, { align: 'start' }); put(p, cast.Chip.costumes['chip-a'], 84, 270, 0.5); p.text('Lost friend: find Chip in each land', 112, 274, 17, I, { align: 'start' }); },
  pause: (p) => { p.rect(0, 0, W, H, 0, 'rgba(24,10,60,0.55)'); panel(p, 130, 126, 220, 152); title(p, 'Pause', 240, 186, 46, ['#FFFFFF', '#E6DCFF'], '#5A35D6', 4.5); p.text('Take a breath. P goes on.', 240, 224, 16, I) },
  won: (p) => { p.rect(0, 0, W, H, 0, 'rgba(24,10,60,0.45)'); panel(p, 84, 76, 312, 202); title(p, 'Level clear!', 240, 124, 42, ['#FFF3B0', '#FFB92E'], '#5A2A9E', 4.5); for (const [x, s] of [[150, 'Goal'], [240, 'All coins'], [330, 'Chip']]) p.circ(x, 176, 31, '#D8CCFA').text(s, x, 226, 17, C.deep);  },
  over: (p) => { p.rect(0, 0, W, H, 0, 'rgba(24,10,60,0.6)'); panel(p, 104, 60, 272, 218); title(p, 'Oh no!', 240, 112, 46, ['#FFFFFF', '#FFC9DA'], '#B2174A', 4.5); put(p, Px['pixel-hurt'], 162, 180, 0.95, -8); for (const [i, x] of [226, 262, 298].entries()) p.path(heart(x + 20, 158, 12 - i * 0), 'rgba(75,47,184,0.18)', C.deep, 2.4); p.text('No hearts left.', 284, 200, 18, I).text('Try this land again!', 284, 224, 16, C.deep) },
  end4: (p, n) => { title(p, 'YOU DID IT!', 240, 96, 58, ['#FFF6CF', '#FFB92E'], '#8A1F6B', 6); p.rect(116, 114, 248, 32, 16, 'rgba(30,12,80,0.72)').text(['', '', 'Two', 'Three', 'Four'][n] + ' lands explored!', 240, 136, 20, '#FFFFFF') },
  end: (p) => { title(p, 'THE STAR IS BACK!', 240, 84, 46, ['#FFF6CF', '#FFB92E'], '#8A1F6B', 5.5); p.rect(86, 100, 308, 28, 14, 'rgba(30,12,80,0.72)').text('Find all 5 friends for the golden ending.', 240, 119, 14.5, '#FFE27A').poly(star(240, 184, 40, 0.5, 5), ['#FFF6CF', '#FFC83D'], '#B36A00', 4) },
  gold: (p) => { title(p, 'GOLDEN ENDING!', 240, 84, 50, ['#FFFFFF', '#FFC83D'], '#B2174A', 5.5); p.rect(86, 100, 308, 28, 14, 'rgba(30,12,80,0.72)', '#FFC83D', 2).text('The star and all five friends are home.', 240, 119, 14.5, '#FFE27A').circ(240, 184, 80, ['rgba(255,240,170,0.9)', 'rgba(255,240,170,0)', 'glow']).poly(star(240, 184, 46, 0.5, 5), ['#FFFFFF', '#FFC83D'], '#B36A00', 4) },
  credits: (p) => { panel(p, 90, 30, 300, 262); title(p, 'Pixel Quest', 240, 76, 38, ['#FFFFFF', '#E6DCFF'], '#5A35D6', 4.5); for (const [i, [a, b]] of [['Story and code', 'You!'], ['Lands and heroes', 'GradeNext'], ['Tested by', 'your friends'], ['Thanks for playing', '']].entries()) p.text(a, 240, 112 + i * 44, 17, C.deep).text(b, 240, 132 + i * 44, 22, I); p.path(heart(240, 262, 11), [lite(C.red, 0.3), C.red], I, 2.4) },
  demo: (p) => { p.rect(148, 40, 184, 30, 15, 'rgba(30,12,80,0.78)', '#FFC83D', 2.5).text('DEMO  press space', 240, 61, 18, '#FFE27A') },
}
const card = (c, n = 0) => pic(W, H, (p) => CARD[c](p, n))
const banner = (k) => pic(480, 84, (p) => { const c = ['#2F9E58', '#C9503F', '#3B7DE0', '#5B49C6', '#A8246E'][k - 1]; p.path('M0 14H480V70H0Z', [lite(c, 0.12), dark(c, 0.25)]).rect(0, 14, 480, 4, 0, 'rgba(255,255,255,0.55)').rect(0, 66, 480, 4, 0, 'rgba(0,0,0,0.25)').text('LEVEL ' + k, 240, 34, 17, '#FFF3B0'); title(p, NAMES[k - 1], 240, 61, 33, '#FFFFFF', dark(c, 0.55), 3) })
const at100 = (q, k, cy = q.cy) => pic(Math.ceil(q.w * k) + 2, Math.ceil(q.h * k) + 2, (p) => { p.defs += q.defs; p.group(`translate(1 1) scale(${k})`, () => p.raw(q.body)) }, q.cx * k + 1, cy * k + 1)
const pill = (p, x, w) => p.rect(x, 3, w, 23, 11.5, 'rgba(28,14,70,0.72)', 'rgba(255,255,255,0.35)', 1.4)
const hud = (kind) => pic(480, 28, (p) => { if (kind === 'big') { pill(p, 6, 70); pill(p, 152, 40); p.group('translate(172 14.5) scale(0.6)', () => { p.path('M-2 0H18M10 0V7M16 0V5', null, 'rgba(255,255,255,0.35)', 5).circ(-9, 0, 8, undefined, 'rgba(255,255,255,0.35)', 5) }) } if (kind === 'title') pill(p, 330, 60); if (kind === 'title') p.text('BEST', 360, 20.500, 15, '#FFE27A'); pill(p, 82, 62); put(p, T['Gold Coin'].costumes['coin-1'], 97, 14.5, 0.5); pill(p, 398, 76); p.circ(414, 14.5, 7, '#FFFFFF', '#FFC83D', 2.2).path('M414 10V14.5L417 16.5', null, C.deep, 1.8) })
const spring = (s) => pic(32, 44, (p) => { const t = [22, 31, 6][s]; p.rect(4, 37, 24, 6, 2.5, [lite(C.slate, 0.3), C.slate], I, 1.8).path(`M8 36L24 ${36 - (36 - t) * 0.33}L8 ${36 - (36 - t) * 0.66}L24 ${t + 3}`, null, '#C9C6E6', 3).rect(2, t - 4, 28, 7, 3.5, [lite(C.pink, 0.3), C.pink], I, 1.8) }, 16, 29)
const flag = (s, c = C.pink) => pic(44, 58, (p) => p.line(12, 6, 12, 57, I, 6).line(12, 6, 12, 56, '#F4F1FF', 3).path(s ? 'M13 8Q22 4 30 9T41 9Q38 16 41 25Q32 28 25 24T13 25Z' : 'M13 8Q22 12 30 8T41 11Q39 17 41 26Q32 22 25 26T13 25Z', [lite(c, 0.3), c], I, 2).circ(12, 5, 3.6, C.gold, I, 1.8), 14, 43)
const door = (open) => pic(44, 56, (p) => { p.path('M2 56V22Q2 2 22 2Q42 2 42 22V56Z', ['#B3A2E6', '#6E5FA6'], I, 2.4).path('M8 56V23Q8 8 22 8Q36 8 36 23V56Z', open ? ['#FFF6CF', '#FFC83D'] : ['#B97A45', '#8A5530'], I, 2.2); if (open) p.circ(22, 32, 13, ['rgba(255,255,255,0.95)', 'rgba(255,255,255,0)', 'glow']); else p.path('M17 9V55M27 9V55', null, '#6E4320', 1.8).circ(22, 34, 6.5, C.gold, I, 1.8).circ(22, 33, 1.8, I).line(22, 34, 22, 37, I, 1.8) }, 22, 41)
const post = (on) => pic(36, 46, (p) => p.rect(15, 8, 5, 37, 2, ['#FFFFFF', '#B7AFD6'], I, 1.8).circ(17.5, 9, 8, on ? ['#FFFBE0', '#FFC83D', 'r'] : ['#8A86A8', '#57537A', 'r'], I, 2).raw(on ? `<circle cx="17.500" cy="9" r="12" fill="none" stroke="#FFE27A" stroke-width="1.6" stroke-dasharray="3 5"/>` : ''), 18, 31)
const ferry = pic(90, 16, (p) => p.rect(1.5, 1.5, 87, 12, 6, ['#FFE27A', '#F5A81C'], I, 2).rect(8, 4, 74, 2.6, 1.3, 'rgba(255,255,255,0.7)').path('M24 7.500l-6 0M66 7.500l6 0', null, '#9A5B00', 2.4).circ(45, 7.5, 3, C.pink, I, 1.4), 45, 8)
export const art = (n, part) => {
  const L = Array.from({ length: n }, (_, i) => i + 1), lv = (f, s = '') => Object.fromEntries(L.map((k) => ['level-' + k + s, f(k)]))
  return {
    'Quest Ground': { costumes: lv(groundPic) }, 'Quest Planks': { costumes: lv(planksPic) }, 'Quest Ladder': { costumes: lv(ladderPic) },
    'Quest Danger': { costumes: { ...lv((k) => dangerPic(k, 0), 'a'), ...lv((k) => dangerPic(k, 1), 'b') } },
    Hero: { costumes: { ...Px, 'pixel-blink': blink, 'pixel-climb1': back(0), 'pixel-climb2': back(1), box, feet } },
    'Quest Things': { costumes: { o: at100(T['Gold Coin'].costumes['coin-1'], 0.62), x: part < 3 ? flag(0) : door(0), open: door(1), j: spring(0), k: at100(T['Room Key'].costumes.gold, 0.7), c: at100(cast.Chip.costumes['chip-a'], 0.52), f: post(0), lit: post(1) } },
    'Quest Foe': { costumes: { s1: at100(cast.Slime.costumes['slime-a'], 0.56, 34), s2: at100(cast.Slime.costumes['slime-b'], 0.56, 34), d1: at100(cast.Drone.costumes['drone-a'], 0.52), d2: at100(cast.Drone.costumes['drone-b'], 0.52) } },
    'Quest Banner': { costumes: Object.fromEntries(L.map((k) => ['banner-' + k, banner(k)])) }, 'Quest Bar': { costumes: { play: hud('big'), small: hud('small'), title: hud('title'), end: hud('small') } }, 'Quest Ferry': { costumes: { ferry } },
    'Quest Golem': { costumes: { calm: golem({}), 'walk-1': golem({ mood: 'angry', step: 1 }), 'walk-2': golem({ mood: 'angry', step: -1 }), up: golem({ mood: 'angry', up: 1 }), down: golem({ mood: 'angry', up: 0.12 }), dizzy: golem({ mood: 'dizzy' }), hurt: golem({ mood: 'hurt', up: 0.4 }), happy: golem({ mood: 'happy', sit: 14 }) } },
    'Quest Card': { costumes: { title: card(n > 4 ? 'title' : 'title4'), help: card('help'), pause: card('pause'), won: card('won'), over: card('over'), end: n > 4 ? card('end') : card('end4', n), ...(n > 4 ? { gold: card('gold') } : {}), credits: card('credits'), demo: card('demo') } },
    'Quest Drift': { costumes: { cloud: pic(74, 42, (p) => cloud(p, 5, 7, 1, '#FFFFFF')), glow: pic(40, 40, (p) => p.circ(20, 20, 19, ['rgba(190,255,245,0.95)', 'rgba(120,220,255,0)', 'glow']).circ(20, 20, 4, '#FFFFFF')) } },
    'Quest Spark': { costumes: { star: pic(22, 22, (p) => p.poly(star(11, 11, 9), C.gold, '#B36A00', 1.4)), dust: pic(24, 24, (p) => p.circ(12, 12, 10, 'rgba(255,255,255,0.8)')), chip: pic(18, 18, (p) => p.poly([[3, 5], [11, 2], [16, 9], [9, 16], [2, 12]], ['#B9B0D8', '#6F668F'], I, 1.6)) } },
  }
}

/* ---- Code. n = part 1 to 5. S joins scripts and drops empty lines, on(test, text) adds lines only in some parts ---- */
const S = (...l) => l.filter(Boolean).map((s) => s.split('\n').filter((x) => x.trim()).join('\n')).join('\n\n')
const on = (ok, text, other = '') => (ok ? text : other)
const evening = 'when backdrop switches to [Evening]\nhide'
const setOut = `define set out (marks) :: fast
set [copy] to 1
set [row] to 0
repeat 12
  set [col] to 0
  repeat 16
    set [kind] to (letter ((col) + 1) of (item (((((level) - 1) * 12) + (row)) + 1) of [map]))
    if <(marks) contains (kind) ?> then
      go to x: (((col) * 30) - 225) y: (165 - ((row) * 30))
      create clone of [myself]
    end
    change [col] by 1
  end
  change [row] by 1
end
set [copy] to 0`
const oldGone = 'if <(copy) = 1> then\n  delete this clone\nend', goneAtNight = 'when backdrop switches to [Evening]\n' + oldGone
const TUNE = [72, 67, 69, 72, 76, 74, 72, 69, 67, 64, 67, 69, 72, 74, 76, 72, 74, 71, 67, 69, 71, 74, 72, 67]

const stageGive = (n) => S(on(n > 3, `
when green flag clicked
set volume to 35 %
forever
  set [note] to 1
  repeat (length of [tune])
    play note (item (note) of [tune]) for 0.5 beats
    change [note] by 1
  end
end`), on(n > 3, `
when [m] key pressed
set volume to (35 - (volume)) %`))
const director = (n) => S(n < 4 ? `
when green flag clicked
set [level] to 1
set [ticks] to 0
set [total] to 0
repeat until <(level) > (levels)>
  play level
  change [level] by 1
end
switch backdrop to [Evening]
set [coins] to (total)
show screen [end]
start sound [Triumph]` : `
when green flag clicked
forever
  switch backdrop to [Evening]
  ${on(n > 4, 'set [ticks] to (best time)')}
  show screen [title]
  ${on(n > 4, `reset timer
  wait until <<(go) = 1> or <<(timer) > 12> and <(mode) = [title]>>>
  if <(go) = 1> then
    play the quest
  else
    show the demo
  end`, `wait until <(go) = 1>
  play the quest`)}
end`, `
define show screen (name)
set [run] to 0
set [go] to 0
set [mode] to (name)
broadcast [screen]`, `
define build level
switch backdrop to (join [World ] (level))
set [coins] to 0
${on(n > 2, 'set [has key] to 0\nset [chip] to 0\nset [hearts] to 3\nset [start x] to -212\nset [start y] to -133')}
broadcast [build]
show screen [ready]`, `
define play level
build level
broadcast [new level]
wait 1.5 seconds
${n < 4 ? `repeat until <(mode) = [won]>
  set [mode] to [play]
  set [run] to 1
  wait until <not <(mode) = [play]>>
  wait 0.6 seconds
  if <(mode) = [${n > 2 ? 'over' : 'fell'}]> then
    build level
  end
end
change [total] by (coins)
start sound [Win]
${on(n > 2, 'change [friends] by (chip)')}
show screen [won]
${on(n > 2, 'wait until <(go) = 1>', 'wait 1.5 seconds')}` : `set [mode] to [play]
set [run] to 1
wait until <<(mode) = [won]> or <(mode) = [over]>>
wait 0.6 seconds
if <(mode) = [won]> then
  start sound [Win]
else
  start sound [Lose]
end
show screen (mode)
wait 1 seconds
set [go] to 0
wait until <(go) = 1>
if <(mode) = [won]> then
  change [total] by (coins)
  change [friends] by (chip)
  change [level] by 1
end`}`, on(n > 3, `
define play the quest
set [level] to 1
set [ticks] to 0
set [total] to 0
set [friends] to 0
repeat until <(level) > (levels)>
  play level
end
${on(n > 4, `if <<(best time) = 0> or <(ticks) < (best time)>> then
  set [best time] to (ticks)
end`)}
switch backdrop to [Evening]
set [coins] to (total)
show screen [end]
start sound [Triumph]
wait 1 seconds
set [go] to 0
wait until <(go) = 1>
${on(n > 4, 'show screen [credits]\nwait until <(go) = 1>')}`), on(n > 4, `
define show the demo
set [level] to 1
build level
show screen [demo]
set [run] to 1
wait until <<(go) = 1> or <not <(mode) = [demo]>>>`), on(n > 3, `
when [p] key pressed
if <(mode) = [play]> then
  show screen [pause]
end`))

const pixel = (n) => S(`
when I receive [build]
set [x speed] to 0
set [y speed] to 0
set [ready] to 0
${on(n > 1, 'set [bounce] to 0\nset [climb] to 0\nset [riding] to 0')}
${on(n > 2, 'set [blink] to 0\nclear graphic effects')}
${on(n > 3, 'set [hit] to 0\nset size to 46 %')}
${on(n > 4, 'set [frame] to 0')}
point in direction 90
go to x: ${on(n > 2, '(start x) y: (start y)', '-212 y: -133')}
switch costume to [pixel-idle]
show
forever
  if <(run) = 1> then
    change [ticks] by 1
    one step
  end
end`, `
define one step :: fast
switch costume to [box]
read the keys
${on(n > 1, 'feel the ladder')}
jump
${on(n > 1, `if <(climb) = 1> then
  change y by ((climb key) * 3)
  set [y speed] to 0
  set [air] to 0
else
  run
  if <(riding) = 1> then
    ride the ferry
  else
    fall
  end
end`, 'run\nfall')}
look for danger
pick a picture`, `
define read the keys :: fast
set [walk] to 0
set [jump key] to 0
${on(n > 1, 'set [climb key] to 0')}
${on(n > 4, `if <(mode) = [demo]> then
  read the tape
  stop [this script]
end`)}
if <key [right arrow] pressed?> then
  change [walk] by 1
end
if <key [left arrow] pressed?> then
  change [walk] by -1
end
${on(n > 1, `if <key [up arrow] pressed?> then
  change [climb key] by 1
end
if <key [down arrow] pressed?> then
  change [climb key] by -1
end`)}
if <key [space] pressed?> then
  set [jump key] to 1
end`, on(n > 4, `
define read the tape :: fast
change [frame] by 1
set [now] to (letter ([ceiling] of ((frame) / 3)) of (tape))
if <<(now) = [r]> or <(now) = [j]>> then
  set [walk] to 1
end
if <<(now) = [l]> or <(now) = [k]>> then
  set [walk] to -1
end
if <<(now) = [j]> or <(now) = [k]>> then
  set [jump key] to 1
end`), n > 1 ? `
define run :: fast
if <(walk) = 0> then
  set [x speed] to ((x speed) * 0.7)
else
  set [x speed] to (((x speed) * 0.8) + (walk))
  point in direction ((walk) * 90)
end
change x by (x speed)
bump into walls` : `
define run :: fast
set [x speed] to ((walk) * 5)
if <not <(walk) = 0>> then
  point in direction ((walk) * 90)
end
change x by (x speed)
bump into walls`, `
define bump into walls :: fast
repeat 6
  if <touching [Ground] ?> then
    if <(x speed) > 0> then
      change x by -1
    else
      change x by 1
    end
  end
end`, `
define jump :: fast
if <(jump key) = 0> then
  set [ready] to 1
  ${on(n > 1, `if <<(rising) = 1> and <(y speed) > 5>> then
    set [y speed] to 5
  end`)}
else
  if <<(ready) = 1> and <(air) < ${n > 1 ? 5 : 1}>> then
    set [ready] to 0
    set [y speed] to 13
    set [air] to 5
    ${on(n > 1, 'set [rising] to 1\n    set [climb] to 0\n    set [riding] to 0')}
    start sound [Jump]
  end
end`, `
define fall :: fast
change [y speed] by -1
if <(y speed) < -11> then
  set [y speed] to -11
end
change [air] by 1
switch costume to [feet]
change y by 6
feel the planks
set [inside] to (plank)
change y by ((y speed) - 6)
feel the planks
if <<(plank) = 1> and <<(inside) = 0> and <(y speed) < 0>>> then
  ${on(n > 1, `if <touching [Ferry] ?> then
    set [riding] to 1
    set [ferry x] to ([x position] of [Ferry])
  end`)}
  repeat until <(plank) = 0>
    change y by 1
    feel the planks
  end
  land
end
switch costume to [box]
if <touching [Ground] ?> then
  if <(y speed) > 0> then
    repeat until <not <touching [Ground] ?>>
      change y by -1
    end
    set [y speed] to 0
  else
    repeat until <not <touching [Ground] ?>>
      change y by 1
    end
    land
  end
end`, `
define feel the planks :: fast
set [plank] to 0
if <${on(n > 1, '<touching [Planks] ?> or <touching [Ferry] ?>', 'touching [Planks] ?')}> then
  set [plank] to 1
end`, `
define land :: fast
set [y speed] to 0
set [air] to 0
${on(n > 1, 'set [rising] to 0')}`, on(n > 1, `
define ride the ferry :: fast
change x by (([x position] of [Ferry]) - (ferry x))
set y to (([y position] of [Ferry]) + 25)
set [ferry x] to ([x position] of [Ferry])
land
if <([abs] of ((x position) - (ferry x))) > 50> then
  set [riding] to 0
end`), on(n > 1, `
define feel the ladder :: fast
if <<(climb key) = -1> and <(air) = 0>> then
  change y by -4
end
if <touching [Ladder] ?> then
  if <not <(climb key) = 0>> then
    set [climb] to 1
  end
else
  set [climb] to 0
end
repeat 4
  if <touching [Ground] ?> then
    change y by 1
  end
end`), `
define look for danger :: fast
${on(n > 1, `if <(bounce) > 0> then
  set [y speed] to (bounce)
  set [bounce] to 0
  set [rising] to 0
  set [air] to 5
end`)}
${n < 3 ? `if <(y position) < -178> then
  start sound [Oops]
  set [run] to 0
  set [mode] to [fell]
end` : `if <(blink) > 0> then
  change [blink] by -1
end
if <${n > 3 ? '<(y position) < -178> or <touching [Danger] ?>' : '(y position) < -178'}> then
  lose a heart
  go to x: (start x) y: (start y)
  set [x speed] to 0
  set [y speed] to 0
end`}
${on(n > 3, `if <<(hit) = 1> and <(blink) = 0>> then
  lose a heart
  set [y speed] to 9
  set [x speed] to ((direction) / -18)
end
set [hit] to 0`)}`, on(n > 2, `
define lose a heart :: fast
start sound [Oops]
change [hearts] by -1
set [blink] to 50
if <(hearts) = 0> then
  set [run] to 0
  set [mode] to [over]
end`), `
define pick a picture :: fast
if <(air) > 3> then
  if <(y speed) > 0> then
    switch costume to [pixel-jump]
  else
    switch costume to [pixel-fall]
  end
else
  if <([abs] of (x speed)) > 0.6> then
    switch costume to (join [pixel-run] ((([floor] of ((ticks) / 3)) mod 4) + 1))
  else
    switch costume to [pixel-idle]
  end
end
${on(n > 1, `if <(climb) = 1> then
  switch costume to (join [pixel-climb] ((([floor] of ((y position) / 10)) mod 2) + 1))
end`)}
${on(n > 2, 'set [ghost] effect to (((blink) mod 6) * 13)')}`, `
when I receive [screen]
if <[won end] contains (mode) ?> then
  switch costume to [pixel-cheer]
end`, `
when backdrop switches to [Evening]
go to x: -166 y: -111
set size to 78 %
switch costume to [pixel-idle]
${on(n > 2, 'clear graphic effects')}
show`)

const thingCode = (n) => S(`
when I receive [build]
${oldGone}
hide
set [all coins] to 0
set out [${['', 'ox', 'oxj', 'oxjkc', 'oxjkcf', 'oxjkcf'][n]}]`, `
when I start as a clone
switch costume to (kind)
set [home] to (y position)
show
if <(kind) = [o]> then
  change [all coins] by 1
end
forever
  if <[okc] contains (kind) ?> then
    set y to ((home) + (([sin] of ((ticks) * 8)) * 2))
  end
  ${on(n > 2, `if <<(kind) = [x]> and <(has key) = 1>> then
    switch costume to [open]
  end`)}
  if <<touching [Pixel] ?> and <(run) = 1>> then
    touched
  end
end`, `
define touched
if <(kind) = [o]> then
  change [coins] by 1
  start sound [Coin]
  float away
end
if <${n > 2 ? '<(kind) = [x]> and <(has key) = 1>' : '(kind) = [x]'}> then
  set [run] to 0
  set [mode] to [won]
  start sound [Collect]
  broadcast [sparks]
end
${on(n > 1, `if <<(kind) = [j]> and <([y speed] of [Pixel]) < 1>> then
  set [bounce] to 19
  start sound [Low Boing]
end`)}
${on(n > 2, `if <(kind) = [k]> then
  set [has key] to 1
  start sound [Door Closing]
  set [kind] to [taken]
  glide 0.5 secs to x: -68 y: 166
end
if <(kind) = [c]> then
  set [chip] to 1
  start sound [Chirp]
  delete this clone
end`)}
${on(n > 3, `if <(kind) = [f]> then
  switch costume to [lit]
  set [start x] to (x position)
  set [start y] to ((y position) + 2)
  start sound [Fairydust]
  set [kind] to [lit]
end`)}`, `
define float away
repeat 8
  change y by 5
  change [ghost] effect by 12
end
delete this clone`, goneAtNight)

const levelPic = () => S('when I receive [build]\nswitch costume to (join [level-] (level))\nshow', evening)
const drift = (n) => S(`
when green flag clicked
hide
repeat 6
  set [pace] to ((pick random 3 to 9) / 10)
  go to x: (pick random -230 to 230) y: (pick random 30 to 140)
  create clone of [myself]
end`, `
when I start as a clone
show
forever
  change x by (pace)
  if <(x position) > 250> then
    set x to -250
  end
  set [ghost] effect to (([abs] of (x position)) - 150)
end`, on(n > 3, `
when backdrop switches to [World 4]
switch costume to [glow]`), on(n > 4, `
when backdrop switches to [World 5]
switch costume to [glow]`), on(n > 3, `
when backdrop switches to [Evening]
switch costume to [cloud]`))
const sparks = () => S(`
when I receive [sparks]
if <(copy) = 0> then
  set [copy] to 1
  repeat 9
    go to [Pixel]
    set [side] to (pick random -5 to 5)
    set [rise] to (pick random 3 to 8)
    create clone of [myself]
  end
  set [copy] to 0
end`, `
when I start as a clone
show
repeat 16
  change x by (side)
  change y by (rise)
  change [rise] by -0.6
  change [ghost] effect by 6
end
delete this clone`)
const banner1 = () => `when I receive [new level]
switch costume to (join [banner-] (level))
go to x: 440 y: 24
show
glide 0.3 secs to x: 0 y: 24
wait 0.9 seconds
glide 0.3 secs to x: -440 y: 24
hide`
const cardCode = (n) => S(`
when I receive [screen]
if <[${['', 'end', 'end', 'won end', 'title help pause over won end', 'title help pause over won end credits demo'][n]}] contains (mode) ?> then
  switch costume to (mode)
  show
else
  hide
end`, on(n > 4, `
when I receive [screen]
wait 0 seconds
if <<(mode) = [end]> and <(friends) = 5>> then
  switch costume to [gold]
end`))
const barCode = () => 'when I receive [screen]\nswitch costume to [play]\nswitch costume to (mode)'
const numbers = () => S(`
when green flag clicked
hide
set [id] to 1
repeat 5
  go to x: (item (id) of [digit x]) y: 165.5
  create clone of [myself]
  change [id] by 1
end`, `
when I start as a clone
show
forever
  if <(id) < 3> then
    switch costume to (letter ((id) + 1) of ((coins) + 100))
  else
    switch costume to (letter ((id) - 1) of (([floor] of ((ticks) / 30)) + 1000))
  end
end`)
const ferryCode = (n) => S(`
when I receive [build]
hide
if <(level) = 3> then
  go to x: -60 y: -157
  point in direction 90
  show
end
${on(n > 3, `if <(level) = 4> then
  go to x: 168 y: -157
  point in direction 0
  show
end`)}
forever
  repeat 75
    wait until <(run) = 1>
    move 2 steps
  end
  turn right 180 degrees
end`, evening)
const heartCode = () => S(`
when green flag clicked
hide
set [id] to 1
repeat 3
  go to x: (((id) * 20) - 239) y: 165
  create clone of [myself]
  change [id] by 1
end`, `
when I start as a clone
forever
  if <(id) > (hearts)> then
    switch costume to [empty]
  else
    switch costume to [full]
  end
end`, 'when I receive [build]\nif <(id) < 4> then\n  show\nend', evening)
const chipCode = (n) => S(`
when I receive [build]
hide
wait until <(chip) = 1>
go to [Pixel]
show
repeat until <(mode) = [ready]>
  point towards [Pixel]
  move (((distance to [Pixel]) / 8) - 3) steps
  if <((ticks) mod 10) < 5> then
    switch costume to [chip-a]
  else
    switch costume to [chip-b]
  end
end`, n < 5 ? evening : `
when I receive [screen]
if <(mode) = [end]> then
  repeat (friends)
    go to x: 0 y: 74
    create clone of [myself]
    wait 0.4 seconds
  end
end`, on(n > 4, `
when I start as a clone
show
repeat until <not <(mode) = [end]>>
  move 5 steps
  turn right 4 degrees
  next costume
  wait 0.05 seconds
end
delete this clone`), on(n > 4, evening))
const medalCode = (n) => S(`
when I receive [screen]
${oldGone}
if <(mode) = [won]> then
  ${on(n > 4, 'set [stars] to 0')}
  medal at -90 if <(mode) = [won]>
  medal at 0 if <(coins) = (all coins)>
  medal at 90 if <(chip) = 1>
  ${on(n > 4, `if <(stars) > (item (level) of [medals])> then
    replace item (level) of [medals] with (stars)
  end`)}
end
${on(n > 4, `if <(mode) = [title]> then
  show all medals
end`)}`, `
define medal at (place) if <earned>
wait 0.3 seconds
go to x: (place) y: 4
set size to 110 %
switch costume to [empty]
if <earned> then
  switch costume to [gold]
  start sound [Collect]
  ${on(n > 4, 'change [stars] by 1')}
end
set [copy] to 1
create clone of [myself]
set [copy] to 0`, on(n > 4, `
define show all medals :: fast
set size to 62 %
set [copy] to 1
set [stars] to 1
repeat 5
  go to x: (((stars) * 34) - 102) y: -72
  switch costume to (item ((item (stars) of [medals]) + 1) of [medal looks])
  create clone of [myself]
  change [stars] by 1
end
set [copy] to 0`), 'when I start as a clone\nshow')
const buttonCode = (n) => S(`
when I receive [screen]
if <[${['', '', '', 'won', 'title help pause over won end', 'title help pause over won end credits'][n]}] contains (mode) ?> then
  switch costume to (mode)
  show
else
  hide
end`, 'when this sprite clicked\npress', 'when [space] key pressed\npress', `
define press
${on(n > 3, `if <(mode) = [help]> then
  set [mode] to [title]
  ${on(n > 4, 'reset timer')}
  broadcast [screen]
end
if <(mode) = [pause]> then
  set [mode] to [play]
  broadcast [screen]
  set [run] to 1
end`)}
set [go] to 1`)
const helpCode = () => S(`
when I receive [screen]
if <(mode) = [title]> then
  show
else
  hide
end`, 'when this sprite clicked\nhelp', 'when [h] key pressed\nhelp', `
define help
if <(mode) = [title]> then
  start sound [Pop]
  set [mode] to [help]
  broadcast [screen]
end`)
const dangerCode = () => S(`
when I receive [build]
show
forever
  switch costume to (join (join [level-] (level)) [a])
  wait 0.3 seconds
  switch costume to (join (join [level-] (level)) [b])
  wait 0.3 seconds
end`, evening)
const foeCode = () => S(`
when I receive [build]
${oldGone}
hide
set out [sd]`, `
when I start as a clone
set [home x] to (x position)
set [home y] to (y position)
set [turn] to 0
show
forever
  if <(run) = 1> then
    change [turn] by 2.5
    move along
    meet Pixel
  end
end`, `
define move along :: fast
switch costume to (join (kind) ((([floor] of ((ticks) / 8)) mod 2) + 1))
if <(kind) = [s]> then
  set x to ((home x) + (([sin] of (turn)) * 40))
else
  set y to ((home y) + (([sin] of (turn)) * 45))
end`, `
define meet Pixel :: fast
set [above] to (([y position] of [Pixel]) - (y position))
if <<([abs] of ((x position) - ([x position] of [Pixel]))) < 22> and <([abs] of (above)) < 32>> then
  if <<<(kind) = [s]> and <(above) > 9>> and <([y speed] of [Pixel]) < 0>> then
    set [bounce] to 12
    start sound [Squish Pop]
    broadcast [sparks]
    delete this clone
  end
  if <([abs] of (above)) < 22> then
    set [hit] to 1
  end
end`, goneAtNight)

/* part 5 */
const golemCode = () => S(`
when I receive [build]
hide
if <(level) = 5> then
  set [boss] to 6
  go to x: 110 y: -108
  show
  repeat until <(boss) = 0>
    set [phase] to (4 - ([ceiling] of ((boss) / 2)))
    walk for (75 - ((phase) * 15))
    if <(phase) = 1> then
      slam
    end
    if <(phase) = 2> then
      call rocks
    end
    if <(phase) = 3> then
      leap
    end
    rest for (130 - ((phase) * 15))
  end
  switch costume to [happy]
  start sound [Tada]
  wait 1.5 seconds
  set [run] to 0
  set [mode] to [won]
end`, `
define one moment
wait until <(run) = 1>
meet Pixel
wait 0 seconds`, `
define walk for (moments)
repeat (moments)
  one moment
  change x by (((([x position] of [Pixel]) * 0.45) - (x position)) / 30)
  switch costume to (join [walk-] ((([floor] of ((ticks) / 10)) mod 2) + 1))
end`, `
define slam
switch costume to [up]
start sound [Growl]
repeat 24
  one moment
end
switch costume to [down]
start sound [Crunch]
broadcast [waves]
repeat 12
  one moment
end`, `
define call rocks
switch costume to [up]
start sound [Growl]
repeat 4
  broadcast [rock]
  repeat 26
    one moment
  end
end`, `
define leap
set [way] to (((([x position] of [Pixel]) * 0.45) - (x position)) / 30)
set [rise] to 14.5
switch costume to [up]
repeat 30
  one moment
  change x by (way)
  change y by (rise)
  change [rise] by -1
end
set y to -108
slam`, `
define rest for (moments)
set [tired] to 1
switch costume to [dizzy]
repeat (moments)
  if <(tired) = 1> then
    one moment
  end
end
if <(tired) = 0> then
  switch costume to [hurt]
  repeat 26
    one moment
  end
end
set [tired] to 0`, `
define meet Pixel :: fast
set [above] to (([y position] of [Pixel]) - (y position))
if <<([abs] of ((x position) - ([x position] of [Pixel]))) < 44> and <(above) < 86>> then
  if <(above) < 54> then
    set [hit] to (1 - (tired))
  else
    if <([y speed] of [Pixel]) < 0> then
      set [bounce] to 15
      start sound [Drum Boing]
      change [boss] by ((0) - (tired))
      set [tired] to 0
      broadcast [sparks]
    end
  end
end`, evening)
const waveCode = () => S(`
when I receive [waves]
if <(copy) = 0> then
  set [copy] to 1
  go to x: ([x position] of [Golem]) y: -138
  set [pace] to -5
  create clone of [myself]
  set [pace] to 5
  create clone of [myself]
  set [copy] to 0
end`, `
when I start as a clone
show
repeat until <([abs] of (x position)) > 225>
  wait until <(run) = 1>
  change x by (pace)
  if <touching [Pixel] ?> then
    set [hit] to 1
  end
end
delete this clone`)
const rockCode = () => S(`
when I receive [rock]
if <(copy) = 0> then
  set [copy] to 1
  go to x: ([x position] of [Pixel]) y: 130
  create clone of [myself]
  set [copy] to 0
end`, `
when I start as a clone
set [drop] to 0
show
repeat 16
  turn right 20 degrees
end
repeat until <(y position) < -132>
  wait until <(run) = 1>
  change [drop] by -0.6
  change y by (drop)
  turn right 9 degrees
  if <touching [Pixel] ?> then
    set [hit] to 1
  end
end
start sound [Crunch]
delete this clone`)
const bossBar = () => S(`
when I receive [build]
hide
if <(level) = 5> then
  show
end
forever
  switch costume to (join [m] (round ((boss) * 3.34)))
end`, evening)

/* ---- The whole project of part n. A sprite that is new in this part comes with its give code, an old one with the finished code of the part before ---- */
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
const LIST = (n) => [
  { first: 1, name: 'Drift', from: 'Quest Drift', x: 30, y: 105, size: 75, costumes: n > 3 ? ['cloud', 'glow'] : ['cloud'], vars: { pace: 0.6 }, give: drift },
  { first: 4, name: 'Danger', from: 'Quest Danger', visible: false, code: dangerCode },
  { first: 1, name: 'Ground', from: 'Quest Ground', give: levelPic, visible: n < 4 }, { first: 2, name: 'Ladder', from: 'Quest Ladder', visible: false, give: levelPic }, { first: 1, name: 'Planks', from: 'Quest Planks', give: levelPic, visible: n < 4 },
  { first: 2, name: 'Ferry', from: 'Quest Ferry', visible: false, rot: "don't rotate", code: ferryCode },
  { first: 1, name: 'Things', from: 'Quest Things', x: 195, y: 105, costume: 'x', visible: n < 4, rot: "don't rotate", vars: { copy: 0, kind: '', home: 0 }, sounds: ['Coin', 'Collect', 'Low Boing', 'Door Closing', 'Chirp', 'Fairydust'], give: () => setOut, code: thingCode },
  { first: 4, name: 'Foe', from: 'Quest Foe', visible: false, rot: "don't rotate", vars: { copy: 0, kind: '', 'home x': 0, 'home y': 0, turn: 0, above: 0 }, sounds: ['Squish Pop'], give: () => setOut, code: foeCode },
  { first: 5, name: 'Golem', from: 'Quest Golem', x: 110, y: -108, size: 80, visible: false, rot: "don't rotate", vars: { above: 0, way: 0, rise: 0 }, sounds: ['Growl', 'Crunch', 'Drum Boing', 'Tada'], code: golemCode },
  { first: 5, name: 'Wave', from: 'Shot', costumes: ['wave'], size: 65, visible: false, vars: { copy: 0, pace: 5 }, code: waveCode }, { first: 5, name: 'Rock', from: 'Space Rock', costumes: ['small'], size: 80, visible: false, vars: { copy: 0, drop: 0 }, sounds: ['Crunch'], code: rockCode },
  { first: 3, name: 'Chip', from: 'Chip', size: 46, visible: false, rot: 'left-right', give: chipCode },
  { first: 1, name: 'Pixel', from: 'Hero', x: n > 3 ? -166 : -212, y: n > 3 ? -111 : -133, size: n > 3 ? 78 : 46, rot: 'left-right', costume: 'pixel-idle', sounds: ['Jump', 'Oops'], vars: { 'x speed': 0, 'y speed': 0, air: 0, ready: 0, walk: 0, 'jump key': 0, plank: 0, inside: 0, ...(n > 1 ? { climb: 0, 'climb key': 0, riding: 0, rising: 0, 'ferry x': 0 } : {}), ...(n > 2 ? { blink: 0 } : {}), ...(n > 4 ? { frame: 0, now: '' } : {}) }, code: pixel },
  { first: 1, name: 'Sparks', from: 'Quest Spark', costumes: ['star'], size: 80, visible: false, rot: "don't rotate", vars: { copy: 0, side: 0, rise: 0 }, give: sparks },
  { first: 1, name: 'Banner', from: 'Quest Banner', y: 24, visible: false, give: banner1 },
  { first: 1, name: 'Card', from: 'Quest Card', costumes: ['title', 'help', 'pause', 'won', 'over', 'end', 'gold', 'credits', 'demo'].filter((c) => (n > 4 || !['gold', 'credits', 'demo'].includes(c)) && (n > 3 || ['won', 'end'].includes(c)) && (n > 2 || c === 'end')), visible: n > 3, give: cardCode },
  { first: 1, name: 'Bar', from: 'Quest Bar', y: 165.5, costumes: n > 4 ? ['play', 'title', 'title=help', 'end', 'small=credits'] : n > 3 ? ['play', 'small=title', 'small=help', 'end'] : n > 2 ? ['play', 'end'] : ['small=play', 'end'], costume: n > 3 ? 'title' : 'play', give: barCode },
  { first: 3, name: 'Heart', from: 'Life', costumes: ['full', 'empty'], x: -219, y: 165, size: 54, visible: false, vars: { id: 9 }, give: heartCode },
  { first: 1, name: 'Numbers', from: 'Glyph', visible: false, size: 50, costumes: DIGITS, vars: { id: 0 }, give: numbers },
  { first: 5, name: 'Boss Bar', from: 'Meter', y: 138, size: 125, visible: false, costume: 'm20', give: bossBar },
  { first: 3, name: 'Medal', from: 'Medal', visible: false, vars: { copy: 0 }, sounds: ['Collect'], code: medalCode },
  { first: 3, name: 'Button', from: 'Tag', y: -118, size: 92, costumes: ['play=title', 'back=help', 'resume=pause', 'restart=over', 'next=won', 'next=end', 'menu=credits'].filter((c) => n > 4 || !/credits/.test(c)).map((c) => (n < 5 ? c.replace('next=end', 'menu=end') : c)), costume: n > 3 ? 'title' : 'won', visible: n > 3, give: buttonCode },
  { first: 4, name: 'Help Button', from: 'Tag', x: 112, y: -118, size: 78, costumes: ['help'], sounds: ['Pop'], code: helpCode },
]

/* ---- A robot player for the tests. Legs: ['here'] go on from here after a lost heart · ['go', x] walk there · ['stomp', sprite] jump on the nearest one at this height · ['hop', from x, to x, row it lands on] · ['hold', keys, 'js until'] · ['wait', 'js'] ---- */
const drive = function (id, legs, a) {
  const W = window, now = a.time(), q = (W.__q ??= {}); if (q[id] && q[id].now > now) delete q[id]; const st = (q[id] ??= { k: 0, t: 0, up: 0 }), p = a.s('Pixel'), air = p.v('air'), leg = legs[st.k], ask = (js) => new Function(...Object.keys(a), 'return (' + js + ')')(...Object.values(a)); W.__leg = st.k; st.t++; st.now = now
  if (!leg || a.v('run') != 1) return []
  const next = () => { st.k++; st.t = 0; st.up = 0; return [] }, to = (x, tol = 4) => (p.x < x - tol ? ['right arrow'] : p.x > x + tol ? ['left arrow'] : [])
  let h = 3; try { h = a.v('hearts') } catch {} if (h < st.h && Math.hypot(p.x - a.v('start x'), p.y - a.v('start y')) < 12) { st.k = st.mark ?? 0; st.up = 0; st.h = h; return [] } st.h = h
  const [what, x, y, row, held = 16] = leg; if (what === 'here') { st.mark = st.k + 1; return next() }
  if (what === 'go') return Math.abs(p.x - x) <= 5 && air < 2 ? next() : to(x)
  if (what === 'wait') return ask(x) ? next() : []
  if (what === 'hold') return ask(y) ? next() : x
  if (what === 'boss') {
    const g = a.s('Golem'), tired = a.v('tired') == 1; if (a.v('boss') == 0) return []
    if (air >= 2) return p.v('y speed') > 5 && st.up ? [...to(st.up, 3), 'space'] : to(tired ? g.x : st.up || -150, 3)
    st.up = 0; if (p.y < -110) { if (a.all('Wave').some((e) => Math.abs(e.x - p.x) < 62)) { st.up = p.x - 30; return p.v('ready') == 1 ? ['space', 'left arrow'] : ['left arrow'] } if (p.x > -212) return ['left arrow']; st.up = -217; return ['space'] }
    if (p.y < -50) { st.up = -150; return p.v('ready') == 1 ? ['space', 'right arrow'] : [] }
    if (tired && g.costume === 'dizzy' && Math.abs(g.x - p.x) < 130) return ['right arrow']
    const r = a.all('Rock').some((e) => Math.abs(e.x - p.x) < 34 && e.y > p.y - 10); if (!r) st.dodge = 0; else if (!st.dodge) { st.dodge = 1; st.go = p.x < -138 ? -108 : -170 } return to(st.go || -150)
  }
  if (what === 'stomp') {
    const foes = () => a.all('Foe').filter((e) => e.v('kind') === 's')
    if (st.up && air < 2 && st.t - st.up > 8) { st.up = 0; if (!st.foe || !foes().some((e) => Math.abs(e.y - st.foe) < 60 && Math.abs(e.x - p.x) < 200 && !e.v('flat'))) return next() }
    const e = foes().filter((e) => Math.abs(e.y - p.y) < (st.up ? 110 : 30)).sort((q, r) => Math.abs(q.x - p.x) - Math.abs(r.x - p.x))[0]; if (!e) return st.up ? [] : next()
    const d = e.x - p.x; st.foe = e.y; if (st.up) return [...to(e.x, 3), ...(st.t - st.up < 14 ? ['space'] : [])]
    if (air < 2 && Math.abs(d) > 24 && Math.abs(d) < 74) { st.up = st.t; return ['space'] } return Math.abs(d) <= 24 ? [d > 0 ? 'left arrow' : 'right arrow'] : to(e.x)
  }
  if (!st.up) { const d = y > x ? 1 : -1; if (air < 2 && (p.x - x) * d >= 0 && Math.abs(p.x - x) < 14) st.up = 1; else return to((p.x - x) * d >= 14 ? x : x + d * 8) }
  if (st.up++ > 6 && air < 2) { if (Math.abs(p.y - (197 - 30 * row)) > 9) (W.__miss ??= []).push(st.k + ' at ' + Math.round(p.x) + ',' + Math.round(p.y)); return next() }
  return [...to(y, 3), ...(st.up <= held + 1 ? ['space'] : [])]
}
const foe = (n, low, high, test) => `all("Foe").every((t) => t.v('kind') != '${n}' || t.y < ${low} || t.y > ${high} || (${test}))`
export const ROUTE = { // the full way through each land: Chip, key, door
  1: [['hop', -86, 6, 11], ['go', 40], ['stomp', 'Slime'], ['go', 80], ['hop', 80, 122, 9], ['go', 190], ['hop', 196, 226, 7], ['go', 220], ['hold', ['left arrow'], 's("Pixel").x < 180'], ['go', 104], ['hop', 100, 46, 7], ['stomp', 'Slime'], ['go', -70], ['hop', -78, -135, 5], ['go', -218], ['hop', -130, -76, 3], ['hop', 50, 108, 3], ['go', 192]],
  2: [['hop', -112, -28, 11], ['hop', -20, 90, 11], ['here'], ['hop', 100, 180, 9], ['go', 172], ['wait', foe('s', -40, 40, 't.x < 50')], ['hop', 158, 92, 7], ['stomp', 'Slime'], ['go', -12], ['hop', -26, -130, 7], ['go', -170], ['hold', ['left arrow'], 's("Pixel").y < -60'], ['go', -205], ['go', -130], ['hop', -112, -28, 11], ['hop', -20, 90, 11], ['hop', 100, 180, 9], ['go', 172], ['hop', 158, 80, 7], ['go', 80], ['wait', 'all("Foe").every((t) => t.v("kind") != "d" || (t.y > 85))'], ['hop', 86, 142, 5], ['go', 138], ['wait', 'all("Foe").every((t) => t.v("kind") != "d" || (t.y < 36))'], ['hop', 130, 50, 3], ['hop', -12, -118, 3], ['go', -192]],
  3: [['go', -128], ['wait', 's("Ferry").x < -55'], ['go', -62], ['wait', 's("Ferry").x > 86'], ['go', 150], ['hold', ['right arrow'], 's("Pixel").y > -110'], ['hold', [], 's("Pixel").y > 35'], ['hold', ['left arrow'], 's("Pixel").x < 185'], ['go', 128], ['wait', 'all("Foe").every((t) => t.v("kind") != "s" || (t.x < 0))'], ['hop', 126, 80, 7], ['stomp', 'Slime'], ['go', -40], ['hop', -54, -130, 7], ['go', -160], ['go', -128], ['hop', -126, -48, 7], ['go', 45], ['hold', ['up arrow'], 's("Pixel").y > 105 && s("Pixel").v("climb") == 0'], ['go', 10], ['hop', -22, -118, 3], ['go', -190]],
  4: [['hop', -174, -72, 11], ['wait', 'all("Foe").every((t) => t.v("kind") != "s" || (t.y > -100 || t.v("turn") % 360 > 300 || t.v("turn") % 360 < 90))'], ['hop', -40, 42, 11], ['stomp', 'Slime'], ['go', 98], ['wait', 's("Ferry").y < -120'], ['hop', 110, 168, 11, 5], ['go', 204], ['wait', 's("Pixel").y > -70'], ['go', 146], ['wait', 's("Ferry").y > -30 && all("Foe").some((t) => t.v("kind") == "d" && t.y > 78)'], ['hop', 136, 74, 6, 3], ['here'], ['go', 46], ['wait', 'all("Foe").every((t) => t.v("kind") != "s" || (t.y < -100 || t.x < -50)) && all("Foe").every((t) => t.v("kind") != "d" || t.y > 80)'], ['hop', 44, -14, 6, 2], ['stomp', 'Slime'], ['go', -84], ['hop', -100, -176, 6], ['go', -225], ['hold', ['up arrow'], 's("Pixel").y > 105 && s("Pixel").v("climb") == 0'], ['go', -192], ['hop', -188, -160, 3], ['hop', -150, -80, 3], ['go', -48], ['wait', 'all("Foe").every((t) => t.v("kind") != "d" || (t.x > 0 || t.y < 72))'], ['hop', -34, 14, 3], ['go', 34], ['wait', 'all("Foe").every((t) => t.v("kind") != "d" || (t.x < 0 || t.y < 72))'], ['hop', 56, 134, 3], ['go', 192]],
  5: [['boss']],
}
let bots = 0
export const robot = (legs, secs, stop) => ['bot', `(${drive.toString()})('b${++bots}', ${JSON.stringify(legs)}, { v, s, all, clones, l, time })`, secs, stop]
export const TAPE = '.rrrrrrrrrrjjjjjrlllrrrrrrjjjjkllll.rrll.r....jjjjjklrrrrrrjjjjjklllllllllllkkkkjjrlllljkkkklrr.........lllllkkkjj.llllllllrrrrrrrrrrjjjkklrrrrrrrrrrrrjjjjklllrrrrrrr'
export function quest(n) {
  const levels = [0, 2, 3, 3, 4, 5][n], call = (f, k) => (f ? f(k) : '')
  const sprites = LIST(n).filter((s) => s.first <= n).map(({ first, give, code, costumes, ...s }) => ({ ...s, ...(costumes ? { costumes } : {}), ...(first === n ? { give: call(give, n), code: call(code, n) } : { start: S(call(give, n - 1), call(code, n - 1)), code: S(call(give, n), call(code, n)) }) }))
  const vars = { level: 1, levels, mode: n > 3 ? 'title' : 'ready', run: 0, go: 0, ticks: 0, coins: 0, 'all coins': 0, total: 0, row: 0, col: 0, ...(n > 1 ? { bounce: 0 } : {}), ...(n > 2 ? { hearts: 3, 'has key': 0, chip: 0, friends: 0, 'start x': -212, 'start y': -133 } : {}), ...(n > 3 ? { hit: 0, note: 1 } : {}), ...(n > 4 ? { 'best time': 0, stars: 0, boss: 6, phase: 1, tired: 0, tape: TAPE } : {}) }
  const lists = { map: Array.from({ length: levels }, (_, i) => MAPS[i + 1]).flat(), 'digit x': [-129, -118, 188, 199, 210], ...(n > 3 ? { tune: TUNE } : {}), ...(n > 4 ? { medals: [0, 0, 0, 0, 0], 'medal looks': ['empty', 'bronze', 'silver', 'gold'] } : {}) }
  const sounds = ['Win', 'Triumph', ...(n > 3 ? ['Lose'] : [])], stage = n === 1 ? { sounds, give: stageGive(1), code: director(1) } : { sounds, start: S(stageGive(n - 1), director(n - 1)), code: S(stageGive(n), director(n)) }
  return { art: art(levels, n), scenes: scenes(levels), backdrops: [...(n > 3 ? ['Evening'] : []), ...Array.from({ length: levels }, (_, i) => 'World ' + (i + 1)), ...(n > 3 ? [] : ['Evening'])], vars, lists, show: [], stage, sprites }
}

/* ---- Pieces for tests ---- */
export const toLevel = (k) => [['set', 'level', k], ['set', 'mode', 'over'], ['wait', 1.9], ['key', 'space', 0.1], ['wait', 1.8]] // from part 4 on: game over and Again
export const POWER = {
  define: ['define jump', 'your own block: write its script once, use it by name'], clone: ['create clone of [myself]', 'makes a copy of the sprite while the game runs'], cast: ['broadcast [build]', 'sends a message that every sprite can hear'], list: ['(item 3 of [map])', 'reads one line of a list'], letter: ['(letter 1 of (text))', 'picks one letter of a text'],
}
