import { C, lite, dark, pic } from '../../art/draw.mjs'
const RED = '#FB4D5E', BLUE = '#38BDF8', GOLD = '#FFC83D', GREEN = '#34D399', I = C.ink
const drawer = (open) => pic(76, 60, (p) => { p.rect(8, 4, 60, 32, 3, '#4E2E19', I, 2); if (open) p.rect(8, 16, 60, 10, 2, '#2B1408').rect(3, 24, 70, 34, 4, ['#D59A5E', '#A56A33'], I, 2.6).rect(30, 37, 16, 7, 3, GOLD, I, 1.6); else p.rect(8, 4, 60, 32, 3, ['#C98B4C', '#A56A33'], I, 2.4).rect(30, 16, 16, 7, 3, GOLD, I, 1.6) })
const lamp = (on) => pic(120, 150, (p) => { if (on) p.path('M44 66L18 32H102L76 66Z', ['rgba(255,226,120,0.15)', 'rgba(255,226,120,0.75)']).text('4', 60, 62, 32, '#B46A00', { stroke: '#FFFFFF', sw: 2 }); p.path('M36 96L48 62H72L84 96Z', on ? ['#FFF3B8', '#FFC23D'] : ['#8B72FF', '#5B45B0'], I, 2.6).rect(57, 96, 6, 38, 2, '#8D92AE', I, 1.6).rect(42, 132, 36, 9, 4, '#5B5F7A', I, 2) })
const plug = (on) => pic(70, 44, (p) => { p.rect(40, 6, 26, 32, 5, '#FFFFFF', I, 2.4); if (on) p.rect(44, 13, 18, 18, 4, '#5B5F7A', I, 2).path('M44 22Q20 22 4 6', null, '#3A3F63', 4); else p.circ(53, 17, 2.4, I).circ(53, 28, 2.4, I).path('M20 34Q10 22 4 6', null, '#3A3F63', 4).rect(14, 30, 16, 12, 3, '#5B5F7A', I, 2) })
const book = (out) => pic(60, 40, (p) => { if (out) p.rect(20, 1, 18, 38, 1, '#2B1408').text('7', 29, 30, 25, RED, { stroke: '#FFFFFF', sw: 1.6 }).rect(40, 6, 18, 32, 2, [lite(RED, 0.2), RED], I, 2); else p.rect(20, 2, 18, 36, 2, [lite(RED, 0.2), RED], I, 2).rect(22, 9, 14, 4, 0, GOLD) })
const picture = (tilt) => pic(110, 100, (p) => { if (tilt) p.text('2', 21, 56, 40, BLUE, { stroke: '#FFFFFF', sw: 2.4 }); p.group(tilt ? 'translate(5 28) rotate(60 88 40) translate(8 0) scale(0.92)' : 'rotate(0 0 0)', () => p.rect(22, 16, 66, 56, 4, ['#E0A15E', '#A5662E'], I, 2.6).rect(29, 23, 52, 42, 1, ['#BFE9FF', '#7CCBFF']).path('M29 65V52L44 38L56 50L66 42L81 56V65Z', '#4FA878').circ(70, 32, 5, GOLD)) })
const box = (open) => pic(100, 96, (p) => { if (open) p.path('M12 42L20 14H80L88 42Z', ['#8A5426', '#5A3414'], I, 2.6).rect(32, 3, 36, 44, 2, '#FFFFFF', I, 1.8).text('9', 50, 36, 34, GREEN, { stroke: I, sw: 1 }); p.rect(10, 42, 80, 48, 6, ['#C98B4C', '#8A5426'], I, 2.8).rect(10, 56, 80, 6, 0, '#5B5F7A'); if (!open) p.path('M10 44Q10 22 50 22Q90 22 90 44Z', ['#D9A066', '#A5662E'], I, 2.8).rect(42, 50, 16, 18, 3, GOLD, I, 2).circ(50, 58, 2.6, I) })
const safe = (open) => pic(116, 66, (p) => { p.rect(2, 2, 112, 60, 8, ['#8C93B8', '#4F557C'], I, 3); if (open) p.rect(9, 9, 98, 46, 4, '#1A1D3A').rect(38, 28, 40, 10, 4, GOLD, I, 2).circ(36, 33, 10, GOLD, I, 2).circ(36, 33, 4, '#1A1D3A').rect(66, 36, 5, 8, 1, GOLD, I, 1.4); else p.rect(9, 9, 98, 46, 4, '#3A3F63') })
const wheel = (d, c) => pic(22, 38, (p) => p.rect(1, 1, 20, 36, 5, [lite(c, 0.45), c], I, 2).text(String(d), 11, 28, 24, '#FFFFFF', { stroke: dark(c, 0.6), sw: 1.4 }))
const door = (open) => pic(100, 178, (p) => { p.rect(6, 4, 88, 172, 4, '#F1EBFF', I, 2.6).rect(14, 12, 72, 164, 2, open ? ['#FFF6CF', '#FFD34D'] : '#2B1408'); if (open) p.path('M14 12L44 26V170L14 176Z', ['#C2478E', '#8A2A62'], I, 2.6).circ(38, 100, 3.4, GOLD); else p.rect(14, 12, 72, 164, 3, ['#E27BA8', '#B4427E'], I, 2.6).rect(24, 24, 52, 56, 4, 'rgba(255,255,255,0.16)').rect(24, 100, 52, 60, 4, 'rgba(255,255,255,0.16)').circ(74, 92, 5, GOLD, I, 2) })
const spin = (name, x) => ({ name, from: name, x, y: 9, sounds: ['Tap Snare'], code: `
when green flag clicked
switch costume to [${name.toLowerCase()} 0]
show

when this sprite clicked
next costume
start sound [Tap Snare]

when I receive [safe is open]
hide` })
const wheels = (name, c) => ({ costumes: Object.fromEntries(Array.from({ length: 10 }, (_, d) => [`${name.toLowerCase()} ${d}`, wheel(d, c)])) })
const two = (name, x, y, first, then, sound) => ({ name, from: name, costume: first, x, y, sounds: [sound], code: `
when green flag clicked
switch costume to [${first}]

when this sprite clicked
switch costume to [${then}]
start sound [${sound}]` })
const tap = (n, t = 0.3) => [['click', n], ['wait', t]], turn = (n, k) => Array.from({ length: k }, () => tap(n, 0.08)).flat(), look = (n, c) => `s('${n}').costume === '${c}'`
const CODE = [...turn('Red', 7), ...turn('Blue', 2), ...turn('Gold', 4), ...turn('Green', 9)]
export default {
  id: 'L1S13', title: 'Escape Room', idea: 'A click can ask first: is the thing before it done? So clues make a chain.',
  story: 'Click! The door has locked itself. Somewhere in this study are four colored numbers. Find them, open the safe and get out before dinner.', how: 'Click on everything. Four numbers in four colors open the safe. Click the cat if you need a hint.',
  power: [['if then else', 'works now, or not yet'], ['([costume #] of [Drawer])', 'is it open? 1 no, 2 yes'], ['broadcast [safe is open]', 'tells the wheels to go away']],
  backdrops: ['Study Room'],
  art: { Drawer: { costumes: { shut: drawer(0), open: drawer(1) } }, 'Old Key': { costumes: { key: pic(56, 28, (p) => p.circ(14, 14, 10, GOLD, I, 2.4).circ(14, 14, 4, '#4E2E19').rect(23, 11, 28, 6, 2, GOLD, I, 1.8).rect(40, 16, 5, 8, 1, GOLD, I, 1.6).rect(47, 16, 4, 6, 1, GOLD, I, 1.4)) } }, Lamp: { costumes: { dark: lamp(0), bright: lamp(1) } }, Plug: { costumes: { out: plug(0), in: plug(1) } }, Book: { costumes: { shut: book(0), out: book(1) } }, Picture: { costumes: { straight: picture(0), tilted: picture(1) } }, Box: { costumes: { shut: box(0), open: box(1) } }, Safe: { costumes: { shut: safe(0), open: safe(1) } }, Door: { costumes: { shut: door(0), open: door(1) } }, Red: wheels('Red', RED), Blue: wheels('Blue', BLUE), Gold: wheels('Gold', '#E9A91B'), Green: wheels('Green', '#22A86B') },
  sprites: [
    { name: 'Door', from: 'Door', costume: 'shut', x: 184, y: 6, sounds: ['Door Closing', 'Win', 'Clang'], code: `
when green flag clicked
switch costume to [shut]

when this sprite clicked
if <([costume #] of [Safe]) = 2> then
  switch costume to [open]
  start sound [Door Closing]
  wait 0.5 seconds
  start sound [Win]
  broadcast [free]
else
  start sound [Clang]
  say [Locked! The key is in the safe.] for 2 seconds
end` },
    two('Book', -156, 34, 'shut', 'out', 'Wood Tap'), two('Picture', 92, 112, 'straight', 'tilted', 'Low Squeak'), two('Plug', 110, -56, 'out', 'in', 'Snap'),
    { name: 'Lamp', from: 'Lamp', costume: 'dark', x: 74, y: 44, size: 88, sounds: ['Pop', 'Oops'], code: `
when green flag clicked
switch costume to [dark]

when this sprite clicked
if <([costume #] of [Plug]) = 2> then
  next costume
  start sound [Pop]
else
  start sound [Oops]
  say [No light...] for 1.5 seconds
end` },
    two('Drawer', 46, -54, 'shut', 'open', 'Low Whoosh'),
    { name: 'Old Key', from: 'Old Key', x: 46, y: -62, size: 80, visible: false, sounds: ['Collect'], code: `
when green flag clicked
hide
go to x: 46 y: -62
wait 0.2 seconds
forever
  if <([costume #] of [Drawer]) = 2> then
    show
  end
end

when this sprite clicked
start sound [Collect]
glide 0.6 secs to x: -210 y: 160` },
    { name: 'Box', from: 'Box', costume: 'shut', x: 140, y: -124, size: 85, sounds: ['Magic Spell', 'Clang'], code: `
when green flag clicked
switch costume to [shut]

when this sprite clicked
if <([y position] of [Old Key]) > 150> then
  switch costume to [open]
  start sound [Magic Spell]
else
  start sound [Clang]
  say [It needs a key.] for 1.5 seconds
end` },
    { name: 'Safe', from: 'Safe', costume: 'shut', x: -34, y: 8, sounds: ['Fairydust'], code: `
when green flag clicked
switch costume to [shut]
wait 0.2 seconds
wait until <<<([costume #] of [Red]) = 8> and <([costume #] of [Blue]) = 3>> and <<([costume #] of [Gold]) = 5> and <([costume #] of [Green]) = 10>>>
wait 0.3 seconds
switch costume to [open]
start sound [Fairydust]
broadcast [safe is open]` },
    spin('Red', -73), spin('Blue', -47), spin('Gold', -21), spin('Green', 5),
    { name: 'Cat', from: 'Cat 2', x: -80, y: -128, size: 75, sounds: ['Meow2'], code: `
when green flag clicked
go to x: -80 y: -128
show

when this sprite clicked
start sound [Meow2]
if <([costume #] of [Safe]) = 2> then
  say [Door! Door! I am hungry.] for 3 seconds
else
  if <([costume #] of [Drawer]) = 1> then
    say [I hid something in the desk.] for 3 seconds
  else
    if <([costume #] of [Box]) = 1> then
      say [A key? Take it, and look for a box.] for 3 seconds
    else
      if <([costume #] of [Lamp]) = 1> then
        say [The lamp needs its plug first.] for 3 seconds
      else
        say [Books and pictures hide numbers too.] for 3 seconds
      end
    end
  end
end

when I receive [free]
say [Finally!] for 1 seconds
glide 1.5 secs to x: 184 y: -60
hide` },
  ],
  steps: [
    { title: 'Things that open', do: 'Book, picture, plug and drawer have two costumes each. The flag gives them the first one, a click the second one. Two numbers are found already!' },
    { title: 'The key', do: 'The old key hides until the drawer is open. A click on it lets it glide up to the left corner. There it means: I have the key.' },
    { title: 'The box asks first', do: 'Is y of the key more than 150? Then the box opens and shows the green 9. Else it says that it needs a key.', code: 'if <([y position] of [Old Key]) > 150> then\n  switch costume to [open]\nelse\n  say [It needs a key.] for 1.5 seconds\nend' },
    { title: 'Lamp and plug', do: 'The lamp works only if the plug is in the wall. Its light shows the gold 4.' },
    { title: 'Four wheels', do: 'Each wheel has 10 costumes, from 0 to 9. A click turns it on by one. Costume 1 shows a 0, so number 7 is costume 8!' },
    { title: 'The safe', do: 'The safe waits until all four wheels are right. Then it opens and sends safe is open. The wheels hide.', code: 'wait until <<([costume #] of [Red]) = 8> and <([costume #] of [Blue]) = 3>>' },
    { title: 'The door', do: 'The door opens only if the safe is open. Then the cat runs out and you are free.' },
    { title: 'The cat knows', do: 'The cat looks what is still to do and gives the hint for it: safe, drawer, box, lamp. Put one if into the else of the one before.' },
  ],
  hints: ['The color of a number tells which wheel it belongs to.', 'The wheel shows one more or one less? Remember: 0 is costume 1.', 'Test everything in the wrong order too. The box must stay shut without the key.', 'All must be shut again after the green flag.'],
  extra: ['Add a fifth number under the rug.', 'Let the safe make a sound when one wheel is right.', 'Change the secret code. What do you have to change?'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Book and picture show their numbers', test: [['wait', 0.4], ['is', look('Book', 'shut') + ' && ' + look('Picture', 'straight'), 'At the start both should hide their numbers.'], ...tap('Book'), ...tap('Picture'), ['is', look('Book', 'out') + ' && ' + look('Picture', 'tilted'), 'A click should show the red 7 and the blue 2.']] },
    { medal: 'silver', step: 3, text: 'No key, no box', test: [['wait', 0.4], ...tap('Box'), ['is', look('Box', 'shut') + ' && !s("Old Key").visible', 'Without the key the box must stay shut.'], ['wait', 1.4], ...tap('Drawer'), ['is', 's("Old Key").visible', 'The open drawer should show the key.'], ...tap('Old Key', 0.8), ...tap('Box'), ['is', look('Box', 'open'), 'With the key the box should open.']] },
    { medal: 'silver', step: 4, text: 'The lamp needs its plug', test: [['wait', 0.4], ...tap('Lamp'), ['is', look('Lamp', 'dark'), 'Without the plug the lamp must stay dark.'], ['wait', 1.4], ...tap('Plug'), ...tap('Lamp'), ['is', look('Lamp', 'bright'), 'With the plug a click should turn it on.']] },
    { medal: 'gold', step: 7, text: 'Code 7 2 4 9 opens safe and door', test: [['wait', 0.4], ...tap('Door'), ['is', look('Door', 'shut'), 'The door should be locked at first.'], ...CODE.slice(0, -2), ['wait', 0.6], ['is', look('Safe', 'shut'), 'With a wrong number the safe must stay shut.'], ...tap('Green', 0.7), ['is', look('Safe', 'open') + ' && !s("Red").visible', 'With 7 2 4 9 the safe should open and the wheels should hide.'], ...tap('Door', 0.8), ['is', look('Door', 'open'), 'Now the door should open.']] },
    { medal: 'silver', step: 8, text: 'The cat gives the right hint', test: [['wait', 0.4], ...tap('Cat', 0.2), ['is', '/desk/i.test(s("Cat").saying)', 'First the cat should talk about the desk.'], ['wait', 3], ...tap('Drawer'), ...tap('Cat', 0.2), ['is', '/key/i.test(s("Cat").saying)', 'With an open drawer it should talk about the key.']] },
  ],
  play: [['wait', 0.4], ...tap('Cat', 0.4), ['shot'], ...tap('Drawer'), ...tap('Book'), ['wait', 2.6], ['shot'], ...tap('Old Key', 0.8), ...tap('Box'), ...tap('Picture'), ...tap('Plug'), ...tap('Lamp'), ['shot'], ...CODE, ['wait', 0.8], ['shot'], ...tap('Door', 1.6), ['shot'], ['flag'], ['wait', 0.4], ['is', ['Drawer', 'Box', 'Safe', 'Door', 'Book'].map((n) => look(n, 'shut')).join(' && ') + ' && s("Red").number === 1 && s("Cat").visible', 'flag'], ['shot']],
}
