// Beside the editor: the steps (one at a time, blocks as pictures, hints one by one) and the goals, which are tested by really playing the child's game.
import { h, icon, btn, ib, keep, sheet, rich, confetti, unlock, toast } from '../app/ui.js'
import { draw } from '../app/blocks.js'
import { player } from '../app/stage.js'
import { project as part } from '../app/library.js'

const picture = (code) => { const d = h('div.st-code'); d.append(draw(code)); return d }
const MEDAL = { bronze: 'Bronze', silver: 'Silver', gold: 'Gold' }
export function steps(id, b) {
  const key = 'gn_steps_' + id, mem = keep.get(key, { at: 0, hints: 0 }), body = h('div.steps-body'), box = h('div.steps', {}, body), last = b.steps.length, goals = b.goals ?? []
  mem.won ??= {}; let studio = null, face = 'steps', busy = false, result = {}
  const save = () => keep.set(key, mem)
  const see = () => { const f = h('div.fin'); let s = null; const w = sheet('See it finished', f, 'wide'); player(f, 'done/' + id).then((x) => { s = x; f.append(h('p.fin-how', {}, b.how)) }).catch(() => { f.replaceChildren(h('p', {}, 'The finished game could not open. Please try again.')) }); w.el.addEventListener('close', () => s?.dispose()) }
  const won = () => goals.filter((_, i) => mem.won[i]).length
  const top = (...x) => h('div.steps-top', {}, goals.length ? h('div.steps-tabs', {}, [['steps', 'Steps'], ['goals', `Goals ${won()}/${goals.length}`]].map(([k, t]) => h('button', { type: 'button', class: k === face ? 'on' : '', onclick: () => { face = k; show(true) } }, t))) : null, ...x)
  function show(move) {
    if (face === 'goals') showGoals(); else showStep()
    if (move) body.querySelector('.steps-in')?.animate?.([{ opacity: 0, transform: 'translateX(14px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.8,.3,1)' })
  }
  function showStep() {
    const at = Math.min(mem.at, last), g = b.steps[at]
    const dots = h('div.dots', {}, [...b.steps, 0].map((_, j) => h('button', { type: 'button', 'aria-label': j < last ? `Step ${j + 1}` : 'Finish', class: j === at ? 'on' : j < at ? 'past' : '', onclick: () => { mem.at = j; save(); show(true) } })))
    const hints = b.hints ? h('div.st-hints', {}, b.hints.slice(0, mem.hints).map((t) => h('p', {}, icon('bulb', 20), h('span', {}, rich(t)))), mem.hints < b.hints.length && btn(mem.hints ? 'Another hint' : 'Give me a hint', 'bulb', () => { mem.hints++; save(); show() }, 'quiet')) : null
    const text = g ? h('div.steps-in', {}, at === 0 && b.power && h('div.st-power', {}, h('b', {}, 'New power'), b.power.map(([c, t]) => h('div', {}, picture(c), h('small', {}, t)))), h('p', {}, rich(g.do)), g.code && picture(g.code), hints)
      : h('div.steps-in', {}, h('p', {}, goals.length ? 'Play your game twice. Then open Goals and let the robot check it.' : 'Press the green flag and play your game twice. Does it start right both times?'), h('p', {}, b.how), b.extra && h('div.st-extra', {}, h('b', {}, 'Go further'), b.extra.map((x) => h('p', {}, icon('rocket', 19), h('span', {}, rich(x))))), hints)
    body.replaceChildren(top(dots, btn('See it finished', 'eye', see, 'quiet')),
      h('h3', {}, h('em', {}, g ? String(at + 1) : ''), h('span', {}, g ? g.title : 'Test it')), text,
      h('div.steps-foot', {}, at > 0 && ib('Step back', 'back', () => { mem.at = at - 1; save(); show(true) }),
        btn(g ? 'Next' : goals.length ? 'Check my game' : 'I finished it', g ? 'next' : 'star', () => { unlock(); if (g) { mem.at = at + 1; save(); show(true) } else if (goals.length) { face = 'goals'; show(true); check() } else finish() }, 'main after')))
  }
  function finish() { confetti(); parent.postMessage({ gn: 'finished', id }, '*') }

  /* ---- goals ---- */
  function showGoals() {
    const list = h('ol.goals', {}, goals.map((g, i) => {
      const r = result[i], ok = r ? r.ok : mem.won[i]
      return h('li', { class: `${g.medal} ${ok ? 'ok' : r ? 'no' : ''} ${busy && !r ? 'wait' : ''}` }, h('i', { title: MEDAL[g.medal] }, icon(ok ? 'medal' : 'target', 26)), h('div', {}, h('b', {}, g.text), r && !r.ok && h('span', {}, r.why || 'Not yet.'), r && !r.ok && g.step && h('button', { type: 'button', onclick: () => { mem.at = g.step - 1; save(); face = 'steps'; show(true) } }, 'Go to step ' + g.step)))
    }))
    body.replaceChildren(top(btn('See it finished', 'eye', see, 'quiet')), h('div.steps-in', {}, list), h('div.steps-foot', {}, won() === goals.length && !busy && btn('I finished it', 'star', () => { unlock(); finish() }, 'quiet'), btn(busy ? 'Playing your game' : 'Check my game', busy ? null : 'robot', () => check(), 'main' + (busy ? ' busy' : ''))))
  }
  let frame = null
  const robot = () => (frame ??= new Promise((ok, no) => { const f = h('iframe', { src: new URL('../app/robot.html', import.meta.url).href, title: 'Game check', 'aria-hidden': 'true', tabindex: '-1' }); f.className = 'robot'; const t = setTimeout(() => { frame = null; f.remove(); no(new Error('robot')) }, 40000), hear = (e) => { if (e.source === f.contentWindow && e.data?.gn === 'robot') { clearTimeout(t); removeEventListener('message', hear); ok(f) } }; addEventListener('message', hear); document.body.append(f) }))
  async function check() {
    if (busy || !studio) return
    busy = true; result = {}; show(); studio.stage.stop(); const before = won()
    try {
      const [f, all, project] = await Promise.all([robot(), part('goals/' + id), studio.bytes()])
      await new Promise((done, no) => {
        const t = setTimeout(() => { stop(); no(new Error('slow')) }, 180000), stop = () => { clearTimeout(t); removeEventListener('message', hear) }
        const hear = (e) => { if (e.source !== f.contentWindow || e.data?.id !== id) return; if (e.data.gn === 'goal') { result[e.data.i] = e.data; if (e.data.ok) { mem.won[e.data.i] = 1; save() } showGoals() } else if (e.data.gn === 'checked') { stop(); e.data.error ? no(new Error(e.data.error)) : done() } }
        addEventListener('message', hear); f.contentWindow.postMessage({ gn: 'check', id, project, goals: all }, '*')
      })
    } catch (e) { console.warn(e); toast('The check did not work. Please try again.') }
    busy = false; showGoals(); const now = goals.filter((_, i) => result[i]?.ok).length; parent.postMessage({ gn: 'goals', id, won: won(), all: goals.length }, '*')
    if (now === goals.length) { confetti(); toast('Every goal is done!', 'trophy') } else if (won() > before) toast(`${now} of ${goals.length} goals done`, 'medal')
  }
  box.connect = (s) => { studio = s }
  show(); return box
}
