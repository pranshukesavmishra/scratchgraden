import { C, lite, dark, pic, rnd, star } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { put } from './kit.mjs'
const W = things.World.costumes, page = (f) => pic(480, 360, f)
const bloom = (p, x, y, r, c = '#FF6AC6') => { for (let i = 0; i < 8; i++) p.group(`translate(${x} ${y}) rotate(${i * 45})`, () => p.oval(0, -r * 0.62, r * 0.27, r * 0.4, [lite(c, 0.4), c], dark(c, 0.4), r * 0.025)); p.circ(x, y, r * 0.3, ['#FFE680', '#F0A020', 'r'], '#9A5A08', r * 0.03) }
const roof = (p, x, y, w, h, c) => p.rect(x + 4, y + 6, w, h, 5, 'rgba(10,20,40,0.25)').rect(x, y, w, h, 5, [lite(c, 0.2), c], dark(c, 0.45), 2).line(x + 4, y + h / 2, x + w - 4, y + h / 2, dark(c, 0.3), 3)
const bush = (p, x, y, r) => p.circ(x + 2, y + 3, r, 'rgba(10,40,20,0.3)').circ(x, y, r, ['#6BDC84', '#2F9E58'], '#1F7A40', 1.5)
const layers = {
  flower: page((p) => { p.rect(0, 0, 480, 360, 0, ['#58B765', '#2F8A4E']); const r = rnd(4); for (let i = 0; i < 70; i++) { const x = r() * 480, y = r() * 360; p.path(`M${x} ${y}q${6 + r() * 8} ${-30 - r() * 30} ${r() * 24 - 6} ${-60 - r() * 20}`, null, i % 2 ? '#79D487' : '#227A42', 5) } bloom(p, 240, 180, 158); for (const [x, y] of [[238, 168], [252, 186], [228, 188], [244, 200], [256, 170]]) p.circ(x, y, 4, '#B86E0A'); p.oval(330, 110, 9, 6, '#FFFFFF', '#7CCBFF', 1.5) }),
  garden: page((p) => { p.rect(0, 0, 480, 360, 0, ['#86D98C', '#5DBE72']); const r = rnd(9); for (let i = 0; i < 90; i++) p.oval(r() * 480, r() * 360, 12, 5, 'rgba(40,130,70,0.25)'); for (let i = 0; i < 34; i++) { const x = r() * 470, y = r() * 350; if (Math.hypot(x - 240, y - 180) > 74) bloom(p, x, y, 13 + r() * 12, ['#FFC83D', '#8B72FF', '#FFFFFF', '#FB7A5A'][i % 4]) } p.path('M0 300Q140 250 200 360H0Z', '#EBD09A', '#C9A468', 4); bush(p, 60, 60, 42); bush(p, 420, 300, 48); bush(p, 440, 70, 30); bloom(p, 240, 180, 52) }),
  town: page((p) => { p.rect(0, 0, 480, 360, 0, '#7B8099'); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const X = x * 160 + 8, Y = y * 120 + 8; p.rect(X, Y, 144, 104, 10, ['#9BDF9A', '#73C98A']); if (x === 1 && y === 1) { p.path(`M${X} ${Y + 84}q50 -12 70 20h-70z`, '#EBD09A'); bush(p, X + 18, Y + 18, 12); bush(p, X + 126, Y + 88, 13); bloom(p, 240, 180, 17); continue } roof(p, X + 14, Y + 16, 62, 46, ['#F07A6A', '#5AA8F0', '#FFC05A', '#B08AF0'][(x + y * 2) % 4]); roof(p, X + 92, Y + 50, 38, 40, ['#5AA8F0', '#FFC05A', '#F07A6A'][(x * 2 + y) % 3]); bush(p, X + 110, Y + 24, 12); bush(p, X + 28, Y + 84, 10) } for (const y of [120, 240]) p.raw(`<path d="M0 ${y}H480" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="16 12"/>`); for (const x of [160, 320]) p.raw(`<path d="M${x} 0V360" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="16 12"/>`) }),
  island: page((p) => { p.rect(0, 0, 480, 360, 0, ['#5CC6F2', '#2E86D4']); for (let i = 0; i < 26; i++) p.path(`M${(i * 97) % 470} ${(i * 61) % 350}q10-7 20 0`, null, 'rgba(255,255,255,0.45)', 2.4); p.path('M70 190Q60 90 170 70Q250 20 330 70Q440 90 420 200Q430 300 310 310Q200 350 130 290Q70 270 70 190Z', '#FFE3A8').path('M88 190Q80 104 176 86Q250 40 324 86Q420 104 402 200Q408 286 304 294Q200 330 140 276Q90 258 88 190Z', ['#8FDB8C', '#5DBB6C']); for (const [x, y] of [[130, 150], [150, 236], [330, 120], [352, 230], [240, 84], [300, 274], [180, 110]]) bush(p, x, y, 12); p.path('M96 200Q160 190 190 180M290 180Q340 170 396 176', null, '#E8D9B0', 6); p.path('M330 160l22-34l22 34z', '#A7A3C4', '#6F6A96', 2).path('M345 137l7-11l7 11z', '#FFFFFF'); p.rect(188, 141, 104, 78, 8, '#8A90A8', '#6B7090', 2); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) p.rect(193 + x * 33, 146 + y * 24, 28, 19, 3, x === 1 && y === 1 ? '#86D98C' : ['#F07A6A', '#5AA8F0', '#FFC05A', '#B08AF0'][(x + y * 2) % 4]) }),
  earth: page((p) => { p.rect(0, 0, 480, 360, 0, ['#0B1038', '#241052']); for (let i = 0; i < 90; i++) p.circ((i * 197 + 31) % 480, (i * 113 + 7) % 360, 0.8 + (i % 5) * 0.3, 'rgba(255,255,255,0.7)'); p.circ(240, 180, 158, ['rgba(120,200,255,0.5)', 'rgba(120,200,255,0)', 'glow']).circ(240, 180, 134, ['#6FD0FF', '#1E6FC8', 'r'], '#0F3F80', 3).path('M130 120Q170 70 220 74Q230 100 190 112Q180 140 140 146ZM300 80Q350 100 360 150Q340 160 320 130Q300 120 300 80ZM140 220Q180 210 190 250Q180 290 160 270ZM290 250Q330 220 352 226Q330 280 290 290Z', ['#86EFAC', '#22A05A']).path('M210 180Q206 158 236 156Q270 154 272 178Q272 204 240 206Q212 204 210 180Z', '#8FDB8C', '#FFE3A8', 4).rect(232, 173, 16, 12, 2, '#8A90A8'); p.path('M120 180Q180 200 220 232M260 130Q320 140 366 190', null, 'rgba(255,255,255,0.55)', 9) }),
  planets: page((p) => { p.rect(0, 0, 480, 360, 0, ['#0A0C2C', '#1C0D40']); for (let i = 0; i < 110; i++) p.circ((i * 167 + 11) % 480, (i * 91 + 27) % 360, 0.6 + (i % 5) * 0.25, 'rgba(255,255,255,0.6)'); for (const r of [150, 210, 290, 390, 500]) p.circ(70, 300, r, null, 'rgba(255,255,255,0.16)', 2); p.circ(70, 300, 110, ['rgba(255,190,60,0.7)', 'rgba(255,190,60,0)', 'glow']); put(p, W.sun, 70, 300, 1.9); put(p, W.venus, 190, 210, 1.3); put(p, W.mars, 330, 172, 1.4); put(p, W.jupiter, 420, 96, 1.7); put(p, W.saturn, 400, 280, 1.4); p.circ(240, 180, 40, ['rgba(120,200,255,0.4)', 'rgba(120,200,255,0)', 'glow']); put(p, W.earth, 240, 180, 1.9) }),
  galaxy: page((p) => { p.rect(0, 0, 480, 360, 0, ['#090720', '#1B0A3C']); const r = rnd(5); for (let i = 0; i < 120; i++) p.circ(r() * 480, r() * 360, 0.5 + r(), 'rgba(255,255,255,0.5)'); p.group('translate(250 172) scale(1 0.62) rotate(-20)', () => { p.circ(0, 0, 210, ['rgba(180,120,255,0.55)', 'rgba(90,60,200,0)', 'glow']); for (let a = 0; a < 2; a++) for (let i = 0; i < 190; i++) { const t = i / 24, q = 16 + t * 24, g = t + a * Math.PI + (r() - 0.5) * 0.7; p.circ(q * Math.cos(g), q * Math.sin(g), 1.2 + r() * 3.6, ['#FFFFFF', '#BFE9FF', '#FFC6E8', '#D8C6FF'][i % 4]) } p.circ(0, 0, 54, ['rgba(255,240,190,1)', 'rgba(255,200,110,0)', 'glow']) }); p.circ(240, 180, 9, null, '#5DE2E7', 2.4) }),
}
const NAMES = Object.keys(layers), TEXT = ['A FLOWER, AS BIG AS YOUR HAND', 'IT GROWS IN A GARDEN', 'THE GARDEN IS IN A TOWN', 'THE TOWN IS ON AN ISLAND', 'THE ISLAND IS ON THE EARTH', 'THE EARTH FLIES ROUND THE SUN', 'AND ALL THIS IS IN ONE GALAXY'], cap = (n) => n[0].toUpperCase() + n.slice(1), Z = (i) => i * 60 - 180
const big = (z) => `(([e ^] of ((${z} - ([x position] of [Camera])) / 55)) * 100)`
const layer = (n, i) => ({ name: cap(n), from: cap(n), x: 0, y: 0, visible: i === 0, code: `
when green flag clicked
go to x: 0 y: 0
forever
  set size to ${big(Z(i))} %
  set [ghost] effect to ((60 - (size)) * 4)
  if <(size) < 35> then
    hide
  else
    show
  end
end` })
const extra = (name, from, z, px, py, scale, sound, more = {}, wave = '') => ({ name, from, visible: false, sounds: [sound], code: `
when green flag clicked
forever
  set size to (${big(z)} * ${scale}) %
  go to x: ((size) * ${px}) y: ((size) * ${py})
  if <([abs] of (${z} - ([x position] of [Camera]))) < 34> then
    show
  else
    hide
  end
${wave}end`, ...more })
const plate = (t) => pic(400, 36, (p) => p.rect(2, 2, 396, 32, 12, 'rgba(12,8,40,0.78)', '#FFC83D', 2.4).text(t, 200, 25, 17, '#FFFFFF'))
const cam = (x) => `Math.abs(s('Camera').x - (${x})) < 2`, sized = (n, a, b) => `s('${n}').size > ${a} && s('${n}').size < ${b}`
export default {
  id: 'L1S19', title: 'Zoom to the Stars', idea: 'Zoom means multiply. Every step makes all pictures a little smaller, by the same factor.',
  story: 'You look at a flower. Now fly up, higher and higher, and do not stop. Garden, town, island, Earth... where will the journey end?', how: 'The flag starts the flight. Up and down arrows fly by hand, space goes on by itself.',
  power: [['([e ^] of ())', 'a number that multiplies step by step'], ['([x position] of [Camera])', 'one hidden sprite steers all pictures'], ['if then else', 'show it or hide it']],
  scenes: { 'Deep Night': page((p) => p.rect(0, 0, 480, 360, 0, '#090720')) }, backdrops: ['Deep Night'],
  art: { ...Object.fromEntries(NAMES.map((n) => [cap(n), { costumes: { [n]: layers[n] } }])), Camera: { costumes: { dot: pic(6, 6, (p) => p.circ(3, 3, 2, '#FFFFFF')) } }, Text: { costumes: Object.fromEntries(TEXT.map((t, i) => ['text ' + (i + 1), plate(t)])) }, Balloon: { costumes: { balloon: pic(60, 84, (p) => p.path('M30 60L24 72H36Z', null, C.ink, 2).rect(22, 70, 16, 11, 3, '#A86B2A', C.ink, 2).circ(30, 32, 28, ['#FF8A9A', '#E0405A'], C.ink, 2.6).path('M30 4Q14 30 30 60Q46 30 30 4Z', '#FFE680', C.ink, 1.6)) } }, 'Shooting Star': { costumes: { shooting: pic(110, 40, (p) => p.path('M100 20L4 8L4 30Z', ['rgba(255,255,255,0)', 'rgba(190,235,255,0.9)', 'x']).poly(star(92, 20, 15), '#FFF6D0', '#FFC83D', 2)) } } },
  sprites: [
    ...NAMES.map(layer).reverse(),
    extra('Butterfly', 'Butterfly 1', -180, 0.9, 0.55, 0.6, 'Pop', {}, '  next costume\n  wait 0.05 seconds\n'),
    extra('Balloon', 'Balloon', -60, -1.5, 0.9, 0.6, 'Pop'),
    extra('Shooting Star', 'Shooting Star', 60, 1.7, 1.3, 0.5, 'Pop'),
    { name: 'Text', from: 'Text', costume: 'text 1', x: 0, y: -156, sounds: ['Fairydust'], code: `
when green flag clicked
switch costume to [text 1]
forever
  if <not <(costume number) = ((round ((([x position] of [Camera]) + 180) / 60)) + 1)>> then
    switch costume to ((round ((([x position] of [Camera]) + 180) / 60)) + 1)
    start sound [Fairydust]
    set size to 80 %
    repeat 5
      change size by 4
    end
  end
end` },
    { name: 'Camera', from: 'Camera', visible: false, x: -180, y: 0, sounds: ['Space Flyby'], code: `
when green flag clicked
hide
go to x: -180 y: 0
wait 2 seconds
broadcast [fly]

when I receive [fly]
glide ((180 - (x position)) / 13) secs to x: 180 y: 0
wait 3 seconds
start sound [Space Flyby]
glide 6 secs to x: -180 y: 0

when [up arrow] key pressed
stop [other scripts in sprite]
if <(x position) < 180> then
  change x by 4
end

when [down arrow] key pressed
stop [other scripts in sprite]
if <(x position) > -180> then
  change x by -4
end

when [space] key pressed
stop [other scripts in sprite]
broadcast [fly]` },
  ],
  steps: [
    { title: 'Seven pictures', do: 'All seven lie on top of each other in the middle: the flower in front, the galaxy behind everything. Each next picture shows the one before, three times smaller.' },
    { title: 'The camera', do: 'A small hidden sprite glides from x -180 to x 180. Its x tells how far we have flown. Every 60 steps a new picture has its best place.' },
    { title: 'Size that multiplies', do: 'The flower belongs to -180, the garden to -120, the town to -60. At its own place a picture has size 100. 60 steps later it is three times smaller.', code: 'set size to (([e ^] of ((-120 - ([x position] of [Camera])) / 55)) * 100) %' },
    { title: 'Hand over', do: 'A picture smaller than 60 starts to fade: ghost is 60 minus size, times 4. Under 35 it hides. Behind it the next one is already there.', code: 'set [ghost] effect to ((60 - (size)) * 4)' },
    { title: 'Copy it six times', do: 'All seven scripts are the same. Only one number is different: the place of the picture. Check it: -180, -120, -60, 0, 60, 120, 180.' },
    { title: 'By hand', do: 'Up and down stop the flight and move the camera by 4. The size does the rest, forward and backward. Space flies on.' },
    { title: 'The line below', do: 'Camera x plus 180, divided by 60, rounded, plus 1: that is the number of the text, from 1 to 7.' },
    { title: 'Butterfly, balloon, shooting star', do: 'They use the same size formula. Their x is a part of their size, so they fly to the middle when they get smaller.' },
  ],
  hints: ['The wrong picture is in front? Use go to front layer, first for the galaxy, last for the flower.', 'Everything jumps? All pictures must read the same camera.', 'e is about 2.7. If you divide by 55, then 60 steps make three times.', 'Scratch does not make pictures as big as you like. The next picture waits at its biggest size.'],
  extra: ['Add an eighth picture: a small bug on the flower. What is its place?', 'Let the text come in another language too.', 'Give each picture its own quiet sound.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'The flower gets smaller, the garden shows', test: [['wait', 1], ['is', sized('Flower', 95, 105) + ' && s("Flower").visible', 'The flight should start at the flower with size 100.'], ['until', '!s("Flower").visible', 9, 'The flower should shrink and disappear.'], ['is', 's("Garden").visible && s("Garden").size > 90', 'The garden should be there behind it.']] },
    { medal: 'silver', step: 4, text: 'Pictures hand over softly', test: [['until', 's("Flower").ghost > 30 && s("Flower").ghost < 95', 9, 'The flower should fade while it gets small.'], ['is', 's("Flower").visible && s("Garden").visible && s("Garden").ghost <= 0', 'While the flower fades, the garden should be fully there.']] },
    { medal: 'silver', step: 6, text: 'Up and down fly by hand', test: [['wait', 0.5], ...Array.from({ length: 10 }, () => [['key', 'up arrow', 0.05], ['wait', 0.05]]).flat(), ['is', cam(-140) + ' && ' + sized('Flower', 44, 53), 'Ten times up should bring the camera to -140, the flower to about 48.'], ['wait', 1], ['is', cam(-140), 'The camera should wait for you.'], ...Array.from({ length: 14 }, () => [['key', 'down arrow', 0.05], ['wait', 0.05]]).flat(), ['is', cam(-180) + ' && ' + sized('Flower', 95, 105), 'Down should bring the flower back, and not go farther than the start.']] },
    { medal: 'silver', step: 7, text: 'The right line for every place', test: [['put', 'Camera', -180, 0], ['until', 's("Text").number === 2', 9, 'At the garden line 2 should show.'], ['until', 's("Text").number === 3 && s("Town").visible', 9, 'At the town line 3 should show.']] },
    { medal: 'gold', step: 5, text: 'The flight reaches the galaxy and comes home', test: [['until', 's("Galaxy").size < 115 && s("Text").number === 7', 36, 'The flight should end at the galaxy.'], ['is', 's("Galaxy").visible && !s("Earth").visible && !s("Flower").visible', 'Only the last pictures should be left.'], ['until', 's("Flower").visible && s("Flower").size > 95', 14, 'Then it should fly back to the flower.']] },
  ],
  play: [['wait', 1], ['shot'], ['until', 's("Camera").x > -135', 9, 'garden'], ['shot'], ['until', 's("Camera").x > -62', 9, 'town'], ['shot'], ['until', 's("Camera").x > -2', 9, 'island'], ['shot'], ['until', 's("Camera").x > 58', 9, 'earth'], ['shot'], ['until', 's("Camera").x > 118', 9, 'planets'], ['shot'], ['until', 's("Camera").x > 178', 9, 'galaxy'], ['shot'], ['key', 'down arrow', 0.05], ['wait', 1], ['is', 's("Camera").x > 170', 'stops'], ['key', 'space', 0.05], ['until', 's("Camera").x < 0', 9, 'home'], ['flag'], ['wait', 0.5], ['is', 's("Flower").visible && s("Text").number === 1', 'flag']],
}
