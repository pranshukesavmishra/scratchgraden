import { C, dark, lite, pic, rnd, star } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const SKY = [['#9FE0FF', '#F1FCFF'], ['#48B4F5', '#D5F1FF'], ['#FFC98A', '#FFF1D6'], ['#B5CEEE', '#F3F8FF']], LAND = [['#A4E683', '#63BE57'], ['#7ED257', '#3F9A3B'], ['#E8BC62', '#B57A32'], ['#FFFFFF', '#CFE1F4']], S = ['spring', 'summer', 'autumn', 'winter']
const world = (i) => pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, SKY[i]).path('M0 214Q120 200 240 212T480 208V360H0Z', LAND[i]); const q = rnd(i + 3); p.path('M250 211Q236 250 290 284T230 360H330Q352 300 306 268T272 211Z', i === 3 ? '#DDE9F6' : lite(LAND[i][1], 0.42)); for (let k = 0; k < 46; k++) { const x = q() * 480, y = 224 + q() * 130; i === 0 && k % 3 === 0 ? p.circ(x, y, 3, ['#FF9BD2', '#FFFFFF', '#FFD94A'][k % 2]).circ(x, y, 1.2, C.orange) : p.path(`M${x} ${y}l-3 -7M${x + 2} ${y}l3 -8`, null, i === 3 ? 'rgba(120,150,190,0.35)' : 'rgba(40,80,20,0.28)', 2) } })
const hill = (k, i) => pic(520, 150, (p) => { const c = [['#8FD9A0', '#5DB57C'], ['#5DB07F', '#36805C'], ['#D98F5A', '#A9603C'], ['#DCE8F7', '#A9C1DE']][i], d = [['M0 150V90Q70 20 150 80T300 70T430 60T520 90V150Z', 'M0 150V120Q110 60 220 116T420 100T520 124V150Z'], ['M0 150V110L80 30L140 84L230 10L330 100L400 46L520 120V150Z', 'M0 150V124L120 74L210 120L330 70L520 130V150Z'], ['M0 150V70Q60 60 100 90T220 96Q290 0 380 70T520 60V150Z', 'M0 150V126Q90 92 200 122T400 118T520 112V150Z']][k]; p.path(d[0], lite(c[0], 0.3)).path(d[1], c); if (k === 1) p.path('M80 30L62 50L76 46L84 54L98 48ZM230 10L206 36L224 32L236 42L256 34Z', '#FFFFFF') })
const tree = (k, i) => pic(90, 110, (p) => { const f = [['#FFC2E2', '#F082BC'], ['#6FD06A', '#2F9A4A'], ['#FFB347', '#D9562B'], ['#EAF4FF', '#B7CFE8']][i]; p.path('M39 106L42 62H48L52 106Z', ['#A8703F', '#6E4423'], C.ink, 2.4)
  if (k === 0) { p.circ(28, 50, 19, f, C.ink, 2.6).circ(62, 50, 19, f, C.ink, 2.6).circ(45, 32, 24, f, C.ink, 2.6).circ(45, 50, 18, f) } else if (k === 1) for (const [y, w] of [[56, 34], [36, 28], [16, 21]]) p.path(`M${45 - w} ${y + 28}L45 ${y - 10}L${45 + w} ${y + 28}Z`, f, C.ink, 2.6); else p.oval(45, 42, 23, 38, f, C.ink, 2.6)
  if (i === 1 && k === 0) for (const [x, y] of [[32, 40], [56, 30], [60, 54], [40, 56]]) p.circ(x, y, 4, C.red, C.ink, 1.4) })
