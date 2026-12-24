// Characters: the robot Pixel, friends and foes.
import { C, lite, dark, pic, star } from './draw.mjs'
const I = C.ink

/* Pixel, side view, looks right. a, b = feet, l, r = hands */
const pixel = ({ a = [27, 82], b = [40, 82], l = [20, 62], r = [48, 62], tip = 0, mood = 'ok', dy = 0 }) => pic(68, 92, (p) => p.group(`translate(0 ${dy}) rotate(${tip} 34 50)`, () => {
  const leg = (x, [fx, fy], c) => { p.path(`M${x} 64Q${(x + fx) / 2 + 3} ${(64 + fy) / 2 - 2} ${fx} ${fy - 3}`, null, I, 11).path(`M${x} 64Q${(x + fx) / 2 + 3} ${(64 + fy) / 2 - 2} ${fx} ${fy - 3}`, null, c, 6); p.rect(fx - 7, fy - 7, 17, 9, 4.5, [lite(C.pink, 0.2), '#E23FA4'], I, 2.5) }
  const arm = (x, [hx, hy], c) => { p.line(x, 50, hx, hy, I, 11).line(x, 50, hx, hy, c, 6); p.circ(hx, hy, 5, lite(C.violet, 0.45), I, 2.5) }
  arm(27, l, dark(C.violet, 0.25)); leg(28, a, dark(C.violet, 0.25))
  p.line(30, 14, 27, 5, I, 4).circ(27, 5, 4.500, C.gold, I, 2.5)
  p.rect(20, 40, 28, 28, 10, ['#FFFFFF', '#CFC2FF'], I, 3); p.circ(38, 54, 4.5, [lite(C.sky, 0.4), C.sky, 'r'], I, 2)
  p.rect(11, 11, 46, 34, 16, [lite(C.violet, 0.3), '#6440E6'], I, 3); p.path('M18 20Q22 14 31 14', null, '#FFFFFF', 3.5)
  p.rect(25, 19, 30, 18, 9, [C.night, '#2B1D58'], I, 2)
  if (mood === 'ok') p.oval(36, 28, 3.2, 5, '#7CF5FF').oval(47, 28, 3.2, 5, '#7CF5FF')
  if (mood === 'joy') p.path('M32 30Q36 23 40 30M43 30Q47 23 51 30', null, '#7CF5FF', 3)
  if (mood === 'ouch') p.path('M33 24l6 7M39 24l-6 7M44 24l6 7M50 24l-6 7', null, '#FF8FA0', 2.8)
  leg(41, b, C.violet); arm(42, r, C.violet)
}), 34, 48)

/* Pixel from above for map games: side = 'down' | 'up' | 'side' */
const small = (side, s) => pic(44, 50, (p) => {
  const k = s ? 3 : -3
  p.oval(22, 45, 14, 4, 'rgba(20,10,50,0.28)')
  if (side === 'side') { p.rect(12 + k, 37, 11, 8, 4, C.pink, I, 2.2).rect(21 - k, 37, 11, 8, 4, C.pink, I, 2.2) } else { p.rect(11, 36 + (s ? 2 : 0), 10, 8, 4, C.pink, I, 2.2).rect(23, 36 + (s ? 0 : 2), 10, 8, 4, C.pink, I, 2.2) }
  p.rect(11, 24, 22, 17, 7, ['#FFFFFF', '#CFC2FF'], I, 2.5)
  if (side === 'side') p.line(22, 30, 22 + (s ? 6 : -2), 36, C.violet, 6); else p.line(9, 29, 8, 34 + (s ? 0 : 2), C.violet, 6).line(35, 29, 36, 34 + (s ? 2 : 0), C.violet, 6)
  p.line(22, 6, 22, 3, I, 3).circ(22, 3.5, 3, C.gold, I, 2)
  p.rect(6, 6, 32, 24, 12, [lite(C.violet, 0.3), '#6440E6'], I, 2.6)
  if (side === 'down') p.rect(11, 13, 22, 12, 6, C.night, I, 1.5).oval(18, 19, 2.3, 3.4, '#7CF5FF').oval(26, 19, 2.3, 3.4, '#7CF5FF')
  if (side === 'side') p.rect(20, 13, 18, 12, 6, C.night, I, 1.5).oval(27, 19, 2.3, 3.4, '#7CF5FF').oval(34, 19, 2, 3.4, '#7CF5FF')
  if (side === 'up') p.path('M12 12Q22 7 32 12', null, lite(C.violet, 0.55), 3).rect(16, 19, 12, 5, 2.5, dark(C.violet, 0.3))
}, 22, 28)

