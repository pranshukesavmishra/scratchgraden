// Puts the written sessions into the site: assets/js/platform.js, assets/js/builds.js, assets/library/course-*.json and covers.
//   python3 tools/course/check.py --all && node tools/course/build.mjs
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { compile } from './compile.mjs'
const here = path.dirname(new URL(import.meta.url).pathname), R = path.resolve(here, '../..'), at = (p) => path.join(R, p)
const w = {}; new Function('window', fs.readFileSync(at('assets/js/platform.js'), 'utf8'))(w)
const P = w.GN_PLATFORM, ixFile = at('assets/library/index.json'), ix = JSON.parse(fs.readFileSync(ixFile, 'utf8'))
const ids = P.order, missing = [], builds = {}, covers = { L1E: [], L1T: [], L2E: [], L2T: [] }
const dash = (t) => { const i = t.indexOf(': '); return i > 0 ? t.slice(0, i) + ' — ' + t.slice(i + 2) : t }
const split = (t, re) => { const m = re.exec(t); return m ? t.slice(0, m.index + 1).trim() + ' → ' + t.slice(m.index + 1).trim() : t }
P.projectLevels ??= {}; P.practice ??= {} // which level the older projects and games belong to
for (const s of Object.values(P.sessions)) { const c = s.content; if (!c || /^L/.test(c.ref)) continue; const m = c.kind === 'project' ? P.projectLevels : P.practice; m[c.ref] = Math.min(m[c.ref] ?? 9, s.level) }
for (let n = 1; n <= 30; n++) for (const e of [1, 2]) P.practice[`S${n}E${e}`] ??= n <= 15 ? 1 : 2
P.questions = {}
for (const id of ids) {
  const f = path.join(here, 'sessions', id + '.mjs')
  if (!fs.existsSync(f)) { missing.push(id); continue }
  const S = (await import(f)).default, s = P.sessions[id]
  const content = (k, L) => ({ kind: 'exercise', ref: id + L, title: S[k].title, story: S[k].story, steps: S[k].steps.length, href: `exercise.html?ex=${id}${L}`, difficulty: k === 'easy' ? 'Easy' : 'Tough', source: 'GradeNext', cover: covers[id.slice(0, 2) + L].push(id) - 1 })
  Object.assign(s, {
    title: S.title, conceptKey: id, concept: S.concept, objectives: S.goals, hook: S.hook, vocab: S.vocab.map(dash), teach: S.teach, watch: S.watch.map((t) => split(t, /[.!?] /)), ask: S.ask.map((t) => split(t, /\? /)), support: S.support, stretch: S.stretch, homework: S.homework, quizCount: 10,
    blocks: S.blocks, blockRefs: S.blocks.map((k) => { const b = P.blocks[k]; return { key: k, category: b.category, color: b.color, what: b.what, example: b.example, tip: b.tip, uses: b.uses } }),
    deep: { explain: S.explain, examples: S.examples, why: S.why, extend: [S.stretch] },
    rubric: { emerging: 'Follows the steps with help and changes numbers by trying.', secure: `Builds ${S.easy.title} alone and can say what each part does.`, mastered: `Builds ${S.tough.title}, fixes its bugs and explains the choices.` },
    minutes: 60, content: content('easy', 'E'), tough: content('tough', 'T'), contentKind: 'exercise',
  })
  s.runSheet = [
    { min: 4, phase: 'Warm-up', icon: '🔥', what: 'Hook', detail: S.hook, note: 'Ask one question from last session too.' },
    { min: 11, phase: 'Learn', icon: '📖', what: 'Teach ' + S.concept.charAt(0).toLowerCase() + S.concept.slice(1), detail: 'Use the teaching script below. Run each worked example and ask for a prediction first.', note: 'New words: ' + S.vocab.map((v) => v.split(':')[0]).join(', ') + '.' },
    { min: 6, phase: 'Check', icon: '🧠', what: 'Recall Test', detail: 'Ten questions: two warm-up, four think, four tough. 7 out of 10 passes.', note: 'Talk through every wrong answer before the build.' },
    { min: 12, phase: 'Build', icon: '🛠', what: 'Easy build: ' + S.easy.title, detail: S.easy.story, note: 'The sprites and backdrop are ready. The child writes all the code.' },
    { min: 24, phase: 'Build', icon: '🏆', what: 'Tough build: ' + S.tough.title, detail: S.tough.story, note: 'Let them struggle for two minutes before you open a hint.' },
    { min: 3, phase: 'Wrap', icon: '🏁', what: 'Show and homework', detail: 'The child plays the game for you and explains one script. Homework: ' + S.homework, note: 'Record the outcome.' }]
  P.questions[id] = S.questions.map((q, i) => ({ id: `${id}-${i + 1}`, l: q.l, stem: q.q, ...(q.code ? { code: q.code } : {}), options: q.a.map(String), correct: 0, why: q.why }))
  for (const [k, L] of [['easy', 'E'], ['tough', 'T']]) {
    const b = S[k], done = compile(b, ix), start = compile(b, ix, { code: false }); if (done.errors.length) throw new Error(id + ' ' + k + ': ' + done.errors[0])
    builds[id + L] = { s: id, kind: k, title: b.title, story: b.story, how: b.how, steps: b.steps, ...(b.hints ? { hints: b.hints } : {}), sprites: b.sprites.map((x) => x.name), backdrop: (b.backdrops ?? ['Blue Sky'])[0], cover: s[k === 'easy' ? 'content' : 'tough'].cover, ext: done.project.extensions.join(' ') }
    ;(builds[id + L].p = { start: start.project, done: done.project }); builds[id + L].p.start.extensions = done.project.extensions
  }
}
for (const lv of P.levels) lv.sessions.forEach((id) => { /* order stays */ void id })
for (const sk of Object.values(P.skills)) sk.sessions = ids.filter((id) => P.sessions[id].strand === sk.strand)
for (const b of Object.values(P.blocks)) b.sessions = ids.filter((id) => P.sessions[id].blockRefs.some((r) => r.key === b.key))
Object.assign(P.meta, { name: 'Scratch Academy by GradeNext', conceptCount: new Set(ids.map((i) => P.sessions[i].concept)).size, exerciseCount: Object.keys(builds).length, questionCount: Object.values(P.questions).reduce((n, q) => n + q.length, 0), quizLength: 10, quizPass: 7 })
// projects: ten sessions per file, starts and finished games apart
for (const k of Object.keys(ix.projects)) if (/\/L\dS/.test(k)) delete ix.projects[k]
for (const f of fs.readdirSync(at('assets/library'))) if (/^projects-c|^covers-/.test(f)) fs.unlinkSync(at('assets/library/' + f))
let n = 0
for (let i = 0; i < ids.length; i += 20) for (const what of ['start', 'done']) {
  const pack = {}; for (const id of ids.slice(i, i + 20)) for (const L of 'ET') if (builds[id + L]) pack[`${what}/${id}${L}`] = builds[id + L].p[what]
  if (!Object.keys(pack).length) continue
  for (const k of Object.keys(pack)) ix.projects[k] = 'c' + n
  fs.writeFileSync(at(`assets/library/projects-c${n++}.json`), JSON.stringify(pack))
}
for (const b of Object.values(builds)) delete b.p
fs.writeFileSync(ixFile, JSON.stringify(ix))
for (const [k, list] of Object.entries(covers)) if (list.length) execFileSync('montage', [...list.map((id) => `/tmp/course/${id}-${k[2] === 'E' ? 'easy' : 'tough'}-shot.webp`), '-tile', '10x', '-resize', '320x240!', '-geometry', '+0+0', '-quality', '80', at(`assets/library/covers-${k}.webp`)])
P.coverRows = Object.fromEntries(Object.entries(covers).map(([k, l]) => [k, Math.ceil(l.length / 10)]))
const head = '/* Made by tools/course/build.mjs from tools/course/sessions. Do not edit by hand. */\n'
fs.writeFileSync(at('assets/js/platform.js'), head + 'window.GN_PLATFORM = ' + JSON.stringify(P) + ';\n')
fs.writeFileSync(at('assets/js/builds.js'), head + 'window.GN_BUILDS = ' + JSON.stringify(builds) + ';\n')
console.log('sessions', ids.length - missing.length, 'builds', Object.keys(builds).length, 'questions', P.meta.questionCount, missing.length ? 'missing ' + missing.join(' ') : '')
