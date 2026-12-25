import { C, lite, pic, star } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
// radius, degrees for each step, size, fact
const P = { Mercury: [46, 6, 90, 'One year here is only 88 days.'], Venus: [66, 4.5, 85, 'I am the hottest planet.'], Earth: [90, 3, 90, 'Hello, I am your home!'], Mars: [113, 2.4, 85, 'My dust is red like rust.'], Jupiter: [138, 1.5, 68, 'I am the biggest of all.'], Saturn: [165, 1, 66, 'My rings are made of ice.'] }
const steps = (r, d) => +(2 * r * Math.sin(d / 2 / 57.2958)).toFixed(2)
const space = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#0D1036', '#26114A']).circ(90, 290, 150, ['rgba(56,189,248,0.16)', 'rgba(56,189,248,0)', 'glow']).circ(400, 70, 160, ['rgba(255,106,198,0.16)', 'rgba(255,106,198,0)', 'glow'])
  for (let i = 0; i < 90; i++) p.circ((i * 197 + 31) % 480, (i * 113 + 7) % 360, 0.5 + (i % 6) * 0.2, `rgba(255,255,255,${0.25 + (i % 5) * 0.12})`)
  p.circ(240, 180, 80, ['rgba(255,190,60,0.4)', 'rgba(255,190,60,0)', 'glow']); for (const [r] of Object.values(P)) p.circ(240, 180, r, null, 'rgba(255,255,255,0.13)', 1.4)
})
const lay = { Mercury: 40, Venus: 150, Earth: 265, Mars: 330, Jupiter: 118, Saturn: 212 }, spot = (n, a = 1) => (a ? Math.sin : Math.cos)(lay[n] / 57.3) * P[n][0]
const planet = (name) => { const [r, d, size, fact] = P[name]; return { name, from: 'World', costume: name.toLowerCase(), x: Math.round(spot(name)), y: Math.round(spot(name, 0)), size, rot: "don't rotate", sounds: ['Collect'], code: `
when green flag clicked
set rotation style [don't rotate]
go to x: 0 y: ${r}
point in direction ${+(90 + d / 2).toFixed(2)}
forever
  if <([costume #] of [Clock]) = 1> then
    move ${steps(r, d)} steps
    turn right ${d} degrees
  end
end

when this sprite clicked
start sound [Collect]
set [brightness] effect to 40
say [${fact}] for 3 seconds
set [brightness] effect to 0` } }
const twinkle = (n, x, y, wait) => ({ name: `Star ${n}`, from: 'Star', x, y, code: `
when green flag clicked
go to x: ${x} y: ${y}
wait ${wait} seconds
forever
  repeat 10
    change size by -6
    turn right 9 degrees
  end
  repeat 10
    change size by 6
    turn right 9 degrees
  end
end` })
const rad = (n) => `Math.hypot(s('${n}').x, s('${n}').y)`, turned = (n) => `(Math.atan2(s('${n}').x, s('${n}').y) * 57.3)`
export default {
  id: 'L1S9', title: 'Solar System', idea: 'Move a little, turn a little, for ever: that makes a circle. Other numbers make another circle.',
  story: 'You are the clockmaker of the sky. Six planets, a moon and a comet are waiting. Give everyone the right speed, and nobody will ever bump into another one.', how: 'Click a planet to hear a fact. Space or a click on the clock stops the time, and starts it again.',
  power: [['if <([costume #] of [Clock]) = 1> then', 'time runs only while the clock shows its first costume'], ['go to [Earth]', 'the moon follows the Earth'], ['set [brightness] effect to 40', 'lets a planet glow']],
  scenes: { 'Deep Space': space }, backdrops: ['Deep Space'],
  art: { Star: { costumes: { star: pic(30, 30, (p) => p.circ(15, 15, 14, ['rgba(255,240,170,0.6)', 'rgba(255,240,170,0)', 'glow']).poly(star(15, 15, 11, 0.32, 4), '#FFF3B8')) } }, Clock: { costumes: { run: pic(60, 60, (p) => p.circ(30, 30, 26, ['#34D399', '#0F9F6E'], '#FFFFFF', 3).path('M23 18L43 30L23 42Z', '#FFFFFF')), stop: pic(60, 60, (p) => p.circ(30, 30, 26, ['#FF8A9A', '#E0405A'], '#FFFFFF', 3).rect(20, 18, 7, 24, 2, '#FFFFFF').rect(33, 18, 7, 24, 2, '#FFFFFF')) } } },
  sprites: [
    twinkle(1, -205, 120, 0.2), twinkle(2, 200, 60, 0.6), twinkle(3, -190, -60, 1),
    { name: 'Clock', from: 'Clock', x: -208, y: -148, size: 90, sounds: ['Clock Ticking', 'Pop'], code: `
when green flag clicked
switch costume to [run]

when [space] key pressed
next costume
start sound [Pop]

when this sprite clicked
next costume
start sound [Pop]` },
    { name: 'Sun', from: 'World', costume: 'sun', x: 0, y: 0, size: 85, code: `
when green flag clicked
forever
  repeat 20
    change size by 0.6
  end
  repeat 20
    change size by -0.6
  end
end

when this sprite clicked
say [I am a star. A million Earths fit into me!] for 3 seconds` },
    ...Object.keys(P).map(planet),
    { name: 'Moon', from: 'World', costume: 'moon', x: -105, y: 12, size: 80, rot: "don't rotate", code: `
when green flag clicked
point in direction 0
forever
  if <([costume #] of [Clock]) = 1> then
    go to [Earth]
    turn right 9 degrees
    move 22 steps
  end
end` },
    { name: 'Comet', from: 'World', costume: 'comet', x: 190, y: 150, size: 90, dir: -20, rot: 'all around', sounds: ['Space Flyby'], code: `
when green flag clicked
forever
  go to x: 235 y: 60
  point in direction -30
  start sound [Space Flyby]
  repeat 220
    if <([costume #] of [Clock]) = 1> then
      move -5 steps
      turn left 0.7 degrees
    end
  end
end` },
  ],
  steps: [
    { title: 'A circle from two blocks', do: 'Mercury starts above the sun and points right. In forever it moves a little and turns 6 degrees. After 60 times it is back.', code: 'forever\n  move 4.81 steps\n  turn right 6 degrees\nend' },
    { title: 'Five more planets', do: 'Farther out means a bigger circle and a slower turn. Earth turns 3 degrees and needs 120 steps, Saturn turns 1 degree and needs 360.' },
    { title: 'The moon', do: 'The Earth never stands still. So the moon first goes to the Earth, turns by 9 degrees and then moves 22 steps out. It keeps its direction.', code: 'go to [Earth]\nturn right 9 degrees\nmove 22 steps' },
    { title: 'The comet', do: 'It flies in a wide curve: 220 times a move and a tiny turn. Then it starts again at the edge. Its head is on the left, so it moves with minus steps.' },
    { title: 'Twinkle', do: 'Each star grows and shrinks for ever. Another wait at the start for each one, and they do not twinkle all at once.' },
    { title: 'Stop the time', do: 'The clock has two costumes, run and stop. Space takes the next one. Each planet looks at the number: only with costume 1 it moves on.', code: 'if <([costume #] of [Clock]) = 1> then\n  move 4.71 steps\nend' },
    { title: 'Facts', do: 'A click makes the planet glow and say its fact. It goes on flying, because this is a second script.' },
  ],
  hints: ['How often to turn? 360 divided by the degrees of one turn.', 'Your planet draws a circle beside the sun? Check its start place and its direction.', 'The moon is far away from the Earth? go to must be the first block in the loop.', 'With the style do not rotate a planet stays upright but still knows its direction.'],
  extra: ['Add Neptune. Which numbers does it need?', 'Give Mars two small moons.', 'Let the arrow keys change the size of the sun.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Mercury flies round the sun', test: [['wait', 0.3], ['is', `(window.a = ${turned('Mercury')}, true)`, 'Mercury should be there.'], ['wait', 0.6], ['is', `Math.abs(((${turned('Mercury')} - window.a + 540) % 360) - 180) > 40 && ${rad('Mercury')} > 38 && ${rad('Mercury')} < 54`, 'It should move on a circle of about 46 steps around the sun.']] },
    { medal: 'silver', step: 2, text: 'Six planets, six speeds, no bumps', test: [['is', '(window.lo = {}, window.hi = {}, window.sum = {}, window.last = {}, true)', 'Go!'], ['bot', `(() => { for (const n of ${JSON.stringify(Object.keys(P))}) { const r = Math.hypot(s(n).x, s(n).y), a = Math.atan2(s(n).x, s(n).y) * 57.3; window.lo[n] = Math.min(window.lo[n] ?? 999, r); window.hi[n] = Math.max(window.hi[n] ?? 0, r); window.sum[n] = (window.sum[n] ?? 0) + ((a - (window.last[n] ?? a) + 540) % 360) - 180; window.last[n] = a } return [] })()`, 5], ['is', `(() => { const n = ${JSON.stringify(Object.keys(P))}; return n.every((q, i) => !i || (window.lo[q] > window.hi[n[i - 1]] && window.sum[n[i - 1]] > window.sum[q] && window.sum[q] > 60)) })()`, 'Farther planets should be slower, and each one should stay on its own ring.']] },
    { medal: 'silver', step: 3, text: 'The moon circles the moving Earth', test: [['is', '(window.dx = [], window.far = 0, true)', 'Go!'], ['bot', '(window.dx.push(s("Moon").x - s("Earth").x), window.far = Math.max(window.far, dist("Moon", "Earth")), [])', 4], ['is', 'window.far < 32 && window.far > 12', 'The moon should always stay near the Earth.'], ['is', 'Math.max(...window.dx) > 14 && Math.min(...window.dx) < -14', 'It should be on all sides of the Earth.']] },
    { medal: 'gold', step: 6, text: 'Space stops the time and starts it again', test: [['wait', 1], ['key', 'space', 0.05], ['wait', 0.2], ['is', '(window.p = ["Earth", "Moon", "Saturn", "Comet"].map((n) => s(n).x + s(n).y), true)', 'All should be there.'], ['wait', 1], ['is', '["Earth", "Moon", "Saturn", "Comet"].every((n, i) => Math.abs(s(n).x + s(n).y - window.p[i]) < 0.01) && s("Clock").costume === "stop"', 'After space nothing should move.'], ['key', 'space', 0.05], ['wait', 1], ['is', '["Earth", "Moon", "Saturn", "Comet"].every((n, i) => Math.abs(s(n).x + s(n).y - window.p[i]) > 0.5)', 'Space again should start the time.']] },
    { medal: 'silver', step: 7, text: 'A click on a planet tells a fact while it flies', test: [['wait', 0.5], ['click', 'Earth'], ['wait', 0.2], ['is', 'String(s("Earth").saying).length > 5 && s("Earth").bright > 0', 'Earth should glow and speak.'], ['is', '(window.x = s("Earth").x, true)', 'Earth should be there.'], ['wait', 0.5], ['is', 'Math.abs(s("Earth").x - window.x) > 5', 'It should go on flying.'], ['wait', 3], ['is', '!s("Earth").saying && s("Earth").bright == 0', 'After 3 seconds it should look normal again.']] },
  ],
  play: [['wait', 3.4], ['shot'], ['click', 'Jupiter'], ['wait', 1.4], ['shot'], ['key', 'space', 0.05], ['wait', 0.5], ['shot'], ['key', 'space', 0.05], ['wait', 30], ['is', `${rad('Earth')} > 80 && ${rad('Earth')} < 100 && ${rad('Saturn')} < 175`, 'still on the ring'], ['flag'], ['wait', 0.3], ['is', 's("Clock").number === 1', 'flag']],
}
