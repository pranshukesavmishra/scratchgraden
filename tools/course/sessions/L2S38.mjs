// marks() counts the pixels that differ from the clean stage at the start of the test
const LOOK = `(window.pix = () => { const c = document.getElementById('c'), g = c.getContext('webgl') || c.getContext('webgl2'); g.bindFramebuffer(g.FRAMEBUFFER, null); const d = new Uint8Array(c.width * c.height * 4); g.readPixels(0, 0, c.width, c.height, g.RGBA, g.UNSIGNED_BYTE, d); return d }, window.base = pix(), window.marks = () => { const d = pix(); let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - base[i]) + Math.abs(d[i + 1] - base[i + 1]) + Math.abs(d[i + 2] - base[i + 2]) > 24) n++; return n }, true)`

export default {
  id: 'L2S38', title: 'Spirograph patterns', concept: 'Circles from sin and cos, and curves from two circles added together',
  goals: ['I can place a sprite on a circle with cos for x and sin for y.', 'I can make a spiral by letting the radius grow.', 'I can add two circles to draw a looping curve that closes.'],
  hook: 'Sit on a spinning cup that rides on a spinning plate. Your path is not a circle at all. It is a flower with loops, and two short sums can draw it.',
  explain: [
    "Think of a clock hand of length r. Its tip has an x and a y. For any angle, **x = r * cos(angle)** and **y = r * sin(angle)**. Let the angle grow and the tip runs around a circle.",
    "Here the angle starts at the right and grows against the clock. That is math style. It is not the same as Scratch **direction**, where 0 is up and 90 is right.",
    "If the radius grows a little on every step, the circle never closes. It opens into a **spiral**.",
    "Now add a second, smaller circle that turns at another speed: x = big * cos(a) + small * cos(k * a), and the same for y with sin. The two turns mix into petals and loops. The curve **closes** when both circles are back at their start at the same time."
  ],
  why: 'Sin and cos place planets in space games, swing ropes, make waves and draw the round dials on a dashboard.',
  blocks: ['go to x: () y: ()', '() * ()', '() + ()', 'repeat until <>', 'pen down', 'change pen color by ()', '() mod ()'],
  examples: [
    { title: 'A circle by numbers', code: 'when green flag clicked\nset [a] to 0\npen up\nrepeat 73\n  go to x: ((100) * ([cos] of (a))) y: ((100) * ([sin] of (a)))\n  pen down\n  change [a] by 5\nend\npen up', note: '72 steps of 5 degrees make 360. One more point closes it.' },
    { title: 'A spiral', code: 'when green flag clicked\nset [a] to 0\nset [r] to 0\npen up\nrepeat 200\n  go to x: ((r) * ([cos] of (a))) y: ((r) * ([sin] of (a)))\n  pen down\n  change [a] by 10\n  change [r] by 0.7\nend\npen up', note: 'The only new thing is that r grows.' },
    { title: 'Two circles added', code: 'when green flag clicked\nset [a] to 0\npen up\nrepeat 121\n  go to x: (((90) * ([cos] of (a))) + ((40) * ([cos] of ((5) * (a))))) y: (((90) * ([sin] of (a))) + ((40) * ([sin] of ((5) * (a)))))\n  pen down\n  change [a] by 3\nend\npen up', note: 'The small circle turns 5 times while the big one turns once.' }
  ],
  vocab: ['Radius: the distance from the center to the edge.', 'sin and cos: two rules that turn an angle into y and x.', 'Spiral: a curve that winds outward as it turns.', 'Greatest common divisor: the biggest number that divides two numbers with nothing left.'],
  teach: ['Turn a ruler on the board like a clock hand. At 0, 90, 180 and 270 degrees, read x and y of the tip. Compare with cos and sin.', 'Plot the circle with steps of 60 first. It is a hexagon. Make the steps smaller until it looks round.', 'Change one line so that r grows. Ask the class to guess the picture before you run it.', 'Run two circles with speeds 1 and 3, then 1 and 4. Count the loops and look for the rule.'],
  watch: ['x and y both use cos, so the sprite slides on a slanted line. x takes cos and y takes sin.', 'The angle step is too big, and the smooth curve turns into sharp spikes. Use smaller steps.', 'The loop stops after one turn although the small circle has not come home, so the curve stays open.'],
  ask: ['What are x and y at angle 0 with radius 50? 50 and 0.', 'What makes a circle turn into a spiral? A radius that grows.', 'When is a two circle curve finished? When both circles are back at the start together.'],
  support: 'Give the circle script and let the child change one number at a time: the radius, the step, then the growth.',
  stretch: 'Let the pen size change with sin of the angle, so the line swells and thins as it goes around.',
  homework: 'Make a table with the angles 0, 90, 180 and 270. Fill in x and y for a radius of 100 without a computer.',
  easy: {
    title: 'Spiral Galaxy', story: 'A star paints a galaxy with two bright arms. Then it settles down and circles the edge for ever.', how: 'Space paints a new galaxy. Up and down arrows change how tightly it winds.',
    backdrops: ['Stars'], vars: { a: 0, r: 0, winding: 9, arm: 0 }, show: ['winding'],
    sprites: [
      { name: 'Star', from: 'Star', x: 0, y: 0, size: 45, sounds: ['Space Noise'], code: `
when green flag clicked
set [winding] to 9
broadcast [paint]

when [space] key pressed
broadcast [paint]

when [up arrow] key pressed
if <(winding) < 15> then
  change [winding] by 1
end

when [down arrow] key pressed
if <(winding) > 4> then
  change [winding] by -1
end

when I receive [paint]
start sound [Space Noise]
erase all
set pen color to [#ffd966]
draw arm 0
set pen color to [#66ccff]
draw arm 180
forever
  change [a] by 3
  go to x: ((190) * ([cos] of (a))) y: ((125) * ([sin] of (a)))
end

define draw arm (start)
set [a] to (start)
set [r] to 4
repeat 90
  go to x: ((r) * ([cos] of (a))) y: (((r) * (0.65)) * ([sin] of (a)))
  set pen size to ((3) + ((r) / 14))
  pen down
  pen up
  change [a] by (winding)
  change [r] by 1.8
  change pen [color] by 0.35
end` }
    ],
    steps: [
      { title: 'One point on a circle', do: 'In a new block called draw arm, go to r times cos of a, and r times sin of a.', code: 'go to x: ((r) * ([cos] of (a))) y: ((r) * ([sin] of (a)))' },
      { title: 'Make a dot', do: 'Use pen down and pen up right after each other. Let the pen size grow with r.' },
      { title: 'Wind outward', do: 'Repeat 90 times. Each time the angle grows by winding and the radius grows by 1.8.' },
      { title: 'Two arms', do: 'Call draw arm with a start of 0 and then with 180, in two colors. Make y a bit flatter with 0.65.' },
      { title: 'Orbit', do: 'When the galaxy is ready, let the star circle around it for ever.' }
    ],
    play: [['is', LOOK, 'start of the painting'], ['wait', 7], ['is', 'marks() > 8000', 'two arms are painted'], ['is', '(window.x1 = s("Star").x) !== null && Math.abs((s("Star").x / 190) ** 2 + (s("Star").y / 125) ** 2 - 1) < 0.02', 'the star is on its orbit'], ['shot'], ['wait', 0.5], ['is', 'Math.abs(s("Star").x - window.x1) > 5', 'it keeps moving'], ['key', 'up arrow'], ['is', 'v("winding") === 10', 'arrow changes the winding'], ['key', 'space'], ['wait', 1], ['is', 'v("r") < 170 && v("r") > 10', 'space starts a new galaxy'], ['flag'], ['is', 'v("winding") === 9', 'resets']]
  },
  tough: {
    title: 'Spiro Machine', story: 'A small wheel rolls around inside a big ring with a pen stuck in it. Choose the sizes and the machine works out by itself when the curve is complete.', how: 'Keys 1 to 4 load a pattern. Up and down arrows change the small wheel, left and right move the pen hole. W and S change the speed.',
    backdrops: ['Blue Sky 2 '], vars: { ring: 150, wheel: 90, hole: 60, speed: 4, turns: 0, petals: 0, a: 0, busy: 0, m: 0, n: 0, rest: 0, i: 0 }, show: ['wheel', 'hole', 'speed'],
    sprites: [
      { name: 'Wheel', from: 'Button1', x: 60, y: 0, size: 100, code: `
when green flag clicked
set [ghost] effect to 70
forever
  if <(busy) = 1> then
    set size to (((wheel) / 42) * 100) %
    go to x: (((ring) - (wheel)) * ([cos] of (a))) y: (((ring) - (wheel)) * ([sin] of (a)))
    show
  else
    hide
  end
end` },
      { name: 'Pen', from: 'Crystal', x: 120, y: 0, size: 70, sounds: ['Magic Spell', 'Collect'], code: `
when green flag clicked
load 150 90 60

when [1] key pressed
load 150 90 60

when [2] key pressed
load 160 60 58

when [3] key pressed
load 150 42 50

when [4] key pressed
load 156 108 95

when [up arrow] key pressed
if <(wheel) < 114> then
  load (ring) ((wheel) + 6) (hole)
end

when [down arrow] key pressed
if <(wheel) > 30> then
  load (ring) ((wheel) - 6) (hole)
end

when [right arrow] key pressed
if <((((ring) - (wheel)) + (hole)) + 5) < 171> then
  load (ring) (wheel) ((hole) + 5)
end

when [left arrow] key pressed
if <(hole) > 10> then
  load (ring) (wheel) ((hole) - 5)
end

when [w] key pressed
if <(speed) < 12> then
  change [speed] by 1
end

when [s] key pressed
if <(speed) > 1> then
  change [speed] by -1
end

define load (big) (small) (pen hole)
set [ring] to (big)
set [wheel] to (small)
set [hole] to (pen hole)
if <(((ring) - (wheel)) + (hole)) > 170> then
  set [hole] to ((170) - ((ring) - (wheel)))
end
broadcast [draw]

define count turns :: fast
set [m] to (ring)
set [n] to (wheel)
repeat until <(n) = 0>
  set [rest] to ((m) mod (n))
  set [m] to (n)
  set [n] to (rest)
end
set [turns] to ((wheel) / (m))
set [petals] to ((ring) / (m))

define plot (t) :: fast
go to x: ((((ring) - (wheel)) * ([cos] of (t))) + ((hole) * ([cos] of ((((ring) - (wheel)) / (wheel)) * (t))))) y: ((((ring) - (wheel)) * ([sin] of (t))) - ((hole) * ([sin] of ((((ring) - (wheel)) / (wheel)) * (t)))))

define draw ring :: fast
erase all
pen up
set pen color to [#9fb4c8]
set pen size to 4
set [i] to 0
repeat 73
  go to x: ((ring) * ([cos] of (i))) y: ((ring) * ([sin] of (i)))
  pen down
  change [i] by 5
end
pen up

when I receive [draw]
say []
start sound [Magic Spell]
count turns
draw ring
set [a] to 0
set [busy] to 1
plot 0
set pen color to [#e0218a]
set pen size to 3
pen down
repeat until <(a) > (((turns) * 360) - (speed))>
  change [a] by (speed)
  plot (a)
  change pen [color] by ((speed) / 25)
end
set [a] to ((turns) * 360)
plot (a)
pen up
set [busy] to 0
start sound [Collect]
say (join (join (petals) [ petals in ]) (join (turns) [ turns])) for 4 seconds` }
    ],
    steps: [
      { title: 'Plot one point', do: 'Make plot with the input t. The first circle has the radius ring - wheel. The second has the radius hole and turns (ring - wheel) / wheel times as fast.' },
      { title: 'Follow the curve', do: 'Raise a by speed in a loop, plot the point with the pen down and shift the color a little.' },
      { title: 'Find out when it closes', do: 'Make count turns. Swap and take mod until nothing is left. The last number m is the greatest common divisor, and turns is wheel / m.', code: 'repeat until <(n) = 0>\n  set [rest] to ((m) mod (n))\n  set [m] to (n)\n  set [n] to (rest)\nend' },
      { title: 'Stop exactly at the end', do: 'After the loop, set a to turns times 360 and plot one last time, so the line meets its start.' },
      { title: 'Load patterns', do: 'Make load with three inputs. Keys 1 to 4 call it with good numbers. It sends draw, which starts the drawing again.' },
      { title: 'Tune by hand', do: 'Arrows change the wheel and the hole a little and load again. Keep the curve inside a radius of 170.' },
      { title: 'Show the wheel', do: 'The green wheel sits at the first circle and gets its size from wheel. It hides when the machine is not busy.' }
    ],
    hints: ['If the picture stays open, look at turns. For 150 and 90 it must be 3.', 'x uses cos twice and y uses sin twice. In y the second part is taken away, because the wheel rolls inside the ring.', 'Sharp corners mean the speed is too high. Try 2 or 3 degrees.'],
    play: [['is', 'v("turns") === 3 && v("petals") === 5 && v("busy") === 1', 'works out 3 turns and 5 petals'], ['is', 's("Wheel").visible', 'the wheel rolls'], ['is', LOOK, 'start'], ['wait', 11], ['is', 'v("busy") === 0 && s("Pen").saying === "5 petals in 3 turns"', 'stops when the curve is complete'], ['is', 'Math.abs(s("Pen").x - 120) < 0.5 && Math.abs(s("Pen").y) < 0.5', 'the curve closes at its start'], ['is', 'marks() > 5000', 'the line is drawn'], ['set', 'speed', 7], ['key', '3'], ['wait', 1], ['is', 'v("wheel") === 42 && v("turns") === 7 && v("petals") === 25', 'preset 3'], ['wait', 14], ['is', 'v("busy") === 0 && Math.abs(s("Pen").x - 158) < 0.5', 'it closes at any speed'], ['key', '4'], ['wait', 21], ['is', 'v("turns") === 9 && v("petals") === 13', 'preset 4'], ['shot'], ['key', 'down arrow'], ['is', 'v("wheel") === 102 && v("busy") === 1', 'arrows change the wheel and start again'], ['key', '2'], ['wait', 0.2], ['key', 'right arrow'], ['key', 'right arrow'], ['key', 'right arrow'], ['key', 'right arrow'], ['is', 'v("ring") - v("wheel") + v("hole") <= 170', 'the curve stays on the stage'], ['flag'], ['is', 'v("wheel") === 90 && v("hole") === 60', 'starts with pattern 1 again']]
  },
  questions: [
    { l: 1, q: 'Which pair places a sprite on a circle of radius r?', a: ['x = r * cos, y = r * sin', 'x = r + cos, y = r + sin', 'x = cos / r, y = sin / r', 'x = r * r, y = r * r'], why: 'cos gives the sideways part and sin gives the up part, both made r times longer.' },
    { l: 1, q: 'What turns a circle into a spiral?', a: ['The radius grows on every step', 'The angle stays the same', 'The pen gets thicker', 'The sprite is hidden'], why: 'When r grows, the path moves outward as it goes around.' },
    { l: 1, q: 'What is a radius?', a: ['The distance from center to edge', 'The whole way around a circle', 'The angle of a turn', 'The thickness of the line'], why: 'Every point of a circle is one radius from its center.' },
    { l: 1, q: 'Why do small angle steps look better than big ones?', a: ['The short lines look like a curve', 'The pen has more colors', 'The circle becomes bigger', 'The sprite turns faster'], why: 'The curve is made from straight pieces. Shorter pieces look smoother.' },
    { l: 2, q: 'Where is the sprite after this runs?', code: 'set [a] to 90\ngo to x: ((80) * ([cos] of (a))) y: ((80) * ([sin] of (a)))\nif <<(round (x position)) = 0> and <(round (y position)) = 80>> then\n  set [place] to [At the top, y 80]\nend', prove: ['v("place")'], a: ['At the top, y 80', 'On the right, x 80', 'On the left, x -80', 'In the middle, 0 and 0'], why: 'cos of 90 is 0 and sin of 90 is 1.' },
    { l: 2, q: 'What is the radius at the end?', code: 'set [r] to 10\nrepeat 40\n  change [r] by 1.5\nend', prove: ['v("r")'], a: ['70', '60', '50', '15'], why: '40 times 1.5 is 60, and 60 plus 10 is 70.' },
    { l: 2, q: 'What does this path look like?', code: 'forever\n  go to x: ((180) * ([cos] of (a))) y: ((60) * ([sin] of (a)))\n  change [a] by 4\nend', a: ['A wide flat oval', 'A tall thin oval', 'A perfect circle', 'A straight line'], why: 'It reaches 180 to the sides but only 60 up and down.' },
    { l: 2, q: 'By mistake both parts use cos. What does the pen draw?', code: 'pen down\nrepeat 90\n  go to x: ((100) * ([cos] of (a))) y: ((100) * ([cos] of (a)))\n  change [a] by 4\nend', a: ['A slanted straight line', 'A circle', 'A spiral', 'A square'], why: 'x and y are always equal, so the points lie on a diagonal.' },
    { l: 2, q: 'How many steps does one full circle need?', code: 'set [a] to 0\nset [steps] to 0\nrepeat until <(a) = 360>\n  change [a] by 8\n  change [steps] by 1\nend', prove: ['v("steps")'], a: ['45', '8', '360', '36'], why: '360 divided by 8 is 45.' },
    { l: 3, q: 'What is m at the end?', code: 'set [m] to 48\nset [n] to 36\nrepeat until <(n) = 0>\n  set [rest] to ((m) mod (n))\n  set [m] to (n)\n  set [n] to (rest)\nend', prove: ['v("m")'], a: ['12', '36', '6', '0'], why: '48 mod 36 is 12, and 36 mod 12 is 0. So 12 divides both numbers.' },
    { l: 3, q: 'A ring of 100 has a wheel of 40. The biggest number that divides both is 20. How many turns until the curve closes?', a: ['2', '5', '4', '20'], why: 'turns is wheel divided by that number: 40 / 20 is 2.' },
    { l: 3, q: 'What does the sprite say?', code: 'set [count] to 0\nset [a] to 0\nrepeat 36\n  if <([cos] of (a)) > 0> then\n    change [count] by 1\n  end\n  change [a] by 10\nend\nsay (count)', prove: ['s("Cat").saying'], a: ['17', '18', '36', '9'], why: 'cos is above 0 on the right half: angles 0 to 80 and 280 to 350. At 90 and 270 it is 0, so they do not count.' },
    { l: 3, q: 'The curve almost closes, but a small gap is left at the end. What is the best fix?', a: ['Plot one last point at the exact end angle', 'Make the pen much thicker at the end', 'Run the loop for ever', 'Start again from another angle'], why: 'The steps may jump past the end. One more point at the exact angle joins the line.' },
    { l: 3, q: 'Two circles are added. The small one turns 6 times while the big one turns once. What happens if both run for one big turn?', a: ['The curve closes with a repeating loop', 'The curve becomes a spiral', 'The curve stays open by half a loop', 'The curve becomes a straight line'], why: 'Both circles are back at the start together after one big turn, because 6 is a whole number.' }
  ]
}
