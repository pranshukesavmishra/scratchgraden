import { pic, star } from '../../art/draw.mjs'
import { more } from '../../art/scenes.mjs'
import { put } from './kit.mjs'
const H = more['Hill Layer'].costumes, G = more['Ground Strip'].costumes, T = more.Scenery.costumes
// each layer picture is 960 wide and shows the same 480 steps two times
const twice = (h, one) => pic(960, h, (p) => { for (const x of [0, 480]) one(p, x) })
const far = twice(230, (p, x) => { put(p, T.cloud, x + 90, 30, 1.1); put(p, T.cloud, x + 330, 56, 0.8); put(p, H.far, x + 240, 150) })
const middle = twice(170, (p, x) => { put(p, H.middle, x + 240, 90); for (const [q, n, k] of [[60, 'pine', 0.8], [170, 'tree', 0.8], [290, 'house', 0.75], [410, 'pine', 1]]) put(p, T[n], x + q, 118, k) })
const near = twice(100, (p, x) => { put(p, G.grass, x + 240, 70); put(p, T.bush, x + 70, 30, 0.8); put(p, T.sign, x + 200, 26, 0.7); put(p, T.bush, x + 380, 30, 1) })
const layer = (name, y, steps, times) => ({ name, from: name, x: 0, y, code: `
when green flag clicked
forever
  go to x: 240 y: ${y}
  repeat ${times}
    change x by ${-steps}
  end
end` })
const jump = [['key', 'space', 0.05]]
const runner = (secs, stop, on = '["space"]') => ['bot', `(() => { const p = s('Pixel'), c = s('Crate'); const d = c.x - p.x; return p.y < -70 && c.visible && d > 40 && d < 95 ? ${on} : [] })()`, secs, stop]
export default {
  id: 'L1S8', title: 'Endless Run', idea: 'Pixel stays in the middle. The world runs, and near things run faster than far ones.',
  story: 'Pixel has a dream: to run once around the whole world. Crates lie in the way, coins hang in the air, and little Chip runs just ahead.', how: 'Space jumps. Jump over the crates and catch the coins.',
  power: [['forever', 'goes on until you press stop'], ['if <touching [Crate] ?> then', 'only when the two meet'], ['show / hide', 'a coin is there or taken']],
  backdrops: ['Soft Day', 'Soft Sunset', 'Soft Night'],
  art: { Coin: { costumes: { coin: pic(38, 38, (p) => p.circ(19, 19, 16.5, ['#FFE680', '#F59E0B'], '#7A3E0E', 2.6).circ(19, 19, 11, null, '#C97A12', 2).poly(star(19, 19, 8), '#FFF6D0')) } }, Hills: { costumes: { far } }, Village: { costumes: { middle } }, Path: { costumes: { near } } },
  stage: { code: `
when green flag clicked
switch backdrop to [Soft Day]
forever
  wait 12 seconds
  next backdrop
end` },
  sprites: [
    layer('Hills', 0, 1, 480), layer('Village', -45, 2, 240), layer('Path', -130, 6, 80),
    { name: 'Chip', from: 'Chip', x: 160, y: -86, size: 85, code: `
when green flag clicked
forever
  next costume
  wait 0.15 seconds
end

when green flag clicked
forever
  go to x: 235 y: -86
  show
  repeat 155
    change x by -3
  end
  hide
  wait 4 seconds
end` },
    { name: 'Crate', from: 'Tile', costume: 'crate', x: 60, y: -101, size: 90, code: `
when green flag clicked
forever
  hide
  wait 1.4 seconds
  go to x: 240 y: -101
  show
  repeat 80
    change x by -6
  end
end` },
    { name: 'Coin', from: 'Coin', x: -100, y: 40, size: 90, sounds: ['Coin'], code: `
when green flag clicked
forever
  hide
  wait 2 seconds
  go to x: 240 y: 35
  show
  repeat 80
    change x by -6
    if <touching [Pixel] ?> then
      start sound [Coin]
      hide
    end
  end
end` },
    { name: 'Pixel', from: 'Pixel', costumes: ['pixel-run1', 'pixel-run2', 'pixel-run3', 'pixel-run4', 'pixel-jump', 'pixel-fall', 'pixel-hurt'], costume: 'pixel-run1', x: -100, y: -79, size: 90, sounds: ['Jump', 'Boing', 'Tap Snare'], code: `
when green flag clicked
go to x: -100 y: -79
forever
  if <(y position) < -78> then
    switch costume to [pixel-run1]
    wait 0.06 seconds
    repeat 3
      if <(y position) < -78> then
        next costume
        start sound [Tap Snare]
        wait 0.06 seconds
      end
    end
  end
end

when [space] key pressed
if <(y position) < -78> then
  start sound [Jump]
  switch costume to [pixel-jump]
  repeat 9
    change y by 12
  end
  repeat 5
    change y by 4
  end
  switch costume to [pixel-fall]
  repeat 5
    change y by -4
  end
  repeat 9
    change y by -12
  end
end

when green flag clicked
forever
  if <touching [Crate] ?> then
    start sound [Boing]
    repeat 6
      switch costume to [pixel-hurt]
      turn right 60 degrees
    end
    wait 0.5 seconds
  end
end` },
  ],
  steps: [
    { title: 'Four pictures make a run', do: 'Take pixel-run1, then three times the next costume, with 0.06 seconds between them. Put it into forever. More wait would look tired.' },
    { title: 'The path runs', do: 'The picture is 960 wide and shows the same 480 steps twice. Start at x 240 and move 80 times by -6. Then jump back. Nobody can see it!', code: 'go to x: 240 y: -130\nrepeat 80\n  change x by -6\nend' },
    { title: 'Three speeds', do: 'The village moves by -2, the hills only by -1. Steps times repeats must always be 480. So it looks deep.' },
    { title: 'The jump', do: 'Fast up, slowly up, slowly down, fast down. The steps up and down must be the same, or Pixel sinks into the ground.', code: 'repeat 9\n  change y by 12\nend\nrepeat 5\n  change y by 4\nend' },
    { title: 'Run only on the ground', do: 'Two scripts change the costume. So the run asks first: is y less than -78? Only then the legs move.' },
    { title: 'Crates and coins', do: 'Both move with the speed of the path, 6 steps. A coin that touches Pixel rings and hides. A crate makes Pixel tumble.' },
    { title: 'Chip is slower', do: 'The bird runs too, but slower than Pixel. So on the screen it moves back slowly, only 3 steps each time.' },
    { title: 'Evening comes', do: 'The stage waits 12 seconds and takes the next backdrop, for ever: day, sunset, night.' },
  ],
  hints: ['A gap in the hills? Check: steps times repeats is 480.', 'Pixel turns in the air? 6 times 60 degrees is a full circle, so it lands on its feet.', 'A crate seems to slide? It must move exactly as fast as the path.', 'Press space when the crate is about one Pixel away.'],
  extra: ['Add a second crate with another waiting time.', 'Let everything run faster at night.', 'Add a bird that flies by at the speed of the hills.'],
  goals: [
    { medal: 'bronze', step: 1, text: 'Pixel runs with four pictures', test: [['is', '(window.c = new Set(), true)', 'Pixel should be there.'], ['bot', '(window.c.add(s("Pixel").costume), [])', 1], ['is', '["pixel-run1", "pixel-run2", "pixel-run3", "pixel-run4"].every((q) => window.c.has(q))', 'All four run costumes should show.'], ['is', 's("Path").x < 200', 'And the world should move.']] },
    { medal: 'silver', step: 3, text: 'Three layers, three speeds, no gap', test: [['wait', 0.2], ['is', '(window.a = ["Hills", "Village", "Path"].map((n) => s(n).x), true)', 'Hills, Village and Path should be there.'], ['wait', 0.5], ['is', '(() => { const d = ["Hills", "Village", "Path"].map((n, i) => window.a[i] - s(n).x); return d[0] > 3 && d[1] > d[0] * 1.5 && d[2] > d[1] * 2 })()', 'The path should be fastest and the hills slowest.'], ['is', '(window.lo = 0, window.hi = 0, true)', 'The path should be there.'], ['bot', '((window.lo = Math.min(window.lo, s("Path").x)), (window.hi = Math.max(window.hi, s("Path").x)), [])', 6], ['is', 'window.hi - window.lo > 465 && window.hi - window.lo <= 482', 'The path should go 480 steps and then jump back.']] },
    { medal: 'silver', step: 4, text: 'Space makes a jump that ends on the ground', test: [['wait', 0.3], ...jump, ['wait', 0.4], ['is', 's("Pixel").y > 20', 'After space Pixel should be high in the air.'], ['is', '["pixel-jump", "pixel-fall"].includes(s("Pixel").costume)', 'In the air it should show the jump picture.'], ...jump, ['wait', 0.9], ['is', 'Math.abs(s("Pixel").y + 79) < 1', 'It should land at y -79 again, also if space is pressed in the air.']] },
    { medal: 'gold', step: 6, text: 'A good runner jumps over five crates', test: [['is', '(window.hurt = 0, window.n = 0, window.was = 0, true)', 'Go!'], ['bot', `(() => { const p = s('Pixel'), c = s('Crate'); if (p.costume === 'pixel-hurt') window.hurt = 1; const past = c.visible && c.x < -160 ? 1 : 0; if (past && !window.was) window.n++; window.was = past; const d = c.x - p.x; return p.y < -70 && c.visible && d > 40 && d < 95 ? ['space'] : [] })()`, 40, 'window.n >= 5'], ['is', 'window.n >= 5', 'Five crates should come by.'], ['is', '!window.hurt', 'With a good jump Pixel should not touch a crate.']] },
    { medal: 'silver', step: 6, text: 'Coins ring, crates hurt', test: [['until', 's("Pixel").costume === "pixel-hurt"', 8, 'Without a jump Pixel should tumble over the crate.'], ['bot', '(() => { const p = s("Pixel"), c = s("Coin"), d = c.x - p.x; return p.y < -70 && c.visible && d > 20 && d < 90 ? ["space"] : [] })()', 25, 'played().some((q) => /coin/i.test(q))'], ['is', 'played().some((q) => /coin/i.test(q))', 'Jumping into a coin should ring.']] },
  ],
  play: [runner(4.6, 's("Coin").visible && s("Coin").x < 60 && s("Coin").x > -40 && s("Pixel").y > 0'), ['shot'], ['until', 's("Pixel").costume === "pixel-hurt"', 12, 'hurt'], ['wait', 0.1], ['shot'], runner(9), ['shot'], ['until', 'backdrop() === "Soft Night"', 20, 'night'], runner(3, 's("Pixel").y > 0'), ['shot'], ['flag'], ['wait', 0.5], ['is', 'backdrop() === "Soft Day" && Math.abs(s("Pixel").y + 79) < 1 && s("Pixel").dir === 90', 'flag']],
}
