import { C, lite, pic } from '../../art/draw.mjs'
import { card } from './kit6.mjs'
const rink = pic(480, 360, (p) => {
  p.rect(0, 0, 480, 360, 0, ['#1A1147', '#0E0930']).rect(9, 9, 462, 342, 36, ['#1F2C74', '#141B52'], '#8B72FF', 6)
  p.path('M46 12H434A34 34 0 0 1 468 46V314A34 34 0 0 1 434 348H46A34 34 0 0 1 12 314V46A34 34 0 0 1 46 12Z', null, 'rgba(255,255,255,0.25)', 1.5)
  for (let i = 0; i < 9; i++) p.line(40 + i * 60, 14, 10 + i * 52, 346, 'rgba(255,255,255,0.035)', 12)
  for (const [w, o] of [[12, 0.18], [5, 1]]) p.line(240, 14, 240, 346, `rgba(255,106,198,${o})`, w).circ(240, 180, 54, undefined, `rgba(56,189,248,${o})`, w).path('M12 112Q92 180 12 248', null, `rgba(255,106,198,${o})`, w).path('M468 112Q388 180 468 248', null, `rgba(56,189,248,${o})`, w)
  p.circ(240, 180, 7, C.sky).rect(0, 118, 14, 124, 0, '#07041C').rect(466, 118, 14, 124, 0, '#07041C')
  for (const y of [118, 242]) p.circ(12, y, 6, C.pink, C.ink, 2).circ(468, y, 6, C.sky, C.ink, 2)
})
const digit = (c) => Object.fromEntries([0, 1, 2, 3, 4, 5].map((n) => [`${n}`, pic(50, 56, (p) => p.text(`${n}`, 25, 44, 48, c))]))
const push = (name, x) => `    if <(distance to [${name}]) < 47> then
      set [away x] to (((x position) - ([x position] of [${name}])) / 47)
      set [away y] to (((y position) - ([y position] of [${name}])) / 47)
      set [speed x] to ((away x) * (6 + (${x})))
      set [speed y] to ((away y) * (6 + (${x})))
      change x by ((away x) * 8)
      change y by ((away y) * 8)
      start sound [Tap Snare]
    end`
const goal = (test, mine, x) => `    if <(x position) ${test}> then
      change [${mine}] by 1
      set [mode] to [goal]
      start sound [Goal Cheer]
      repeat 8
        change x by ${x > 0 ? -3 : 3}
        change [ghost] effect by 12
      end
      wait 0.5 seconds
      go to x: ${x} y: 0
      clear graphic effects
      set [speed x] to 0
      set [speed y] to 0
      set [stuck] to 0
      if <(${mine}) = 5> then
        set [mode] to [${mine === 'my goals' ? 'won' : 'lost'}]
      else
        set [mode] to [play]
      end
    end`
