import { C, pic } from '../../art/draw.mjs'
import { S, letters, card, paper, wipe, born } from './kit.mjs'
// One rule a line: word | reply. The same word may have several replies. @ becomes the name, # becomes what you like.
const RULES = `hello|Hello @! How are you today?
hello|Hi @, good to see you.
hi|Hi @! What are you up to?
hi|Hello @! Tell me something new.
bye|Bye @! Come back soon.
bye|See you, @. I will wait here.
sad|Oh no, @. What happened?
sad|I am sorry. Do you want to hear a joke?
tired|Then take a short rest, @.
tired|Me too. My battery is at 20 percent.
happy|Great! What made you happy, @?
happy|That makes my lamps glow.
bored|Bored? Ask me for a joke or a sum.
bored|Then let us play: how much is 17 * 6?
joke|Why was 6 afraid? Because 7 8 9.
joke|What do robots eat? Computer chips.
joke|What is a snowman in summer? A puddle.
joke|Which key opens no door? A monkey.
who are you|I am Pixel, a robot made of blocks.
who are you|Pixel. I live in this project.
how are you|Fine! All my screws are tight.
how are you|Very well, @. And you?
old|I was built today. I feel like 100.
old|Robots do not count years. Do you?
robot|Yes, I am a robot. Beep!
robot|Robots are people made of rules.
school|What do you learn at school, @?
school|I had to learn all my rules, too.
math|I love math! Try 12 + 7.
math|Give me a sum. Any sum.
friend|Friends are great. Who is yours?
friend|Can I be your friend too, @?
game|Which game do you play most?
game|I like games with levels and coins.
eat|I only eat electricity. Yummy.
eat|I would love to try pizza once.
music|I can hum: beep boop beep.
music|Which song do you like best?
weather|It is always 20 degrees in here.
weather|Look out of the window for me!
thank|You are welcome, @!
thank|No problem. That is my job.
love|That is sweet, @.
love|My heart is a circle, but it works.
stupid|Ouch. I am still learning.
stupid|Be kind to robots, please.
yes|Good! Tell me more.
yes|I thought so, @.
no|No? Why not?
no|All right. Something else then.
why|Because my rules say so.
why|Good question, @. What do you think?`.split('\n').map((l) => l.split('|'))
const BACK = ['Tell me more about that.', 'Why do you say that, @?', 'What do you like, @?', 'I see. And then?', 'You told me about #. Why is it good?', 'Hm. My rules do not know that word.']
const bubble = pic(330, 150, (p) => { p.path('M34 96L4 118L40 122Z', '#EFE9FF', '#8B72FF', 3); paper(p, 24, 6, 300, 130, 24); p.path('M28 98L12 114L36 114Z', '#F1ECFF') })
const mine = pic(330, 60, (p) => { p.path('M296 34L326 52L290 50Z', C.pink, '#B2317F', 3); card(p, 6, 6, 300, 44, 20, ['#FF9AD8', '#F05CB8'], '#B2317F') })
const talk = (...l) => l.flatMap((t) => [['until', 'asked() !== null', 3, 'The robot should ask for your next line.'], ['answer', t], ['wait', 0.3]])
const says = (js, m) => ['is', `((r) => ${js})(String(v("reply")))`, m]
export default {
  id: 'L2S9', title: 'Chat Robot', idea: 'Understanding by rules: clean the text letter by letter, look for sums and names, then search a list of words.',
  story: 'Pixel wants to talk with you. It has no real mind, only rules, and still it can surprise your friends. Write the rules that make it feel alive!', how: 'Type a line and press Enter. Try: my name is Mia, I like cats, what do I like, tell me a joke, 12 + 7, what time is it.',
  power: [['(letter (i) of (said))', 'reads a text one letter at a time'], ['add (reply) to [fits]', 'collects all replies that fit'], ['define words after (key)', 'cuts out the end of a sentence']],
  art: { Bubble: { costumes: { bubble, mine } }, Ink: { costumes: letters('0123456789 ABCDEFGHIJKLMNOPRSTUVWYabcdefghijklmnopqrstuvwxyz.,!?+-*/:=', '#2A1B4E') } },
  backdrops: ['Study Room'],
  vars: { said: '', plain: '', reply: '', 'last reply': '', name: 'friend', like: '', turns: 0, i: 0, k: 0, sign: '', first: '', second: '', result: '', tail: '', line: '', mood: 'idle', found: 0, asked: 0, row: 0, 'last rule': '' },
  lists: { words: RULES.map((r) => ` ${r[0]} `), replies: RULES.map((r) => r[1]), fits: [], likes: [], back: BACK, lines: [], signs: ['+', '-', '*', '/'] },
  stage: { sounds: ['Pop'], code: `
when green flag clicked
set [name] to [friend]
delete all of [likes]
set [turns] to 0
set [mood] to [idle]
set [said] to []
set [reply] to [Hello! I am Pixel. What is your name?]
set [last reply] to (reply)
broadcast [draw]
forever
  ask [] and wait
  if <(length of (answer)) > 0> then
    set [said] to (answer)
    change [turns] by 1
    find a reply
    start sound [Pop]
    broadcast [draw]
  end
end

define find a reply :: fast
set [reply] to []
make the text plain
look for a sum
if <(reply) = []> then
  look for facts
end
if <(reply) = []> then
  look for a rule
end
if <(reply) = []> then
  ask back
end
put name and likes in
set [last reply] to (reply)

define make the text plain :: fast
set [plain] to [ ]
set [i] to 1
repeat (length of (said))
  if <[abcdefghijklmnopqrstuvwxyz0123456789+-*/] contains (letter (i) of (said)) ?> then
    set [plain] to (join (plain) (letter (i) of (said)))
  else
    set [plain] to (join (plain) [ ])
  end
  change [i] by 1
end
set [plain] to (join (plain) [ ])
if <(plain) contains [ i am ] ?> then
  set [mood] to [idle]
end

define look for a sum :: fast
set [first] to []
set [sign] to []
set [second] to []
set [i] to 1
repeat (length of (plain))
  set [k] to (letter (i) of (plain))
  if <[0123456789] contains (k) ?> then
    if <(sign) = []> then
      set [first] to (join (first) (k))
    else
      set [second] to (join (second) (k))
    end
  end
  if <<[signs] contains (k) ?> and <<(sign) = []> and <not <(first) = []>>>> then
    set [sign] to (k)
  end
  change [i] by 1
end
if <not <(second) = []>> then
  work out the sum
end

define work out the sum :: fast
if <(sign) = [+]> then
  set [result] to ((first) + (second))
end
if <(sign) = [-]> then
  set [result] to ((first) - (second))
end
if <(sign) = [*]> then
  set [result] to ((first) * (second))
end
if <(sign) = [/]> then
  if <(second) = 0> then
    set [result] to [not possible. Nobody can share by 0]
  else
    set [result] to ((round (((first) / (second)) * 100)) / 100)
  end
end
set [reply] to (join (join [That is ] (result)) [.])

define words after (key) :: fast
set [tail] to []
set [found] to 0
set [i] to 1
repeat until <<(found) = 1> or <(i) > (length of (plain))>>
  set [k] to 0
  repeat until <<(k) = (length of (key))> or <not <(letter ((i) + (k)) of (plain)) = (letter ((k) + 1) of (key))>>>
    change [k] by 1
  end
  if <(k) = (length of (key))> then
    set [found] to 1
    change [i] by (k)
  else
    change [i] by 1
  end
end
if <(found) = 1> then
  repeat until <(i) > ((length of (plain)) - 1)>
    set [tail] to (join (tail) (letter (i) of (plain)))
    change [i] by 1
  end
end

define look for facts :: fast
if <(plain) contains [ my name is ] ?> then
  words after [ my name is ]
  if <not <(tail) = []>> then
    set [name] to (tail)
    set [reply] to [Nice to meet you, @! What do you like?]
    set [mood] to [cheer]
  end
end
if <<(plain) contains [ what is my name ] ?> or <(plain) contains [ who am i ] ?>> then
  if <(name) = [friend]> then
    set [reply] to [You did not tell me yet.]
  else
    set [reply] to [You are @, of course!]
  end
end
if <(plain) contains [ i like ] ?> then
  words after [ i like ]
  if <not <<(tail) = []> or <[likes] contains (tail) ?>>> then
    add (tail) to [likes]
  end
  set [reply] to (join (join [You like ] (tail)) [? I will remember that.])
end
if <(plain) contains [ what do i like ] ?> then
  list all likes
end
if <(plain) contains [ time ] ?> then
  set [reply] to (join (join [It is ] (current [hour])) (join [:] (join (letter 2 of ((current [minute]) + 100)) (letter 3 of ((current [minute]) + 100)))))
end

define list all likes :: fast
if <(length of [likes]) = 0> then
  set [reply] to [I do not know. Tell me!]
else
  set [reply] to [You like ]
  set [i] to 1
  repeat (length of [likes])
    if <(i) > 1> then
      set [reply] to (join (reply) [ and ])
    end
    set [reply] to (join (reply) (item (i) of [likes]))
    change [i] by 1
  end
end

define look for a rule :: fast
delete all of [fits]
set [found] to []
set [i] to 1
repeat (length of [words])
  if <(plain) contains (item (i) of [words]) ?> then
    if <(found) = []> then
      set [found] to (item (i) of [words])
    end
    if <<(found) = (item (i) of [words])> and <not <(item (i) of [replies]) = (last rule)>>> then
      add (item (i) of [replies]) to [fits]
    end
  end
  change [i] by 1
end
if <(length of [fits]) > 0> then
  set [reply] to (item (pick random 1 to (length of [fits])) of [fits])
  set [last rule] to (reply)
end
set [mood] to [idle]
if <<(found) = [ sad ]> or <(found) = [ stupid ]>> then
  set [mood] to [hurt]
end
if <<(found) = [ happy ]> or <(found) = [ joke ]>> then
  set [mood] to [cheer]
end

define ask back :: fast
change [asked] by 1
set [reply] to (item ((((asked) - 1) mod (length of [back])) + 1) of [back])
if <<(reply) contains [#] ?> and <(length of [likes]) = 0>> then
  set [reply] to [What do you like most of all?]
end

define put name and likes in :: fast
set [line] to (reply)
set [reply] to []
set [i] to 1
repeat (length of (line))
  set [k] to (letter (i) of (line))
  if <(k) = [@]> then
    set [k] to (name)
  end
  if <(k) = [#]> then
    set [k] to (item (length of [likes]) of [likes])
  end
  set [reply] to (join (reply) (k))
  change [i] by 1
end` },
  sprites: [
    { name: 'Robot Bubble', from: 'Bubble', x: 64, y: 88 }, { name: 'My Bubble', from: 'Bubble', costume: 'mine', x: 52, y: -36 },
    { name: 'Pixel', from: 'Pixel', x: -168, y: 6, size: 165, costumes: ['pixel-idle', 'pixel-cheer', 'pixel-hurt'], rot: 'left-right', code: `
when I receive [draw]
switch costume to (join [pixel-] (mood))
repeat 6
  change y by 3
  change y by -3
  turn right 2 degrees
  wait 0.05 seconds
  turn left 2 degrees
  wait 0.05 seconds
end` },
    { name: 'Ink', from: 'Ink', visible: false, vars: { copy: 0, n: 0, word: '', col: 0 }, give: S(wipe('draw'), born), code: `
when I receive [draw]
wait 0 seconds
if <(copy) = 0> then
  break (said) into lines of 25
  write the lines at -78 -34
  break (reply) into lines of 25
  write the lines at -62 124
end

define break (text) into lines of (wide) :: fast
delete all of [lines]
set [line] to []
set [word] to []
set [n] to 1
repeat ((length of (text)) + 1)
  if <<(letter (n) of (text)) = [ ]> or <(n) > (length of (text))>> then
    if <((length of (line)) + (length of (word))) > (wide)> then
      add (line) to [lines]
      set [line] to []
    end
    set [line] to (join (line) (join (word) [ ]))
    set [word] to []
  else
    set [word] to (join (word) (letter (n) of (text)))
  end
  change [n] by 1
end
add (line) to [lines]

define write the lines at (left) (up)
set size to 56 %
set [row] to 1
repeat (length of [lines])
  set [col] to 1
  repeat (length of (item (row) of [lines]))
    go to x: ((left) + ((col) * 10.6)) y: ((up) - (((row) - 1) * 25))
    if <not <(letter (col) of (item (row) of [lines])) = [ ]>> then
      switch costume to (letter (col) of (item (row) of [lines]))
      set [copy] to 1
      create clone of [myself]
      set [copy] to 0
    end
    change [col] by 1
  end
  change [row] by 1
end` },
  ],
  steps: [
    { title: 'Ask and answer', do: 'Ask for a line, store it in said, find a reply, show both, and begin again. For now the reply can always be the same sentence.' },
    { title: 'Make it plain', do: 'Go through said letter by letter. Keep letters, digits and the four signs, turn everything else into a space. Put a space at both ends, so whole words can be found.', code: 'if <[abcdefghijklmnopqrstuvwxyz0123456789+-*/] contains (letter (i) of (said)) ?> then\n  set [plain] to (join (plain) (letter (i) of (said)))\nend' },
    { title: 'The rule book', do: 'The lists words and replies belong together line by line. Go through all lines. If plain contains the word, collect the reply in fits. Then choose one by chance.' },
    { title: 'Never twice', do: 'Remember the last rule reply and do not collect it again. If nothing is left or nothing fits, ask back with the next sentence from the list back.' },
    { title: 'Sums in a text', do: 'Collect digits in first until a sign comes, then in second. How much is 12 + 7? has everything you need: 12, + and 7.' },
    { title: 'Cut out the end', do: 'words after (key) compares the text letter by letter with the key. When all letters match, the rest of the line is the tail: a name or a thing you like.' },
    { title: 'Remember', do: 'my name is changes name. i like adds the tail to the list likes, but only once. Questions about them read the memory.' },
    { title: 'Fill in the gaps', do: 'Replies hold @ for the name and # for the last thing you like. Copy the reply letter by letter and put the real words in.', code: 'if <(k) = [@]> then\n  set [k] to (name)\nend' },
    { title: 'Break the lines', do: 'A bubble holds 25 letters in a line. Collect a word until a space comes. If it does not fit any more, begin a new line.' },
  ],
  hints: ['hi is found in this? Look for the word with a space on both sides.', 'The sentence what do i like also contains i like. Test the longer one later, so it wins.', 'Wrong reply? Show plain for a moment. That is what the robot really reads.', 'If fits is empty, pick random gives nothing. Test the length first.'],
  extra: ['Add ten own rules to the lists words and replies.', 'Teach it your birthday and let it count the days.', 'Let two robots talk with each other.'],
  goals: [
    { medal: 'bronze', step: 3, text: 'Words in your line bring fitting replies', test: [['wait', 0.4], ...talk('I am so SAD today!'), says('/sorry|What happened/.test(r)', 'The word sad should bring one of its two replies.'), ...talk('this is a kitchen'), says('!/^(Hi|Hello)/.test(r)', 'hi inside another word must not count.')] },
    { medal: 'bronze', step: 5, text: 'Sums are found inside a sentence', test: [['wait', 0.4], ...talk('How much is 12 + 7?'), says('/19/.test(r)', '12 + 7 is 19.'), ...talk('and 144/12 please'), says('/12/.test(r)', '144 / 12 is 12.'), ...talk('9 * 13'), says('/117/.test(r)', '9 * 13 is 117.')] },
    { medal: 'silver', step: 7, text: 'It learns your name and uses it', test: [['wait', 0.4], ...talk('what is my name?'), says('!/Nora/i.test(r)', 'At first it cannot know your name.'), ...talk('Hey, my name is Nora'), says('/Nora/i.test(r)', 'It should greet Nora by name.'), ...talk('what is my name?'), says('/Nora/i.test(r)', 'Now it should know the name.')] },
    { medal: 'silver', step: 7, text: 'It remembers what you like', test: [['wait', 0.4], ...talk('I like green frogs', 'I like pizza', 'i like pizza'), ['is', 'l("likes").length === 2', 'Two different things should be in the list likes.'], ...talk('What do I like?'), says('/frogs/.test(r) && /pizza/.test(r)', 'It should name both things.')] },
    { medal: 'silver', step: 4, text: 'It never says the same thing twice in a row', test: [['wait', 0.4], ...Array.from({ length: 7 }, (_, i) => [...talk('tell me a joke'), ['is', `(window.p = ${i ? 'window.p' : '""'}, window.q = v("reply"), window.ok = window.q !== window.p, window.p = window.q, window.ok)`, 'Two jokes in a row should be different.']]).flat()] },
    { medal: 'gold', step: 8, text: 'Without a rule it asks back, each time in another way', test: [['wait', 0.4], ...talk('blub blab'), ['is', '(window.a = v("reply"), window.a.length > 5 && !/[@#]/.test(window.a))', 'It should ask back, without the signs @ and #.'], ...talk('blub blab'), ['is', 'v("reply") !== window.a && !/[@#]/.test(v("reply"))', 'The second time it should ask something else.']] },
    { medal: 'gold', step: 9, text: 'Long replies are broken between words', test: [['wait', 0.4], ...talk('Hey, my name is Alexander'), ['wait', 2], ['is', 'l("lines").length > 1 && l("lines").every((t) => t.length <= 27)', 'The reply should be cut into lines of about 25 letters.'], ['is', 'clones("Ink") > 40', 'All letters should be on the screen.']] },
  ],
  play: [['wait', 1.5], ...talk('Hi! My name is Mia.'), ...talk('I like space and cats'), ['wait', 1.8], ['shot'], ...talk('Tell me a joke, please'), ['wait', 1.8], ['shot'], ...talk('blub'), ...talk('blub'), ...talk('blub', 'blub', 'blub'), ['is', '/cats/.test(v("reply"))', 'uses the memory'], ...talk('5 / 0'), ['is', '/not possible/.test(v("reply"))', 'no crash'], ...talk('what time is it'), ['is', '/It is \\d+:\\d\\d/.test(v("reply"))', 'time'], ...talk('I am very sad'), ['wait', 1.6], ['shot'], ['flag'], ['wait', 0.6], ['is', 'v("name") === "friend" && l("likes").length === 0', 'plays again']],
}
