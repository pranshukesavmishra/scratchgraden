export default {
  id: 'L1S4', title: 'Say hello', concept: 'Speech, thoughts and reading time',
  goals: ['I can choose between say and think.', 'I can give the reader enough time for each line.', 'I can join words and values into one sentence.'],
  hook: 'I will show you a sign for half a second. Could you read it? Good lines are useless if they vanish too soon.',
  explain: [
    "**say** shows a speech bubble. **think** shows a thought bubble with little circles. Use think for things the other characters must not hear.",
    "**say for 2 seconds** holds the script until the bubble is gone. Plain **say** does not wait: the bubble stays while the next blocks run, so a sprite can talk and walk at once. An empty say block clears it.",
    "Reading takes time. A good rule is 1 second for every 2 or 3 words. Read your line aloud slowly and count.",
    "**join** glues two pieces into one text. Scratch adds no space, so type the space yourself: join [Hello ] and [Ana] gives Hello Ana."
  ],
  why: 'Speech bubbles tell the player the story, the rules and the jokes. If the words are too fast or too long, people stop reading.',
  blocks: ['say () for () seconds', 'say ()', 'think () for () seconds', 'think ()', 'join () ()', 'current [year]', 'wait () seconds'],
  examples: [
    { title: 'Talk and walk', code: 'when green flag clicked\nsay [Follow me!]\nmove 30 steps\nwait 0.5 seconds\nmove 30 steps\nwait 0.5 seconds\nsay []', note: 'The bubble stays during the walk. The empty say makes it go away.' },
    { title: 'Out loud and in secret', code: 'when green flag clicked\nsay [What a lovely sweater!] for 2 seconds\nthink [It looks like a carpet.] for 2 seconds', note: 'Two bubbles, two meanings. Only the reader knows the thought.' },
    { title: 'A line that updates itself', code: 'when green flag clicked\nsay (join [The year is ] (current [year])) for 2 seconds', note: 'Next year this line will still be right.' }
  ],
  vocab: ['Speech bubble: shows what a sprite says aloud.', 'Thought bubble: shows what a sprite thinks.', 'Text: letters, words or sentences used as data.', 'Join: to glue two texts together.'],
  teach: ['Show the same line with say and with think. Ask how the story changes.', 'Set a six word line to 0.5 seconds, then to 3 seconds. Let the child choose a time that feels right and explain the rule.', 'Build say without seconds, then a move. The bubble stays. Ask how to clear it.', 'Join a text and the year. Leave out the space on purpose and let the child find the mistake.'],
  watch: ['Words stick together, like HelloAna. Add a space inside the first box, after the last letter.', 'A bubble never goes away, because plain say was used. End with an empty say block.', 'One bubble holds a whole paragraph. Cut it into two or three short lines.'],
  ask: ['When would you use think? For a secret, a plan or a feeling nobody else should hear.', 'How long should a line with six words stay? About 2 to 3 seconds.', 'How do you make a sprite talk while it walks? Use say without seconds, then move.'],
  support: 'Let the child tell the story aloud first. You write the lines down, and the child sorts them into say and think.',
  stretch: 'Write a scene where the thoughts always say the opposite of the speech. Keep every line under six words.',
  homework: 'Find a comic. Count one bubble with many words and one with few. Which one did you read first?',
  easy: {
    title: 'Penguin Tour Guide', story: 'You are the first visitor of the day. The guide knows the ice, but the guide is also very hungry.', how: 'Click the green flag and read along.',
    backdrops: ['Arctic'],
    sprites: [
      { name: 'Guide', from: 'Penguin 2', x: -130, y: -70, size: 85, rot: 'left-right', code: `
when green flag clicked
go to x: -130 y: -70
switch costume to [penguin2-a]
say [Hello, dear visitor!] for 2 seconds
say (join [Welcome to the ice in ] (current [year])) for 3 seconds
say [Please follow me.]
move 60 steps
wait 0.5 seconds
move 60 steps
wait 0.5 seconds
say []
switch costume to [penguin2-b]
say [We cannot fly, but we swim fast.] for 3 seconds
think [Is it lunch time yet?] for 2 seconds
say [Mind the slippery bit. Goodbye!] for 3 seconds` },
    ],
    steps: [
      { title: 'Say hello', do: 'Reset the place, then greet the visitor. Choose a time that lets you read the line twice.', code: 'say [Hello, dear visitor!] for 2 seconds' },
      { title: 'Use today', do: 'Join a text with the current year. Remember the space at the end of the text.', code: 'say (join [Welcome to the ice in ] (current [year])) for 3 seconds' },
      { title: 'Talk while you walk', do: 'Use say without seconds, move in two parts, then clear the bubble with an empty say.' },
      { title: 'One true fact', do: 'Tell one fact about penguins. Seven words need about 3 seconds.' },
      { title: 'A secret thought', do: 'Add a think block that shows how the guide really feels, then say goodbye.' }
    ],
    play: [['is', 's("Guide").saying === "Hello, dear visitor!"', 'greets first'], ['wait', 2.2], ['is', 'new RegExp("in [0-9]{4}$").test(s("Guide").saying)', 'joins the year with a space'], ['wait', 3.2], ['is', 's("Guide").saying === "Please follow me." && s("Guide").x > -130', 'talks while walking'], ['wait', 1], ['shot'], ['is', 's("Guide").x === -10 && s("Guide").saying.includes("swim fast")', 'tells a fact'], ['wait', 2.8], ['is', 's("Guide").saying === "Is it lunch time yet?"', 'thinks'], ['wait', 6], ['is', 's("Guide").saying === "" && !running()', 'ends with a clear stage']]
  },
  tough: {
    title: 'Secret Agent Briefing', story: 'A laptop wakes up in an empty room and speaks to Agent Fox. The agent must answer politely, think the truth, and be gone before the message ends.', how: 'Click the green flag and read. The laptop speaks, the fox answers, thinks, sneaks across the room and vanishes.',
    backdrops: ['Room 2'],
    sprites: [
      { name: 'Laptop', x: 5, y: -22, size: 50, sounds: ['Computer Beep', 'Disconnect'], code: `
when green flag clicked
wait 2 seconds
start sound [Computer Beep]
say [Good evening, Agent Fox.] for 2 seconds
wait 4 seconds
say (join [The secret code is tuna] (current [year])) for 3 seconds
wait 5 seconds
say [This message ends in 3] for 1 seconds
say [2] for 1 seconds
say [1] for 1 seconds
start sound [Disconnect]
say [Good luck.] for 2 seconds` },
      { name: 'Agent', from: 'Fox', x: -170, y: -115, size: 60, rot: 'left-right', sounds: ['Teleport2'], code: `
when green flag clicked
show
go to x: -170 y: -115
switch costume to [fox-a]
think [Quiet. Too quiet.] for 2 seconds
wait 2 seconds
switch costume to [fox-b]
say [Good evening, computer.] for 2 seconds
think [It knows my name!] for 2 seconds
wait 3 seconds
say (join [Tuna] (join (current [year]) [. Got it.])) for 2 seconds
think [Now I want tuna.] for 1 seconds
switch costume to [fox-a]
say [I was never here...]
move 80 steps
wait 0.5 seconds
move 80 steps
wait 0.5 seconds
move 80 steps
wait 0.5 seconds
move 80 steps
wait 0.5 seconds
say []
wait 2 seconds
start sound [Teleport2]
hide` }
    ],
    steps: [
      { title: 'Write the script on paper', do: 'Make two columns, laptop and agent. Mark each line S for say or T for think, and give it seconds by counting the words.' },
      { title: 'The laptop speaks', do: 'Wait 2 seconds, beep, and greet the agent. Leave gaps in its script where the fox will talk.' },
      { title: 'The agent answers', do: 'The fox says polite things and thinks the truth. Its answer must begin when the laptop is quiet.' },
      { title: 'The code word', do: 'Join a word and the current year into a code. The fox repeats it with a full stop and more words, so it needs a join inside a join.', code: 'say (join [Tuna] (join (current [year]) [. Got it.])) for 2 seconds' },
      { title: 'Sneak away', do: 'Use say without seconds so the bubble travels with the fox. Move in four parts with short waits, then clear it.' },
      { title: 'Vanish', do: 'The laptop counts 3, 2, 1. The fox hides right after the last number.' },
      { title: 'Ready for the next mission', do: 'A hidden sprite stays hidden, even after a new flag click. Put show at the top of the fox script.' }
    ],
    hints: ['Add up the seconds in both scripts and write the running total next to each line. The totals tell you who talks when.', 'If the fox stays invisible in the second run, the reset is missing one block.', 'The fox drags its bubble along only if the say block has no seconds.'],
    play: [['wait', 0.8], ['is', 's("Agent").saying === "Quiet. Too quiet." && s("Laptop").saying === ""', 'the agent thinks first'], ['wait', 2], ['is', 's("Laptop").saying === "Good evening, Agent Fox." && s("Agent").saying === ""', 'the laptop greets'], ['wait', 2], ['is', 's("Agent").saying === "Good evening, computer." && s("Laptop").saying === ""', 'the agent answers after the greeting'], ['wait', 4], ['is', 's("Laptop").saying.startsWith("The secret code is tuna2")', 'the code is joined'], ['shot'], ['wait', 3], ['is', 's("Agent").saying.startsWith("Tuna2") && s("Agent").saying.endsWith("Got it.") && s("Laptop").saying === ""', 'repeats the code'], ['wait', 3.4], ['is', 's("Agent").saying === "I was never here..." && s("Agent").x > -170', 'talks while sneaking'], ['wait', 5], ['is', '!s("Agent").visible && s("Laptop").saying === "Good luck."', 'vanishes after the countdown'], ['flag'], ['is', 's("Agent").visible && s("Agent").x === -170', 'comes back for the next mission']]
  },
  questions: [
    { l: 1, q: 'Which block shows a bubble with small circles under it?', a: ['think', 'say', 'join', 'wait'], why: 'The small circles mean the sprite is thinking, not talking.' },
    { l: 1, q: 'What does the join block do?', a: ['Glues two texts together', 'Joins two sprites', 'Makes two sprites talk', 'Connects two scripts'], why: 'join makes one text out of two pieces.' },
    { l: 1, q: 'How do you remove a bubble made by plain say?', a: ['Use a say block with an empty box', 'Use a wait block', 'Press the flag twice', 'Move the sprite'], why: 'Saying nothing clears the bubble.' },
    { l: 1, q: 'A line has eight words. Which time is best?', a: ['3 seconds', '0.5 seconds', '1 second', '20 seconds'], why: 'Count about 1 second for every 2 or 3 words.' },
    { l: 2, q: 'What does the bubble show?', code: 'when green flag clicked\nsay (join [rain] [bow])', prove: ["s('Cat').saying"], a: ['rainbow', 'rain bow', 'rain', 'join rain bow'], why: 'join adds no space, so the two parts touch.' },
    { l: 2, q: 'What does the sprite do while the bubble is up?', code: 'when green flag clicked\nsay [Look at me go!]\nmove 100 steps', a: ['It moves with the bubble', 'It waits 2 seconds, then moves', 'It stands still until you click', 'It moves and the bubble vanishes'], why: 'Plain say does not hold the script, so the move runs at once.' },
    { l: 2, q: 'How do you fix the missing space?', code: 'say (join [Good morning,] [captain]) for 2 seconds', a: ['Add a space after the comma', 'Add a second say block', 'Make the time longer', 'Put a wait between the words'], why: 'The space must be typed inside one of the boxes.' },
    { l: 2, q: 'Which bubble do you see after 3 seconds?', code: 'when green flag clicked\nsay [A] for 2 seconds\nthink [B] for 2 seconds\nsay [C] for 2 seconds', prove: ["s('Cat').saying", 2.9], a: ['B', 'A', 'C', 'A and B'], why: 'A lasts from 0 to 2 and B from 2 to 4. A sprite has one bubble at a time.' },
    { l: 2, q: 'A spy lies to the guard, and the reader should know the truth. What do you use?', a: ['say for the lie, think for the truth', 'think for the lie, say for the truth', 'say for both, one after the other', 'join to put both in one bubble'], why: 'Speech is heard by all. Thoughts are only for the reader.' },
    { l: 3, q: 'What does the bubble show?', code: 'when green flag clicked\nsay (join [Bus ] (join [7] [ is late]))', prove: ["s('Cat').saying"], a: ['Bus 7 is late', 'Bus7 is late', '7 is late Bus', 'Bus join 7 is late'], why: 'The inner join makes 7 is late. The outer join puts Bus and a space in front.' },
    { l: 3, q: 'The bubble flashes and nobody can read it. Why?', code: 'when green flag clicked\nsay [Beware of the wet paint!]\nsay []', a: ['Plain say does not wait', 'The line has too many words', 'The second say needs a time', 'think should be used instead'], why: 'The empty say runs right away. Use say for 2 seconds, or put a wait in between.' },
    { l: 3, q: 'A line must stay while a sprite walks for 4 seconds, then vanish. Which plan works?', a: ['say, walk, then an empty say', 'say for 4 seconds, then walk', 'walk, then say for 4 seconds', 'an empty say, walk, then say'], why: 'Plain say lets the walk run under the bubble. The empty say clears it at the end.' },
    { l: 3, q: 'How many seconds after the click does the sprite say Bye?', code: 'when green flag clicked\nsay [Hi] for 1.5 seconds\nsay [Nice hat]\nwait 2 seconds\nthink [Not really] for 0.5 seconds\nsay [Bye]', a: ['4', '2', '3.5', '2.5'], why: 'Plain say takes no time: 1.5 + 2 + 0.5 = 4.' },
    { l: 3, q: 'Your project shows the line Happy 2026 and must stay right next year. What is best?', a: ['Join the text and the year block', 'Type a new number every January', 'Remove the number from the line', 'Use think in place of say'], why: 'The current year block gives the real year each time the script runs.' }
  ]
}
