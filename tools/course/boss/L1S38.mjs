import { C, pic, rnd } from '../../art/draw.mjs'
import { MAPS } from '../../art/scenes.mjs'
import { card, spot } from './kit6.mjs'
const at = (c, r) => { const [x, y] = spot(c, r); return `x: ${x} y: ${y}` }, B = [MAPS.base1, MAPS.base2, MAPS.base3]
const floor = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#26365F', '#182345']); for (let c = 0; c < 12; c++) for (let r = 0; r < 9; r++) p.rect(c * 40 + 2, r * 40 + 2, 36, 36, 5, (c + r) % 2 ? '#2C3E6C' : '#293964'); const q = rnd(8); for (let i = 0; i < 26; i++) { const x = Math.floor(q() * 12) * 40, y = Math.floor(q() * 9) * 40; p.circ(x + 6, y + 6, 1.6, '#4C64A0').circ(x + 34, y + 34, 1.6, '#4C64A0') } })
const eye = (f, line) => pic(200, 90, (p) => { p.path('M100 45L192 8Q202 45 192 82Z', f).path('M100 45L192 8M100 45L192 82', null, line, 1.6).rect(84, 32, 26, 26, 7, ['#E6ECFA', '#8C99BD'], C.ink, 2.6).circ(106, 45, 7, line, C.ink, 2) })
const lift = (open) => pic(40, 40, (p) => { p.rect(2, 2, 36, 36, 6, open ? ['#B8FFE0', '#34D399'] : ['#6E7694', '#474C68'], C.ink, 2.6); open ? p.path('M12 21L18 27L29 14', null, '#FFFFFF', 5) : p.line(20, 4, 20, 36, C.ink, 2.4).circ(20, 20, 6.5, C.red, C.ink, 2) })
const beam = (w, h) => pic(w + 16, h + 16, (p) => { const t = w > h; p.rect(8, 8, w, h, 4, 'rgba(255,60,90,0.35)'); t ? p.line(8, 8 + h / 2, 8 + w, 8 + h / 2, '#FF4D6D', 6).line(8, 8 + h / 2, 8 + w, 8 + h / 2, '#FFE1E6', 2) : p.line(8 + w / 2, 8, 8 + w / 2, 8 + h, '#FF4D6D', 6).line(8 + w / 2, 8, 8 + w / 2, 8 + h, '#FFE1E6', 2); for (const [x, y] of t ? [[8, 8 + h / 2], [8 + w, 8 + h / 2]] : [[8 + w / 2, 8], [8 + w / 2, 8 + h]]) p.circ(x, y, 6, '#8C99BD', C.ink, 2) })
const meter = (n) => pic(190, 24, (p) => { p.rect(1, 1, 188, 22, 11, '#141B38', '#8C99BD', 2).text('ALARM', 36, 16, 12, '#FFFFFF'); for (let i = 0; i < 10; i++) p.rect(66 + i * 11.6, 6, 9, 12, 2.5, i < n ? (n > 7 ? C.red : n > 4 ? C.orange : C.gold) : '#2C3E6C') })
const Guard = (name, first, routes, size = 58) => ({ name, from: 'Drone', costumes: ['drone-calm', 'drone-a', 'drone-b'], x: spot(...routes[0][0])[0], y: spot(...routes[0][0])[1], size, visible: first === 1, vars: { state: 'patrol', leg: 1, 'goal x': 0, 'goal y': 0, speed: 1.6, look: 0 }, sounds: ['Alert'], code: `
when green flag clicked
forever
  if <<(mode) = [play]> and <(room) > ${first - 1}>> then
    show
    if <(state) = [patrol]> then
      switch costume to [drone-calm]
      set [speed] to 1.6
${routes.map(([a, b], i) => `      if <(room) = ${i + first}> then
        set [goal x] to ((${spot(...a)[0]}) + ((leg) * ${spot(...b)[0] - spot(...a)[0]}))
        set [goal y] to ((${spot(...a)[1]}) + ((leg) * ${spot(...b)[1] - spot(...a)[1]}))
      end`).join('\n')}
      if <(seen) = 1> then
        set [state] to [chase]
      end
    end
    if <(state) = [chase]> then
      next costume
      set [speed] to (1.8 + ((room) * 0.3))
      set [goal x] to ([x position] of [Pixel])
      set [goal y] to ([y position] of [Pixel])
      change [alarm] by 0.6
      if <(distance to [Pixel]) > 120> then
        set [state] to [search]
        set [look] to 0
      end
    else
      if <(distance to [Pixel]) < 72> then
        set [state] to [chase]
        start sound [Alert]
      end
    end
    if <(state) = [search]> then
      switch costume to [drone-b]
      turn right 8 degrees
      change [look] by 1
      if <(look) > 60> then
        point in direction 90
        set [state] to [patrol]
      end
    end
    if <(x position) < ((goal x) - 2)> then
      change x by (speed)
    end
    if <(x position) > ((goal x) + 2)> then
      change x by (0 - (speed))
    end
    if <(y position) < ((goal y) - 2)> then
      change y by (speed)
    end
    if <(y position) > ((goal y) + 2)> then
      change y by (0 - (speed))
    end
    if <<(state) = [patrol]> and <(([abs] of ((x position) - (goal x))) + ([abs] of ((y position) - (goal y)))) < 5>> then
      set [leg] to (1 - (leg))
    end
    if <<touching [Pixel] ?> and <(go home) = 0>> then
      change [alarm] by 25
      set [go home] to 1
      set [state] to [search]
      set [look] to 0
    end
  else
    hide
  end
end

when green flag clicked
forever
  wait until <(go home) = 2>
  set [state] to [patrol]
  set [leg] to 0
  point in direction 90
  wait until <(go home) = 0>
  go to x: (goal x) y: (goal y)
end` })
const byRoom = (list) => list.map((s, i) => `  if <(room) = ${i + 1}> then
    ${s}
  end`).join('\n')
