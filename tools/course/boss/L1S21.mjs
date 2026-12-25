import { C, dark, lite, pic, rnd, star } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const sky = (p, a, b, n = 60) => { p.rect(0, 0, 480, 360, 0, [a, b]); const q = rnd(7); for (let i = 0; i < n; i++) p.circ(q() * 480, q() * 170, 0.5 + q() * 1.2, 'rgba(255,255,255,0.6)') }
const hills = (p, c1, c2, c3) => p.path('M0 214Q60 176 120 206T250 196T372 208T480 186V360H0Z', c1).path('M0 258Q90 214 180 250T350 240T480 246V360H0Z', c2).path('M0 306Q120 270 250 300T480 292V360H0Z', c3)
const clouds = (p, f) => { for (const [x, y, k] of [[60, 60, 1.2], [180, 40, 1.5], [310, 62, 1.3], [430, 44, 1.4]]) p.group(`translate(${x} ${y}) scale(${k})`, () => p.oval(0, 8, 56, 15, f).circ(-26, -2, 18, f).circ(2, -10, 25, f).circ(30, 0, 17, f)) }
const tree = (p, x, y, k, f) => p.group(`translate(${x} ${y}) scale(${k})`, () => { p.rect(-4, -20, 8, 24, 2, '#3A2A4A'); for (const [a, w] of [[-18, 24], [-34, 20], [-50, 15]]) p.path(`M${-w} ${a}L0 ${a - 30}L${w} ${a}Z`, f) })
const SC = {
  Title: pic(480, 360, (p) => { sky(p, '#1B1450', '#59419E'); clouds(p, 'rgba(20,14,60,0.55)'); hills(p, '#3E3483', '#2E2768', '#201B4D'); for (const [x, k] of [[60, 1], [110, 0.7], [380, 0.9], [430, 1.2]]) tree(p, x, 330, k, '#171340') }),
  Hills: pic(480, 360, (p) => { sky(p, '#14103F', '#4A4390', 20); clouds(p, 'rgba(12,9,42,0.72)'); hills(p, '#38337A', '#28245E', '#1B1845'); for (const [x, k] of [[70, 1], [120, 0.7], [365, 0.9], [420, 1.2]]) tree(p, x, 334, k, '#121033'); p.rect(214, 262, 46, 34, 3, '#120F33').path('M206 264L237 238L268 264Z', '#0C0A26').rect(222, 272, 11, 12, 1, '#FFD76B').rect(240, 272, 11, 12, 1, '#FFD76B') }),
  Road: pic(480, 360, (p) => { sky(p, '#151248', '#6A57AE'); hills(p, '#3E3880', '#2C2765', '#231F55'); for (let i = 0; i < 9; i++) { const h = 40 + (i * 37) % 50, x = 20 + i * 52; p.rect(x, 236 - h, 40, h + 10, 3, '#1A1746'); for (let a = 0; a < 2; a++) for (let b = 0; b * 16 < h - 16; b++) if ((i + a + b) % 3) p.rect(x + 7 + a * 16, 244 - h + b * 16, 8, 9, 1, '#FFD76B') } p.rect(0, 240, 480, 120, 0, ['#4A4870', '#2A2848']).rect(0, 238, 480, 8, 0, '#8480B0'); for (let i = 0; i < 9; i++) p.rect(8 + i * 56, 294, 32, 5, 2, '#FFE9A0'); for (const x of [96, 384]) p.rect(x - 2, 130, 5, 112, 1, '#0F0D30').path(`M${x} 132Q${x} 122 ${x + 22} 124`, null, '#0F0D30', 5).circ(x + 24, 130, 30, ['rgba(255,226,140,0.6)', 'rgba(255,226,140,0)', 'glow']).circ(x + 24, 128, 5, '#FFF3C4') }),
  Hall: pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#53356E', '#33204D']); for (let i = 0; i < 13; i++) p.line(i * 40, 0, i * 40, 268, 'rgba(255,255,255,0.05)', 14); p.rect(0, 262, 480, 14, 0, '#8A5A8F').rect(0, 276, 480, 84, 0, ['#6E4568', '#45294A']); for (let i = 0; i < 9; i++) p.line(i * 60, 276, i * 74 - 50, 360, 'rgba(0,0,0,0.25)', 2); p.rect(20, 296, 440, 30, 4, ['#C23B62', '#8E2347'], '#FFCF70', 2.5); for (const x of [80, 330]) { p.rect(x, 74, 72, 104, 6, ['#1A1550', '#4A4390'], '#C99A5B', 6).line(x + 36, 76, x + 36, 176, '#C99A5B', 4).line(x + 2, 124, x + 70, 124, '#C99A5B', 4).path(`M${x - 8} 66Q${x + 6} 130 ${x - 10} 190H${x + 6}Q${x + 22} 130 ${x + 16} 66Z`, '#B8335C').path(`M${x + 80} 66Q${x + 66} 130 ${x + 82} 190H${x + 66}Q${x + 50} 130 ${x + 56} 66Z`, '#B8335C') } p.circ(240, 96, 66, ['rgba(255,210,120,0.5)', 'rgba(255,210,120,0)', 'glow']).path('M240 40V66M212 90Q240 60 268 90', null, '#C99A5B', 4); for (const x of [212, 240, 268]) p.rect(x - 3, 84, 6, 14, 1, '#FFF6E0').path(`M${x} 70q5 7 0 13q-5 -6 0 -13Z`, '#FFB52E') }),
  Garden: pic(480, 360, (p) => { sky(p, '#231C62', '#8A6BC0', 20); clouds(p, 'rgba(24,18,70,0.6)'); hills(p, '#4C4590', '#2F6A66', '#1F5148'); for (const [x, k] of [[60, 1.3], [420, 1.4], [110, 0.9]]) tree(p, x, 316, k, '#153B3A'); p.rect(236, 170, 8, 140, 2, '#151238').circ(240, 160, 60, ['rgba(255,226,140,0.55)', 'rgba(255,226,140,0)', 'glow']).path('M226 172L230 146H250L254 172Z', '#FFF0B8', '#151238', 3).path('M224 146L240 134L256 146Z', '#151238'); for (const [x, y] of [[90, 330], [170, 340], [330, 336], [400, 344]]) p.oval(x, y, 34, 6, 'rgba(160,190,240,0.35)') }),
}
SC['Your Storm'] = SC.Hills
const bolt = pic(120, 200, (p) => { const d = 'M66 2L34 86H58L40 128H62L50 198L92 104H68L88 62H64L82 2Z'; p.path(d, 'rgba(190,210,255,0.45)', 'rgba(170,190,255,0.35)', 16).path(d, ['#FFFFFF', '#FFF2A0'], '#FFFFFF', 2) })
const frame = pic(480, 360, (p) => { const g = ['#D13A5E', '#7E1737']; p.path('M0 0H480V360H444Q428 200 452 40H28Q52 200 36 360H0Z', g).rect(0, 0, 480, 34, 0, g); for (const x of [8, 20]) p.path(`M${x} 30Q${x + 16} 200 ${x} 360`, null, 'rgba(60,5,25,0.45)', 4).path(`M${480 - x} 30Q${464 - x} 200 ${480 - x} 360`, null, 'rgba(60,5,25,0.45)', 4); for (let i = 0; i < 8; i++) p.path(`M${i * 60} 30Q${i * 60 + 30} 62 ${i * 60 + 60} 30Z`, i % 2 ? '#B22A4E' : '#C93458', '#FFCF70', 2.4); p.line(0, 31, 480, 31, '#FFCF70', 4); for (const x of [31, 449]) p.circ(x, 214, 7, '#FFCF70', '#8A5A1E', 2) })
const rain = pic(620, 480, (p) => { for (let x = 0; x < 14; x++) for (let y = 0; y < 8; y++) { const a = x * 45 + ((y * 23) % 31), b = y * 60 + ((x * 41) % 43); p.line(a, b, a - 5, b + 22, 'rgba(170,205,255,0.85)', 2.4) } })
const bow = pic(420, 220, (p) => ['#FF5C6E', '#FF9F43', '#FFD94A', '#3DDC84', '#38BDF8', '#8B72FF'].forEach((c, i) => p.path(`M${20 + i * 11} 214A${190 - i * 11} ${190 - i * 11} 0 0 1 ${400 - i * 11} 214`, null, c, 12)))
const gone = `
when backdrop switches to [Title]
stop [other scripts in sprite]
hide
clear sound effects`
const strike = (x, s, w) => `go to x: ${x} y: ${s - 34}
set size to ${s} %
show
broadcast [flash]
wait 0.25 seconds
hide
wait ((110 - (size)) / 25) seconds
set volume to (size) %
set [pitch] effect to ((size) - 160)
start sound [Boom Cloud]
wait ${w} seconds`
const Car = (name, from, costume, y, size, dir, first, high) => ({ name, from, costume, x: -260 * dir, y, size, visible: false, dir: dir > 0 ? 90 : -90, rot: 'left-right', sounds: ['Car Vroom', 'Car Horn'], code: `
when backdrop switches to [Road]
wait ${first} seconds
go to x: ${-260 * dir} y: ${y}
show
glide 2 secs to x: 0 y: ${y}
glide 2 secs to x: ${260 * dir} y: ${y}
hide

when backdrop switches to [Road]
set volume to 10 %
set [pan left/right] effect to ${-100 * dir}
set [pitch] effect to ${high}
wait ${first} seconds
repeat 4
  start sound [Car Vroom]
  repeat 3
    change volume by 7.5
    change [pan left/right] effect by ${8 * dir}
    wait 0.08 seconds
  end
end
start sound [Car Horn]
repeat 4
  start sound [Car Vroom]
  repeat 3
    change volume by -7.5
    change [pan left/right] effect by ${8 * dir}
    change [pitch] effect by -16
    wait 0.05 seconds
  end
end
${gone}` })
const Walker = (name, from, costumes, size, y, first, dir, steps, wait, sound, pitch, vol) => ({ name, from, costumes, x: -230 * dir, y, size, visible: false, dir: dir > 0 ? 90 : -90, rot: 'left-right', sounds: [sound], code: `
when backdrop switches to [Hall]
wait ${first} seconds
go to x: ${-230 * dir} y: ${y}
set volume to ${vol} %
set [pitch] effect to ${pitch}
set [pan left/right] effect to ${-100 * dir}
show
repeat ${steps}
  next costume
  change x by ${(460 / steps) * dir}
  change y by 4
  wait ${wait / 2} seconds
  change y by -4
  start sound [${sound}]
  change [pan left/right] effect by ${(200 / steps) * dir}
  wait ${wait / 2} seconds
end
hide
${gone}` })
const go = [['wait', 0.2], ['key', 'space', 0.1], ['until', 'backdrop() === "Hills"', 2, 'Space should start the show.']]
const jump = (b) => [['wait', 0.3]]
const rec = `(() => { const b = s('Bolt'), n = played().filter((q) => /boom/i.test(q)).length, r = window.r; if (b.visible && !r.on) r.light.push(time()); r.on = b.visible; if (n > r.n) { r.boom.push(time()); r.vol.push(b.volume); r.n = n } return [] })()`
const clear = ['bot', '(window.r = { on: false, n: played().filter((q) => /boom/i.test(q)).length, light: [], boom: [], vol: [] }, [])', 0.05]
export default {
  id: 'L1S21', title: 'Storm Theater', idea: 'Near is loud, far is soft and late. If the sound follows the picture, your ears believe what your eyes see.',
  story: 'Curtain up! A storm comes over the hills, cars race through the night, somebody walks through the old hall, and then comes the rain. Close your eyes: can you still follow the story?', how: 'Space starts the show, or starts it again. At the end you are the storm: click into the sky. High is near, low is far.',
  power: [['change [pan left/right] effect by 2', 'moves the sound from the left ear to the right ear'], ['broadcast [flash]', 'tells all sprites: now!'], ['when I receive [flash]', 'starts when somebody has called flash']],
  art: { Bolt: { costumes: { bolt } }, Flash: { costumes: { flash: pic(480, 360, (p) => p.rect(0, 0, 480, 360, 0, '#E9EEFF')) } }, Rain: { costumes: { rain } }, Rainbow: { costumes: { rainbow: bow } }, Curtain: { costumes: { frame } }, Sign: { costumes: Object.fromEntries([['start', 'Storm Theater', 'Space: curtain up'], ['yours', 'You are the storm', 'Click into the sky'], ['end', 'The End', '']].map(([n, a, b]) => [n, card(n === 'yours' ? 250 : 280, n === 'yours' ? 62 : 84, (p) => n === 'yours' ? p.text(a, 125, 30, 19, '#FFFFFF').text(b, 125, 48, 12, '#FFE27A') : p.text(a, 140, b ? 39 : 50, 28, '#FFFFFF').text(b, 140, 64, 15, '#FFE27A'), ['#5B2A66', '#2E1540'], '#FFCF70')])) } },
  scenes: SC, backdrops: ['Title', 'Hills', 'Road', 'Hall', 'Garden', 'Your Storm'], vars: {},
  stage: { sounds: ['Tada'], code: `
when green flag clicked
switch backdrop to [Title]

when [space] key pressed
broadcast [show]

when I receive [show]
stop all sounds
switch backdrop to [Title]
wait 0.3 seconds
switch backdrop to [Hills]
wait 13 seconds
switch backdrop to [Road]
wait 10 seconds
switch backdrop to [Hall]
wait 13.5 seconds
switch backdrop to [Garden]
wait 15 seconds
start sound [Tada]
wait 3 seconds
switch backdrop to [Your Storm]` },
  sprites: [
    { name: 'Rainbow', from: 'Rainbow', x: 0, y: 24, visible: false, code: `
when backdrop switches to [Garden]
wait 9 seconds
set [ghost] effect to 100
show
repeat 40
  change [ghost] effect by -1.5
  wait 0.05 seconds
end

when backdrop switches to [Your Storm]
hide
${gone}` },
    { name: 'Bolt', from: 'Bolt', x: 0, y: 40, visible: false, sounds: ['Boom Cloud'], code: `
when backdrop switches to [Hills]
wait 0.8 seconds
${strike(-120, 35, 0.6)}
${strike(110, 60, 0.6)}
${strike(-20, 100, 1)}

when backdrop switches to [Your Storm]
forever
  wait until <mouse down?>
  set size to (((mouse y) + 90) / 2.4) %
  go to x: (mouse x) y: ((size) - 34)
  show
  broadcast [flash]
  wait 0.25 seconds
  hide
  wait ((110 - (size)) / 25) seconds
  set volume to (size) %
  set [pitch] effect to ((size) - 160)
  start sound [Boom Cloud]
end
${gone}` },
    Car('Night Car', 'Convertible', 'convertible', -112, 74, 1, 0.3, 60),
    Car('Bus', 'City Bus', 'City Bus-a', -84, 62, -1, 4.9, -60),
    Walker('Golem', 'Golem', ['golem-calm', 'golem-angry'], 62, -72, 6.4, -1, 10, 0.6, 'Low Tom', -120, 100), Walker('Cat', 'Cat', ['cat-a', 'cat-b'], 66, -92, 3.4, 1, 16, 0.16, 'Pop', 60, 35), Walker('Pixel', 'Pixel', ['pixel-run1', 'pixel-run2', 'pixel-run3', 'pixel-run4'], 84, -86, 0.4, 1, 12, 0.22, 'Tap Conga', 40, 70),
    ...[['Little Slime', 'Slime', 'slime-a', -96, -112, 90, 9.6], ['Chip', 'Chip', 'chip-a', 92, -108, 95, 10.4]].map(([name, from, costume, x, y, size, first]) => ({ name, from, costume, x, y, size, visible: false, sounds: ['Boing'], code: `
when backdrop switches to [Garden]
wait ${first} seconds
go to x: ${x} y: ${y}
set [pan left/right] effect to ${Math.sign(x) * 60}
show
repeat 8
  start sound [Boing]
  change y by 22
  wait 0.2 seconds
  change y by -22
  wait 0.3 seconds
end

when backdrop switches to [Your Storm]
hide
${gone}` })),
    { name: 'Rain', from: 'Rain', x: 0, y: 0, visible: false, sounds: ['Shaker', 'Water Drop'], code: `
when backdrop switches to [Garden]
set [ghost] effect to 100
set volume to 0 %
show
repeat 40
  change [ghost] effect by -2
  change volume by 2
  wait 0.05 seconds
end
wait 2 seconds
repeat 40
  change [ghost] effect by 2
  change volume by -2
  wait 0.05 seconds
end
hide
stop [other scripts in sprite]

when backdrop switches to [Garden]
forever
  go to x: 6 y: 30
  repeat 6
    change x by -2
    change y by -10
  end
end

when backdrop switches to [Garden]
forever
  start sound [Shaker]
  wait 0.15 seconds
end
${gone}` },
    { name: 'Flash', from: 'Flash', x: 0, y: 0, visible: false, code: `
when I receive [flash]
set [ghost] effect to 25
show
repeat 8
  change [ghost] effect by 9
end
hide
${gone}` },
    { name: 'Curtain', from: 'Curtain', x: 0, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
go to [front] layer` },
    { name: 'Sign', from: 'Sign', costume: 'start', x: 0, y: 14, code: `
when green flag clicked
go to [front] layer

when backdrop switches to [Title]
switch costume to [start]
go to x: 0 y: 14
show

when backdrop switches to [Hills]
hide

when backdrop switches to [Garden]
wait 14 seconds
switch costume to [end]
show

when backdrop switches to [Your Storm]
switch costume to [yours]
go to x: 0 y: -138` },
  ],
  steps: [
    { title: 'Five pictures', do: 'The Stage is the director: switch backdrop, wait, next backdrop. All others begin with when backdrop switches to. Title sends everybody off the stage.' },
    { title: 'Lightning', do: 'A small bolt is far away, a big one is near. Show it for 0.25 seconds and call flash. The white picture hears it and fades.' },
    { title: 'Thunder comes late', do: 'Sound is slower than light. Wait 110 minus size, divided by 25. A size of 35 gives 3 seconds, a size of 100 only 0.4. The volume is just the size.', code: 'wait ((110 - (size)) / 25) seconds\nset volume to (size) %\nstart sound [Boom Cloud]' },
    { title: 'A car goes by', do: 'Two scripts: one glides, one makes the sound. It comes: louder in 12 steps. It goes: softer in 12 steps. Pan moves from -100 to 100 all the time, so the car drives from ear to ear.' },
    { title: 'The falling tone', do: 'When a car has passed, its tone falls. In the second half change pitch by -16 in each step. The bus does it all from right to left, and deeper.' },
    { title: 'Who is walking there?', do: 'Three walkers, one script, other numbers. Pixel: quick and light. Cat: very soft. Golem: slow, loud and deep. The sound comes when the foot is down.' },
    { title: 'Rain', do: 'Three scripts at once: one moves the drops, one plays the noise, one lets ghost and volume change together. First the rain grows, then it fades.', code: 'repeat 40\n  change [ghost] effect by -2\n  change volume by 2\n  wait 0.05 seconds\nend' },
    { title: 'Happy end', do: 'After the rain a rainbow appears, and two friends jump, one in the left ear, one in the right ear. Then the sign: The End.' },
    { title: 'You are the storm', do: 'In the last picture a click makes the lightning. The height of the mouse gives the size, and the size gives all the rest.' },
  ],
  hints: ['You hear nothing? Volume may still be 0 from the scene before. Set it at the start.', 'Try it with headphones. Only then can you hear left and right.', 'Two shows run at once? A new message starts its script again from the top, a key does not. So let space send a message.', 'The pitch stays strange? Clear sound effects at the end of a scene.', 'A sprite of the last scene is still there? It needs a script for Title.'],
  extra: ['Record your own voice for each scene.', 'Add an owl that calls from the left and answers from the right.', 'Write a fifth scene with a train that comes nearer.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Space plays four scenes, then it is your turn', test: [...go, ...['Road', 'Hall', 'Garden', 'Your Storm'].map((b) => ['until', `backdrop() === "${b}"`, 25, `After some time the picture ${b} should come.`]), ['is', 's("Sign").visible && s("Sign").costume === "yours"', 'The sign should say that you are the storm now.']] },
    { medal: 'silver', step: 3, text: 'Thunder comes after the lightning, nearer means sooner and louder', test: [clear, ...go, ['bot', rec, 14, 'backdrop() === "Road"'], ['is', 'window.r.light.length === 3 && window.r.boom.length === 3', 'There should be three bolts and three thunders.'], ['is', '(() => { const d = window.r.boom.map((t, i) => t - window.r.light[i]); return d[0] > 1.8 && d[0] > d[1] + 0.4 && d[1] > d[2] + 0.4 && d[2] > 0 })()', 'The nearer the bolt, the sooner the thunder.'], ['is', 'window.r.vol[0] < window.r.vol[1] && window.r.vol[1] < window.r.vol[2]', 'The nearer the bolt, the louder the thunder.']] },
    { medal: 'silver', step: 4, text: 'The car gets louder, then softer', test: [...go, ['until', 'backdrop() === "Road"', 16, 'The road should come.'], ['bot', '(() => { const c = s("Night Car"), w = window.w = window.w && time() > 0 && window.w.go ? window.w : { go: 1, a: -1, b: -1, c: -1 }; if (c.visible) { if (c.x < -180) w.a = c.volume; if (Math.abs(c.x) < 30) w.b = c.volume; if (c.x > 180) w.c = c.volume } return [] })()', 6], ['is', 'window.w.a >= 0 && window.w.b > window.w.a + 30 && window.w.c >= 0 && window.w.b > window.w.c + 30', 'In the middle the car should be much louder than on both sides.'], ['bot', '(window.w = null, [])', 0.05]] },
    { medal: 'silver', step: 5, text: 'Sound moves from ear to ear, and the tone falls', test: [['wait', 0.2], ['is', '["Night Car", "Bus"].every((n) => uses("sound_changeeffectby", n) >= 3 && uses("sound_seteffectto", n) >= 2)', 'Both cars should change pan all the way and pitch in the second half.'], ...go, ['until', 'backdrop() === "Road"', 16, 'The road should come.'], ['until', 's("Bus").visible && s("Bus").x > 180', 8, 'The bus should come from the right.'], ['until', 's("Bus").x < -180', 6, 'It should drive to the left.']] },
    { medal: 'silver', step: 6, text: 'Three walkers with their own steps', test: [...go, ['until', 'backdrop() === "Hall"', 28, 'The hall should come.'], ['bot', '(window.q = played().length, window.g = null, [])', 0.05], ['bot', '(() => { const g = s("Golem"); if (g.visible) window.g = g.volume; const c = s("Cat"); if (c.visible) window.c = c.volume; return [] })()', 13, 'backdrop() === "Garden"'], ['is', '(() => { const p = played().slice(window.q), n = (r) => p.filter((q) => r.test(q)).length; return n(/tap conga/i) >= 8 && n(/pop/i) >= 8 && n(/low tom/i) >= 6 })()', 'Each walker should have an own sound for each step.'], ['is', 'window.g > window.c + 30', 'The golem should be much louder than the cat.']] },
    { medal: 'gold', step: 7, text: 'The rain grows, falls and fades', test: [...go, ['until', 'backdrop() === "Garden"', 42, 'The garden should come.'], ['wait', 0.3], ['bot', '(window.a = [s("Rain").ghost, s("Rain").volume], [])', 0.05], ['wait', 2.8], ['is', 's("Rain").visible && s("Rain").ghost < window.a[0] - 40 && s("Rain").volume > window.a[1] + 40', 'The rain should get stronger and louder.'], ['until', '!s("Rain").visible || s("Rain").ghost > 95', 9, 'In the end it should fade.'], ['until', 's("Rainbow").visible && s("Rainbow").ghost < 60', 8, 'Then a rainbow should appear.']] },
    { medal: 'gold', step: 9, text: 'Your own storm: high is near, low is far', test: [...go, ['until', 'backdrop() === "Your Storm"', 62, 'At the end it should be your turn.'], ['wait', 0.2], clear, ['mouse', 80, 150], ['wait', 0.1], ['press'], ['wait', 0.1], ['release'], ['bot', rec.replace('return []', 'return { mouse: [80, 150, window.r.k++ > 2 && window.r.k < 7] }').replace('r = window.r;', 'r = window.r; r.k = r.k || 1;'), 2], ['is', 'window.r.boom.length >= 1 && window.r.vol[0] > 80', 'A click high in the sky should give a loud thunder.'], ['wait', 1.5], clear, ['bot', rec.replace('return []', 'return { mouse: [-80, 0, window.r.k++ > 2 && window.r.k < 7] }').replace('r = window.r;', 'r = window.r; r.k = r.k || 1;'), 5], ['is', 'window.r.boom.length === 1 && window.r.vol[0] < 60 && window.r.boom[0] - window.r.light[0] > 2', 'A low click should give a soft and late thunder.']] },
    { medal: 'gold', step: 1, text: 'Space in the middle starts a clean new show', test: [...go, ['until', 's("Night Car").visible && s("Night Car").x > -80', 20, 'The car should come.'], ['key', 'space', 0.1], ['wait', 0.6], ['is', 'backdrop() === "Hills" && !s("Night Car").visible && !s("Bus").visible', 'The show should start again, and the car should be gone.'], ['wait', 5], ['is', 'backdrop() === "Hills"', 'The old show must not go on.']] },
  ],
  play: [...go, ['until', 's("Bolt").visible && s("Bolt").size > 90', 14, 'near bolt'], ['wait', 0.14], ['shot'], ['until', 's("Night Car").x > -20', 12, 'car'], ['shot'], ['until', 's("Golem").visible && s("Golem").x < 60', 24, 'golem'], ['shot'], ['until', 'backdrop() === "Garden"', 12, 'garden'], ['wait', 3], ['shot'], ['wait', 8.7], ['shot'], ['until', 'backdrop() === "Your Storm"', 12, 'yours'], ['wait', 0.2]],
}
void dark, lite, star, C, jump