const slime = (w, h, c = C.pink, mood = 'ok') => pic(64, 52, (p) => {
  const x = 32, y = 50, a = w / 2
  p.path(`M${x - a} ${y - 6}C${x - a - 2} ${y - h} ${x - a * 0.5} ${y - h - 4} ${x} ${y - h - 4}C${x + a * 0.5} ${y - h - 4} ${x + a + 2} ${y - h} ${x + a} ${y - 6}Q${x + a - 2} ${y} ${x + a - 8} ${y}L${x - a + 8} ${y}Q${x - a + 2} ${y} ${x - a} ${y - 6}Z`, [lite(c, 0.35), c], I, 3)
  p.oval(x - a * 0.45, y - h * 0.82, a * 0.22, h * 0.12, 'rgba(255,255,255,0.75)')
  if (mood === 'ok') p.oval(x + 1, y - h * 0.45, 3.4, 5, I).oval(x + 14, y - h * 0.45, 3.4, 5, I).circ(x + 2, y - h * 0.5, 1.3, '#fff').circ(x + 15, y - h * 0.5, 1.3, '#fff').path(`M${x + 4} ${y - h * 0.2}Q${x + 8} ${y - h * 0.1} ${x + 12} ${y - h * 0.2}`, null, I, 2.4)
  else p.path(`M${x - 8} ${y - 9}l8 4M${x} ${y - 9}l-8 4M${x + 8} ${y - 9}l8 4M${x + 16} ${y - 9}l-8 4`, null, I, 2.6)
}, 32, 30)
const drone = (up, eye = C.red) => pic(76, 52, (p) => {
  for (const x of [14, 62]) { p.line(x, 20, x, 12, I, 4); p.oval(x, 11 + (up ? 0 : 1), up ? 14 : 8, 3, up ? 'rgba(190,220,255,0.75)' : '#CFE6FF', I, 2) }
  p.line(16, 22, 60, 22, I, 8).line(16, 22, 60, 22, C.stone, 4)
  p.rect(20, 14, 36, 30, 15, [lite(C.slate, 0.35), C.slate], I, 3).circ(38, 29, 10, C.night, I, 2.5).circ(38, 29, 6, [lite(eye, 0.5), eye, 'r']).circ(36, 27, 2, '#fff')
  p.path('M28 46l-3 5M48 46l3 5', null, I, 3)
}, 38, 28)
const golem = (mood) => pic(200, 150, (p) => p.group('translate(25 0)', () => {
  const c = mood === 'hurt' ? '#C9657A' : '#7A76A3', hot = mood === 'angry' || mood === 'slam' ? C.orange : C.sky, up = mood === 'slam' ? -34 : 0
  p.oval(75, 142, 56, 7, 'rgba(20,10,50,0.3)')
  for (const s of [-1, 1]) p.group(`translate(75 0) scale(${s} 1)`, () => { p.rect(12, 104, 26, 36, 9, [lite(c, 0.12), dark(c, 0.2)], I, 3.5); p.group(`rotate(${up * 2.6} 44 64)`, () => p.rect(40, 54, 24, 46, 11, [lite(c, 0.2), dark(c, 0.15)], I, 3.5).rect(37, 90, 32, 30, 12, [lite(c, 0.25), dark(c, 0.2)], I, 3.5)) })
  p.path('M36 52Q40 26 75 24Q110 26 114 52L108 106Q75 122 42 106Z', [lite(c, 0.28), dark(c, 0.18)], I, 4)
  p.path('M58 88l12-8 6 10 14-8', null, hot, 4).path('M48 70l8 4M102 66l-8 6', null, dark(c, 0.35), 3)
  p.rect(48, 10, 54, 40, 14, [lite(c, 0.32), c], I, 4)
  if (mood === 'hurt') p.path('M58 24l10 9M68 24l-10 9M82 24l10 9M92 24l-10 9', null, '#fff', 4)
  else { p.path(mood === 'calm' ? 'M58 28h12M80 28h12' : 'M56 23l14 7M94 23l-14 7', null, I, 4); p.circ(64, 32, 4.500, hot).circ(86, 32, 4.500, hot) }
  p.path(mood === 'slam' ? 'M62 44Q75 38 88 44' : 'M63 43h24', null, I, 4)
}), 100, 90)
const flyer = (wing) => pic(60, 48, (p) => {
  p.path('M10 26L1 18L4 30Z', C.orange, I, 2.5)
  p.oval(30, 26, 21, 17, [lite(C.gold, 0.35), '#FFB020'], I, 3); p.oval(27, 33, 12, 8, '#FFF1C9')
  p.path(wing ? 'M24 24Q8 4 22 6Q34 10 34 24Z' : 'M22 24Q6 40 20 42Q34 38 34 26Z', [lite(C.orange, 0.3), C.orange], I, 2.6)
  p.circ(41, 20, 6.5, '#fff', I, 2.4).circ(43, 21, 3, I); p.path('M48 25L59 28L48 32Z', '#FF7A2E', I, 2.4)
}, 30, 25)
const critter = (kind, s) => pic(46, 40, (p) => {
  const [c, w, h] = { walker: [C.mint, 30, 22], runner: [C.sky, 26, 18], tank: [C.orange, 36, 28], heal: [C.pink, 28, 22] }[kind], x = 23, b = 36
  for (const dx of [-w * 0.28, w * 0.28]) p.line(x + dx, b - 6, x + dx + (s === (dx > 0) ? 3 : -3), b, I, 5)
  p.rect(x - w / 2, b - 6 - h, w, h, h / 2.2, [lite(c, 0.35), dark(c, 0.08)], I, 2.8)
  if (kind === 'tank') p.path(`M${x - 12} ${b - 26}h24M${x - 14} ${b - 19}h28`, null, dark(c, 0.3), 3)
  if (kind === 'runner') p.path(`M${x - 14} ${b - 22}l-7-5M${x - 14} ${b - 15}l-8-1`, null, I, 2.6)
  if (kind === 'heal') p.path(`M${x - 6} ${b - 22}v9M${x - 10.5} ${b - 17.500}h9`, null, '#fff', 3.4)
  p.oval(x + w * 0.16, b - 6 - h * 0.55, 2.6, 3.8, I).oval(x + w * 0.36, b - 6 - h * 0.55, 2.6, 3.8, I)
}, 23, 22)
const part = { // Robot Repair: three looks for each part, one size, so they stack
  head: [(p) => p.rect(28, 14, 64, 50, 22, [lite(C.violet, 0.3), C.violet], I, 4).rect(42, 28, 38, 20, 10, C.night, I, 2).circ(54, 38, 4, '#7CF5FF').circ(68, 38, 4, '#7CF5FF').line(60, 14, 60, 4, I, 4).circ(60, 5, 5, C.gold, I, 3),
    (p) => p.path('M28 64V40Q28 14 60 14Q92 14 92 40V64Z', [lite(C.mint, 0.3), C.mint], I, 4).circ(60, 38, 14, C.night, I, 3).circ(60, 38, 7, '#FFE27A').path('M34 20L22 8M86 20L98 8', null, I, 5),
    (p) => p.poly([[24, 64], [32, 16], [88, 16], [96, 64]], [lite(C.orange, 0.3), C.orange], I, 4).rect(40, 30, 14, 14, 4, C.night, I, 2).rect(66, 30, 14, 14, 4, C.night, I, 2).path('M44 54h32', null, I, 4)],
  body: [(p) => p.rect(30, 6, 60, 58, 16, ['#FFFFFF', '#CFC2FF'], I, 4).circ(60, 34, 12, [lite(C.sky, 0.4), C.sky, 'r'], I, 3),
    (p) => p.path('M26 8H94L84 64H36Z', ['#E9FFF5', '#9FE8C8'], I, 4).rect(44, 22, 32, 24, 6, C.night, I, 3).path('M50 38l6-8 6 6 8-8', null, C.mint, 3),
    (p) => p.oval(60, 35, 36, 29, ['#FFE9D6', '#FFB98A'], I, 4).path('M44 26h32M44 36h32M44 46h32', null, dark(C.orange, 0.2), 4)],
  legs: [(p) => p.line(46, 4, 46, 34, I, 16).line(46, 4, 46, 34, C.violet, 9).line(74, 4, 74, 34, I, 16).line(74, 4, 74, 34, C.violet, 9).rect(32, 34, 28, 16, 8, C.pink, I, 4).rect(62, 34, 28, 16, 8, C.pink, I, 4),
    (p) => p.rect(26, 10, 68, 34, 17, [lite(C.slate, 0.2), C.slate], I, 4).circ(43, 27, 9, C.stone, I, 3).circ(77, 27, 9, C.stone, I, 3),
    (p) => p.path('M60 2V20', null, I, 12).circ(60, 32, 17, [lite(C.slate, 0.25), C.slate], I, 4).circ(60, 32, 7, C.gold, I, 3)],
}
const parts = (k, h) => part[k].map((f) => pic(120, h, f))

