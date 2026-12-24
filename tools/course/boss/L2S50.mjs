import { part, NAV, FIGHT, CLOSE, goUse, goTo, cellOf, closeNest, place, visit, world } from './quest2.mjs'
export default {
  id: 'L2S50', title: 'Realm of Pixel 5: The Legend', idea: 'x', story: 'x', how: 'x',
  ...part(5),
  steps: [], hints: [], extra: [], goals: [],
  play: [['wait', 1], ['shot'], ['wait', 14], ['is', 'v("mode") === "demo"', 'demo'], ['shot'], ['key', 'space', 0.1], ['wait', 0.2], CLOSE],
}
