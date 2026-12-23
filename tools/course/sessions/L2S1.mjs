const pal = (n, from, x, size, costumes) => ({ name: 'Friend ' + n, from, x, y: -80, size, costumes, code: `
when green flag clicked
forever
  if <(friends) < ${n}> then
    hide
  else
    show
    say ([floor] of ((slices) / (friends)))
  end
end` })
const item = (name, from, x, y, size, price, extra = {}) => ({ name, from, x, y, size, ...extra, vars: { seen: 0, want: 0, count: 0 }, sounds: ['Coin', 'Oops'], code: `
when green flag clicked
set [seen] to 0
say []
wait 0.1 seconds
forever
  wait until <not <(seen) = (customer)>>
  set [seen] to (customer)
  set [count] to 0
  set [want] to (pick random 1 to 3)
  change [missing] by (want)
  say (join (count) (join [ of ] (want)))
end

when this sprite clicked
if <(count) < (want)> then
  start sound [Coin]
  change [count] by 1
  change [subtotal] by ${price}
  say (join (count) (join [ of ] (want)))
  change [missing] by -1
else
  start sound [Oops]
  change [mistakes] by 1
end` })
export default {
  id: 'L2S1', title: 'Math in code', concept: 'Operators, nesting, rounding and mod',
  goals: ['I can put one operator block inside another in the right order.', 'I can round a price to two decimal places.', 'I can share things fairly with floor and find the rest with mod.'],
  hook: 'You buy three things, there is a discount, and you pay with a ten dollar bill. The till knows your change before you have closed your wallet. Which sums did it just do, and in which order?',
  explain: [
    "The four round blocks **+**, **-**, * and / each work out one step. For longer sums you put one inside another. Scratch always works out the **innermost block first**. There is no rule about times before plus: the nesting decides everything.",
    "**mod** gives the rest of a division: 17 mod 5 is 2, because 5 fits three times and 2 are left. Its partner is **floor**, which cuts off the decimals: the floor of 17 / 5 is 3. Together they share anything: floor says how many each one gets, mod says what is left on the plate.",
    "Computers sometimes make tiny errors with decimals. In Scratch, 0.1 + 0.2 shows 0.30000000000000004. To **round** to cents, multiply by 100, round, and divide by 100 again."
  ],
  why: 'Prices, damage, speed bonuses, clocks and averages are all small sums hidden inside a program.',
  blocks: ['() + ()', '() - ()', '() * ()', '() / ()', '() mod ()', 'round ()'],
  examples: [
    { title: 'Nesting decides the order', code: 'set [a] to (((2) + (3)) * 4)\nset [b] to ((2) + ((3) * 4))\nsay (join (a) (join [ and ] (b)))', note: 'The same numbers give 20 and 14.' },
    { title: 'Round to two decimals', code: 'set [price] to 4.3789\nset [price] to ((round ((price) * 100)) / 100)\nsay (price)', note: '437.89 becomes 438, and then 4.38.' },
    { title: 'Minutes and seconds', code: 'set [time] to 135\nset [minutes] to ([floor] of ((time) / 60))\nset [rest] to ((time) mod 60)\nsay (join (minutes) (join [:] (rest)))', note: '135 seconds are 2 minutes and 15 seconds.' }
  ],
  vocab: ['Operator: a block that works something out and gives back the answer.', 'Nesting: placing one block inside another.', 'mod: the rest that is left after dividing.', 'floor: round down to a whole number.'],
  teach: ['Write 2 + 3 * 4 on the board. Build it in both ways and let the blocks answer. Ask which block is worked out first.', 'Share 17 counters among 5 children. Name the two results: 3 each, and 2 left over. Then click the floor and mod blocks.', 'Click 0.1 + 0.2 and enjoy the surprise. Build the rounding recipe step by step.', 'Build the discount as one long nested block, then split it into two variables. Which one is easier to check?'],
  watch: ['The bracket is on the wrong side: total minus total times 0.1 is not the same as (total minus total) times 0.1. Click the inner block alone to see its value.', 'The child uses round to share things, and somebody gets a slice that does not exist. Sharing needs floor.', 'The number is rounded to a whole dollar. Multiply by 100 before rounding.'],
  ask: ['Which part of a nested block is worked out first? The innermost one.', 'What is 20 mod 6? 2, because three sixes are 18.', 'How do you round to one decimal place? Times 10, round, divided by 10.'],
  support: 'Draw the nested sum as boxes inside boxes on paper. The child writes a result on each box, from the inside to the outside, before building it.',
  stretch: 'Let the till give exact coins: how many quarters, dimes, nickels and pennies are in the change?',
  homework: 'Find three real prices at home or in a flyer. Work out the total with a 10 percent discount on paper, then check it with your blocks.',
  easy: {
    title: 'Pizza Splitter', story: 'The pizza oven is broken, so the party has melon slices instead. Everybody must get the same number, and the dog gets the rest.', how: 'Up and down change the number of slices. Left and right change the number of friends.',
    backdrops: ['Woods And Bench'], vars: { slices: 14, friends: 4 }, show: ['slices', 'friends'],
    stage: { code: `
when green flag clicked
set [slices] to 14
set [friends] to 4

when [up arrow] key pressed
if <(slices) < 40> then
  change [slices] by 1
end

when [down arrow] key pressed
if <(slices) > 0> then
  change [slices] by -1
end

when [right arrow] key pressed
if <(friends) < 5> then
  change [friends] by 1
end

when [left arrow] key pressed
if <(friends) > 1> then
  change [friends] by -1
end` },
    sprites: [
      { name: 'Melon', from: 'Watermelon', x: -30, y: 80, size: 130, costumes: ['watermelon-b'] },
      pal(1, 'Pico', -180, 50, ['pico-a']), pal(2, 'Giga', -95, 38, ['giga-a']), pal(3, 'Nano', -10, 55, ['nano-a']), pal(4, 'Tera', 75, 55, ['tera-a']), pal(5, 'Gobo', 160, 60, ['gobo-a']),
      { name: 'Dog', from: 'Dog2', x: 185, y: 0, size: 60, rot: 'left-right', dir: -90, costumes: ['dog2-a'], code: `
when green flag clicked
forever
  if <((slices) mod (friends)) = 0> then
    say [Nothing for me?]
  else
    say (join [My rest: ] ((slices) mod (friends)))
  end
end` }
    ],
    steps: [
      { title: 'Two numbers', do: 'On the stage, let the four arrow keys change slices and friends. Test the limits first, so friends can never become 0.', code: 'if <(friends) > 1> then\n  change [friends] by -1\nend' },
      { title: 'A fair share', do: 'Friend 1 always says how many whole slices each one gets: divide, then round down with floor.' },
      { title: 'Who is here', do: 'Each friend shows only when the number of friends is big enough. Friend 3 hides if friends is less than 3.' },
      { title: 'The rest', do: 'The dog says slices mod friends. If it is 0, the dog complains.' },
      { title: 'Check your math', do: 'Try 14 slices with 4 friends, then 15 with 5. Say the answer before you press the key.' }
    ],
    play: [['is', 's("Friend 1").saying == "3" && s("Dog").saying === "My rest: 2" && !s("Friend 5").visible', '14 shared by 4'], ['shot'], ['key', 'right arrow'], ['is', 's("Friend 5").visible && s("Friend 1").saying == "2" && s("Dog").saying === "My rest: 4"', '14 shared by 5'], ['key', 'up arrow'], ['wait', 0.1], ['is', 's("Friend 2").saying == "3" && s("Dog").saying.includes("Nothing")', '15 shared by 5'], ...Array(6).fill(['key', 'left arrow']), ['is', 'v("friends") === 1 && s("Friend 1").saying == "15"', 'friends never gets to 0'], ['flag'], ['is', 'v("slices") === 14 && v("friends") === 4', 'resets']]
  },
  tough: {
    title: 'Shop Till', story: 'Three customers, four products and a till that you have to program. Orders above 10 dollars get 10 percent off, and nobody accepts a wrong cent.', how: 'Click the products until every order is complete. The till works out the discount, the bill the customer pays with, and the change.',
    backdrops: ['Room 1'], vars: { customer: 0, subtotal: 0, missing: 0, mistakes: 0, total: 0, paid: 0, change: 0, sales: 0 }, show: ['subtotal', 'missing', 'mistakes', 'sales'],
    sprites: [
      item('Apple', 'Apple', -150, 40, 75, 0.75), item('Muffin', 'Muffin', -55, 40, 52, 2.5, { costumes: ['muffin-a'] }),
      item('Milk', 'Milk', 45, 40, 55, 3.2, { costumes: ['milk-a'] }), item('Bananas', 'Bananas', 140, 40, 65, 1.45),
      { name: 'Shopper', from: 'Characters 2', x: 180, y: -85, size: 55, code: `
when green flag clicked
switch costume to [character2-a]
forever
  wait until <(missing) = 0>
  wait until <(missing) > 0>
  next costume
end` },
      { name: 'Clerk', from: 'Retro Robot', x: -170, y: -100, size: 75, costumes: ['Retro Robot a', 'Retro Robot b'], sounds: ['Tada', 'Coin'], code: `
when green flag clicked
set [sales] to 0
set [mistakes] to 0
set [customer] to 0
set [change] to 0
repeat 3
  set [subtotal] to 0
  set [missing] to 0
  change [customer] by 1
  say (join [Customer ] (join (customer) [, coming up!]))
  wait 0.5 seconds
  wait until <(missing) = 0>
  if <(subtotal) > 10> then
    set [total] to ((round ((subtotal) * 90)) / 100)
  else
    set [total] to ((round ((subtotal) * 100)) / 100)
  end
  set [paid] to (([ceiling] of ((total) / 10)) * 10)
  set [change] to ((round (((paid) - (total)) * 100)) / 100)
  start sound [Coin]
  switch costume to [Retro Robot b]
  say (join [Total: $] (total)) for 2 seconds
  say (join [You paid $] (join (paid) (join [. Change: $] (change)))) for 2 seconds
  say (join [That is ] (join ([floor] of ((change) / 5)) (join [ five and $] ((round (((change) mod 5) * 100)) / 100)))) for 2 seconds
  switch costume to [Retro Robot a]
  set [sales] to ((round (((sales) + (total)) * 100)) / 100)
end
start sound [Tada]
say (join [Average sale: $] ((round (((sales) / 3) * 100)) / 100))` }
    ],
    steps: [
      { title: 'An order', do: 'Each product picks a random want from 1 to 3 for each new customer and adds it to missing. It shows "0 of 2" above itself.' },
      { title: 'Ring it up', do: 'A click counts up, adds the price to subtotal and takes 1 from missing. A click too many is a mistake.' },
      { title: 'The discount', do: 'When missing is 0, work out the total. Above 10 dollars the customer pays 90 percent. Round to cents in both cases.', code: 'set [total] to ((round ((subtotal) * 100)) / 100)' },
      { title: 'Pay with bills', do: 'Customers pay with ten dollar bills only. How many are needed? Divide by 10, round up with ceiling, and multiply by 10.' },
      { title: 'Change', do: 'Change is paid minus total, rounded again. Use floor and mod to tell how many fives are in it and what is left.' },
      { title: 'Three customers', do: 'Repeat everything for three customers and add up the sales. At the end, say the average sale.' }
    ],
    hints: ['90 percent in cents is subtotal * 90. Round that, then divide by 100. You save one block.', 'Keep total, paid and change in their own variables. One giant block is hard to check.', 'The products notice a new customer because the number in customer is no longer the one they have seen.'],
    play: [['wait', 0.6], ['is', 'v("customer") === 1 && v("missing") >= 4 && v("missing") <= 12', 'an order is there'], ['shot'], ['click', 'Apple'], ['is', 'v("subtotal") === 0.75 && s("Apple").saying.startsWith("1 of")', 'adds the price'], ['click', 'Apple'], ['click', 'Apple'], ['click', 'Apple'], ['is', 'v("mistakes") >= 1', 'too many is a mistake'], ['set', 'subtotal', 21.35], ['set', 'missing', 0], ['wait', 0.2], ['is', 'v("total") === 19.22 && v("paid") === 20 && v("change") === 0.78', 'discount, bills and change'], ['wait', 2.2], ['is', 's("Clerk").saying === "You paid $20. Change: $0.78"', 'tells the change'], ['wait', 4.6], ['is', 'v("customer") === 2 && v("sales") === 19.22', 'next customer'], ['set', 'subtotal', 10], ['set', 'missing', 0], ['wait', 0.2], ['is', 'v("total") === 10 && v("change") === 0', 'exactly 10 dollars gets no discount'], ['wait', 7], ['set', 'subtotal', 2.95], ['set', 'missing', 0], ['wait', 6.5], ['is', 's("Clerk").saying === "Average sale: $10.72"', 'average'], ['flag'], ['wait', 0.6], ['is', 'v("sales") === 0 && v("customer") === 1 && v("mistakes") === 0', 'opens again']]
  },
  questions: [
    { l: 1, q: 'What does mod tell you?', a: ['The rest after dividing', 'The bigger of two numbers', 'The average of two numbers', 'The number without a sign'], why: '17 mod 5 is 2: five fits three times and 2 are left.' },
    { l: 1, q: 'Which part of a nested sum does Scratch work out first?', a: ['The innermost block', 'The block on the left', 'Every times block', 'The biggest number'], why: 'A block needs the values inside it before it can give an answer.' },
    { l: 1, q: 'What is the floor of 7.9?', a: ['7', '8', '7.5', '9'], why: 'floor always goes down to a whole number.' },
    { l: 1, q: 'You share 23 marbles equally among 4 children. Which block says how many are left over?', a: ['23 mod 4', '23 / 4', '23 - 4', 'round 23'], why: 'Each child gets 5 and 23 mod 4 is 3.' },
    { l: 2, q: 'What is result?', code: 'set [result] to (((10) - (4)) * ((1) + (2)))', prove: ['v("result")'], a: ['18', '8', '4', '32'], why: 'Both inner blocks come first: 6 times 3.' },
    { l: 2, q: 'What is result?', code: 'set [n] to 7.456\nset [result] to ((round ((n) * 10)) / 10)', prove: ['v("result")'], a: ['7.5', '7.46', '7', '74.6'], why: '74.56 is rounded to 75, and 75 / 10 is 7.5.' },
    { l: 2, q: 'What is rest?', code: 'set [seconds] to 200\nset [rest] to ((seconds) mod 60)', prove: ['v("rest")'], a: ['20', '3', '140', '60'], why: 'Three minutes are 180 seconds, so 20 are left.' },
    { l: 2, q: 'A game has 3 lanes. Which value can (count) mod 3 never have, if count is 0, 1, 2, 3 and so on?', a: ['3', '0', '1', '2'], why: 'The rest is always smaller than the number you divide by.' },
    { l: 2, q: 'What is even at the end?', code: 'set [even] to 0\nset [i] to 1\nrepeat 9\n  if <((i) mod 2) = 0> then\n    change [even] by 1\n  end\n  change [i] by 1\nend', prove: ['v("even")'], a: ['4', '5', '9', '2'], why: 'From 1 to 9 the even numbers are 2, 4, 6 and 8.' },
    { l: 3, q: 'A jacket costs 60 dollars and is 25 percent off. Which block gives the new price?', a: ['(60) * 0.75', '(60) - 25', '(60) * 0.25', '(60) / 25'], why: 'If 25 percent goes away, 75 percent is left to pay: 45 dollars.' },
    { l: 3, q: 'What is boxes?', code: 'set [eggs] to 31\nset [boxes] to ([ceiling] of ((eggs) / 6))', prove: ['v("boxes")'], a: ['6', '5', '5.17', '1'], why: 'Five boxes hold 30 eggs. The last egg needs one more box, so we round up.' },
    { l: 3, q: 'The average should be 6, but the script says 14. What is wrong?', code: 'set [a] to 4\nset [b] to 8\nset [c] to 6\nset [average] to (((a) + (b)) + ((c) / 3))', a: ['The sum must be finished before dividing', 'The three numbers are in the wrong order', 'Averages only work with two variables', 'The result must be rounded at the end'], why: 'Add all three first and put that whole block into the left side of / 3.' },
    { l: 3, q: 'What is code at the end?', code: 'set [n] to 473\nset [code] to 0\nrepeat 3\n  change [code] by ((n) mod 10)\n  set [n] to ([floor] of ((n) / 10))\nend', prove: ['v("code")'], a: ['14', '473', '3', '374'], why: 'mod 10 takes the last digit and floor removes it: 3 + 7 + 4 is 14.' },
    { l: 3, q: 'A day counter goes 1, 2, 3 and on for ever. Which block turns it into 1 to 7 again and again?', a: ['(((day) - 1) mod 7) + 1', '((day) mod 7) - 1', '((day) mod 7)', '((day) / 7) + 1'], why: 'Day 7 gives 6 mod 7 = 6, plus 1 is 7. Plain mod 7 would give 0 for day 7.' }
  ]
}
