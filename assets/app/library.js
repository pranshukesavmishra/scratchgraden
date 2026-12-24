// Pictures, sounds and projects that ship with the site (made by tools/build_library.py).
const base = new URL('../library/', import.meta.url).href
const json = (name) => fetch(base + name + '.json').then((r) => { if (!r.ok) throw new Error(name + ' ' + r.status); return r.json() })
const once = (make) => { const kept = new Map(); return (k) => { let p = kept.get(k); if (!p) kept.set(k, (p = make(k).catch((e) => { kept.delete(k); throw e }))); return p } }

export const file = once(json)
export const index = () => file('index')

const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
const mine = new Map() // pictures drawn for one build
export const own = (files) => { for (const [k, v] of Object.entries(files ?? {})) mine.set(k, v) }
export const has = async (name) => mine.has(name) || (await index()).where[name] !== undefined
export async function asset(name) { // Uint8Array, or null when it is not one of ours
  if (mine.has(name)) return new TextEncoder().encode(mine.get(name))
  const n = (await index()).where[name]
  if (n === undefined) return null
  const raw = (await file('pack-' + n))[name]
  return name.endsWith('.svg') ? new TextEncoder().encode(raw) : bytes(raw)
}
const MIME = { svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', wav: 'audio/wav', mp3: 'audio/mpeg' }
export const picture = once(async (name) => URL.createObjectURL(new Blob([await asset(name)], { type: MIME[name.split('.').pop()] })))
export async function project(key) { // 'start/S1E1', 'start/chatbot', 'done/S1E1', 'start/L1-08'
  const n = (await index()).projects[key]; if (n === undefined) return null
  const all = await file('projects-' + n); own(all['art/' + key.split('/')[1]])
  return structuredClone(all[key])
}
