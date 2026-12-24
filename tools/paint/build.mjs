// Bundles scratch-paint 2.2.518 (BSD-3-Clause) with our icons and colors into assets/vendor/scratch/paint.js and paint.css.
//   node tools/paint/build.mjs <folder with node_modules>
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const mods = path.resolve(process.argv[2], 'node_modules'), req = createRequire(mods + '/x.js'), esbuild = req('esbuild')
const here = path.dirname(new URL(import.meta.url).pathname), out = path.resolve(here, '../../assets/vendor/scratch'), P = path.join(mods, '@phosphor-icons/core/assets')
const ph = (n, w = 'fill') => { const s = fs.readFileSync(path.join(P, w, `${n}${w === 'regular' ? '' : '-' + w}.svg`), 'utf8'); return s.replace('fill="currentColor"', 'fill="#7F5DF9"') }
const ICON = { 'select-mode/select': ['cursor'], 'reshape-mode/reshape': ['bezier-curve'], 'brush-mode/brush': ['paint-brush'], 'eraser-mode/eraser': ['eraser'], 'fill-mode/fill': ['paint-bucket'], 'text-mode/text': ['text-t', 'bold'], 'line-mode/line': ['line-segment', 'bold'], 'oval-mode/oval': ['circle'], 'rect-mode/rectangle': ['square'], 'rounded-rect-mode/rounded-rectangle': ['square'],
  'bit-brush-mode/brush': ['paint-brush'], 'bit-eraser-mode/eraser': ['eraser'], 'bit-fill-mode/fill': ['paint-bucket'], 'bit-line-mode/line': ['line-segment', 'bold'], 'bit-oval-mode/oval-outlined': ['circle', 'bold'], 'bit-oval-mode/oval': ['circle'], 'bit-rect-mode/rectangle-outlined': ['square', 'bold'], 'bit-rect-mode/rectangle': ['square'], 'bit-select-mode/marquee': ['selection', 'bold'], 'bit-text-mode/text': ['text-t', 'bold'],
  'icons/eye-dropper': ['eyedropper'], 'icons/swap': ['arrows-left-right', 'bold'], 'dropdown/dropdown-caret': ['caret-down'], 'icons/group': ['selection-plus', 'bold'], 'icons/ungroup': ['selection-slash', 'bold'], 'icons/redo': ['arrow-u-up-right', 'bold'], 'icons/undo': ['arrow-u-up-left', 'bold'], 'icons/send-back': ['arrow-fat-line-down'], 'icons/send-backward': ['arrow-fat-down'], 'icons/send-forward': ['arrow-fat-up'], 'icons/send-front': ['arrow-fat-line-up'],
  'icons/copy': ['copy'], 'icons/paste': ['clipboard'], 'icons/delete': ['trash'], 'icons/curved-point': ['wave-sine', 'bold'], 'icons/straight-point': ['wave-triangle', 'bold'], 'icons/flip-horizontal': ['flip-horizontal'], 'icons/flip-vertical': ['flip-vertical'], 'icons/bitmap': ['grid-nine'], 'icons/zoom-in': ['magnifying-glass-plus', 'bold'], 'icons/zoom-out': ['magnifying-glass-minus', 'bold'], 'icons/zoom-reset': ['equals', 'bold'] }
const VARS = { 'ui-pane-border': 'var(--faint)', 'ui-pane-gray': 'transparent', 'ui-background-blue': 'var(--faint)', 'text-primary': 'var(--ink)', 'looks-secondary': '#7F5DF9', 'looks-transparent': 'rgb(127 93 249 / .22)', 'red-primary': '#F5007E', 'red-tertiary': '#C8005F', 'sound-primary': '#7F5DF9', 'sound-tertiary': '#5B35D6', 'control-primary': '#7F5DF9', 'data-primary': '#7F5DF9', 'form-border': 'var(--faint)', space: '.5rem', 'grid-unit': '.25rem', 'menu-bar-height': '3rem', 'sprite-info-height': '6rem', 'stage-menu-height': '2.75rem', 'library-header-height': '4.375rem', 'form-radius': '.5rem', 'full-size': '1095px', 'full-size-paint': '9999px', 'border-radius': '.5rem' }
let css = ''
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase())
const plugin = { name: 'gn', setup(b) {
  b.onLoad({ filter: /scratch-paint\/src\/.*\.css$/ }, (a) => {
    const base = path.basename(a.path, '.css'), names = {}; let s = fs.readFileSync(a.path, 'utf8').replace(/@import[^;]+;/g, '').replace(/\/\*[\s\S]*?\*\//g, '')
    const own = {}; s = s.replace(/^\$([\w-]+):\s*([^;]+);/gm, (_, k, v) => { own[k] = VARS[k] ?? v; return '' })
    for (let i = 0; i < 3; i++) s = s.replace(/\$([\w-]+)/g, (_, k) => own[k] ?? VARS[k] ?? (() => { throw new Error(a.path + ' $' + k) })())
    s = s.replace(/\.([a-zA-Z][\w-]*)(?=[^{}]*\{)/g, (m, k) => { names[camel(k)] = names[k] = `pe-${base}-${k}`; return `.pe-${base}-${k}` })
    css += `/* ${base} */\n${s.trim()}\n`; return { contents: 'export default ' + JSON.stringify(names), loader: 'js' }
  })
  b.onLoad({ filter: /scratch-paint\/src\/.*\.svg$/ }, (a) => {
    const k = a.path.replace(/\.svg$/, '').split('/').slice(-2).join('/'), i = ICON[k]; let s = i ? ph(...i) : fs.readFileSync(a.path, 'utf8')
    if (/fill-(horz|radial|solid|vert)/.test(k)) s = s.replace(/#(?:4C97FF|9966FF|855CD6|FF8C1A)/gi, '#7F5DF9')
    return { contents: 'export default ' + JSON.stringify('data:image/svg+xml,' + encodeURIComponent(s)), loader: 'js' }
  })
  b.onLoad({ filter: /scratch-paint\/src\/lib\/layout-constants\.js$/ }, () => ({ contents: 'export default { fullSizeEditorMinWidth: 1900 }', loader: 'js' }))
  b.onResolve({ filter: /^scratch-render-fonts$/ }, () => ({ path: 'fonts', namespace: 'gn' })); b.onLoad({ filter: /.*/, namespace: 'gn' }, () => ({ contents: 'export const FONTS = {}; export default ""', loader: 'js' }))
} }
const r = await esbuild.build({ entryPoints: [path.join(here, 'entry.jsx')], bundle: true, minify: true, write: false, format: 'iife', target: 'es2019', nodePaths: [mods], loader: { '.js': 'jsx' }, define: { 'process.env.NODE_ENV': '"production"', global: 'window' }, plugins: [plugin], legalComments: 'none', logLevel: 'error' })
fs.writeFileSync(path.join(out, 'paint.js'), '/* scratch-paint 2.2.518, BSD-3-Clause; React, Redux, paper.js, MIT. See LICENSES.txt */\n' + r.outputFiles[0].text)
fs.writeFileSync(path.join(out, 'paint.css'), css)
console.log(Math.round(r.outputFiles[0].text.length / 1024) + ' KB js', Math.round(css.length / 1024) + ' KB css')
