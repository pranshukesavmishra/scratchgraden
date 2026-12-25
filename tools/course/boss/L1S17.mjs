import { C, lite, dark, pic } from '../../art/draw.mjs'
const lantern = pic(60, 70, (p) => p.circ(30, 40, 29, ['rgba(255,220,110,0.85)', 'rgba(255,220,110,0)', 'glow']).path('M22 22Q30 6 38 22', null, C.ink, 3).rect(19, 22, 22, 6, 2, '#8A5426', C.ink, 2).rect(21, 28, 18, 24, 3, ['#FFF6CF', '#FFC23D'], C.ink, 2).rect(18, 52, 24, 6, 2, '#8A5426', C.ink, 2))
const disk = (t) => pic(84, 84, (p) => p.circ(42, 42, 38, ['#FFFDF4', '#E3DAFF'], C.ink, 3.4).circ(42, 42, 32, null, '#8B72FF', 2).text(t, 42, 54, 34, '#3B2A86'))
const plate = (t, c, w = 230) => pic(w, 34, (p) => p.rect(2, 2, w - 4, 30, 10, [lite(c, 0.25), dark(c, 0.1)], C.ink, 2.4).text(t, w / 2, 24, 16, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }))
const tag = (n) => pic(40, 40, (p) => p.rect(4, 4, 32, 32, 8, ['#FFFFFF', '#C9CCEA'], C.ink, 2.4).text(String(n), 20, 29, 23, '#2A2459'))
// name, seconds, calm and ready costume, place on the left bank, walking height, step to the side, size
const FRIENDS = [['Pixel', 1, 'pixel-idle', 'pixel-cheer', -136, -132, -22, 46, 62], ['Chip', 2, 'chip-a', 'chip-b', -206, -128, -32, 2, 80], ['Slime', 5, 'slime-a', 'slime-b', -140, -72, -32, 14, 72], ['Golem', 10, 'golem-calm', 'golem-angry', -196, -40, -12, -40, 44]]
const sec = '(([costume #] of [Sign]) - 1) / 2'
const trip = (x, y, w, o, dir) => `  point in direction ${dir > 0 ? 90 : -90}
  glide 0.3 secs to x: ${-dir * 140 + o} y: ${w}
  glide (${sec}) secs to x: ${dir * 140 + o} y: ${w}
  glide 0.3 secs to x: ${dir > 0 ? -x : x} y: ${y}`
