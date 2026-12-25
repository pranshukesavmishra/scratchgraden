import { C, lite, dark, pic } from '../../art/draw.mjs'
// the tune: 8 notes. Four notes later it fits to itself, because every pair is a third.
const TUNE = [['C', 60], ['D', 62], ['G', 67], ['A', 69], ['E', 64], ['F', 65], ['B', 71], ['High C', 72]], SCALE = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'High C']
const HUE = ['#FB4D5E', '#FF8A3D', '#FFC83D', '#34D399', '#22D3EE', '#3B82F6', '#8B72FF', '#FF6AC6']
const bulb = (c, t, on) => pic(56, 56, (p) => { if (on) p.circ(28, 28, 27.5, [c, 'rgba(255,255,255,0)', 'glow']); p.circ(28, 28, 19, on ? [lite(c, 0.7), lite(c, 0.15)] : [dark(c, 0.35), dark(c, 0.62)], C.ink, 2.6).text(t === 'High C' ? 'C2' : t, 28, 35, 18, on ? '#FFFFFF' : 'rgba(255,255,255,0.55)', on ? { stroke: dark(c, 0.6), sw: 1 } : {}) })
const card = (k, m, on) => pic(104, 34, (p) => p.rect(2, 2, 100, 30, 10, on ? ['#5BE6A8', '#1F9E68'] : ['#7C84A6', '#474D70'], C.ink, 2.4).rect(8, 6, 22, 22, 5, '#FFFFFF', C.ink, 1.6).text(String(k), 19, 23, 16, '#2A2459').text(on ? 'PLAYS' : 'WAITS', 66, 23, 14, '#FFFFFF', { stroke: 'rgba(0,0,0,0.4)', sw: 0.8 }))
const rest = (n) => Array.from({ length: n }, () => 'rest for 1 beats').join('\n')
const player = (name, k, x, y, look, instrument, size, mute) => ({ name, from: name, costume: `${look}-a`, x, y, size, sounds: ['Pop'], code: `
when green flag clicked
set volume to 100 %
clear graphic effects
set instrument to ${instrument}

when I receive [start]
${k > 1 ? rest((k - 1) * 4) + '\n' : ''}forever
  if <([costume #] of [Card ${k}]) = 2> then
${TUNE.map(([n, m]) => `    broadcast [${n}]\n    next costume\n    play note (${m}) for 1 beats`).join('\n')}
  else
${rest(8).replace(/^/gm, '    ')}
  end
${rest(4).replace(/^/gm, '  ')}
end

when [${mute}] key pressed
if <(volume) = 0> then
  set volume to 100 %
  set [ghost] effect to 0
else
  set volume to 0 %
  set [ghost] effect to 50
end` })
const lamp = (n, i) => ({ name: `Lamp ${n}`, from: `Lamp ${n}`, costume: 'dark', x: -182 + i * 52, y: 122, size: 90, code: `
when green flag clicked
switch costume to [dark]

when I receive [${n}]
switch costume to [bright]
wait 0.35 seconds
switch costume to [dark]` })
const cardSprite = (k, x) => ({ name: `Card ${k}`, from: `Card ${k}`, costume: 'plays', x, y: -160, size: 92, sounds: ['Pop'], code: `
when green flag clicked
switch costume to [plays]

when [${k}] key pressed
next costume
start sound [Pop]` })
const dancer = (name, from, x, looks, step) => ({ name, from, costume: looks[0], costumes: looks, x, y: name === 'Cassy' ? -30 : -34, size: name === 'Cassy' ? 74 : 52, code: `
when green flag clicked
go to x: ${x} y: ${name === 'Cassy' ? -30 : -34}
switch costume to [${looks[0]}]

when I receive [start]
forever
  next costume
  change y by 12
  play drum (${step}) for 0.25 beats
  change y by -12
  rest for 0.75 beats
end` })
// the tests listen with their eyes: which lamp goes on, and when
const reset = ['is', '(window.seq = [], window.on = {}, true)', 'The lamps should be there.'], names = JSON.stringify(SCALE)
const watch = (secs, stop) => ['bot', `(() => { for (const n of ${names}) { const b = s('Lamp ' + n).costume === 'bright'; if (b && !window.on[n]) window.seq.push(n); window.on[n] = b } return [] })()`, secs, stop]
export default {
  id: 'L1S20', title: 'Round Band', idea: 'Three times the same loop, each one started a little later. That is a round.',
  story: 'One tune, three players, no rehearsal. The keyboard begins, the sax comes in later, then the trumpet. And if everyone counts well, it sounds like a big song.', how: 'Keys 1, 2, 3 send a player to rest or let them come in again. Q, W, E make them silent at once. Space stops all.',
  power: [['play note (60) for 1 beats', 'plays one note, 60 is a C'], ['set instrument to (11)', 'every player has their own sound'], ['broadcast [G]', 'the lamp for this note lights up']],
  backdrops: ['Show Stage'],
  art: { ...Object.fromEntries(SCALE.map((n, i) => [`Lamp ${n}`, { costumes: { dark: bulb(HUE[i], n, 0), bright: bulb(HUE[i], n, 1) } }])), ...Object.fromEntries([1, 2, 3].map((k) => [`Card ${k}`, { costumes: { waits: card(k, '', 0), plays: card(k, '', 1) } }])) },
  stage: { sounds: ['Drum Roll'], code: `
when green flag clicked
set tempo to 130
wait 0.5 seconds
broadcast [start]

when [space] key pressed
stop [all]` },
  sprites: [
    ...SCALE.map(lamp),
    dancer('Cassy', 'Cassy Dance', -78, ['cassy-a', 'cassy-b', 'cassy-c', 'cassy-d'], 2), dancer('Tenny', 'Ten80 Dance', 78, ['Ten80 top stand', 'Ten80 top R step', 'Ten80 top freeze', 'Ten80 top L step'], 6),
    player('Keyboard', 1, -150, -108, 'keyboard', 1, 85, 'q'), player('Saxophone', 2, 0, -100, 'saxophone', 11, 85, 'w'), player('Trumpet', 3, 150, -100, 'trumpet', 9, 85, 'e'),
    cardSprite(1, -150), cardSprite(2, 0), cardSprite(3, 150),
  ],
  steps: [
    { title: 'The tune', do: 'Eight notes, one beat each: 60, 62, 67, 69, then 64, 65, 71, 72. Then four beats of rest. Put all into forever: 12 beats, again and again.', code: 'play note (60) for 1 beats\nplay note (62) for 1 beats' },
    { title: 'Start together', do: 'The stage sets the tempo, waits a moment and sends start. All players and dancers begin with this message, not with the flag.' },
    { title: 'Two bars later', do: 'The sax plays the same tune, but rests 4 beats first. The trumpet rests 8 beats. Only these beats before the loop are different.', code: 'when I receive [start]\nrest for 1 beats\nrest for 1 beats\nrest for 1 beats\nrest for 1 beats' },
    { title: 'Lamps for notes', do: 'Before each note the player sends its name, like G. The lamp G hears it and lights up for a short time. It does not matter who played.' },
    { title: 'Dancers on the beat', do: 'Each dancer needs exactly one beat for a step: a drum for 0.25 beats and a rest for 0.75. So they never run away from the music.' },
    { title: 'Come in at the right time', do: 'Each player has a card. At the start of the tune the player looks: PLAYS or WAITS? If waiting, it rests 8 beats and does not lose its place.', code: 'if <([costume #] of [Card 1]) = 2> then' },
    { title: 'Silent at once', do: 'Q, W and E switch the volume between 0 and 100. The player goes on playing, only nobody hears it. A pale picture shows it.' },
  ],
  hints: ['If the players run apart, one loop has more beats than the other. Count: 8 notes and 4 rests.', 'A card changes the player only at the next start of the tune. A volume key works at once.', 'Why does it sound good? The notes 1 to 4 fit to the notes 5 to 8.', 'Play each part alone first. Then two of them, then three.'],
  extra: ['Write a tune of your own. Test if note 1 fits to note 5, 2 to 6, 3 to 7 and 4 to 8.', 'Let the up arrow make the music faster.', 'Add a fourth player. When must it come in?'],
  goals: [
    { medal: 'bronze', step: 1, text: 'The tune: eight notes in the right order', test: [reset, ['key', '2', 0.05], ['key', '3', 0.05], watch(8, 'window.seq.length >= 8'), ['is', `uses('music_playNoteForBeats') && window.seq.slice(0, 8).join() === '${TUNE.map((q) => q[0]).join()}'`, 'The notes should be C, D, G, A, E, F, B and high C, one after the other.']] },
    { medal: 'silver', step: 3, text: 'The sax comes in four beats later', test: [reset, watch(6, 'window.seq.length >= 8'), ['is', 'window.seq.slice(0, 4).join() === "C,D,G,A"', 'First the keyboard should play four notes alone.'], ['is', 'window.seq.slice(4, 6).sort().join() === "C,E"', 'When the keyboard plays E, the sax should begin with C.']] },
    { medal: 'silver', step: 4, text: 'A lamp lights up for its note', test: [['until', 's("Lamp C").costume === "bright"', 3, 'With the first note lamp C should be bright.'], ['is', 's("Lamp B").costume === "dark"', 'Lamp B should still be dark.'], ['until', 's("Lamp B").costume === "bright"', 6, 'Later lamp B should be bright.'], ['until', 's("Lamp B").costume === "dark"', 1.5, 'Then it should go dark again.']] },
    { medal: 'gold', step: 6, text: 'A waiting player comes in at the right place', test: [reset, ['wait', 0.4], ['key', '2', 0.05], ['key', '3', 0.05], watch(2.6), ['key', '2', 0.05], ['is', 's("Card 2").costume === "plays" && s("Card 3").costume === "waits"', 'The cards should show who plays.'], watch(12, 'window.seq.filter((q) => q === "C").length >= 3'), ['is', 'window.seq.filter((q) => q === "C").length >= 3', 'The sax should come in again.'], ['wait', 0.1], ['is', 's("Lamp E").costume === "bright"', 'It should begin when the keyboard plays E.']] },
    { medal: 'silver', step: 7, text: 'Q makes the keyboard silent and loud again', test: [reset, ['wait', 1], ['key', 'q', 0.05], ['wait', 0.2], ['is', 's("Keyboard").ghost > 20', 'With Q the keyboard should get pale and silent.'], watch(1), ['is', 'window.seq.length > 0', 'It should go on playing, only without a sound.'], ['key', 'q', 0.05], ['wait', 0.2], ['is', 's("Keyboard").ghost < 5', 'With Q again it should be back.']] },
  ],
  play: [['wait', 6.2], ['shot'], ['key', '2', 0.05], ['key', 'e', 0.05], ['wait', 7], ['shot'], ['wait', 20], reset, watch(3), ['is', 'window.seq.length > 8', 'goes on'], ['key', 'space', 0.05], ['wait', 0.3], ['is', '!running()', 'space stops'], ['flag'], ['wait', 1.2], ['is', 's("Card 2").costume === "plays" && s("Trumpet").ghost < 5', 'flag']],
}
