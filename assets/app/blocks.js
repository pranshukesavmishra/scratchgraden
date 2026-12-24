// Block text -> tree -> real Scratch-shaped blocks as one SVG.
export const COLORS = { Motion: '#4C97FF', Looks: '#9966FF', Sound: '#CF63CF', Events: '#FFBF00', Control: '#FFAB19', Sensing: '#5CB1D6', Operators: '#59C059', Variables: '#FF8C1A', MyBlocks: '#FF6680', Pen: '#0FBD8C', Music: '#0FBD8C', Unknown: '#FF6680' }
const RULES = [[/^when .*clone/i, 'Control'], [/^when/i, 'Events'], [/^broadcast/i, 'Events'], [/^(forever|repeat|if .*then|if$|else|wait |stop %|stop all$|stop this|stop other|create clone|delete this clone)/i, 'Control'],
  [/^(go to % layer|go % % layers|think|backdrop number)/i, 'Looks'], [/^(clear sound|set volume)/i, 'Sound'], [/^(set drag|loudness|username|current|days since)/i, 'Sensing'], [/^(abs of)/i, 'Operators'], [/^change tempo/i, 'Music'], [/^stamp/i, 'Pen'], [/^(show list|hide list|item #)/i, 'Variables'], [/^(set [xy] to|change [xy] by|move|turn|go to(?! front)|glide|point |if on edge|set rotation|[xy] position|direction)/i, 'Motion'],
  [/^(set size|change size|set % effect|change % effect|say|think|switch|next|show$|hide$|clear graphic|costume|backdrop|size$|go to front)/i, 'Looks'],
  [/^(set tempo|play drum|play note|rest for|tempo)/i, 'Music'], [/^(change volume|set volume|play sound|start sound|stop all sounds|volume)/i, 'Sound'], [/^(set pen|change pen|pen |erase)/i, 'Pen'],
  [/^(ask|answer|reset timer|timer$|touching|key |distance|mouse)/i, 'Sensing'], [/^(join|pick|round|not |%? ?[-+*/<>=] ?%?|% (mod|and|or)|length of (?!%)|letter)/i, 'Operators'],
  [/^define/i, 'MyBlocks'], [/^(set|change|show variable|hide variable|add |delete |insert|replace|item|length of|% contains)/i, 'Variables']]
export const category = (shape, slots = []) => {
  if (/^% [-+*/<>=] %$|^% (mod|and|or) %$/i.test(shape)) return 'Operators'
  if (/^set % to|^change % by/i.test(shape) && !/^set % effect/.test(shape)) return 'Variables'
  const first = slots[0]
  if (/^(set|change) % effect/i.test(shape) && /pitch|pan/i.test(first?.text ?? '')) return 'Sound'
  if (/^% of %$/i.test(shape)) return 'Sensing'
  if (/^(length of %|% contains %)/i.test(shape) && first && first.kind !== 'text') return 'Operators'
  for (const [r, c] of RULES) if (r.test(shape)) return c
  return 'Unknown'
}
const CLOSE = { '(': ')', '[': ']', '<': '>' }

// "move (speed) steps" -> { shape: 'move % steps', slots: [...], parts: ['move ', slot, ' steps'] }
export function phrase(text) {
  const parts = []; let run = '', i = 0
  const flush = () => { // bare numbers and menu words are inputs too
    const bits = run.split(/((?<![\w#.])-?\d+(?:\.\d+)?(?![\w.]))/)
    bits.forEach((b, n) => { if (n % 2) parts.push({ kind: 'num', text: b }); else if (b) parts.push(b) })
    run = ''
  }
  while (i < text.length) {
    const c = text[i]
    const operator = (c === '<' || c === '>') && text[i + 1] === ' '
    if (CLOSE[c] && !operator) {
      let depth = 1, j = i + 1
      for (; j < text.length; j++) {
        const d = text[j], op = (d === '<' || d === '>') && text[j - 1] === ' ' && text[j + 1] === ' '
        if (op) continue
        if (d === c) depth++; else if (d === CLOSE[c] && !--depth) break
      }
      flush()
      const inner = text.slice(i + 1, j)
      if (c === '[') parts.push({ kind: 'text', text: inner })
      else if (c === '(' && /^\s*-?[\d.]*\s*$/.test(inner)) parts.push({ kind: 'num', text: inner.trim() })
      else parts.push({ kind: c === '(' ? 'round' : 'bool', ...phrase(inner) })
      i = j + 1
    } else { run += c; i++ }
  }
  flush()
  const slots = parts.filter((p) => typeof p !== 'string')
  return { parts, slots, shape: parts.map((p) => (typeof p === 'string' ? p : '%')).join('').trim() }
}
export function parse(code) { // list of scripts; each is a list of nodes
  const root = [], stack = [{ list: root }]
  let id = 0
  for (const raw of String(code).replace(/\t/g, '  ').split('\n')) {
    const t = raw.trim()
    if (!t) { if (stack.length === 1 && root.length) root.push(null); continue }
    if (/^end$/i.test(t)) { if (stack.length > 1) stack.pop(); continue }
    if (/^else$/i.test(t)) { if (stack.length < 2) continue; const top = stack.pop(); if (top.node) { top.node.other = []; stack.push({ node: top.node, list: top.node.other }) } continue }
    const p = phrase(t), n = { id: id++, text: t, ...p }
    n.cat = category(n.shape, n.slots); n.hat = /^(when|define)/i.test(t); n.cap = /^(stop (\[?all|%)|stop this script|delete this clone|forever)/i.test(t)
    stack[stack.length - 1].list.push(n)
    if (/^(forever|repeat|if .*then$)/i.test(t)) { n.body = []; stack.push({ node: n, list: n.body }) }
  }
  const scripts = [[]]
  for (const n of root) { if (n === null || (n.hat && scripts[scripts.length - 1].length)) { if (scripts[scripts.length - 1].length) scripts.push([]); if (n === null) continue } scripts[scripts.length - 1].push(n) }
  return scripts.filter((s) => s.length)
}

/* ---- Drawing ---- */
let pen
const FONT = "800 16px 'Nunito Variable', Nunito, sans-serif"
const width = (t) => { pen ??= document.createElement('canvas').getContext('2d'); pen.font = FONT; return pen.measureText(t).width }
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const shade = (hex, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')
const MENU = /^(when (?!.*clicked)|broadcast|set %|change %|show var|hide var|switch|start sound|play sound|stop|touching|key|distance|create clone|go to|point|set rotation|add|delete|item|length|define|% contains|glide % secs to %|play drum|go %|current|% of|insert|replace)/i
const words = (t) => t.split(/(clicked)/)
function inline(p, colour, shape) {
  const items = []; let x = 0, h = 32
  const gap = 8
  for (const [k, part] of p.parts.entries()) {
    if (typeof part === 'string') {
      const t = part.trim(); if (!t) continue
      if (/green flag/i.test(t)) { const [a, z] = t.split(/green flag/i); const wa = width(a.trim()); items.push([x, text(a.trim())]); x += wa + gap; items.push([x, FLAG]); x += 24 + gap; if (z.trim()) { items.push([x, text(z.trim())]); x += width(z.trim()) + gap } continue }
      const shown = t.replace(/^turn right$/, 'turn ↻').replace(/^turn left$/, 'turn ↺')
      items.push([x, text(shown)]); x += width(shown) + gap
    } else {
      const s = slot(part, colour, shape, k, p); h = Math.max(h, s.h); items.push([x, s.svg, s.h]); x += s.w + gap
    }
  }
  void words
  return { w: Math.max(0, x - gap), h, svg: (cy) => items.map(([ix, svg, sh]) => `<g transform="translate(${ix.toFixed(1)} ${(cy - (sh ?? 0) / 2).toFixed(1)})">${svg}</g>`).join('') }
}
const text = (t, fill = '#fff') => `<text y="5.500" fill="${fill}">${esc(t)}</text>`
const FLAG = '<path d="M2 -11v23M2 -10c6 -4 10 4 18 0v12c-8 4 -12 -4 -18 0" fill="#4CBF56" stroke="#3C9A45" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'
function slot(s, colour, shape, k, parent) {
  if (s.kind === 'num' || s.kind === 'text') {
    const hex = /^#[0-9a-f]{6}$/i.test(s.text)
    if (hex) return { w: 40, h: 32, svg: `<rect width="40" height="32" rx="16" fill="${s.text}" stroke="#fff" stroke-width="2"/>` }
    const n = parent.slots.indexOf(s)
    const menu = s.kind === 'text' && MENU.test(shape) && !(n === 1 && /^(set|add|broadcast.*with)/i.test(shape)) && !(n === 0 && /^add/i.test(shape)) || s.kind === 'text' && n === 1 && /^add/i.test(shape)
    const w = Math.max(40, width(s.text) + (menu ? 44 : 24))
    return menu ? { w, h: 32, svg: `<rect width="${w}" height="32" rx="${/^(set|change|show|hide|stop|when)/i.test(shape) ? 4 : 16}" fill="${shade(colour, .84)}" stroke="${shade(colour, .72)}"/><g transform="translate(13 16)">${text(s.text)}</g><path d="M${w - 22} 13.500l5 5 5-5" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>` }
      : { w, h: 32, svg: `<rect width="${w}" height="32" rx="16" fill="#fff"/><text x="${w / 2}" y="21.500" text-anchor="middle" fill="#3E3260">${esc(s.text)}</text>` }
  }
  const cat = category(s.shape, s.slots), c = s.shape && !/^%$/.test(s.shape) ? (cat === 'Unknown' ? COLORS.Variables : COLORS[cat]) : COLORS.Variables
  const inn = inline(s, c, s.shape), h = Math.max(32, inn.h + 8), pad = s.kind === 'bool' ? h / 2 : 12, w = Math.max(48, inn.w + pad * 2)
  const d = s.kind === 'bool' ? `M${h / 2} 0H${w - h / 2}L${w} ${h / 2}L${w - h / 2} ${h}H${h / 2}L0 ${h / 2}Z` : `M${h / 2} 0H${w - h / 2}a${h / 2} ${h / 2} 0 0 1 0 ${h}H${h / 2}a${h / 2} ${h / 2} 0 0 1 0 ${-h}Z`
  return { w, h, svg: `<path d="${d}" fill="${s.shape ? c : shade(colour, .84)}" stroke="${shade(c, .8)}"/><g transform="translate(${pad} 0)">${inn.svg(h / 2)}</g>` }
}
const NR = 'c2 0 3 1 4 2l4 4c1 1 2 2 4 2h12c2 0 3-1 4-2l4-4c1-1 2-2 4-2', NL = 'c-2 0-3 1-4 2l-4 4c-1 1-2 2-4 2h-12c-2 0-3-1-4-2l-4-4c-1-1-2-2-4-2'
function stack(list) {
  let y = 0, w = 0, out = ''
  for (const n of list) { const b = block(n); out += `<g transform="translate(0 ${y})">${b.svg}</g>`; y += b.h; w = Math.max(w, b.w) }
  return { h: y, w, svg: out }
}
function block(n) {
  if (n.shape.trim() === '%' && n.slots.length === 1 && /round|bool/.test(n.slots[0].kind)) { const b = slot(n.slots[0], COLORS.Variables, '', n); return { w: b.w, h: b.h, svg: `<g class="blk" data-id="${n.id}">${b.svg}</g>` } } // a value on its own
  const c = COLORS[n.cat], defining = /^define/i.test(n.text)
  const inn = inline(n, c, n.shape), h = Math.max(48, inn.h + 16), w = Math.max(n.body ? 160 : n.hat ? 116 : 72, inn.w + 24)
  const top = n.hat ? (defining ? 'M0 20a20 20 0 0 1 20-20' : 'M0 0c25-22 71-22 96 0') : `M0 4a4 4 0 0 1 4-4H12${NR}`
  let d = `${top}H${w - 4}a4 4 0 0 1 4 4V${h - 4}a4 4 0 0 1-4 4`, y = h, kids = '', wide = w
  const mouth = (list) => {
    const s = list.length ? stack(list) : { h: 24, w: 0, svg: '' }
    d += `H64${NL}H20a4 4 0 0 0-4 4V${y + s.h - 4}a4 4 0 0 0 4 4H28${NR}H${w - 4}a4 4 0 0 1 4 4`
    kids += `<g transform="translate(16 ${y})">${s.svg}</g>`; y += s.h; wide = Math.max(wide, s.w + 16)
  }
  let extra = ''
  if (n.body) {
    mouth(n.body)
    if (n.other) { extra = `<g transform="translate(12 ${y + 18})">${text('else')}</g>`; d += `V${y + 32}a4 4 0 0 1-4 4`; y += 36; mouth(n.other) }
    d += `V${y + 24}a4 4 0 0 1-4 4`; y += 28
    if (/^(forever|repeat)/i.test(n.text)) extra += `<path transform="translate(${w - 30} ${y - 21})" d="M2 9h8a5 5 0 0 0 5-5V2m-4 3l4-4 4 4" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>`
  }
  d += n.cap && !n.body || /^forever/i.test(n.text) ? 'H4a4 4 0 0 1-4-4Z' : `H48${NL}H4a4 4 0 0 1-4-4Z`
  if (defining) d = d.replace('M0 20a20 20 0 0 1 20-20', 'M0 20a20 20 0 0 1 20-20')
  return { w: wide, h: y, svg: `<g class="blk" data-id="${n.id}"><path class="shape" d="${d}" fill="${c}" stroke="${shade(c, .8)}"/><g transform="translate(12 0)">${inn.svg(h / 2)}</g>${extra}</g>${kids}` }
}
export function draw(code, { max = 1 } = {}) { // svg element; size it with CSS (it keeps its shape)
  const scripts = typeof code === 'string' ? parse(code) : code
  let y = 0, w = 0, out = ''
  for (const s of scripts) { const hat = s[0].hat && !/^define/i.test(s[0].text) ? 18 : 2, b = stack(s); out += `<g transform="translate(2 ${y + hat})">${b.svg}</g>`; y += hat + b.h + 30; w = Math.max(w, b.w) }
  const W = Math.ceil(w + 6), H = Math.max(10, y - 18), box = document.createElement('div')
  box.innerHTML = `<svg class="sb" viewBox="0 0 ${W} ${H}" width="${W * max}" height="${H * max}" role="img">${out}</svg>`
  const svg = box.firstChild
  svg.dataset.w = W; svg.dataset.h = H
  svg.setAttribute('aria-label', scripts.flat().map((n) => n.text).join('. '))
  return svg
}
