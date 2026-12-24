// Puts the GradeNext pictures into the editor's library: assets/library/pack-art.json, index.json and the two preview sheets.
//   node tools/art/pack.mjs
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { cast } from './cast.mjs'
import { things } from './things.mjs'
import { more, backdrops } from './scenes.mjs'
const here = path.dirname(new URL(import.meta.url).pathname), L = path.resolve(here, '../../assets/library'), at = (f) => path.join(L, f), tmp = '/tmp/artpack'
const ix = JSON.parse(fs.readFileSync(at('index.json'), 'utf8')), files = {}, md5 = (s) => createHash('md5').update(s).digest('hex')
const old = new Set(Object.keys(ix.where).filter((k) => ix.where[k] === 'art'))
ix.sprites = ix.sprites.filter((s) => !s.tags.includes('gradenext')); ix.backdrops = ix.backdrops.filter((s) => !s.tags.includes('gradenext')); for (const k of old) delete ix.where[k]
const sound = (n) => { const s = ix.sounds.find((x) => x.name.toLowerCase() === n.toLowerCase()); if (!s) throw new Error('no sound ' + n); const { tags, ...rest } = s; void tags; return { ...rest, dataFormat: s.md5ext.split('.').pop(), format: s.format ?? '' } }
const costume = (name, p) => { const svg = p.svg(), id = md5(svg); files[id + '.svg'] = svg; return { name, assetId: id, md5ext: id + '.svg', dataFormat: 'svg', bitmapResolution: 1, rotationCenterX: p.cx, rotationCenterY: p.cy } }
const taken = new Set(ix.sprites.map((s) => s.name.toLowerCase()))
for (const [name, s] of Object.entries({ ...cast, ...things, ...more })) { if (taken.has(name.toLowerCase())) throw new Error('name is taken: ' + name); ix.sprites.push({ name, tags: [...new Set(['gradenext', ...s.tags])], costumes: Object.entries(s.costumes).map(([n, p]) => costume(n, p)), sounds: (s.sounds ?? ['pop']).map(sound) }) }
for (const [name, [tag, p]] of Object.entries(backdrops)) { if (ix.backdrops.some((b) => b.name === name)) throw new Error('name is taken: ' + name); ix.backdrops.push({ ...costume(name, p), tags: ['gradenext', tag] }) }
for (const k of Object.keys(files)) ix.where[k] = 'art'
fs.writeFileSync(at('pack-art.json'), JSON.stringify(files)); fs.writeFileSync(at('index.json'), JSON.stringify(ix))
/* preview sheets: 16 sprites of 112 px or 10 backdrops of 200 by 150 in a row */
fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true })
const read = (md5ext) => { const w = ix.where[md5ext]; const raw = (read['p' + w] ??= JSON.parse(fs.readFileSync(at(`pack-${w}.json`), 'utf8')))[md5ext]; return md5ext.endsWith('.svg') ? Buffer.from(raw) : Buffer.from(raw, 'base64') }
const sheet = (list, pick, cols, w, h, pad, keep, out) => {
  const first = list.length - keep, base = path.join(tmp, 'old.png'), names = []
  execFileSync('convert', [path.join(here, out.replace('.webp', '-base.webp')), '-crop', `${cols * w}x${Math.ceil(first / cols) * h}+0+0`, '+repage', base])
  list.forEach((x, i) => { if (i < first) return; const c = pick(x), f = path.join(tmp, `${out}-${i}`); fs.writeFileSync(f + '.svg', read(c.md5ext)); execFileSync('rsvg-convert', ['-a', '-w', String(w - pad), '-h', String(h - pad), f + '.svg', '-o', f + '.png']); names.push([f + '.png', (i % cols) * w, Math.floor(i / cols) * h]) })
  const args = ['-size', `${cols * w}x${Math.ceil(list.length / cols) * h}`, 'xc:none', base, '-geometry', '+0+0', '-composite']
  for (const [f, x, y] of names) args.push('(', f, '-gravity', 'center', '-background', 'none', '-extent', `${w}x${h}`, ')', '-gravity', 'northwest', '-geometry', `+${x}+${y}`, '-composite')
  execFileSync('convert', [...args, '-quality', '84', path.join(tmp, out)]); fs.copyFileSync(path.join(tmp, out), at(out))
}
const mine = (l) => l.filter((x) => x.tags.includes('gradenext')).length
const FACE = { Tile: 'grass', Meter: 'm14', 'Number Block': 'v64', Mark: 'x', Bit: 'on', Lever: 'on', Blast: 'blast-3', Column: 'h14', Glyph: 'A', Cell: 'n3', 'Picture Card': 'sun', 'Rocket Part': 'bottom', 'Level Danger': 'level-2', Shot: 'orb' }
sheet(ix.sprites, (s) => s.costumes.find((c) => s.tags.includes('gradenext') && c.name === FACE[s.name]) ?? s.costumes[0], 16, 112, 112, 10, mine(ix.sprites), 'sprites.webp'); sheet(ix.backdrops, (b) => b, 10, 200, 150, 0, mine(ix.backdrops), 'backdrops.webp')
console.log('sprites', mine(ix.sprites), 'of', ix.sprites.length, 'backdrops', mine(ix.backdrops), 'of', ix.backdrops.length, 'pictures', Object.keys(files).length, Math.round(fs.statSync(at('pack-art.json')).size / 1024) + ' KB')
