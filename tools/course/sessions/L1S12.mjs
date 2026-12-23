const ghost = (wait, x1, y1, x2, y2, seen, gap1, gap2) => `
when green flag clicked
hide
switch costume to [ghost-a]
${wait ? `wait ${wait} seconds\n` : ''}forever
  go to x: ${x1} y: ${y1}
  show
  wait ${seen} seconds
  hide
  wait ${gap1} seconds
  go to x: ${x2} y: ${y2}
  show
  wait ${seen} seconds
  hide
  wait ${gap2} seconds
end

when green flag clicked
wait 0.5 seconds
wait until <(costume number) = 4>
stop [other scripts in sprite]
hide
start sound [Snoring]

when this sprite clicked
start sound [Boing]
next costume
hide`
const light = (n) => ({ name: 'Light ' + n, from: 'Ball', x: 40 + n * 55, y: 150, size: 75, costumes: ['ball-c=red light', 'ball-d=green light'], code: `
when green flag clicked
switch costume to [red light]
wait 0.5 seconds
wait until <([costume #] of [Ghost ${n}]) = 4>
switch costume to [green light]` })
export default {
  id: 'L1S12', title: 'Click to interact', concept: 'Clicking a sprite and giving feedback',
  goals: ['I can start a script when a sprite is clicked.', 'I can give feedback, so the player knows the click worked.', 'I can make something clickable only while it is showing.'],
  hook: 'You press the button of an elevator and no light comes on. What do you do? You press again and again. Good clicks answer back.',
  explain: [
    "**when this sprite clicked** is a hat block. It runs when the player clicks the picture of this sprite, not the empty stage around it.",
    "Every click needs **feedback**: a sound, a new costume, a jump. Without it the player does not know whether the click worked.",
    "A **hidden** sprite cannot be clicked. That is how a game decides when a click counts: show the target for a short time, then hide it.",
    "A quick click can come twice. If the click script is still running, a new click starts it again from the top. Test every click script with a fast double click."
  ],
  why: 'Buttons, quizzes, drawing apps and tablets all work by clicking or tapping. Feedback is what makes them feel alive.',
  blocks: ['when this sprite clicked', 'show', 'hide', 'next costume', 'wait () seconds', 'start sound ()', 'stop [other scripts in sprite]'],
  examples: [
    { title: 'A doorbell', code: 'when this sprite clicked\nstart sound [Doorbell]\nmove 10 steps\nwait 0.1 seconds\nmove -10 steps', note: 'You hear it and you see it. That is good feedback.' },
    { title: 'Gone after one click', code: 'when this sprite clicked\nstart sound [Pop]\nhide', note: 'Now nobody can click it again, because it is hidden.' },
    { title: 'Here for one second', code: 'when green flag clicked\nforever\n  show\n  wait 1 seconds\n  hide\n  wait 2 seconds\nend', note: 'The player has one second to hit it, then two seconds to get ready.' }
  ],
  vocab: ['Click event: the signal that a sprite was clicked.', 'Feedback: a sign that shows the player what happened.', 'Target: the thing the player has to hit.', 'Reaction time: how long you need to answer a signal.'],
  teach: ['Tap things on the table. Some answer with a sound, some do not. Which one feels like a real button?', 'Build a click script with no feedback and one with sound and movement. Ask the child to compare them.', 'Hide a sprite and let the child try to click the place where it was. Nothing happens. Talk about why.', 'Make a target that shows for one second. Shorten the time step by step and find the fastest time the child can beat.'],
  watch: ['After a new flag click the target is missing. It is still hidden from the last game, so add show at the start.', 'The click does nothing, because another sprite lies on top and gets the click.', 'The code is under the green flag hat, so clicking the sprite does nothing.'],
  ask: ['Can you click a hidden sprite? No.', 'Name three kinds of feedback. A sound, a new costume, a movement.', 'What happens if a sprite is clicked while its click script is running? The script starts again from the top.'],
  support: 'Let the child begin with one big, slow target. Make it smaller and faster only when every click hits.',
  stretch: 'Add a friendly bat that must not be clicked. If the player hits it, it covers the forest for three seconds.',
  homework: 'Look at five buttons at home. Write down what feedback each one gives: sound, light or movement.',
  easy: {
    title: 'Pop the Balloons', story: 'The party is over and four balloons are left in the sky. Each one has its own way to say goodbye.', how: 'Click all four balloons. Click the flag to blow them up again.',
    backdrops: ['Blue Sky'],
    sprites: [
      { name: 'Blue Balloon', from: 'Balloon1', x: -165, y: 45, size: 80, code: `
when green flag clicked
show

when this sprite clicked
start sound [Pop]
hide` },
      { name: 'Yellow Balloon', from: 'Balloon1', x: -55, y: 80, size: 80, costume: 'balloon1-b', sounds: ['Slide Whistle'], code: `
when green flag clicked
go to x: -55 y: 80
show

when this sprite clicked
start sound [Slide Whistle]
glide 0.6 secs to x: -55 y: -100
start sound [Pop]
hide` },
      { name: 'Purple Balloon', from: 'Balloon1', x: 55, y: 45, size: 80, costume: 'balloon1-c', sounds: ['Laugh2'], code: `
when green flag clicked
show

when this sprite clicked
start sound [Laugh2]
say [Hee hee, that tickles!] for 1 seconds
start sound [Pop]
hide` },
      { name: 'Trick Balloon', from: 'Balloon1', x: 165, y: 80, size: 80, sounds: ['Boing'], code: `
when green flag clicked
show

when this sprite clicked
start sound [Boing]
hide
wait 1 seconds
next costume
show` }
    ],
    steps: [
      { title: 'The first pop', do: 'When the blue balloon is clicked, play a pop and hide it.', code: 'when this sprite clicked\nstart sound [Pop]\nhide' },
      { title: 'Bring it back', do: 'A hidden balloon stays hidden. Add a green flag script that shows it.' },
      { title: 'A falling balloon', do: 'The yellow balloon whistles, glides to the ground and pops there. Its flag script must also bring it back up.' },
      { title: 'A ticklish balloon', do: 'The purple balloon laughs and says something before it goes.' },
      { title: 'The trick balloon', do: 'The last one hides for a second, then comes back in a new color. It can never be beaten.' }
    ],
    play: [['shot'], ['click', 'Blue Balloon'], ['is', '!s("Blue Balloon").visible && played().includes("Pop")', 'pops'], ['is', 's("Yellow Balloon").visible', 'the others stay'], ['click', 'Yellow Balloon'], ['wait', 0.8], ['is', '!s("Yellow Balloon").visible && s("Yellow Balloon").y === -100', 'falls and pops'], ['click', 'Trick Balloon'], ['is', '!s("Trick Balloon").visible', 'hides'], ['wait', 1.2], ['is', 's("Trick Balloon").visible && s("Trick Balloon").costume === "balloon1-b"', 'comes back in a new color'], ['flag'], ['is', 's("Blue Balloon").visible && s("Yellow Balloon").visible && s("Yellow Balloon").y === 80', 'all balloons are back']]
  },
  tough: {
    title: 'Whack a Ghost', story: 'Three small ghosts keep the forest awake. Each one needs three taps before it is too tired to come back. Do it before the sun rises.', how: 'Click a ghost while you can see it. Three taps turn its light green. Get three green lights in 45 seconds.',
    backdrops: ['Woods'],
    sprites: [
      { name: 'Ghost 1', from: 'Ghost', x: -150, y: -40, size: 60, visible: false, sounds: ['Boing', 'Snoring'], code: ghost(0, -150, -40, -40, -90, 1.2, 1, 1) },
      { name: 'Ghost 2', from: 'Ghost', x: 60, y: -20, size: 45, visible: false, sounds: ['Boing', 'Snoring'], code: ghost(1, 60, -20, 185, -20, 0.9, 1.3, 1.3) },
      { name: 'Ghost 3', from: 'Ghost', x: 120, y: -100, size: 75, visible: false, sounds: ['Boing', 'Snoring'], code: ghost(2, 120, -100, -170, -110, 0.7, 2, 1) },
      light(1), light(2), light(3),
      { name: 'Owl', x: -50, y: 85, size: 80, sounds: ['Win', 'Rooster'], code: `
when green flag clicked
switch costume to [owl-a]
say [Three taps each. Hurry!] for 2 seconds
wait until <([costume #] of [Ghost 1]) = 4>
wait until <([costume #] of [Ghost 2]) = 4>
wait until <([costume #] of [Ghost 3]) = 4>
stop [other scripts in sprite]
start sound [Win]
say [Silence at last. You win!] for 4 seconds
stop [all]

when green flag clicked
wait 45 seconds
stop [other scripts in sprite]
start sound [Rooster]
switch costume to [owl-b]
say [The sun is up. Too late!] for 4 seconds
stop [all]` }
    ],
    steps: [
      { title: 'A ghost that comes and goes', do: 'Inside forever: go to a spot, show, wait, hide, wait. Then do the same at a second spot. Write down how long it can be seen.', code: 'go to x: -150 y: -40\nshow\nwait 1.2 seconds\nhide\nwait 1 seconds' },
      { title: 'A tap that counts', do: 'When the ghost is clicked, play a sound, show the next costume and hide it at once. The costume number is now the hit counter.' },
      { title: 'Too tired', do: 'After three taps the costume number is 4. Then stop the other scripts of this ghost so it never comes back.', code: 'wait until <(costume number) = 4>\nstop [other scripts in sprite]\nhide' },
      { title: 'Two more ghosts', do: 'Duplicate the ghost twice. Change the spots, the size and the times. A big ghost is easy to hit, so it may show for a shorter time.' },
      { title: 'Lights', do: 'Each light watches the costume number of one ghost and turns green at 4.' },
      { title: 'The owl decides', do: 'One script waits for all three ghosts and says you win. A second script waits 45 seconds and says too late.' },
      { title: 'Only one ending', do: 'Both owl scripts could speak in the last second. The first one to finish must stop the other scripts before it says anything.' }
    ],
    hints: ['There is no need for a score. Costume 1 means no taps, 2 means one tap, and so on.', 'The ghost still appears after three taps? The forever script is not stopped.', 'If a light is green at the start, it looked at the old costume. Let it wait half a second first.'],
    play: [['is', 's("Ghost 1").visible && !s("Ghost 2").visible && s("Light 1").costume === "red light"', 'the first ghost appears'], ['click', 'Ghost 1'], ['is', '!s("Ghost 1").visible && s("Ghost 1").costume === "ghost-b"', 'a tap counts and hides it'], ['wait', 1], ['is', 's("Ghost 2").visible && s("Ghost 2").x === 60', 'the second ghost has its own time'], ['click', 'Ghost 2'], ['wait', 0.9], ['is', 's("Ghost 3").visible && s("Ghost 1").visible && s("Ghost 1").x === -40', 'the ghost comes back in another place'], ['shot'], ['click', 'Ghost 1'], ['wait', 2.4], ['is', 's("Ghost 1").visible && s("Light 1").costume === "red light"', 'two taps are not enough'], ['click', 'Ghost 1'], ['wait', 0.2], ['is', '!s("Ghost 1").visible && s("Light 1").costume === "green light"', 'three taps make the light green'], ['wait', 6], ['is', '!s("Ghost 1").visible', 'a tired ghost never comes back'], ['wait', 36], ['is', 's("Owl").saying.includes("Too late")', 'time runs out'], ['wait', 5], ['is', '!running()', 'the game ends'], ['flag'], ['is', 's("Light 1").costume === "red light" && s("Ghost 1").costume === "ghost-a" && s("Owl").costume === "owl-a"', 'a new night'], ['wait', 1], ['is', 's("Light 1").costume === "red light" && s("Ghost 2").visible', 'the lights stay off'], ['click', 'Ghost 2'], ['wait', 1.2], ['click', 'Ghost 1'], ['click', 'Ghost 3'], ['wait', 0.9], ['click', 'Ghost 2'], ['wait', 1.3], ['click', 'Ghost 1'], ['click', 'Ghost 3'], ['wait', 0.6], ['click', 'Ghost 2'], ['wait', 0.85], ['click', 'Ghost 3'], ['wait', 0.3], ['click', 'Ghost 1'], ['wait', 0.4], ['is', 's("Owl").saying.includes("You win") && ["Light 1","Light 2","Light 3"].every((n) => s(n).costume === "green light")', 'three green lights win'], ['wait', 5], ['is', '!running()', 'the win ends the game, so too late never shows']]
  },
  questions: [
    { l: 1, q: 'Which hat block runs when the player clicks the frog?', a: ['when this sprite clicked, on the frog', 'when green flag clicked, on the frog', 'when this sprite clicked, on the pond', 'when space key pressed, on the frog'], why: 'The block must be in the code of the sprite that is clicked.' },
    { l: 1, q: 'What is feedback?', a: ['A sign that shows a click worked', 'A click on the wrong place', 'A list of all your sprites', 'A very fast click'], why: 'A sound, a movement or a new picture tells the player what happened.' },
    { l: 1, q: 'Can the player click a hidden sprite?', a: ['No, never', 'Yes, if the click is quick', 'Yes, with a double click', 'Only with a sound on'], why: 'Hidden sprites do not notice clicks.' },
    { l: 1, q: 'Which of these is feedback for the ears?', a: ['start sound', 'next costume', 'move 10 steps', 'hide'], why: 'You hear a sound. The others are things you see.' },
    { l: 2, q: 'The coin is clicked once and then the flag is clicked. What do you see?', code: 'when green flag clicked\nwait 1 seconds\nstart sound [Pop]\n\nwhen this sprite clicked\nhide', a: ['No coin, it stays hidden', 'The coin comes back at once', 'The coin after 1 second', 'Two coins'], why: 'There is no show block, so nothing brings the coin back.' },
    { l: 2, q: 'How long does the player have to click the target each time?', code: 'when green flag clicked\nforever\n  show\n  wait 0.8 seconds\n  hide\n  wait 3 seconds\nend', a: ['0.8 seconds', '3 seconds', '3.8 seconds', '2.2 seconds'], why: 'It can be clicked only between show and hide.' },
    { l: 2, q: 'The bell is at x 0 and is clicked 3 times, with a pause between. Where is it now?', code: 'when this sprite clicked\npoint in direction 90\nmove 20 steps\nwait 0.1 seconds\nmove -20 steps', proof: 'when green flag clicked\nrepeat 3\n  point in direction 90\n  move 20 steps\n  wait 0.1 seconds\n  move -20 steps\nend', prove: ["'At x ' + Math.round(s('Cat').x)"], a: ['At x 0', 'At x 60', 'At x 20', 'At x -60'], why: 'Every click goes 20 steps out and 20 back, so nothing is left over.' },
    { l: 2, q: 'The sprite has 5 costumes and starts with the first. After how many clicks does it show number 5?', code: 'when this sprite clicked\nnext costume', a: ['4', '5', '1', '6'], why: 'The first click shows number 2, so the fourth shows number 5.' },
    { l: 2, q: 'Which change makes this target game harder?', code: 'forever\n  show\n  wait 1.5 seconds\n  hide\n  wait 1 seconds\nend', a: ['Change 1.5 to 0.6', 'Change 1.5 to 3', 'Remove the hide block', 'Make the target bigger'], why: 'A shorter time on the stage leaves less time to react.' },
    { l: 3, q: 'A lamp needs 1 second to warm up. You click it, and half a second later you click it again. When does it light up?', code: 'when this sprite clicked\nwait 1 seconds\nswitch costume to [on]', a: ['1 second after the second click', '1 second after the first click', '2 seconds after the first click', 'It never lights up'], why: 'A new click starts the script again from the top, so the wait begins again.' },
    { l: 3, q: 'The mole should get tired after 2 taps, but it keeps coming back. What is missing?', code: 'when green flag clicked\nwait until <(costume number) = 3>\nhide', a: ['Stop the other scripts before hide', 'Change the number 3 to number 2', 'Add a second hide block below', 'Put a wait of 1 second at the top'], why: 'The forever script still runs and shows the mole again.' },
    { l: 3, q: 'Players click the same button again and again, although it works. What is the best improvement?', a: ['Give it a sound and a small jump', 'Put a long text next to the button', 'Make it hide after ten clicks', 'Move it to a corner of the stage'], why: 'They click again because nothing tells them that it worked.' },
    { l: 3, q: 'A duck pops up at second 0, 4, 8 and so on, each time for 1 second. When can you click it?', a: ['At second 8.5', 'At second 6', 'At second 3.5', 'At second 9.5'], why: 'It shows from 8 to 9. The other times lie in the gaps.' },
    { l: 3, q: 'A game has a win script and a time-over script. Sometimes both messages show. What fixes it?', a: ['The first to finish stops the other one', 'Both scripts get the same wait time', 'The win script waits one second more', 'The time-over message gets shorter'], why: 'As soon as one ending begins, the other must not be able to run.' }
  ]
}