const house = (k) => pic(120, 110, (p) => { const [w, r] = [['#FFF1D0', C.red], ['#CFE8FF', '#5B6FD6'], ['#FFD6E6', '#8A5BD0'], ['#E2F6D8', '#D9822B']][k], t = k === 1 ? 34 : 46; if (k !== 1) p.rect(78, 14, 12, 28, 2, '#A8644A', C.ink, 2.4); p.rect(20, t, 80, 104 - t, 4, w, C.ink, 3).path(`M8 ${t + 4}L60 ${t - 38 + (k === 1 ? 6 : 0)}L112 ${t + 4}Z`, r, C.ink, 3).rect(50, 74, 20, 30, 3, dark(r, 0.25), C.ink, 2.4).circ(65, 90, 1.8, C.gold); for (const x of [28, 76]) p.rect(x, 60, 16, 16, 3, '#FFF3A8', C.ink, 2.2).line(x + 8, 60, x + 8, 76, C.ink, 1.6); if (k === 1) p.rect(52, 48, 16, 14, 3, '#FFF3A8', C.ink, 2.2) })
const beast = (k) => pic(96, 80, (p) => { const [b, h, e] = [['#FFFFFF', '#4B4660', 0], ['#FFB3C8', '#FFB3C8', 1], ['#FFFFFF', '#FFFFFF', 2], ['#F58B3C', '#F58B3C', 3], ['#B98A64', '#B98A64', 4], ['#E8DCCB', '#E8DCCB', 5]][k]; for (const x of [26, 38, 54, 66]) p.rect(x - 4, 54, 8, 20, 3, k === 0 ? '#4B4660' : dark(b, 0.12), C.ink, 2.2)
  if (k === 3) p.path('M18 44Q-2 40 6 18Q20 24 24 38Z', b, C.ink, 2.4).path('M6 18Q12 20 13 26L5 27Z', '#FFFFFF'); if (k === 0) { for (const [x, y] of [[24, 40], [34, 30], [48, 28], [60, 34], [58, 48], [42, 54], [28, 52]]) p.circ(x, y, 12, b, C.ink, 2.4); p.oval(43, 42, 24, 16, b) } else p.oval(44, 44, 28, 17, b, C.ink, 2.8); if (k === 2) p.oval(36, 40, 9, 7, C.ink).oval(54, 50, 7, 5, C.ink); if (k === 5) p.circ(16, 42, 7, '#FFFFFF', C.ink, 2)
  if (e === 5) for (const x of [66, 76]) p.oval(x, 10, 4.6, 14, h, C.ink, 2.4).oval(x, 11, 1.8, 9, '#FFB3C8'); else if (e === 3 || e === 1) p.path('M60 20L62 4L74 14ZM76 14L88 4L88 22Z', h, C.ink, 2.4); else if (e === 4) p.circ(62, 14, 6, h, C.ink, 2.4).circ(84, 14, 6, h, C.ink, 2.4); else p.oval(58, 22, 7, 4, h, C.ink, 2.2).oval(90, 22, 7, 4, h, C.ink, 2.2); if (e === 2) p.path('M64 12L62 4M82 12L84 4', null, '#C9B08A', 4)
  p.circ(73, 26, 15, h, C.ink, 2.8); const o = k === 0 ? '#FFFFFF' : C.ink; p.circ(69, 23, 2.4, o).circ(80, 23, 2.4, o); e === 1 || e === 2 ? p.oval(75, 32, 7, 5, k === 1 ? '#F07FA0' : '#FFC9D6', C.ink, 1.8).circ(73, 32, 1, C.ink).circ(78, 32, 1, C.ink) : p.circ(75, 30, 2.6, k === 0 ? '#FF9BB0' : C.ink) })