export const cast = {
  Pixel: { tags: ['gradenext', 'people', 'fantasy', 'robot', 'platform'], sounds: ['pop'], costumes: { 'pixel-idle': pixel({}), 'pixel-run1': pixel({ a: [16, 78], b: [52, 80], l: [38, 62], r: [30, 63], tip: 5 }), 'pixel-run2': pixel({ a: [25, 82], b: [38, 74], l: [28, 64], r: [40, 64], tip: 5, dy: 1 }), 'pixel-run3': pixel({ a: [50, 80], b: [18, 77], l: [18, 60], r: [52, 60], tip: 5 }), 'pixel-run4': pixel({ a: [38, 75], b: [28, 82], l: [24, 63], r: [46, 64], tip: 5, dy: 1 }), 'pixel-jump': pixel({ a: [19, 76], b: [50, 72], l: [13, 40], r: [58, 38], tip: -4 }), 'pixel-fall': pixel({ a: [20, 80], b: [46, 80], l: [10, 46], r: [60, 46], tip: 3 }), 'pixel-hurt': pixel({ a: [18, 80], b: [48, 78], l: [10, 52], r: [58, 50], tip: -12, mood: 'ouch' }), 'pixel-cheer': pixel({ l: [12, 34], r: [57, 33], mood: 'joy' }) } },
  'Pixel Map': { tags: ['gradenext', 'people', 'robot', 'top view'], sounds: ['pop'], costumes: { 'down-1': small('down', 0), 'down-2': small('down', 1), 'up-1': small('up', 0), 'up-2': small('up', 1), 'side-1': small('side', 0), 'side-2': small('side', 1) } },
  Slime: { tags: ['gradenext', 'fantasy', 'enemy', 'monster'], sounds: ['pop'], costumes: { 'slime-a': slime(46, 32), 'slime-b': slime(38, 40), 'slime-flat': slime(56, 14, C.pink, 'flat') } },
  Drone: { tags: ['gradenext', 'space', 'enemy', 'robot'], sounds: ['pop'], costumes: { 'drone-a': drone(true), 'drone-b': drone(false), 'drone-calm': drone(true, C.mint) } },
  Golem: { tags: ['gradenext', 'fantasy', 'boss', 'monster'], sounds: ['pop'], costumes: { 'golem-calm': golem('calm'), 'golem-angry': golem('angry'), 'golem-slam': golem('slam'), 'golem-hurt': golem('hurt') } },
  Chip: { tags: ['gradenext', 'animals', 'bird', 'flying'], sounds: ['pop'], costumes: { 'chip-a': flyer(true), 'chip-b': flyer(false) } },
  Critter: { tags: ['gradenext', 'fantasy', 'enemy', 'monster'], sounds: ['pop'], costumes: Object.fromEntries(['walker', 'runner', 'tank', 'heal'].flatMap((k) => [[k + '-1', critter(k, false)], [k + '-2', critter(k, true)]])) },
  'Robot Head': { tags: ['gradenext', 'robot', 'parts'], sounds: ['pop'], costumes: Object.fromEntries(parts('head', 68).map((p, i) => ['head-' + (i + 1), p])) },
  'Robot Body': { tags: ['gradenext', 'robot', 'parts'], sounds: ['pop'], costumes: Object.fromEntries(parts('body', 70).map((p, i) => ['body-' + (i + 1), p])) },
  'Robot Legs': { tags: ['gradenext', 'robot', 'parts'], sounds: ['pop'], costumes: Object.fromEntries(parts('legs', 54).map((p, i) => ['legs-' + (i + 1), p])) },
}
void star
