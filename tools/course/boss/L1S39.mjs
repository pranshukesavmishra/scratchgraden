import { C, pic, heart } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
// {{good||broken}}: the finished game takes the left side, the starting project the right side.
const pick = (s, k) => s.replace(/\{\{([\s\S]*?)\|\|([\s\S]*?)\}\}/g, (_, a, b) => (k ? b : a)), both = (s) => ({ code: pick(s, 0), start: pick(s, 1) })
const pill = pic(48, 48, (p) => p.path('M10 28L28 10A9 9 0 0 1 41 23L23 41A9 9 0 0 1 10 28Z', ['#FFFFFF', '#DDE6F7'], C.ink, 3).path('M10 28L19 19L32 32L23 41A9 9 0 0 1 10 28Z', ['#FF8FA6', C.red], C.ink, 3).path('M27 15L30 13', null, '#FFFFFF', 4))
const gold = pic(56, 52, (p) => { p.circ(28, 26, 25, ['rgba(255,214,74,0.55)', 'rgba(255,214,74,0)', 'glow']); heart(p, 28, 26, 17, ['#FFE98A', '#FFB51F'], C.ink, 3); p.path('M20 20q2-5 7-4', null, '#FFFFFF', 3) })
const germ = (k) => pic(68, 68, (p) => { for (let i = 0; i < 9; i++) { const a = (i * 40 + k * 14) * Math.PI / 180, x = 34 + Math.cos(a) * 27, y = 34 + Math.sin(a) * 27; p.line(34, 34, x, y, C.ink, 7).line(34, 34, x, y, '#6BBF3A', 3.4).circ(x, y, 4.4, '#A8EB6B', C.ink, 2) } p.circ(34, 34, 19, ['#B6F27C', '#4FA52B'], C.ink, 3).circ(27, 31, 5.4, '#FFFFFF', C.ink, 1.8).circ(41, 31, 5.4, '#FFFFFF', C.ink, 1.8).circ(28, 32 + k, 2.3, C.ink).circ(40, 32 + k, 2.3, C.ink).path('M20 23l10 3M48 23l-10 3', null, C.ink, 3).path('M27 43q7-6 14 0', null, C.ink, 3) })
const SICK = [['The doctor on the loose', 'Walks out of the room', 'on the right side.'], ['The old points', 'A new game begins, but the', 'points of the last game stay.'], ['The endless pill', 'One pill should give 1 point.', 'It gives ten or more.'], ['The tired germ', 'The first germ hurts. All', 'later ones do nothing.'], ['The boring rain', 'Pills always fall down', 'at the same place.'], ['The wild clock', 'It races, jumps over the zero', 'and never stops.'], ['The lucky heart', 'After the first hit there', 'are still three hearts.'], ['The late party', '15 points should win.', 'You need 16.']]
const file = (n, [a, b, c]) => pic(330, 156, (p) => { p.rect(5, 24, 320, 128, 14, ['#FFFFFF', '#E9F7F1'], C.ink, 3).path('M20 24V11A8 8 0 0 1 28 3H130A8 8 0 0 1 138 11V24', C.mint, C.ink, 3).rect(7, 26, 316, 32, 10, C.mint).text(`Patient ${n}`, 79, 19, 12, C.ink).text(a, 165, 49, 20, C.ink).text(b, 165, 84, 18, '#2B4A5E').text(c, 165, 108, 18, '#2B4A5E').text('Click me: next patient', 165, 138, 12, '#5E8F80') })
const lab = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#E3FBFF', '#BFE9F0']); for (let i = 1; i < 12; i++) p.line(i * 42, 0, i * 42, 290, 'rgba(20,110,140,0.09)', 2); for (let i = 1; i < 7; i++) p.line(0, i * 42, 480, i * 42, 'rgba(20,110,140,0.09)', 2)
  p.rect(0, 0, 480, 50, 0, ['#2C3E7A', '#223064']).rect(0, 48, 480, 5, 0, C.mint)
  for (const x of [30, 376]) { p.rect(x, 96, 74, 66, 8, ['#A9DCF5', '#E9FAFF'], '#6FA9BF', 4).line(x + 37, 98, x + 37, 160, '#6FA9BF', 3).line(x + 2, 129, x + 72, 129, '#6FA9BF', 3) }
  p.rect(196, 86, 88, 88, 16, '#FFFFFF', '#6FA9BF', 3).path('M230 100h20v20h20v20h-20v20h-20v-20h-20v-20h20Z', C.red)
  for (const x of [20, 348]) { p.rect(x, 212, 112, 60, 8, ['#FFFFFF', '#D5E6F0'], '#6FA9BF', 3).rect(x + 8, 224, 34, 18, 6, '#FFFFFF', '#6FA9BF', 2).path(`M${x + 2} 246H${x + 110}V262A8 8 0 0 1 ${x + 102} 270H${x + 10}A8 8 0 0 1 ${x + 2} 262Z`, ['#8FD8F5', '#5BB5DE']).rect(x + 8, 272, 8, 20, 2, '#6FA9BF').rect(x + 96, 272, 8, 20, 2, '#6FA9BF') }
  p.rect(0, 290, 480, 70, 0, ['#7FCBC0', '#4E9F98']).rect(0, 288, 480, 6, 0, '#EAFBFF'); for (let i = 0; i < 9; i++) p.path(`M${i * 60} 294L${i * 60 - 30} 360`, null, 'rgba(255,255,255,0.22)', 2)
})
const thing = (name, x, y, wait, fast, hit, more = '', again = '', first = '') => ({ name, from: name, x, y, visible: false, sounds: ['Coin', 'Collect', 'Crunch'], ...both(`
when green flag clicked
${first}go to x: ${x} y: ${y}
forever
  if <(mode) = [play]> then
    show
    change y by (${fast} - ((score) / 10))
    if <(y position) < -165> then
      ${wait}
      ${again}
    end
${more}  else
    hide
  end
end
${hit}
when green flag clicked
forever
  wait until <(mode) = [play]>
  go to x: ${x} y: ${y}
  wait until <not <(mode) = [play]>>
end`) })
const Heart = (n) => ({ name: `Heart ${n}`, from: 'Life', costumes: ['full', 'empty'], x: -36 + n * 38 - 40, y: 156, ...both(`
when green flag clicked
forever
  if <(lives) > ${n === 3 ? '{{2||1}}' : n - 1}> then
    switch costume to [full]
  else
    switch costume to [empty]
  end
end`) })
const blob = (well) => pic(64, 50, (p) => { p.path('M8 46Q4 12 32 8Q60 12 56 46Z', well ? ['#FFB8DC', '#F070B0'] : ['#D3E0B8', '#93A878'], C.ink, 3); if (well) p.path('M19 26q4-6 8 0M37 26q4-6 8 0', null, C.ink, 3).path('M23 33q9 9 18 0Z', '#7A1F50', C.ink, 2.4); else p.path('M19 23l7 5M45 23l-7 5', null, C.ink, 3).path('M24 38q8-7 16 0', null, C.ink, 3).line(38, 37, 54, 28, C.ink, 6).line(38, 37, 54, 28, '#FFFFFF', 3).circ(54, 28, 3.6, C.red, C.ink, 1.6) })
const Bed = (name, x, points) => ({ name, from: 'Blob', costume: 'sick', x, y: -42, code: `
when green flag clicked
forever
  if <(score) < ${points}> then
    switch costume to [sick]
    set y to -42
  else
    switch costume to [well]
    change y by 6
    wait 0.2 seconds
    change y by -6
    wait 0.2 seconds
  end
end` })
const far = (...n) => n.flatMap((k) => [['put', k, -225, 150]]), begin = [['wait', 0.3], ['key', 'space', 0.1], ['wait', 0.3]]
export default {
  id: 'L1S39', title: 'Bug Hospital', idea: 'A symptom is what you see. The cause sits in one block. Between the two you need a question: which script could do this?',
  story: 'The game Doctor Pixel is finished, but it is ill. Eight bugs live in it. The patient files tell you only what a player sees. You are the doctor: find the cause of each one.', how: 'Space starts a game. Left and right arrow walk. Catch pills (1 point) and golden hearts (3 points), keep away from germs. Click the file to see the next patient.',
  power: [],
  art: { Blob: { costumes: { sick: blob(0), well: blob(1) } }, Pill: { costumes: { pill } }, 'Golden Heart': { costumes: { heart: gold } }, Germ: { costumes: { 'germ-1': germ(0), 'germ-2': germ(1.6) } }, File: { costumes: Object.fromEntries(SICK.map((s, i) => [`patient ${i + 1}`, file(i + 1, s)])) }, Sign: { costumes: { ready: card(300, 46, (p) => p.text('Space: open the hospital', 150, 30, 19, '#FFFFFF')), won: card(300, 46, (p) => p.text('15 points! All are healthy!', 150, 30, 19, '#9BF0C8')), lost: card(300, 46, (p) => p.text('Closed. Space: try again', 150, 30, 19, '#FFB3BF')) } } },
  scenes: { 'Pixel Hospital': lab }, backdrops: ['Pixel Hospital'],
  vars: { mode: 'ready', score: 0, lives: 3, time: 40, spot: 0 },
  show: [{ name: 'score', x: 10, y: 12 }, { name: 'time', x: 380, y: 12 }],
  stage: { sounds: ['Win', 'Lose'], ...both(`
when green flag clicked
set [mode] to [ready]
set [score] to 0
set [lives] to 3
set [time] to 40

when [space] key pressed
if <not <(mode) = [play]>> then
{{  set [score] to 0
||}}  set [lives] to 3
  set [time] to 40
  set [mode] to [play]
end

when green flag clicked
forever
  wait 1 seconds
  if <(mode) = [play]> then
    change [time] by {{-1||-3}}
  end
end

when green flag clicked
forever
  if <(mode) = [play]> then
    if <(score) > {{14||15}}> then
      set [mode] to [won]
      start sound [Win]
    else
      if <<(time) = 0> or <(lives) = 0>> then
        set [mode] to [lost]
        start sound [Lose]
      end
    end
  end
end`) },
  sprites: [
    Bed('Left Patient', -146, 5), Bed('Right Patient', 182, 10),
    Heart(1), Heart(2), Heart(3),
    { name: 'Doctor', from: 'Pixel', costumes: ['pixel-idle', 'pixel-run1', 'pixel-run2', 'pixel-run3', 'pixel-run4', 'pixel-cheer', 'pixel-hurt'], x: 0, y: -100, size: 95, rot: 'left-right', ...both(`
when green flag clicked
go to x: 0 y: -100
set rotation style [left-right]
forever
  if <(mode) = [play]> then
    if <<key [right arrow] pressed?> and <(x position) < {{205||320}}>> then
      point in direction 90
      change x by 7
    end
    if <<key [left arrow] pressed?> and <(x position) > -205>> then
      point in direction -90
      change x by -7
    end
  end
end

when green flag clicked
forever
  if <(mode) = [won]> then
    switch costume to [pixel-cheer]
  else
    if <(mode) = [lost]> then
      switch costume to [pixel-hurt]
    else
      if <<key [right arrow] pressed?> or <key [left arrow] pressed?>> then
        next costume
        if <(costume number) > 5> then
          switch costume to [pixel-run1]
        end
        wait 0.07 seconds
      else
        switch costume to [pixel-idle]
      end
    end
  end
end`) },
    thing('Pill', -90, 130, 'wait 0.2 seconds', -4, '', `    if <touching [Doctor] ?> then
      change [score] by 1
      start sound [Coin]
{{      go to x: (pick random -200 to 200) y: 190
||}}    end
`, 'go to x: {{(pick random -200 to 200)||(spot)}} y: 190', '{{||set [spot] to (pick random -200 to 200)\n}}'),
    thing('Golden Heart', 130, 60, 'wait (pick random 2 to 4) seconds', -5, '', `    if <touching [Doctor] ?> then
      change [score] by 3
      start sound [Collect]
      go to x: (pick random -200 to 200) y: 400
    end
`, 'go to x: (pick random -200 to 200) y: 190'),
    thing('Germ', 40, 100, 'wait 0.1 seconds', -4.5, `
when green flag clicked
{{forever
  wait until <<(mode) = [play]> and <touching [Doctor] ?>>
  change [lives] by -1
  start sound [Crunch]
  go to x: (pick random -200 to 200) y: 190
end||wait until <<(mode) = [play]> and <touching [Doctor] ?>>
change [lives] by -1
start sound [Crunch]
go to x: (pick random -200 to 200) y: 190}}

when green flag clicked
forever
  next costume
  wait 0.2 seconds
end
`, '', 'go to x: (pick random -200 to 200) y: 190'),
    { name: 'Patient File', from: 'File', x: 0, y: 44, code: `
when green flag clicked
switch costume to [patient 1]
forever
  if <(mode) = [play]> then
    hide
  else
    go to [front] layer
    show
  end
end

when this sprite clicked
next costume` },
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: -158, size: 88, code: `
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
    { title: 'Patient 1', do: 'The doctor walks out on the right. On the left it works. Compare the two ifs of the walk. Which number is odd? The room ends at 240, and Pixel needs some space.' },
    { title: 'Patient 2', do: 'Play twice. The points of the first game are still there. Find the script that starts a new game. What does it set back, and what did somebody forget?' },
    { title: 'Patient 3', do: 'Catch one pill and watch the score. The pill falls on and still touches the doctor, tick after tick. What does the golden heart do that the pill does not?' },
    { title: 'Patient 4', do: 'Let two germs hit you. The second one does nothing. The script waits, hurts, and then it is at its end. Something must keep it going.' },
    { title: 'Patient 5', do: 'Every pill falls at the same x. Look at the block that sends it up again. A variable is chosen once. A pick random inside the block is chosen each time.' },
    { title: 'Patient 6', do: 'Write down what the clock shows: 40, 37, 34 ... 1, -2. Now look at the end: time = 0. Two things have to fit together here.' },
    { title: 'Patient 7', do: 'Lose one life. Heart 3 should be empty now. Compare the three heart scripts. Say each if as a sentence: heart 3 is full if lives is more than ...' },
    { title: 'Patient 8', do: 'With 15 points nothing happens. Read the sign > as a word: more than. Is 15 more than 15?' },
    { title: 'Last check', do: 'Play three games in a row. Win one, lose one with germs, lose one by the clock. If all is well, your hospital can open.' },
  ],
  hints: ['Do not read all scripts. Ask first which sprite shows the symptom.', 'Heal one patient, test, then take the next one.', 'Two scripts look alike, but only one works? Compare them block by block.', 'For patient 3 you need one block more, right after the sound.', 'For patient 4 put a forever around the whole script, not only around the wait.'],
  extra: ['Write a file for a ninth bug, build it in and give the game to a friend.', 'Add a shield pill: for five seconds germs cannot hurt.', 'Let a night shift begin after 15 points: darker and faster.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Patient 1: the doctor stays in the room', test: [...begin, ...far('Golden Heart'), ['key', 'right arrow', 2], ['is', 's("Doctor").x < 222 && s("Doctor").x > 150', 'The doctor should stop at the right wall.'], ['set', 'lives', 3], ['key', 'left arrow', 2.6], ['is', 's("Doctor").x > -222 && s("Doctor").x < -120', 'The left wall must still work.']] },
    { medal: 'bronze', step: 2, text: 'Patient 2: a new game starts with 0 points', test: [...begin, ['set', 'score', 9], ['set', 'lives', 0], ['until', 'v("mode") === "lost"', 2, 'No lives should end the game.'], ['key', 'space', 0.1], ['wait', 0.1], ['is', 'v("mode") === "play" && v("score") < 4', 'The new game should start with 0 points.']] },
    { medal: 'silver', step: 3, text: 'Patient 3: one pill is one point', test: [...begin, ['key', 'left arrow', 0.9], ...far('Golden Heart', 'Germ'), ['set', 'score', 0], ['bot', '(window.px = s("Doctor").x, [])', 0.1], ...far('Golden Heart', 'Germ'), ['put', 'Pill', -170, -90], ['wait', 0.25], ['is', 's("Doctor").x < -100 && v("score") === 1', 'A pill on the doctor should give exactly 1 point.']] },
    { medal: 'silver', step: 4, text: 'Patient 4: every germ hurts', test: [...begin, ...[2, 1].flatMap((n) => [['set', 'time', 30], ['set', 'score', 0], ['put', 'Pill', 220, 150], ['put', 'Golden Heart', 220, 150], ['put', 'Germ', 0, -90], ['wait', 0.2], ['is', `v("lives") === ${n}`, `After ${3 - n} hits there should be ${n} lives.`]])] },
    { medal: 'silver', step: 5, text: 'Patient 5: pills fall at many places', test: [...begin, ['bot', '(window.set = new Set(), [])', 0.1], ...[1, 2, 3, 4].flatMap(() => [['set', 'time', 30], ['set', 'lives', 3], ['set', 'score', 0], ['put', 'Pill', 230, -164], ['wait', 0.5], ['bot', '(window.set.add(s("Pill").x), [])', 0.1]]), ['is', 'window.set.size > 2', 'Four pills should fall at different places.']] },
    { medal: 'gold', step: 6, text: 'Patient 6: the clock counts seconds and ends at 0', test: [...begin, ['set', 'time', 20], ['wait', 3], ['is', 'v("time") === 17 || v("time") === 16 || v("time") === 18', 'Three seconds should take about 3 from the time.'], ['set', 'lives', 3], ['set', 'score', 0], ['set', 'time', 2], ['wait', 2.6], ['is', 'v("time") === 0 && v("mode") === "lost"', 'At 0 the clock should stop and the game should end.']] },
    { medal: 'gold', step: 7, text: 'Patient 7: hearts show the true lives', test: [['wait', 0.3], ...[2, 1, 3, 0].flatMap((n) => [['set', 'lives', n], ['wait', 0.2], ['is', `[1, 2, 3].every((h) => s("Heart " + h).costume === (h <= ${n} ? "full" : "empty"))`, `With ${n} lives there should be ${n} full hearts.`]])] },
    { medal: 'gold', step: 8, text: 'Patient 8: 15 points win, 14 do not', test: [...begin, ['set', 'time', 30], ['put', 'Pill', 225, 160], ['put', 'Golden Heart', 225, 160], ['put', 'Germ', 225, 160], ['set', 'score', 14], ['wait', 0.3], ['is', 'v("mode") === "play"', '14 points are not enough.'], ['set', 'score', 15], ['wait', 0.3], ['is', 'v("mode") === "won"', '15 points should win.']] },
  ],
  play: [['wait', 0.3], ['is', 's("Patient File").visible', 'file'], ['click', 'Patient File'], ['wait', 0.2], ['shot'], ['key', 'space', 0.1], ['wait', 0.2], ['bot', `(() => { const d = s('Doctor'), g = s('Germ'), t = ['Pill', 'Golden Heart'].map(s).filter((q) => q.y < 190).sort((a, b) => a.y - b.y)[0]; let to = t ? t.x : 0; if (g.y < 40 && Math.abs(g.x - d.x) < 75) to = g.x + (g.x > d.x ? -1 : 1) * 90 * (Math.abs(g.x) > 130 && g.x * (g.x - d.x) < 0 ? -1 : 1); return Math.abs(to - d.x) < 8 ? [] : to > d.x ? ['right arrow'] : ['left arrow'] })()`, 3.2], ['shot'], ['bot', `(() => { const d = s('Doctor'), g = s('Germ'), t = ['Pill', 'Golden Heart'].map(s).filter((q) => q.y < 190).sort((a, b) => a.y - b.y)[0]; let to = t ? t.x : 0; if (g.y < 40 && Math.abs(g.x - d.x) < 75) to = g.x + (g.x > d.x ? -1 : 1) * 90; return Math.abs(to - d.x) < 8 ? [] : to > d.x ? ['right arrow'] : ['left arrow'] })()`, 40, 'v("mode") !== "play"'], ['is', 'v("mode") === "won"', 'the robot wins'], ['wait', 0.2], ['shot'], ['key', 'space', 0.1], ['wait', 0.3], ['is', 'v("mode") === "play" && v("score") < 4', 'plays again']],
}
