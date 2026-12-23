export default {
  id: 'L1S5', title: 'Two sprites talking', concept: 'Turn taking with waits',
  goals: ['I can plan a talk as a time table.', 'I can work out how long each sprite must wait.', 'I can stop two sprites from talking at the same time.'],
  hook: 'Let us both tell what we did today, at the same time, for ten seconds. Did you hear me? Talking works when one speaks and the other waits.',
  explain: [
    "Each sprite has its own script, and the green flag starts all of them at the same moment. If nobody waits, everybody talks at once.",
    "Think of time as a row of boxes, 2 seconds each. In every box, one sprite says a line and the others **wait**. The length of the wait is the length of the line they are listening to.",
    "If a sprite is quiet for several lines, add them up: three lines of 2 seconds are one **wait 6 seconds**.",
    "When you change the length of one line, every other script must change too. That is why a time table on paper saves work."
  ],
  why: 'Movies, plays and video calls all need turn taking. The same trick, waiting for exactly the right time, makes doors, lights and music fit together.',
  blocks: ['when green flag clicked', 'say () for () seconds', 'wait () seconds', 'point in direction ()', 'set rotation style ()'],
  examples: [
    { title: 'The one who asks', code: 'when green flag clicked\nsay [Do you like rain?] for 2 seconds\nwait 2 seconds\nsay [Me too.] for 2 seconds', note: 'The wait in the middle is the space for the answer.' },
    { title: 'The one who answers', code: 'when green flag clicked\nwait 2 seconds\nsay [I love puddles.] for 2 seconds', note: 'This goes on the second sprite. It listens for 2 seconds first.' },
    { title: 'Look at your friend', code: 'when green flag clicked\nset rotation style [left-right]\npoint in direction -90', note: 'Left-right style turns the face without tipping the sprite over.' }
  ],
  vocab: ['Dialogue: a talk between two or more characters.', 'Time table: a plan that shows who acts when.', 'Overlap: two things happening at the same time by mistake.'],
  teach: ['Read a four line talk aloud with the child, two roles. Clap once for every 2 seconds. The quiet person claps too.', 'Draw boxes for the time and write the lines in two rows. Empty boxes become waits.', 'Build one script, then the other, by reading along the rows. Run both and check for overlap.', 'Make the first line 4 seconds long. Ask which numbers in the other script must change.'],
  watch: ['Both sprites say the first line together. The answering sprite needs a wait at the very top.', 'The talk starts well and then drifts apart. One wait does not match the line it listens to. Compare the running totals.', 'A sprite hangs upside down after it turns to the left. Set the rotation style to left-right.'],
  ask: ['What does a quiet sprite do in code? It waits for as long as the other one talks.', 'Two lines of 3 seconds are spoken by others. How long do I wait? 6 seconds.', 'Why does the answering sprite start with a wait? Because all scripts start at the same click.'],
  support: 'Let every line be exactly 2 seconds long. Then every wait is 2, 4 or 6.',
  stretch: 'Let one sprite interrupt the other on purpose: it starts 1 second too early and says sorry.',
  homework: 'Listen to two people talk at home. Write down four lines and the seconds each line took.',
  easy: {
    title: 'Knock Knock', story: 'It is freezing outside. A snowman knocks on the door and has a joke ready.', how: 'Click the green flag and read the joke.',
    backdrops: ['Winter'],
    sprites: [
      { name: 'Snowman', x: -75, y: -65, size: 110, sounds: ['Wood Tap', 'Laugh1'], code: `
when green flag clicked
start sound [Wood Tap]
say [Knock, knock!] for 2 seconds
wait 2 seconds
say [Lettuce.] for 2 seconds
wait 2 seconds
say [Lettuce in, it is cold out here!] for 3 seconds
start sound [Laugh1]` },
      { name: 'Reindeer', x: 110, y: -70, size: 100, sounds: ['Crowd Laugh'], code: `
when green flag clicked
wait 2 seconds
say [Who is there?] for 2 seconds
wait 2 seconds
say [Lettuce who?] for 2 seconds
wait 3 seconds
say [Ha! But you will melt in here.] for 3 seconds` }
    ],
    steps: [
      { title: 'Plan the joke', do: 'Write six boxes: knock, who is there, a word, that word who, the punch line, the answer. Each is 2 seconds, the last two are 3.' },
      { title: 'The snowman knocks', do: 'Start with a tap sound and the first line. Then wait while the reindeer talks.', code: 'say [Knock, knock!] for 2 seconds\nwait 2 seconds' },
      { title: 'The reindeer answers', do: 'The first block under the flag is a wait. Then ask who is there.' },
      { title: 'Finish both scripts', do: 'Go through your boxes one by one: a line for one sprite is a wait for the other.' },
      { title: 'Check for overlap', do: 'Watch it twice. You should never see two bubbles at the same time.' }
    ],
    play: [['wait', 0.8], ['is', 's("Snowman").saying === "Knock, knock!" && s("Reindeer").saying === ""', 'one knocks, one listens'], ['wait', 2], ['is', 's("Reindeer").saying === "Who is there?" && s("Snowman").saying === ""', 'the answer comes second'], ['wait', 4], ['is', 's("Reindeer").saying === "Lettuce who?" && s("Snowman").saying === ""', 'fourth line'], ['wait', 2], ['shot'], ['is', 's("Snowman").saying.startsWith("Lettuce in") && s("Reindeer").saying === ""', 'punch line'], ['wait', 3], ['is', 's("Reindeer").saying.startsWith("Ha!") && s("Snowman").saying === ""', 'last word']]
  },
  tough: {
    title: 'Three-way Argument', story: 'A slice of cake has disappeared. The cat blames the dog, the dog blames the cat, and the whistle must find the truth. Nine lines, one voice at a time, and every face turns to the one who is speaking.', how: 'Click the green flag. The case lasts 20 seconds. Watch the faces, not only the words.',
    backdrops: ['Room 1'],
    sprites: [
      { name: 'Cake', x: 5, y: -128, size: 55 },
      { name: 'Cat', x: -165, y: -72, size: 90, rot: 'left-right', code: `
when green flag clicked
set rotation style [left-right]
point in direction 90
wait 2 seconds
say [The dog ate my cake!] for 2 seconds
wait 2 seconds
say [There is cream on your nose.] for 2 seconds
wait 6 seconds
say [Your whistle smells of cake!] for 2 seconds
wait 2 seconds
say [Hey, come back!] for 2 seconds` },
      { name: 'Dog', from: 'Dog2', x: 170, y: -68, size: 85, rot: 'left-right', dir: -90, code: `
when green flag clicked
set rotation style [left-right]
point in direction -90
wait 4 seconds
say [Me? It was the cat.] for 2 seconds
wait 2 seconds
say [That is only snow.] for 2 seconds
wait 2 seconds
say [And why is your chin pink?] for 2 seconds` },
      { name: 'Referee', x: 0, y: -45, size: 80, rot: 'left-right', code: `
when green flag clicked
go to x: 0 y: -45
set rotation style [left-right]
switch costume to [referee-a]
start sound [referee whistle]
say [One at a time, please!] for 2 seconds
point in direction -90
wait 2 seconds
point in direction 90
wait 2 seconds
point in direction -90
wait 2 seconds
point in direction 90
wait 2 seconds
switch costume to [referee-c]
say [Quiet! I will solve this.] for 2 seconds
wait 2 seconds
point in direction -90
wait 2 seconds
switch costume to [referee-b]
say [Case closed. Bye!] for 2 seconds
point in direction 90
glide 1 secs to x: 60 y: -45` }
    ],
    steps: [
      { title: 'Nine boxes', do: 'Draw a table with three rows, one for each sprite, and boxes of 2 seconds. Write one line in each column, never two.' },
      { title: 'The referee opens', do: 'The whistle blows and speaks first, from second 0 to 2. The other two begin with waits of different lengths.' },
      { title: 'Cat against dog', do: 'Fill in the next four lines. A quiet box is a wait of 2 seconds, and neighbors can be added together.' },
      { title: 'Long silence', do: 'The cat is quiet for three boxes in the middle. Use one wait for all of them.' },
      { title: 'Turn the faces', do: 'The referee looks at whoever speaks: left is direction -90 and right is 90. Cut its long wait into pieces of 2 seconds so there is time to turn.', code: 'point in direction -90\nwait 2 seconds\npoint in direction 90\nwait 2 seconds' },
      { title: 'The twist', do: 'The referee closes the case much too fast, runs away, and the cat shouts after it.' },
      { title: 'Proof', do: 'Pause at every box and count the bubbles. If you see two, compare the totals of those two scripts.' }
    ],
    hints: ['Write the start second above every column: 0, 2, 4, 6 and so on. Each line in a script must begin on its number.', 'If the referee stands on its head, the rotation style is all around.', 'The cat speaks in boxes 2, 4, 8 and 10. The gaps between them are 1, 3 and 1 boxes long.'],
    play: [['wait', 0.8], ...[['Referee', 'line 1'], ['Cat', 'line 2'], ['Dog', 'line 3'], ['Cat', 'line 4'], ['Dog', 'line 5'], ['Referee', 'line 6'], ['Dog', 'line 7'], ['Cat', 'line 8'], ['Referee', 'line 9'], ['Cat', 'the shout']].flatMap(([who, m], i) => [['is', `["Cat","Dog","Referee"].filter((n) => s(n).saying).join() === "${who}"`, 'only one voice: ' + m], ...(i === 1 ? [['is', 's("Referee").dir === -90', 'looks at the cat']] : i === 2 ? [['is', 's("Referee").dir === 90', 'looks at the dog']] : i === 7 ? [['shot']] : []), ['wait', 2]]), ['flag'], ['is', 's("Referee").x === 0 && s("Referee").saying !== "" && s("Cat").saying === ""', 'the case opens again']]
  },
  questions: [
    { l: 1, q: 'What does a sprite do while another one is talking?', a: ['It waits', 'It hides', 'It stops all', 'It talks too'], why: 'A wait block keeps it quiet until its turn.' },
    { l: 1, q: 'Two sprites have a green flag script. When do the scripts start?', a: ['At the same moment', 'One after the other', 'The first sprite first', 'Only when each is clicked'], why: 'One click starts every green flag script at once.' },
    { l: 1, q: 'What does overlap mean in a talk?', a: ['Two sprites speak at once', 'A sprite forgets its line', 'A line has too many words', 'A bubble has the wrong color'], why: 'Overlap means two things share the same time.' },
    { l: 1, q: 'Which rotation style keeps a character on its feet when it looks left?', a: ['left-right', 'all around', 'upside down', 'front layer'], why: 'left-right only mirrors the picture. all around would tip it over.' },
    { l: 2, q: 'The duck runs this. When does its second line begin?', code: 'when green flag clicked\nsay [Quack?] for 2 seconds\nwait 3 seconds\nsay [Quack!] for 2 seconds', a: ['At second 5', 'At second 3', 'At second 2', 'At second 7'], why: '2 seconds of talking and 3 of waiting: 2 + 3 = 5.' },
    { l: 2, q: 'The goat runs this. Which block comes first for the sheep that answers?', code: 'when green flag clicked\nsay [Who ate the hay?] for 3 seconds', a: ['wait 3 seconds', 'say for 3 seconds', 'wait 1 seconds', 'stop all'], why: 'The sheep has to listen for exactly as long as the goat talks.' },
    { l: 2, q: 'The owl talks from 0 to 2 and from 4 to 6. The bat runs this. What is wrong?', code: 'when green flag clicked\nwait 2 seconds\nsay [I was sleeping, you know] for 3 seconds', a: ['The bat talks into the second owl line', 'The bat starts too early', 'The bat never talks at all', 'Nothing, the talk is fine'], why: 'The bat talks from 2 to 5, but the owl begins again at 4.' },
    { l: 2, q: 'What does the sprite say 5 seconds after the click?', code: 'when green flag clicked\nwait 2 seconds\nsay [Yes] for 2 seconds\nsay [No] for 2 seconds\nsay [Maybe] for 2 seconds', prove: ["s('Cat').saying", 4.8], a: ['No', 'Yes', 'Maybe', 'Nothing'], why: 'Yes lasts from 2 to 4 and No from 4 to 6.' },
    { l: 2, q: 'Lion and mouse take turns with lines of 2 seconds. The lion begins. Which seconds belong to the second mouse line?', a: ['6 to 8', '4 to 6', '2 to 4', '8 to 10'], why: 'Lion 0 to 2, mouse 2 to 4, lion 4 to 6, mouse 6 to 8.' },
    { l: 3, q: 'You make the first line of the queen 5 seconds long, not 2. What must the king change?', code: 'when green flag clicked\nwait 2 seconds\nsay [As you wish.] for 2 seconds', a: ['The wait becomes 5 seconds', 'The say becomes 5 seconds', 'The wait becomes 3 seconds', 'The king changes nothing'], why: 'The king listens to the first line, so his wait must match its new length.' },
    { l: 3, q: 'Three sprites speak in a circle, 2 seconds each: A, B, C, A, B, C. How long does B wait between its two lines?', a: ['4 seconds', '2 seconds', '6 seconds', '8 seconds'], why: 'C and A speak in between: 2 + 2 = 4.' },
    { l: 3, q: 'Sprite A is done at second 9. Which last number makes sprite B begin its answer at second 9?', code: 'when green flag clicked\nwait 3 seconds\nsay [Really?] for 2 seconds\n// the missing wait goes here\nsay [I knew it!] for 2 seconds', a: ['wait 4 seconds', 'wait 9 seconds', 'wait 2 seconds', 'wait 5 seconds'], why: 'B has used 3 + 2 = 5 seconds. 9 - 5 = 4.' },
    { l: 3, q: 'Two sprites talk in turns. The first two lines fit, and all lines after that overlap by 1 second. Where do you look?', a: ['At the wait after the second line', 'At the first line of the talk', 'At the last block of both scripts', 'At the green flag blocks'], why: 'Everything before that point is right, so the first wrong number comes right after it.' },
    { l: 3, q: 'Which plan is easiest to fix when you change the talk later?', a: ['A time table with a start second for each line', 'Guessing the waits until it looks right', 'One long wait at the end of each script', 'Lines with no seconds and no waits at all'], why: 'With start seconds on paper you see at once which waits must change.' }
  ]
}
