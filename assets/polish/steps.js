// The step list beside the editor: one step at a time, blocks as pictures, hints one by one, and "I finished it".
import { h, icon, btn, ib, keep, sheet, rich, confetti, unlock } from '../app/ui.js'
import { draw } from '../app/blocks.js'
import { player } from '../app/studio.js'

const picture = (code) => { const d = h('div.st-code'); d.append(draw(code)); return d }
export function steps(id, b) {
  const key = 'gn_steps_' + id, mem = keep.get(key, { at: 0, hints: 0 }), box = h('div.steps'), last = b.steps.length
  const save = () => keep.set(key, mem)
  const see = () => { const f = h('div.fin'); let s = null; const w = sheet('See it finished', f, 'wide'); player(f, 'done/' + id).then((x) => { s = x; f.append(h('p.fin-how', {}, b.how)) }).catch(() => { f.replaceChildren(h('p', {}, 'The finished game could not open. Please try again.')) }); w.el.addEventListener('close', () => s?.dispose()) }
  function show(move) {
    const at = Math.min(mem.at, last), g = b.steps[at]
    const dots = h('div.dots', {}, [...b.steps, 0].map((_, j) => h('button', { type: 'button', 'aria-label': j < last ? `Step ${j + 1}` : 'Finish', class: j === at ? 'on' : j < at ? 'past' : '', onclick: () => { mem.at = j; save(); show(true) } })))
    const hints = b.hints ? h('div.st-hints', {}, b.hints.slice(0, mem.hints).map((t) => h('p', {}, icon('bulb', 20), h('span', {}, rich(t)))), mem.hints < b.hints.length && btn(mem.hints ? 'Another hint' : 'Give me a hint', 'bulb', () => { mem.hints++; save(); show() }, 'quiet')) : null
    const body = g ? h('div.steps-in', {}, h('p', {}, rich(g.do)), g.code && picture(g.code), hints)
      : h('div.steps-in', {}, h('p', {}, 'Press the green flag and play your game twice. Does it start right both times?'), h('p', {}, b.how), hints)
    box.replaceChildren(h('div.steps-top', {}, dots, btn('See it finished', 'eye', see, 'quiet')),
      h('h3', {}, h('em', {}, g ? String(at + 1) : ''), h('span', {}, g ? g.title : 'Test it')), body,
      h('div.steps-foot', {}, at > 0 && ib('Step back', 'back', () => { mem.at = at - 1; save(); show(true) }),
        btn(g ? 'Next' : 'I finished it', g ? 'next' : 'star', () => { unlock(); if (g) { mem.at = at + 1; save(); show(true) } else { confetti(); parent.postMessage({ gn: 'finished', id }, '*') } }, 'main after')))
    if (move) box.querySelector('.steps-in').animate?.([{ opacity: 0, transform: 'translateX(14px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.2,.8,.3,1)' })
  }
  show(); return box
}