const friend = ([name, , calm, ready, x, y, w, o, size]) => ({ name, from: name, costumes: [calm, ready], costume: calm, x, y, size, rot: 'left-right', sounds: ['Pop', 'Oops'], give: `
when I receive [all back]
stop [other scripts in sprite]
switch costume to [${calm}]
point in direction 90
go to x: ${x} y: ${y}`, code: `
when I receive [pick ${name}]
if <((x position) * ([x position] of [Lamp])) > 0> then
  next costume
  start sound [Pop]
else
  start sound [Oops]
  say [The lamp is over there!] for 1.5 seconds
end

when I receive [cross]
if <(costume number) = 2> then
  if <(x position) < 0> then
${trip(x, y, w, o, 1).replace(/^/gm, '  ')}
  else
${trip(x, y, w, o, -1).replace(/^/gm, '  ')}
  end
  switch costume to [${calm}]
end` })
const sum = "((([costume #] of [Pixel]) + ([costume #] of [Chip])) + (([costume #] of [Slime]) + ([costume #] of [Golem])))"
const step = (...n) => n.map((q) => `broadcast [pick ${q}]`).join('\n') + '\nwait 0.4 seconds\nbroadcast [go] and wait'
const key = (k, n) => `
when [${k}] key pressed
if <<([costume #] of [Board]) = 2> and <([costume #] of [Sign]) = 1>> then
  broadcast [pick ${n}]
end`
const press = (...k) => k.flatMap((q) => [['key', q, 0.05], ['wait', 0.12]]), over = (...k) => [...press(...k, 'space'), ['wait', 0.3], ['until', 's("Sign").number === 1', 8, 'The trip should come to an end.'], ['wait', 0.2]]
const skip = [['wait', 0.4], ...press('r'), ['wait', 0.2]]
const BEST = [['1', '2'], ['1'], ['3', '4'], ['2'], ['1', '2']], side = (n, d) => `s('${n}').x ${d > 0 ? '>' : '<'} 0`
export default {
  id: 'L1S17', title: 'Night Bridge', idea: 'Two walk as fast as the slower one. So who should walk together?',
  story: 'Four friends, one old bridge, one lamp. Only two may cross at once, and nobody walks without the light. In 17 seconds the lamp goes out!', how: 'First watch a plan that is too slow. Then keys 1 to 4 choose who goes, space starts. R begins again at any time.',
  power: [['broadcast [go] and wait', 'waits until the trip is over'], ['([costume #] of [Golem])', '1 is calm, 2 is ready to go'], ['stop [other scripts in sprite]', 'R stops everything']],
  backdrops: ['Night Bridge'],
  art: { Lamp: { costumes: { lamp: lantern } }, Sign: { costumes: Object.fromEntries(['go?', ...Array.from({ length: 10 }, (_, i) => String(i + 1))].map((t, i) => ['sign ' + i, plate(i ? `THIS TRIP: ${t} SEC` : 'WHO GOES?', i ? '#38BDF8' : '#5B45B0', 190)])) }, Clock: { costumes: Object.fromEntries(Array.from({ length: 41 }, (_, i) => ['clock ' + i, disk(i === 40 ? '40+' : String(i))])) }, Board: { costumes: { watch: plate('WATCH: A SLOW PLAN', '#E09A1A'), play: plate('YOUR TURN: 17 IS BEST', '#8B72FF'), slow: plate('ALL OVER! TRY FOR 17', '#FF6AC6'), best: plate('17 SECONDS! PERFECT!', '#22A86B') } }, ...Object.fromEntries(FRIENDS.map((f, i) => [`Key ${i + 1}`, { costumes: { key: tag(i + 1) } }])) },
  stage: { give: FRIENDS.map(([n], i) => key(i + 1, n)).join('\n'), code: `
when green flag clicked
broadcast [all back]
broadcast [watch]
wait 1.5 seconds
${step('Golem', 'Pixel')}
${step('Pixel')}
${step('Slime', 'Pixel')}
${step('Pixel')}
${step('Chip', 'Pixel')}
wait 2 seconds
broadcast [all back]
broadcast [your turn]

when [r] key pressed
stop [other scripts in sprite]
broadcast [all back]
broadcast [your turn]

when [space] key pressed
if <([costume #] of [Board]) = 2> then
  broadcast [go]
end` },
  sprites: [
    ...['Golem', 'Slime', 'Chip', 'Pixel'].map((n) => friend(FRIENDS.find((f) => f[0] === n))),
    { name: 'Lamp', from: 'Lamp', x: -112, y: -20, size: 80, code: `
when I receive [all back]
stop [other scripts in sprite]
go to x: -112 y: -20

when I receive [cross]
wait 0.3 seconds
if <(x position) < 0> then
  glide (${sec}) secs to x: 112 y: -20
else
  glide (${sec}) secs to x: -112 y: -20
end` },
    { name: 'Sign', from: 'Sign', costume: 'sign 0', x: 0, y: 100, sounds: ['Oops', 'Bell Cymbal'], code: `
when I receive [all back]
stop [other scripts in sprite]
switch costume to [sign 0]

when I receive [go]
if <(costume number) = 1> then
  if <<${sum} = 4> or <${sum} > 6>> then
    start sound [Oops]
    say [One or two of you!] for 1 seconds
  else
    if <([costume #] of [Pixel]) = 2> then
      switch costume to [sign 1]
    end
    if <([costume #] of [Chip]) = 2> then
      switch costume to [sign 2]
    end
    if <([costume #] of [Slime]) = 2> then
      switch costume to [sign 5]
    end
    if <([costume #] of [Golem]) = 2> then
      switch costume to [sign 10]
    end
    start sound [Bell Cymbal]
    broadcast [cross] and wait
    wait 0.1 seconds
    switch costume to [sign 0]
    broadcast [look]
  end
end` },
    { name: 'Clock', from: 'Clock', costume: 'clock 0', x: -190, y: 130, sounds: ['Clock Ticking', 'Tap Snare'], code: `
when I receive [all back]
stop [other scripts in sprite]
switch costume to [clock 0]

when I receive [cross]
wait 0.3 seconds
repeat (([costume #] of [Sign]) - 1)
  wait 0.4 seconds
  if <(costume number) < 41> then
    next costume
    start sound [Tap Snare]
  end
end` },
    { name: 'Board', from: 'Board', costume: 'watch', x: 0, y: 140, sounds: ['Win', 'Collect'], code: `
when I receive [watch]
switch costume to [watch]

when I receive [your turn]
switch costume to [play]

when I receive [look]
if <(costume number) = 2> then
  if <<<([x position] of [Pixel]) > 0> and <([x position] of [Chip]) > 0>> and <<([x position] of [Slime]) > 0> and <([x position] of [Golem]) > 0>>> then
    switch costume to [slow]
    start sound [Collect]
    if <([costume #] of [Clock]) = 18> then
      switch costume to [best]
      start sound [Win]
    end
  end
end` },
    ...FRIENDS.map(([n], i) => ({ name: `Key ${i + 1}`, from: `Key ${i + 1}`, x: FRIENDS[i][4] + 26, y: FRIENDS[i][5] - 14, size: 45, give: `
when green flag clicked
forever
  go to [${n}]
  change x by 26
  change y by -14
end` })),
  ],
  steps: [
    { title: 'Calm or ready', do: 'Each friend has two costumes: 1 is calm, 2 is ready. The keys 1 to 4 already send pick. It changes the costume, but only on the bank where the lamp is.', code: 'if <((x position) * ([x position] of [Lamp])) > 0> then' },
    { title: 'One or two?', do: 'Add the four costume numbers. All calm makes 4. One ready makes 5, two make 6. Everything else is not allowed.' },
    { title: 'The slower one counts', do: 'Pixel needs 1 second, Chip 2, Slime 5, Golem 10. Ask in this order. The last one who is ready sets the sign, and that is the slowest.' },
    { title: 'Cross', do: 'Everybody who is ready glides over the bridge in the seconds from the sign. Costume 1 is WHO GOES, so the seconds are the number minus 1.', code: 'glide ((([costume #] of [Sign]) - 1) / 2) secs to x: 140 y: -20' },
    { title: 'Clock and lamp', do: 'The clock takes one costume more for each second. The lamp always crosses with the friends, to the other side.' },
    { title: 'Show the slow plan', do: 'Pixel brings everybody over: with Golem 10, back 1, with Slime 5, back 1, with Chip 2. That makes 19. Use go and wait, or the trips mix.' },
    { title: 'Now you', do: 'Keys 1 to 4 pick, space goes. All four x are more than 0? Then all are over. Does the clock show 17? Perfect!' },
    { title: 'Start again', do: 'R sends all back. The friends know it already. Lamp, sign and clock must stop their other scripts too and go to their first place or costume.' },
  ],
  hints: ['In the game one second is only half a second long, so you do not fall asleep.', 'It is a waste if Golem and Slime cross on two different trips.', 'If the two slow ones go together, somebody fast must wait for them on the other side.', '2 + 1 + 10 + 2 + 2 makes 17.'],
  extra: ['Add a fifth friend who needs 8 seconds. What is the best plan now?', 'Let the lamp get darker with every second.', 'Show the second plan that also needs 17 seconds.'],
  goals: [
    { medal: 'bronze', step: 4, text: 'Pixel and Chip cross together in 2 seconds', test: [...skip, ['is', 's("Board").costume === "play" && s("Clock").number === 1', 'R should let you play, with the clock at 0.'], ...over('1', '2'), ['is', [side('Pixel', 1), side('Chip', 1), side('Slime', -1), side('Lamp', 1)].join(' && '), 'Pixel, Chip and the lamp should be on the right.'], ['is', 's("Clock").number === 3', 'The clock should show 2.']] },
    { medal: 'silver', step: 2, text: 'Three at once are not allowed', test: [...skip, ...press('1', '2', '3', 'space'), ['wait', 0.6], ['is', 's("Pixel").x < 0 && s("Slime").x < 0 && s("Sign").number === 1 && s("Sign").saying', 'With three the sign should say no.'], ...press('3', 'space'), ['wait', 1.8], ['is', side('Pixel', 1) + ' && ' + side('Slime', -1), 'After Slime steps back the two others should go.']] },
    { medal: 'silver', step: 1, text: 'Nobody goes without the lamp', test: [...skip, ...over('1', '2'), ...press('4'), ['is', 's("Golem").number === 1 && s("Golem").saying', 'The lamp is on the right, so Golem on the left cannot be picked.'], ...over('1'), ['is', side('Pixel', -1) + ' && ' + side('Lamp', -1) + ' && s("Clock").number === 4', 'Pixel should bring the lamp back, the clock should show 3.']] },
    { medal: 'silver', step: 6, text: 'The slow plan is shown: 19 seconds', test: [['wait', 0.5], ['is', 's("Board").costume === "watch"', 'First a plan should be shown.'], ['until', 's("Clock").number === 20', 30, 'The plan should take 19 seconds.'], ['until', 's("Board").costume === "play" && s("Pixel").x < 0 && s("Clock").number === 1', 6, 'Then all go back and it is your turn.']] },
    { medal: 'gold', step: 7, text: 'The best plan: 17 seconds', test: [...skip, ...BEST.flatMap((b) => over(...b)), ['is', 's("Clock").number === 18', 'The best plan should take 17 seconds.'], ['is', 's("Board").costume === "best"', 'The board should cheer.']] },
  ],
  play: [['wait', 4], ['shot'], ['until', 's("Board").costume === "play"', 30, 'demo ends'], ['wait', 0.3], ...over(...BEST[0]), ...over(...BEST[1]), ...press(...BEST[2]), ['wait', 0.2], ['shot'], ...press('space'), ['wait', 2.5], ['shot'], ['until', 's("Sign").number === 1', 8, 'x'], ['wait', 0.2], ...over(...BEST[3]), ...over(...BEST[4]), ['is', 's("Board").costume === "best"', '17'], ['shot'], ...press('r'), ['wait', 0.2], ...over('1', '3'), ['is', 's("Clock").number === 6', '5'], ...press('1', 'space'), ['wait', 0.2], ...press('r'), ['wait', 0.8], ['is', 's("Pixel").x < 0 && s("Sign").number === 1 && s("Clock").number === 1', 'r while walking'], ['flag'], ['wait', 0.4], ['is', 's("Board").costume === "watch"', 'flag']],
}