const start = (n = 1) => [['mouse', -160, 0], ['wait', 0.3], ['key', `${n}`, 0.1], ['wait', 0.3]]
const bot = `(() => { const k = s('Puck'), p = s('My Paddle'); if (v('mode') !== 'play') return { mouse: [-170, 0, false] }; if (k.x < -5 && k.x > p.x + 4) return { mouse: [k.x + 6, k.y + (k.y > 0 ? 3 : -3), false] }; if (k.x <= p.x + 4 && k.x < -20) return { mouse: [-210, k.y > 0 ? k.y - 50 : k.y + 50, false] }; return { mouse: [-178, Math.max(-50, Math.min(50, k.y * 0.6)), false] } })()`
export default {
  id: 'L1S37', title: 'Air Hockey', idea: 'A puck has two speeds: one for left and right, one for up and down. A wall turns only one of them round. A paddle pushes both away from its middle.',
  story: 'The ice glows, the puck hums. Your rival is a robot that knows when to wait and when to strike. The first with five goals takes the cup.', how: 'Move your pink paddle with the mouse. Keys 1, 2 and 3 start a game: easy, medium, hard.',
  power: [],
  art: { Disc: { costumes: { puck: pic(56, 56, (p) => p.circ(28, 28, 27, ['rgba(255,214,74,0.6)', 'rgba(255,214,74,0)', 'glow']).circ(28, 30, 16.5, '#B45A00', C.ink, 2.4).circ(28, 27, 16.5, ['#FFE98A', '#FFA51F'], C.ink, 2.4).circ(28, 27, 8, undefined, 'rgba(255,255,255,0.75)', 2.6)) } }, Digit: { costumes: digit('rgba(255,150,215,0.85)') }, 'Blue Digit': { costumes: digit('rgba(130,215,255,0.85)') }, Sign: { costumes: { ready: card(320, 120, (p) => p.text('Air Hockey', 160, 46, 34, '#FFFFFF').text('1 easy', 66, 86, 17, C.mint).text('2 medium', 160, 86, 17, C.gold).text('3 hard', 256, 86, 17, '#FF8FA6')), won: card(320, 120, (p) => p.text('The cup is yours!', 160, 46, 28, '#9BF0C8').text('Again? 1  2  3', 160, 86, 17, '#FFE27A')), lost: card(320, 120, (p) => p.text('The robot wins!', 160, 46, 28, '#9BDCFF').text('Again? 1  2  3', 160, 86, 17, '#FFE27A')) } }, Goal: { costumes: { goal: pic(240, 80, (p) => p.text('GOAL!', 120, 60, 62, C.gold, { stroke: C.ink, sw: 3 })) } } },
  scenes: { 'Neon Ice': rink }, backdrops: ['Neon Ice'],
  vars: { mode: 'ready', 'my goals': 0, 'robot goals': 0, 'speed x': 0, 'speed y': 0, 'away x': 0, 'away y': 0, 'my push': 0, 'top speed': 3, plan: 'defend', stuck: 0, 'goal x': 185, 'goal y': 0, way: 0 },
  stage: { sounds: ['Win', 'Lose'], code: `
when green flag clicked
set [mode] to [ready]
set [my goals] to 0
set [robot goals] to 0
forever
  wait until <<(mode) = [won]> or <(mode) = [lost]>>
  if <(mode) = [won]> then
    start sound [Win]
  else
    start sound [Lose]
  end
  wait until <(mode) = [play]>
end
${[[1, 2.5], [2, 4.5], [3, 7]].map(([k, n]) => `
when [${k}] key pressed
if <not <<(mode) = [play]> or <(mode) = [goal]>>> then
  set [top speed] to ${n}
  set [my goals] to 0
  set [robot goals] to 0
  set [mode] to [play]
end`).join('\n')}` },
  sprites: [
    { name: 'My Score', from: 'Digit', x: -48, y: 132, code: `
when green flag clicked
forever
  switch costume to ((my goals) + 1)
end` },
    { name: 'Robot Score', from: 'Blue Digit', x: 48, y: 132, code: `
when green flag clicked
forever
  switch costume to ((robot goals) + 1)
end` },
    { name: 'My Paddle', from: 'Puck', costume: 'paddle-pink', x: -170, y: 0, code: `
when green flag clicked
go to x: -170 y: 0
forever
  set [my push] to (distance to [mouse-pointer])
  if <(my push) > 12> then
    set [my push] to 12
  end
  if <(my push) > 2> then
    point towards [mouse-pointer]
    move (my push) steps
    point in direction 90
  end
  if <(x position) > -32> then
    set x to -32
  end
  if <(x position) < -198> then
    set x to -198
  end
  if <(y position) > 138> then
    set y to 138
  end
  if <(y position) < -138> then
    set y to -138
  end
end` },
    { name: 'Robot Paddle', from: 'Puck', costume: 'paddle-blue', x: 170, y: 0, code: `
when green flag clicked
go to x: 170 y: 0
forever
  if <([x position] of [Puck]) < 0> then
    set [plan] to [defend]
    set [goal x] to 185
    set [goal y] to (([y position] of [Puck]) * 0.35)
  else
    if <([x position] of [Puck]) > (x position)> then
      set [plan] to [get back]
      set [goal x] to 198
      set [goal y] to 0
    else
      set [plan] to [attack]
      set [goal x] to ([x position] of [Puck])
      set [goal y] to ([y position] of [Puck])
    end
  end
  if <(goal x) < 32> then
    set [goal x] to 32
  end
  set [way] to ([sqrt] of ((((goal x) - (x position)) * ((goal x) - (x position))) + (((goal y) - (y position)) * ((goal y) - (y position)))))
  if <<(way) > (top speed)> and <(mode) = [play]>> then
    change x by ((((goal x) - (x position)) / (way)) * (top speed))
    change y by ((((goal y) - (y position)) / (way)) * (top speed))
  end
end` },
    { name: 'Puck', from: 'Disc', x: -60, y: 0, sounds: ['Tap Snare', 'Pop', 'Goal Cheer'], code: `
when green flag clicked
go to x: -60 y: 0
clear graphic effects
set [speed x] to 0
set [speed y] to 0
set [stuck] to 0
forever
  if <(mode) = [play]> then
    change x by (speed x)
    change y by (speed y)
    set [speed x] to ((speed x) * 0.993)
    set [speed y] to ((speed y) * 0.993)
    if <(y position) > 150> then
      set y to 150
      set [speed y] to (0 - ([abs] of (speed y)))
      start sound [Pop]
    end
    if <(y position) < -150> then
      set y to -150
      set [speed y] to ([abs] of (speed y))
      start sound [Pop]
    end
    if <([abs] of (y position)) > 46> then
      if <(x position) > 210> then
        set x to 210
        set [speed x] to (0 - ([abs] of (speed x)))
        start sound [Pop]
      end
      if <(x position) < -210> then
        set x to -210
        set [speed x] to ([abs] of (speed x))
        start sound [Pop]
      end
    end
${push('My Paddle', 'my push')}
${push('Robot Paddle', 'top speed')}
${goal('> 222', 'my goals', 60)}
${goal('< -222', 'robot goals', -60)}
    if <(([abs] of (speed x)) + ([abs] of (speed y))) < 0.8> then
      change [stuck] by 1
    else
      set [stuck] to 0
    end
    if <(stuck) > 90> then
      set [stuck] to 0
      set [speed x] to ((0 - (x position)) / 25)
      set [speed y] to ((0 - (y position)) / 25)
      change [speed x] by (pick random -3 to 3)
    end
  end
end` },
    { name: 'Goal', from: 'Goal', x: 0, y: 0, visible: false, code: `
when green flag clicked
hide
forever
  wait until <(mode) = [goal]>
  set size to 40 %
  go to [front] layer
  show
  repeat 8
    change size by 9
  end
  wait until <not <(mode) = [goal]>>
  hide
end` },
    { name: 'Sign', from: 'Sign', costume: 'ready', x: 0, y: 0, code: `
when green flag clicked
forever
  if <<(mode) = [play]> or <(mode) = [goal]>> then
    hide
  else
    switch costume to (mode)
    go to [front] layer
    show
  end
end` },
  ],
  steps: [
    { title: 'Two speeds', do: 'The puck changes x by speed x and y by speed y, again and again. Multiply both by 0.993 each time: ice is smooth, but not endless.' },
    { title: 'A wall turns one speed', do: 'Top wall: put the puck back to 150 and make speed y negative. Speed x stays as it is. That is a real bounce. Build the bottom wall alike.', code: 'if <(y position) > 150> then\n  set y to 150\n  set [speed y] to (0 - ([abs] of (speed y)))\nend' },
    { title: 'Walls with a hole', do: 'Left and right wall bounce only if the puck is more than 46 away from the middle. In between there is the goal.' },
    { title: 'Your paddle', do: 'It goes to the mouse, but at most 12 steps at once. The real step is my push: a fast hand hits harder. Keep the paddle in your half.' },
    { title: 'The hit', do: 'Is the puck closer than 47? Take the way from the middle of the paddle to the puck. Both speeds point along this way.', code: 'set [away x] to (((x position) - ([x position] of [My Paddle])) / 47)\nset [speed x] to ((away x) * (6 + (my push)))' },
    { title: 'Goals', do: 'Behind the line the puck fades, somebody gets a point, and the puck starts again on the side of the one who lost it. Five goals win.' },
    { title: 'A robot with a plan', do: 'Puck in your half: defend, wait near the goal. Puck in its half: attack. Puck behind the paddle: get back fast. Each plan only sets goal x and goal y.' },
    { title: 'Fair speed', do: 'The robot may move only top speed at once. Way is the distance to the goal. Way left divided by way gives the direction.' },
    { title: 'Three rivals', do: 'Keys 1, 2, 3 set top speed to 2.5, 4.5 or 7. The robot thinks the same, but its hands are faster.' },
    { title: 'A puck that sleeps', do: 'Both speeds almost 0? Count in stuck. After 90 ticks the ice gives the puck a small push to the middle.' },
  ],
  hints: ['The puck trembles at the wall? Put it back to 150 first, then turn the speed. Use abs, not times -1.', 'The puck sticks to a paddle? Push it 8 steps away in the same moment as the hit.', 'The robot shoots into its own goal? It hit the puck from the wrong side. It needs the plan get back.', 'Your paddle shakes? Do not move if the mouse is closer than 2.', 'Test the walls alone: set both speeds by hand and watch.'],
  extra: ['Second player: let the W and S keys and more move the blue paddle.', 'Let a second puck come into the game at 3 to 3.', 'Add a slow motion for the moment before a goal.'],
  goals: [
    { medal: 'bronze', step: 2, text: 'The puck bounces off the walls like a real one', test: [...start(), ['mouse', -200, -130], ['put', 'Puck', -60, 60], ['set', 'speed x', 2], ['set', 'speed y', 9], ['until', 'v("speed y") < 0', 2, 'At the top wall speed y should turn round.'], ['is', 'v("speed y") < -6 && v("speed x") > 1.4 && s("Puck").y < 156', 'Only speed y turns, and the puck stays on the ice.'], ['put', 'Puck', 60, 120], ['set', 'speed x', -8], ['set', 'speed y', 0], ['until', 'v("speed x") > 5', 3, 'The left wall should turn speed x round.']] },
    { medal: 'bronze', step: 4, text: 'Your paddle follows the mouse but stays in its half', test: [...start(), ['mouse', -120, 90], ['wait', 1], ['is', 'Math.hypot(s("My Paddle").x + 120, s("My Paddle").y - 90) < 8', 'The paddle should come to the mouse.'], ['mouse', 200, 0], ['wait', 1.5], ['is', 's("My Paddle").x < -20 && s("My Paddle").x > -60', 'It should stop at the middle line.']] },
    { medal: 'silver', step: 5, text: 'A hit sends the puck away from the paddle', test: [...start(), ['mouse', -190, 100], ['wait', 1], ['put', 'Puck', -120, 100], ['mouse', -100, 100], ['until', 'v("speed x") > 4 && Math.abs(v("speed y")) < 4', 3, 'Hit from the left, the puck should fly to the right.']] },
    { medal: 'silver', step: 6, text: 'Goals count for the right side', test: [...start(), ['mouse', -150, 130], ['put', 'Puck', -150, 0], ['set', 'speed x', -9], ['set', 'speed y', 0], ['until', 'v("robot goals") == 1 && v("mode") === "play"', 4, 'A puck in the left goal is a point for the robot.'], ['is', 'v("my goals") == 0 && s("Puck").x < 0 && s("Puck").x > -200', 'The puck should start again on your side.'], ['put', 'Robot Paddle', 100, 130], ['put', 'Puck', 190, 0], ['set', 'speed x', 12], ['set', 'speed y', 0], ['until', 'v("my goals") == 1', 3, 'A puck in the right goal is your point.']] },
    { medal: 'silver', step: 7, text: 'The robot defends, and it attacks', test: [...start(2), ['mouse', -190, -130], ['put', 'Puck', -100, 110], ['set', 'speed x', 0], ['set', 'speed y', 0], ['wait', 1.2], ['is', 's("Robot Paddle").x > 165 && s("Robot Paddle").y > 15', 'With the puck in your half it should wait near its goal, a bit up.'], ['put', 'Puck', 90, -80], ['until', 'v("speed x") < -3', 4, 'With the puck in its half it should hit it to you.']] },
    { medal: 'gold', step: 9, text: 'Three levels: the robot has a speed limit', test: [['mouse', -190, 130], ['wait', 0.3], ...[1, 3].flatMap((k) => [['set', 'mode', 'ready'], ['key', `${k}`, 0.1], ['wait', 0.1], ['put', 'Robot Paddle', 190, 120], ['put', 'Puck', -60, -100], ['set', 'speed x', 0], ['set', 'speed y', 0], ['bot', `(() => { const p = s('Robot Paddle'), o = window.o; if (o && o.k === ${k}) o.m = Math.max(o.m, Math.hypot(p.x - o.x, p.y - o.y)); window.o = { k: ${k}, m: o && o.k === ${k} ? o.m : 0, x: p.x, y: p.y }; return { mouse: [-190, 130, false] } })()`, 1], ['bot', `(window.lim = { ...window.lim, [${k}]: window.o.m }, { mouse: [-190, 130, false] })`, 0.05]]), ['is', 'window.lim[1] > 0.5 && window.lim[1] < 5 && window.lim[3] > window.lim[1] + 2 && window.lim[3] < 14', 'On level 3 the robot should be clearly faster than on level 1, but never jump.']] },
    { medal: 'gold', step: 10, text: 'A sleeping puck wakes up again', test: [...start(), ['mouse', -190, -130], ['put', 'Puck', -15, 149], ['set', 'speed x', 0], ['set', 'speed y', 0], ['until', 's("Puck").y < 120', 7, 'After some seconds without moving the puck should get a push.']] },
    { medal: 'gold', step: 9, text: 'Five goals end a game that can be won', test: [...start(), ['set', 'my goals', 3], ['set', 'robot goals', 3], ['bot', bot, 110, 'v("mode") === "won" || v("mode") === "lost"'], ['is', '(v("mode") === "won" && v("my goals") == 5) || (v("mode") === "lost" && v("robot goals") == 5)', 'The game should end with five goals.'], ['wait', 0.2], ['is', 's("Sign").visible', 'The sign should show who won.'], ['key', '1', 0.1], ['wait', 0.3], ['is', 'v("mode") === "play" && v("my goals") == 0 && v("robot goals") == 0', 'A new game starts at 0 to 0.']] },
  ],
  play: [...start(2), ['bot', bot, 9], ['until', 'v("mode") === "play"', 3, 'plays'], ['set', 'my goals', 2], ['set', 'robot goals', 1], ['put', 'Puck', 60, 70], ['set', 'speed x', 2], ['set', 'speed y', 3], ['wait', 0.1], ['shot'], ['put', 'Robot Paddle', 120, 120], ['put', 'Puck', 180, 10], ['set', 'speed x', 12], ['set', 'speed y', 0], ['until', 'v("mode") === "goal"', 2, 'goal'], ['wait', 0.4], ['shot'], ['flag'], ...start(1), ['bot', bot, 150, 'v("mode") === "won" || v("mode") === "lost"'], ['is', 'v("mode") === "won"', 'the robot player wins on easy'], ['wait', 0.2], ['shot']],
}
void lite
