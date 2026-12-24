// Small helpers for drawing the GradeNext pictures as SVG. One palette, one outline, soft light from above.
import G from './glyphs.mjs'
export const C = { ink: '#2A1B4E', violet: '#7F5DF9', deep: '#4B2FB8', pink: '#FF6AC6', sky: '#38BDF8', gold: '#FFC83D', mint: '#34D399', red: '#FB4D5E', orange: '#FF8A3D', cream: '#FFF7E8', white: '#FFFFFF', night: '#171030', slate: '#4A4A66', stone: '#A7A4C4', brown: '#8A5A34', grass: '#4FC26B' }
export const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')
export const lite = (c, k = 0.35) => mix(c, '#FFFFFF', k), dark = (c, k = 0.3) => mix(c, '#1A0F33', k)
let n = 0
const r1 = (v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v)
const at = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => ` ${k}="${r1(v)}"`).join('')
export const el = (t, o = {}, inner = '') => (inner ? `<${t}${at(o)}>${inner}</${t}>` : `<${t}${at(o)}/>`)
// gradients: fill can be a color or [from, to] (top to bottom) [from, to, 'x'] (left to right), [from, to, 'r'] (round, lit from above) or [from, to, 'glow'] (fades to its edge)
export class Pic {
  constructor(w, h, cx = w / 2, cy = h / 2) { Object.assign(this, { w, h, cx, cy, defs: '', body: '' }) }
  fill(f) { if (!Array.isArray(f)) return f; const id = 'g' + n++; const st = `<stop offset="0" stop-color="${f[0]}"/><stop offset="1" stop-color="${f[1]}"/>`; this.defs += f[2] === 'glow' ? `<radialGradient id="${id}">${st}</radialGradient>` : f[2] === 'r' ? `<radialGradient id="${id}" cx="0.4" cy="0.32" r="0.75">${st}</radialGradient>` : `<linearGradient id="${id}" x1="0" y1="0" x2="${f[2] === 'x' ? 1 : 0}" y2="${f[2] === 'x' ? 0 : 1}">${st}</linearGradient>`; return `url(#${id})` }
  o(t, o, f, s, sw = 3) { this.body += el(t, { ...o, fill: f === undefined || f === null ? 'none' : this.fill(f), stroke: s, 'stroke-width': s ? sw : undefined, 'stroke-linejoin': s ? 'round' : undefined, 'stroke-linecap': s ? 'round' : undefined }); return this }
  rect(x, y, w, h, rx, f, s, sw) { return this.o('rect', rx ? { x, y, width: w, height: h, rx, ry: rx } : { x, y, width: w, height: h }, f, s, sw) } // rx and ry both: the paint editor reads each
  circ(cx, cy, r, f, s, sw) { return this.o('circle', { cx, cy, r }, f, s, sw) }
  oval(cx, cy, rx, ry, f, s, sw) { return this.o('ellipse', { cx, cy, rx, ry }, f, s, sw) }
  path(d, f, s, sw) { return this.o('path', { d }, f, s, sw) }
  poly(pts, f, s, sw) { return this.o('polygon', { points: pts.map((p) => p.map(r1).join(',')).join(' ') }, f, s, sw) }
  line(x1, y1, x2, y2, s, sw = 3) { return this.path(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, null, s, sw) }
  raw(s) { this.body += s; return this }
  group(tr, make, o = '') { const keep = this.body; this.body = ''; make(this); this.body = `${keep}<g transform="${tr}"${o}>${this.body}</g>`; return this }
  // text drawn as shapes; size = letter height box
  text(s, x, y, size, f, { align = 'middle', stroke, sw = 3, space = 0 } = {}) {
    const k = size / 100, wide = [...s].reduce((a, c) => a + (c === ' ' ? 26 : (G[c] ?? G['?'])[0]) + space, -space) * k
    let px = align === 'middle' ? x - wide / 2 : align === 'end' ? x - wide : x, d = ''
    for (const c of s) { if (c === ' ') { px += (26 + space) * k; continue } const g = G[c] ?? G['?']; d += `<path transform="translate(${r1(px)} ${r1(y)}) scale(${k})" d="${g[1]}"/>`; px += (g[0] + space) * k }
    const c = this.fill(f)
    if (stroke) this.body += `<g fill="${stroke}" stroke="${stroke}" stroke-width="${r1(sw * 2 / k)}" stroke-linejoin="round">${d}</g>`
    this.body += `<g fill="${c}">${d}</g>`; return this
  }
  svg() { return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}">${this.defs ? `<defs>${this.defs}</defs>` : ''}${this.body}</svg>` }
}
export const pic = (w, h, make, cx, cy) => { const p = new Pic(w, h, cx, cy); make(p); return p }
export const star = (cx, cy, r, k = 0.46, pts = 5, turn = -90) => Array.from({ length: pts * 2 }, (_, i) => { const a = (turn + i * 180 / pts) * Math.PI / 180, q = i % 2 ? r * k : r; return [cx + q * Math.cos(a), cy + q * Math.sin(a)] })
export const heart = (x, y, s) => `M${x} ${y + s * 0.9}C${x - s * 1.25} ${y + s * 0.1} ${x - s * 0.95} ${y - s * 0.85} ${x - s * 0.42} ${y - s * 0.8}C${x - s * 0.15} ${y - s * 0.78} ${x} ${y - s * 0.55} ${x} ${y - s * 0.4}C${x} ${y - s * 0.55} ${x + s * 0.15} ${y - s * 0.78} ${x + s * 0.42} ${y - s * 0.8}C${x + s * 0.95} ${y - s * 0.85} ${x + s * 1.25} ${y + s * 0.1} ${x} ${y + s * 0.9}Z`
export const rnd = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 }
