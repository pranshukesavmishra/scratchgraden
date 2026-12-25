import { C, lite, dark, pic } from '../../art/draw.mjs'
import { things } from '../../art/things.mjs'
import { put } from './kit.mjs'
const L = things.Lift.costumes, Y = [0, -137, -47, 43, 133]
const ready = pic(60, 62, (p) => { put(p, L.open, 30, 31); p.circ(30, 9, 5, '#34D399', C.ink, 1.6) })
const home = (c) => pic(48, 70, (p) => p.path('M4 68V26Q4 4 24 4Q44 4 44 26V68Z', [lite(c, 0.3), dark(c, 0.1)], C.ink, 2.6).circ(36, 42, 3, C.gold, C.ink, 1.2).path('M24 26C18 18 10 24 15 30L24 38L33 30C38 24 30 18 24 26Z', '#FFFFFF'))
const num = (t, c = '#FFFFFF') => pic(60, 44, (p) => p.text(t, 30, 34, 32, c, { stroke: C.ink, sw: 2 }))
const plate = (t, c) => pic(200, 34, (p) => p.rect(2, 2, 196, 30, 10, [lite(c, 0.25), dark(c, 0.1)], C.ink, 2.4).text(t, 100, 24, 16, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }))
// name, costume, from floor, to floor, color, place in the lift, size
const RIDERS = [['Abby', 'abby-a', 1, 3, '#34D399', -16, 34], ['Ben', 'ben-a', 3, 2, '#FB4D5E', -5, 36], ['Dee', 'dee-a', 2, 4, '#8B72FF', 6, 34], ['Devin', 'devin-a', 4, 1, '#38BDF8', 16, 33]]
const rider = ([name, look, from, to, , place, size]) => ({ name, from: name, costume: look, x: 104, y: Y[from], size, rot: 'left-right', sounds: ['Pop', 'Doorbell'], code: `
when green flag clicked
show
go to x: 104 y: ${Y[from]}
point in direction -90
say [Floor ${to}!]
forever
  if <([abs] of (x position)) < 20> then
    set y to ([y position] of [Lift])
    if <([costume #] of [Lift]) = 1> then
      hide
    else
      show
    end
  end
end

when I receive [doors open]
wait 0.1 seconds
if <([y position] of [Lift]) = (y position)> then
  if <(x position) = 104> then
    glide 0.7 secs to x: ${place} y: (y position)
  else
    if <<(y position) = ${Y[to]}> and <([abs] of (x position)) < 20>> then
      start sound [Pop]
      say []
      glide 0.8 secs to x: -124 y: (y position)
      start sound [Doorbell]
      broadcast [one is home]
    end
  end
end` })
const call = (n) => `
when [${n}] key pressed
if <<(costume number) = 3> and <not <(y position) = ${Y[n]}>>> then
  switch costume to [shut]
  start sound [Door Closing]
  glide (([abs] of (${Y[n]} - (y position))) / 90) secs to x: 0 y: ${Y[n]}
  broadcast [here we are]
end`
const at = (n) => `Math.abs(s('Lift').y - ${Y[n]}) < 1`, isHome = (n, f) => `Math.abs(s('${n}').x + 124) < 2 && Math.abs(s('${n}').y - ${Y[f]}) < 2`
const go = (n) => [['key', String(n), 0.05], ['wait', 0.2], ['until', `${at(n)} && s('Lift').costume === 'ready'`, 7, `Key ${n} should bring the lift to floor ${n}.`], ['wait', 0.1]]
export default {
  id: 'L1S16', title: 'Lift Operator', idea: 'Long way, more seconds. If you count them from the distance, the lift always has the same speed.',
  story: 'Four neighbors stand in the wrong place, and only you can drive the lift. Bring everybody home. A really good operator needs only four trips!', how: 'Keys 1 to 4 send the lift to a floor. Wait for the green light before you press again.',
  power: [['([abs] of ())', 'a distance is never less than 0'], ['if then else', 'walk in or walk out'], ['broadcast [doors open]', 'now all riders look at the lift']],
  backdrops: ['Four Floors'],
  art: { Lift: { costumes: { shut: L.shut, open: L.open, ready } }, ...Object.fromEntries(RIDERS.map(([n, , , , c]) => [`Home of ${n}`, { costumes: { home: home(c) } }])), Trips: { costumes: Object.fromEntries(Array.from({ length: 13 }, (_, i) => ['trips ' + i, num(i === 12 ? '12+' : String(i))])) }, Board: { costumes: { four: plate('4 WAIT FOR YOU', '#8B72FF'), three: plate('3 TO GO', '#8B72FF'), two: plate('2 TO GO', '#8B72FF'), one: plate('1 TO GO', '#8B72FF'), home: plate('ALL HOME!', '#22A86B'), best: plate('PERFECT: 4 TRIPS!', '#E09A1A') } } },
  sprites: [
    ...RIDERS.map(([n, , , to]) => ({ name: `Home of ${n}`, from: `Home of ${n}`, x: -124, y: Y[to] + 4 })),
    { name: 'Lift', from: 'Lift', costume: 'ready', x: 0, y: Y[1], size: 110, sounds: ['Door Closing', 'Bell Cymbal'], code: `
when green flag clicked
go to x: 0 y: ${Y[1]}
wait 0.3 seconds
broadcast [here we are]
${[1, 2, 3, 4].map(call).join('\n')}

when I receive [here we are]
switch costume to [open]
start sound [Bell Cymbal]
broadcast [doors open]
wait 1 seconds
switch costume to [ready]` },
    ...RIDERS.map(rider),
    { name: 'Trips', from: 'Trips', costume: 'trips 0', x: 218, y: 158, size: 90, code: `
when green flag clicked
switch costume to [trips 0]
wait 0.6 seconds
switch costume to [trips 0]

when I receive [here we are]
if <(costume number) < 13> then
  next costume
end` },
    { name: 'Board', from: 'Board', costume: 'four', x: 100, y: -168, size: 68, sounds: ['Win', 'Collect'], code: `
when green flag clicked
switch costume to [four]

when I receive [one is home]
start sound [Collect]
next costume
if <(costume number) = 5> then
  start sound [Win]
  if <([costume #] of [Trips]) = 5> then
    switch costume to [best]
  end
end` },
  ],
  steps: [
    { title: 'Seconds from the distance', do: 'From floor to floor it is 90 steps. The lift should need 1 second for 90 steps. So: distance divided by 90 is the time.', code: 'glide (([abs] of (133 - (y position))) / 90) secs to x: 0 y: 133' },
    { title: 'Four keys', do: 'Each key shuts the doors, glides to its floor and sends here we are. But only if the light is green and the lift is not there already.' },
    { title: 'Doors', do: 'Here we are: the doors open and doors open is sent. After 1 second the light turns green. In this second everybody walks in or out.' },
    { title: 'Walk in', do: 'Doors open: is the lift on my floor, and am I still waiting at x 104? Then I walk to my place in the lift.' },
    { title: 'Ride along', do: 'A rider in the lift sets y to the y of the lift, for ever. When the doors are shut, the rider hides.', code: 'if <([abs] of (x position)) < 20> then\n  set y to ([y position] of [Lift])\nend' },
    { title: 'Walk out', do: 'In the lift and on the right floor? Then out to the left, to the own door, and send one is home.' },
    { title: 'Count', do: 'Trips takes the next costume with every arrival. The board counts who is still on the way. All home with 4 trips: perfect!' },
  ],
  hints: ['Nobody gets out? Let the riders wait 0.1 seconds first, so that they have really arrived with the lift.', 'Abby goes in at once, because the lift starts on her floor. Where does she want to go?', 'Where you let somebody out, somebody else may be waiting.', 'A rider stays behind in the air? It must follow only while it is in the lift.', 'Use the same y numbers for lift and riders: -137, -47, 43 and 133.'],
  extra: ['Add a fifth neighbor with a dog.', 'Give the lift a second speed for long ways.', 'Let someone say something funny while riding.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The lift comes to every floor', test: [['wait', 1.8], ...go(4), ...go(2), ['is', at(2), 'The lift should stand on floor 2.'], ...go(1), ['is', at(1), 'The lift should stand on floor 1.']] },
    { medal: 'silver', step: 1, text: 'Three floors take three times as long as one', test: [['wait', 1.8], ['key', '4', 0.05], ['wait', 1.5], ['is', '(window.y = s("Lift").y, window.y > -20 && window.y < 40)', 'After 1.5 seconds the lift should be halfway to floor 4.'], ['wait', 3.4], ['key', '3', 0.05], ['wait', 0.5], ['is', 's("Lift").y > 70 && s("Lift").y < 108', 'For one floor it should need 1 second.']] },
    { medal: 'silver', step: 6, text: 'Abby rides to floor 3 and walks home', test: [['wait', 1.8], ['is', 'Math.abs(s("Abby").x) < 20', 'Abby should walk into the lift at the start.'], ['key', '3', 0.05], ['wait', 1], ['is', '!s("Abby").visible && Math.abs(s("Abby").y - s("Lift").y) < 8', 'She should ride along behind the shut doors.'], ['until', isHome('Abby', 3) + ' && s("Abby").visible', 5, 'On floor 3 she should walk to her door.']] },
    { medal: 'silver', step: 6, text: 'Nobody gets out on a wrong floor', test: [['wait', 1.8], ...go(2), ['is', 'Math.abs(s("Abby").x) < 20 && Math.abs(s("Dee").x) < 20', 'On floor 2 Abby should stay in and Dee should come in.'], ...go(4), ['is', isHome('Dee', 4) + ' && Math.abs(s("Abby").x) < 20', 'On floor 4 only Dee should get out.']] },
    { medal: 'gold', step: 7, text: 'Four trips bring everybody home', test: [['wait', 1.8], ...go(3), ...go(2), ...go(4), ...go(1), ['wait', 0.4], ['is', RIDERS.map(([n, , , to]) => isHome(n, to)).join(' && '), 'All four should be at their own doors.'], ['is', 's("Board").costume === "best" && s("Trips").number === 5', 'The board should say PERFECT and count 4 trips.']] },
  ],
  play: [['wait', 1.8], ['shot'], ...go(3), ['wait', 0.1], ['key', '2', 0.05], ['wait', 0.5], ['shot'], ['until', at(2) + ' && s("Lift").costume === "ready"', 5, '2'], ['wait', 0.1], ...go(4), ['shot'], ...go(1), ['wait', 0.4], ['shot'], ['flag'], ['wait', 1.8], ...go(4), ...go(3), ...go(2), ...go(1), ...go(3), ...go(2), ...go(4), ['wait', 0.5], ['is', '["home", "best"].includes(s("Board").costume)', 'the long way works too'], ['flag'], ['wait', 1.8], ['is', 's("Trips").number === 1 && s("Board").number === 1', 'flag']],
}