const Me = 's("Pixel")', go = [['wait', 0.3], ['key', 'space', 0.1], ['wait', 0.4]], P = (c, r) => ['put', 'Pixel', ...spot(c, r)]
const KEYS = [[9, 1], [5, 4], [5, 1]], DOORS = [[10, 7], [10, 1], [10, 7]]
const ONE = [[[5, 3], [10, 3]], [[3, 3], [8, 3]], [[3, 3], [8, 3]]], TWO = [[[10, 2], [10, 6]], [[4, 6], [8, 6]]], CAMS = [[[9, 6], 0], [[4, 4], -90], [[3, 6], 10]]
// The test robot looks ahead: it knows where guards, camera and beam will be in the next seconds and plans a way in place and time.
const bot = `(() => {
  const m = s('Pixel'), r = v('room') - 1; if (v('mode') !== 'play' || v('go home') != 0 || r > 2) { window.plan = null; return [] }
  const X = (c) => -220 + 40 * c, Y = (q) => 160 - 40 * q, b = s('Beam'), w = ${JSON.stringify(B)}[r], key = v('key') == 1
  if (b.visible && !window.wasOn) window.onAt = time(); window.wasOn = b.visible
  const p = window.plan
  if (!p || p.r !== r || p.key !== key || (Math.abs(X(p.c) - m.x) < 3 && Math.abs(Y(p.q) - m.y) < 3 && time() >= p.until)) {
    const [gc, gr] = key ? ${JSON.stringify(DOORS)}[r] : ${JSON.stringify(KEYS)}[r], [[cc, cq], mid] = ${JSON.stringify(CAMS)}[r], t0 = time(), N = 75
    const G = [['Guard One', ${JSON.stringify(ONE)}[r]], ['Guard Two', ${JSON.stringify([null, ...TWO])}[r]]].filter(([n]) => s(n).visible).map(([n, way]) => { let { x, y } = s(n), leg = +v('leg', n); const out = [[x, y]], calm = v('state', n) === 'patrol'; for (let f = 0; f < N * 10; f++) { if (calm) { const gx = X(way[leg][0]), gy = Y(way[leg][1]); x += Math.abs(gx - x) > 2 ? Math.sign(gx - x) * 1.6 : 0; y += Math.abs(gy - y) > 2 ? Math.sign(gy - y) * 1.6 : 0; if (Math.abs(gx - x) + Math.abs(gy - y) < 5) leg = 1 - leg } if (f % 5 === 4) out.push([x, y]) } return { out, calm } })
    const bad = (x, y, k) => { for (const g of G) { const o = g.out[Math.min(k, N * 2)]; if (Math.hypot(o[0] - x, o[1] - y) < 78 && (g.calm || k < 8)) return true }
      const t = t0 + k / 6; if (r > 0) { const ph = (((t - (window.onAt ?? t0)) % 3.03) + 3.03) % 3.03, bx = r === 1 ? 0 : X(7), by = r === 1 ? -80 : 0; if (Math.abs(x - bx) < (r === 1 ? 62 : 40) && Math.abs(y - by) < 24 && (ph < 1.75 || ph > 2.85)) return true }
      const d = Math.hypot(x - X(cc), y - Y(cq)), dir = mid + 50 * Math.sin(70 * t * Math.PI / 180), a = Math.atan2(x - X(cc), y - Y(cq)) * 180 / Math.PI, e = Math.abs(((a - dir + 540) % 360) - 180); return d < 112 && e < 40 }
    const c0 = Math.round((m.x + 220) / 40), q0 = Math.round((160 - m.y) / 40), seen = {}, todo = [[c0, q0, 0, null]]; let hit = null
    for (const n of todo) { const [c, q, k] = n; if (c === gc && q === gr) { hit = n; break } if (k >= N) continue
      for (const [a, d] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]]) { const e = c + a, f = q + d, id = e + '/' + f + '/' + k; if (w[f]?.[e] === undefined || w[f][e] === '#' || seen[id]) continue; if (bad((X(c) + X(e)) / 2, (Y(q) + Y(f)) / 2, 2 * k + 1) || bad(X(e), Y(f), 2 * k + 2)) continue; seen[id] = 1; todo.push([e, f, k + 1, n]) } }
    while (hit && hit[3] && hit[3][3]) hit = hit[3]
    window.plan = { r, key, c: hit ? hit[0] : c0, q: hit ? hit[1] : q0, until: t0 + 0.3 }
  }
  const dx = X(window.plan.c) - m.x, dy = Y(window.plan.q) - m.y, k = []; if (dx > 1.9) k.push('right arrow'); if (dx < -1.9) k.push('left arrow'); if (dy > 1.9) k.push('up arrow'); if (dy < -1.9) k.push('down arrow'); return k
})()`
export default {
  id: 'L1S38', title: 'Secret Base', idea: 'Each guard has a state: patrol, chase or search. The state only chooses a goal. One small part, always the same, flies to the goal.',
  story: 'Three floors, three key cards, and guards that think. If they lose you, they search. If a camera sees you, it calls them all. Get to the last lift before the alarm is full.', how: 'Arrow keys sneak. Take the key card, then the lift. The red beams go on and off. Space starts.',
  power: [],
  art: { Camera: { costumes: { calm: eye('rgba(255,214,74,0.28)', C.gold), alert: eye('rgba(255,77,94,0.42)', C.red) } }, Lift: { costumes: { closed: lift(0), open: lift(1) } }, Beam: { costumes: { 'beam-1': beam(80, 10), 'beam-2': beam(80, 10), 'beam-3': beam(40, 10) } }, Meter: { costumes: Object.fromEntries([...Array(11)].map((_, i) => [`alarm ${i * 10}`, meter(i)])) }, Sign: { costumes: { ready: card(300, 76, (p) => p.text('Secret Base', 150, 35, 27, '#FFFFFF').text('Space: sneak in', 150, 57, 14, '#FFE27A')), over: card(300, 76, (p) => p.text('The alarm rings!', 150, 35, 25, '#FF9AA8').text('Space: try again', 150, 57, 14, '#FFE27A')), won: card(300, 76, (p) => p.text('You made it out!', 150, 35, 25, '#9BF0C8').text('Space: play again', 150, 57, 14, '#FFE27A')) } } },
  scenes: { 'Base Floor': floor }, backdrops: ['Base Floor'],
  vars: { mode: 'ready', room: 1, key: 0, alarm: 0, seen: 0, 'go home': 0 },
  stage: { sounds: ['Win', 'Lose', 'Door Closing'], code: `
when green flag clicked
set [mode] to [ready]
set [room] to 1
set [key] to 0
set [alarm] to 0
set [seen] to 0
set [go home] to 0
forever
  if <(mode) = [play]> then
    if <(alarm) > 0> then
      change [alarm] by -0.1
    end
    if <(alarm) > 99> then
      set [mode] to [over]
      start sound [Lose]
    end
    if <(room) > 3> then
      set [room] to 3
      set [mode] to [won]
      start sound [Win]
    end
  end
end

when [space] key pressed
if <not <(mode) = [play]>> then
  set [room] to 1
  set [key] to 0
  set [alarm] to 0
  set [go home] to 1
  set [mode] to [play]
end` },
  sprites: [
    { name: 'Walls', from: 'Base Walls', costumes: ['base-1', 'base-2', 'base-3'], x: 0, y: 0, code: `
when green flag clicked
go to x: 0 y: 0
forever
  switch costume to (room)
end` },
    { name: 'Lift', from: 'Lift', x: spot(...DOORS[0])[0], y: spot(...DOORS[0])[1], sounds: ['Teleport'], code: `
when green flag clicked
forever
${byRoom(DOORS.map((d) => `go to ${at(...d)}`))}
  switch costume to ((key) + 1)
  if <<(key) = 1> and <touching [Pixel] ?>> then
    start sound [Teleport]
    set [key] to 0
    change [room] by 1
    set [go home] to 1
    wait 0.5 seconds
  end
end` },
    { name: 'Key Card', from: 'Room Key', costumes: ['gold', 'pink', 'blue'], x: spot(...KEYS[0])[0], y: spot(...KEYS[0])[1], sounds: ['Collect'], code: `
when green flag clicked
forever
  switch costume to (room)
  if <(key) = 1> then
    go to x: 210 y: 164
  else
${byRoom(KEYS.map((d) => `go to ${at(...d)}`)).replace(/^/gm, '  ')}
    if <<touching [Pixel] ?> and <(go home) = 0>> then
      set [key] to 1
      start sound [Collect]
    end
  end
end` },
    { name: 'Beam', from: 'Beam', costumes: ['beam-1', 'beam-2', 'beam-3'], visible: false, x: 0, y: -80, sounds: ['Laser1'], code: `
when green flag clicked
forever
  hide
  wait 1.4 seconds
  switch costume to (room)
  if <(room) = 2> then
    go to x: 0 y: ${spot(0, 6)[1]}
  end
  if <(room) = 3> then
    go to ${at(7, 4)}
  end
  if <<(mode) = [play]> and <(room) > 1>> then
    show
  end
  wait 1.6 seconds
end

when green flag clicked
forever
  if <<touching [Pixel] ?> and <(go home) = 0>> then
    start sound [Laser1]
    change [alarm] by 25
    set [go home] to 1
  end
end` },
    { name: 'Pixel', from: 'Pixel Map', costumes: ['down-1', 'down-2', 'up-1', 'up-2', 'side-1', 'side-2'], x: spot(1, 1)[0], y: spot(1, 1)[1], size: 56, rot: 'left-right', sounds: ['Low Whoosh'], code: `
when green flag clicked
go to ${at(1, 1)}
set rotation style [left-right]
forever
  if <<(mode) = [play]> and <(go home) = 0>> then
    if <key [right arrow] pressed?> then
      point in direction 90
      switch costume to [side-1]
      change x by 4
      if <touching [Walls] ?> then
        change x by -4
      end
    end
    if <key [left arrow] pressed?> then
      point in direction -90
      switch costume to [side-1]
      change x by -4
      if <touching [Walls] ?> then
        change x by 4
      end
    end
    if <key [up arrow] pressed?> then
      switch costume to [up-1]
      change y by 4
      if <touching [Walls] ?> then
        change y by -4
      end
    end
    if <key [down arrow] pressed?> then
      switch costume to [down-1]
      change y by -4
      if <touching [Walls] ?> then
        change y by 4
      end
    end
  end
end

when green flag clicked
forever
  wait until <(go home) = 1>
  start sound [Low Whoosh]
  repeat 5
    change [ghost] effect by 20
  end
${byRoom([[1, 1], [1, 7], [1, 7]].map((d) => `go to ${at(...d)}`))}
  set [go home] to 2
  wait 0.1 seconds
  clear graphic effects
  set [go home] to 0
end` },
    { name: 'Camera', from: 'Camera', x: spot(9, 6)[0], y: spot(9, 6)[1], dir: 0, vars: { middle: 0 }, sounds: ['Computer Beep'], code: `
when green flag clicked
forever
${byRoom([[[9, 6], 0], [[4, 4], -90], [[3, 6], 10]].map(([d, m]) => `go to ${at(...d)}\n    set [middle] to ${m}`))}
  point in direction ((middle) + (([sin] of ((timer) * 70)) * 50))
  if <<touching [Pixel] ?> and <(mode) = [play]>> then
    switch costume to [alert]
    set [seen] to 1
    change [alarm] by 0.5
  else
    switch costume to [calm]
    set [seen] to 0
  end
end` },
    Guard('Guard One', 1, [[[5, 3], [10, 3]], [[3, 3], [8, 3]], [[3, 3], [8, 3]]]),
    Guard('Guard Two', 2, [[[10, 2], [10, 6]], [[4, 6], [8, 6]]], 50),
    { name: 'Meter', from: 'Meter', x: 0, y: 166, code: `
when green flag clicked
forever
  switch costume to ((round ((alarm) / 10)) + 1)
end` },
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: 0, code: `
when green flag clicked
forever
  if <(mode) = [play]> then
    hide
  else
    switch costume to (mode)
    go to [front] layer
    show
  end
end` },
  ],
  steps: [
    { title: 'Walk between walls', do: 'Go 4 to one side. Touching the walls now? Go 4 back in the same moment. Do this for each arrow key alone, then Pixel glides along a wall.' },
    { title: 'Key, lift, next floor', do: 'Touch the card: key becomes 1 and the card flies to the top. Lift and key 1: room grows by 1. All things ask the variable room where they belong.' },
    { title: 'One way back', do: 'Many things send Pixel to the start: beam, guard, new floor. They only set go home to 1. One single script does the work and sets it back to 0.' },
    { title: 'Fly to a goal', do: 'The guard has goal x and goal y. If its x is smaller, fly right, if it is bigger, fly left. The same for y. This part never changes, whatever the guard is thinking.', code: 'if <(x position) < ((goal x) - 2)> then\n  change x by (speed)\nend' },
    { title: 'State patrol', do: 'Leg is 0 or 1. The goal is one end of the way or the other. Arrived? Set leg to 1 minus leg, and the guard turns round.' },
    { title: 'State chase', do: 'If Pixel is closer than 72, state becomes chase: the goal is now Pixel, and the alarm grows. Farther than 120: state becomes search.' },
    { title: 'State search', do: 'The goal stays where Pixel was seen last. Look around for 60 ticks. Nobody there? Back to patrol, and the guard finds its way home by itself.' },
    { title: 'Beam with a clock', do: 'Hide, wait 1.4 seconds, show, wait 1.6 seconds, for ever. A hidden sprite touches nobody, so the way is free.' },
    { title: 'Camera', do: 'It swings with sin of the timer. If its light touches Pixel, seen is 1. All guards on patrol read seen and start to chase.', code: 'point in direction ((middle) + (([sin] of ((timer) * 70)) * 50))' },
    { title: 'Alarm', do: 'Every mistake adds to alarm, every quiet moment takes a little away. At 100 it is over. Now tune your base: hard, but fair.' },
  ],
  hints: ['A guard hangs and trembles at the end of its way? The goal test needs some room: smaller than 5, not equal to 0.', 'The guard forgets you at once? 72 to begin and 120 to stop must be different numbers.', 'Caught twice by one touch? Ask if go home is 0 before you add to the alarm.', 'Pixel sticks to corners? Make it a bit smaller than the way.', 'Say the state of each guard while you test. Then you see what it thinks.'],
  extra: ['Add a state sleep: a guard dozes off and wakes up if you run past it.', 'Add a coin that you can throw, and guards go there to look.', 'Build a fourth floor with your own walls.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Pixel walks, and walls stop it', test: [...go, ['key', 'left arrow', 0.6], ['is', `${Me}.x > -236`, 'The left wall should stop Pixel.'], ['key', 'right arrow', 1.2], ['is', `${Me}.x > -140 && ${Me}.x < 44`, 'It should walk right to the wall and stop.'], P(1, 1), ['key', 'down arrow', 0.5], ['is', `${Me}.y < 112`, 'It should walk down.']] },
    { medal: 'bronze', step: 2, text: 'No lift without the card, with it you reach floor 2', test: [...go, P(...DOORS[0]), ['wait', 0.4], ['is', 'v("room") === 1', 'Without a card the lift stays closed.'], P(...KEYS[0]), ['until', 'v("key") == 1', 1, 'Pixel should take the card.'], P(...DOORS[0]), ['until', 'v("room") === 2 && s("Walls").costume === "base-2"', 2, 'Now the lift should go to floor 2.']] },
    { medal: 'silver', step: 5, text: 'Guard One patrols between two ends', test: [...go, P(1, 7), ['until', 's("Guard One").x > 160', 9, 'The guard should fly to the right end.'], ['set', 'alarm', 0], ['until', 's("Guard One").x < 0', 9, 'Then it should fly back to the left end.'], ['is', 'v("state", "Guard One") === "patrol"', 'It should still be on patrol.']] },
    { medal: 'silver', step: 6, text: 'It chases you when you are near', test: [...go, P(1, 1), ['wait', 0.2], ['bot', '(window.a = v("alarm"), [])', 0.1], P(5, 2), ['until', 'v("state", "Guard One") === "chase"', 9, 'Near a guard, its state should become chase.'], ['until', 'v("alarm") > window.a + 3 || v("go home") > 0', 4, 'A chase should fill the alarm.']] },
    { medal: 'silver', step: 7, text: 'It searches, gives up and goes back to patrol', test: [...go, P(5, 2), ['until', 'v("state", "Guard One") === "chase"', 9, 'It should chase first.'], P(1, 7), ['until', 'v("state", "Guard One") === "search"', 3, 'Far away, the state should be search.'], ['until', 'v("state", "Guard One") === "patrol"', 6, 'After a while it should go on with its patrol.'], ['until', 's("Guard One").y > 25 && s("Guard One").y < 55', 6, 'It should find its old way again.']] },
    { medal: 'gold', step: 8, text: 'The beam goes on and off and sends you back', test: [...go, ['set', 'room', 2], ['set', 'go home', 1], ['until', 's("Beam").visible', 5, 'The beam should go on.'], ['until', '!s("Beam").visible', 4, 'The beam should go off.'], ['until', 's("Beam").visible', 5, 'The beam should go on again.'], ['set', 'alarm', 0], ['put', 'Pixel', 0, -80], ['wait', 0.8], ['is', `v("alarm") > 15 && ${Me}.x < -170 && ${Me}.y < -100`, 'The beam should add alarm and send Pixel to the start.']] },
    { medal: 'gold', step: 9, text: 'A camera calls the guards', test: [...go, ['bot', '(() => { const p = s("Camera"); window.c = Math.max(window.c || -999, p.dir); window.d = Math.min(window.d || 999, p.dir); return [] })()', 5], ['is', 'window.c - window.d > 40', 'The camera should swing.'], P(10, 5), ['until', 'v("state", "Guard One") === "chase"', 9, 'When the camera sees Pixel, the guard should come.'], ['is', 'v("alarm") > 0', 'The alarm should grow.']] },
    { medal: 'gold', step: 10, text: 'The base can be beaten, and a full alarm ends it', test: [...go, ['set', 'alarm', 100], ['until', 'v("mode") === "over"', 2, 'A full alarm should end the game.'], ['key', 'space', 0.1], ['wait', 0.4], ['is', 'v("mode") === "play" && v("alarm") < 5', 'Space should start new.'], ['bot', bot, 90, 'v("mode") !== "play"'], ['is', 'v("mode") === "won"', 'The test robot should get out of the base.']] },
  ],
  play: [...go, ['bot', bot, 60, 'v("room") === 2'], ['bot', bot, 60, 'v("key") == 1 && v("room") === 2 && s("Beam").visible && s("Pixel").x > 20 && s("Pixel").x < 200'], ['shot'], ['bot', bot, 60, 'v("room") === 3 && v("key") == 1 && s("Beam").visible'], ['shot'], ['bot', bot, 90, 'v("mode") !== "play"'], ['is', 'v("mode") === "won"', 'the robot wins'], ['flag'], ['wait', 0.3], ['key', 'space', 0.1], ['wait', 0.5], ['is', 'v("mode") === "play" && v("room") === 1', 'plays again']],
}
