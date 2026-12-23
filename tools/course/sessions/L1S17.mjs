export default {
  id: 'L1S17', title: 'Journeys and timing', concept: 'Planning time so things meet',
  goals: ['I can add up the time of a journey with stops.', 'I can choose seconds so two travelers arrive together.', 'I can open a gate at exactly the right moment.'],
  hook: 'You and a friend want to meet at the ice cream shop at four o\'clock. You live far away and your friend lives next door. Who leaves first?',
  explain: [
    "A journey is a list of parts: ride, stop, ride. The **total time** is the sum of all parts. Write a small **timetable** with the second when each part begins and ends.",
    "To make two travelers arrive together, their totals must be equal. If one total is too small, add a stop, or give a ride more seconds.",
    "Work **backward**: arrive at second 10, the last ride takes 4, so it must leave at second 6.",
    "Other sprites use the same timetable. A gate that must open at second 5 simply waits 5 seconds. Leave a little extra time so that nothing is too tight."
  ],
  why: 'Buses, airports, kitchens and film crews all plan backward from the moment when everything must be ready.',
  blocks: ['glide () secs to x: () y: ()', 'wait () seconds', 'go to x: () y: ()', 'point in direction ()', 'hide', 'show'],
  examples: [
    { title: 'A ride with a stop', code: 'when green flag clicked\ngo to x: -200 y: 0\nglide 2 secs to x: 0 y: 0\nwait 1 seconds\nglide 3 secs to x: 200 y: 0', note: 'Arrival: 2 + 1 + 3 = second 6.' },
    { title: 'Leave later, arrive together', code: 'when green flag clicked\ngo to x: 100 y: 100\nwait 4 seconds\nglide 2 secs to x: 200 y: 0', note: 'This one lives close by. It waits 4 seconds and is also there at second 6.' },
    { title: 'A door on time', code: 'when green flag clicked\nshow\nwait 5 seconds\nhide\nwait 2 seconds\nshow', note: 'The door is open from second 5 to second 7. The traveler has to pass in between.' }
  ],
  vocab: ['Timetable: a list of times and what happens then.', 'Total: everything added together.', 'Arrival: the moment you reach the goal.', 'Buffer: a little extra time, just in case.'],
  teach: ['Plan a real morning backward: school at 8, the way takes 20 minutes, breakfast 15. When does the alarm ring?', 'Give one sprite a ride with a stop. Add up the parts and use a stopwatch to check.', 'Add a second sprite with a shorter way. Try two fixes: leave later, or go slower. Which looks better?', 'Put a door in the way. Find the second when the traveler reaches it, and open it just before.'],
  watch: ['One traveler is always early by the same time. Somebody forgot to add the stop to the total.', 'The gate opens right on time, but the picture passes through the bar. Open it one second earlier.', 'One ride was changed and nothing fits any more. Update the timetable first, then the other sprites.'],
  ask: ['A trip has rides of 3 and 4 seconds and a stop of 2. When does it arrive? At second 9.', 'How can the faster traveler avoid being early? Start later, stop on the way, or glide slower.', 'What does planning backward mean? You start from the arrival time and subtract.'],
  support: 'Use whole seconds only and draw the timetable as boxes, one box for each second.',
  stretch: 'Add a third traveler on a bicycle that must meet the first two on the way, not at the end.',
  homework: 'Write the timetable of your way to school with at least four parts. Which part could be faster?',
  easy: {
    title: 'School Bus', story: 'Three children wait at three stops. The bus is slower on the middle road because of the traffic. Everybody must get on board at the right second.', how: 'Click the green flag. Each child gets on while the bus stands still.',
    backdrops: ['Metro'],
    sprites: [
      { name: 'Ben', x: -70, y: -88, size: 50, code: `
when green flag clicked
show
wait 2.5 seconds
hide` },
      { name: 'Jordyn', x: 55, y: -88, size: 50, code: `
when green flag clicked
show
wait 7.5 seconds
hide` },
      { name: 'Hannah', x: 185, y: -88, size: 50, code: `
when green flag clicked
show
wait 10.5 seconds
hide` },
      { name: 'Bus', from: 'City Bus', x: -185, y: -128, size: 48, sounds: ['Doorbell'], code: `
when green flag clicked
go to x: -185 y: -128
start sound [car vroom]
glide 2 secs to x: -70 y: -128
wait 1 seconds
glide 4 secs to x: 55 y: -128
wait 1 seconds
glide 2 secs to x: 180 y: -128
wait 1 seconds
start sound [clown honk]
say [Next stop: school!] for 2 seconds` }
    ],
    steps: [
      { title: 'Write the timetable', do: 'Stop 1 is at second 2, then 1 second to get on. The middle road takes 4 seconds, the last one 2. Write when the bus reaches every stop.' },
      { title: 'Drive the bus', do: 'Three glides with a stop of 1 second after each one.', code: 'glide 2 secs to x: -70 y: -128\nwait 1 seconds' },
      { title: 'The first child', do: 'Ben gets on in the middle of the first stop. Show him at the start, wait, then hide him.' },
      { title: 'Two more children', do: 'Use the timetable to find the waits for Jordyn and Hannah.' },
      { title: 'Off to school', do: 'After the last stop the bus honks and tells everyone where it goes.' }
    ],
    play: [['wait', 2.1], ['is', 's("Bus").x === -70 && s("Ben").visible', 'the bus arrives before Ben gets on'], ['wait', 0.5], ['is', '!s("Ben").visible && s("Bus").x === -70', 'Ben gets on while the bus stands'], ['wait', 2.5], ['shot'], ['wait', 2], ['is', 's("Bus").x === 55 && s("Jordyn").visible', 'stop 2'], ['wait', 0.5], ['is', '!s("Jordyn").visible && s("Hannah").visible', 'Jordyn gets on'], ['wait', 3], ['is', 's("Bus").x === 180 && !s("Hannah").visible', 'Hannah gets on'], ['flag'], ['is', 's("Ben").visible && s("Hannah").visible', 'a new morning']]
  },
  tough: {
    title: 'Road to the Ice Cream', story: 'A bus and a truck take two different roads to the same food truck. A llama strolls across the first road, and a farm gate closes the second one. If either of them is late, the ice cream melts. Both must arrive at second 8.', how: 'Click the green flag. Check the llama, the gate and the arrival at second 8.',
    backdrops: ['Hay Field'],
    sprites: [
      { name: 'Food Truck', x: 175, y: -10, size: 48, costumes: ['Food Truck-a', 'Food Truck-b', 'Food Truck-c'], sounds: ['Ship Bell'], code: `
when green flag clicked
switch costume to [Food Truck-a]
wait 8.5 seconds
switch costume to [Food Truck-b]
start sound [Ship Bell]
say [Right on time! Two scoops each.] for 3 seconds` },
      { name: 'Llama', x: -30, y: -80, size: 38, rot: 'left-right', dir: -90, code: `
when green flag clicked
go to x: -30 y: -80
say [Excuse me, coming through.] for 1 seconds
glide 2 secs to x: -70 y: 22
wait 2 seconds
say [Nice day for a walk.] for 2 seconds` },
      { name: 'Bus', from: 'City Bus', x: -180, y: -35, size: 38, code: `
when green flag clicked
go to x: -180 y: -35
glide 2 secs to x: -125 y: -40
start sound [clown honk]
wait 2 seconds
glide 4 secs to x: 85 y: -50` },
      { name: 'Gate', from: 'Paddle', x: 15, y: -118, size: 90, sounds: ['Crank'], code: `
when green flag clicked
point in direction 0
wait 4 seconds
start sound [Crank]
turn right 30 degrees
wait 0.2 seconds
turn right 30 degrees
wait 0.2 seconds
turn right 30 degrees
wait 3 seconds
point in direction 0` },
      { name: 'Truck', from: 'Truck', x: -195, y: -125, size: 32, costumes: ['Truck-b'], code: `
when green flag clicked
go to x: -195 y: -125
glide 3 secs to x: -60 y: -125
start sound [toy honk]
wait 2 seconds
glide 3 secs to x: 125 y: -125` }
    ],
    steps: [
      { title: 'One goal, second 8', do: 'Make a timetable with five rows: bus, truck, llama, gate, food truck. The two arrivals at second 8 are fixed. Fill in the rest backward.' },
      { title: 'The llama', do: 'It talks for 1 second and needs 2 seconds to cross. So the bus road is free at second 3.' },
      { title: 'The bus', do: 'It rides for 2 seconds, honks and waits for the llama with a buffer. How many seconds are left for the last ride?', code: 'glide 2 secs to x: -125 y: -40\nstart sound [clown honk]\nwait 2 seconds' },
      { title: 'The truck', do: 'It needs 3 seconds to the gate and 3 seconds from the gate to the food. How long may it stop in between?' },
      { title: 'The gate', do: 'It stands straight up across the road when it is closed, and lies flat along the road when it is open. Open it in three small turns, one second before the truck goes on, and close it after the truck is through.', code: 'turn right 30 degrees\nwait 0.2 seconds' },
      { title: 'The welcome', do: 'The food truck waits a little longer than 8 seconds, rings the bell and greets both.' },
      { title: 'Change the plan', do: 'Now let the llama take 4 seconds in place of 2. Which numbers must change so both still arrive at second 8?' }
    ],
    hints: ['Bus: 2 + 2 + ? = 8. Truck: 3 + ? + 3 = 8.', 'The truck drives on at second 5 and passes the gate at about second 6, so the gate must be fully open before that.', 'If you see the llama and the bus on top of each other, the bus did not wait long enough.'],
    play: [['wait', 0.3], ['is', 's("Gate").dir === 0 && s("Llama").saying !== ""', 'the gate is closed and the llama talks'], ['wait', 1.9], ['is', 's("Bus").x === -125', 'the bus stops for the llama'], ['wait', 1], ['is', 's("Llama").y === 22 && s("Bus").x === -125 && s("Truck").x === -60', 'the llama is across, the truck stands at the gate'], ['wait', 1.4], ['is', 'Math.round(s("Gate").dir) === 90 && s("Truck").x === -60', 'the gate is open before the truck goes on'], ['wait', 1.3], ['shot'], ['wait', 1.4], ['is', 's("Bus").x < 85 && s("Truck").x < 125 && s("Food Truck").costume === "Food Truck-a"', 'nobody is early'], ['wait', 0.8], ['is', 's("Bus").x === 85 && s("Truck").x === 125', 'both arrive at second 8'], ['wait', 0.6], ['is', 's("Food Truck").saying.includes("Right on time") && s("Gate").dir === 0', 'the welcome'], ['flag'], ['is', 's("Bus").x < -170 && s("Truck").x < -180 && s("Food Truck").costume === "Food Truck-a" && s("Gate").dir === 0', 'a new trip']]
  },
  questions: [
    { l: 1, q: 'What is a timetable?', a: ['A list of times and what happens then', 'A table with a clock painted on it', 'A block that measures seconds', 'A backdrop with numbers'], why: 'It helps you plan several sprites together.' },
    { l: 1, q: 'How do you find the total time of a journey?', a: ['Add all rides and stops', 'Take the longest ride', 'Count the blocks', 'Add only the rides'], why: 'Stops take time too.' },
    { l: 1, q: 'What is a buffer?', a: ['A little extra time', 'The last stop', 'A very fast ride', 'A closed gate'], why: 'It helps when something takes a bit longer than planned.' },
    { l: 1, q: 'Two sprites should arrive together. What must be equal?', a: ['Their total times', 'Their distances', 'Their sizes', 'Their first glides'], why: 'The ways can differ, but the sum of the seconds must match.' },
    { l: 2, q: 'When does the ferry arrive?', code: 'when green flag clicked\ngo to x: -200 y: 0\nglide 4 secs to x: 0 y: 0\nwait 1.5 seconds\nglide 2.5 secs to x: 200 y: 0', a: ['At second 8', 'At second 6.5', 'At second 4', 'At second 9'], why: '4 + 1.5 + 2.5 = 8.' },
    { l: 2, q: 'The mail plane needs 7 seconds. The drone needs only 3. How long must the drone wait to arrive with it?', code: '// on the Drone\nwhen green flag clicked\n// the missing wait goes here\nglide 3 secs to x: 0 y: -100', a: ['4 seconds', '3 seconds', '7 seconds', '10 seconds'], why: '7 - 3 = 4.' },
    { l: 2, q: 'The bridge is down from second 4 to second 6. Which boat gets through? It passes the bridge at the end of its first glide.', a: ['Boat with glide 5 secs', 'Boat with glide 3 secs', 'Boat with glide 7 secs', 'Boat with glide 2 secs'], why: 'Only second 5 lies between 4 and 6.' },
    { l: 2, q: 'Where is the sprite 5 seconds after the click?', code: 'when green flag clicked\ngo to x: 0 y: 0\nglide 2 secs to x: 60 y: 0\nwait 4 seconds\nglide 2 secs to x: 150 y: 0', prove: ["'At x ' + s('Cat').x", 5], a: ['At x 60', 'At x 150', 'At x 0', 'At x 105'], why: 'From second 2 to second 6 it waits at x 60.' },
    { l: 2, q: 'A passenger waits at the stop. The tram arrives at second 6 and stays for 2 seconds. Which script is right for the passenger?', code: 'when green flag clicked\nshow\nwait 7 seconds\nhide', a: ['This one', 'The same with wait 5', 'The same with wait 9', 'The same with no wait'], why: 'Second 7 is in the middle of the stop, which lasts from 6 to 8.' },
    { l: 3, q: 'You plan backward. The show starts at second 20. You must arrive exactly then. How long is the missing wait?', code: 'when green flag clicked\n// the missing wait goes here\nglide 5 secs to x: 0 y: 0\nwait 3 seconds\nglide 6 secs to x: 200 y: 0', a: ['6 seconds', '14 seconds', '9 seconds', '20 seconds'], why: '20 - 6 - 3 - 5 = 6.' },
    { l: 3, q: 'The fox and the hare should meet at second 9. The hare runs this. Which change is right?', code: 'when green flag clicked\nwait 2 seconds\nglide 3 secs to x: 0 y: 50\nwait 1 seconds\nglide 2 secs to x: 100 y: 0', a: ['Make one of the waits 1 second longer', 'Make one of the waits 1 second shorter', 'Make the last glide 1 second long', 'Take out the first wait'], why: 'The total is 2 + 3 + 1 + 2 = 8, so 1 second is missing.' },
    { l: 3, q: 'The gate opens at second 4 and closes at second 5. The cart starts at second 3 and needs 4 seconds for the whole way. The gate is in the middle of the way. What happens?', a: ['It meets the gate just as it closes', 'It arrives before the gate opens', 'It gets through with lots of time', 'It never comes to the gate'], why: 'Half of the way takes 2 seconds: 3 + 2 = 5. Give it a buffer.' },
    { l: 3, q: 'You make the first ride of a tram 2 seconds longer. Six other sprites follow its timetable. What do you do?', a: ['Shift everything that comes after by 2 seconds', 'Add 2 seconds to only the last stop', 'Change nothing, the others will adapt', 'Make every wait in the project twice as long'], why: 'All later times move by the same amount. Things that happen earlier stay.' },
    { l: 3, q: 'A snail needs 12 seconds for 60 steps. A cat walks 180 steps at three times that speed. Who needs longer?', a: ['Both need 12 seconds', 'The cat needs longer', 'The snail needs longer', 'The cat needs 4 seconds'], why: 'Three times the way at three times the speed takes the same time.' }
  ]
}