const visit = { ufo: pic(120, 80, (p) => p.path('M40 50L20 80H100L80 50Z', 'rgba(255,244,150,0.4)').path('M36 34Q38 6 60 6T84 34Z', ['#D9F6FF', '#7FD3F2'], C.ink, 2.6).circ(60, 26, 9, C.mint, C.ink, 2).circ(57, 25, 1.8, C.ink).circ(63, 25, 1.8, C.ink).oval(60, 40, 50, 13, ['#C9B8FF', '#7F5DF9'], C.ink, 2.8).circ(28, 41, 4, C.gold).circ(49, 46, 4, C.pink).circ(71, 46, 4, C.gold).circ(92, 41, 4, C.pink)), balloon: pic(140, 120, (p) => p.group('translate(25 0)', () => p.path('M45 6Q82 6 82 44Q82 66 56 86H34Q8 66 8 44Q8 6 45 6Z', C.red, C.ink, 2.8).path('M45 6Q62 20 60 46Q60 68 50 86H40Q30 68 30 46Q28 20 45 6Z', C.gold, C.ink, 2).line(36, 86, 38, 98, C.ink, 2).line(54, 86, 52, 98, C.ink, 2).rect(34, 97, 22, 16, 4, '#B9793A', C.ink, 2.4))), rocket: pic(130, 60, (p) => p.path('M30 20L4 30L30 40Z', [C.gold, C.red]).path('M28 14H82Q112 16 122 30Q112 44 82 46H28Z', ['#FFFFFF', '#C9D3EA'], C.ink, 2.8).path('M30 14L18 2H50L58 14ZM30 46L18 58H50L58 46Z', C.pink, C.ink, 2.4).circ(82, 30, 9, C.sky, C.ink, 2.4)) }
const night = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, 'rgba(18,14,78,0.72)'); const q = rnd(5); for (let i = 0; i < 70; i++) p.circ(q() * 480, q() * 190, 0.7 + q() * 1.5, '#FFFFFF'); star(p, 80, 50, 6, '#FFF3A8'); star(p, 300, 34, 5, '#FFF3A8'); p.circ(400, 60, 60, ['rgba(255,250,210,0.45)', 'rgba(255,250,210,0)', 'glow']).path('M408 34A28 28 0 1 0 424 78A24 24 0 0 1 408 34Z', '#FFF6C8') })
const fall = (i) => pic(560, 440, (p) => { if (i) for (let x = 0; x < 9; x++) for (let y = 0; y < 7; y++) { const a = x * 62 + ((x * 37 + 13) % 29), b = y * 60 + ((x * 53) % 47) + 8; i === 1 ? p.oval(a, b, 5, 3, '#FFB3DA', '#E879B4', 1) : i === 2 ? p.line(a, b, a - 4, b + 17, 'rgba(90,170,240,0.8)', 3) : i === 3 ? p.path(`M${a} ${b}q9 -7 13 3q-7 9 -13 -3Z`, ['#E8703A', '#FFB52E', '#C9452C'][x % 3], '#8A3A1A', 1) : p.circ(a, b, 2 + (x % 3), '#FFFFFF', 'rgba(130,160,200,0.5)', 1) } else p.rect(0, 0, 1, 1, 0, 'rgba(0,0,0,0.01)') })
const by12 = (f, n) => Object.fromEntries(S.flatMap((s, i) => [...Array(3)].map((_, k) => [`${n} ${s} ${k + 1}`, f(k, i)])))
const seasonal = `
when green flag clicked
forever
  switch costume to ((((backdrop number) - 1) * 3) + (kind))
end`
const place = (row) => row === 'back' ? ['go to x: (pick random -190 to 190) y: (pick random -38 to -26)', 'set size to (pick random 80 to 105) %'] : ['go to x: (pick random -195 to 195) y: (pick random -145 to -90)', 'set size to (0 - ((y position) * 0.7)) %']
const Thing = (name, from, x, y, size, order, row, others, look, extra = '', costume) => ({ name, from, ...(costume ? { costume } : {}), x, y, size, vars: { keep: 0, kind: 1 }, sounds: ['Pop', 'Coin'], code: `
when green flag clicked
set [keep] to 0
clear graphic effects

when [space] key pressed
if <(keep) = 0> then
  hide
  ${look}
  wait ${(order * 0.12 + 0.05).toFixed(2)} seconds
  set [ghost] effect to 100
  show
  ${place(row).join('\n  ')}
  repeat until <not ${others.length === 1 ? `<touching [${others[0]}] ?>` : `<<touching [${others[0]}] ?> or <touching [${others[1]}] ?>>`}>
    ${place(row).join('\n    ')}
  end
  start sound [Pop]
  change size by -6
  repeat 5
    change [ghost] effect by -20
  end
end

when this sprite clicked
start sound [Coin]
set [keep] to (1 - (keep))
set [brightness] effect to ((keep) * 22)
${extra}` })
const next = [['key', 'space', 0.1], ['wait', 1.4], ['until', '["House", "Tree 1", "Tree 2", "Animal 1", "Animal 2", "Animal 3"].every((n) => s(n).visible && s(n).ghost < 5)', 5, 'After some time all things should have found a place.'], ['wait', 0.1]], BACK = ['House', 'Tree 1', 'Tree 2'], FRONT = ['Animal 1', 'Animal 2', 'Animal 3']
const pairs = [BACK, FRONT].flatMap((r) => [[r[0], r[1]], [r[0], r[2]], [r[1], r[2]]])
export default {
  id: 'L1S28', title: 'World Maker', idea: 'Chance needs rules. Without rules you get a mess, with rules you get a new world each time.',
  story: 'Press space, and a new world is born. Houses, trees and animals look for a good place. You like something? Click it, and it moves with you into the next world.', how: 'Space makes a new world. Keys 1 to 4: spring, summer, autumn, winter. Click a thing to keep it, click again to let it go.',
  power: [['set [keep] to 1', 'a variable remembers a number, here: 1 means stay'], ['(keep)', 'the number in the box'], ['(backdrop number)', 'which backdrop is on now: 1, 2, 3 or 4']],
  art: { Hills: { costumes: by12(hill, 'hills') }, Tree: { costumes: by12(tree, 'tree') }, House: { costumes: Object.fromEntries([0, 1, 2, 3].map((k) => [`house-${k + 1}`, house(k)])) }, Animal: { costumes: Object.fromEntries(['sheep', 'pig', 'cow', 'fox', 'bear', 'rabbit'].map((n, k) => [n, beast(k)])) }, Visitor: { costumes: visit }, Night: { costumes: { night } }, Weather: { costumes: Object.fromEntries(['dry', 'petals', 'rain', 'leaves', 'snow'].map((n, i) => [n, fall(i)])) }, Sun: { costumes: { sun: pic(110, 110, (p) => p.circ(55, 55, 54, ['rgba(255,240,150,0.7)', 'rgba(255,240,150,0)', 'glow']).circ(55, 55, 25, ['#FFF7C2', '#FFC93D'], '#F0A020', 2)) } }, Cloud: { costumes: { cloud: pic(110, 56, (p) => p.path('M22 48A15 15 0 0 1 24 20A22 22 0 0 1 66 14A18 18 0 0 1 90 48Z', 'rgba(255,255,255,0.94)', 'rgba(120,150,190,0.35)', 2)) } } },
  scenes: Object.fromEntries(S.map((s, i) => [s, world(i)])), backdrops: S,
  vars: {},
  stage: { sounds: ['Magic Spell', 'Wand'], code: `
when green flag clicked
switch backdrop to [spring]
${S.map((s, i) => `
when [${i + 1}] key pressed
switch backdrop to [${s}]
start sound [Wand]`).join('\n')}

when [space] key pressed
start sound [Magic Spell]` },
  sprites: [
    { name: 'Night', from: 'Night', x: 0, y: 0, visible: false, code: `
when green flag clicked
hide

when [space] key pressed
if <(pick random 1 to 3) = 1> then
  show
else
  hide
end` },
    { name: 'Sun', from: 'Sun', x: -150, y: 128, code: `
when green flag clicked
show

when [space] key pressed
wait 0.05 seconds
go to x: (pick random -200 to 200) y: (pick random 105 to 140)
if <touching [Night] ?> then
  hide
else
  show
end` },
    ...[[-70, 122, 80, 0.4], [110, 96, 110, 0.7]].map(([x, y, size, v], i) => ({ name: `Cloud ${i + 1}`, from: 'Cloud', x, y, size, code: `
when green flag clicked
forever
  change x by ${v}
  if <(x position) > 285> then
    go to x: -285 y: (pick random 70 to 150)
    set size to (pick random 60 to 130) %
  end
end` })),
    { name: 'Hills', from: 'Hills', x: 0, y: 6, vars: { kind: 1 }, code: `
when [space] key pressed
set [kind] to (pick random 1 to 3)
${seasonal}` },
    { name: 'Visitor', from: 'Visitor', x: -285, y: 90, visible: false, sounds: ['Fairydust'], code: `
when green flag clicked
hide

when [space] key pressed
if <(pick random 1 to 6) = 1> then
  next costume
  go to x: -290 y: (pick random 60 to 120)
  show
  start sound [Fairydust]
  repeat until <(x position) > 280>
    change x by 5
    change y by (([sin] of ((x position) * 3)) * 1.5)
  end
  hide
end` },
    Thing('House', 'House', -30, -30, 100, 0, 'back', ['Tree 1', 'Tree 2'], 'switch costume to (pick random 1 to 4)'),
    Thing('Tree 1', 'Tree', -160, -30, 100, 1, 'back', ['House', 'Tree 2'], 'set [kind] to (pick random 1 to 3)', seasonal), { ...Thing('Tree 2', 'Tree', 120, -32, 95, 2, 'back', ['House', 'Tree 1'], 'set [kind] to (pick random 1 to 3)', seasonal), vars: { keep: 0, kind: 2 } },
    Thing('Animal 1', 'Animal', -150, -110, 77, 3, 'front', ['Animal 2', 'Animal 3'], 'switch costume to (pick random 1 to 6)', '', 'sheep'), Thing('Animal 2', 'Animal', 30, -135, 94, 4, 'front', ['Animal 1', 'Animal 3'], 'switch costume to (pick random 1 to 6)', '', 'fox'), Thing('Animal 3', 'Animal', 170, -98, 69, 5, 'front', ['Animal 1', 'Animal 2'], 'switch costume to (pick random 1 to 6)', '', 'cow'),
    { name: 'Weather', from: 'Weather', costume: 'dry', x: 0, y: 0, vars: { falls: 0 }, code: `
when green flag clicked
set [falls] to 0
go to x: 0 y: 0
forever
  switch costume to (((falls) * (backdrop number)) + 1)
  change y by -4
  if <(y position) < -30> then
    change y by 60
  end
end

when [space] key pressed
set [falls] to (pick random 0 to 1)` },
  ],
  steps: [
    { title: 'One house', do: 'When space is pressed: hide, take a random costume, go to a random x. Y only from -38 to -26, because a house does not fly.', code: 'go to x: (pick random -190 to 190) y: (pick random -38 to -26)' },
    { title: 'Look for a free place', do: 'A tree may stand on the house. So try again: repeat until not touching House, go to a new random place. Do it while ghost is 100, then nobody sees it.', code: 'repeat until <not <touching [House] ?>>\n  go to x: (pick random -190 to 190) y: -32\nend' },
    { title: 'One after the other', do: 'If all look at the same moment, nobody knows where the others will be. Let each thing wait a bit longer than the one before.' },
    { title: 'Near is big', do: 'Animals live in the front: y from -145 to -90. Lower means nearer, so make it bigger. Size is 0 minus y times 0.7.', code: 'set size to (0 - ((y position) * 0.7)) %' },
    { title: 'Four seasons', do: 'Trees and hills have 3 shapes for each season, 12 costumes in a row. Backdrop number minus 1, times 3, plus the kind gives the right one.' },
    { title: 'Weather', do: 'Falls is random 0 or 1. Falls times backdrop number plus 1: that is dry, or just the weather of this season. Never snow in summer.' },
    { title: 'Keep it', do: 'A click changes keep from 0 to 1 or back. A kept thing shines. When space comes, only things with keep 0 look for a new place.' },
    { title: 'A rare visitor', do: 'Pick random 1 to 6. Only if it is 1, somebody flies by. Rare things make people press space again and again.' },
  ],
  hints: ['A thing is searching for ever? There is no free place. Make things smaller or the space wider.', 'A hidden sprite touches nothing. Use ghost 100 while it searches.', 'A tree stands on the house? The house came after it. Check the waiting times.', 'Search with a size a bit too big, then make the thing smaller. So a little air stays between them.', 'Want a visitor now? Use 1 to 1 while you test, then go back to 1 to 6.'],
  extra: ['Add a fourth animal. How much space do you still have?', 'Let the animals walk a little, but not into each other.', 'Make a fifth season from another planet.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Each space press makes another world', test: [['wait', 0.3], ['bot', '(window.w = new Set(), window.c = new Set(), [])', 0.05], ...[1, 2, 3, 4, 5].flatMap(() => [...next, ['bot', '(window.w.add(Math.round(s("House").x)), window.c.add([1, 2, 3].map((n) => s("Animal " + n).costume).join()), [])', 0.05]]), ['is', 'window.w.size > 3 && window.c.size > 2', 'The house should move, and other animals should come.']] },
    { medal: 'silver', step: 3, text: 'Nothing stands on another thing', test: [['wait', 0.3], ['bot', '(window.w = new Set(), [])', 0.05], ...[...Array(10)].flatMap(() => [...next, ['bot', '(window.w.add(s("House").x), [])', 0.05], ['is', `${JSON.stringify(pairs)}.every(([a, b]) => s(a).visible && s(b).visible && s(a).ghost < 5 && !touch(a, b))`, 'House, trees and animals should all show and not touch each other.']]), ['is', 'window.w.size > 5', 'The places should change from world to world.']] },
    { medal: 'silver', step: 4, text: 'Animals stand on the ground, near ones are bigger', test: [['wait', 0.3], ['bot', '(window.w = new Set(), [])', 0.05], ...[1, 2, 3, 4].flatMap(() => [...next, ['bot', '(window.w.add(s("Animal 1").x), [])', 0.05], ['is', `[1, 2, 3].map((n) => s("Animal " + n)).every((a, i, L) => a.y < -80 && a.y > -156 && L.every((b) => b.y > a.y - 8 || b.size > a.size))`, 'Animals should be on the ground, and the lower one should be bigger.']]), ['is', 'window.w.size > 2', 'The animals should find new places.']] },
    { medal: 'silver', step: 5, text: 'Keys 1 to 4 change backdrop, hills and trees', test: [['wait', 0.3], ...[4, 2, 3, 1].flatMap((n) => [['key', `${n}`, 0.1], ['wait', 0.2], ['is', `backdrop() === "${S[n - 1]}" && ["Hills", "Tree 1", "Tree 2"].every((t) => s(t).costume.includes("${S[n - 1]}"))`, `Key ${n} should bring ${S[n - 1]} for all of them.`]])] },
    { medal: 'silver', step: 6, text: 'The weather is random and fits the season', test: [['wait', 0.3], ['key', '4', 0.1], ['bot', '(window.w = new Set(), [])', 0.05], ...[...Array(8)].flatMap(() => [['key', 'space', 0.1], ['wait', 0.9], ['bot', '(window.w.add(s("Weather").costume), [])', 0.05]]), ['is', '[...window.w].sort().join() === "dry,snow"', 'In winter it should be dry or snow, by chance.'], ['key', '2', 0.1], ['wait', 0.2], ['is', '["dry", "rain"].includes(s("Weather").costume)', 'In summer there must be no snow.']] },
    { medal: 'gold', step: 7, text: 'A clicked thing comes along into the next world', test: [['wait', 0.3], ...next, ['click', 'House'], ['wait', 0.5], ['click', 'Animal 2'], ['wait', 0.5], ['bot', '(window.k = ["House", "Animal 2"].map((n) => [s(n).x, s(n).costume].join()).join(), window.t = s("Tree 1").x, [])', 0.05], ['is', 's("House").bright > 5', 'A kept thing should shine.'], ...next, ...next, ['is', '["House", "Animal 2"].map((n) => [s(n).x, s(n).costume].join()).join() === window.k && s("Tree 1").x !== window.t', 'House and animal should stay, the tree should move.'], ['is', '!touch("House", "Tree 1") && !touch("House", "Tree 2")', 'New things should look for places around the kept ones.'], ['click', 'House'], ['wait', 0.5], ...next, ...next, ['is', 's("House").x !== Number(window.k.split(",")[0])', 'After a second click the house should be free again.']] },
    { medal: 'gold', step: 8, text: 'A visitor comes, but not often', test: [['wait', 0.3], ['bot', '(window.n = 0, window.m = 0, [])', 0.05], ...[...Array(36)].flatMap(() => [['key', 'space', 0.1], ['wait', 0.9], ['bot', '(window.n += s("Visitor").visible && s("Visitor").x < -90 ? 1 : 0, window.m++, [])', 0.05]]), ['is', 'window.n > 0', 'In 36 worlds at least one visitor should come.'], ['is', 'window.n < 20', 'A visitor should be rare.']] },
  ],
  play: [['wait', 0.3], ...next, ['key', '3', 0.1], ...next, ['wait', 0.3], ['shot'], ['key', '4', 0.1], ...next, ...next, ['shot'], ['key', '2', 0.1], ...next, ['bot', '(Math.floor(time() * 2) % 3 === 0 ? ["space"] : [])', 60, 's("Visitor").visible && s("Visitor").x > -60 && !["House", "Tree 1", "Tree 2", "Animal 3"].some((n) => s(n).ghost > 5)'], ['shot']],
}
void card
