import { C, lite, dark, pic, star } from '../../art/draw.mjs'
const SC = ['Woods', 'Forest', 'Underwater 1', 'Castle 2', 'Night City', 'Beach Malibu', 'Space', 'Party'], NICK = ['woods', 'forest', 'lake', 'castle', 'city', 'beach', 'space', 'party']
const button = (t, c) => pic(212, 46, (p) => p.rect(2, 4, 208, 40, 15, dark(c, 0.45)).rect(2, 2, 208, 38, 15, [lite(c, 0.3), c], C.ink, 2.6).rect(12, 6, 188, 5, 2.5, 'rgba(255,255,255,0.35)').text(t, 106, 28, 17, '#FFFFFF', { stroke: dark(c, 0.55), sw: 1 }))
const gold = pic(120, 120, (p) => p.circ(60, 60, 58, ['rgba(255,230,120,0.8)', 'rgba(255,230,120,0)', 'glow']).poly(star(60, 60, 38), [lite(C.gold, 0.6), C.gold], C.ink, 3).circ(50, 58, 3.4, C.ink).circ(70, 58, 3.4, C.ink).path('M50 69Q60 77 70 69', null, C.ink, 3))
// the map: places of the 8 scenes
const AT = [[0, 104], [-100, 40], [100, 40], [0, -10], [-160, -84], [160, -84], [-54, -84], [54, -84]], LINES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [2, 5], [3, 6], [3, 7]]
const map = pic(480, 360, (p) => { p.rect(0, 0, 480, 360, 0, ['#FBEBC8', '#E7C78E']).rect(10, 10, 460, 340, 14, null, '#A86B2A', 3).text('YOUR PATH', 240, 44, 26, '#7A4A1E'); for (const [a, b] of LINES) p.line(240 + AT[a][0], 180 - AT[a][1], 240 + AT[b][0], 180 - AT[b][1], '#B98A4E', 5) })
const node = (t, c, w) => pic(96, 44, (p) => p.rect(3, 3, 90, 38, 12, w === 'now' ? [lite(c, 0.35), c] : w === 'seen' ? lite(c, 0.55) : '#D8C9A8', C.ink, w === 'now' ? 3.4 : 2).text(t.toUpperCase(), 48, 28, 16, w === 'now' ? '#FFFFFF' : '#5A4426', w === 'now' ? { stroke: dark(c, 0.6), sw: 1 } : {}))
const scene = (i, ...l) => `when backdrop switches to [${SC[i]}]\n${l.join('\n')}`
const guest = (name, from, i, x, y, size, text, dance, extra = {}) => ({ name, from, x, y, size, visible: false, code: `
when green flag clicked
hide

when I receive [leave]
hide

${scene(i, 'show', `say [${text}] for 5 seconds`, 'repeat 8', ...dance.map((d) => '  ' + d), 'end')}`, ...extra })
const choice = (name, x, ways) => ({ name, from: name, costume: `${name.toLowerCase()} woods`, x, y: -152, sounds: ['Pop'], code: `
when green flag clicked
hide

when I receive [leave]
hide

${ways.map((w, i) => scene(i, `switch costume to [${name.toLowerCase()} ${NICK[i]}]`, 'wait 1 seconds', 'show')).join('\n\n')}

when this sprite clicked
start sound [Pop]
broadcast [leave] and wait
${ways.map(([, to], i) => `if <(costume number) = ${i + 1}> then\n  switch backdrop to [${SC[to]}]\nend`).join('\n')}` })
const LEFT = [['INTO THE FOREST', 1], ['TO THE OLD CASTLE', 3], ['TO THE OLD CASTLE', 3], ['PLEASE FLY ME HOME', 6]], RIGHT = [['INTO THE LAKE', 2], ['TO THE CITY LIGHTS', 4], ['UP TO THE BEACH', 5], ['KEEP IT, MY FRIEND', 7]]
const signs = (name, ways, c) => ({ costumes: Object.fromEntries(ways.map(([t], i) => [`${name} ${NICK[i]}`, button(t, c)])) })
const fox = (i, x, y, text, look = 'fox-a') => scene(i, `go to x: ${x} y: ${y}`, `switch costume to [${look}]`, 'show', `say [${text}] for 4 seconds`)
const pick = (b, n) => [['until', `s('${b}').visible`, 4, 'Two choices should show.'], ['click', b], ['until', `backdrop() === '${SC[n]}'`, 3, `This choice should lead to the scene ${SC[n]}.`], ['wait', 0.5]]
const walk = { space: [...pick('Left', 1), ...pick('Left', 3), ...pick('Left', 6)], party: [...pick('Right', 2), ...pick('Left', 3), ...pick('Right', 7)], city: [...pick('Left', 1), ...pick('Right', 4)], beach: [...pick('Right', 2), ...pick('Right', 5)] }
const theMap = ['until', 's("Map").visible && s("Again").visible', 9, 'After the ending the map of your path should show.']
const now = (...n) => NICK.map((q) => `s('Node ${q}').costume ${n.includes(q) ? '===' : '!=='} '${q} now'`).join(' && ')
export default {
  id: 'L1S18', title: 'Choose Your Path', idea: 'The backdrop is the page of a book. Two buttons decide which page comes next.',
  story: 'A star has fallen from the sky, and little Fox saw it first. Forest or lake? City or castle? Eight places, four endings, and you decide.', how: 'Read, then click one of the two buttons. At the end you see the map of your path.',
  power: [['broadcast [leave] and wait', 'all hide and it gets dark, then the page turns'], ['if <(costume number) = 1> then', 'the same button leads to another page'], ['repeat', 'little movements for the guests']],
  scenes: { Title: pic(480, 360, (p) => p.rect(0, 0, 480, 360, 0, '#120C2E').text('CHOOSE YOUR PATH', 240, 190, 36, '#FFD866')) }, backdrops: [...SC, 'Title'],
  art: { 'My Star': { costumes: { star: gold } }, Left: signs('left', LEFT, '#8B72FF'), Right: signs('right', RIGHT, '#E0458E'), Night: { costumes: { night: pic(480, 360, (p) => p.rect(0, 0, 480, 360, 0, '#120C2E')) } }, Map: { costumes: { map } }, Again: { costumes: { again: button('ANOTHER PATH', '#22A86B') } }, ...Object.fromEntries(NICK.map((n, i) => [`Node ${n}`, { costumes: { [`${n} new`]: node(n, '#8B72FF', 'new'), [`${n} now`]: node(n, i > 3 ? '#E09A1A' : '#8B72FF', 'now'), [`${n} seen`]: node(n, i > 3 ? '#E09A1A' : '#8B72FF', 'seen') } }])) },
  stage: { sounds: ['Bird', 'Owl', 'Splash', 'Suspense', 'Car Horn', 'Ocean Wave', 'Space Noise', 'Dance Funky'], code: `
when green flag clicked
switch backdrop to [Title]
wait 0.3 seconds
switch backdrop to [Woods]

${['Bird', 'Owl', 'Splash', 'Suspense', 'Car Horn', 'Ocean Wave', 'Space Noise', 'Dance Funky'].map((s, i) => scene(i, `start sound [${s}]`, ...(i > 3 ? ['wait 5.5 seconds', 'broadcast [map]'] : []))).join('\n\n')}` },
  sprites: [
    { name: 'My Star', from: 'My Star', x: 150, y: 110, size: 70, visible: false, code: `
when green flag clicked
hide

when I receive [leave]
hide

${scene(3, 'go to x: -20 y: 60', 'show')}

${scene(4, 'go to x: 90 y: 90', 'show')}

${scene(6, 'go to x: 120 y: -100', 'show', 'glide 3 secs to x: 120 y: 110')}

${scene(7, 'go to x: 0 y: 120', 'show')}` },
    guest('Owl', 'Owl', 1, 120, 20, 90, 'I saw a light! In the castle? Or in the city?', ['change y by 6', 'wait 0.2 seconds', 'change y by -6', 'wait 0.2 seconds']),
    guest('Octopus', 'Octopus', 2, 110, 10, 90, 'Something bright fell by. It went to the castle, I think.', ['next costume', 'wait 0.4 seconds']),
    guest('Dragon', 'Dragon', 3, 100, 0, 75, 'Your star? It keeps me warm at night...', ['turn right 3 degrees', 'wait 0.2 seconds', 'turn left 3 degrees', 'wait 0.2 seconds'], { costume: 'dragon-a' }),
    guest('Starfish', 'Starfish', 5, 100, -90, 70, 'I am not a star. But I can be your friend!', ['next costume', 'wait 0.4 seconds']),
    guest('Dragon Friend', 'Dragon', 7, 130, -10, 65, 'My best birthday ever!', ['change y by 20', 'wait 0.15 seconds', 'change y by -20', 'wait 0.15 seconds'], { costume: 'dragon-b' }),
    { name: 'Fox', from: 'Fox', costume: 'fox-a', x: -90, y: -70, size: 90, code: `
when green flag clicked
hide

when I receive [leave]
hide

${[fox(0, -90, -70, 'A star fell down! I must find it.', 'fox-b'), fox(1, -120, -70, 'Good evening, Owl!'), fox(2, -110, -40, 'Blub! Hello, Octopus!'), fox(3, -140, -80, 'My star! There it is.'), fox(4, -90, -100, 'It is a street lamp now. It shines for all.', 'fox-b'), fox(5, -110, -90, 'You look like my star. Shall we play?', 'fox-c'), fox(6, -80, -60, 'Fly home, little star. See you every night!', 'fox-b'), fox(7, -120, -70, 'A star is best when you share it.', 'fox-c')].join('\n\n')}` },
    choice('Left', -112, LEFT), choice('Right', 112, RIGHT),
    { name: 'Night', from: 'Night', x: 0, y: 0, visible: false, give: `
when green flag clicked
hide

when I receive [leave]
set [ghost] effect to 100
show
repeat 10
  change [ghost] effect by -10
end
broadcast [turn the page]

when I receive [turn the page]
wait 0.2 seconds
repeat 10
  change [ghost] effect by 10
end
hide` },
    { name: 'Map', from: 'Map', x: 0, y: 0, visible: false, code: `
when green flag clicked
hide

when I receive [map]
go to [front] layer
show
broadcast [show the path]

when I receive [again]
hide` },
    ...NICK.map((n, i) => ({ name: `Node ${n}`, from: `Node ${n}`, x: AT[i][0], y: AT[i][1], visible: false, give: `
when green flag clicked
hide
switch costume to [${n}${i ? ' new' : ' now'}]

when backdrop switches to [${SC[i]}]
switch costume to [${n} now]

when I receive [show the path]
go to [front] layer
show

when I receive [again]
hide
if <(costume number) = 2> then
  switch costume to [${n} seen]
end` })),
    { name: 'Again', from: 'Again', x: 0, y: -148, visible: false, sounds: ['Collect'], code: `
when green flag clicked
hide

when I receive [show the path]
go to [front] layer
show

when this sprite clicked
start sound [Collect]
hide
broadcast [leave] and wait
broadcast [again] and wait
switch backdrop to [Woods]` },
  ],
  steps: [
    { title: 'Draw the tree', do: 'Woods leads to forest or lake. Both can lead to the castle, or to an ending. The castle has two more endings. That makes 8 scenes.' },
    { title: 'Fox on every page', do: 'For each backdrop Fox gets a place, a costume and a line. The hat when backdrop switches to starts the right one.', code: 'when backdrop switches to [Forest]\ngo to x: -120 y: -70\nshow\nsay [Good evening, Owl!] for 4 seconds' },
    { title: 'Two buttons', do: 'Each button has 4 costumes, one for each scene with a choice. It changes with the backdrop, waits a second and shows.' },
    { title: 'Turn the page', do: 'A click sends leave and waits: all hide and it gets dark. Then the costume number decides: 1 means we are in the woods, 2 in the forest, and so on.', code: 'broadcast [leave] and wait\nif <(costume number) = 1> then\n  switch backdrop to [Forest]\nend' },
    { title: 'The guests', do: 'Owl, Octopus, Dragon and Starfish each have one scene of their own. They show there, move a little and speak. With leave they hide.' },
    { title: 'Four endings', do: 'City, beach, space and party have no buttons. The star or a friend is there. After 5.5 seconds the stage sends map.' },
    { title: 'The map', do: 'The map comes to the front and sends show the path. The 8 signs are ready: gold or violet means that you were there.' },
    { title: 'Another path', do: 'The green button hides everything and goes back to the woods. Pale signs show what you have seen before.' },
  ],
  hints: ['Owl flies in the castle? It must hide with leave.', 'Both buttons need all four ifs, but with other backdrops.', 'A backdrop hat starts only when the backdrop really changes. That is why the stage That is why the stage shows the title first..', 'Test all four endings. The shortest ways have only two clicks.'],
  extra: ['Add a fifth ending in the forest.', 'Let Fox carry something through the whole story.', 'Give each ending a title in big letters.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'Fox tells the beginning in the woods', test: [['wait', 0.6], ['is', 'backdrop() === "Woods" && s("Fox").visible && s("Fox").saying', 'Fox should stand in the woods and speak.'], ['is', '!s("Owl").visible && !s("Dragon").visible && !s("Map").visible', 'Nobody else should be there.']] },
    { medal: 'silver', step: 4, text: 'The left way leads to Owl in the forest', test: [...pick('Left', 1), ['is', 's("Owl").visible && s("Fox").visible && !s("Octopus").visible', 'Owl and Fox should be in the forest.'], ['until', 's("Left").costume === "left forest" && s("Left").visible', 3, 'The buttons should show the next two ways.']] },
    { medal: 'silver', step: 6, text: 'Four different endings', test: [...Object.entries(walk).flatMap(([n, w], i) => [...(i ? [['click', 'Again'], ['until', 'backdrop() === "Woods"', 4, 'The green button should lead back to the woods.'], ['wait', 0.5]] : []), ...w, ['is', `backdrop() === '${SC[NICK.indexOf(n)]}' && s('Fox').visible && !s('Left').visible && !s('Right').visible`, 'An ending should have no buttons.'], theMap])] },
    { medal: 'gold', step: 7, text: 'The map shows exactly your path', test: [...walk.space, theMap, ['is', now('woods', 'forest', 'castle', 'space'), 'The signs woods, forest, castle and space should be bright, and no others.']] },
    { medal: 'gold', step: 8, text: 'Another path, another map', test: [...walk.city, theMap, ['click', 'Again'], ['until', 'backdrop() === "Woods" && !s("Map").visible', 4, 'The story should begin again.'], ['wait', 0.5], ...walk.beach, theMap, ['is', now('woods', 'lake', 'beach') + ' && s("Node city").costume === "city seen"', 'The new path should be bright, the old one pale.']] },
  ],
  play: [['wait', 1.6], ['shot'], ...pick('Right', 2), ['wait', 1], ['shot'], ...pick('Left', 3), ['wait', 1], ['shot'], ...pick('Left', 6), ['wait', 2.5], ['shot'], theMap, ['wait', 0.2], ['shot'], ['click', 'Again'], ['until', 'backdrop() === "Woods"', 4, 'again'], ['wait', 0.5], ...pick('Left', 1), ['wait', 0.8], ['shot'], ...pick('Left', 3), ...pick('Right', 7), ['wait', 0.5], ['shot'], ['flag'], ['wait', 0.6], ['is', 'backdrop() === "Woods" && s("Fox").visible && !s("Dragon Friend").visible', 'flag']],
}
